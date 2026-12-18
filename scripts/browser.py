"""Optional browser smoke tests. Use a local build and a fresh browser context."""
import json
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

port = int(sys.argv[1]) if len(sys.argv) > 1 else 4200
root = f'http://127.0.0.1:{port}/'
errors = []


def page_for(width):
    tab = browser.new_page(viewport={'width': width, 'height': 950})
    tab.set_default_timeout(5000)
    tab.on("pageerror", lambda e: errors.append(str(e)))
    tab.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    tab.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    return tab


def route(tab, path, selector):
    tab.goto(root + "#/" + path)
    tab.locator(selector).first.wait_for()
    assert tab.evaluate("document.documentElement.scrollWidth <= innerWidth"), path


def state(tab):
    return tab.evaluate('JSON.parse(localStorage.getItem("akademiya-v1"))')


def lesson_test(width):
    t = page_for(width)
    el = t.locator
    t.goto(root)
    expect(el('h1')).to_have_text("append-dən sonra niyə digər slice da dəyişdi?")
    expect(el('.answers button')).to_have_count(3)
    t.keyboard.press('Control+k')
    expect(el('#find')).to_be_focused()
    for word in ['lock', 'kilid', 'index', 'indeks']:
        el('#find').fill(word)
        expect(el('.results')).to_contain_text('B3' if word in ('lock', 'kilid') else 'C3')
    t.keyboard.press('Escape')
    el('[aria-label="Rəng rejimi"]').click()
    el('button[title="Qeyd"]').click()
    el('textarea').fill('Əə Ğğ Şş Iı İi Öö Üü Çç')
    t.keyboard.press('Escape')
    el('[aria-label="Əlfəcin"]').click()
    el('.answers button').nth(1).click()
    for _ in range(4):
        el('.player button').nth(3).click()
    expect(el('.explain pre')).to_have_text('[10 20 99 40]\n[10 20 99]')
    if width == 390:
        for i in [0, 2, 1]:
            el('.tabs button').nth(i).click()
            expect(el('.player span')).to_have_text('5 / 5')
    el('.options input').first.check()
    el('.answers button').last.click()
    for _ in range(4):
        el('.player button').nth(3).click()
    expect(el('.explain pre')).to_have_text('[10 20 30 40]\n[10 20 99]')
    el('.tick input').first.check()
    for i in [2, 3, 6]:
        el('.choice').nth(i).click()
    expect(el('#quiz')).to_contain_text('3/3')
    t.reload()
    expect(el('.app.dark')).to_be_visible()
    expect(el('#quiz')).to_contain_text('3/3')
    data = state(t)
    assert data['notes']['A1'].startswith('Əə') and data['marked'] == ['A1']
    assert data['done'] == ['A1']
    if width <= 768:
        el('[aria-label="Menyu"]').click()
    el('nav a[href="#/labs"]').click()
    expect(el('.tile')).to_have_count(12)
    route(t, 'lab/C5', '.sessions')
    el('.player button').nth(3).click()
    if width == 390:
        el('.tabs button').first.click()
        expect(el('.editor')).to_be_visible()
        expect(el('.visual')).not_to_be_visible()
        el('.tabs button').nth(1).click()
        expect(el('.player span')).to_have_text('2 / 5')
    for _ in range(3):
        el('.player button').nth(3).click()
    expect(el('.explain pre')).to_have_text("80")
    el('.options select').select_option(index=1)
    expect(el('.player span')).to_have_text('1 / 5')
    for _ in range(4):
        el('.player button').nth(3).click()
    expect(el('.explain pre')).to_have_text("100")
    t.goto(root)
    expect(el('.sessions')).to_be_visible()
    assert t.url.endswith('/lesson/C5')
    t.close()
    print(width, 'px OK')


def study_test():
    t = page_for(1440)
    el = t.locator
    route(t, 'diagnostic', '.choice')
    for i in range(10):
        el('.choice').first.click()
        el('.pad .primary').click()
    expect(el('main')).to_contain_text('Nəticə')
    route(t, 'review', '.choice')
    el('.choice').first.click()
    route(t, 'interview', '[aria-label="Vaxt"]')
    el('[aria-label="Vaxt"]').select_option('0')
    el('main .primary').click()
    el('textarea').fill('Mənim cavabım')
    expect(el('blockquote')).to_have_count(0)
    el('.pad .primary').click()
    expect(el('blockquote')).to_be_visible()
    route(t, 'project', '.project-layout')
    el('summary').first.click()
    expect(el('details .editor')).to_contain_text("TestServer")
    with t.expect_download() as dl:
        el('a[download]').first.click()
    assert dl.value.suggested_filename == 'monitor.zip'
    route(t, 'plan', '.weekly')
    expect(el('.weekly')).to_have_count(10)
    el('[type=date]').fill('2026-03-11')
    el('.weekly input').first.check()
    el('aside [aria-label="Ayarlar"]').click()
    with t.expect_download() as dl:
        el('dialog button').nth(1).click()
    raw = Path(dl.value.path()).read_bytes()
    before = state(t)
    assert json.loads(raw) == before
    assert before['checks'] == ['w1'] and before['start'] == '2026-03-11'
    t.on('dialog', lambda d: d.accept())
    el('dialog [type=file]').set_input_files(
        {'name': 'bad.json', 'mimeType': 'application/json', 'buffer': b'{}'})
    expect(el('dialog')).to_be_visible()
    assert before == state(t)
    el('dialog .no').click()
    expect(el('.answers')).to_be_visible()
    assert not state(t)['attempts']
    el('aside [aria-label="Ayarlar"]').click()
    el('dialog [type=file]').set_input_files(
        {'name': 'save.json', 'mimeType': 'application/json', 'buffer': raw})
    expect(el('dialog')).not_to_be_visible()
    assert before == state(t)
    t.close()
    print('study OK')


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width in (1440, 768, 390):
        lesson_test(width)
    study_test()
    browser.close()
    assert not errors, errors

"""Run trusted, local course examples only. SQL uses a disposable, isolated database."""
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
from time import sleep
import argparse


def output(*args, stdin=None):
    return run(args, input=stdin, text=True, stdout=-1, timeout=120, check=True).stdout.strip()


def samples():
    for file in sorted(Path("src/content").glob("*.ts")):
        _, example, solution = file.read_text().split("`")[1].split("\n@@\n")
        yield file.stem, example
        yield file.stem, solution


def verify_go():
    count = 0
    with TemporaryDirectory() as temp:
        for key, src in samples():
            if not src.startswith("package main"):
                continue
            test = "func Test" in src or "func Benchmark" in src
            path = Path(temp) / ("main_test.go" if test else "main.go")
            path.write_text(output("gofmt", stdin=src) + "\n")
            cmd = ["test", "-bench=.", "-benchtime=1x"] if test else ["run"]
            print(key, output("go", *cmd, str(path)))
            count += 1
    print("Go", count)
    assert count > 0


def verify_sql():
    cid = output("docker", "run", "-d", "--rm", "--network", "none",
                 "-e", "POSTGRES_HOST_AUTH_METHOD=trust", "postgres:17-alpine")
    try:
        for _ in range(60):
            if run(["docker", "exec", cid, "pg_isready", "-h", "127.0.0.1", "-U", "postgres"],
                   stdout=-1, timeout=8).returncode == 0:
                break
            sleep(1)
        else:
            raise RuntimeError("PostgreSQL başlamadı")
        count = 0
        for key, src in samples():
            if not key.startswith("C"):
                continue
            count += 1
            db = f"lesson_{count}"
            output("docker", "exec", cid, "createdb", "-U", "postgres", db)
            print(key, output("docker", "exec", "-i", cid, "psql", "-XqAt", "-v",
                              "ON_ERROR_STOP=1", "-U", "postgres", db, stdin=src))
        print("SQL", count)
        assert count > 0
    finally:
        output("docker", "stop", cid)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--sql", action="store_true", help="PostgreSQL 17 in isolated Docker")
    args = parser.parse_args()
    verify_go()
    if args.sql:
        verify_sql()

import {lesson} from '../data/lesson'
export default lesson('H2',String.raw`Tranzaksiya açıqdır, sorğu niyə gözləyir?
SQL və context|Eyni bağlantıda atomik yazı et.
database/sql daxilində DB bağlantılar hovuzudur. Tx əməliyyat bitənədək bir bağlantını tutur. Limit 1 ikən Tx daxilindən DB ilə ikinci sorğu boş yer gözləyər.
Migration sxemi versiya ilə dəyişir. Əvvəl uyğun sütun əlavə et, tətbiqi köçür, sonra köhnəni sil. PostgreSQL parametrli sorğuda $1 dəyərdir, sütun adı deyil. QueryContext ilə vaxt həddi ötür, Rows.Close və Rows.Err yoxla. Sürücünün ləğv dəstəyini sına.
DB hovuzu>BeginTx>ExecContext>Commit|sql.DB təkrar istifadə olunan bağlantılar hovuzudur. Hər sorğuda onu yenidən yaratma.|BeginTx bir əlaqəni tranzaksiya üçün ayırır. Kontekst əvvəlcədən ləğv edilibsə addım uğursuz olur.|Əməliyyatları eyni tx üzərindən parametrli sorğularla apar. Təsirlənən sətir sayını yoxla.|Commit nəticəsində xəta olmadığını təsdiqlə. Aralıq addım uğursuzdursa Rollback ilə bitir.
Ləğv edilmiş kontekst|context canceled|Test sürücüsü şəbəkə açmır. Ləğv edilmiş kontekstlə hovuzdan əlaqə alınmır.
tx açıqkən db.ExecContext|Bağlantı limiti 1 olsa timeout.|DB.Stats().WaitCount-a bax.|tx.ExecContext istifadə et.|Bir bağlantı ilə sına.
Balansdan parametrli çıxma funksiyası yaz.|ID 1, məbləğ 5 → bir sətir. Yetməsə xəta. wallet cədvəli C5-dədir.|BeginTx və defer Rollback.|RowsAffected və Commit xətasını yoxla.
Rollback niyə defer olunur?|Erkən çıxışda bağlantı azad olunur.|Commit xətası necə araşdırılır?|Hovuzun tıxanmasını çəkirəm.
A transaction holds one connection. I run its queries through the transaction.|Tranzaksiya bir bağlantı tutur. Sorğuları onun vasitəsilə icra edirəm.
Ləğv edilmiş çağırış?|Xəta|Kontekst bağlıdır.|Uğur|Əlaqə alınmır.
Niyə gözləyir?|Boş əlaqə yoxdur.|Tx tutur.|Sütun yoxdur.|Onda sorğu xətası gələr.
Dəyər ötürmək?|Parametr|Koddan ayrı gedir.|Mətn birləşdirmək|Təhlükəsiz deyil.
@@
package main

import (
	"context"
	"database/sql"
	"database/sql/driver"
	"errors"
	"fmt"
)

type stub struct{}

func (stub) Open(string) (driver.Conn, error) { return nil, errors.New("offline") }
func main() {
	sql.Register("local", stub{})
	db, _ := sql.Open("local", "")
	defer db.Close()
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	fmt.Println(db.PingContext(ctx))
}
@@
package main

import (
	"context"
	"database/sql"
	"errors"
)

func debit(ctx context.Context, db *sql.DB, id, n int) error {
	if n <= 0 {
		return errors.New("invalid")
	}
	tx, e := db.BeginTx(ctx, nil)
	if e != nil {
		return e
	}
	defer tx.Rollback()
	r, e := tx.ExecContext(ctx, "UPDATE wallet SET balance=balance-$1 WHERE id=$2 AND balance >= $1", n, id)
	if e != nil {
		return e
	}
	k, e := r.RowsAffected()
	if e != nil {
		return e
	}
	if k != 1 {
		return errors.New("conflict")
	}
	return tx.Commit()
}
func main() {}`)

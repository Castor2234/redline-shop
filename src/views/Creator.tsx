import './Creator.css'

/** Раздел «Создатель»: только текст — история становления магазина. */
export default function Creator() {
  return (
    <>
      <section className="section creator">
        <div className="container">
          <div className="creator__text">
            <h2>👑СОЗДАТЕЛЬ</h2>
            <p className="creator__placeholder">
              История становления ReDLine Shop
            </p>
          </div>

          <div className="creator__details">
            <h2>💳 Реквизиты для оплаты</h2>
            <p className="creator__detail">
              Плательщик НПД: Драгун Артур Валерьянович
            </p>
            <p className="creator__detail">УНП: СЕ6755694</p>
            <p className="creator__detail">Почта для перевода: artyr.dragyn7@gmail.com</p>
          </div>
        </div>
      </section>
    </>
  )
}

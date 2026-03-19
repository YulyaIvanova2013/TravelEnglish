const programItems = [
  {
    title: '1. Аэропорт без стресса',
    text: 'Регистрация, паспортный контроль, вопросы на таможне — всё на английском.',
    result: 'Уверенность уже в первые часы за границей.',
    icon: '✈️',
  },
  {
    title: '2. В отеле: заселение и помощь',
    text: 'Как попросить сменить номер, вызвать уборку или спросить про Wi‑Fi.',
    result: 'Практика вежливых фраз и повседневной лексики.',
    icon: '🏨',
  },
  {
    title: '3. Кафе и рестораны',
    text: 'Заказ еды, вопросы про аллергены, счёт и чаевые.',
    result: 'Развитие гастрономического словаря и уверенности в общении.',
    icon: '🍽️',
  },
  {
    title: '4. На улице: ориентирование и просьбы',
    text: 'Как спросить дорогу, вызвать такси или найти аптеку.',
    result: 'Понимание устной речи и произношения в реальных ситуациях.',
    icon: '🗺️',
  },
  {
    title: '5. Экстренные случаи',
    text: 'Потеря вещей, болезнь, помощь полиции — всё это на английском.',
    result: 'Важные фразы, которые могут спасти отпуск.',
    icon: '🚑',
  },
  {
    title: '6–8. Туризм и развлечения',
    text: 'Покупка билетов, экскурсии, общение с гидами, музеи и парки.',
    result: 'Погружение в культурный контекст через язык.',
    icon: '🎫',
  },
  {
    title: '9. Дружба в путешествиях',
    text: 'Как познакомиться с другими детьми или подростками за границей.',
    result: 'Игровая практика диалогов и неформального общения.',
    icon: '🌍',
  },
  {
    title: '10. Дипломный проект: «Мой идеальный отпуск»',
    text: 'Ребёнок планирует воображаемое путешествие и представляет его на английском.',
    result: 'Развитие связной речи и творческого самовыражения.',
    icon: '🎓',
  },
]

const features = [
  'Акцент на практическую, живую речь, а не на грамматику ради грамматики.',
  'Все ситуации — из реальной жизни путешественника.',
  'Интерактивные задания: ролевые игры, аудиоситуации, мини-квесты.',
  'Ребёнок выходит на уровень A2–B1 (Pre-Intermediate) за курс.',
]

export default function App() {
  return (
    <div className="page-shell">
      <div className="page-glow page-glow-1"></div>
      <div className="page-glow page-glow-2"></div>
      <div className="page-glow page-glow-3"></div>

      <main className="container">
        <section className="hero card">
          <div className="hero-text">
            <div className="badge">✈️ Онлайн-курс для школьников</div>
            <h1>
              Курс <span>«Английский для путешествий»</span>
            </h1>
            <p className="hero-description">
              Мечтаете свободно общаться за границей — от заказа кофе до поиска утраченного чемодана? Этот курс научит вашего ребёнка реальному разговорному английскому, который пригодится в отпуске, поездках и будущих путешествиях!
            </p>

            <div className="hero-pills">
              <div className="pill">📌 4–5 класс и 6–8 класс</div>
              <div className="pill">🧑‍🤝‍🧑 Мини-группы до 6 детей</div>
              <div className="pill">🎯 Уровень A2–B1</div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-header">
              <span>Маршрут курса</span>
              <span className="status">Набор открыт</span>
            </div>

            <div className="route-list">
              {[
                'Аэропорт и регистрация',
                'Отель и помощь',
                'Кафе и рестораны',
                'Улица и ориентирование',
                'Экстренные случаи',
              ].map((item, index) => (
                <div className="route-item" key={item}>
                  <div className="route-number">{index + 1}</div>
                  <div>{item}</div>
                </div>
              ))}
            </div>

            <div className="panel-note">
              Следующее путешествие может стать первым, где ребёнок заговорит по-английски уверенно и без страха.
            </div>
          </div>
        </section>

        <section className="stats-grid">
          <article className="card info-card">
            <p className="section-tag teal">Для кого курс</p>
            <div className="info-boxes">
              <div className="info-box">
                <h3>Первая группа</h3>
                <p>4–5 класс</p>
              </div>
              <div className="info-box">
                <h3>Вторая группа</h3>
                <p>6–8 класс</p>
              </div>
            </div>
          </article>

          <article className="card info-card">
            <p className="section-tag gold">Расписание</p>
            <div className="info-boxes">
              <div className="info-box">
                <h3>Четверг, 15:00 (МСК)</h3>
                <p>Группа 4–5 класс</p>
              </div>
              <div className="info-box">
                <h3>Пятница, 15:30 (МСК)</h3>
                <p>Группа 6–8 класс</p>
              </div>
            </div>
          </article>

          <article className="card info-card">
            <p className="section-tag orange">Стоимость</p>
            <div className="info-boxes">
              <div className="info-box">
                <p>Полный курс</p>
                <h3 className="price">12 000 ₽</h3>
                <p>10 уроков</p>
              </div>
              <div className="info-box">
                <p>Абонемент</p>
                <h3 className="price">1 300 ₽</h3>
                <p>за урок</p>
              </div>
            </div>
          </article>
        </section>

        <section className="card section-card">
          <div className="section-head">
            <div>
              <p className="section-tag cyan">Программа курса</p>
              <h2>Реальные ситуации, которые пригодятся в поездке</h2>
            </div>
            <div className="mini-note">10 практических блоков</div>
          </div>

          <div className="program-grid">
            {programItems.map((item) => (
              <article className="program-card" key={item.title}>
                <div className="program-icon">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="program-result">👉 {item.result}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="two-column-grid">
          <article className="card section-card">
            <p className="section-tag teal">Почему этот курс особенный</p>
            <h2>Живой английский для настоящих поездок</h2>
            <div className="feature-list">
              {features.map((feature) => (
                <div className="feature-item" key={feature}>
                  <span>✦</span>
                  <p>{feature}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="card section-card">
            <p className="section-tag orange">Что потребуется</p>
            <div className="requirements">
              <div className="requirement-item">💻 Стационарный компьютер или ноутбук с наушниками и микрофоном</div>
              <div className="requirement-item">🌐 Стабильный интернет и Zoom</div>
            </div>

            <div className="enroll-box">
              <p className="small-label">Набор открыт</p>
              <h3>Группы маленькие — максимум 6 детей</h3>
              <p>
                Чтобы каждый получил внимание, практику речи и поддержку на каждом занятии. Места ограничены!
              </p>
            </div>
          </article>
        </section>

        <section className="cta card">
          <div className="cta-text">
            <p className="small-label">📢 Набор открыт</p>
            <h2>
              Запишитесь сейчас — и следующее путешествие станет первым, где ваш ребёнок заговорит по-английски без страха!
            </h2>
          </div>
          <a className="cta-button" href="#">
            Записаться на курс
          </a>
        </section>
      </main>
    </div>
  )
}

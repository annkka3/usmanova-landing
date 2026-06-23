import { useState } from "react";

type BonusABCaseProps = {
  onScrollToLead: () => void;
  onScrollToPrograms: () => void;
};

const quizGoals = ["Похудеть", "Ягодицы", "Плоский живот", "После родов", "Питание"];

const testCards = [
  {
    number: "01",
    title: "Оффер",
    text: "Экспертный общий оффер vs персональный подбор под цель",
  },
  {
    number: "02",
    title: "CTA",
    text: "Выбрать программу vs Подобрать программу",
  },
  {
    number: "03",
    title: "Первый шаг",
    text: "Сразу каталог программ vs мягкий вход через цель пользователя",
  },
  {
    number: "04",
    title: "Лидогенерация",
    text: "Переход к программам vs быстрый путь к форме заявки",
  },
];

export function BonusABCase({ onScrollToLead, onScrollToPrograms }: BonusABCaseProps) {
  const [selectedGoal, setSelectedGoal] = useState(quizGoals[0]);

  return (
    <section className="section bonus-case" id="bonus-ab" aria-labelledby="bonus-title">
      <div className="container bonus-case__container">
        <div className="bonus-case__intro">
          <div>
            <p className="bonus-case__label">BONUS: A/B-ГИПОТЕЗА</p>
            <h2 id="bonus-title">Как можно усилить первый экран для теста конверсии</h2>
            <p>
              Основной вариант повторяет исходный лендинг. Бонусный вариант — не
              редизайн, а гипотеза для проверки: часть аудитории может быстрее
              оставить заявку, если первый экран сразу предлагает персональный
              подбор программы под цель.
            </p>
          </div>
          <div className="bonus-flow" aria-label="Схема гипотезы">
            <p>Гипотеза</p>
            <ol>
              <li>меньше выбора</li>
              <li>быстрее действие</li>
              <li>выше шанс заявки</li>
            </ol>
            <div className="bonus-flow__path" aria-hidden="true">
              <span>Оффер</span>
              <span>Цель</span>
              <span>Форма</span>
              <span>Заявка</span>
            </div>
          </div>
        </div>

        <div className="bonus-compare" aria-label="Сравнение вариантов первого экрана">
          <article className="bonus-variant">
            <div className="bonus-variant__header">
              <span>Как в исходной логике</span>
              <h3>Вариант A: экспертный оффер</h3>
              <p>
                Акцент на Кате Усмановой, её экспертности и обещании привести
                тело в форму без диет, голода и запретов.
              </p>
            </div>
            <div className="bonus-preview bonus-preview--hero" aria-hidden="true">
              <div>
                <strong>Приведите тело в форму</strong>
                <p>без диет, голода и запретов</p>
                <em>Выбрать программу</em>
              </div>
              <div className="bonus-preview__figure" />
            </div>
            <a className="button button--primary" href="#programs" onClick={onScrollToPrograms}>
              Выбрать программу
            </a>
          </article>

          <article className="bonus-variant bonus-variant--accent">
            <div className="bonus-variant__header">
              <span>Гипотеза для теста</span>
              <h3>Вариант B: персональный подбор</h3>
              <p>
                Акцент на быстром выборе цели: похудеть, подтянуть ягодицы,
                убрать живот, восстановиться после родов или настроить питание.
              </p>
            </div>
            <div className="bonus-preview bonus-preview--quiz" aria-hidden="true">
              <strong>Какая у вас цель?</strong>
              <div className="bonus-preview__chips">
                <span>Похудеть</span>
                <span>Ягодицы</span>
                <span>Питание</span>
              </div>
              <em>Подобрать программу</em>
            </div>
            <a className="button button--primary" href="#lead-form" onClick={onScrollToLead}>
              Подобрать программу
            </a>
          </article>
        </div>

        <div className="bonus-test">
          <div className="bonus-case__section-head">
            <p className="bonus-case__label">Что тестируем</p>
            <h3>Четыре точки влияния на заявку</h3>
          </div>
          <div className="bonus-test__grid">
            {testCards.map((card) => (
              <article className="bonus-test-card" key={card.title}>
                <span>{card.number}</span>
                <h4>{card.title}</h4>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="bonus-reason">
          <div>
            <p className="bonus-case__label">Почему гипотеза может сработать</p>
            <p>
              В фитнес-продуктах часть аудитории может не знать, какая программа
              ей подходит. Вместо самостоятельного выбора пользователь получает
              более простой сценарий: выбрать цель и оставить контакт. Это
              снижает когнитивную нагрузку и быстрее ведёт к заявке.
            </p>
            <strong>
              Цель гипотезы — снизить когнитивную нагрузку и быстрее привести
              пользователя к заявке.
            </strong>
          </div>
          <ul aria-label="Преимущества гипотезы">
            <li>меньше выбора на первом шаге;</li>
            <li>больше персонализации;</li>
            <li>понятнее следующее действие.</li>
          </ul>
        </div>

        <div className="bonus-quiz" aria-labelledby="bonus-quiz-title">
          <div>
            <p className="bonus-case__label">Мини-квиз для варианта B</p>
            <h3 id="bonus-quiz-title">Какая у вас цель?</h3>
          </div>
          <div className="bonus-quiz__chips" role="group" aria-label="Выберите цель">
            {quizGoals.map((goal) => (
              <button
                aria-pressed={selectedGoal === goal}
                className={`bonus-chip${selectedGoal === goal ? " bonus-chip--selected" : ""}`}
                key={goal}
                onClick={() => setSelectedGoal(goal)}
                type="button"
              >
                {goal}
              </button>
            ))}
          </div>
          <p className="bonus-quiz__result">
            Вы выбрали: <strong>{selectedGoal}</strong>. Следующий шаг — оставить
            заявку на подбор программы.
          </p>
          <a className="button button--primary" href="#lead-form" onClick={onScrollToLead}>
            Перейти к форме
          </a>
        </div>

        <div className="bonus-final">
          <div>
            <h3>Такой подход можно быстро масштабировать</h3>
            <p>
              Через AI-инструменты можно быстро собирать несколько вариантов
              первого экрана, квиза или формы, запускать A/B-гипотезы и
              проверять, какой сценарий лучше ведёт пользователя к заявке.
            </p>
          </div>
          <div className="bonus-final__actions">
            <a className="button button--primary" href="#lead-form" onClick={onScrollToLead}>
              Перейти к форме
            </a>
            <a className="button button--ghost" href="#programs" onClick={onScrollToPrograms}>
              К программам
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

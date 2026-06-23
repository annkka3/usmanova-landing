import type { Program } from "../data/programs";

type ProgramsProps = {
  programs: Program[];
  onOpenProgram: (program: Program) => void;
};

function ProgramDescription({ program }: { program: Program }) {
  if (program.id === "usmanova-method") {
    return (
      <>
        <p className="program-card__description program-card__description--desktop">
          <strong>
            Освоите технику и втянетесь в
            <br />
            регулярные тренировки
          </strong>{" "}
          — без
          <br />
          травм и через силу. Первая
          <br />
          программа, с которой
          <br />
          начинают все ученицы Кати.
        </p>
        <p className="program-card__description program-card__description--mobile">
          <strong>Освоите технику и</strong>
          <br />
          <strong>втянетесь в регулярные</strong>
          <br />
          <strong>тренировки</strong> — без травм
          <br />
          и через силу. Первая
          <br />
          программа, с которой
          <br />
          начинают все ученицы
          <br />
          Кати.
        </p>
      </>
    );
  }

  if (program.id === "slim-marathon") {
    return (
      <>
        <p className="program-card__description program-card__description--desktop">
          <strong>Первый видимый результат за</strong>
          <br />
          <strong>21 день —</strong> уходит первый жир,
          <br />
          появляется тонус и лёгкость.
          <br />
          Для тех, кто стартует с нуля.
        </p>
        <p className="program-card__description program-card__description--mobile">
          <strong>Первый видимый</strong>
          <br />
          <strong>результат за 21 день —</strong>
          <br />
          уходит первый жир,
          <br />
          появляется тонус и
          <br />
          лёгкость. Для тех, кто
          <br />
          стартует с нуля.
        </p>
      </>
    );
  }

  if (program.id === "strong-glutes") {
    return (
      <>
        <p className="program-card__description program-card__description--desktop">
          <strong>Первый объём и подтянутость</strong>
          <br />
          <strong>ягодиц —</strong> с собственным весом.
          <br />
          Для тех, кто впервые
          <br />
          целенаправленно работает
          <br />
          над попой.
        </p>
        <p className="program-card__description program-card__description--mobile">
          <strong>Первый объём и</strong>
          <br />
          <strong>подтянутость ягодиц —</strong> с
          <br />
          собственным весом. Для
          <br />
          тех, кто впервые
          <br />
          целенаправленно
          <br />
          работает над попой.
        </p>
      </>
    );
  }

  if (program.id === "flat-belly") {
    return (
      <>
        <p className="program-card__description program-card__description--desktop">
          <strong>Убрать вываливающийся живот,</strong>
          <br />
          который не уходит даже после
          <br />
          похудения. Тренировки на
          <br />
          глубокие мышцы пресса,
          <br />
          которые отвечают за плоский
          <br />
          живот — а не за «кубики».
        </p>
        <p className="program-card__description program-card__description--mobile">
          <strong>Убрать</strong>
          <br />
          <strong>вываливающийся живот,</strong>
          <br />
          который не уходит даже
          <br />
          после похудения.
          <br />
          Тренировки на глубокие
          <br />
          мышцы пресса, которые
          <br />
          отвечают за плоский
          <br />
          живот — а не за
          <br />
          «кубики».
        </p>
      </>
    );
  }

  return <p className="program-card__description program-card__description--desktop">{program.description}</p>;
}

export function Programs({ programs, onOpenProgram }: ProgramsProps) {
  return (
    <section className="section programs" id="programs" aria-labelledby="programs-title">
      <div className="container">
        <div className="section-heading">
          <h2 id="programs-title">Тренировки дома</h2>
        </div>

        <div className="program-grid">
          {programs.map((program) => (
            <article
              className={`program-card${program.badge === "Флагман" ? " program-card--flagship" : ""}`}
              key={program.id}
            >
              <div className="program-card__photo">
                <img src={program.image} alt={program.title} />
              </div>
              <div className="program-card__body">
                <span
                  className={`program-card__badge${
                    program.badge === "Флагман" ? " program-card__badge--filled" : ""
                  }`}
                >
                  {program.badge}
                </span>
                <h3>{program.title}</h3>
                <ProgramDescription program={program} />
                <button
                  className="button button--primary button--card"
                  type="button"
                  onClick={() => onOpenProgram(program)}
                >
                  Подробнее
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

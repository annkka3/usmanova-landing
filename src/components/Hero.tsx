import heroPhoto from "../assets/photos/hero.png";

type HeroProps = {
  onChooseProgram: () => void;
};

export function Hero({ onChooseProgram }: HeroProps) {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <h1 className="hero__title" id="hero-title">
          <span className="hero__title-line">Приведите тело в форму</span>
          <span className="hero__title-line">с чемпионкой Катей</span>
          <span className="hero__title-line">Усмановой</span>
        </h1>
        <p className="hero__subtitle">
          без диет, голода и запретов
          <br />с пользой для здоровья
        </p>
        <div className="hero-visual">
          <img src={heroPhoto} alt="Катя Усманова с гантелями" />
        </div>
        <p className="hero__description">
          <span className="hero__description-line hero__description-line--desktop">
            Похудеть, подтянуть попу и живот, набрать форму
          </span>
          <span className="hero__description-line hero__description-line--desktop">
            в зале, восстановиться после родов — тренировки
          </span>
          <span className="hero__description-line hero__description-line--desktop">
            и питание под вашу цель
          </span>
          <span className="hero__description-line hero__description-line--mobile">
            Похудеть, подтянуть попу и живот, набрать форму
          </span>
          <span className="hero__description-line hero__description-line--mobile">
            в зале, восстановиться после родов —
          </span>
          <span className="hero__description-line hero__description-line--mobile">
            тренировки и питание под вашу цель
          </span>
        </p>
        <a
          className="button button--primary hero__cta"
          href="#programs"
          onClick={onChooseProgram}
        >
          Выбрать программу
        </a>
        <p className="microcopy">Для корректной работы сайта отключите VPN</p>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import dumbbellIcon from "../assets/photos/trust-dumbbells.png";
import trustPhoto01 from "../assets/photos/trust-carousel/trust-01.png";
import trustPhoto02 from "../assets/photos/trust-carousel/trust-02.png";
import trustPhoto03 from "../assets/photos/trust-carousel/trust-03.png";
import trustPhoto04 from "../assets/photos/trust-carousel/trust-04.png";
import trustPhoto05 from "../assets/photos/trust-carousel/trust-05.png";
import trustPhoto06 from "../assets/photos/trust-carousel/trust-06.png";
import trustPhoto07 from "../assets/photos/trust-carousel/trust-07.png";
import trustPhoto08 from "../assets/photos/trust-carousel/trust-08.png";
import trustPhoto09 from "../assets/photos/trust-carousel/trust-09.png";

const trustCards = [
  {
    desktop: ["Вице-чемпионка мира и чемпионка России по фитнес-бикини"],
    mobile: ["Вице-чемпионка мира и чемпионка России", "по фитнес-бикини"],
  },
  {
    desktop: ["Профессиональный фитнес-тренер с опытом более 15 лет"],
    mobile: ["Профессиональный фитнес-тренер", "с опытом более 15 лет"],
  },
  {
    desktop: [
      "Мама 2-х детей. Всего за 100 дней после первых родов",
      "похудела на 20 кг и вернулась в прежнюю форму",
    ],
    mobile: [
      "Мама 2-х детей. Всего за 100 дней",
      "после первых родов похудела",
      "на 20 кг и вернулась в прежнюю форму",
    ],
  },
  {
    desktop: ["Автор первых в России масштабных марафонов стройности"],
    mobile: ["Автор первых в России масштабных", "марафонов стройности"],
  },
  {
    desktop: ["Чемпионка России и мира по жиму лёжа"],
    mobile: ["Чемпионка России и мира по жиму лёжа"],
  },
];

const trustPhotos = [
  trustPhoto01,
  trustPhoto02,
  trustPhoto03,
  trustPhoto04,
  trustPhoto05,
  trustPhoto06,
  trustPhoto07,
  trustPhoto08,
  trustPhoto09,
];

const SCROLL_THUMB_PERCENT = 28;

export function ExpertTrust() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleGalleryScroll = () => {
    const gallery = galleryRef.current;

    if (!gallery) {
      return;
    }

    const maxScroll = gallery.scrollWidth - gallery.clientWidth;
    setScrollProgress(maxScroll > 0 ? gallery.scrollLeft / maxScroll : 0);
  };

  return (
    <section className="section trust" aria-labelledby="trust-title">
      <div className="container trust__grid">
        <div className="trust__content">
          <h2 id="trust-title">
            <span className="trust-title__desktop-line">Доверьте свое тело чемпионке</span>
            <span className="trust-title__desktop-line">
              фитнес-бикини и тренеру{" "}
              <span className="accent-text">Кате Усмановой</span>
            </span>
            <span className="trust-title__mobile-line">
              Доверьте свое тело чемпионке
            </span>
            <span className="trust-title__mobile-line">
              фитнес-бикини и тренеру{" "}
              <span className="trust-title__mobile-accent">Кате</span>
            </span>
            <span className="trust-title__mobile-line">
              <span className="trust-title__mobile-accent">
              Усмановой
              </span>
            </span>
          </h2>
          <p className="section-lead">
            <span className="trust-lead__desktop-line">
              С 2015 года создаёт топовые тренировки для идеальных ягодиц,
            </span>
            <span className="trust-lead__desktop-line">
              плоского живота и стройности без жёстких диет.
            </span>
            <span className="trust-lead__desktop-line">
              Уже более 580 000+ участниц тренируются с Катей, ведь она:
            </span>
            <span className="trust-lead__mobile-line">
              С 2015 года создаёт топовые тренировки для
            </span>
            <span className="trust-lead__mobile-line">
              идеальных ягодиц, плоского живота и стройности без
            </span>
            <span className="trust-lead__mobile-line">жёстких диет.</span>
            <span className="trust-lead__mobile-line">
              Уже более 580 000+ участниц тренируются с Катей,
            </span>
            <span className="trust-lead__mobile-line">ведь она:</span>
          </p>
        </div>

        <div className="trust-card" aria-label="Достижения Кати Усмановой">
          <ul className="trust-list">
            {trustCards.map((card) => (
              <li key={card.desktop.join(" ")}>
                <img src={dumbbellIcon} alt="" aria-hidden="true" />
                <span>
                  {card.desktop.map((line) => (
                    <span className="trust-list__line trust-list__desktop-line" key={line}>
                      {line}
                    </span>
                  ))}
                  {card.mobile.map((line) => (
                    <span className="trust-list__line trust-list__mobile-line" key={line}>
                      {line}
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <div
            className="trust-gallery"
            ref={galleryRef}
            aria-label="Фото Кати Усмановой"
            onScroll={handleGalleryScroll}
          >
            {trustPhotos.map((photo, index) => (
              <div
                className={`trust-gallery__item${
                  index === 0 ? " trust-gallery__item--wide" : ""
                }`}
                key={photo}
              >
                <img src={photo} alt={`Катя Усманова, фото ${index + 1}`} />
              </div>
            ))}
          </div>
          <div className="trust-scrollbar" aria-hidden="true">
            <span
              style={{
                transform: `translateX(${
                  scrollProgress *
                  ((100 - SCROLL_THUMB_PERCENT) / SCROLL_THUMB_PERCENT) *
                  100
                }%)`,
              }}
            />
          </div>
          <p className="trust-card__hint">
            Листайте вправо <span aria-hidden="true">→</span>
          </p>
        </div>
      </div>
    </section>
  );
}

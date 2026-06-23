import flatBellyPhoto from "../assets/photos/marafon-ploskiy-zhivot.png";
import glutesPhoto from "../assets/photos/uprugaya-popa.png";
import methodPhoto from "../assets/photos/method-usmanovoy.png";
import slimPhoto from "../assets/photos/marafon-stroynosti.png";

export type Program = {
  id: string;
  title: string;
  badge: string;
  description: string;
  image: string;
};

export const programs: Program[] = [
  {
    id: "usmanova-method",
    title: "Метод Усмановой",
    badge: "Флагман",
    description:
      "Освоите технику и втянетесь в регулярные тренировки — без травм и через силу. Первая программа, с которой начинают все ученицы Кати.",
    image: methodPhoto,
  },
  {
    id: "slim-marathon",
    title: "Стройности",
    badge: "Марафон",
    description:
      "Первый видимый результат за 21 день — уходит первый жир, появляется тонус и лёгкость. Для тех, кто стартует с нуля.",
    image: slimPhoto,
  },
  {
    id: "strong-glutes",
    title: "Упругая попа 1.0",
    badge: "Марафон",
    description:
      "Первый объём и подтянутость ягодиц — с собственным весом. Для тех, кто впервые целенаправленно работает над попой.",
    image: glutesPhoto,
  },
  {
    id: "flat-belly",
    title: "Плоский живот",
    badge: "Марафон",
    description:
      "Убрать вываливающийся живот, который не уходит даже после похудения. Тренировки на глубокие мышцы пресса, которые отвечают за плоский живот — а не за «кубики».",
    image: flatBellyPhoto,
  },
];

import { useEffect } from "react";
import type { Program } from "../data/programs";

type ProgramModalProps = {
  program: Program | null;
  onClose: () => void;
  onChoose: () => void;
};

export function ProgramModal({ program, onClose, onChoose }: ProgramModalProps) {
  useEffect(() => {
    if (!program) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [program, onClose]);

  if (!program) {
    return null;
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="program-modal-title">
      <button className="modal__backdrop" type="button" aria-label="Закрыть модальное окно" onClick={onClose} />
      <div className="modal__panel">
        <button className="modal__close" type="button" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        <div className="modal__photo">
          <img src={program.image} alt={program.title} />
        </div>
        <span
          className={`program-card__badge${
            program.badge === "Флагман" ? " program-card__badge--filled" : ""
          }`}
        >
          {program.badge}
        </span>
        <h2 id="program-modal-title">{program.title}</h2>
        <p>{program.description}</p>
        <p className="modal__text">
          Подходит, если вы хотите понятную систему без жёстких запретов,
          перегруза и хаотичных тренировок.
        </p>
        <a className="button button--primary" href="#lead-form" onClick={onChoose}>
          Хочу подобрать программу
        </a>
      </div>
    </div>
  );
}

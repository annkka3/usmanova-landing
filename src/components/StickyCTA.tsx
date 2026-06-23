type StickyCTAProps = {
  isVisible: boolean;
  onClick: () => void;
};

export function StickyCTA({ isVisible, onClick }: StickyCTAProps) {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="sticky-cta" aria-label="Быстрый выбор программы">
      <a className="button button--primary" href="#programs" onClick={onClick}>
        Выбрать программу
      </a>
    </div>
  );
}

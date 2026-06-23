import { FormEvent, useState } from "react";

const goals = [
  "Похудеть",
  "Подтянуть тело",
  "Попа и ягодицы",
  "Плоский живот",
  "Восстановление после родов",
  "Питание",
];

type FormValues = {
  name: string;
  goal: string;
  contact: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  goal: "",
  contact: "",
};

export function LeadForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Введите имя";
    }

    if (!values.goal) {
      nextErrors.goal = "Выберите цель";
    }

    if (!values.contact.trim()) {
      nextErrors.contact = "Оставьте Telegram или телефон";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setIsSubmitted(true);
      setValues(initialValues);
    }
  };

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setIsSubmitted(false);
  };

  return (
    <section className="section lead" id="lead-form" aria-labelledby="lead-title">
      <div className="container lead__grid">
        <div className="lead__content">
          <p className="eyebrow">Подбор программы</p>
          <h2 id="lead-title">Не знаете, с чего начать?</h2>
          <p className="section-lead">
            Оставьте заявку — мы подберём программу под вашу цель
          </p>
        </div>

        <form className="lead-form" noValidate onSubmit={handleSubmit}>
          {isSubmitted && (
            <div className="success-state" role="status">
              Спасибо! Заявка принята. Мы подберём программу и свяжемся с вами.
            </div>
          )}

          <label>
            Имя
            <input
              aria-describedby={errors.name ? "name-error" : undefined}
              aria-invalid={Boolean(errors.name)}
              name="name"
              onChange={(event) => updateValue("name", event.target.value)}
              placeholder="Ваше имя"
              type="text"
              value={values.name}
            />
          </label>
          {errors.name && (
            <p className="form-error" id="name-error">
              {errors.name}
            </p>
          )}

          <label>
            Цель
            <select
              aria-describedby={errors.goal ? "goal-error" : undefined}
              aria-invalid={Boolean(errors.goal)}
              name="goal"
              onChange={(event) => updateValue("goal", event.target.value)}
              value={values.goal}
            >
              <option value="">Выберите цель</option>
              {goals.map((goal) => (
                <option key={goal} value={goal}>
                  {goal}
                </option>
              ))}
            </select>
          </label>
          {errors.goal && (
            <p className="form-error" id="goal-error">
              {errors.goal}
            </p>
          )}

          <label>
            Telegram или телефон
            <input
              aria-describedby={errors.contact ? "contact-error" : undefined}
              aria-invalid={Boolean(errors.contact)}
              name="contact"
              onChange={(event) => updateValue("contact", event.target.value)}
              placeholder="@username или +7"
              type="text"
              value={values.contact}
            />
          </label>
          {errors.contact && (
            <p className="form-error" id="contact-error">
              {errors.contact}
            </p>
          )}

          <button className="button button--primary lead-form__button" type="submit">
            Подобрать программу
          </button>
        </form>
      </div>
    </section>
  );
}

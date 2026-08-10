import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { Button } from './Button';
import { submitBooking, type BookingValues } from '../lib/submitBooking';
import styles from './BookingModal.module.css';

type BookingModalProps = {
  open: boolean;
  onClose: () => void;
};

type Errors = Partial<Record<keyof BookingValues, string>>;

const EMPTY: BookingValues = { name: '', email: '', contact: '', message: '' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

function validate(values: BookingValues): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) {
    errors.name = 'Укажите, как к вам обращаться';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Имя слишком короткое';
  }

  if (!values.email.trim()) {
    errors.email = 'Укажите email для ответа';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Проверьте формат email: например, name@example.com';
  }

  if (values.message.trim().length > 1000) {
    errors.message = 'Сообщение длиннее 1000 символов';
  }

  return errors;
}

export function BookingModal({ open, onClose }: BookingModalProps) {
  const [values, setValues] = useState<BookingValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const titleId = useId();
  const descId = useId();
  const nameId = useId();
  const emailId = useId();
  const contactId = useId();
  const messageId = useId();

  const close = useCallback(() => {
    onClose();
  }, [onClose]);

  // Запоминаем элемент, с которого открыли окно, блокируем прокрутку фона,
  // ставим фокус на первое поле и возвращаем его при закрытии.
  useEffect(() => {
    if (!open) return;

    lastFocused.current = document.activeElement as HTMLElement | null;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const focusTimer = window.setTimeout(() => firstFieldRef.current?.focus(), 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      lastFocused.current?.focus?.();
    };
  }, [open]);

  // Esc закрывает окно, Tab не выходит за его пределы.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [open, close]);

  // Сбрасываем форму после закрытия.
  useEffect(() => {
    if (open) return;
    const timer = window.setTimeout(() => {
      setValues(EMPTY);
      setErrors({});
      setSubmitted(false);
      setStatus('idle');
      setSending(false);
    }, 200);
    return () => window.clearTimeout(timer);
  }, [open]);

  if (!open) return null;

  const update = (field: keyof BookingValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      dialogRef.current
        ?.querySelector<HTMLElement>(`[data-field="${firstKey}"]`)
        ?.focus();
      return;
    }

    setSending(true);
    const result = await submitBooking(values);
    setSending(false);
    setStatus(result.ok ? 'success' : 'error');
  };

  const fieldProps = (field: keyof BookingValues, id: string) => ({
    id,
    'data-field': field,
    value: values[field],
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${id}-error` : undefined,
    className: `${styles.input} ${errors[field] ? styles.inputError : ''}`,
  });

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <button
          type="button"
          className={styles.close}
          onClick={close}
          aria-label="Закрыть окно записи"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {status === 'success' ? (
          <div className={styles.success}>
            <span className={styles.successIcon} aria-hidden="true">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12.5 9.5 18 20 7" />
              </svg>
            </span>
            <h2 id={titleId} className={styles.successTitle}>
              Заявка отправлена
            </h2>
            <p id={descId} className={styles.successText}>
              Спасибо! Я свяжусь с вами в ближайшее время, чтобы согласовать
              время бесплатной фокус-сессии.
            </p>
            <Button onClick={close}>Закрыть</Button>
          </div>
        ) : (
          <>
            <h2 id={titleId} className={styles.title}>
              Записаться на сессию
            </h2>
            <p id={descId} className={styles.subtitle}>
              Оставьте контакты — я напишу вам, чтобы согласовать удобное время
              бесплатной фокус-сессии.
            </p>

            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <div className={styles.field}>
                <label className={styles.label} htmlFor={nameId}>
                  Имя
                </label>
                <input
                  {...fieldProps('name', nameId)}
                  ref={firstFieldRef}
                  type="text"
                  name="name"
                  autoComplete="name"
                  onChange={(event) => update('name', event.target.value)}
                />
                {errors.name ? (
                  <span id={`${nameId}-error`} className={styles.error} role="alert">
                    {errors.name}
                  </span>
                ) : null}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={emailId}>
                  Email
                </label>
                <input
                  {...fieldProps('email', emailId)}
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  onChange={(event) => update('email', event.target.value)}
                />
                {errors.email ? (
                  <span
                    id={`${emailId}-error`}
                    className={styles.error}
                    role="alert"
                  >
                    {errors.email}
                  </span>
                ) : null}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={contactId}>
                  Telegram или телефон{' '}
                  <span className={styles.optional}>— необязательно</span>
                </label>
                <input
                  {...fieldProps('contact', contactId)}
                  type="text"
                  name="contact"
                  onChange={(event) => update('contact', event.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={messageId}>
                  Ваш запрос{' '}
                  <span className={styles.optional}>— необязательно</span>
                </label>
                <textarea
                  {...fieldProps('message', messageId)}
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                  name="message"
                  rows={4}
                  onChange={(event) => update('message', event.target.value)}
                />
                {errors.message ? (
                  <span
                    id={`${messageId}-error`}
                    className={styles.error}
                    role="alert"
                  >
                    {errors.message}
                  </span>
                ) : null}
              </div>

              {status === 'error' ? (
                <p className={styles.error} role="alert">
                  Не удалось отправить заявку. Попробуйте ещё раз или напишите на
                  почту.
                </p>
              ) : null}

              <Button type="submit" fullWidth disabled={sending}>
                {sending ? 'Отправляем…' : 'Отправить заявку'}
              </Button>

              <p className={styles.hint}>
                Форма работает в демо-режиме: данные никуда не отправляются.
                Подключение реального API — в файле src/lib/submitBooking.ts.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

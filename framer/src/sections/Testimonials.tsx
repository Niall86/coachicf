import { useState } from 'react';
import { site } from '../data/site';
import styles from './Testimonials.module.css';

function ArrowIcon({ direction }: { direction: 'prev' | 'next' }) {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" />
      {direction === 'next' ? (
        <>
          <path d="M10.5 8.5 14 12l-3.5 3.5" />
          <path d="M8.5 12H14" />
        </>
      ) : (
        <>
          <path d="M13.5 8.5 10 12l3.5 3.5" />
          <path d="M15.5 12H10" />
        </>
      )}
    </svg>
  );
}

export function Testimonials() {
  const { testimonials } = site;
  const items = testimonials.items;
  const [index, setIndex] = useState(0);
  const multiple = items.length > 1;
  const current = items[index];

  const go = (delta: number) =>
    setIndex((value) => (value + delta + items.length) % items.length);

  return (
    <section
      id="testimonials"
      className={`container ${styles.section}`}
      aria-labelledby="testimonials-title"
    >
      <p className={styles.eyebrow}>{testimonials.eyebrow}</p>
      <h2 id="testimonials-title" className={styles.title}>
        {testimonials.title}
      </h2>

      <div
        className={styles.slider}
        role="group"
        aria-roledescription="карусель"
        aria-label="Отзывы клиентов"
      >
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrev}`}
          onClick={() => go(-1)}
          disabled={!multiple}
          aria-label="Предыдущий отзыв"
        >
          <ArrowIcon direction="prev" />
        </button>

        <figure className={styles.slide} aria-live="polite">
          <blockquote className={styles.quote}>{current.quote}</blockquote>
          <figcaption className={styles.person}>
            <span className={styles.name}>{current.name}</span>
            <span className={styles.role}>{current.role}</span>
          </figcaption>
        </figure>

        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowNext}`}
          onClick={() => go(1)}
          disabled={!multiple}
          aria-label="Следующий отзыв"
        >
          <ArrowIcon direction="next" />
        </button>

        {multiple ? (
          <div className={styles.dots}>
            {items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                onClick={() => setIndex(i)}
                aria-label={`Отзыв ${i + 1} из ${items.length}`}
                aria-current={i === index}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

import { site } from '../data/site';
import styles from './Requests.module.css';

export function Requests() {
  const { requests } = site;
  // Список дублируется, чтобы лента прокручивалась бесшовно.
  const loop = [...requests.items, ...requests.items];

  return (
    <section
      id="requests"
      className={`container ${styles.section}`}
      aria-labelledby="requests-title"
    >
      <h2 id="requests-title" className={styles.title}>
        {requests.title}
      </h2>

      <div className={styles.viewport}>
        <ul className={styles.track}>
          {loop.map((item, index) => (
            <li
              key={`${item.title}-${index}`}
              className={styles.card}
              aria-hidden={index >= requests.items.length ? true : undefined}
            >
              <p className={styles.cardTitle}>{item.title}</p>
              <p className={styles.cardText}>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

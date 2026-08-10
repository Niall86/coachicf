import { site } from '../data/site';
import styles from './Process.module.css';

export function Process() {
  const { process } = site;

  return (
    <section
      id="process"
      className={`container ${styles.section}`}
      aria-labelledby="process-title"
    >
      <h2 id="process-title" className={styles.title}>
        {process.title}
      </h2>

      <ol className={styles.grid}>
        {process.steps.map((step) => (
          <li key={step.num} className={styles.card}>
            <p className={styles.num}>{step.num}</p>
            <p className={styles.cardTitle}>{step.title}</p>
            <p className={styles.cardText}>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

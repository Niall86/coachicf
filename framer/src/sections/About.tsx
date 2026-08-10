import { site } from '../data/site';
import styles from './About.module.css';

export function About() {
  const { about } = site;

  return (
    <section
      id="about"
      className={`container ${styles.section}`}
      aria-labelledby="about-title"
    >
      <p className={styles.eyebrow}>{about.eyebrow}</p>

      <div className={styles.top}>
        <div className={styles.intro}>
          <h2 id="about-title" className={styles.title}>
            {about.title}
          </h2>
          <p className={styles.text}>{about.text}</p>
        </div>

        <div className={styles.media}>
          <img
            src={about.image}
            alt={about.imageAlt}
            width={304}
            height={210}
            loading="lazy"
          />
        </div>
      </div>

      <ul className={styles.grid}>
        {about.cards.map((card) => (
          <li
            key={card.title}
            className={`${styles.card} ${'accent' in card && card.accent ? styles.cardAccent : ''}`}
          >
            <p className={styles.cardTitle}>{card.title}</p>
            <p className={styles.cardText}>{card.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

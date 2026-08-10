import { site } from '../data/site';
import { Button } from '../components/Button';
import styles from './CallToAction.module.css';

type CallToActionProps = {
  onBook: () => void;
};

export function CallToAction({ onBook }: CallToActionProps) {
  const { cta } = site;

  return (
    <section
      id="booking"
      className={`container ${styles.section}`}
      aria-labelledby="cta-title"
    >
      <p className={styles.eyebrow}>{cta.eyebrow}</p>
      <h2 id="cta-title" className={styles.title}>
        {cta.title}
      </h2>
      <p className={styles.text}>{cta.text}</p>
      <Button variant="accent" onClick={onBook}>
        {cta.button}
      </Button>
    </section>
  );
}

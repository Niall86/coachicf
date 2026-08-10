import { site } from '../data/site';
import { Button } from '../components/Button';
import styles from './Pricing.module.css';

type PricingProps = {
  onBook: () => void;
};

export function Pricing({ onBook }: PricingProps) {
  const { pricing } = site;

  return (
    <section
      id="pricing"
      className={`container ${styles.section}`}
      aria-labelledby="pricing-title"
    >
      <h2 id="pricing-title" className={styles.title}>
        {pricing.title}
      </h2>

      <ul className={styles.grid}>
        {pricing.plans.map((plan) => (
          <li
            key={plan.title}
            className={`${styles.card} ${'accent' in plan && plan.accent ? styles.cardAccent : ''}`}
          >
            <p className={styles.cardTitle}>{plan.title}</p>
            <p className={styles.cardText}>{plan.text}</p>
            <p className={styles.price}>{plan.price}</p>
            {'note' in plan && plan.note ? (
              <p className={styles.note}>{plan.note}</p>
            ) : null}
          </li>
        ))}
      </ul>

      <Button onClick={onBook}>{pricing.cta}</Button>
    </section>
  );
}

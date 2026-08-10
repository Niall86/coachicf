import { site } from '../data/site';
import { Button } from '../components/Button';
import styles from './Hero.module.css';

type HeroProps = {
  onBook: () => void;
};

export function Hero({ onBook }: HeroProps) {
  const { hero } = site;

  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.content}>
        <p className={styles.eyebrow}>{hero.eyebrow}</p>
        <h1 id="hero-title" className={styles.title}>
          {hero.title}
        </h1>
        <p className={styles.text}>{hero.text}</p>
        <div className={styles.actions}>
          <Button onClick={onBook}>{hero.primaryCta}</Button>
          <Button as="a" href={hero.secondaryHref} variant="secondary">
            {hero.secondaryCta}
          </Button>
        </div>
      </div>

      <div className={styles.media}>
        <img
          src={hero.image}
          alt={hero.imageAlt}
          width={360}
          height={480}
          loading="eager"
        />
      </div>
    </section>
  );
}

import { site } from '../data/site';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <a className={styles.brand} href="#top" aria-label="Наверх">
        <img
          className={styles.brandMark}
          src={site.brand.logo}
          alt=""
          width={40}
          height={31}
          loading="lazy"
        />
        <span className={styles.brandName}>{site.brand.name}</span>
      </a>

      <nav className={styles.links} aria-label="Контакты">
        {site.footer.links.map((link) => (
          <a
            key={link.label}
            className={styles.link}
            href={link.href}
            {...(link.href.startsWith('http')
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

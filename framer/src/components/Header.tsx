import { useEffect, useId, useState } from 'react';
import { site } from '../data/site';
import { Button } from './Button';
import styles from './Header.module.css';

type HeaderProps = {
  onBook: () => void;
};

export function Header({ onBook }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // Закрываем мобильное меню по Esc и при переходе на десктопную ширину.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label="На главную">
          <img
            className={styles.brandMark}
            src={site.brand.logo}
            alt={site.brand.logoAlt}
            width={40}
            height={31}
          />
          <span className={styles.brandName}>{site.brand.name}</span>
        </a>

        <nav className={styles.nav} aria-label="Основная навигация">
          {site.nav.map((item) => (
            <a key={item.href} className={styles.navLink} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.action}>
          <Button onClick={onBook}>Записаться</Button>
        </div>

        <button
          type="button"
          className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.burgerBox} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        id={panelId}
        className={`${styles.panel} ${open ? styles.panelOpen : ''}`}
        {...(open ? {} : { inert: '' as unknown as boolean })}
      >
        <div className={styles.panelInner}>
          <nav className={styles.panelList} aria-label="Мобильная навигация">
            {site.nav.map((item) => (
              <a
                key={item.href}
                className={styles.panelLink}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className={styles.panelAction}>
            <Button
              fullWidth
              onClick={() => {
                setOpen(false);
                onBook();
              }}
            >
              Записаться
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

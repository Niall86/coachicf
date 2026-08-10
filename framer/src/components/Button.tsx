import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'accent';

type CommonProps = {
  variant?: Variant;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };

type LinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a'; href: string };

function classes(variant: Variant, fullWidth?: boolean, extra?: string) {
  return [styles.button, styles[variant], fullWidth ? styles.fullWidth : '', extra]
    .filter(Boolean)
    .join(' ');
}

export function Button(props: ButtonProps | LinkProps) {
  if (props.as === 'a') {
    const { as: _as, variant = 'primary', fullWidth, className, children, ...rest } =
      props;
    return (
      <a className={classes(variant, fullWidth, className)} {...rest}>
        {children}
      </a>
    );
  }

  const {
    as: _as,
    variant = 'primary',
    fullWidth,
    className,
    children,
    type = 'button',
    ...rest
  } = props;

  return (
    <button type={type} className={classes(variant, fullWidth, className)} {...rest}>
      {children}
    </button>
  );
}

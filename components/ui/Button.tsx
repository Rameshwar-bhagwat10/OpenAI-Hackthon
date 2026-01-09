import { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
}

export default function Button({ children, variant = 'primary', ...props }: ButtonProps) {
  return <button {...props}>{children}</button>;
}

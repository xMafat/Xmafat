import { ButtonHTMLAttributes, ReactNode } from 'react';
import Link from 'next/link';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  href?: string;
  children: ReactNode;
}

export function Button({ variant = 'primary', href, children, className = '', ...props }: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-button font-medium text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-electric-blue/50';
  
  const variants = {
    primary: 'bg-electric-blue text-white hover:bg-electric-blue/90 hover:shadow-glow hover:scale-105',
    secondary: 'bg-transparent border-2 border-electric-blue text-electric-blue hover:bg-electric-blue/10 hover:border-electric-blue/80 hover:scale-105',
    danger: 'bg-red-600 text-app-fg hover:bg-red-700 hover:shadow-lg hover:scale-105',
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}

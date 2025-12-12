import { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
}

export function Card({ children, className = '', padded = true, ...props }: CardProps) {
  return (
    <div
      className={`bg-white/5 backdrop-blur-glass border border-white/10 shadow-glass rounded-lg transition-all duration-300 hover:scale-105 hover:border-electric-blue/30 ${
        padded ? 'p-6' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

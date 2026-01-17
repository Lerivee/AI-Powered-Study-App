import React from 'react';
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}
export function Card({
  children,
  className = '',
  hover = false,
  ...props
}: CardProps) {
  return <div className={`
        bg-black border border-neutral-800 rounded-xl overflow-hidden
        ${hover ? 'transition-all duration-200 hover:border-neutral-600 hover:bg-neutral-900/50' : ''}
        ${className}
      `} {...props}>
      {children}
    </div>;
}
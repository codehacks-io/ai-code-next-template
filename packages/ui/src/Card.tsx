import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
}

export function Card({ children, className = '', title, description }: CardProps) {
  return (
    <div className={`bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 ${className}`}>
      {title && (
        <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-slate-100">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-slate-600 dark:text-slate-400 mb-4">
          {description}
        </p>
      )}
      <div>{children}</div>
    </div>
  );
}

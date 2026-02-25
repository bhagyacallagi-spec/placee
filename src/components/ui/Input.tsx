import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
      {label && (
        <label
          style={{
            fontSize: '0.9375rem',
            fontWeight: 500,
            color: 'var(--color-text-primary)',
          }}
        >
          {label}
        </label>
      )}
      <input className={className} {...props} />
      {error && (
        <span
          style={{
            fontSize: '0.875rem',
            color: 'var(--color-error)',
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
};

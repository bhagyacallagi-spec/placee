import React from 'react';

interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

export const ContextHeader: React.FC<ContextHeaderProps> = ({
  headline,
  subtext,
}) => {
  return (
    <div
      style={{
        padding: 'var(--space-40)',
        borderBottom: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-background)',
      }}
    >
      <h1
        style={{
          marginBottom: 'var(--space-16)',
          maxWidth: '720px',
        }}
      >
        {headline}
      </h1>
      <p
        style={{
          fontSize: '1.0625rem',
          color: 'var(--color-text-secondary)',
          maxWidth: '720px',
          lineHeight: 1.7,
        }}
      >
        {subtext}
      </p>
    </div>
  );
};

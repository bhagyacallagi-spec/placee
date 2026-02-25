import React from 'react';

interface SecondaryPanelProps {
  stepExplanation: string;
  promptText: string;
  onCopy: () => void;
  onBuildInLovable: () => void;
  onItWorked: () => void;
  onError: () => void;
  onAddScreenshot: () => void;
}

export const SecondaryPanel: React.FC<SecondaryPanelProps> = ({
  stepExplanation,
  promptText,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
}) => {
  return (
    <aside
      style={{
        width: '30%',
        minWidth: '320px',
        padding: 'var(--space-24)',
        borderLeft: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-card)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-24)',
      }}
    >
      <div>
        <h3
          style={{
            fontSize: '1.125rem',
            marginBottom: 'var(--space-16)',
            fontFamily: 'var(--font-serif)',
          }}
        >
          Step Explanation
        </h3>
        <p
          style={{
            fontSize: '0.9375rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7,
          }}
        >
          {stepExplanation}
        </p>
      </div>

      <div>
        <h3
          style={{
            fontSize: '1.125rem',
            marginBottom: 'var(--space-16)',
            fontFamily: 'var(--font-serif)',
          }}
        >
          Prompt
        </h3>
        <div
          style={{
            backgroundColor: 'var(--color-background)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-16)',
            fontFamily: 'monospace',
            fontSize: '0.875rem',
            lineHeight: 1.6,
            color: 'var(--color-text-primary)',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            marginBottom: 'var(--space-16)',
          }}
        >
          {promptText}
        </div>
        <button className="btn-secondary" onClick={onCopy} style={{ width: '100%' }}>
          Copy to Clipboard
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-8)',
        }}
      >
        <button className="btn-primary" onClick={onBuildInLovable}>
          Build in Lovable
        </button>
        <button className="btn-secondary" onClick={onItWorked}>
          It Worked
        </button>
        <button className="btn-secondary" onClick={onError}>
          Report Error
        </button>
        <button className="btn-secondary" onClick={onAddScreenshot}>
          Add Screenshot
        </button>
      </div>
    </aside>
  );
};

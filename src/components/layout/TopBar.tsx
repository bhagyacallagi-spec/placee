import React from 'react';

interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: 'not-started' | 'in-progress' | 'shipped';
}

export const TopBar: React.FC<TopBarProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
}) => {
  const getStatusBadgeClass = () => {
    switch (status) {
      case 'not-started':
        return 'badge-not-started';
      case 'in-progress':
        return 'badge-in-progress';
      case 'shipped':
        return 'badge-shipped';
      default:
        return 'badge-not-started';
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case 'not-started':
        return 'Not Started';
      case 'in-progress':
        return 'In Progress';
      case 'shipped':
        return 'Shipped';
      default:
        return 'Not Started';
    }
  };

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'var(--space-16) var(--space-40)',
        borderBottom: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-card)',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '1.125rem',
          fontWeight: 600,
          color: 'var(--color-text-primary)',
        }}
      >
        {projectName}
      </div>

      <div
        style={{
          fontSize: '0.9375rem',
          color: 'var(--color-text-secondary)',
          fontWeight: 500,
        }}
      >
        Step {currentStep} / {totalSteps}
      </div>

      <div className={`badge ${getStatusBadgeClass()}`}>{getStatusLabel()}</div>
    </header>
  );
};

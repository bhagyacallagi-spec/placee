import React from 'react';

type BadgeStatus = 'not-started' | 'in-progress' | 'shipped';

interface BadgeProps {
  status: BadgeStatus;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ status, children }) => {
  const getBadgeClass = () => {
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

  return <span className={`badge ${getBadgeClass()}`}>{children}</span>;
};

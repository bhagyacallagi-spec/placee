import React from 'react';
import { TopBar } from './TopBar';
import { ContextHeader } from './ContextHeader';
import { SecondaryPanel } from './SecondaryPanel';
import { ProofFooter } from './ProofFooter';

interface MainLayoutProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: 'not-started' | 'in-progress' | 'shipped';
  headline: string;
  subtext: string;
  stepExplanation: string;
  promptText: string;
  onCopy: () => void;
  onBuildInLovable: () => void;
  onItWorked: () => void;
  onError: () => void;
  onAddScreenshot: () => void;
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
  headline,
  subtext,
  stepExplanation,
  promptText,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
  children,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <TopBar
        projectName={projectName}
        currentStep={currentStep}
        totalSteps={totalSteps}
        status={status}
      />

      <ContextHeader headline={headline} subtext={subtext} />

      <div
        style={{
          display: 'flex',
          flex: 1,
        }}
      >
        <main
          style={{
            flex: 1,
            padding: 'var(--space-40)',
            minWidth: 0,
          }}
        >
          {children}
        </main>

        <SecondaryPanel
          stepExplanation={stepExplanation}
          promptText={promptText}
          onCopy={onCopy}
          onBuildInLovable={onBuildInLovable}
          onItWorked={onItWorked}
          onError={onError}
          onAddScreenshot={onAddScreenshot}
        />
      </div>

      <ProofFooter />
    </div>
  );
};

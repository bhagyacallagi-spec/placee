import { MainLayout } from './components/layout';
import { Card, Button, Input } from './components/ui';

function App() {
  const handleCopy = () => {
    navigator.clipboard.writeText('Sample prompt text for the build system');
  };

  return (
    <MainLayout
      projectName="KodNest Premium Build System"
      currentStep={1}
      totalSteps={5}
      status="in-progress"
      headline="Design System Foundation"
      subtext="Establish the core visual language, component library, and layout structure that will power all KodNest Premium applications."
      stepExplanation="This step creates the foundational design tokens, CSS variables, and base components. All subsequent steps will build upon this foundation."
      promptText={`Create a premium SaaS design system with:
- Calm, intentional aesthetic
- Maximum 4 colors
- Serif headings, sans-serif body
- Consistent 8px spacing scale
- No gradients, no glassmorphism`}
      onCopy={handleCopy}
      onBuildInLovable={() => console.log('Build in Lovable')}
      onItWorked={() => console.log('It Worked')}
      onError={() => console.log('Error')}
      onAddScreenshot={() => console.log('Add Screenshot')}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-24)',
        }}
      >
        <Card>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              marginBottom: 'var(--space-16)',
            }}
          >
            Component Showcase
          </h3>
          <p
            style={{
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--space-24)',
            }}
          >
            This card demonstrates the design system components. All elements
            follow the consistent spacing, typography, and color rules.
          </p>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-16)',
              maxWidth: '400px',
            }}
          >
            <Input
              label="Example Input"
              placeholder="Enter text here..."
            />

            <div
              style={{
                display: 'flex',
                gap: 'var(--space-16)',
                marginTop: 'var(--space-8)',
              }}
            >
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary Action</Button>
            </div>
          </div>
        </Card>

        <Card>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              marginBottom: 'var(--space-16)',
            }}
          >
            Design Principles
          </h3>
          <ul
            style={{
              color: 'var(--color-text-secondary)',
              lineHeight: 1.8,
              paddingLeft: 'var(--space-24)',
            }}
          >
            <li>Calm, intentional, coherent, confident</li>
            <li>No flashy elements or animation noise</li>
            <li>Consistent 8px spacing scale (8, 16, 24, 40, 64)</li>
            <li>Maximum 4 colors across the entire system</li>
            <li>Generous whitespace as part of the design</li>
          </ul>
        </Card>
      </div>
    </MainLayout>
  );
}

export default App

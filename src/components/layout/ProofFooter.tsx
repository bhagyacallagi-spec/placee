import React, { useState } from 'react';

interface ProofItem {
  id: string;
  label: string;
  checked: boolean;
  proofInput: string;
}

interface ProofFooterProps {
  items?: ProofItem[];
  onItemChange?: (items: ProofItem[]) => void;
}

const defaultItems: ProofItem[] = [
  { id: 'ui-built', label: 'UI Built', checked: false, proofInput: '' },
  { id: 'logic-working', label: 'Logic Working', checked: false, proofInput: '' },
  { id: 'test-passed', label: 'Test Passed', checked: false, proofInput: '' },
  { id: 'deployed', label: 'Deployed', checked: false, proofInput: '' },
];

export const ProofFooter: React.FC<ProofFooterProps> = ({
  items: controlledItems,
  onItemChange,
}) => {
  const [internalItems, setInternalItems] = useState<ProofItem[]>(defaultItems);
  const items = controlledItems ?? internalItems;
  const setItems = onItemChange ?? setInternalItems;

  const handleCheckboxChange = (id: string) => {
    const newItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setItems(newItems);
  };

  const handleProofInputChange = (id: string, value: string) => {
    const newItems = items.map((item) =>
      item.id === id ? { ...item, proofInput: value } : item
    );
    setItems(newItems);
  };

  return (
    <footer
      style={{
        padding: 'var(--space-24) var(--space-40)',
        borderTop: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-card)',
      }}
    >
      <h3
        style={{
          fontSize: '1rem',
          marginBottom: 'var(--space-16)',
          fontFamily: 'var(--font-serif)',
          fontWeight: 600,
        }}
      >
        Proof Checklist
      </h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 'var(--space-24)',
        }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-8)',
            }}
          >
            <label className="checkbox">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => handleCheckboxChange(item.id)}
              />
              <span
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                }}
              >
                {item.label}
              </span>
            </label>
            {item.checked && (
              <input
                type="text"
                placeholder="Enter proof details..."
                value={item.proofInput}
                onChange={(e) => handleProofInputChange(item.id, e.target.value)}
                style={{
                  fontSize: '0.875rem',
                  marginLeft: '26px',
                }}
              />
            )}
          </div>
        ))}
      </div>
    </footer>
  );
};

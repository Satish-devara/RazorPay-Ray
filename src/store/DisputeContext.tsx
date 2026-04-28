import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Transaction } from '../types';

interface DisputeContextType {
  transactions: Transaction[];
  activeTransactionId: string | null;
  setActiveTransactionId: (id: string | null) => void;
  resolveTransaction: (id: string) => void;
  addWebhookTransaction: (tx: Transaction) => void;
}

const mockTransactions: Transaction[] = [
  {
    id: 'tx_1001',
    customerName: 'Sarah Jenkins',
    amount: 1450.00,
    currency: 'USD',
    date: '2023-10-24T14:30:00Z',
    status: 'High Risk',
    winProbability: 92,
    summary: 'Multiple high-value purchases from new IP. Address mismatch.',
    aiNarrativeSteps: [
      'Scanning IP logs... (Mismatch detected)',
      'Verifying Delivery Signature... (Signed by neighbor)',
      'Cross-referencing Purchase History... (First time buyer)'
    ],
    evidence: [
      { id: 'e1', type: 'IP_MATCH', title: 'IP Mismatch', certainty: 100, description: 'Billing IP is in NY, Shipping is in CA.' },
      { id: 'e2', type: 'PROOF_OF_DELIVERY', title: 'Proof of Delivery', certainty: 85, description: 'FedEx API confirms delivery to neighbor.' },
    ]
  },
  {
    id: 'tx_1002',
    customerName: 'Michael Chen',
    amount: 85.50,
    currency: 'USD',
    date: '2023-10-24T12:15:00Z',
    status: 'Needs Attention',
    winProbability: 65,
    summary: 'Claimed not received, but tracking shows delivered to front porch.',
    aiNarrativeSteps: [
      'Scanning IP logs... (Match)',
      'Verifying Delivery Signature... (No signature, porch drop off)',
      'Analyzing Customer Sentiment... (Frustrated)'
    ],
    evidence: [
      { id: 'e3', type: 'PROOF_OF_DELIVERY', title: 'Proof of Delivery', certainty: 90, description: 'USPS confirms delivery to front porch.' },
      { id: 'e4', type: 'CHAT_HISTORY', title: 'Customer Chat History', certainty: 70, description: 'Sentiment: Frustrated. Mentioned "package stolen".' },
    ]
  },
  {
    id: 'tx_1003',
    customerName: 'Elena Rodriguez',
    amount: 3200.00,
    currency: 'USD',
    date: '2023-10-23T09:45:00Z',
    status: 'Under Review',
    winProbability: 40,
    summary: 'Friendly fraud suspected. Consistent buyer, sudden chargeback.',
    aiNarrativeSteps: [
      'Cross-referencing Purchase History... (15 previous orders)',
      'Verifying Delivery Signature... (Signed by Elena)',
      'Analyzing Device Fingerprint... (Match with previous orders)'
    ],
    evidence: [
      { id: 'e5', type: 'DEVICE_FINGERPRINT', title: 'Device Fingerprint', certainty: 95, description: 'Device matches 15 previous successful orders.' },
      { id: 'e6', type: 'PROOF_OF_DELIVERY', title: 'Proof of Delivery', certainty: 98, description: 'FedEx API confirms signature by E. Rodriguez.' },
    ]
  }
];

const DisputeContext = createContext<DisputeContextType | undefined>(undefined);

export const DisputeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [activeTransactionId, setActiveTransactionId] = useState<string | null>(mockTransactions[0].id);

  const resolveTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.map(tx => 
      tx.id === id ? { ...tx, status: 'Recovered' as const } : tx
    ));
  }, []);

  const addWebhookTransaction = useCallback((tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
  }, []);

  return (
    <DisputeContext.Provider value={{
      transactions,
      activeTransactionId,
      setActiveTransactionId,
      resolveTransaction,
      addWebhookTransaction
    }}>
      {children}
    </DisputeContext.Provider>
  );
};

export const useDispute = () => {
  const context = useContext(DisputeContext);
  if (context === undefined) {
    throw new Error('useDispute must be used within a DisputeProvider');
  }
  return context;
};

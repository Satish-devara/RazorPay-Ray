export type TransactionStatus = 'High Risk' | 'Needs Attention' | 'Under Review' | 'Recovered';

export interface EvidenceMarker {
  id: string;
  type: 'IP_MATCH' | 'PROOF_OF_DELIVERY' | 'CHAT_HISTORY' | 'DEVICE_FINGERPRINT';
  title: string;
  certainty: number;
  description: string;
}

export interface Transaction {
  id: string;
  customerName: string;
  amount: number;
  currency: string;
  date: string;
  status: TransactionStatus;
  winProbability: number;
  summary: string;
  aiNarrativeSteps: string[];
  evidence: EvidenceMarker[];
  isNew?: boolean;
}

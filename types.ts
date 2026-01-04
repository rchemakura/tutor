
export enum ServiceCategory {
  TUTORING = 'TUTORING',
  COUNSELING = 'COUNSELING'
}

export interface FeedbackResult {
  score?: number;
  strengths: string[];
  improvements: string[];
  detailedAnalysis: string;
}

export interface QuoteResult {
  packageName: string;
  estimatedPrice: string;
  includedServices: string[];
  strategicRationale: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

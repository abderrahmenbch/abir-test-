export enum AppView {
  HOME = 'HOME',
  SPECIALIZED_CARE = 'SPECIALIZED_CARE',
  CHILDCARE = 'CHILDCARE',
  CONSULTING = 'CONSULTING',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface CareRequest {
  parentName: string;
  contactNumber: string;
  childName: string;
  childAge: string;
  needsDescription: string;
  serviceType: 'SPECIALIZED' | 'STANDARD';
  dateRequired: string;
}

export interface ServiceFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  view: AppView;
  color: string;
}
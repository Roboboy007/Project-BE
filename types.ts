
export enum View {
  DASHBOARD = 'DASHBOARD',
  LIVE_FEED = 'LIVE_FEED',
  TRAINING = 'TRAINING',
  DATASET = 'DATASET',
  ALERTS = 'ALERTS'
}

export interface Detection {
  id: string;
  label: string;
  confidence: number;
  timestamp: string;
  location: string;
  image?: string;
  status: 'PENDING' | 'VERIFIED' | 'FALSE_POSITIVE';
}

export interface TrainingMetric {
  epoch: number;
  loss: number;
  mAP50: number;
  mAP50_95: number;
}

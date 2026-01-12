export enum AppMode {
  VISION = 'VISION',
  BOARD = 'BOARD',
  TYPE = 'TYPE'
}

export interface QuickPhrase {
  id: string;
  label: string;
  text: string;
  icon: string; // Lucide icon name or emoji
  category: 'needs' | 'feelings' | 'social' | 'medical';
}

export interface HistoryItem {
  id: string;
  text: string;
  timestamp: number;
  source: 'vision' | 'board' | 'type';
}

export interface PredictionResult {
  sentences: string[];
}
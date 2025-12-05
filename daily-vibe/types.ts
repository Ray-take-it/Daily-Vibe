export interface Affirmation {
  id: number;
  text: string;
  category: 'work' | 'exercise' | 'mindfulness';
}

export interface NewsItem {
  title: string;
  summary: string;
  source?: string;
  url?: string;
}

export interface DailyState {
  count: number;
  date: string;
  generatedAffirmations: Affirmation[];
}

export enum RabbitState {
  IDLE = 'idle',
  HAPPY = 'happy',
  STRETCH = 'stretch',
  YAWN = 'yawn',
  SLEEP = 'sleep'
}

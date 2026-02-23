export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface Score {
  hole: number;
  par: number;
  strokes: number;
}

export interface Round {
  id: string;
  date: string;
  courseName: string;
  scores: Score[];
  totalScore: number;
}

export enum ViewState {
  AUTH = 'AUTH',
  DASHBOARD = 'DASHBOARD',
  COACH = 'COACH',
  SCORECARD = 'SCORECARD',
  PROFILE = 'PROFILE',
  TOURNAMENT_LIST = 'TOURNAMENT_LIST',
  TOURNAMENT_DETAIL = 'TOURNAMENT_DETAIL',
  TOURNAMENT_EDIT = 'TOURNAMENT_EDIT'
}
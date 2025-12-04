export interface SeoResult {
  mainKeyword: string;
  slug: string;
  metaDescription: string;
  subtitles: string[];
  tags: string[];
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
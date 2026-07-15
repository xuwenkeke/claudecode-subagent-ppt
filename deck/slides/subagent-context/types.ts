import type { ReactNode } from 'react';

export interface CardData {
  title: string;
  body: ReactNode;
}

export interface SlideData {
  layout: 'cover' | 'section' | 'emphasis' | 'question' | 'code' | 'links' | 'steps' | 'bullets' | 'cards' | 'cards-2x2' | 'cards-2' | 'cards-3' | 'comparison' | 'left-right' | 'principle' | 'closing';
  eyebrow: string;
  title: string;
  titleLines?: string[];
  body?: string;
  bullets?: string[];
  code?: string;
  cards?: CardData[];
  left?: { title: string; bullets: string[] };
  right?: { title: string; bullets: string[] };
  leftTitle?: string;
  rightTitle?: string;
  highlight?: string;
  quote?: string;
}

export interface SlideProps {
  data: SlideData;
}

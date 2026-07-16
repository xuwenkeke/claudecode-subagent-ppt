import type { ReactNode } from 'react';

export interface CardData {
  title: ReactNode;
  body: ReactNode;
}

export interface SlideData {
  layout: 'cover' | 'section' | 'emphasis' | 'question' | 'code' | 'links' | 'steps' | 'bullets' | 'cards' | 'cards-2x2' | 'cards-2' | 'cards-3' | 'comparison' | 'left-right' | 'principle' | 'closing' | 'table' | 'image';
  eyebrow: string;
  title: ReactNode;
  titleLines?: string[];
  body?: string;
  bullets?: string[];
  code?: string;
  cards?: CardData[];
  left?: { title: ReactNode; bullets: string[] };
  right?: { title: ReactNode; bullets: string[] };
  leftTitle?: ReactNode;
  rightTitle?: ReactNode;
  highlight?: string;
  quote?: string;
  image?: { src: string; alt?: string };
  table?: { headers: string[]; rows: string[][] };
}

export interface SlideProps {
  data: SlideData;
}

export interface CardData {
  title: string;
  body: string;
}

export interface SlideData {
  layout: 'cover' | 'section' | 'emphasis' | 'question' | 'code' | 'links' | 'steps' | 'bullets' | 'cards' | 'cards-2x2' | 'cards-2' | 'cards-3' | 'comparison' | 'left-right' | 'principle' | 'closing';
  eyebrow: string;
  title: string;
  body?: string;
  bullets?: string[];

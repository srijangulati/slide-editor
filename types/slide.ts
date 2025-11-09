export interface TextElement {
  id: string;
  type: 'text';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  fontWeight: string;
  color: string;
}

export interface Slide {
  id: string;
  elements: TextElement[];
}

export interface SlideDocument {
  slides: Slide[];
}


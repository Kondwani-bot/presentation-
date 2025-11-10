export enum SlideType {
  TITLE = 'TITLE',
  CONTENT = 'CONTENT',
  END = 'END',
}

export enum InteractiveExampleType {
  ARITHMETIC = 'ARITHMETIC',
  RELATIONAL = 'RELATIONAL',
  LOGICAL = 'LOGICAL',
  ASSIGNMENT = 'ASSIGNMENT',
  INCREMENT_DECREMENT = 'INCREMENT_DECREMENT',
  BITWISE = 'BITWISE',
  TERNARY = 'TERNARY',
  COMMA = 'COMMA',
}

export interface SlideData {
  type: SlideType;
  title: string;
  presenters?: string[];
  operators?: string;
  description?: string;
  example?: string;
  code?: string;
  interactiveExampleType?: InteractiveExampleType;
}

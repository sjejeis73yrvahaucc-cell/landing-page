
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  result: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export enum FormStep {
  GOAL = 1,
  SCORE = 2,
  CONTACT = 3,
  SUCCESS = 4
}

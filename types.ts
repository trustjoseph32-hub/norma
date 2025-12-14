
export interface NavItem {
  label: string;
  href: string;
}

export interface Testimonial {
  role: string;
  before: string;
  after: string;
  quote: string;
}

export interface StackItem {
  title: string;
  description: string;
  value: string;
}

export interface TransformationRow {
  aspect: string;
  before: string;
  after: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "Drivetrain" | "Wheels" | "Frames" | "Components" | "Accessories";
  weight: number; // in grams
  material: string;
  price: number;
  stock: number;
  technologies: string[];
  compatibility: string[];
  description: string;
  performanceBenefit: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

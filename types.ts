export interface TimelineItem {
  title: string;
  meta: string;
  timeframe: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string; // Using picsum for placeholders or generic URLs
  description: string;
  tags: string[];
  link?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
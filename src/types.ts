export interface ReviewItem {
  id: string;
  type: 'issue' | 'suggestion' | 'praise';
  title: string;
  description: string;
}

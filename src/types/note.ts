export interface Note {
  id: string;
  title: string;
  content: string; // BlockNote JSON stringified
  createdAt: number;
  updatedAt: number;
}

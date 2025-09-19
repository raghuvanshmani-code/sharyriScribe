
export type Poem = {
  id: string;
  userId: string;
  scenario: string;
  emotion: string;
  keywords?: string;
  content: string;
  createdAt: Date; // Changed from Timestamp
};

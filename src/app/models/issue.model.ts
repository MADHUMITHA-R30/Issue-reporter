export interface Issue {
  description: string;
  location: string;
  photo: string; // citizen uploaded photo
  category: string; // dropdown + other
  department: string; // auto from category
  status: string; // Submitted / Acknowledged / Resolved
  beforePhoto?: string; // admin uploaded before fix photo
  afterPhoto?: string; // admin uploaded after fix photo
  username: string; // citizen username who reported
  voiceNote?: string | null;
  latitude?: number;
  longitude?: number;
}

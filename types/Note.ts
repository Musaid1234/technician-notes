export type NoteStatus = 'Open' | 'In Progress' | 'Done';

export type Note = {
  id: string;
  title: string;
  description: string;
  status: NoteStatus;
  photoUri?: string;
  updatedAt: string;
};

export type CreateNoteInput = Omit<Note, 'id' | 'updatedAt'>;
export type UpdateNoteInput = Partial<CreateNoteInput>;

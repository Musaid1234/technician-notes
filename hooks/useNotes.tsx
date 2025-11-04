import { useCallback, useEffect, useState } from 'react';
import uuid from 'react-native-uuid';
import { storageService } from '../services/storage';
import { CreateNoteInput, Note, UpdateNoteInput } from '../types/Note';

const SEED_NOTES: Note[] = [
  {
    id: uuid.v4() as string,
    title: 'Check HVAC System',
    description:
      'Inspect cooling system at Building A. Check refrigerant levels and clean filters.',
    status: 'Open',
    updatedAt: new Date().toISOString(),
  },
  {
    id: uuid.v4() as string,
    title: 'Repair Electrical Panel',
    description:
      'Main electrical panel at Site B needs urgent repair. Safety hazard reported.',
    status: 'In Progress',
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadNotes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const isInitialized = await storageService.isInitialized();

      if (!isInitialized) {
        await storageService.saveNotes(SEED_NOTES);
        await storageService.setInitialized();
        setNotes(SEED_NOTES);
      } else {
        const loadedNotes = await storageService.getAllNotes();
        setNotes(loadedNotes);
      }
    } catch (err) {
      setError('Failed to load notes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const createNote = useCallback(
    async (input: CreateNoteInput): Promise<Note> => {
      try {
        const newNote: Note = {
          id: uuid.v4() as string,
          ...input,
          updatedAt: new Date().toISOString(),
        };

        const updatedNotes = [newNote, ...notes];
        await storageService.saveNotes(updatedNotes);
        setNotes(updatedNotes);

        return newNote;
      } catch (err) {
        setError('Failed to create note');
        throw err;
      }
    },
    [notes]
  );

  const updateNote = useCallback(
    async (id: string, input: UpdateNoteInput): Promise<void> => {
      try {
        const updatedNotes = notes.map(note =>
          note.id === id
            ? { ...note, ...input, updatedAt: new Date().toISOString() }
            : note
        );

        await storageService.saveNotes(updatedNotes);
        setNotes(updatedNotes);
      } catch (err) {
        setError('Failed to update note');
        throw err;
      }
    },
    [notes]
  );

  const deleteNote = useCallback(
    async (id: string): Promise<void> => {
      try {
        const updatedNotes = notes.filter(note => note.id !== id);
        await storageService.saveNotes(updatedNotes);
        setNotes(updatedNotes);
      } catch (err) {
        setError('Failed to delete note');
        throw err;
      }
    },
    [notes]
  );

  const getNoteById = useCallback(
    (id: string): Note | undefined => {
      return notes.find(note => note.id === id);
    },
    [notes]
  );

  const seedNotes = useCallback(async (): Promise<void> => {
    try {
      await storageService.saveNotes(SEED_NOTES);
      setNotes(SEED_NOTES);
    } catch (err) {
      setError('Failed to seed notes');
      throw err;
    }
  }, []);

  const clearAllNotes = useCallback(async (): Promise<void> => {
    try {
      await storageService.clearAll();
      setNotes([]);
    } catch (err) {
      setError('Failed to clear notes');
      throw err;
    }
  }, []);

  return {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    getNoteById,
    refreshNotes: loadNotes,
    seedNotes,
    clearAllNotes,
  };
};

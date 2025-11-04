import AsyncStorage from '@react-native-async-storage/async-storage';
import { storageService } from '../services/storage';
import { Note } from '../types/Note';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
  multiRemove: jest.fn(),
}));

describe('Storage Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('saveNotes', () => {
    it('should save notes to AsyncStorage', async () => {
      const mockNotes: Note[] = [
        {
          id: '1',
          title: 'Test Note',
          description: 'Test Description',
          status: 'Open',
          updatedAt: new Date().toISOString(),
        },
      ];

      await storageService.saveNotes(mockNotes);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@technician_notes',
        JSON.stringify(mockNotes)
      );
    });
  });

  describe('getAllNotes', () => {
    it('should return empty array when no notes exist', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const notes = await storageService.getAllNotes();

      expect(notes).toEqual([]);
    });

    it('should return parsed notes from storage', async () => {
      const mockNotes: Note[] = [
        {
          id: '1',
          title: 'Test Note',
          description: 'Test Description',
          status: 'Open',
          updatedAt: new Date().toISOString(),
        },
      ];

      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
        JSON.stringify(mockNotes)
      );

      const notes = await storageService.getAllNotes();

      expect(notes).toEqual(mockNotes);
    });
  });

  describe('clearAll', () => {
    it('should clear all notes from storage', async () => {
      await storageService.clearAll();

      expect(AsyncStorage.multiRemove).toHaveBeenCalledWith([
        '@technician_notes',
        '@notes_initialized',
      ]);
    });
  });
});

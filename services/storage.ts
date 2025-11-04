import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../types/Note';

const NOTES_KEY = '@technician_notes';
const INITIALIZED_KEY = '@notes_initialized';

export const storageService = {
  async getAllNotes(): Promise<Note[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(NOTES_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error loading notes:', error);
      return [];
    }
  },

  async saveNotes(notes: Note[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(notes);
      await AsyncStorage.setItem(NOTES_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving notes:', error);
      throw error;
    }
  },

  async getNoteById(id: string): Promise<Note | null> {
    try {
      const notes = await this.getAllNotes();
      return notes.find(note => note.id === id) || null;
    } catch (error) {
      console.error('Error loading note:', error);
      return null;
    }
  },

  async isInitialized(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(INITIALIZED_KEY);
      return value === 'true';
    } catch (error) {
      return false;
    }
  },

  async setInitialized(): Promise<void> {
    try {
      await AsyncStorage.setItem(INITIALIZED_KEY, 'true');
    } catch (error) {
      console.error('Error setting initialized flag:', error);
    }
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([NOTES_KEY, INITIALIZED_KEY]);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};

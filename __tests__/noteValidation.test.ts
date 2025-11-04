import { validateDescription, validateTitle } from '../utils/validation';

describe('Note Validation', () => {
  describe('validateTitle', () => {
    it('should return error for empty title', () => {
      expect(validateTitle('')).toBe('Title is required');
      expect(validateTitle('   ')).toBe('Title is required');
    });

    it('should return error for title less than 2 characters', () => {
      expect(validateTitle('a')).toBe('Title must be at least 2 characters');
    });

    it('should return error for title more than 80 characters', () => {
      const longTitle = 'a'.repeat(81);
      expect(validateTitle(longTitle)).toBe(
        'Title must be less than 80 characters'
      );
    });

    it('should return null for valid title', () => {
      expect(validateTitle('Valid Title')).toBeNull();
      expect(validateTitle('ab')).toBeNull();
      expect(validateTitle('a'.repeat(80))).toBeNull();
    });
  });

  describe('validateDescription', () => {
    it('should return error for description more than 2000 characters', () => {
      const longDescription = 'a'.repeat(2001);
      expect(validateDescription(longDescription)).toBe(
        'Description must be less than 2000 characters'
      );
    });

    it('should return null for valid description', () => {
      expect(validateDescription('')).toBeNull();
      expect(validateDescription('Valid description')).toBeNull();
      expect(validateDescription('a'.repeat(2000))).toBeNull();
    });
  });
});

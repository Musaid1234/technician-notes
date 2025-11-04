export const validateTitle = (title: string): string | null => {
  if (!title || title.trim().length === 0) {
    return 'Title is required';
  }
  if (title.trim().length < 2) {
    return 'Title must be at least 2 characters';
  }
  if (title.length > 80) {
    return 'Title must be less than 80 characters';
  }
  return null;
};

export const validateDescription = (description: string): string | null => {
  if (description.length > 2000) {
    return 'Description must be less than 2000 characters';
  }
  return null;
};

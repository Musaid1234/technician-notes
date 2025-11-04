import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Note } from '../types/Note';

interface NoteCardProps {
  note: Note;
  onPress: () => void;
}

const getStatusColor = (status: Note['status']) => {
  switch (status) {
    case 'Open':
      return '#3B82F6'; // blue
    case 'In Progress':
      return '#F59E0B'; // amber
    case 'Done':
      return '#10B981'; // green
    default:
      return '#6B7280'; // gray
  }
};

export const NoteCard: React.FC<NoteCardProps> = ({ note, onPress }) => {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityLabel={`Note: ${note.title}`}
      accessibilityHint="Double tap to view details"
    >
      <View style={styles.header}>
  <Text style={styles.title} numberOfLines={1}>
    {note.title}
  </Text>
  <View style={styles.headerRight}>
    {note.photoUri && <Text style={styles.photoIcon}>📷</Text>}
    <View
      style={[styles.statusBadge, { backgroundColor: getStatusColor(note.status) }]}
    >
      <Text style={styles.statusText}>{note.status}</Text>
    </View>
  </View>
</View>

      {note.description ? (
        <Text style={styles.description} numberOfLines={2}>
          {truncateText(note.description, 100)}
        </Text>
      ) : null}

      <Text style={styles.date}>{formatDate(note.updatedAt)}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 44, // Touch target
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
    lineHeight: 20,
  },
  date: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  headerRight: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,
},
photoIcon: {
  fontSize: 18,
},
});

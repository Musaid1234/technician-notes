import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Toast from 'react-native-toast-message';
import { useNotes } from '../../hooks/useNotes';

export default function NoteDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const { getNoteById, deleteNote } = useNotes();

    const note = getNoteById(id);

    const handleEdit = () => {
        router.push({
            pathname: '/note/edit',
            params: { id },
        });
    };

    const handleDelete = () => {
        Alert.alert('Delete Note', 'Are you sure you want to delete this note?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        await deleteNote(id);
                        Toast.show({
                            type: 'success',
                            text1: 'Note deleted successfully',
                        });
                        router.back();
                    } catch (error) {
                        console.error('Failed to delete note:', error);
                        Toast.show({
                            type: 'error',
                            text1: 'Failed to delete note',
                        });
                    }
                },
            },
        ]);
    };

    const formatDate = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Open':
                return '#3B82F6';
            case 'In Progress':
                return '#F59E0B';
            case 'Done':
                return '#10B981';
            default:
                return '#6B7280';
        }
    };

    if (!note) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>Note not found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
            >
                {note.photoUri ? (
                    <View style={styles.photoContainer}>
                        <Text style={styles.sectionLabel}>Photo</Text>
                        <Image source={{ uri: note.photoUri }} style={styles.photo} />
                    </View>
                ) : null}
                {/* Title */}
                <Text style={styles.title}>{note.title}</Text>

                {/* Status Badge */}
                <View
                    style={[
                        styles.statusBadge,
                        { backgroundColor: getStatusColor(note.status) },
                    ]}
                >
                    <Text style={styles.statusText}>{note.status}</Text>
                </View>

                {/* Date */}
                <Text style={styles.date}>
                    Last updated: {formatDate(note.updatedAt)}
                </Text>

                {/* Description */}
                {note.description ? (
                    <View style={styles.descriptionContainer}>
                        <Text style={styles.sectionLabel}>Description</Text>
                        <Text style={styles.description}>{note.description}</Text>
                    </View>
                ) : null}
            </ScrollView>

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={[styles.button, styles.editButton]}
                    onPress={handleEdit}
                    accessibilityLabel="Edit note"
                >
                    <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.deleteButton]}
                    onPress={handleDelete}
                    accessibilityLabel="Delete note"
                >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 12,
    },
    statusBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        marginBottom: 12,
    },
    statusText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    date: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 24,
    },
    descriptionContainer: {
        marginTop: 8,
    },
    sectionLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        color: '#374151',
        lineHeight: 24,
    },
    errorText: {
        fontSize: 16,
        color: '#EF4444',
    },
    buttonContainer: {
        flexDirection: 'row',
        padding: 16,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        backgroundColor: '#FFFFFF',
    },
    button: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        minHeight: 44,
    },
    editButton: {
        backgroundColor: '#3B82F6',
    },
    editButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    deleteButton: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#EF4444',
    },
    deleteButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#EF4444',
    },
    photoContainer: {
        marginTop: 16,
    },
    photo: {
        width: '100%',
        height: 250,
        borderRadius: 8,
        backgroundColor: '#E5E7EB',
    },
});

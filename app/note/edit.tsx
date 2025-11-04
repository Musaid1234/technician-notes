import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { NoteForm } from '../../components/NoteForm';
import { useNotes } from '../../hooks/useNotes';
import { CreateNoteInput } from '../../types/Note';

export default function EditNoteScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const { getNoteById, updateNote } = useNotes();

    const note = getNoteById(id);

    const handleSubmit = async (data: CreateNoteInput) => {
        try {
            await updateNote(id, data);
            Toast.show({
                type: 'success',
                text1: 'Note updated successfully',
            });
            router.back();
        } catch (error) {
            console.error('Failed to update note:', error);
            Toast.show({
                type: 'error',
                text1: 'Failed to update note',
            });
        }
    };

    const handleCancel = () => {
        router.back();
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
            <NoteForm
                initialNote={note}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                submitLabel="Update"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
    },
    errorText: {
        fontSize: 16,
        color: '#EF4444',
    },
});

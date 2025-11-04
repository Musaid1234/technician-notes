import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Toast from 'react-native-toast-message';
import { NoteForm } from '../../components/NoteForm';
import { useNotes } from '../../hooks/useNotes';
import { CreateNoteInput } from '../../types/Note';

export default function CreateNoteScreen() {
    const router = useRouter();
    const { createNote } = useNotes();

    const handleSubmit = async (data: CreateNoteInput) => {
        try {
            await createNote(data);
            Toast.show({
                type: 'success',
                text1: 'Note created successfully',
            });
            router.back();
        } catch (error) {
            console.error('Failed to create note:', error);
            Toast.show({
                type: 'error',
                text1: 'Failed to create note',
            });
        }
    };

    const handleCancel = () => {
        router.back();
    };

    return (
        <View style={styles.container}>
            <NoteForm
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                submitLabel="Create"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});

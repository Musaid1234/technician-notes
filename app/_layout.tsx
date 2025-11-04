import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Toast from 'react-native-toast-message';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#3B82F6',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Technician Notes',
            headerLargeTitle: true,
          }}
        />
        <Stack.Screen
          name="note/[id]"
          options={{
            title: 'Note Details',
            presentation: 'card',
          }}
        />
        <Stack.Screen
          name="note/create"
          options={{
            title: 'Create Note',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="note/edit"
          options={{
            title: 'Edit Note',
            presentation: 'modal',
          }}
        />
      </Stack>
      <Toast />
    </>
  );
}

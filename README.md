# Technician Notes - Mobile App

A lightweight React Native mobile application for field technicians to capture and manage notes.

## 📱 Features

- ✅ **List Notes**: Scrollable list with title, description snippet, status, and timestamp
- ✅ **Create Note**: Form with validation (required title, optional description)
- ✅ **Edit Note**: Update existing notes
- ✅ **Delete Note**: Remove notes with confirmation dialog
- ✅ **Detail View**: Full note details on dedicated screen
- ✅ **Offline Persistence**: Local storage using AsyncStorage
- ✅ **Status Management**: Open / In Progress / Done
- ✅ **Validation**: Title validation (2-80 chars), Description (max 2000 chars)
- ✅ **User Feedback**: Toast notifications for all actions
- ✅ **Accessibility**: Touch-friendly UI with 44px minimum touch targets

## 🛠 Tech Stack

- **Framework**: React Native with Expo (SDK 54)
- **Language**: TypeScript
- **Navigation**: Expo Router (file-based routing)
- **State Management**: React Hooks (useState, useCallback, useEffect)
- **Storage**: AsyncStorage
- **UI Components**: React Native StyleSheet
- **Testing**: Jest
- **Code Quality**: ESLint + Prettier

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo Go app (for testing on physical device)
- Android Studio / Xcode (for emulators)

### Setup Steps

1. **Clone the repository**
```bash
   git clone <your-repo-url>
   cd technician-notes
```

2. **Install dependencies**
```bash
   npm install
```

3. **Start the development server**
```bash
   npm start
```

4. **Run on your preferred platform**
```bash
   # Android
   npm run android
   
   # iOS
   npm run ios
   
   # Web
   npm run web
   
   # Or scan QR code with Expo Go app
```

## 🧪 Testing

Run the test suite:
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Coverage

- ✅ Validation logic tests (title & description)
- ✅ Storage service tests (CRUD operations)
- ✅ Mock implementations for AsyncStorage

## 📁 Project Structure
```
technician-notes/
├── app/                      # Expo Router screens
│   ├── _layout.tsx          # Root layout with Stack navigation
│   ├── index.tsx            # Notes list screen (home)
│   └── note/
│       ├── [id].tsx         # Note detail screen (dynamic route)
│       ├── create.tsx       # Create note screen (modal)
│       └── edit.tsx         # Edit note screen (modal)
├── components/              # Reusable UI components
│   ├── NoteCard.tsx        # Note list item
│   ├── NoteForm.tsx        # Create/Edit form
│   └── EmptyState.tsx      # Empty list placeholder
├── hooks/                   # Custom React hooks
│   └── useNotes.tsx        # Main CRUD operations hook
├── services/                # Business logic
│   └── storage.ts          # AsyncStorage wrapper
├── types/                   # TypeScript definitions
│   └── Note.ts             # Note data model
├── utils/                   # Helper functions
│   └── validation.ts       # Input validation
└── __tests__/              # Test files
    ├── noteValidation.test.ts
    └── storage.test.ts
```

## 📝 Data Model
```typescript
export type Note = {
  id: string;              // UUID
  title: string;           // 2-80 characters (required)
  description: string;     // Up to 2000 characters
  status: 'Open' | 'In Progress' | 'Done';
  photoUri?: string;       // Optional (not implemented)
  updatedAt: string;       // ISO date string
};
```

## 🎯 Design Decisions & Trade-offs

### Architecture Choices

1. **Expo Router over React Navigation**
   - Used Expo Router for file-based routing (modern, cleaner)
   - Still meets requirement of having distinct screens
   - Simpler navigation setup

2. **StyleSheet over NativeWind**
   - Native StyleSheet for reliability and zero setup
   - Avoided dependency issues
   - Better performance (no runtime overhead)

3. **Local State with Hooks**
   - No global state management (Redux/Zustand) needed
   - Simple hook-based state sufficient for scope
   - `useNotes` hook centralizes CRUD logic

4. **Seed Data on First Launch**
   - Preloads 2 sample notes automatically
   - Better demo experience
   - Shows realistic data structure

### Time Management (4-8 hours)

**Completed in ~6 hours:**

- ✅ Core CRUD functionality (2 hours)
- ✅ UI/UX polish & validation (1.5 hours)
- ✅ AsyncStorage persistence (1 hour)
- ✅ Testing setup (1 hour)
- ✅ Documentation (0.5 hours)

**Not Implemented (optional features):**
- ❌ Photo attachment (would add ~2 hours)
- ❌ Sync simulation (would add ~2 hours)
- ❌ Dark mode (would add ~1 hour)

### Known Limitations

- No search/filter functionality
- No sorting options
- No categories or tags
- No data export
- Testing limited to unit tests (no E2E due to time)

## 🎨 UI/UX Highlights

- **Touch-friendly**: All interactive elements ≥44px
- **Accessible**: Proper labels, hints, and semantic structure
- **Feedback**: Toast notifications for all actions
- **Validation**: Inline error messages
- **Pull-to-refresh**: Manual refresh on notes list
- **Empty states**: Friendly messages when no data
- **Confirmation dialogs**: Prevents accidental deletions

## 🚀 Future Enhancements

If given more time, I would add:

1. Search and filter by status
2. Sort by date/title/status
3. Photo attachments with camera/gallery
4. Export notes (JSON/CSV)
5. Cloud sync with conflict resolution
6. Offline-first architecture improvements
7. Animations and transitions
8. Dark mode theme
9. More comprehensive E2E tests

## 👤 Author

**[Your Name]**

- Background: [Brief description]
- Experience: [Years in mobile development]
- Motivation: [Why you're interested in this role]

## 📄 License

This project is created as a technical assessment.

---

**Built with ❤️ using React Native + TypeScript**
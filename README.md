# 📱 Technician Notes - Mobile App

A lightweight React Native mobile application for field technicians to capture and manage notes with photo attachments and offline-first persistence.

## 🎯 Project Overview

This project was completed as a technical assessment for a Mobile Developer position. It demonstrates production-quality React Native development with TypeScript, focusing on clean architecture, offline persistence, and mobile-specific UX patterns.

**Time Invested:** ~6 hours (within the 4-8 hour guideline)

---

## ✨ Features

### Core Features (Required)
- ✅ **List Notes**: Scrollable list displaying title, description snippet, status badge, and timestamp
- ✅ **Create Note**: Form with title (required), description, and status selection
- ✅ **Edit Note**: Update existing notes with pre-filled form
- ✅ **Delete Note**: Remove notes with confirmation dialog
- ✅ **Detail View**: Full note display on dedicated screen
- ✅ **Offline Persistence**: AsyncStorage for reliable local data storage
- ✅ **Status Management**: Open / In Progress / Done workflow
- ✅ **Validation**: Title (2-80 chars, required), Description (max 2000 chars)
- ✅ **User Feedback**: Toast notifications for all CRUD operations
- ✅ **Accessibility**: Proper labels, hints, and 44px minimum touch targets

### Bonus Features (Implemented)
- ✅ **Photo Attachments**: Camera capture and gallery selection
- ✅ **Pull-to-Refresh**: Manual refresh on notes list
- ✅ **Empty States**: User-friendly messages when no data
- ✅ **Character Counters**: Real-time input length feedback
- ✅ **Loading States**: Activity indicators during operations
- ✅ **Auto-refresh**: List updates when returning from other screens

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React Native with Expo SDK 54 |
| **Language** | TypeScript |
| **Navigation** | Expo Router (file-based routing) |
| **State Management** | React Hooks (useState, useCallback, useEffect) |
| **Storage** | AsyncStorage (@react-native-async-storage) |
| **Media** | Expo Image Picker |
| **Notifications** | React Native Toast Message |
| **Testing** | Jest + Custom Test Utils |
| **Code Quality** | ESLint + Prettier |
| **ID Generation** | react-native-uuid |

---

## 📦 Installation & Setup

### Prerequisites

- **Node.js** v16 or higher
- **npm** or **yarn**
- **Expo Go app** (for testing on physical device)
- **Android Studio** or **Xcode** (for emulators)

### Installation Steps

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

4. **Run on your platform**
```bash
   # Android Emulator/Device
   npm run android
   
   # iOS Simulator (macOS only)
   npm run ios
   
   # Web Browser
   npm run web
   
   # Physical Device - Scan QR code with Expo Go app
```

---

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### Test Coverage

- ✅ **Validation Tests**: Title and description validation logic
- ✅ **Storage Tests**: AsyncStorage CRUD operations with mocks
- ✅ **Unit Tests**: Core business logic testing

**Note**: Component integration tests were scoped out due to time constraints, focusing on critical business logic instead.

---

## 📁 Project Structure
```
technician-notes/
├── app/                          # Expo Router screens
│   ├── _layout.tsx              # Root navigation layout
│   ├── index.tsx                # Notes list screen (home)
│   └── note/
│       ├── [id].tsx             # Note detail screen (dynamic route)
│       ├── create.tsx           # Create note modal
│       └── edit.tsx             # Edit note modal
├── components/                   # Reusable UI components
│   ├── NoteCard.tsx             # Note list item with photo indicator
│   ├── NoteForm.tsx             # Create/edit form with photo picker
│   └── EmptyState.tsx           # Empty list placeholder
├── hooks/                        # Custom React hooks
│   └── useNotes.tsx             # Main CRUD operations hook
├── services/                     # Business logic layer
│   └── storage.ts               # AsyncStorage wrapper
├── types/                        # TypeScript type definitions
│   └── Note.ts                  # Note data model
├── utils/                        # Helper functions
│   ├── validation.ts            # Input validation logic
│   └── imageHelper.ts           # Photo picker utilities
├── __tests__/                    # Test files
│   ├── noteValidation.test.ts   # Validation logic tests
│   └── storage.test.ts          # Storage service tests
├── .eslintrc.js                  # ESLint configuration
├── .prettierrc                   # Prettier configuration
├── jest.config.js                # Jest configuration
├── jest.setup.js                 # Jest mocks setup
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies and scripts
```

---

## 📊 Data Model
```typescript
export type NoteStatus = 'Open' | 'In Progress' | 'Done';

export type Note = {
  id: string;              // UUID (generated)
  title: string;           // 2-80 characters (required)
  description: string;     // Up to 2000 characters
  status: NoteStatus;      // Enum: Open | In Progress | Done
  photoUri?: string;       // Optional photo URI (local file path)
  updatedAt: string;       // ISO 8601 timestamp
};
```

---

## 🎯 Design Decisions & Trade-offs

### Architecture Decisions

#### 1. **Expo Router vs React Navigation**
- **Choice**: Expo Router (file-based routing)
- **Rationale**: Modern, cleaner code, better DX, still uses React Navigation under the hood
- **Trade-off**: Slight learning curve, but better maintainability

#### 2. **StyleSheet vs NativeWind/Tailwind**
- **Choice**: Native StyleSheet API
- **Rationale**: Zero setup, no runtime overhead, TypeScript support, reliable
- **Trade-off**: More verbose, but more predictable and performant

#### 3. **Local State vs Global State (Redux/Zustand)**
- **Choice**: Local state with custom hook (`useNotes`)
- **Rationale**: Sufficient for app scope, simpler, easier to test
- **Trade-off**: Not scalable for large apps, but perfect for this use case

#### 4. **Photo Storage Strategy**
- **Choice**: Store photo URI only (local file system)
- **Rationale**: Simple, works offline, no base64 encoding overhead
- **Trade-off**: Photos not backed up, but acceptable for local-first app

#### 5. **Seeding Strategy**
- **Choice**: Auto-seed on first launch
- **Rationale**: Better demo experience, shows realistic data
- **Trade-off**: None - user can still delete all notes

---

### Time Management

**Total Time: ~6 hours** (within 4-8 hour target)

| Phase | Time Spent | Notes |
|-------|------------|-------|
| Setup & Planning | 30 min | Project structure, dependencies |
| Core CRUD | 2 hours | List, create, edit, delete, detail |
| UI/UX Polish | 1.5 hours | Validation, toasts, accessibility |
| Photo Feature | 1 hour | Camera, gallery, preview, delete |
| AsyncStorage | 45 min | Service layer, persistence, seeding |
| Testing | 45 min | Jest setup, validation & storage tests |
| Documentation | 30 min | README, code comments, type definitions |

---

### Features NOT Implemented (Out of Scope)

✗ **Sync simulation** - Would add ~2 hours, opted for photo feature instead  
✗ **Search/filter** - Nice-to-have, but not in requirements  
✗ **Sorting options** - Would add complexity  
✗ **Categories/tags** - Feature creep  
✗ **Data export** - Time constraint  
✗ **Dark mode** - Optional per requirements  
✗ **E2E tests (Detox)** - Skipped per requirements, focused on unit tests  

---

## 🎨 UI/UX Highlights

### Mobile-First Design Principles

- **Touch Targets**: All interactive elements ≥44px (iOS/Android guideline)
- **Feedback**: Immediate visual feedback for all actions (toasts, loading states)
- **Validation**: Inline error messages with character counters
- **Accessibility**: Proper `accessibilityLabel` and `accessibilityHint` on all controls
- **Empty States**: Friendly messages with emoji to guide users
- **Confirmation Dialogs**: Prevents accidental deletions
- **Pull-to-Refresh**: Standard mobile pattern for data refresh
- **Keyboard Handling**: `KeyboardAvoidingView` for form inputs
- **Image Previews**: Visual confirmation before photo attachment

### Color Scheme

- **Primary**: Blue (#3B82F6) - Actions, CTAs
- **Success**: Green (#10B981) - Done status
- **Warning**: Amber (#F59E0B) - In Progress status
- **Info**: Blue (#3B82F6) - Open status
- **Danger**: Red (#EF4444) - Delete actions
- **Neutral**: Gray scale - Text, borders, backgrounds

---

## 🚀 Future Enhancements

If given more time, I would prioritize:

1. **Search & Filter** - By title, status, date range
2. **Sorting** - By date, title, status
3. **Cloud Sync** - Backend API with conflict resolution
4. **Photo Cloud Storage** - Upload to S3/CloudStorage
5. **Rich Text Editor** - Markdown support for descriptions
6. **Offline Queue** - Queue actions when offline, sync when online
7. **Push Notifications** - Reminders for open notes
8. **Categories/Tags** - Organize notes by project/client
9. **Export/Backup** - JSON/PDF export functionality
10. **Dark Mode** - System-based theme switching
11. **Animations** - Micro-interactions for better UX
12. **E2E Tests** - Detox for full user flow testing
13. **Performance** - Virtualized lists for large datasets
14. **Analytics** - Usage tracking for product insights

---

## 🐛 Known Issues & Limitations

- **Photo Storage**: Photos stored locally only, not backed up to cloud
- **No Search**: Must scroll through list to find notes
- **Single Photo**: Only one photo per note (could extend to gallery)
- **No Undo**: Delete is permanent (could add undo with timeout)
- **Limited Testing**: No component integration tests due to time
- **No Offline Indicator**: App doesn't show online/offline status

---

## 📱 Tested Platforms

- ✅ **Android**: Pixel 7 Emulator (API 36)
- ✅ **Expo Go**: Physical Android device
- ⚠️ **iOS**: Not tested (no macOS available)
- ✅ **Web**: Chrome browser (limited functionality)

---

## 👤 About the Developer

**[Your Name]**

- 🎓 **Background**: [Your education/background]
- 💼 **Experience**: [X years] in mobile development
- 🔧 **Skills**: React Native, TypeScript, React, Node.js, Mobile UX
- 🌟 **Passion**: Building intuitive, performant mobile experiences
- 🎯 **Motivation**: [Why you want this role - be genuine]

**Contact**:
- 📧 Email: [your-email]
- 💼 LinkedIn: [your-linkedin]
- 🐙 GitHub: [your-github]

---

## 📄 License

This project is created as a technical assessment and is not licensed for commercial use.

---

## 🙏 Acknowledgments

Thank you for the opportunity to work on this assessment! I enjoyed building this app and demonstrating my mobile development skills. I'm excited about the possibility of joining your team and contributing to your products.

---

**Built with ❤️ using React Native + TypeScript**

---

## 📝 Scripts Reference
```bash
# Development
npm start              # Start Expo dev server
npm run android        # Run on Android
npm run ios            # Run on iOS
npm run web            # Run on web

# Code Quality
npm run lint           # Run ESLint
npm run format         # Format code with Prettier

# Testing
npm test               # Run tests
npm run test:watch     # Run tests in watch mode
npm run test:coverage  # Generate coverage report
```

---

**Last Updated**: [Current Date]  
**Version**: 1.0.0  
**Expo SDK**: 54.0.22  
**React Native**: 0.81.5
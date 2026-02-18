# Todo App - React Native

A simple and clean To-Do List mobile application built with React Native and Expo SDK 54. This app allows users to manage their daily tasks with full CRUD functionality and works seamlessly with Expo Go.

## Features

### Core Features
- **Add Tasks**: Create new tasks with title and optional description
- **View Tasks**: See all your tasks in a scrollable list
- **Complete Tasks**: Mark tasks as completed with a checkbox
- **Edit Tasks**: Modify existing tasks
- **Delete Tasks**: Remove tasks with confirmation dialog
- **Local Storage**: All tasks are saved locally using AsyncStorage

### Bonus Features
- **Dark Mode**: Toggle between light and dark themes
- **Search**: Filter tasks by title or description
- **Clean UI**: Simple and intuitive user interface
- **Persistent Data**: Tasks are automatically saved

## Screenshots

### Light Mode
![Light Mode 1](screenshots/todo.light1.png)
![Light Mode 2](screenshots/todo.light2.png)
![Light Mode 3](screenshots/todo.light3.png)
![Light Mode 4](screenshots/todo.light4.png)
![Light Mode 5](screenshots/todo.light5.png)

### Dark Mode
![Dark Mode 1](screenshots/todo.dark.png)
![Dark Mode 2](screenshots/todo.dark1.png)
![Dark Mode 3](screenshots/todo.dark3.png)

## Technical Stack

- **Framework**: React Native
- **Platform**: Expo SDK 54
- **State Management**: React Hooks (useState, useEffect)
- **Local Storage**: AsyncStorage
- **UI Components**: React Native core components

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or newer)
- npm or yarn
- Expo Go app on your mobile device (iOS or Android)

## Installation & Setup

Follow these steps to run the app:

### 1. Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

or if you use yarn:

```bash
yarn install
```

### 2. Start the Development Server

```bash
npm start
```

or:

```bash
npx expo start
```

### 3. Run on Your Device

After starting the development server:

1. **Install Expo Go** on your mobile device:
   - iOS: Download from App Store
   - Android: Download from Google Play Store

2. **Scan the QR Code**:
   - iOS: Open the Camera app and scan the QR code shown in the terminal
   - Android: Open the Expo Go app and scan the QR code

3. The app will load and run on your device!

## Usage Guide

### Adding a Task
1. Enter a task title in the "Task title..." field
2. Optionally add a description in the "Description..." field
3. Tap the "Add Task" button
4. Your task will appear at the top of the list

### Completing a Task
- Tap the checkbox next to any task to mark it as completed
- Completed tasks will have a checkmark and strikethrough text
- Tap again to mark as incomplete

### Editing a Task
1. Tap the "Edit" button on any task
2. A modal will open with the current task details
3. Modify the title or description
4. Tap "Save" to update or "Cancel" to discard changes

### Deleting a Task
1. Tap the "Delete" button on any task
2. Confirm the deletion in the alert dialog
3. The task will be permanently removed

### Searching Tasks
- Use the search bar at the top to filter tasks
- Search works on both titles and descriptions
- Results update in real-time as you type

### Dark Mode
- Tap the toggle switch in the header
- The theme will switch immediately
- Your preference persists during the session

## Project Structure

```
todo_app/
├── App.js                 # Main application component
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
├── babel.config.js       # Babel configuration
└── README.md            # This file
```

## Key Implementation Details

### State Management
- Uses React Hooks for local state management
- `useState` for component state
- `useEffect` for side effects (loading/saving data)

### Data Persistence
- AsyncStorage for local data storage
- Automatic save on every task change
- Data loaded on app startup

### Task Structure
```javascript
{
  id: "unique_timestamp",
  title: "Task title",
  description: "Optional description",
  completed: false,
  createdAt: "ISO_timestamp"
}
```

## Troubleshooting

### App doesn't load
- Ensure you're on the same Wi-Fi network as your computer
- Try restarting the Expo development server
- Clear Expo Go cache and reload

### Changes don't appear
- Shake your device to open the developer menu
- Tap "Reload" to refresh the app

### AsyncStorage errors
- The app will still work but data won't persist
- Check console for specific error messages

## Development

### Running on different platforms

**Android Emulator:**
```bash
npm run android
```

**iOS Simulator (Mac only):**
```bash
npm run ios
```

**Web Browser:**
```bash
npm run web
```

## Future Enhancements

Possible future features:
- Task categories/tags
- Priority levels
- Due dates and reminders
- Task sorting options
- Export/import functionality
- Cloud synchronization

## License

This project is open source and available for educational purposes.

## Author

Created as a simple To-Do List mobile app demonstration.

---

**Note**: This app is designed to work with Expo Go and doesn't require any complex setup or native builds. Simply install dependencies and scan the QR code to run!

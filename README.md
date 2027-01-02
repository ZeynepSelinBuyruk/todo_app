# Todo App

A mobile to-do list built with React Native and Expo. Tasks are stored on the phone, so the app works without an account or a server.

<table>
  <tr>
    <td><img src="screenshots/todo.light5.png" alt="Task list in light mode"></td>
    <td><img src="screenshots/todo.light2.png" alt="Editing a task"></td>
    <td><img src="screenshots/todo.light3.png" alt="Search results"></td>
    <td><img src="screenshots/todo.dark.png" alt="Task list in dark mode"></td>
  </tr>
  <tr>
    <td align="center">Task list</td>
    <td align="center">Editing</td>
    <td align="center">Search</td>
    <td align="center">Dark mode</td>
  </tr>
</table>

## Features

- Add, edit, complete and delete tasks, with a confirmation before deleting
- Give each task a category: Work, School or Personal
- Mark what matters with a high, normal or low priority
- Pick a due date from a calendar; overdue tasks are shown in red
- Repeat a task daily, weekly or monthly: completing it adds the next one
- Search by title, description or category
- Filter by status and category, and sort by due date or priority
- See how many tasks are left, and delete all completed ones at once
- Switch between light and dark mode; the app remembers your choice
- Tasks are still there after the app is closed

## Built with

- React Native 0.81 and React 19
- Expo SDK 54
- AsyncStorage for saving tasks on the phone

## Run it

You need Node.js 20.19.4 or newer.

```bash
git clone https://github.com/ZeynepSelinBuyruk/todo_app.git
cd todo_app
npm install
npm start
```

**On an Android phone:** install the Expo Go build for SDK 54 from [expo.dev/go](https://expo.dev/go), then scan the QR code in the terminal. The version in Google Play only opens projects on the newest SDK. The phone and the computer must be on the same Wi-Fi network.

**On a computer:** `npm run android` opens the app in an Android emulator, and `npm run ios` in the iOS simulator on a Mac.

## How it works

`App.js` holds the state in React hooks, and the parts of the screen are in `src/components/`. The functions that change, filter and sort the list are in `src/tasks.js`, separate from the screen, so they can be tested without a phone.

Each change to the task list is written to AsyncStorage as JSON, and the list is read back when the app starts.

A task looks like this:

```js
{
  id: '1771423200000', // time of creation
  title: 'Go grocery shopping',
  description: 'Buy milk and bread',
  category: 'Personal',
  priority: 'Normal', // or 'High', 'Low'
  dueDate: '2026-02-20', // empty when there is none
  repeat: 'Never', // or 'Daily', 'Weekly', 'Monthly'
  completed: false
}
```

## Tests

```bash
npm test
```

They also run on GitHub after every push.

## Ideas for later

- Reminders for due dates
- Recurring tasks on chosen days of the week

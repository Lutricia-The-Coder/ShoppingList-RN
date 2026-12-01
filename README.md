# Shopping List App

## 1. Project Overview

The Shopping List App is a React Native application developed using TypeScript. It allows users to manage their shopping items by adding, editing, deleting and marking items as purchased.

The application uses Redux Toolkit for state management and AsyncStorage for local data persistence. This allows shopping-list data to remain available when the application is closed and reopened.

## 2. Project Objectives

The main objectives are to:

- Provide a user-friendly shopping-list interface.
- Allow users to add shopping items with quantities.
- Allow users to edit item names and quantities.
- Allow users to delete shopping items.
- Allow users to mark items as purchased using checkboxes.
- Store shopping-list data locally.
- Load previously saved items when the application starts.
- Provide visual feedback and error messages.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| TypeScript | Type-safe application development |
| Expo | Development and application testing |
| Redux Toolkit | State management |
| React Redux | Connecting components to Redux |
| AsyncStorage | Local data persistence |
| Jest | Automated testing |
| Babel | Transforming TypeScript for Jest |
| Git and GitHub | Version control and project backup |

## 4. Project Structure

```text
ShoppingListApp/
│
├── App.tsx
├── package.json
├── jest.config.js
├── tsconfig.json
├── README.md
│
└── src/
    ├── app/
    │   └── store.ts
    │
    ├── components/
    │   ├── AddItemForm.tsx
    │   ├── EmptyList.tsx
    │   ├── FeedbackMessage.tsx
    │   ├── ShoppingItemCard.tsx
    │   └── ShoppingList.tsx
    │
    ├── features/
    │   └── shoppingList/
    │       ├── ShoppingListSlice.ts
    │       └── __tests__/
    │           ├── ShoppingListIntegration.test.ts
    │           └── ShoppingListSlice.test.ts
    │
    ├── hooks/
    │   └── reduxHooks.ts
    │
    ├── screens/
    │   └── HomeScreen.tsx
    │
    ├── storage/
    │   ├── shoppingListStorage.ts
    │   └── __tests__/
    │       └── shoppingListStorage.test.ts
    │
    └── types/
        └── ShoppingItem.ts
```

## 5. Application Features

### Adding Items
Users can enter an item name and quantity to add it to their shopping list.

### Editing Items
Users can update the name and quantity of an existing item.

### Deleting Items
Users can remove items they no longer need.

### Purchased Items
Users can mark items as purchased using a checkbox.

### Data Persistence
The application saves shopping-list data using AsyncStorage and loads saved items when the application starts.

### Validation and Feedback
The application validates user input and provides feedback when items are added, edited or deleted. It also handles storage errors.

## 6. State Management

Redux Toolkit manages the shopping-list state.

The application uses the following Redux actions:

- `addItem` – Adds a new shopping item.
- `editItem` – Updates an existing shopping item.
- `deleteItem` – Removes a shopping item.
- `togglePurchased` – Changes the purchased status.
- `setStorageError` – Updates the storage error message.
- `loadSavedItems` – Loads previously saved shopping-list items.

## 7. Data Persistence

AsyncStorage is used to store shopping-list information locally on the device.

The application uses the storage key:

`@shopping_list_items`

Shopping items are converted into JSON before being saved and converted back into objects when loaded.

## 8. Installation and Setup

### Requirements

- Node.js
- npm
- Visual Studio Code or another code editor
- Expo Go for testing on Android
- Git (optional, for version control)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Lutricia-The-Coder/ShoppingList-RN.git
```

Replace the placeholder with the actual GitHub repository URL.

### Step 2: Open the Project

```bash
cd ShoppingListApp
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Application

```bash
npx expo start
```

To run the web version:

```bash
npx expo start --web
```

To run on Android:

```bash
npx expo start --android
```

Alternatively, scan the Expo QR code using Expo Go on an Android device.

## 9. Running Automated Tests

The project uses Jest for automated testing.

Run all tests:

```bash
npm test -- --runInBand
```

Run TypeScript verification:

```bash
npx tsc --noEmit
```

### Testing Coverage

The project currently contains 15 automated tests across three test suites.

| Test suite | Tests |
|---|---:|
| ShoppingListSlice tests | 4 |
| ShoppingListIntegration tests | 6 |
| ShoppingListStorage tests | 5 |
| **Total** | **15** |

The tests cover:

- Adding shopping items.
- Editing shopping items.
- Deleting shopping items.
- Toggling purchased status.
- Redux store updates.
- Storage error state handling.
- Saving shopping items.
- Loading shopping items.
- Handling empty storage.
- Handling storage failures.

## 10. User Guide

1. Open the Shopping List App.
2. Enter the name of the shopping item.
3. Enter the required quantity.
4. Select the add button to add the item.
5. Use the edit option to change an item's name or quantity.
6. Use the checkbox to mark an item as purchased.
7. Use the delete option to remove an item.
8. Close and reopen the application to access previously saved 

## 11. Conclusion

The Shopping List App provides a simple way to manage shopping items. It demonstrates the use of React Native, TypeScript, Redux Toolkit and AsyncStorage to build a modular application with state management and local data persistence.

The application was tested on both web and Android, and its automated tests passed.
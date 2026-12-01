# ShoppingListApp

A simple, user-friendly shopping list application built with **React Native, Expo, TypeScript and Redux Toolkit**.

The application allows users to create and manage shopping lists by adding, editing, deleting and marking shopping items as purchased. It uses Redux for centralized state management and AsyncStorage to save shopping list data locally so that items remain available after restarting the application.

---

## Preview

| Empty shopping list | Shopping list | Delete confirmation |
|---|---|---|
| <img src="assets/preview/empty-list.png" alt="Empty shopping list screen" width="220"> | <img src="assets/preview/shopping-list.png" alt="Shopping list with an item" width="220"> | <img src="assets/preview/delete-confirmation.png" alt="Styled delete confirmation dialog" width="220"> |

## 1. Project Overview

ShoppingListApp was developed to provide users with a convenient way to organize their shopping activities.

Instead of relying on handwritten shopping lists or remembering items, users can manage their shopping items digitally through a clean and interactive mobile application.

The application focuses on simplicity, usability, reusable components and effective state management.

## 2. Project Objectives

The main objectives of this project are to:

- Develop a user-friendly shopping list application.
- Implement Redux for centralized state management.
- Allow users to add, edit and delete shopping items.
- Allow users to mark items as purchased.
- Manage item quantities.
- Prevent duplicate shopping items.
- Store shopping list data locally using AsyncStorage.
- Retrieve saved shopping items when the application is reopened.
- Use reusable components and maintain separation of concerns.

##  to install the app:
     ```
     https://expo.dev/accounts/lutricia/projects/ShoppingListApp/builds/8f832f4c-ae22-45af-9502-dfd1deeb3343

     ```
## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Building the mobile application interface |
| Expo | Simplifying React Native development and testing |
| TypeScript | Providing type safety and reducing programming errors |
| Redux Toolkit | Managing application state |
| React Redux | Connecting React components to the Redux store |
| AsyncStorage | Persisting shopping list data locally |
| Expo Vector Icons | Providing icons for shopping item actions |
| Jest | Testing application functionality |
| React Native Testing Library | Supporting component testing |

## 4. Application Features

### 4.1 Empty Shopping List State

When the application has no shopping items, an empty-state screen is displayed.

It includes:
- An empty shopping bag illustration.
- A heading indicating that the shopping list is empty.
- A short message encouraging users to add their first item.
- An Add Item button.

The add-item form is hidden initially.

### 4.2 Add Shopping Items

Users can add shopping items by selecting the Add Item button.

The application displays a form containing:
- An item name input field.
- A quantity input field.
- An Add Item button.
- A Cancel button.

The application validates the input before adding an item.

Validation includes:
- Item names cannot be empty.
- Quantities must be valid positive integers.
- Duplicate item names are not allowed.

Duplicate checking ignores differences in uppercase and lowercase letters and unnecessary spaces.

For example, "Milk", "milk" and " Milk " are treated as the same item.

When an item is successfully added, the form closes and the updated shopping list is displayed.

### 4.3 Cancel Adding Items

Users can cancel the add-item process without saving anything.

When Cancel is selected:
- The form closes.
- No item is added.
- The previous screen is displayed again.

### 4.4 Edit Shopping Items

Users can modify existing shopping items.

The editing functionality allows users to:
- Change the item name.
- Update the quantity.
- Save changes.
- Cancel editing.

Validation ensures that item names and quantities are valid before changes are saved.

### 4.5 Delete Shopping Items

Users can remove unwanted items from their shopping list.

When an item is deleted, the Redux state is updated and the shopping list is refreshed.

If all items are deleted, the empty-state screen is displayed again.

### 4.6 Mark Items as Purchased

Each shopping item includes a checkbox.

Users can select the checkbox to mark an item as purchased.

Purchased items are visually distinguished using:
- A checked checkbox.
- A strikethrough effect on the item name.

Users can also uncheck an item if necessary.

### 4.7 Shopping Progress Indicator

The application displays the percentage of shopping items that have been purchased.

The progress indicator updates automatically when users mark items as purchased or unpurchased.

### 4.8 Feedback and Error Handling

The application provides feedback when users interact with the shopping list.

Success messages include:
- Item added successfully.
- Item updated successfully.
- Item deleted successfully.

Error handling includes:
- Empty item names.
- Invalid quantities.
- Duplicate shopping items.
- Errors encountered while loading saved shopping items.

Feedback messages automatically disappear after a short period.

## 5. Redux State Management

Redux Toolkit is used to manage the shopping list state centrally.

The application uses Redux to handle the following operations:

| Redux Action | Description |
|---|---|
| `addItem` | Adds a new shopping item |
| `editItem` | Updates an existing item |
| `deleteItem` | Removes an item |
| `togglePurchased` | Changes the purchased status |
| `loadSavedItems` | Retrieves previously saved shopping items |

Typed Redux hooks are implemented using `useAppDispatch` and `useAppSelector`.

The HomeScreen dispatches Redux actions and retrieves the shopping list from the Redux store.

This approach separates application state management from the user interface.

## 6. Data Persistence

AsyncStorage is used to store shopping list data locally on the device.

The application includes data persistence functionality to ensure that shopping items are not lost when the application is closed.

The persistence process works as follows:

1. Users add, edit or delete shopping items.
2. Redux updates the application state.
3. The updated shopping list is saved to AsyncStorage.
4. When the application starts, saved items are retrieved.
5. The shopping list is displayed using the restored data.

The application also provides loading and error states while retrieving saved data.

## 7. Project Structure

The application follows a modular architecture to maintain separation of concerns.

Key project folders and components include:

```text
ShoppingListApp/
│
├── assets/
│   └── empty-state.png
│
├── src/
│   ├── components/
│   │   ├── AddItemForm.tsx
│   │   ├── EmptyList.tsx
│   │   ├── FeedbackMessage.tsx
│   │   ├── ShoppingItemCard.tsx
│   │   └── ShoppingList.tsx
│   │
│   ├── features/
│   │   └── shoppingList/
│   │       └── ShoppingListSlice.ts
│   │
│   ├── hooks/
│   │   └── reduxHooks.ts
│   │
│   ├── screens/
│   │   └── HomeScreen.tsx
│   │
│   ├── types/
│   │   └── ShoppingItem.ts
│   │
│   └── store/
│       └── store.ts
│
├── App.tsx
├── package.json
├── tsconfig.json
└── README.md
```

*Note: This is a guide to the main application files. Additional configuration, storage, navigation and testing files may also be present in the project.*

### Component Responsibilities

**HomeScreen.tsx**
- Main application screen.
- Connects the interface to Redux.
- Controls the visibility of the empty state and add-item form.
- Handles adding, editing, deleting and purchasing items.
- Displays loading, success and error feedback.

**AddItemForm.tsx**
- Provides the form for entering shopping items.
- Validates item names and quantities.
- Includes Add Item and Cancel actions.

**EmptyList.tsx**
- Displays the empty shopping list illustration and message.
- Provides the initial Add Item button.

**ShoppingList.tsx**
- Displays shopping items using FlatList.
- Calculates shopping progress.
- Connects each item to its reusable card component.

**ShoppingItemCard.tsx**
- Displays individual shopping items.
- Supports editing, deleting and marking items as purchased.

**FeedbackMessage.tsx**
- Displays success and error messages.

**ShoppingListSlice.ts**
- Contains Redux state and shopping list actions.
- Handles shopping list updates and saved-item loading.

**reduxHooks.ts**
- Provides typed Redux dispatch and selector hooks.

**store.ts**
- Configures the Redux store.

## 8. Installation and Setup

### Prerequisites

Before running the project, ensure that the following are installed:

- Node.js
- npm
- Expo-compatible development environment
- Android emulator, physical Android device or Expo Go

### Step 1: Clone the repository

```bash
git clone https://github.com/Lutricia-The-Coder/ShoppingList-RN.git
```

### Step 2: Navigate to the project

```bash
cd ShoppingListApp
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Install Expo Vector Icons

```bash
npx expo install @expo/vector-icons
```

### Step 5: Start the application

```bash
npx expo start
```

Scan the QR code using Expo Go or open the project using an available emulator.

### Running on the web

If the required web dependencies are not installed, run:

```bash
npx expo install react-dom react-native-web
```

Then start the application:

```bash
npx expo start --web
```

## 9. Testing and Verification

The project uses Jest and React Native Testing Library to test application functionality.

Run the test suite using:

```bash
npm test -- --runInBand
```

Run TypeScript validation using:

```bash
npx tsc --noEmit
```

## 10. User Guide

1. Open the ShoppingListApp.
2. If the shopping list is empty, the empty-state illustration and Add Item button will appear.
3. Select Add Item to open the shopping item form.
4. Enter the item name and quantity.
5. Select Add Item to save the item.
6. The form closes and the shopping list displays the new item.
7. Use the pencil icon to edit an item.
8. Use the trash icon to delete an item.
9. Select the checkbox to mark an item as purchased.
10. Select Add Item to add more items.
11. Select Cancel if you decide not to add an item.
12. Close the application 

## 11. Conclusion

ShoppingListApp demonstrates the use of React Native, TypeScript and Redux Toolkit to develop a functional shopping list application.

The project implements reusable components, centralized state management, data persistence and input validation.

It provides users with an organized way to manage shopping items while demonstrating important mobile application development concepts, including CRUD operations, state management, component reusability and local data storage.

---

## 12. References

- React Native: https://reactnative.dev/
- Expo: https://docs.expo.dev/
- Redux Toolkit: https://redux-toolkit.js.org/
- Redux with TypeScript: https://redux.js.org/usage/usage-with-typescript
- React Redux: https://react-redux.js.org/
- AsyncStorage: https://react-native-async-storage.github.io/async-storage/
- Jest: https://jestjs.io/
- React Native Testing Library: https://callstack.github.io/react-native-testing-library/

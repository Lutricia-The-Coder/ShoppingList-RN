
import {
  configureStore,
  createListenerMiddleware,
  isAnyOf,
} from '@reduxjs/toolkit';

import shoppingListReducer, {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
  setStorageError,
} from '../features/shoppingList/ShoppingListSlice';

import { saveShoppingItems } from '../storage/shoppingListStorage';

const shoppingListListener = createListenerMiddleware();

export const store = configureStore({
  reducer: {
    shoppingList: shoppingListReducer,
  },

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().prepend(
      shoppingListListener.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Automatically save changes to AsyncStorage
shoppingListListener.startListening({
  matcher: isAnyOf(
    addItem,
    editItem,
    deleteItem,
    togglePurchased
  ),

  effect: async (_action, listenerApi) => {
    const state = listenerApi.getState() as RootState;

    try {
      await saveShoppingItems(state.shoppingList.items);

      listenerApi.dispatch(setStorageError(null));
    } catch (error) {
      console.error('Could not save shopping list:', error);

      listenerApi.dispatch(
        setStorageError(
          'Your changes could not be saved. Please try again.'
        )
      );
    }
  },
});

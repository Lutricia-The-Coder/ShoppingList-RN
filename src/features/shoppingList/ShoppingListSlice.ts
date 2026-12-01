import { createSlice, PayloadAction, nanoid } from '@reduxjs/toolkit';
import { ShoppingItem } from '../../types/ShoppingItem';

interface ShoppingListState {
  items: ShoppingItem[];
}

const initialState: ShoppingListState = {
  items: [],
};

const shoppingListSlice = createSlice({
  name: 'shoppingList',
  initialState,

  reducers: {
    addItem: {
      reducer: (state, action: PayloadAction<ShoppingItem>) => {
        state.items.push(action.payload);
      },

      prepare: (name: string, quantity: number) => ({
        payload: {
          id: nanoid(),
          name,
          quantity,
          purchased: false,
        },
      }),
    },

    editItem: (
      state,
      action: PayloadAction<{
        id: string;
        name: string;
        quantity: number;
      }>
    ) => {
      const item = state.items.find(
        item => item.id === action.payload.id
      );

      if (item) {
        item.name = action.payload.name;
        item.quantity = action.payload.quantity;
      }
    },

    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        item => item.id !== action.payload
      );
    },

    togglePurchased: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        item => item.id === action.payload
      );

      if (item) {
        item.purchased = !item.purchased;
      }
    },
  },
});

export const {
  addItem,
  editItem,
  deleteItem,
  togglePurchased,
} = shoppingListSlice.actions;

export default shoppingListSlice.reducer;
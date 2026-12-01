
import AsyncStorage from '@react-native-async-storage/async-storage';

import { ShoppingItem } from '../types/ShoppingItem';

const STORAGE_KEY = '@shopping_list_items';

// Save shopping items
export const saveShoppingItems = async (
  items: ShoppingItem[]
): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(items);

    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving shopping list:', error);
    throw error;
  }
};

// Load shopping items
export const loadShoppingItems = async (): Promise<ShoppingItem[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);

    if (jsonValue !== null) {
      return JSON.parse(jsonValue) as ShoppingItem[];
    }

    return [];
  } catch (error) {
    console.error('Error loading shopping list:', error);
    throw error;
  }
};

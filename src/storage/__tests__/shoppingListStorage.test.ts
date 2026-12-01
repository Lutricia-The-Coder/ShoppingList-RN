
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  saveShoppingItems,
  loadShoppingItems,
} from '../shoppingListStorage';

import { ShoppingItem } from '../../types/ShoppingItem';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

describe('Shopping List Storage Tests', () => {
  const sampleItems: ShoppingItem[] = [
    {
      id: '1',
      name: 'Bread',
      quantity: 2,
      purchased: false,
    },
    {
      id: '2',
      name: 'Milk',
      quantity: 1,
      purchased: true,
    },
  ];

  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  test('should save shopping items to AsyncStorage', async () => {
    await saveShoppingItems(sampleItems);

    const savedData = await AsyncStorage.getItem('@shopping_list_items');

    expect(savedData).not.toBeNull();
    expect(JSON.parse(savedData as string)).toEqual(sampleItems);
  });

  test('should load saved shopping items from AsyncStorage', async () => {
    await AsyncStorage.setItem(
      '@shopping_list_items',
      JSON.stringify(sampleItems)
    );

    const loadedItems = await loadShoppingItems();

    expect(loadedItems).toEqual(sampleItems);
  });

  test('should return an empty array when storage is empty', async () => {
    const loadedItems = await loadShoppingItems();

    expect(loadedItems).toEqual([]);
  });

  test('should report an error when saving items fails', async () => {
    jest.spyOn(AsyncStorage, 'setItem').mockRejectedValueOnce(
      new Error('Storage unavailable')
    );

    await expect(saveShoppingItems(sampleItems)).rejects.toThrow(
      'Storage unavailable'
    );
  });

  test('should report an error when loading items fails', async () => {
    jest.spyOn(AsyncStorage, 'getItem').mockRejectedValueOnce(
      new Error('Storage unavailable')
    );

    await expect(loadShoppingItems()).rejects.toThrow(
      'Storage unavailable'
    );
  });

});

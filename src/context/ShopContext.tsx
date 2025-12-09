import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Product, Transaction } from '../types';

interface ShopContextType {
  products: Product[];
  transactions: Transaction[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  loading: boolean;
}

export const ShopContext = createContext<ShopContextType>({
  products: [],
  transactions: [],
  addProduct: () => {},
  updateProduct: () => {},
  deleteProduct: () => {},
  addTransaction: () => {},
  loading: true,
});

export const ShopProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const storedProducts = await AsyncStorage.getItem('products');
      const storedTransactions = await AsyncStorage.getItem('transactions');
      if (storedProducts) setProducts(JSON.parse(storedProducts));
      if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
    } catch (e) {
      console.error("Failed to load data", e);
    } finally {
      setLoading(false);
    }
  };

  const saveData = async (key: string, value: any) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("Failed to save data", e);
    }
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct = { ...productData, id: Date.now().toString() };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    saveData('products', updatedProducts);
  };

  const updateProduct = (product: Product) => {
    const updatedProducts = products.map((p) => (p.id === product.id ? product : p));
    setProducts(updatedProducts);
    saveData('products', updatedProducts);
  };

  const deleteProduct = (id: string) => {
    const updatedProducts = products.filter((p) => p.id !== id);
    setProducts(updatedProducts);
    saveData('products', updatedProducts);
  };

  const addTransaction = (transactionData: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transactionData, id: Date.now().toString() };
    const updatedTransactions = [newTransaction, ...transactions];
    setTransactions(updatedTransactions);
    saveData('transactions', updatedTransactions);
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        transactions,
        addProduct,
        updateProduct,
        deleteProduct,
        addTransaction,
        loading,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

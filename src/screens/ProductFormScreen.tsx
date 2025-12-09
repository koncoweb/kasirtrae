import React, { useState, useContext, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { ShopContext } from '../context/ShopContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Product } from '../types';

export default function ProductFormScreen() {
  const { addProduct, updateProduct, deleteProduct } = useContext(ShopContext);
  const navigation = useNavigation();
  const route = useRoute<any>();
  const productToEdit = route.params?.product as Product | undefined;

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name);
      setPrice(productToEdit.price.toString());
      setStock(productToEdit.stock?.toString() || '0');
    }
  }, [productToEdit]);

  const handleDelete = () => {
    if (!productToEdit) return;

    Alert.alert(
      "Hapus Produk",
      "Apakah Anda yakin ingin menghapus produk ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => {
            deleteProduct(productToEdit.id);
            navigation.goBack();
          }
        }
      ]
    );
  };

  const handleSave = () => {
    if (!name || !price) {
      Alert.alert('Error', 'Nama dan Harga harus diisi');
      return;
    }

    const priceNum = parseFloat(price);
    const stockNum = parseInt(stock) || 0;

    if (isNaN(priceNum)) {
      Alert.alert('Error', 'Harga tidak valid');
      return;
    }

    if (productToEdit) {
      updateProduct({
        ...productToEdit,
        name,
        price: priceNum,
        stock: stockNum,
      });
    } else {
      addProduct({
        name,
        price: priceNum,
        stock: stockNum,
      });
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nama Produk</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Contoh: Nasi Goreng"
      />

      <Text style={styles.label}>Harga (Rp)</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        placeholder="Contoh: 15000"
        keyboardType="numeric"
      />

      <Text style={styles.label}>Stok</Text>
      <TextInput
        style={styles.input}
        value={stock}
        onChangeText={setStock}
        placeholder="Contoh: 10"
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Simpan</Text>
      </TouchableOpacity>

      {productToEdit && (
        <TouchableOpacity style={[styles.saveButton, styles.deleteButton]} onPress={handleDelete}>
          <Text style={styles.saveButtonText}>Hapus Produk</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
    marginTop: 15,
  },
});

import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { obtenerTodos } from '../services/usuariosService';

export default function ConsultaUsuariosScreen() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(
    useCallback(() => {
      const cargar = async () => {
        const lista = await obtenerTodos();
        setUsuarios(lista);
      };
      cargar();
    }, [])
  );

  const renderTarjeta = ({ item }) => (
    <Pressable
      onPress={() => router.push({ pathname: '/detalle', params: { id: item.id, nombre: item.nombre, edad: item.edad } })}
    >
      <View style={styles.card}>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <View style={styles.linea} />
        <Text style={styles.info}>Edad: {item.edad} años</Text>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Lista de Usuarios</Text>
      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTarjeta}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', padding: 20 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 10 },
  nombre: { fontSize: 16, fontWeight: 'bold' },
  linea: { borderBottomWidth: 1, borderColor: '#eee', marginVertical: 5 },
  info: { color: '#666' },
});
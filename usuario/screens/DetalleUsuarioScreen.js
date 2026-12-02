import React from 'react';
import { SafeAreaView, View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { borrarUsuario } from '../services/usuariosService';

export default function DetalleUsuariosScreen() {
  const { id, nombre, edad } = useLocalSearchParams();

  const handleEliminar = () => {
    Alert.alert('Eliminar', '¿Seguro que quieres eliminar este usuario?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          await borrarUsuario(id);
          router.push('/consulta');
        },
      },
    ]);
  };

  const handleEditar = () => {
    router.push({ pathname: '/actualiza', params: { id, nombre, edad } });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Detalle del Usuario</Text>
        <Text style={styles.etiqueta}>Nombre:</Text>
        <Text style={styles.valor}>{nombre}</Text>
        <Text style={styles.etiqueta}>Edad:</Text>
        <Text style={styles.valor}>{edad} años</Text>
        <Pressable style={styles.botonEditar} onPress={handleEditar}>
          <Text style={styles.textoBoton}>Editar</Text>
        </Pressable>
        <Pressable style={styles.botonEliminar} onPress={handleEliminar}>
          <Text style={styles.textoBoton}>Eliminar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 20 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  etiqueta: { fontSize: 13, color: '#999' },
  valor: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  botonEditar: { backgroundColor: '#4A90E2', borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 10 },
  botonEliminar: { backgroundColor: '#E53935', borderRadius: 8, padding: 14, alignItems: 'center' },
  textoBoton: { color: '#fff', fontWeight: 'bold' },
});
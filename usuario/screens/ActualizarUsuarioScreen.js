import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { actualizarUsuario } from '../services/usuariosService';

export default function ActualizarUsuariosScreen() {
  const { id, nombre, edad } = useLocalSearchParams();
  const [nuevoNombre, setNuevoNombre] = useState(nombre);
  const [nuevaEdad, setNuevaEdad] = useState(edad);

  const handleActualizar = async () => {
    try {
      await actualizarUsuario(id, nuevoNombre, nuevaEdad);
      Alert.alert('Éxito', 'Usuario actualizado correctamente');
      router.push('/consulta');
    } catch (e) {
      Alert.alert('Error', 'Por favor llena todos los campos');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Editar Usuario</Text>

        <TextInput
          style={styles.input}
          placeholder="Nombre del usuario"
          value={nuevoNombre}
          onChangeText={setNuevoNombre}
        />

        <TextInput
          style={styles.input}
          placeholder="Edad del usuario"
          keyboardType="numeric"
          value={nuevaEdad}
          onChangeText={setNuevaEdad}
        />

        <Pressable style={styles.boton} onPress={handleActualizar}>
          <Text style={styles.textoBoton}>Guardar Cambios</Text>
        </Pressable>

        <Pressable style={styles.botonCancelar} onPress={() => router.push('/consulta')}>
          <Text style={styles.textoBoton}>Cancelar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 20 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15 },
  boton: { backgroundColor: '#4A90E2', borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 10 },
  botonCancelar: { backgroundColor: '#999', borderRadius: 8, padding: 14, alignItems: 'center' },
  textoBoton: { color: '#fff', fontWeight: 'bold' },
});
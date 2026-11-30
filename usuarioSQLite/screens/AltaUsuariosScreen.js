import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native';
import { agregarUsuario } from '../services/usuariosService';

export default function App() {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');

  const handleAgregar = async () => {
    try {
      await agregarUsuario(nombre, edad);
      Alert.alert('Éxito', 'Usuario guardado correctamente');
      setNombre('');
      setEdad('');
    } catch (e) {
      Alert.alert('Error', 'Por favor llena todos los campos');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Registro de Usuarios</Text>

        <TextInput
          style={styles.input}
          placeholder="Nombre del usuario"
          value={nombre}
          onChangeText={setNombre}
        />

        <TextInput
          style={styles.input}
          placeholder="Edad del usuario"
          keyboardType="numeric"
          value={edad}
          onChangeText={setEdad}
        />

        <Pressable style={styles.boton} onPress={handleAgregar}>
          <Text style={styles.textoBoton}>Agregar Usuario</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: { width: '100%', backgroundColor: '#FFFFFF', borderRadius: 10, padding: 20 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 15 },
  boton: { backgroundColor: '#4A90E2', borderRadius: 8, padding: 14, alignItems: 'center' },
  textoBoton: { color: '#fff', fontWeight: 'bold' },
});
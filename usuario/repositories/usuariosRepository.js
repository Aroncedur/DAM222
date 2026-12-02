import { getDatabase } from '../database/database';

export const obtenerTodos = async () => {
  const db = await getDatabase();
  return await db.getAllAsync('SELECT * FROM usuarios');
};

export const obtenerPorId = async (id) => {
  const db = await getDatabase();
  return await db.getFirstAsync('SELECT * FROM usuarios WHERE id = ?', [id]);
};

export const insertar = async (nombre, edad) => {
  const db = await getDatabase();
  return await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    [nombre, edad]
  );
};

export const actualizar = async (id, nombre, edad) => {
  const db = await getDatabase();
  return await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    [nombre, edad, id]
  );
};

export const eliminar = async (id) => {
  const db = await getDatabase();
  return await db.runAsync('DELETE FROM usuarios WHERE id = ?', [id]);
};
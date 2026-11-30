import { obtenerTodos, insertar, actualizar, eliminar } from '../repositories/usuariosRepository';

export const agregarUsuario = async (nombre, edad) => {
  if (!nombre.trim() || !edad) throw new Error('Todos los campos son obligatorios');
  return await insertar(nombre.trim(), edad);
};

export { obtenerTodos };

export const actualizarUsuario = async (id, nombre, edad) => {
  if (!nombre.trim() || !edad) throw new Error('Todos los campos son obligatorios');
  return await actualizar(id, nombre.trim(), edad);
};

export const borrarUsuario = async (id) => {
  return await eliminar(id);
};
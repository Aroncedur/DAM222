const CLAVE = 'usuarios';

export function guardarUsuarios(lista) {
  localStorage.setItem(CLAVE, JSON.stringify(lista));
}

export function obtenerUsuarios() {
  const datos = localStorage.getItem(CLAVE);
      return datos ? JSON.parse(datos) : [];
}

export function eliminarUsuarios() {
  localStorage.removeItem(CLAVE);
}
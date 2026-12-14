const API_URL = 'http://localhost:3000';

export async function peticionApi(ruta, opciones = {}) {
  const token = localStorage.getItem('token');
  let respuesta;

  try {
    respuesta = await fetch(API_URL + ruta, {
      ...opciones,
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      }
    });
  } catch {
    throw new Error('No se puede conectar con el servidor.');
  }

  if (respuesta.status === 401 && token) {
    localStorage.clear();
    window.location.href = 'login.html';
  }

  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error);
  }

  return datos;
}

import { peticionApi } from './api.js';
import { protegerPagina, obtenerUsuario, cerrarSesion } from './auth.js';

protegerPagina();

const usuario = obtenerUsuario();
const mensaje = document.getElementById('mensaje');
const lista = document.getElementById('lista-notas');

document.getElementById('nombre').textContent = usuario.nom;
document.getElementById('boton-salir').addEventListener('click', cerrarSesion);

async function cargarNotas() {
  try {
    const modulos = await peticionApi('/api/moduls');
    const notas = await peticionApi('/api/notes/me');

    for (const modulo of modulos) {
      const nota = notas.find((n) => n.modulId === modulo.id);

      const elemento = document.createElement('li');
      elemento.textContent = modulo.nom + ': ' + (nota ? nota.valor : 'Sin nota');
      lista.append(elemento);
    }

    mensaje.textContent = '';
  } catch (err) {
    mensaje.textContent = 'Error al cargar las notas: ' + err.message;
  }
}

cargarNotas();

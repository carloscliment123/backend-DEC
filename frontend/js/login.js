import { peticionApi } from './api.js';
import { guardarSesion } from './auth.js';

const formulario = document.getElementById('form-login');
const error = document.getElementById('error');

formulario.addEventListener('submit', async (e) => {
  e.preventDefault(); 
  error.textContent = '';

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const datos = await peticionApi('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    if (datos.usuari.rol !== 'alumne') {
      error.textContent = 'Solo los alumnos pueden acceder a esta aplicación.';
      return;
    }

    guardarSesion(datos.token, datos.usuari);
    window.location.href = 'notes.html';
  } catch (err) {
    error.textContent = err.message; 
  }
});

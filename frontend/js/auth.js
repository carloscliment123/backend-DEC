export function guardarSesion(token, usuario) {
  localStorage.setItem('token', token);
  localStorage.setItem('usuario', JSON.stringify(usuario));
}

export function obtenerUsuario() {
  return JSON.parse(localStorage.getItem('usuario'));
}

export function protegerPagina() {
  if (!localStorage.getItem('token')) {
    window.location.href = 'login.html';
  }
}

export function cerrarSesion() {
  localStorage.clear();
  window.location.href = 'login.html';
}

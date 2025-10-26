// main.js - manejo del login con SweetAlert2
const form = document.getElementById('loginForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const resp = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!resp.ok) {
        const err = await resp.json();
        return Swal.fire({ icon: 'error', title: 'Credenciales inválidas', text: err.message || 'Inténtalo de nuevo' });
      }

      const ok = await resp.json();
      Swal.fire({ icon: 'success', title: 'Bienvenido', text: ok.message }).then(()=>{
        window.location.href = 'index.html';
      });
    } catch (e) {
      Swal.fire({ icon: 'error', title: 'Error de red', text: 'No fue posible contactar al servidor' });
    }
  });
}

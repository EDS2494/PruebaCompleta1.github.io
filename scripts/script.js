document.querySelector('.toggle-password').addEventListener('click', function () {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.src = 'imagen/ojoCerrado.webp';
    } else {
        passwordInput.type = 'password';
        eyeIcon.src = 'imagen/ojoAbierto.webp';
    }
});

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const usuario = document.getElementById('username').value;
    const contrasena = document.getElementById('password').value;
    const mensajeDiv = document.getElementById('mensaje');

    // Usuarios
    const usuarios = [
        { user: "abel", pass: "solar57", nombre: "Abel Escobar Diaz" },
        { user: "lalo", pass: "solar58", nombre: "Eduardo D S" },
        { user: "pablo", pass: "solar59", nombre: "Pable" },
        { user: "jonathan", pass: "solar60", nombre: "Joni" },
        { user: "cheo", pass: "solar61", nombre: "Eliseo" }
    ];

    
    const usuarioEncontrado = usuarios.find(u => u.user === usuario && u.pass === contrasena);

    if (usuarioEncontrado) {
        localStorage.setItem('usuarioResponsable', usuarioEncontrado.nombre);
        localStorage.setItem('usuarioLogueado', 'true');
        
        mensajeDiv.textContent = "Bienvenido " + usuarioEncontrado.nombre;
        mensajeDiv.className = "exito";
        
        setTimeout(() => {
            window.location.href = "inicio.html";
        }, 500);
    } else {
        mensajeDiv.textContent = "Verifica tu usuario o contraseña.";
        mensajeDiv.className = "error";
    }
});
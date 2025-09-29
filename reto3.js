const readline = require('readline');
const fs = require('fs').promises;

// Función para hacer una pregunta usando promesas
function pregunta(pregunta) {
    const question = new Promise((resolve, reject) => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        rl.question(pregunta, (respuesta) => {
            resolve(respuesta);
            rl.close();
        });
    });
    return question;
}

async function crearUsuario() {
    try {
        // Solicitar datos al usuario usando async/await
        const name = await pregunta('Ingresa tu nombre: ');
        const surname = await pregunta('Ingresa tu apellido: ');
        const age = await pregunta('Ingresa tu edad: ');

        // Crear objeto con los datos
        const usuario = {
            name: name,
            surname: surname,
            age: parseInt(age)
        };

        // Guardar en archivo JSON usando promesas
        await fs.writeFile('usuario.json', JSON.stringify(usuario, null, 2));
        console.log('Archivo usuario.json creado exitosamente');

        // Leer y mostrar usando promesas
        const data = await fs.readFile('usuario.json', 'utf8');
        const objetoLeido = JSON.parse(data);
        console.log('Objeto creado:', objetoLeido);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

// Ejecutar la función
crearUsuario();
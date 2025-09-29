const fs = require('fs').promises;

async function crearPersona() {
    try {
        // Crear objeto con propiedades
        const persona = {
            name: "Juan",
            surname: "Pérez",
            age: 25
        };

        // Guardar en archivo JSON usando promesas
        await fs.writeFile('persona.json', JSON.stringify(persona, null, 2));
        console.log('Archivo persona.json creado exitosamente');

        // Leer y mostrar el archivo usando promesas
        const data = await fs.readFile('persona.json', 'utf8');
        const objetoLeido = JSON.parse(data);
        console.log('Objeto leído:', objetoLeido);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

// Ejecutar la función
crearPersona();
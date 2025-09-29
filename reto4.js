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

async function gestionarArchivos() {
    try {
        console.log('=== RETO 4: Gestión completa de archivos con async/await ===\n');

        // Paso 1: Crear un objeto persona
        const name = await pregunta('Ingresa el nombre de la persona: ');
        const surname = await pregunta('Ingresa el apellido: ');
        const age = await pregunta('Ingresa la edad: ');
        const email = await pregunta('Ingresa el email: ');

        const persona = {
            name: name,
            surname: surname,
            age: parseInt(age),
            email: email,
            fechaCreacion: new Date().toISOString()
        };

        // Paso 2: Guardar el archivo
        const nombreArchivo = `persona_${name.toLowerCase()}.json`;
        await fs.writeFile(nombreArchivo, JSON.stringify(persona, null, 2));
        console.log(`\n✅ Archivo ${nombreArchivo} creado exitosamente`);

        // Paso 3: Leer el archivo
        const data = await fs.readFile(nombreArchivo, 'utf8');
        const personaLeida = JSON.parse(data);
        console.log('\n📖 Contenido del archivo:');
        console.log(personaLeida);

        // Paso 4: Modificar el objeto
        personaLeida.fechaModificacion = new Date().toISOString();
        personaLeida.estado = 'modificado';

        // Paso 5: Guardar los cambios
        await fs.writeFile(nombreArchivo, JSON.stringify(personaLeida, null, 2));
        console.log('\n✏️ Archivo modificado exitosamente');

        // Paso 6: Verificar los cambios
        const dataModificada = await fs.readFile(nombreArchivo, 'utf8');
        const personaModificada = JSON.parse(dataModificada);
        console.log('\n🔍 Contenido final del archivo:');
        console.log(personaModificada);

        // Paso 7: Listar archivos JSON en el directorio
        console.log('\n📂 Archivos JSON en el directorio actual:');
        const archivos = await fs.readdir('.');
        const archivosJSON = archivos.filter(archivo => archivo.endsWith('.json'));
        archivosJSON.forEach(archivo => console.log(`  - ${archivo}`));

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

// Ejecutar la función
gestionarArchivos();
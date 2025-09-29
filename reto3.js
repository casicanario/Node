const readline = require('readline');
   const fs = require('fs');

   const rl = readline.createInterface({
       input: process.stdin,
       output: process.stdout
   });

   // Solicitar datos al usuario
   rl.question('Ingresa tu nombre: ', (name) => {
       rl.question('Ingresa tu apellido: ', (surname) => {
           rl.question('Ingresa tu edad: ', (age) => {
               
               // Crear objeto con los datos
               const usuario = {
                   name: name,
                   surname: surname,
                   age: parseInt(age)
               };

               // Guardar en archivo JSON
               fs.writeFileSync('usuario.json', JSON.stringify(usuario, null, 2));
               
               // Leer y mostrar
               const objetoLeido = JSON.parse(fs.readFileSync('usuario.json', 'utf8'));
               console.log('Objeto creado:', objetoLeido);
               
               rl.close();
           });
       });
   });
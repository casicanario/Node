const fs = require('fs');

   // Crear objeto con propiedades
   const persona = {
       name: "Juan",
       surname: "Pérez",
       age: 25
   };

   // Guardar en archivo JSON
   fs.writeFileSync('persona.json', JSON.stringify(persona, null, 2));

   // Leer y mostrar el archivo
   const objetoLeido = JSON.parse(fs.readFileSync('persona.json', 'utf8'));
   console.log(objetoLeido);
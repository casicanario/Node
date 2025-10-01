# Reto Pokemon API - Frontend

Proyecto que consume la API externa de Pokemon (PokeAPI) para mostrar información detallada de los Pokemon.

## 📋 Especificaciones del Reto

### 1. Frontend con HTML, JS y CSS
- ✅ **HTML**: Estructura con formulario de búsqueda
- ✅ **JavaScript**: Lógica para consumir API externa
- ✅ **CSS**: Maquetación libre con diseño responsivo

### 2. Formulario de Búsqueda
- ✅ **Input**: Campo para ingresar nombre del Pokemon
- ✅ **Button**: Botón para ejecutar la búsqueda
- ✅ **Validación**: Manejo de errores y estados de carga

### 3. Consumo de API Externa
- ✅ **URL**: https://pokeapi.co/api/v2/pokemon/{nombre}
- ✅ **Método**: GET request con fetch()
- ✅ **Manejo de errores**: Pokemon no encontrado, errores de red

### 4. Funcionalidades Implementadas

#### 🔍 Función Principal: `buscarPokemon(nombrePokemon)`
- Recoge el nombre del Pokemon del formulario
- Lanza petición a la API de Pokemon
- Muestra la respuesta en pantalla
- Maneja errores y estados de carga

#### 📊 Información Mostrada
**Mínimo requerido:**
- ✅ **Nombre**: Nombre del Pokemon
- ✅ **Imagen**: Sprite oficial del Pokemon  
- ✅ **Habilidades**: Mostradas en formato tabla

**Información adicional implementada:**
- 🆔 **ID**: Número identificador
- 📏 **Altura**: En metros
- ⚖️ **Peso**: En kilogramos
- 🌟 **Experiencia Base**: Puntos de experiencia
- 🏷️ **Tipos**: Con colores específicos por tipo

#### 📋 Tabla de Habilidades
- **Columnas**: Habilidad, Oculta, Slot
- **Formato**: Tabla HTML con estilos
- **Datos**: Todas las habilidades del Pokemon

## 🚀 Cómo Usar

### 1. Abrir el Frontend
```bash
# Navegar a la carpeta del proyecto
cd pokemon-frontend

# Abrir index.html en el navegador
# O usar un servidor local como Live Server
```

### 2. Buscar Pokemon
1. Ingresa el nombre de un Pokemon en el campo de búsqueda
2. Haz clic en "Buscar Pokemon" o presiona Enter
3. Espera a que se carguen los datos
4. Revisa la información mostrada

### 3. Ejemplos de Pokemon para Probar
- `pikachu` - El Pokemon más famoso
- `charizard` - Dragon tipo fuego/volador
- `blastoise` - Tortuga tipo agua
- `venusaur` - Planta tipo hierba/veneno
- `mewtwo` - Pokemon legendario psíquico
- `rayquaza` - Dragon legendario

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: 
  - Flexbox y Grid para layout
  - Gradientes y sombras
  - Diseño responsivo
  - Colores específicos por tipo de Pokemon
- **JavaScript ES6+**:
  - Fetch API para peticiones HTTP
  - Async/await para manejo asíncrono
  - Manipulación del DOM
  - Manejo de errores con try/catch

## 📁 Estructura del Proyecto

```
pokemon-frontend/
├── index.html      # Estructura HTML principal
├── style.css       # Estilos y diseño responsivo
├── script.js       # Lógica de JavaScript
└── README.md       # Documentación del proyecto
```

## 🎨 Características del Diseño

### Visual
- Gradiente de fondo moderno
- Tarjetas con sombras y bordes redondeados
- Colores específicos para cada tipo de Pokemon
- Iconos y emojis para mejor UX

### Interactividad
- Estados de carga con spinner
- Mensajes de error amigables
- Hover effects en botones
- Responsive design para móviles

### UX/UI
- Formulario intuitivo
- Feedback visual inmediato
- Información organizada en secciones
- Tabla de habilidades fácil de leer

## 🔗 API Utilizada

**PokeAPI**: https://pokeapi.co/
- API pública y gratuita
- No requiere autenticación
- Datos completos de todos los Pokemon
- Documentación: https://pokeapi.co/docs/v2

## 🧪 Testing

Para probar el proyecto:
1. Abre `index.html` en tu navegador
2. Abre las herramientas de desarrollador (F12)
3. Ve a la consola para ver logs detallados
4. Prueba diferentes nombres de Pokemon
5. Verifica el manejo de errores con nombres inválidos

## 📱 Compatibilidad

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móviles

---

¡Disfruta explorando el mundo Pokemon! 🎮✨
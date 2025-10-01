// Elementos del DOM
const pokemonForm = document.getElementById('pokemonForm');
const pokemonNameInput = document.getElementById('pokemonName');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('errorMessage');
const resultDiv = document.getElementById('pokemonResult');

// Elementos para mostrar datos del Pokemon
const pokemonTitle = document.getElementById('pokemonTitle');
const pokemonId = document.getElementById('pokemonId');
const pokemonImg = document.getElementById('pokemonImg');
const pokemonNameDisplay = document.getElementById('pokemonNameDisplay');
const pokemonHeight = document.getElementById('pokemonHeight');
const pokemonWeight = document.getElementById('pokemonWeight');
const pokemonExperience = document.getElementById('pokemonExperience');
const abilitiesTableBody = document.getElementById('abilitiesTableBody');
const pokemonTypes = document.getElementById('pokemonTypes');

// URL base de la API de Pokemon
const POKEMON_API_BASE = 'https://pokeapi.co/api/v2/pokemon/';

/**
 * Función principal que recoge el nombre de un Pokemon y lanza una petición a la API
 * La respuesta se debe mostrar en la pantalla
 */
async function buscarPokemon(nombrePokemon) {
    try {
        // Mostrar loading
        mostrarLoading(true);
        ocultarError();
        ocultarResultado();

        // Limpiar y formatear nombre
        const pokemonName = nombrePokemon.toLowerCase().trim();
        
        if (!pokemonName) {
            throw new Error('Por favor ingresa un nombre de Pokemon');
        }

        console.log(`🔍 Buscando Pokemon: ${pokemonName}`);
        
        // Hacer petición a la API
        const response = await fetch(`${POKEMON_API_BASE}${pokemonName}`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Pokemon no encontrado');
            }
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const pokemonData = await response.json();
        console.log('✅ Datos del Pokemon obtenidos:', pokemonData);

        // Mostrar los datos del Pokemon
        mostrarPokemon(pokemonData);

    } catch (error) {
        console.error('❌ Error al buscar Pokemon:', error);
        mostrarError(error.message);
    } finally {
        mostrarLoading(false);
    }
}

/**
 * Muestra los datos del Pokemon en la pantalla
 * Como mínimo debe mostrar: nombre, imagen y habilidades en formato tabla
 */
function mostrarPokemon(pokemon) {
    // Información básica
    pokemonTitle.textContent = pokemon.name;
    pokemonId.textContent = `#${pokemon.id.toString().padStart(3, '0')}`;
    pokemonNameDisplay.textContent = pokemon.name;
    
    // Imagen
    const imageUrl = pokemon.sprites.other?.['official-artwork']?.front_default || 
                     pokemon.sprites.front_default || 
                     'https://via.placeholder.com/200x200?text=No+Image';
    pokemonImg.src = imageUrl;
    pokemonImg.alt = `Imagen de ${pokemon.name}`;

    // Estadísticas básicas
    pokemonHeight.textContent = `${pokemon.height / 10} m`; // La API devuelve en decímetros
    pokemonWeight.textContent = `${pokemon.weight / 10} kg`; // La API devuelve en hectogramos
    pokemonExperience.textContent = pokemon.base_experience || 'N/A';

    // Habilidades en formato tabla
    mostrarHabilidades(pokemon.abilities);

    // Tipos
    mostrarTipos(pokemon.types);

    // Mostrar el resultado
    mostrarResultado(true);
}

/**
 * Muestra las habilidades del Pokemon en formato tabla
 */
function mostrarHabilidades(abilities) {
    // Limpiar tabla anterior
    abilitiesTableBody.innerHTML = '';

    abilities.forEach(abilityInfo => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${abilityInfo.ability.name}</td>
            <td>${abilityInfo.is_hidden ? '✅ Sí' : '❌ No'}</td>
            <td>${abilityInfo.slot}</td>
        `;
        
        abilitiesTableBody.appendChild(row);
    });

    console.log(`📋 Mostrando ${abilities.length} habilidades en tabla`);
}

/**
 * Muestra los tipos del Pokemon con colores específicos
 */
function mostrarTipos(types) {
    pokemonTypes.innerHTML = '';

    types.forEach(typeInfo => {
        const typeElement = document.createElement('span');
        typeElement.className = `type-badge type-${typeInfo.type.name}`;
        typeElement.textContent = typeInfo.type.name;
        pokemonTypes.appendChild(typeElement);
    });

    console.log(`🏷️ Mostrando ${types.length} tipos`);
}

/**
 * Funciones de utilidad para mostrar/ocultar elementos
 */
function mostrarLoading(mostrar) {
    loadingDiv.style.display = mostrar ? 'block' : 'none';
}

function mostrarError(mensaje) {
    errorDiv.querySelector('p').textContent = `❌ ${mensaje}`;
    errorDiv.style.display = 'block';
}

function ocultarError() {
    errorDiv.style.display = 'none';
}

function mostrarResultado(mostrar) {
    resultDiv.style.display = mostrar ? 'block' : 'none';
}

function ocultarResultado() {
    resultDiv.style.display = 'none';
}

/**
 * Event Listeners
 */
pokemonForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    
    const nombrePokemon = pokemonNameInput.value.trim();
    
    if (nombrePokemon) {
        await buscarPokemon(nombrePokemon);
    }
});

// Permitir búsqueda con Enter
pokemonNameInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        pokemonForm.dispatchEvent(new Event('submit'));
    }
});

// Mensaje inicial en consola
console.log('🚀 Pokemon API Frontend inicializado');
console.log('📡 API Base URL:', POKEMON_API_BASE);
console.log('💡 Prueba buscando: pikachu, charizard, blastoise, venusaur');

// Ejemplo automático para demostración (opcional)
window.addEventListener('load', () => {
    console.log('✨ Frontend cargado correctamente');
    // Uncomment siguiente línea para cargar un Pokemon automáticamente
    // setTimeout(() => buscarPokemon('pikachu'), 1000);
});
// Nombre: Marco Samayoa
// ID de Estudiante: 21006980

// 1. Captura de datos del usuario
let userName = prompt("Por favor, ingresa tu nombre:");
let userQuestion = prompt("¿Qué deseas consultar con el destino?:");

// 2. Saludo condicional con operador ternario
userName ? console.log(`¡Un saludo, ${userName}!`) : console.log("¡Hola, viajero misterioso!");

// 3. Impresión del contexto
console.log(`${userName ? userName : "El usuario"} ha preguntado: ${userQuestion}`);

// 4. Generación de aleatoriedad lógica
// Modificado a * 9 para incluir el caso 8 según la guía de análisis
let randomNumber = Math.floor(Math.random() * 9); 
let eightBall = "";

// 5. Control de flujo para la predicción
switch(randomNumber) {
    case 0:
        eightBall = "Eso es completamente seguro.";
        break;
    case 1:
        eightBall = "Es decididamente que sí.";
        break;
    case 2:
        eightBall = "El panorama es brumoso, intenta de nuevo.";
        // Si quitaras el break de aquí, el código continuaría evaluando y ejecutaría el case 3 erróneamente.
        break;
    case 3:
        eightBall = "No puedo predecirlo en este instante.";
        break;
    case 4:
        eightBall = "No cuentes con ello.";
        break;
    case 5:
        eightBall = "Mis fuentes internas me dicen que no.";
        break;
    case 6:
        eightBall = "Las probabilidades son muy altas.";
        break;
    case 7:
        eightBall = "Todas las señales apuntan a que sí.";
        break;
    case 8:
        eightBall = "Las estrellas están alineadas a tu favor."; // Case artificial añadido
        break;
}

console.log(`La Bola Mágica 8 dictamina: ${eightBall}`);
// Nombre: Marco Samayoa
// ID de Estudiante: 21006980

function calcularEnvioEconomico(peso) {
    // Variable para la tarifa por libra que usará el servicio terrestre y de drones
    let tarifaPorLibra = 0;

    if (peso <= 2) {
        tarifaPorLibra = 1.50;
    } else if (peso > 2 && peso <= 6) {
        tarifaPorLibra = 3.00;
    } else if (peso > 6 && peso <= 10) {
        tarifaPorLibra = 4.00;
    } else {
        tarifaPorLibra = 4.75;
    }

    // 1. Calcula costo terrestre (Base de $20 + costo por peso)
    let costoTerrestre = 20.00 + (peso * tarifaPorLibra);

    // 2. Define costo premium (Tarifa fija única)
    let costoPremium = 125.00;

    // 3. Calcula costo de dron (Sin base, el triple de la tarifa por libra)
    let costoDron = peso * (tarifaPorLibra * 3);

    // 4. Compara los tres resultados e imprime la mejor opción
    console.log(`--- Análisis para paquete de ${peso} libras ---`);
    console.log(`Envío Terrestre: $${costoTerrestre}`);
    console.log(`Envío Premium: $${costoPremium}`);
    console.log(`Envío Drones: $${costoDron}`);

    let mejorPrecio = Math.min(costoTerrestre, costoPremium, costoDron);
    let mejorOpcion = "";

    if (mejorPrecio === costoTerrestre) {
        mejorOpcion = "Envío Terrestre Estándar";
    } else if (mejorPrecio === costoPremium) {
        mejorOpcion = "Envío Terrestre Premium";
    } else {
        mejorOpcion = "Envío con Drones";
    }

    console.log(`> Opción recomendada: ${mejorOpcion} por un costo exacto de $${mejorPrecio}\n`);
}

// Pruebas del algoritmo
calcularEnvioEconomico(4.8);
calcularEnvioEconomico(15.2);
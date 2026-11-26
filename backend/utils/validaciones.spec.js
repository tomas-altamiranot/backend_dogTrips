const { validarPesoMascota } = require('./validaciones')
const { PESOS } = require('../tests/fixtures/peso.fixture')

// Sin hooks a propósito: cada test usa un valor distinto y no hay estado
// compartido que limpiar, así que un beforeEach no aportaría aislamiento.
// Lo que sí aporta es la fixture estática: el test se lee como la regla.
describe('validarPesoMascota', () => {

    // Aserción tipo 1: Structural Equivalence / Value Equality -> toBe
    test('acepta un peso válido dentro del rango permitido', () => {
        const peso = PESOS.VALIDO                    // ARRANGE
        const resultado = validarPesoMascota(peso)   // ACT
        expect(resultado).toBe(true)                 // ASSERT
    })

    test('rechaza un peso por encima del máximo permitido', () => {
        const peso = PESOS.ARRIBA_DEL_MAXIMO         // ARRANGE
        const resultado = validarPesoMascota(peso)   // ACT
        expect(resultado).toBe(false)                // ASSERT
    })

})

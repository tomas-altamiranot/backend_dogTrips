const { generarResumenReserva } = require('./resumenService')
const { VIAJE_VALIDO } = require('../tests/fixtures/viaje.fixture')
const { RESERVA_RESUMEN } = require('../tests/fixtures/reserva.fixture')

describe('generarResumenReserva', () => {

    let reserva
    let viaje

    // beforeAll: las fixtures son estáticas y de solo lectura (Object.freeze),
    // ningún test las muta, así que se preparan UNA vez y no en cada test.
    beforeAll(() => {
        reserva = RESERVA_RESUMEN
        viaje = VIAJE_VALIDO
    })

    // Aserción tipo 3: Asymmetric and Partial Matchers -> expect.objectContaining
    test('el resumen contiene el código y el destino correctos', () => {
        const resumen = generarResumenReserva(reserva, viaje)   // ACT

        // ASSERT - solo verificamos un subconjunto del objeto
        expect(resumen).toEqual(expect.objectContaining({
            codigo: 'DT-2026-0042',
            destino: 'Playa Norte'
        }))
    })

    // Aserción tipo 5: Existence and Truthiness -> toBeNull
    test('no hay descuento cuando la reserva no incluye paquete', () => {
        const resumen = generarResumenReserva(reserva, viaje)   // ACT
        expect(resumen.descuento).toBeNull()                    // ASSERT
    })

    // Aserción tipo 6: Collections and Strings -> toContain
    test('los servicios incluyen transporte cuando el viaje tiene destino', () => {
        const resumen = generarResumenReserva(reserva, viaje)   // ACT
        expect(resumen.servicios).toContain('transporte')       // ASSERT
    })

})

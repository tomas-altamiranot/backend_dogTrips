const { crearReservaDominio } = require('../tests/fixtures/reserva.fixture')

describe('Reserva', () => {

    let reserva

    // beforeEach: instancia nueva antes de cada test (Test Independence).
    // Los tests 2 y 3 mutan el estado, así que no pueden compartir el objeto.
    beforeEach(() => {
        reserva = crearReservaDominio()
    })

    test('una reserva nueva inicia en estado activa', () => {
        const estado = reserva.getEstado()   // ACT
        expect(estado).toBe('activa')        // ASSERT
    })

    test('cancelar() cambia el estado de activa a cancelada', () => {
        reserva.cancelar()                                 // ACT
        expect(reserva.getEstado()).toBe('cancelada')      // ASSERT
    })

    // Aserción tipo 4: Exceptions and Async handling -> toThrow
    test('no permite cancelar una reserva ya completada', () => {
        // ARRANGE - la factory deja cambiar solo el estado inicial
        reserva = crearReservaDominio({ estado: 'completada' })

        // ACT + ASSERT
        expect(() => reserva.cancelar()).toThrow(
            'No se puede cancelar una reserva en estado completada'
        )
    })

})

const { crearReserva } = require('./reservaService')
const { crearViajeFake } = require('../tests/fixtures/viaje.fixture')
const { IDS } = require('../tests/fixtures/reserva.fixture')

describe('crearReserva', () => {

    let viajeRepoMock
    let datos

    // beforeEach: mock limpio antes de cada test. Un jest.fn() guarda el
    // historial de llamadas, así que reutilizarlo haría que
    // toHaveBeenCalledWith pudiera pasar por una llamada de otro test.
    beforeEach(() => {
        viajeRepoMock = { obtenerPorId: jest.fn() }
        datos = { viajeId: IDS.viaje, mascotaId: IDS.mascota }
    })

    // afterEach: borra llamadas e implementaciones registradas en los mocks.
    afterEach(() => {
        jest.clearAllMocks()
    })

    // afterAll: restaura cualquier spy al terminar la suite.
    afterAll(() => {
        jest.restoreAllMocks()
    })

    // Aserción tipo 2: Behavioral and Mock Interaction -> toHaveBeenCalledWith
    test('crea la reserva cuando el viaje todavía tiene lugares', () => {
        // ARRANGE - la factory solo cambia lo que este test necesita
        viajeRepoMock.obtenerPorId.mockReturnValue(crearViajeFake({ reservados: 3 }))

        const resultado = crearReserva(viajeRepoMock, datos)   // ACT

        // ASSERT
        expect(resultado.ok).toBe(true)
        expect(viajeRepoMock.obtenerPorId).toHaveBeenCalledWith(IDS.viaje)
    })

    test('rechaza la reserva cuando el viaje ya está lleno', () => {
        // ARRANGE - mismo viaje, lleno
        viajeRepoMock.obtenerPorId.mockReturnValue(crearViajeFake({ reservados: 8 }))

        const resultado = crearReserva(viajeRepoMock, datos)   // ACT

        expect(resultado.error).toBe('Viaje lleno')            // ASSERT
    })

    test('rechaza la reserva cuando el viaje no existe', () => {
        viajeRepoMock.obtenerPorId.mockReturnValue(null)       // ARRANGE

        const resultado = crearReserva(viajeRepoMock, datos)   // ACT

        expect(resultado.error).toBe('Viaje no encontrado')    // ASSERT
    })

})

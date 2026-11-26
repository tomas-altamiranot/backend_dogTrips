const asyncHandler = require('express-async-handler')
const Reserva = require('../models/reservaModel')
const Viaje = require('../models/viajeModel')
const ReservaDominio = require('../utils/Reserva')
const { crearReserva } = require('../services/reservaService')

const getReservas = asyncHandler(async (req, res) => {
    const reservas = await Reserva.find({ usuario: req.usuario.id })
        .populate('usuario')
        .populate('mascota')
        .populate({
            path: 'viaje',
            populate: { path: 'paseadores' }
        })
    res.status(200).json(reservas)
})

const setReserva = asyncHandler(async (req, res) => {
    if (!req.body.tipo || !req.body.mascota || !req.body.viaje) {
        res.status(400)
        throw new Error('Por favor teclea todos los campos obligatorios de la reserva')
    }

    // Regla de capacidad: se delega al servicio, inyectando el repositorio del viaje
    const viaje = await Viaje.findById(req.body.viaje)
    const reservados = await Reserva.countDocuments({ viaje: req.body.viaje, estado: 'activa' })
    const viajeRepo = {
        obtenerPorId: () => (viaje ? { capacidad_maxima: viaje.capacidad_maxima, reservados } : null)
    }
    const validacion = crearReserva(viajeRepo, {
        viajeId: req.body.viaje,
        mascotaId: req.body.mascota
    })
    if (!validacion.ok) {
        res.status(409)
        throw new Error(validacion.error)
    }

    const reserva = await Reserva.create({
        ...req.body,
        usuario: req.usuario.id
    })
    res.status(201).json(reserva)
})

const updateReserva = asyncHandler(async (req, res) => {
    const reserva = await Reserva.findById(req.params.id)
    if (!reserva) {
        res.status(404)
        throw new Error('Reserva no encontrada')
    }
    if (reserva.usuario.toString() !== req.usuario.id) {
        res.status(401)
        throw new Error('Usuario no autorizado')
    }

    // Regla de transición de estados: se valida con la clase de dominio
    if (req.body.estado) {
        const reservaDominio = new ReservaDominio(reserva.mascota, reserva.viaje, reserva.estado)
        try {
            reservaDominio.cambiarEstado(req.body.estado)
        } catch (error) {
            res.status(409)
            throw error
        }
    }

    const reservaUpdated = await Reserva.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.status(200).json(reservaUpdated)
})

const deleteReserva = asyncHandler(async (req, res) => {
    const reserva = await Reserva.findById(req.params.id)
    if (!reserva) {
        res.status(404)
        throw new Error('Reserva no encontrada')
    }
    if (reserva.usuario.toString() !== req.usuario.id) {
        res.status(401)
        throw new Error('Usuario no autorizado')
    }
    await reserva.deleteOne()
    res.status(200).json({ id: req.params.id })
})

module.exports = {
    getReservas,
    setReserva,
    updateReserva,
    deleteReserva
}

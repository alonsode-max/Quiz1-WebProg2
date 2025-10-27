const { getJuegos, insertJuego, filterJuegos } = require("../models/juegos.models")

const getAllJuegos = async (req, res) => {
    try {
        const result = await getJuegos()
        res.status(200).json({ data: result })
    } catch (error) {
        res.status(500).json(console.log(error))
    }
}

const getFilteredJuegos = async (req, res) => {
    try {
        const { nombre, genero } = req.body
        const result = await filterJuegos(nombre, genero)
        if (result.length === 0) {
            res.status(404).json({ msg: "No se han encontrado juegos con esos criterios" })
        }
        else {
            res.status(200).json({ data: result })
        }
    } catch (error) {
        res.status(500).json(console.log(error))
    }
}

const insertJuegos = async (req, res) => {
    try {
        const juego = req.body
        const result = await insertJuego(juego)
        res.status(200).json({ data: "El juego ha sido añadido con éxito", insertId: result.insertId })
    } catch (error) {
        res.status(500).json(console.log(error))
    }
}

module.exports = { getAllJuegos, insertJuegos, getFilteredJuegos }
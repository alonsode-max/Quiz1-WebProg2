const { getJuegoById } = require("../models/juegos.models")
const { insertVenta, getVentas } = require("../models/ventas.models")

const insertVentas = async (req, res) => {
    try {
        const venta = req.body
        const result = await insertVenta(venta)
        res.status(200).json({ data: "La venta ha sido añadido con éxito", insertId: result.insertId })
    } catch (error) {
        res.status(500).json(console.log(error))
    }
}

const getAllVentas = async (req, res) => {
    try {
        const result = await getVentas()
        let disp = []
        for (x = 0; x < result.length; x++) {
            const juego = await getJuegoById(result[x].fk_idJuegos)
            console.log(result[x].fk_idJuegos)
            disp.push({
                fecha: result[x].fecha,
                juego: juego[0].nombre,
                cantidad: result[x].cantidad,
                total: (juego[0].precio * result[x].cantidad)
            })
        }
        res.status(200).json(disp)
    } catch (error) {
        res.status(500).json(console.log(error))
    }
}

module.exports = { getAllVentas, insertVentas }
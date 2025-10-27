const pool = require("../config/conex")

const insertVenta = async (venta) => {
    const { fecha, cantidad, fk_idJuegos } = venta
    const insert = "INSERT INTO ventas (fecha, cantidad, fk_idJuegos) values(?,?,?)";
    const [result] = await pool.query(insert, [fecha, cantidad, fk_idJuegos])
    return result
}

const getVentas = async () => {
    const select = "SELECT * FROM ventas";
    const [result] = await pool.query(select)
    return result
}

module.exports = { insertVenta, getVentas }
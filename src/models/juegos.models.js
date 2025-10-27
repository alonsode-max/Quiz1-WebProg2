const pool = require("../config/conex")

const getJuegos = async () => {
    const select = "SELECT * FROM juegos";
    const [result] = await pool.query(select)
    return result
}

const getJuegoById = async (id) => {
    const select = "SELECT * FROM juegos WHERE idJuegos=?";
    const [result] = await pool.query(select, id)
    return result
}

const filterJuegos = async (nombre, genero) => {
    const select = "SELECT * FROM juegos WHERE nombre=? OR genero=?";
    const [result] = await pool.query(select, [nombre, genero])
    return result;
}

const insertJuego = async (juego) => {
    const { nombre, genero, precio } = juego
    const insert = "INSERT INTO juegos (nombre, genero, precio) values(?,?,?)";
    const [result] = await pool.query(insert, [nombre, genero, precio])
    return result
}

module.exports = { getJuegos, insertJuego, getJuegoById, filterJuegos }
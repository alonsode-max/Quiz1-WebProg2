const { getAllJuegos, insertJuegos, getFilteredJuegos } = require("../../controllers/juegos.controlles");

const router = require("express").Router()

router.get("/juegos", getAllJuegos)
router.post("/juegosF", getFilteredJuegos)
router.post("/juegos", insertJuegos)

module.exports = router;
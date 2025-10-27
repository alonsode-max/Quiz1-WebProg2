const router = require("express").Router()
const { getAllVentas, insertVentas } = require("../../controllers/ventas.controllers")

router.post("/ventas", insertVentas)
router.get("/ventas", getAllVentas)

module.exports = router;
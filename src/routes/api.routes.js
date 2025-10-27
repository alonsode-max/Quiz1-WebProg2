const router = require("express").Router()

router.use("/juegos", require("./api.routes/juegos.routes"))
router.use("/ventas", require("./api.routes/ventas.routes"))

module.exports = router;
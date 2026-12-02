const express = require("express")
const router = express.Router()
const controlador = require("../controller/gastos.controller")
const controlar = require("../controller/categoria.controller")

router.get("/gastos", controlador.obtenerGastos),

router.get("/categoria", controlar.obtenerCategorias)

///router.post("gastos", controlador.crearGastos)

module.exports = router




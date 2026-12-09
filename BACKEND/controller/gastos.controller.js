const modelo = require("../models/gasto.model")
 
class GastosController {
 
    static async obtenerGastos(req, res) {
        try {
            const datos = await modelo.obtenerGastos()
            return res.status(200).json(datos)
        } catch (error) {
            console.error("Error al obtener gastos:", error)
            return res.status(500).json({ error: "Error al obtener los movimientos" })
        }
    }
 
    static async agregarGasto(req, res) {
        try {
            const { categoria, id_categoria, monto, fecha } = req.body
            const categoriaId = Number(id_categoria ?? categoria)
            const montoNum = Number(monto)
 
            if (!categoriaId || Number.isNaN(montoNum) || montoNum <= 0 || !fecha) {
                return res.status(400).json({
                    error: "Debes enviar categoria/id_categoria, monto válido y fecha"
                })
            }
 
            const nuevoGasto = await modelo.agregarGasto({
                monto: montoNum,
                fecha,
                id_categoria: categoriaId
            })
 
            return res.status(201).json({
                mensaje: "Movimiento guardado correctamente",
                data: nuevoGasto
            })
        } catch (error) {
            console.error("Error al guardar gasto:", error)
            return res.status(500).json({ error: "Error al guardar el movimiento en la base de datos" })
        }
    }
 
}
 
module.exports = GastosController
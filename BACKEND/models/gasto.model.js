const database = require("../db/conexiondb")
 
class GastoModel {
 
    static async obtenerGastos() {
        const [resultad] = await database.query(
            "SELECT movimientos.id_movimiento, movimientos.monto, movimientos.fecha, categorias.nombre FROM movimientos INNER JOIN categorias ON movimientos.id_categoria = categorias.id_categoria"
        )
        return resultad
    }
 
    static async agregarGasto({ monto, fecha, id_categoria }) {
        const [resultad] = await database.query(
            "INSERT INTO movimientos (monto, fecha, id_categoria) VALUES (?, ?, ?)",
            [monto, fecha, id_categoria]
        )
        return {
            id_movimiento: resultad.insertId,
            monto,
            fecha,
            id_categoria
        }
    }
 
}
 
module.exports = GastoModel
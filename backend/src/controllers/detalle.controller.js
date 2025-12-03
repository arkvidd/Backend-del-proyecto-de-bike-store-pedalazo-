const pool = require('../config/db');

const getDetalle = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT d.*, p.nombre AS producto, v.id_venta 
      FROM detalle_venta d
      INNER JOIN producto p ON d.id_producto = p.id_producto
      INNER JOIN venta v ON d.id_venta = v.id_venta
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDetalle };

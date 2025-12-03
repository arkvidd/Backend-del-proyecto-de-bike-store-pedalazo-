const pool = require('../config/db');

const getVentas = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT v.*, u.nombre AS nombre_usuario
      FROM venta v
      INNER JOIN usuario u ON v.id_usuario = u.id_usuario
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getVentas };

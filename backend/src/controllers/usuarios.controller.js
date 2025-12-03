const pool = require('../config/db');

const getUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id_usuario, nombre, apellido, correo, id_rol FROM usuario'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUsuarios };

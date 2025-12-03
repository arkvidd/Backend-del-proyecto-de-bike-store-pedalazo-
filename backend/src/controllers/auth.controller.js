const pool = require('../config/db');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const login = async (req, res) => {
  const { correo, contraseña } = req.body;
  try {
    const [rows] = await pool.query(
      'SELECT * FROM usuario WHERE correo = ? AND contraseña = ?',
      [correo, contraseña]
    );

    if (rows.length === 0)
      return res.status(401).json({ message: 'Credenciales incorrectas' });

    const user = rows[0];
    const token = jwt.sign(
      {
        id_usuario: user.id_usuario,
        correo: user.correo,
        id_rol: user.id_rol,
      },
      process.env.JWT_SECRET || 'secretkey',
      { expiresIn: '8h' }
    );

    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { login };

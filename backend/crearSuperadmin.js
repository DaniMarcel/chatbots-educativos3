const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const rut = process.env.SUPERADMIN_RUT;
  const correo = process.env.SUPERADMIN_EMAIL;
  const contrasena = process.env.SUPERADMIN_PASSWORD;
  const nombre = process.env.SUPERADMIN_NOMBRE || 'Super';
  const apellido = process.env.SUPERADMIN_APELLIDO || 'Admin';

  if (!rut || !correo || !contrasena) {
    console.error('❌ Define SUPERADMIN_RUT, SUPERADMIN_EMAIL y SUPERADMIN_PASSWORD en el entorno.');
    process.exit(1);
  }

  const existe = await Admin.findOne({ rut });
  if (existe) {
    console.log('⚠️ Ya existe un superadmin con ese RUT');
    process.exit();
  }

  const hash = await bcrypt.hash(contrasena, 10);

  const admin = new Admin({
    rut,
    correo,
    contrasena: hash,
    nombre,
    apellido,
    rol: 'superadmin'
  });

  await admin.save();
  console.log('✅ Superadmin creado con RUT');
  process.exit();
});
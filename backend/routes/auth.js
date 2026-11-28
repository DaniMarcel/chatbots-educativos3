// routes/auth.js
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Alumno = require('../models/Alumno');
const Visita = require('../models/Visita'); // Importar el modelo Visita
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');

// ⬇️ Usa los mismos middlewares que ocupas en otras rutas
const { verificarToken, autorizarRoles } = require('../middlewares/auth');

/* ========== Helpers ========== */
function normalizarRut(v = '') {
  return String(v).replace(/\./g, '').replace(/\s+/g, '').toUpperCase();
}
function normalizarCorreo(v = '') {
  return String(v).trim().toLowerCase();
}
function normalizarNumeroDoc(tipo = '', numero = '') {
  if (String(tipo).toUpperCase() === 'RUT') return normalizarRut(numero);
  return String(numero).trim();
}
function generarContrasenaAleatoria(longitud = 10) {
  const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$';
  const bytes = crypto.randomBytes(longitud);
  let clave = '';
  for (let i = 0; i < longitud; i++) clave += caracteres.charAt(bytes[i] % caracteres.length);
  return clave;
}

const JORNADAS = ['Mañana', 'Tarde', 'Vespertino', 'Viernes', 'Sábados', 'Blearning', 'Online', 'Otras'];
const TEL_RE = /^\+?\d{8,12}$/;

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { msg: 'Demasiados intentos de ingreso. Intenta nuevamente en unos minutos.' },
});

/* ===========================================================
   POST /api/login  (Alumno)
   - Permite login con RUT, Pasaporte, DNI u otro documento
=========================================================== */
router.post('/login', loginLimiter, async (req, res) => {
  // Normalizar el documento ingresado (puede ser RUT, Pasaporte, DNI, etc.)
  const docIngresado = String(req.body.rut || '').replace(/\./g, '').replace(/\s+/g, '').toUpperCase();
  const contrasena = typeof req.body.contrasena === 'string' ? req.body.contrasena.trim() : '';

  if (!docIngresado) return res.status(400).json({ msg: 'Debes ingresar tu documento de identificación' });

  try {
    // Buscar por RUT tradicional, o por numero_documento (para Pasaporte, DNI, etc.)
    const alumno = await Alumno.findOne({
      $or: [
        { rut: docIngresado },
        { numero_documento: docIngresado }
      ]
    }).select('+contrasena');

    if (!alumno) return res.status(400).json({ msg: 'Documento no encontrado' });

    if (contrasena) {
      const tieneHash = typeof alumno.contrasena === 'string' && alumno.contrasena.length > 0;
      const ok = tieneHash ? await bcrypt.compare(contrasena, alumno.contrasena) : false;
      if (!ok) return res.status(400).json({ msg: 'Contraseña incorrecta' });
    }

    if (alumno.habilitado === false) {
      return res.status(403).json({ msg: 'Tu acceso está deshabilitado' });
    }

    // Registrar visita de alumno (sin await para no bloquear)
    new Visita({
      nombre: `${alumno.nombre} ${alumno.apellido}`,
      correo: alumno.correo,
      whatsapp: alumno.telefono || '', // Usa el teléfono del alumno
      rol: 'alumno'
    }).save().catch(err => console.error('Error al guardar visita de alumno:', err));

    // no await intencional
    Alumno.findByIdAndUpdate(alumno._id, { $inc: { conteo_ingresos: 1 } }).catch(() => {});

    if (!process.env.JWT_SECRET) {
      console.error('❌ JWT_SECRET no configurado');
      return res.status(500).json({ msg: 'Error de configuración del servidor (JWT)' });
    }

    const payload = { id: alumno._id, rol: alumno.rol || 'alumno' };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

    const { contrasena: _omit, ...alumnoSeguro } = alumno.toObject();
    return res.json({ token, alumno: { ...alumnoSeguro, rol: alumno.rol || 'alumno' } });
  } catch (err) {
    console.error('❌ Error en /api/login:', err?.message, err?.stack);
    return res.status(500).json({ msg: 'Error en el servidor' });
  }
});

/* ===========================================================
   POST /api/registro  (Alumno)
   - 🔐 Requiere token y rol: profesor | admin | superadmin
   - 🔑 Guarda createdBy = usuario que crea (profesor)
=========================================================== */
router.post(
  '/registro',
  verificarToken,
  autorizarRoles('profesor', 'admin', 'superadmin'),
  async (req, res) => {
    const {
      correo,
      tipo_documento,
      numero_documento,
      nombre,
      apellido,
      semestre,        // 1 | 2
      jornada,         // 'Mañana'|'Tarde'|'Vespertino'|'Viernes'|'Sábados'
      fechaIngreso,    // opcional (YYYY-MM-DD o ISO)
      telefono,
      contrasena
    } = req.body || {};

    try {
      // Requeridos y validaciones
      if (!correo) return res.status(400).json({ msg: 'El campo correo es obligatorio' });
      if (!tipo_documento || !numero_documento) return res.status(400).json({ msg: 'Tipo y número de documento son obligatorios' });
      // ... (otras validaciones)

      // Normalizaciones
      const correoN = normalizarCorreo(correo);
      const tipoN = String(tipo_documento).toUpperCase();
      const numeroDocN = normalizarNumeroDoc(tipoN, numero_documento);
      const rut = tipoN === 'RUT' ? numeroDocN : null;

      const meId = String(req.usuario?.id || req.user?.id || '');
      if (!meId) return res.status(401).json({ msg: 'No autorizado' });
      
      const meObjectId = new mongoose.Types.ObjectId(meId);

      // --- Inicio de la lógica corregida ---

      // 1. Buscar al alumno por sus identificadores únicos.
      const searchConditions = [{ correo: correoN }];
      if (rut) {
        searchConditions.push({ rut: rut });
      }
      // Añadir la condición del documento solo si no es un RUT (para evitar redundancia)
      if (tipoN !== 'RUT' || !rut) {
        searchConditions.push({ tipo_documento: tipoN, numero_documento: numeroDocN });
      }

      const existingStudent = await Alumno.findOne({ $or: searchConditions });

      // 2. Decidir si crear un nuevo alumno o asociar el existente.
      if (existingStudent) {
        // El alumno ya existe. Usar $addToSet para asegurar que el ID del profesor se añade sin duplicados.
        await Alumno.updateOne(
          { _id: existingStudent._id },
          { $addToSet: { createdBy: meObjectId } }
        );
        
        return res.status(200).json({ msg: 'Alumno existente ha sido asociado a tu cuenta.' });

      } else {
        // El alumno no existe. Lo creamos.
        const contrasenaFinal = contrasena || generarContrasenaAleatoria();
        const hash = await bcrypt.hash(contrasenaFinal, 10);

        const nuevo = new Alumno({
          rut,
          correo: correoN,
          contrasena: hash,
          tipo_documento: tipoN,
          numero_documento: numeroDocN,
          nombre,
          apellido,
          telefono: String(telefono).trim(),
          semestre: Number(semestre),
          jornada,
          fechaIngreso: new Date(fechaIngreso || Date.now()),
          rol: 'alumno',
          habilitado: true,
          createdBy: [meObjectId], // Se crea como un array con el ID del profesor.
        });

        await nuevo.save();
        return res.status(201).json({ msg: 'Alumno creado exitosamente', contrasena: contrasenaFinal });
      }
      // --- Fin de la lógica corregida ---
    } catch (err) {
      if (err?.code === 11000) {
        const key = Object.keys(err.keyPattern || {})[0] || '';
        let msg = 'Registro duplicado';
        if (key === 'correo') msg = 'El correo ya está registrado';
        else if (key === 'rut') msg = 'El RUT ya está registrado';
        else if (err?.message?.includes('unique_doc')) {
          msg = 'Ya existe un alumno con ese tipo y número de documento';
        }
        return res.status(409).json({ msg });
      }
      console.error('❌ Error al registrar alumno:', err);
      return res.status(500).json({ msg: 'Error al registrar alumno' });
    }
  }
);

/* ===========================================================
   POST /api/registro/masivo  (Batch de alumnos)
   - 🔐 Requiere token y rol: profesor | admin | superadmin
   - Procesa múltiples filas en una sola petición HTTP
=========================================================== */
router.post(
  '/registro/masivo',
  verificarToken,
  autorizarRoles('profesor', 'admin', 'superadmin'),
  async (req, res) => {
    const alumnos = Array.isArray(req.body?.alumnos) ? req.body.alumnos : null;
    if (!alumnos || alumnos.length === 0) {
      return res.status(400).json({ msg: 'Debes enviar un arreglo de alumnos' });
    }
    if (alumnos.length > 500) {
      return res.status(400).json({ msg: 'Máximo 500 alumnos por lote' });
    }

    const meId = String(req.usuario?.id || req.user?.id || '');
    if (!meId || !mongoose.isValidObjectId(meId)) {
      return res.status(401).json({ msg: 'No autorizado' });
    }
    const meObjectId = new mongoose.Types.ObjectId(meId);

    let exitosos = 0;
    let fallidos = 0;
    const errores = [];

    for (let i = 0; i < alumnos.length; i++) {
      const item = alumnos[i] || {};
      const fila = Number.isInteger(item.fila) ? item.fila : i + 2;

      try {
        const {
          correo,
          tipo_documento,
          numero_documento,
          nombre,
          apellido,
          semestre,
          jornada,
          fechaIngreso,
          telefono,
          contrasena,
        } = item;

        if (!correo) throw new Error('El campo correo es obligatorio');
        if (!tipo_documento || !numero_documento) throw new Error('Tipo y número de documento son obligatorios');
        if (!nombre || !apellido) throw new Error('Nombre y apellido son obligatorios');

        const semNum = Number(semestre);
        if (![1, 2].includes(semNum)) throw new Error('Semestre inválido (debe ser 1 o 2)');

        const jornadaStr = String(jornada || '').trim();
        if (!JORNADAS.includes(jornadaStr)) throw new Error('Jornada no válida');

        const telStr = String(telefono || '').trim();
        if (!TEL_RE.test(telStr)) throw new Error('Teléfono no válido (8–12 dígitos, opcional +)');

        const fecha = fechaIngreso ? new Date(fechaIngreso) : new Date();
        if (Number.isNaN(fecha.getTime())) throw new Error('Fecha de ingreso inválida');

        const correoN = normalizarCorreo(correo);
        const tipoN = String(tipo_documento).toUpperCase().trim();
        const numeroDocN = normalizarNumeroDoc(tipoN, numero_documento);
        const rut = tipoN === 'RUT' ? numeroDocN : null;

        const searchConditions = [{ correo: correoN }];
        if (rut) searchConditions.push({ rut });
        if (tipoN !== 'RUT' || !rut) {
          searchConditions.push({ tipo_documento: tipoN, numero_documento: numeroDocN });
        }

        const existingStudent = await Alumno.findOne({ $or: searchConditions }).select('_id').lean();
        if (existingStudent) {
          await Alumno.updateOne(
            { _id: existingStudent._id },
            { $addToSet: { createdBy: meObjectId } }
          );
          exitosos++;
          continue;
        }

        const contrasenaFinal = contrasena || generarContrasenaAleatoria();
        const hash = await bcrypt.hash(contrasenaFinal, 10);

        await Alumno.create({
          rut,
          correo: correoN,
          contrasena: hash,
          tipo_documento: tipoN,
          numero_documento: numeroDocN,
          nombre: String(nombre).trim(),
          apellido: String(apellido).trim(),
          telefono: telStr,
          semestre: semNum,
          jornada: jornadaStr,
          fechaIngreso: fecha,
          rol: 'alumno',
          habilitado: true,
          createdBy: [meObjectId],
        });

        exitosos++;
      } catch (err) {
        fallidos++;
        let msg = err?.message || 'Error al registrar alumno';
        if (err?.code === 11000) {
          const key = Object.keys(err.keyPattern || {})[0] || '';
          if (key === 'correo') msg = 'El correo ya está registrado';
          else if (key === 'rut') msg = 'El RUT ya está registrado';
          else msg = 'Registro duplicado';
        }
        errores.push({ fila, error: msg });
      }
    }

    return res.json({ exitosos, fallidos, errores });
  }
);

module.exports = router;
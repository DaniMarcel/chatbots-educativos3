const express = require('express');
const router = express.Router();
const GuestPanel = require('../models/GuestPanel');
const { verificarToken, autorizarRoles } = require('../middlewares/auth');

function isSafeHttpUrl(raw) {
    if (!raw) return false;
    try {
        const parsed = new URL(String(raw).trim());
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
        return false;
    }
}

router.put('/', verificarToken, autorizarRoles('superadmin'), async (req, res) => {
    const { welcome, chatbots, videos } = req.body;

    try {
        if (Array.isArray(chatbots) && chatbots.some(cb => !isSafeHttpUrl(cb?.iframeUrl))) {
            return res.status(400).json({ msg: 'Todas las URLs de chatbots deben usar http:// o https://' });
        }
        if (Array.isArray(videos) && videos.some(v => !isSafeHttpUrl(v?.videoUrl))) {
            return res.status(400).json({ msg: 'Todas las URLs de videos deben usar http:// o https://' });
        }
        let panelConfig = await GuestPanel.findOne();
        if (!panelConfig) {
            panelConfig = new GuestPanel({});
        }

        if (welcome) {
            panelConfig.welcome = welcome;
        }

        if (chatbots) {
            panelConfig.chatbots = chatbots;
        }

        if (videos) {
            panelConfig.videos = videos;
        }

        await panelConfig.save();
        res.json(panelConfig);
    } catch (error) {
        console.error('Error updating guest panel config:', error);
        res.status(500).send('Error del servidor al actualizar la configuración del panel de visita.');
    }
});

module.exports = router;
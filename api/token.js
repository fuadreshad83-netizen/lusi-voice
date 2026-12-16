const { RtcTokenBuilder, RtcRole } = require('agora-token');

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const channel = String(req.query.channel || '').trim();
  const uid = Number(req.query.uid || 0);
  const appId = String(process.env.AGORA_APP_ID || '22fc74a7f3274581b7658f78a8dbdd8f').trim();
  const cert = String(process.env.AGORA_APP_CERTIFICATE || '').trim();
  if (!appId || !cert || !channel) {
    return res.status(400).json({ error: 'Missing config', hasAppId: !!appId, hasCert: !!cert });
  }
  try {
    const expireSeconds = 86400;
    const token = RtcTokenBuilder.buildTokenWithUid(
      appId,
      cert,
      channel,
      uid,
      RtcRole.PUBLISHER,
      expireSeconds,
      expireSeconds
    );
    return res.status(200).json({ token });
  } catch (e) {
    return res.status(500).json({ error: e.message || 'Token error' });
  }
};

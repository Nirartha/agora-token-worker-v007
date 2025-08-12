import agoraToken from 'agora-token'; // 使用 agora-token (or agora-access-token)
const { RtcTokenBuilder, RtcRole } = agoraToken;

/* Conversational AI token server info */
const APP_ID = '<YOUR_APP_ID>';
const APP_CERTIFICATE = '<YOUR_APP_CERTIFICATE>';

export default {
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const channel = url.searchParams.get('channel');
      if (!channel) {
        return new Response(JSON.stringify({ error: 'channel param required' }), { status: 400, headers: { 'content-type': 'application/json' }});
      }

      const uidRaw = url.searchParams.get('uid') ?? '0';
      // Agora's builder sometimes expects uid as number or string (use string for account style, number for uid)
      const uid = uidRaw === '0' ? 0 : Number(uidRaw) || uidRaw;

      // expireOffset in seconds (optional)
      const expireOffset = Number(url.searchParams.get('expire') || '3600'); // default 3600 sec

      const now = Math.floor(Date.now() / 1000);
      const privilegeExpiredTs = now + expireOffset;

      const token = RtcTokenBuilder.buildTokenWithUid(
        APP_ID,
        APP_CERTIFICATE,
        channel,
        uid,
        RtcRole.PUBLISHER,
        privilegeExpiredTs
      );

      return new Response(JSON.stringify({ token, expire_at: privilegeExpiredTs, now }), { headers: { 'content-type': 'application/json' }});
    } catch (err) {
      return new Response(JSON.stringify({ error: String(err) }), { status: 500, headers: { 'content-type': 'application/json' }});
    }
  }
};


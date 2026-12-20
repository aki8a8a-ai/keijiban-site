// Supabase の接続設定。空のままなら、サーバー版は server.js、単体版は localStorage を使う。
// anon key は公開前提のキーです（書き込み権限は SQL の RLS で制限されます）。service_role キーは絶対に書かないこと。
window.SUPABASE = { url: '', anonKey: '' };

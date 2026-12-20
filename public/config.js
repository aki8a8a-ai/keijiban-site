// Supabase の接続設定。空のままなら、サーバー版は server.js、単体版は localStorage を使う。
// anon key は公開前提のキーです（書き込み権限は SQL の RLS で制限されます）。service_role キーは絶対に書かないこと。
window.SUPABASE = {
  url: 'https://okpwxfgsqwdvtaqikbyg.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9rcHd4ZmdzcXdkdnRhcWlrYnlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3MzU2OTYsImV4cCI6MjExMzMxMTY5Nn0.2NA-pD6p2sDP6HZnU8vUOZStmimkXhv5_twOibsW_uw',
};

// Supabase の接続設定。空のままなら、サーバー版は server.js、単体版は localStorage を使う。
// anon key は公開前提のキーです（書き込み権限は SQL の RLS で制限されます）。service_role キーは絶対に書かないこと。
window.SUPABASE = {
  url: 'https://xatfwxytqzxdgnnxqkps.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhhdGZ3eHl0cXp4ZGdubnhxa3BzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMzkxNTMsImV4cCI6MjExMjgxNTE1M30.mZphNnpZqkl9rCwKl3JaWbBVe5Klj1OZFHK8dinJk3E',
};

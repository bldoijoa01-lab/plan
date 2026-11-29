export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

export function safeUrl(u) {
  const raw = String(u || '').trim();
  if (!raw) return '#';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(raw)) return 'https://' + raw;
  return '#';
}

export function extractAppVersionFromHtml(html) {
  const s = String(html || '');
  const appMatch = /src=["'][^"']*\/app\.js\?v=([0-9A-Za-z._-]+)["']/i.exec(s);
  if (appMatch) return appMatch[1];
  const cssMatch = /href=["'][^"']*\/main\.css\?v=([0-9A-Za-z._-]+)["']/i.exec(s);
  return cssMatch ? cssMatch[1] : '';
}

export function detectAppUpdate(currentVersion, remoteHtml) {
  const cur = String(currentVersion || '').trim();
  const remoteVersion = extractAppVersionFromHtml(remoteHtml);
  return {
    hasUpdate: Boolean(cur && remoteVersion && cur !== remoteVersion),
    remoteVersion,
  };
}

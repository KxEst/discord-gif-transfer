// inject.js (v3.0 - Direct API)
(function() {
  console.log('[Discord GIF Transfer] v3.0 loaded (API mode).');

  function getWebpack() {
    if (window.webpack_require) return window.webpack_require;
    try {
      const c = window.webpackChunkdiscord_app;
      if (!c) return null;
      c.push([[Symbol()], {}, e => (window.webpack_require = e)]);
      c.pop();
      return window.webpack_require;
    } catch(e) { return null; }
  }

  function getToken() {
    // Method 1: Webpack modules
    try {
      const wp = getWebpack();
      if (wp && wp.c) {
        for (const id in wp.c) {
          const m = wp.c[id];
          try { if (m.exports?.default?.getToken) return m.exports.default.getToken(); } catch(e) {}
          try { if (m.exports?.getToken) return m.exports.getToken(); } catch(e) {}
        }
      }
    } catch(e) {}

    // Method 2: iframe trick for localStorage
    try {
      const iframe = document.createElement('iframe');
      document.body.appendChild(iframe);
      const token = iframe.contentWindow.localStorage.getItem('token');
      iframe.remove();
      if (token) return token.replace(/"/g, '');
    } catch(e) {}

    return null;
  }

  window.addEventListener('message', async (event) => {
    if (event.data.type === 'DISCORD_GIF_EXPORT_REQ') {
      console.log('[Discord GIF Transfer] Export requested...');
      
      const token = getToken();
      if (!token) {
        window.postMessage({ type: 'DISCORD_GIF_EXPORT_ERR', error: 'Discord token bulunamadı. Sayfayı yenileyip tekrar deneyin.' }, '*');
        return;
      }
      console.log('[Discord GIF Transfer] Token found, fetching settings...');

      try {
        const resp = await fetch('https://discord.com/api/v9/users/@me/settings-proto/2', {
          method: 'GET',
          headers: { 'Authorization': token }
        });

        if (!resp.ok) {
          throw new Error('API hatası: ' + resp.status + ' ' + resp.statusText);
        }

        const json = await resp.json();
        console.log('[Discord GIF Transfer] Settings received! Size:', JSON.stringify(json).length);
        
        window.postMessage({ type: 'DISCORD_GIF_EXPORT_RES', data: json }, '*');
      } catch(err) {
        console.error('[Discord GIF Transfer] Export error:', err);
        window.postMessage({ type: 'DISCORD_GIF_EXPORT_ERR', error: err.message }, '*');
      }
    }

    if (event.data.type === 'DISCORD_GIF_IMPORT_REQ') {
      console.log('[Discord GIF Transfer] Import requested...');
      
      const token = getToken();
      if (!token) {
        window.postMessage({ type: 'DISCORD_GIF_IMPORT_ERR', error: 'Discord token bulunamadı.' }, '*');
        return;
      }

      try {
        const resp = await fetch('https://discord.com/api/v9/users/@me/settings-proto/2', {
          method: 'PATCH',
          headers: {
            'Authorization': token,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(event.data.data)
        });

        if (!resp.ok) {
          throw new Error('API hatası: ' + resp.status + ' ' + resp.statusText);
        }

        console.log('[Discord GIF Transfer] Import successful!');
        window.postMessage({ type: 'DISCORD_GIF_IMPORT_RES' }, '*');
      } catch(err) {
        console.error('[Discord GIF Transfer] Import error:', err);
        window.postMessage({ type: 'DISCORD_GIF_IMPORT_ERR', error: err.message }, '*');
      }
    }
  });

  console.log('[Discord GIF Transfer] Ready. Token available:', !!getToken());
})();

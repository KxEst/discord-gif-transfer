// content.js
console.log('[Discord GIF Transfer] Content script loaded.');

const script = document.createElement('script');
script.src = chrome.runtime.getURL('inject.js');
(document.head || document.documentElement).appendChild(script);

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'EXPORT_GIFS') {
    window.postMessage({ type: 'DISCORD_GIF_EXPORT_REQ' }, '*');
    
    let responded = false;
    const timeout = setTimeout(() => {
      if (!responded) {
        responded = true;
        window.removeEventListener('message', handler);
        sendResponse({ success: false, error: 'Zaman aşımı. Sayfayı yenileyip tekrar deneyin.' });
      }
    }, 15000);

    const handler = (event) => {
      if (event.data.type === 'DISCORD_GIF_EXPORT_RES') {
        responded = true;
        clearTimeout(timeout);
        window.removeEventListener('message', handler);
        sendResponse({ success: true, data: event.data.data });
      } else if (event.data.type === 'DISCORD_GIF_EXPORT_ERR') {
        responded = true;
        clearTimeout(timeout);
        window.removeEventListener('message', handler);
        sendResponse({ success: false, error: event.data.error });
      }
    };
    window.addEventListener('message', handler);
    return true;
  }

  if (request.action === 'IMPORT_GIFS') {
    window.postMessage({ type: 'DISCORD_GIF_IMPORT_REQ', data: request.data }, '*');
    
    let responded = false;
    const timeout = setTimeout(() => {
      if (!responded) {
        responded = true;
        window.removeEventListener('message', handler);
        sendResponse({ success: false, error: 'Zaman aşımı.' });
      }
    }, 15000);

    const handler = (event) => {
      if (event.data.type === 'DISCORD_GIF_IMPORT_RES') {
        responded = true;
        clearTimeout(timeout);
        window.removeEventListener('message', handler);
        sendResponse({ success: true });
      } else if (event.data.type === 'DISCORD_GIF_IMPORT_ERR') {
        responded = true;
        clearTimeout(timeout);
        window.removeEventListener('message', handler);
        sendResponse({ success: false, error: event.data.error });
      }
    };
    window.addEventListener('message', handler);
    return true;
  }
});

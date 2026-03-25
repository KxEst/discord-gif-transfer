document.getElementById('exportBtn').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab.url.includes('discord.com')) {
    setStatus('Discord sayfasında olduğundan emin ol.', 'error');
    return;
  }

  setStatus('GIF\'ler çekiliyor...', 'loading');

  chrome.tabs.sendMessage(tab.id, { action: 'EXPORT_GIFS' }, (response) => {
    if (chrome.runtime.lastError) {
      console.error(chrome.runtime.lastError);
      setStatus('Sayfayı yenileyip tekrar dene.', 'error');
      return;
    }
    if (response && response.success) {
      downloadJSON(response.data, `discord_gifs_${new Date().toISOString().split('T')[0]}.json`);
      setStatus('GIF\'ler başarıyla dışa aktarıldı! ✓', 'success');
    } else {
      setStatus(response ? response.error : 'Bilinmeyen hata.', 'error');
    }
  });
});

document.getElementById('importBtn').addEventListener('click', () => {
  document.getElementById('importFile').click();
});

document.getElementById('importFile').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    document.getElementById('fileInfo').textContent = `📄 ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
    document.getElementById('importActions').classList.remove('hidden');
  }
});

document.getElementById('confirmImportBtn').addEventListener('click', async () => {
  const file = document.getElementById('importFile').files[0];
  if (!file) return;

  setStatus('İçe aktarılıyor...', 'loading');

  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const data = JSON.parse(e.target.result);
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      chrome.tabs.sendMessage(tab.id, { action: 'IMPORT_GIFS', data }, (response) => {
        if (response && response.success) {
          setStatus('GIF\'ler başarıyla içe aktarıldı! ✓', 'success');
          document.getElementById('importActions').classList.add('hidden');
        } else {
          setStatus(response ? response.error : 'Bilinmeyen hata.', 'error');
        }
      });
    } catch (err) {
      setStatus('Geçersiz JSON dosyası.', 'error');
    }
  };
  reader.readAsText(file);
});

function setStatus(msg, type) {
  const el = document.getElementById('status');
  el.textContent = msg;
  el.className = 'status' + (type ? ' status-' + type : '');
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

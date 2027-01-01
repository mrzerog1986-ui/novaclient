document.getElementById('play').addEventListener('click', async () => {
  const btn = document.getElementById('play');
  btn.textContent = 'WIRD GELADEN...';
  await window.nova.launch(document.getElementById('version').value);
});

window.nova.onProgress((p) => {
  const fill = document.getElementById('progress-fill');
  fill.style.width = `${Math.round((p.current / p.total) * 100)}%`;
});
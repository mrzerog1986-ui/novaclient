let allVersions = [];
let currentType = 'release';
let selectedVersion = null;

const typeLabels = {
  release: 'Release',
  snapshot: 'Snapshot',
  old_beta: 'Beta',
  old_alpha: 'Alpha'
};

async function loadVersions() {
  const select = document.getElementById('version');
  select.innerHTML = '<option>Versionen werden geladen...</option>';
  const result = await window.nova.getVersions();
  if (!result.ok) {
    select.innerHTML = '<option>Fehler beim Laden der Versionen</option>';
    return;
  }
  allVersions = result.versions;
  currentType = 'release';
  renderVersions();
  if (result.latest) {
    selectedVersion = result.latest;
    select.value = result.latest;
  }
}

function renderVersions() {
  const select = document.getElementById('version');
  const search = document.getElementById('version-search').value.toLowerCase();
  select.innerHTML = '';
  const filtered = allVersions.filter(v => {
    const typeOk = currentType === 'all' || v.type === currentType;
    const searchOk = !search || v.id.toLowerCase().includes(search);
    return typeOk && searchOk;
  });
  for (const v of filtered) {
    const opt = document.createElement('option');
    opt.value = v.id;
    const label = typeLabels[v.type] ? ` (${typeLabels[v.type]})` : '';
    opt.textContent = v.id + label;
    select.appendChild(opt);
  }
  if (filtered.length === 0) {
    const opt = document.createElement('option');
    opt.disabled = true;
    opt.textContent = 'Keine Version gefunden';
    select.appendChild(opt);
  }
}

document.getElementById('version-search').addEventListener('input', renderVersions);

document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentType = btn.dataset.type;
    renderVersions();
  });
});

document.getElementById('version').addEventListener('change', (e) => {
  selectedVersion = e.target.value;
});

document.getElementById('play').addEventListener('click', async () => {
  const username = document.getElementById('username').value.trim();
  if (!username) return alert('Bitte Namen eingeben!');
  if (!selectedVersion) return alert('Bitte Version auswählen!');
  document.getElementById('progress-fill').style.width = '10%';
  await window.nova.launch(selectedVersion);
});

window.nova.onProgress((p) => {
  document.getElementById('progress-fill').style.width = Math.round(p * 100) + '%';
});

loadVersions();

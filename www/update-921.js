document.getElementById('checkUpdate').disabled=true;
document.getElementById('updateStatus').textContent='Aktualizacje przez instalację nowego APK.';

const labels = document.querySelectorAll('[data-app-version]');
try {
  const response = await fetch('./version.json');
  if (!response.ok) throw Error('Version metadata');
  const {version,build} = await response.json();
  if (!/^\d+\.\d+\.\d+$/.test(version) || !Number.isSafeInteger(build)) throw Error('Version metadata');
  for (const label of labels) label.textContent = 'v'+version+' · Build '+build;
} catch {
  for (const label of labels) label.textContent = 'Wersja niedostępna';
}

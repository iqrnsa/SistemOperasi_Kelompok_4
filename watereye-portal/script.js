const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
menuToggle?.addEventListener('click', () => sidebar.classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    sidebar.classList.remove('open');
  });
});
const checks = [...document.querySelectorAll('.test-item input')];
function updateProgress() {
  const count = checks.filter(input => input.checked).length;
  document.getElementById('testCounter').textContent = `${count} / ${checks.length} selesai`;
  document.getElementById('testProgress').style.width = `${count / checks.length * 100}%`;
}
checks.forEach(input => input.addEventListener('change', updateProgress));
const toast = document.getElementById('toast');
let toastTimer;
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      toast.textContent = 'Perintah berhasil disalin';
    } catch {
      toast.textContent = 'Clipboard tidak tersedia di browser ini';
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  });
});

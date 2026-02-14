(function () {
  function init() {
    const list = document.getElementById('guest-list');
    const nameInput = document.getElementById('nameInput');
    const learnInput = document.getElementById('learnInput');
    const signButton = document.getElementById('signButton');

    // Load existing entries
    const savedData = localStorage.getItem('guestbook_entries');
    if (savedData) {
      const entries = JSON.parse(savedData);
      entries.forEach((entry) => renderEntry(entry.name, entry.learn));
    }

    signButton.addEventListener('click', addEntry);

    function addEntry() {
      const name = nameInput.value.trim();
      const learn = learnInput.value.trim();

      if (name === '' || learn === '') {
        alert('Please fill in both fields!');
        return;
      }

      renderEntry(name, learn);
      saveToStorage(name, learn);

      nameInput.value = '';
      learnInput.value = '';
      nameInput.focus();
    }

    function renderEntry(name, learn) {
      const li = document.createElement('li');
      li.className = 'guest-entry';
      li.innerHTML = `<div class="guest-info"><strong>${escapeHtml(name)}</strong><span>Learned: ${escapeHtml(learn)}</span></div>`;
      list.appendChild(li);
    }

    function saveToStorage(name, learn) {
      let entries = [];
      const saved = localStorage.getItem('guestbook_entries');
      if (saved) entries = JSON.parse(saved);
      entries.push({ name: name, learn: learn });
      localStorage.setItem('guestbook_entries', JSON.stringify(entries));
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, function (s) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[s];
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

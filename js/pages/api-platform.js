// Moved from api-platform.html (inline script) for the Content Security Policy.
// ------ Helpers ------
    const $ = (sel) => document.querySelector(sel);
    const fmt = (d)=> new Date(d).toLocaleString();
    const toast = (msg) => {
      const t = $('#toast'); $('#toastMsg').textContent = msg;
      t.classList.remove('hidden'); setTimeout(()=> t.classList.add('hidden'), 1600);
    };

    // Key generation: pseudo token for demo (prefix + random base64).
    function generateToken() {
      // NOTE: Replace with server-side secure generation.
      const rand = crypto.getRandomValues(new Uint8Array(24));
      const b64 = btoa(String.fromCharCode(...rand)).replace(/[^a-zA-Z0-9]/g,'').slice(0,40);
      return `as_${b64}`;
    }

    // Local storage (demo only)
    const STORAGE_KEY = 'arthashield_api_keys';
    const loadKeys = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const saveKeys = (arr) => localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));

    // ------ UI State ------
    let pendingRevokeId = null;

    function maskToken(token) {
      if (!token) return '';
      return token.slice(0,4) + '••••••••••••••••' + token.slice(-4);
    }

    function expiryDate(days) {
      if (days === 'never') return 'Never';
      const d = new Date();
      d.setDate(d.getDate() + Number(days));
      return d.toISOString();
    }

    function renderTable() {
      const tbody = $('#keysTbody');
      const keys = loadKeys();
      if (!keys.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="py-6 text-center text-slate-500">No keys yet. Generate one to get started.</td></tr>`;
        return;
      }
      tbody.innerHTML = keys.map(k => `
        <tr class="border-b border-slate-200 dark:border-slate-800">
          <td class="py-3 pr-3">${k.label || '-'}</td>
          <td class="py-3 pr-3">
            <span class="mask">${maskToken(k.token)}</span>
            <button data-copy="${k.token}" class="ml-2 text-xs rounded border border-slate-300 dark:border-slate-700 px-2 py-1 hover:bg-slate-50 dark:hover:bg-slate-800">Copy</button>
          </td>
          <td class="py-3 pr-3 capitalize">${k.scope}</td>
          <td class="py-3 pr-3">${fmt(k.createdAt)}</td>
          <td class="py-3 pr-3">${k.expiresAt === 'Never' ? 'Never' : fmt(k.expiresAt)}</td>
          <td class="py-3 pr-3 text-right">
            <button data-revoke="${k.id}" class="text-red-600 hover:underline">Revoke</button>
          </td>
        </tr>
      `).join('');
    }

    function addKey({label, scope, expiry}) {
      const token = generateToken();
      const now = new Date().toISOString();
      const keyObj = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
        label, scope,
        token,
        createdAt: now,
        expiresAt: expiryDate(expiry)
      };

      // TODO: Replace with backend call:
      // const res = await fetch('/api/keys', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({label, scope, expiry}) });
      // const keyObj = await res.json();

      const keys = loadKeys();
      keys.unshift(keyObj);
      saveKeys(keys);

      // Show once
      $('#generatedKey').textContent = token;
      $('#generatedBox').classList.remove('hidden');
      renderTable();
      toast('API key generated');
    }

    function revokeKey(id) {
      // TODO: Replace with backend call:
      // await fetch(`/api/keys/${id}`, { method:'DELETE' });
      const keys = loadKeys().filter(k => k.id !== id);
      saveKeys(keys);
      renderTable();
      toast('API key revoked');
    }

    // ------ Events ------
    window.addEventListener('DOMContentLoaded', () => {
      // Fade-in animations
      document.querySelectorAll('.fade-up').forEach((el,i)=>{
        setTimeout(()=> el.classList.add('in-view'), 80*i);
      });

      renderTable();

      $('#generate').addEventListener('click', () => {
        const label = $('#label').value.trim();
        const scope = $('#scope').value;
        const expiry = $('#expiry').value;
        if (!label) { toast('Please add a label'); return; }
        addKey({label, scope, expiry});
        // Clear only label to encourage unique names
        $('#label').value = '';
      });

      document.body.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('button[data-copy]');
        const revokeBtn = e.target.closest('button[data-revoke]');
        if (copyBtn) {
          const token = copyBtn.getAttribute('data-copy');
          navigator.clipboard.writeText(token).then(()=> toast('Key copied'));
        }
        if (revokeBtn) {
          pendingRevokeId = revokeBtn.getAttribute('data-revoke');
          const m = $('#revokeModal');
          m.classList.remove('hidden'); m.classList.add('flex');
        }
      });

      $('#cancelRevoke').addEventListener('click', () => {
        const m = $('#revokeModal'); m.classList.add('hidden'); m.classList.remove('flex'); pendingRevokeId = null;
      });
      $('#confirmRevoke').addEventListener('click', () => {
        if (pendingRevokeId) revokeKey(pendingRevokeId);
        const m = $('#revokeModal'); m.classList.add('hidden'); m.classList.remove('flex'); pendingRevokeId = null;
      });
    });

const $ = (id) => document.getElementById(id);

const ui = {
  authSection: $('authSection'),
  supervisorSection: $('supervisorSection'),
  managerSection: $('managerSection'),
  whoami: $('whoami'),
  toast: $('toast'),
  summary: $('summary'),
  reportList: $('reportList')
};

function toast(msg, error = false) {
  ui.toast.textContent = msg;
  ui.toast.style.color = error ? '#b91c1c' : '#4b5563';
}

function renderSummary(s) {
  ui.summary.innerHTML = [
    ['Total', s.total],
    ['Submitted', s.submitted],
    ['Approved', s.approved],
    ['Rejected', s.rejected]
  ]
    .map(([k, v]) => `<div class="stat"><strong>${k}</strong><div>${v}</div></div>`)
    .join('');
}

function renderReports(rows) {
  if (!rows.length) {
    ui.reportList.innerHTML = '<p>No DPR entries yet.</p>';
    return;
  }

  ui.reportList.innerHTML = rows
    .map(
      (r) => `
        <article class="report">
          <p><strong>Project:</strong> ${r.projectName}</p>
          <p><strong>Site:</strong> ${r.siteName}</p>
          <p><strong>Date:</strong> ${r.reportDate}</p>
          <p><strong>Supervisor:</strong> ${r.supervisor?.name || 'N/A'}</p>
          <p><strong>Status:</strong> ${r.status}</p>
          <p><strong>Manager Comment:</strong> ${r.managerComment || '-'}</p>
          <div class="actions">
            <button class="btn" data-id="${r._id}" data-status="approved">Approve</button>
            <button class="btn ghost" data-id="${r._id}" data-status="rejected">Reject</button>
          </div>
        </article>
      `
    )
    .join('');
}

async function refreshManagerView() {
  try {
    const [summary, reports] = await Promise.all([Manager.loadSummary(), Manager.loadReports()]);
    renderSummary(summary);
    renderReports(reports);
  } catch (err) {
    toast(err.message, true);
  }
}

function renderApp() {
  const user = Auth.user;

  ui.authSection.classList.toggle('hidden', !!user);
  $('logoutBtn').classList.toggle('hidden', !user);
  ui.supervisorSection.classList.add('hidden');
  ui.managerSection.classList.add('hidden');

  if (!user) {
    ui.whoami.textContent = '';
    return;
  }

  ui.whoami.textContent = `${user.name} (${user.role})`;

  if (user.role === 'supervisor') {
    ui.supervisorSection.classList.remove('hidden');
  } else if (user.role === 'manager') {
    ui.managerSection.classList.remove('hidden');
    refreshManagerView();
  }
}

$('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  try {
    await Auth.api('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: form.regName.value,
        email: form.regEmail.value,
        password: form.regPassword.value,
        role: form.regRole.value
      })
    });
    form.reset();
    toast('Registration successful. Please login.');
  } catch (err) {
    toast(err.message, true);
  }
});

$('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  try {
    const data = await Auth.api('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: form.loginEmail.value,
        password: form.loginPassword.value
      })
    });
    Auth.save(data.token, data.user);
    form.reset();
    toast('Login successful.');
    renderApp();
  } catch (err) {
    toast(err.message, true);
  }
});

$('dprForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await Supervisor.submit(e.target);
    e.target.reset();
    toast('DPR submitted successfully.');
  } catch (err) {
    toast(err.message, true);
  }
});

$('logoutBtn').addEventListener('click', () => {
  Auth.clear();
  renderApp();
  toast('Logged out.');
});

$('refreshBtn').addEventListener('click', refreshManagerView);

ui.reportList.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-id]');
  if (!btn) return;

  const id = btn.dataset.id;
  const status = btn.dataset.status;
  const comment = prompt(`Manager comment for ${status}:`) || '';

  try {
    await Manager.updateStatus(id, status, comment);
    toast(`DPR ${status}.`);
    refreshManagerView();
  } catch (err) {
    toast(err.message, true);
  }
});

renderApp();

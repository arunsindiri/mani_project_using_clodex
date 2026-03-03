window.Manager = (() => {
  async function loadSummary() {
    return Auth.api('/dpr/summary/dashboard');
  }

  async function loadReports() {
    const res = await Auth.api('/dpr');
    return res.data || [];
  }

  async function updateStatus(id, status, managerComment) {
    return Auth.api(`/dpr/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, managerComment })
    });
  }

  return {
    loadSummary,
    loadReports,
    updateStatus
  };
})();

window.Supervisor = (() => {
  function parseArray(raw, name) {
    const v = raw.trim();
    if (!v) return [];
    let parsed;
    try {
      parsed = JSON.parse(v);
    } catch (_e) {
      throw new Error(`${name} must be valid JSON`);
    }
    if (!Array.isArray(parsed)) {
      throw new Error(`${name} must be an array`);
    }
    return parsed;
  }

  async function submit(form) {
    const body = {
      projectName: form.projectName.value,
      siteName: form.siteName.value,
      reportDate: form.reportDate.value,
      shift: form.shift.value,
      work: parseArray(form.workJson.value, 'Work'),
      manpower: parseArray(form.manpowerJson.value, 'Manpower'),
      materials: parseArray(form.materialsJson.value, 'Materials')
    };

    return Auth.api('/dpr', {
      method: 'POST',
      body: JSON.stringify(body)
    });
  }

  return { submit };
})();

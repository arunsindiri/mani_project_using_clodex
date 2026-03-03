window.Auth = (() => {
  let token = localStorage.getItem('token') || '';
  let user = JSON.parse(localStorage.getItem('user') || 'null');

  function save(nextToken, nextUser) {
    token = nextToken;
    user = nextUser;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  function clear() {
    token = '';
    user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  async function api(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`${window.APP_CONFIG.API_BASE}${path}`, {
      ...options,
      headers
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || 'Request failed');
    }
    return data;
  }

  return {
    get token() {
      return token;
    },
    get user() {
      return user;
    },
    save,
    clear,
    api
  };
})();

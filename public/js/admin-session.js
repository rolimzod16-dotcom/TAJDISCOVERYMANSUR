// The admin app asks for data before sign-in and remembers the refusal, so reload once after sign-in.
// If the 12-hour session ends, go back to the sign-in screen instead of showing empty lists.
(() => {
  const FLAG = 'taj_admin_authed';
  const original = window.fetch;
  window.fetch = async (...args) => {
    const res = await original(...args);
    const url = String(args[0]?.url || args[0]);
    if (url.includes('/api/admin/verify')) {
      if (res.ok) { sessionStorage.setItem(FLAG, 'true'); setTimeout(() => location.reload(), 0); }
    } else if (res.status === 401 && url.includes('/api/') && sessionStorage.getItem(FLAG)) {
      sessionStorage.removeItem(FLAG);
      location.reload();
    }
    return res;
  };
})();

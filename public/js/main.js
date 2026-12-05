// Client-side convenience only; server-side validation is the real check
document.querySelectorAll('form[action$="/delete"]').forEach(f =>
  f.addEventListener('submit', e => { if (!confirm('Delete this student?')) e.preventDefault(); })
);

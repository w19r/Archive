// زر الحساب الظاهر في الترويسة: تسجيل دخول / حساب جديد، أو اسم المستخدم وتسجيل الخروج
(() => {
  function render(slot) {
    const auth = window.ArchiveAuth;
    if (!auth) return;
    const user = auth.isLoggedIn() ? auth.getUser() : null;
    if (user) {
      slot.innerHTML = `
        <span class="account-hello">مرحباً، <strong>${auth.escapeHtml(user.name)}</strong></span>
        <button type="button" class="account-btn ghost" data-account="logout">تسجيل خروج</button>`;
    } else {
      slot.innerHTML = `
        <button type="button" class="account-btn" data-account="register">إنشاء حساب</button>
        <button type="button" class="account-btn ghost" data-account="login">تسجيل الدخول</button>
        <span class="account-hint">الحساب يتيح لك التعليق على الصور ومشاركة الدعاء والذكريات</span>`;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const slots = document.querySelectorAll("[data-account-slot]");
    if (!slots.length || !window.ArchiveAuth) return;
    slots.forEach(render);

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-account]");
      if (!btn) return;
      const action = btn.dataset.account;
      if (action === "login") window.ArchiveAuth.openLogin("");
      else if (action === "register") window.ArchiveAuth.openRegister("");
      else if (action === "logout") window.ArchiveAuth.logout();
    });

    document.addEventListener("archive:auth", () => slots.forEach(render));
  });
})();

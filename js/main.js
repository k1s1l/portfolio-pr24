// ===== Портфоліо — інтерактивність =====
(function () {
  const root = document.documentElement;

  // Тема (світла / темна) із запам'ятовуванням вибору
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) root.setAttribute("data-theme", saved);
  const themeBtn = document.getElementById("themeToggle");
  const setIcon = () => { if (themeBtn) themeBtn.textContent = root.getAttribute("data-theme") === "dark" ? "☀" : "☾"; };
  setIcon();
  themeBtn && themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    setIcon();
  });

  // Мобільне меню
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  burger && burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });

  // Підсвічування активної сторінки в меню
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // Кнопка «вгору»
  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => {
    toTop && toTop.classList.toggle("show", window.scrollY > 400);
  });
  toTop && toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Поява блоків і анімація шкал навичок при прокручуванні
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll(".bar-fill").forEach(b => (b.style.width = b.dataset.level + "%"));
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // Ефект друкування на головній
  const typed = document.getElementById("typed");
  if (typed) {
    const words = ["веб-розробник", "автор Telegram Mini Apps", "розробник Telegram-ботів"];
    let w = 0, i = 0, del = false;
    (function tick() {
      const word = words[w];
      typed.textContent = word.slice(0, i);
      if (!del && i < word.length) i++;
      else if (del && i > 0) i--;
      else if (!del) { del = true; return setTimeout(tick, 1400); }
      else { del = false; w = (w + 1) % words.length; }
      setTimeout(tick, del ? 45 : 90);
    })();
  }

  // Фільтр проєктів
  document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      document.querySelectorAll(".project").forEach(p => {
        p.classList.toggle("hidden", cat !== "all" && !p.dataset.cat.includes(cat));
      });
    });
  });

  // Перевірка форми зворотного зв'язку
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", ev => {
      ev.preventDefault();
      let ok = true;
      const check = (id, cond, msg) => {
        const err = document.getElementById(id + "Err");
        err.textContent = cond ? "" : msg;
        if (!cond) ok = false;
      };
      const v = id => form.elements[id].value.trim();
      check("name", v("name").length >= 2, "Вкажіть ім'я (щонайменше 2 символи)");
      check("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")), "Вкажіть коректну електронну пошту");
      check("message", v("message").length >= 10, "Повідомлення має містити щонайменше 10 символів");
      if (ok) {
        const title = "Повідомлення з портфоліо: " + form.elements.topic.value;
        const body = "Від: " + v("name") + " (" + v("email") + ")\n\n" + v("message");
        const url = "https://github.com/k1s1l/portfolio-pr24/issues/new?title=" +
          encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
        window.open(url, "_blank", "noopener");
        document.getElementById("success").style.display = "block";
        form.reset();
      }
    });
  }

  // Рік у підвалі
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

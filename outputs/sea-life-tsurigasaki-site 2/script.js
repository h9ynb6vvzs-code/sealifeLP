// 予約ボタンのリンク先はここだけ変更すれば、サイト内の予約ボタンに反映されます。
const RESERVATION_URL = "#reservation";

document.addEventListener("DOMContentLoaded", () => {
  // 予約リンクをまとめて設定します。
  document.querySelectorAll("[data-reservation-link]").forEach((link) => {
    link.setAttribute("href", RESERVATION_URL);
  });

  // スマホ用ハンバーガーメニュー
  const menuToggle = document.querySelector(".menu-toggle");
  const globalNav = document.querySelector(".global-nav");

  if (menuToggle && globalNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = globalNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    });

    globalNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        globalNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "メニューを開く");
      });
    });
  }

  // FAQアコーディオン。質問をクリックすると回答が開閉します。
  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      if (!item) return;

      const isOpen = item.classList.toggle("is-open");
      const mark = button.querySelector("span");
      if (mark) mark.textContent = isOpen ? "-" : "+";
    });
  });

  // スクロール時にふわっと表示します。
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
});

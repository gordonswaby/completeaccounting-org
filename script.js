(function () {
  const toggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", function () {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  const form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("enq-name").value.trim();
      const phone = document.getElementById("enq-phone").value.trim();
      const topicVal = document.getElementById("enq-topic").value.split("|");
      const recipient = topicVal[0] || "contact@completeaccounting.org";
      const subjectBase = topicVal[1] || "Website Enquiry";
      const message = document.getElementById("enq-message").value.trim();

      const subject = subjectBase + (name ? " — " + name : "");
      const lines = [
        "Name: " + name,
        phone ? "Telephone: " + phone : null,
        "",
        message,
      ].filter(function (l) { return l !== null; });

      const mailto = "mailto:" + encodeURIComponent(recipient)
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = mailto;
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

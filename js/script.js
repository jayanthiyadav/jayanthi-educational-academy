/* ==========================================================================
   Jayanthi Educational Academy — Site Scripts
   Features: mobile nav toggle, course filter, gallery lightbox,
             FAQ accordion, contact form validation
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------------- Mobile navigation toggle ---------------- */
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close menu when a link is tapped (mobile UX)
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------- Course filter (courses.html) ---------------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var courseCards = document.querySelectorAll("[data-category]");

  if (filterBtns.length && courseCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");

        var category = btn.getAttribute("data-filter");

        courseCards.forEach(function (card) {
          var match = category === "all" || card.getAttribute("data-category") === category;
          card.style.display = match ? "" : "none";
        });
      });
    });
  }

  /* ---------------- Gallery lightbox (gallery.html) ---------------- */
  var galleryItems = document.querySelectorAll(".gallery-item");
  var lightbox = document.querySelector(".lightbox");

  if (galleryItems.length && lightbox) {
    var lightboxBody = lightbox.querySelector(".lightbox-inner");
    var closeBtn = lightbox.querySelector(".lightbox-close");

    galleryItems.forEach(function (item) {
      item.addEventListener("click", function () {
        var svgMarkup = item.querySelector("svg").outerHTML;
        var title = item.getAttribute("data-title") || "";
        var desc = item.getAttribute("data-desc") || "";

        lightboxBody.innerHTML =
          svgMarkup +
          '<div class="lightbox-text"><h3>' + title + '</h3><p>' + desc + '</p></div>';

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
      });

      // keyboard accessibility
      item.setAttribute("tabindex", "0");
      item.addEventListener("keypress", function (e) {
        if (e.key === "Enter") item.click();
      });
    });

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  }

  /* ---------------- FAQ accordion (about.html) ---------------- */
  var faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
      var expanded = question.getAttribute("aria-expanded") === "true";
      var answer = document.getElementById(question.getAttribute("aria-controls"));

      question.setAttribute("aria-expanded", expanded ? "false" : "true");
      answer.style.maxHeight = expanded ? null : answer.scrollHeight + "px";
    });
  });

  /* ---------------- Contact form validation (contact.html) ---------------- */
  var form = document.getElementById("enquiry-form");

  if (form) {
    var successBox = document.querySelector(".form-success");

    var validators = {
      name: function (v) { return v.trim().length >= 2 || "Please enter your full name."; },
      email: function (v) {
        var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(v.trim()) || "Please enter a valid email address.";
      },
      phone: function (v) {
        if (!v.trim()) return true; // optional field
        var re = /^[0-9+\-\s()]{7,15}$/;
        return re.test(v.trim()) || "Please enter a valid phone number.";
      },
      course: function (v) { return v !== "" || "Please select a course of interest."; },
      message: function (v) { return v.trim().length >= 10 || "Message should be at least 10 characters."; }
    };

    function showError(field, message) {
      var wrapper = field.closest(".field");
      var errorEl = wrapper.querySelector(".error-msg");
      if (message === true) {
        wrapper.classList.remove("has-error");
        if (errorEl) errorEl.textContent = "";
        return true;
      } else {
        wrapper.classList.add("has-error");
        if (errorEl) errorEl.textContent = message;
        return false;
      }
    }

    function validateField(field) {
      var rule = validators[field.name];
      if (!rule) return true;
      var result = rule(field.value);
      return showError(field, result);
    }

    Object.keys(validators).forEach(function (name) {
      var field = form.elements[name];
      if (field) {
        field.addEventListener("blur", function () { validateField(field); });
        field.addEventListener("input", function () {
          if (field.closest(".field").classList.contains("has-error")) validateField(field);
        });
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var allValid = true;

      Object.keys(validators).forEach(function (name) {
        var field = form.elements[name];
        if (field && !validateField(field)) allValid = false;
      });

      if (allValid) {
        form.reset();
        if (successBox) {
          successBox.classList.add("is-visible");
          successBox.setAttribute("role", "status");
          successBox.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } else {
        var firstError = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstError) firstError.focus();
      }
    });
  }

});

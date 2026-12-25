(function () {
  function initGallery() {
    var grid = document.getElementById("projects-grid");
    if (!grid || !window.PROJECTS) return;

    grid.innerHTML = "";
    window.PROJECTS.forEach(function (project) {
      var link = document.createElement("a");
      link.className = "project-tile";
      link.href = "project.html?id=" + encodeURIComponent(project.id);
      link.setAttribute("aria-label", project.galleryTitle + " — " + project.subtitle);

      var img = document.createElement("img");
      img.src = project.thumbnail;
      img.alt = project.galleryTitle;
      img.loading = "lazy";

      var overlay = document.createElement("div");
      overlay.className = "project-tile__overlay";

      var title = document.createElement("h2");
      title.className = "project-tile__title";
      title.textContent = project.galleryTitle;

      var subtitle = document.createElement("p");
      subtitle.className = "project-tile__subtitle";
      subtitle.textContent = project.subtitle;

      overlay.appendChild(title);
      overlay.appendChild(subtitle);
      link.appendChild(img);
      link.appendChild(overlay);
      grid.appendChild(link);
    });
  }

  function initProjectDetail() {
    var container = document.getElementById("project-detail");
    if (!container || !window.PROJECTS) return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    var index = window.PROJECTS.findIndex(function (p) {
      return p.id === id;
    });

    if (index === -1) {
      container.innerHTML =
        '<div class="not-found">' +
        "<h1>Project Not Found</h1>" +
        '<p>That project could not be found.</p>' +
        '<a class="btn" href="projects.html">Back to Projects</a>' +
        "</div>";
      return;
    }

    var project = window.PROJECTS[index];
    var prevProject = window.PROJECTS[(index - 1 + window.PROJECTS.length) % window.PROJECTS.length];
    var nextProject = window.PROJECTS[(index + 1) % window.PROJECTS.length];

    document.title = project.title + " | " + (window.SITE_CONFIG ? window.SITE_CONFIG.name : "Portfolio");

    var slidesHtml = project.slides
      .map(function (slide, idx) {
        return (
          '<div class="slideshow__slide' +
          (idx === 0 ? " is-active" : "") +
          '">' +
          '<img src="' +
          slide.src +
          '" alt="' +
          slide.alt +
          '">' +
          "</div>"
        );
      })
      .join("");

    var hasMultiple = project.slides.length > 1;
    var controlsHtml = hasMultiple
      ? '<button type="button" class="slideshow__arrow slideshow__arrow--prev" aria-label="Previous slide">&#8249;</button>' +
        '<button type="button" class="slideshow__arrow slideshow__arrow--next" aria-label="Next slide">&#8250;</button>' +
        '<div class="slideshow__dots" role="tablist" aria-label="Slides">' +
        project.slides
          .map(function (_, idx) {
            return (
              '<button type="button" class="slideshow__dot' +
              (idx === 0 ? " is-active" : "") +
              '" role="tab" aria-selected="' +
              (idx === 0 ? "true" : "false") +
              '" aria-label="Slide ' +
              (idx + 1) +
              '" data-slide="' +
              idx +
              '"></button>'
            );
          })
          .join("") +
        "</div>"
      : "";

    var githubBtn = project.github
      ? '<a class="btn" href="' +
        project.github +
        '" target="_blank" rel="noopener noreferrer">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>' +
        "</svg>" +
        "Github</a>"
      : "";

    container.innerHTML =
      '<article class="slideshow">' +
      '<div class="slideshow__track">' +
      slidesHtml +
      "</div>" +
      '<div class="slideshow__overlay" id="slide-overlay">' +
      '<h1 class="slideshow__title">' +
      project.title +
      "</h1>" +
      '<p class="slideshow__desc">' +
      project.description +
      "</p>" +
      '<div class="slideshow__links">' +
      githubBtn +
      "</div>" +
      "</div>" +
      controlsHtml +
      "</article>" +
      '<nav class="project-nav" aria-label="Project navigation">' +
      '<a href="project.html?id=' +
      encodeURIComponent(prevProject.id) +
      '">&#8592; ' +
      prevProject.title +
      "</a>" +
      '<a href="projects.html">All Projects</a>' +
      '<a href="project.html?id=' +
      encodeURIComponent(nextProject.id) +
      '">' +
      nextProject.title +
      " &#8594;</a>" +
      "</nav>";

    if (!hasMultiple) return;

    var current = 0;
    var slides = container.querySelectorAll(".slideshow__slide");
    var dots = container.querySelectorAll(".slideshow__dot");
    var overlay = document.getElementById("slide-overlay");

    function showSlide(nextIdx) {
      current = (nextIdx + slides.length) % slides.length;
      slides.forEach(function (el, idx) {
        el.classList.toggle("is-active", idx === current);
      });
      dots.forEach(function (dot, idx) {
        var active = idx === current;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (overlay) {
        overlay.classList.toggle("is-hidden", current !== 0);
      }
    }

    container.querySelector(".slideshow__arrow--prev").addEventListener("click", function () {
      showSlide(current - 1);
    });
    container.querySelector(".slideshow__arrow--next").addEventListener("click", function () {
      showSlide(current + 1);
    });
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        showSlide(Number(dot.dataset.slide));
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") showSlide(current - 1);
      if (e.key === "ArrowRight") showSlide(current + 1);
    });
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    var status = document.getElementById("contact-status");
    var copyBtn = document.getElementById("copy-email-btn");

    if (copyBtn && window.SITE_CONFIG) {
      copyBtn.addEventListener("click", function () {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(window.SITE_CONFIG.email).then(function () {
          var original = copyBtn.textContent;
          copyBtn.textContent = "Copied!";
          setTimeout(function () {
            copyBtn.textContent = original;
          }, 1800);
        });
      });
    }

    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var firstName = (data.get("firstName") || "").toString().trim();
      var lastName = (data.get("lastName") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var phone = (data.get("phone") || "").toString().trim();
      var message = (data.get("message") || "").toString().trim();

      if (!email) {
        status.textContent = "Please enter your email address.";
        return;
      }

      var endpoint = window.SITE_CONFIG && window.SITE_CONFIG.formEndpoint;
      if (endpoint) {
        status.textContent = "Sending...";
        fetch(endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" }
        })
          .then(function (res) {
            if (res.ok) {
              status.textContent = "Thanks for reaching out! Your message has been sent.";
              form.reset();
            } else {
              status.textContent = "Could not send message. Please email me directly.";
            }
          })
          .catch(function () {
            status.textContent = "Network error. Please email me directly.";
          });
        return;
      }

      var targetEmail = (window.SITE_CONFIG && window.SITE_CONFIG.email) || "jishnugirish@live.in";
      var fullName = [firstName, lastName].filter(Boolean).join(" ") || "Portfolio Visitor";
      var subject = "Portfolio inquiry from " + fullName;
      var bodyLines = [
        "Name: " + fullName,
        "Email: " + email,
        phone ? "Phone: " + phone : null,
        "",
        message
      ].filter(function (line) {
        return line !== null;
      });

      var mailtoUrl =
        "mailto:" +
        encodeURIComponent(targetEmail) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));

      status.textContent = "Opening your email app to send the message to " + targetEmail + "...";
      window.location.href = mailtoUrl;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initGallery();
    initProjectDetail();
    initContactForm();
  });
})();

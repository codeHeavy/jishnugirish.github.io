(function () {
  var GITHUB_ICON =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>' +
    "</svg>";

  function padIndex(n) {
    return (n < 9 ? "0" : "") + (n + 1);
  }

  function createProjectCard(project, index) {
    var detailUrl = "project.html?id=" + encodeURIComponent(project.id);
    var tagsHtml = (project.tags || [])
      .slice(0, 3)
      .map(function (tag) {
        return '<span class="tag">' + tag + "</span>";
      })
      .join("");

    var ghHtml = project.github
      ? '<a class="project-card__gh" href="' +
        project.github +
        '" target="_blank" rel="noopener noreferrer" aria-label="' +
        project.title +
        ' on GitHub">' +
        GITHUB_ICON +
        "Code</a>"
      : "";

    var article = document.createElement("article");
    article.className = "project-card";
    article.innerHTML =
      '<a class="project-card__media" href="' +
      detailUrl +
      '" aria-label="View ' +
      project.title +
      '">' +
      '<img src="' +
      project.thumbnail +
      '" alt="' +
      project.title +
      '" loading="lazy">' +
      '<span class="project-card__index">' +
      padIndex(index) +
      "</span>" +
      "</a>" +
      '<div class="project-card__body">' +
      '<div class="project-card__meta">' +
      '<span class="project-card__cat">' +
      (project.category || "Project") +
      "</span>" +
      "</div>" +
      '<h3 class="project-card__title"><a href="' +
      detailUrl +
      '">' +
      project.title +
      "</a></h3>" +
      '<p class="project-card__desc">' +
      project.subtitle +
      "</p>" +
      '<div class="project-card__tags">' +
      tagsHtml +
      "</div>" +
      '<div class="project-card__footer">' +
      '<a class="project-card__link" href="' +
      detailUrl +
      '">View details <span>&#8594;</span></a>' +
      ghHtml +
      "</div>" +
      "</div>";

    return article;
  }

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initFeatured() {
    var grid = document.getElementById("featured-grid");
    if (!grid || !window.PROJECTS) return;

    grid.innerHTML = "";
    window.PROJECTS.filter(function (p) {
      return p.featured;
    }).forEach(function (project) {
      var realIdx = window.PROJECTS.indexOf(project);
      grid.appendChild(createProjectCard(project, realIdx));
    });
  }

  function initGallery() {
    var grid = document.getElementById("projects-grid");
    if (!grid || !window.PROJECTS) return;

    var pills = document.querySelectorAll(".filter-pill");
    var countEl = document.getElementById("filter-count");

    function render(category) {
      grid.innerHTML = "";
      var filtered =
        category === "All"
          ? window.PROJECTS
          : window.PROJECTS.filter(function (p) {
              return p.category === category;
            });

      filtered.forEach(function (project) {
        var realIdx = window.PROJECTS.indexOf(project);
        grid.appendChild(createProjectCard(project, realIdx));
      });

      if (countEl) {
        countEl.textContent =
          filtered.length + (filtered.length === 1 ? " PROJECT" : " PROJECTS");
      }
    }

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (el) {
          el.classList.remove("is-active");
          el.setAttribute("aria-pressed", "false");
        });
        pill.classList.add("is-active");
        pill.setAttribute("aria-pressed", "true");
        render(pill.dataset.filter || "All");
      });
    });

    render("All");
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
        "<p>That project could not be found.</p>" +
        '<a class="btn btn--primary" href="projects.html">Back to Projects</a>' +
        "</div>";
      return;
    }

    var project = window.PROJECTS[index];
    var prevProject =
      window.PROJECTS[(index - 1 + window.PROJECTS.length) % window.PROJECTS.length];
    var nextProject = window.PROJECTS[(index + 1) % window.PROJECTS.length];
    var hasMultiple = project.slides.length > 1;

    document.title =
      project.title + " | " + (window.SITE_CONFIG ? window.SITE_CONFIG.name : "Portfolio");

    var slidesHtml = project.slides
      .map(function (slide, idx) {
        return (
          '<div class="gallery-slide' +
          (idx === 0 ? " is-active" : "") +
          '">' +
          '<img src="' +
          slide.src +
          '" alt="' +
          slide.alt +
          '" data-full="' +
          slide.src +
          '">' +
          "</div>"
        );
      })
      .join("");

    var controlsHtml = hasMultiple
      ? '<button type="button" class="gallery-arrow gallery-arrow--prev" aria-label="Previous slide">&#8249;</button>' +
        '<button type="button" class="gallery-arrow gallery-arrow--next" aria-label="Next slide">&#8250;</button>' +
        '<span class="gallery-counter" id="gallery-counter">1 / ' +
        project.slides.length +
        "</span>"
      : "";

    var thumbsHtml = hasMultiple
      ? '<div class="gallery-thumbs">' +
        project.slides
          .map(function (slide, idx) {
            return (
              '<button type="button" class="gallery-thumb' +
              (idx === 0 ? " is-active" : "") +
              '" data-slide="' +
              idx +
              '" aria-label="Show slide ' +
              (idx + 1) +
              '">' +
              '<img src="' +
              slide.src +
              '" alt="">' +
              "</button>"
            );
          })
          .join("") +
        "</div>"
      : "";

    var tagsHtml = (project.tags || [])
      .map(function (tag) {
        return '<span class="tag">' + tag + "</span>";
      })
      .join("");

    var githubCta = project.github
      ? '<a class="btn btn--primary" href="' +
        project.github +
        '" target="_blank" rel="noopener noreferrer">' +
        GITHUB_ICON +
        "View on GitHub &#8599;</a>"
      : "";

    var githubLink = project.github
      ? '<a href="' +
        project.github +
        '" target="_blank" rel="noopener noreferrer" style="color: var(--accent-bright);">GitHub Repository &#8599;</a>'
      : "—";

    container.innerHTML =
      '<a class="breadcrumb" href="projects.html">&#8592; All Projects</a>' +
      '<div class="detail-header">' +
      "<div>" +
      '<p class="kicker">' +
      padIndex(index) +
      " / " +
      (project.category || "Project") +
      "</p>" +
      '<h1 class="detail-header__title">' +
      project.title +
      "</h1>" +
      '<p class="detail-header__subtitle">' +
      project.subtitle +
      "</p>" +
      "</div>" +
      githubCta +
      "</div>" +
      '<div class="gallery-stage">' +
      '<div class="gallery-track">' +
      slidesHtml +
      "</div>" +
      controlsHtml +
      "</div>" +
      thumbsHtml +
      '<div class="detail-body">' +
      '<section class="detail-card">' +
      "<h2>Overview</h2>" +
      "<p>" +
      project.description +
      "</p>" +
      "</section>" +
      '<aside class="detail-card">' +
      "<h2>Project Info</h2>" +
      '<dl class="spec-list">' +
      '<div class="spec-item"><dt>Category</dt><dd>' +
      (project.category || "Project") +
      "</dd></div>" +
      '<div class="spec-item"><dt>Highlights</dt><dd><div class="spec-tags">' +
      tagsHtml +
      "</div></dd></div>" +
      '<div class="spec-item"><dt>Source Code</dt><dd>' +
      githubLink +
      "</dd></div>" +
      "</dl>" +
      "</aside>" +
      "</div>" +
      '<nav class="prev-next" aria-label="Project navigation">' +
      '<a class="prev-next__card" href="project.html?id=' +
      encodeURIComponent(prevProject.id) +
      '">' +
      '<span class="prev-next__label">&#8592; Previous</span>' +
      '<span class="prev-next__title">' +
      prevProject.title +
      "</span>" +
      "</a>" +
      '<a class="prev-next__card prev-next__card--next" href="project.html?id=' +
      encodeURIComponent(nextProject.id) +
      '">' +
      '<span class="prev-next__label">Next &#8594;</span>' +
      '<span class="prev-next__title">' +
      nextProject.title +
      "</span>" +
      "</a>" +
      "</nav>" +
      '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Image preview">' +
      '<button type="button" class="lightbox__close" id="lightbox-close" aria-label="Close preview">&times;</button>' +
      '<img id="lightbox-img" src="" alt="">' +
      "</div>";

    var slides = container.querySelectorAll(".gallery-slide");
    var thumbs = container.querySelectorAll(".gallery-thumb");
    var counter = document.getElementById("gallery-counter");
    var current = 0;

    function showSlide(nextIdx) {
      current = (nextIdx + slides.length) % slides.length;
      slides.forEach(function (el, idx) {
        el.classList.toggle("is-active", idx === current);
      });
      thumbs.forEach(function (btn, idx) {
        btn.classList.toggle("is-active", idx === current);
      });
      if (counter) {
        counter.textContent = current + 1 + " / " + slides.length;
      }
    }

    if (hasMultiple) {
      container.querySelector(".gallery-arrow--prev").addEventListener("click", function () {
        showSlide(current - 1);
      });
      container.querySelector(".gallery-arrow--next").addEventListener("click", function () {
        showSlide(current + 1);
      });
      thumbs.forEach(function (btn) {
        btn.addEventListener("click", function () {
          showSlide(Number(btn.dataset.slide));
        });
      });
    }

    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightbox-img");
    var closeBtn = document.getElementById("lightbox-close");

    function closeLightbox() {
      lightbox.classList.remove("is-open");
    }

    container.querySelectorAll(".gallery-slide img").forEach(function (img) {
      img.addEventListener("click", function () {
        lightboxImg.src = img.dataset.full || img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("is-open");
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
      if (hasMultiple && !lightbox.classList.contains("is-open")) {
        if (e.key === "ArrowLeft") showSlide(current - 1);
        if (e.key === "ArrowRight") showSlide(current + 1);
      }
    });
  }

  function initContact() {
    var copyBtn = document.getElementById("copy-email-btn");
    if (!copyBtn || !window.SITE_CONFIG) return;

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

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initFeatured();
    initGallery();
    initProjectDetail();
    initContact();
  });
})();

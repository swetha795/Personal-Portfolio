/**
 * ============================================================================
 * PORTFOLIO RENDERER & INTERACTIONS (script.js)
 * ============================================================================
 * Pure Vanilla JavaScript (ES6+). Reads permanent portfolio data directly
 * from window.DEFAULT_PORTFOLIO_DATA (content.js).
 * ============================================================================
 */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     Utilities: Cloning, Escaping, URL Safety, Toast
     -------------------------------------------------------------------------- */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeHref(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!trimmed) return "";
    const lower = trimmed.toLowerCase();
    if (lower.startsWith("javascript:") || lower.startsWith("vbscript:") || lower.startsWith("data:")) {
      return "";
    }
    if (
      lower.startsWith("https://") ||
      lower.startsWith("http://") ||
      lower.startsWith("mailto:") ||
      trimmed.startsWith("#") ||
      !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
    ) {
      return trimmed;
    }
    return "";
  }

  function safeMediaSrc(src) {
    if (!src || typeof src !== "string") return "";
    const trimmed = src.trim();
    if (!trimmed) return "";
    const lower = trimmed.toLowerCase();
    if (lower.startsWith("javascript:") || lower.startsWith("vbscript:") || lower.startsWith("data:text/html")) {
      return "";
    }
    if (
      lower.startsWith("data:image/") ||
      lower.startsWith("data:application/pdf") ||
      lower.startsWith("https://") ||
      lower.startsWith("http://") ||
      !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)
    ) {
      return trimmed;
    }
    return "";
  }

  function cleanVisitorEmptyMessage(text) {
    if (!text || typeof text !== "string") return "Check back for future updates.";
    if (text.includes("Edit Portfolio") || text.includes("content.js")) {
      const firstSentence = text.split(".")[0];
      return firstSentence ? firstSentence.trim() + ". Check back for future updates." : "Check back for future updates.";
    }
    return text;
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    region.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     State Loading (Permanent static data from content.js)
     -------------------------------------------------------------------------- */
  const state = deepClone(window.DEFAULT_PORTFOLIO_DATA);

  function applyTheme() {
    const root = document.documentElement;
    const t = state.theme || {};
    if (t.navy) root.style.setProperty("--color-navy", t.navy);
    if (t.gold) root.style.setProperty("--color-gold", t.gold);
    if (t.softGold) root.style.setProperty("--color-soft-gold", t.softGold);
    if (t.cream) root.style.setProperty("--color-cream", t.cream);
    if (t.card) root.style.setProperty("--color-card", t.card);
    if (t.text) root.style.setProperty("--color-text", t.text);
  }

  /* --------------------------------------------------------------------------
     SVG Icons (Crisp Inline UI & Platform Icons)
     -------------------------------------------------------------------------- */
  function getSocialSvg(platform) {
    const key = String(platform || "").toLowerCase();
    if (key.includes("github")) {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5z"/></svg>';
    }
    if (key.includes("linkedin")) {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5A2.48 2.48 0 0 0 2.5 6a2.48 2.48 0 0 0 2.48 2.5A2.48 2.48 0 0 0 7.46 6 2.48 2.48 0 0 0 4.98 3.5zM3 9h4v12H3V9zm7 0h3.83v1.64h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.66 4.8 6.13V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94V21h-4V9z"/></svg>';
    }
    if (key.includes("hackerrank")) {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M9 8v8M15 8v8M9 12h6"/></svg>';
    }
    if (key.includes("leetcode")) {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="12" y1="4" x2="12" y2="20"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
  }

  /* --------------------------------------------------------------------------
     Navigation & Footer Rendering
     -------------------------------------------------------------------------- */
  function renderNavigation() {
    const visibleSections = state.sections.filter(function (s) {
      return s.visible !== false;
    });

    const headerBrand = document.getElementById("header-brand");
    if (headerBrand) {
      headerBrand.textContent = state.hero.name || state.footer.brandName || "Swetha";
    }

    const primaryIds = ["about", "skills", "projects", "contact"];
    const primaryLinks = visibleSections
      .filter(function (s) {
        return primaryIds.indexOf(s.id) !== -1;
      })
      .slice(0, 4);

    const desktopList = document.getElementById("desktop-nav-list");
    if (desktopList) {
      desktopList.innerHTML = primaryLinks
        .map(function (s) {
          return '<li><a class="nav-link" href="#' + escapeHtml(s.id) + '">' + escapeHtml(s.navLabel || s.title) + "</a></li>";
        })
        .join("");
    }

    const dropdownList = document.getElementById("dropdown-nav-list");
    if (dropdownList) {
      dropdownList.innerHTML = visibleSections
        .map(function (s) {
          return '<li><a class="dropdown-link" href="#' + escapeHtml(s.id) + '">' + escapeHtml(s.title || s.navLabel) + "</a></li>";
        })
        .join("");
    }

    const mobileList = document.getElementById("mobile-nav-list");
    if (mobileList) {
      mobileList.innerHTML = visibleSections
        .map(function (s) {
          return '<li><a class="mobile-nav-link" href="#' + escapeHtml(s.id) + '">' + escapeHtml(s.navLabel || s.title) + "</a></li>";
        })
        .join("");
    }
  }

  function renderFooter() {
    const footerEl = document.getElementById("footer");
    if (!footerEl) return;
    const visibleSections = state.sections.filter(function (s) {
      return s.visible !== false;
    });
    const f = state.footer;
    const linkedin = safeHref(state.contact.linkedin || state.hero.linkedinUrl);
    const github = safeHref(state.contact.github || state.hero.githubUrl);

    const socialLinksHtml = [
      linkedin
        ? `<a class="social-icon-link" href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer">${getSocialSvg("linkedin")}<span>LinkedIn</span></a>`
        : "",
      github
        ? `<a class="social-icon-link" href="${escapeHtml(github)}" target="_blank" rel="noopener noreferrer">${getSocialSvg("github")}<span>GitHub</span></a>`
        : ""
    ]
      .filter(Boolean)
      .join("");

    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h2 class="footer-brand">${escapeHtml(f.brandName || state.hero.name)}</h2>
            <p class="footer-tagline">${escapeHtml(f.tagline)}</p>
          </div>
          <div>
            <h3 class="footer-heading">Quick Navigation</h3>
            <ul class="footer-links-list">
              ${visibleSections
                .map(function (s) {
                  return '<li><a href="#' + escapeHtml(s.id) + '">' + escapeHtml(s.navLabel || s.title) + "</a></li>";
                })
                .join("")}
            </ul>
          </div>
          <div>
            <h3 class="footer-heading">Connect</h3>
            <div class="hero-social-row">
              ${
                socialLinksHtml ||
                `<a class="social-icon-link" href="#contact"><span>Get in Touch</span></a>`
              }
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${escapeHtml(f.copyright)}</span>
          <a href="#home" class="btn btn-outline-light btn-sm">Back to Top</a>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Section Renderers
     -------------------------------------------------------------------------- */
  function renderSectionHeader(sec) {
    return `
      <div class="section-header">
        <div class="section-heading-group">
          <h2 class="section-title">${escapeHtml(sec.title)}</h2>
          ${sec.subtitle ? `<p class="section-subtitle">${escapeHtml(sec.subtitle)}</p>` : ""}
          <div class="section-rule" aria-hidden="true"></div>
        </div>
      </div>
    `;
  }

  function renderHeroSection(sec) {
    const h = state.hero;
    const photoSrc = safeMediaSrc(h.photo) || "images/profile.jpg";
    const linkedin = safeHref(h.linkedinUrl || state.contact.linkedin);
    const github = safeHref(h.githubUrl || state.contact.github);
    const initial = (h.name || "S").trim().charAt(0).toUpperCase();

    const socialHtml = [
      linkedin
        ? `<a class="social-icon-link" href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer">${getSocialSvg("linkedin")}<span>LinkedIn</span></a>`
        : "",
      github
        ? `<a class="social-icon-link" href="${escapeHtml(github)}" target="_blank" rel="noopener noreferrer">${getSocialSvg("github")}<span>GitHub</span></a>`
        : ""
    ]
      .filter(Boolean)
      .join("");

    return `
      <section class="hero-section" id="${escapeHtml(sec.id)}">
        <div class="container hero-grid">
          <div class="hero-copy">
            <p class="hero-kicker">
              <span>${escapeHtml(h.degree)}</span>
              <span class="sep" aria-hidden="true">·</span>
              <span>${escapeHtml(h.college)}</span>
              <span class="sep" aria-hidden="true">·</span>
              <span>${escapeHtml(h.location)}</span>
            </p>
            <h1 class="hero-name">${escapeHtml(h.name)}</h1>
            <p class="hero-title">${escapeHtml(h.title)}</p>
            <p class="hero-intro">${escapeHtml(h.intro)}</p>
            <div class="hero-cta-row">
              <a href="#projects" class="btn btn-gold">${escapeHtml(h.ctaProjects || "View My Projects")}</a>
              <a
                href="${escapeHtml(getResumeAssetUrl())}"
                download="${escapeHtml(getResumeDownloadName())}"
                class="btn btn-outline-gold"
                data-download-resume="true"
              >${escapeHtml(h.ctaResume || "Download Resume")}</a>
              <a href="#contact" class="btn btn-outline-light">${escapeHtml(h.ctaContact || "Contact Me")}</a>
            </div>
            ${socialHtml ? `<div class="hero-social-row">${socialHtml}</div>` : ""}
          </div>
          <div class="hero-photo-wrap">
            <div class="profile-frame">
              <img
                src="${escapeHtml(photoSrc)}"
                alt="${escapeHtml(h.photoAlt || "Profile photograph of " + h.name)}"
                class="profile-photo"
                id="hero-profile-img"
                data-fallback-initial="${escapeHtml(initial)}"
              />
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderAboutSection(sec, isAlt) {
    const a = state.about;
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          <div class="about-grid">
            <div class="card about-prose">
              ${(a.paragraphs || [])
                .map(function (p) {
                  return "<p>" + escapeHtml(p) + "</p>";
                })
                .join("")}
            </div>
            <div class="about-side-stack">
              <div class="card">
                <h3 class="subcard-title">Areas of Interest</h3>
                <ul class="interest-list">
                  ${(a.interests || [])
                    .map(function (item) {
                      return '<li class="interest-item"><span class="interest-marker" aria-hidden="true"></span><span>' + escapeHtml(item) + "</span></li>";
                    })
                    .join("")}
                </ul>
              </div>
              <div class="card">
                <h3 class="subcard-title">Career Goal</h3>
                <p style="margin:0;color:var(--color-text-muted);">${escapeHtml(a.careerGoal)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderEducationSection(sec, isAlt) {
    const items = state.education || [];
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          ${
            items.length === 0
              ? renderEmptyBox("No education entries added yet.")
              : `<div class="timeline-list">
                  ${items
                    .map(function (edu) {
                      return `
                        <article class="card edu-card">
                          <div>
                            <div class="meta-line">
                              <span>${escapeHtml(edu.institution)}</span>
                              ${edu.location ? '<span aria-hidden="true">·</span><span>' + escapeHtml(edu.location) + "</span>" : ""}
                            </div>
                            <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
                            ${edu.description ? '<p style="margin:0;color:var(--color-text-muted);">' + escapeHtml(edu.description) + "</p>" : ""}
                            ${
                              edu.achievements && edu.achievements.length
                                ? '<ul class="edu-achievements">' +
                                  edu.achievements
                                    .map(function (ach) {
                                      return "<li>" + escapeHtml(ach) + "</li>";
                                    })
                                    .join("") +
                                  "</ul>"
                                : ""
                            }
                          </div>
                          ${edu.years ? '<div class="edu-years">' + escapeHtml(edu.years) + "</div>" : ""}
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </section>
    `;
  }

  function renderSkillsSection(sec, isAlt) {
    const cats = state.skillCategories || [];
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          ${
            cats.length === 0
              ? renderEmptyBox("No skills listed yet.")
              : `<div class="skills-grid">
                  ${cats
                    .map(function (cat) {
                      return `
                        <article class="card">
                          <h3 class="skill-cat-title">${escapeHtml(cat.name)}</h3>
                          <ul class="skill-items-list">
                            ${(cat.skills || [])
                              .map(function (sk) {
                                return '<li class="skill-item-row"><span class="skill-bullet" aria-hidden="true"></span><span>' + escapeHtml(sk) + "</span></li>";
                              })
                              .join("")}
                          </ul>
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </section>
    `;
  }

  function renderProjectsSection(sec, isAlt) {
    const projects = state.projects || [];
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          ${
            projects.length === 0
              ? renderEmptyBox("No projects added yet.")
              : `<div class="projects-grid">
                  ${projects
                    .map(function (proj) {
                      const imgSrc = safeMediaSrc(proj.image);
                      const ghUrl = safeHref(proj.githubUrl);
                      const liveUrl = safeHref(proj.liveUrl);
                      const linksHtml = [
                        ghUrl
                          ? `<a class="btn btn-navy btn-sm" href="${escapeHtml(ghUrl)}" target="_blank" rel="noopener noreferrer">GitHub Repository</a>`
                          : "",
                        liveUrl
                          ? `<a class="btn btn-gold btn-sm" href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer">Live Demo</a>`
                          : ""
                      ]
                        .filter(Boolean)
                        .join("");

                      return `
                        <article class="card project-card">
                          <div class="project-media">
                            ${
                              imgSrc
                                ? `<img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(proj.imageAlt || proj.title)}" data-preview-src="${escapeHtml(imgSrc)}" data-preview-title="${escapeHtml(proj.title)}" style="cursor:pointer;" />`
                                : `<div class="project-media-placeholder">
                                     <strong>${escapeHtml(proj.title)}</strong>
                                   </div>`
                            }
                          </div>
                          <div class="project-body">
                            ${
                              proj.featured
                                ? '<div class="meta-line"><span class="meta-kicker-gold">Featured Project</span></div>'
                                : ""
                            }
                            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
                            <p class="project-desc">${escapeHtml(proj.description)}</p>
                            ${
                              proj.features && proj.features.length
                                ? `<p class="project-features-title">Key Features</p>
                                   <ul class="project-features-list">
                                     ${proj.features
                                       .map(function (ft) {
                                         return "<li>" + escapeHtml(ft) + "</li>";
                                       })
                                       .join("")}
                                   </ul>`
                                : ""
                            }
                            ${
                              proj.technologies && proj.technologies.length
                                ? `<div class="tech-line">
                                     ${proj.technologies
                                       .map(function (t) {
                                         return '<span class="tech-item">' + escapeHtml(t) + "</span>";
                                       })
                                       .join("")}
                                   </div>`
                                : ""
                            }
                            ${linksHtml ? `<div class="project-links">${linksHtml}</div>` : ""}
                          </div>
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </section>
    `;
  }

  function renderCertificationsSection(sec, isAlt) {
    const certs = state.certifications || [];
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          ${
            certs.length === 0
              ? renderEmptyBox("No certifications added yet.")
              : `<div class="cards-grid-2">
                  ${certs
                    .map(function (c) {
                      const credUrl = safeHref(c.credentialUrl);
                      const fileSrc = safeMediaSrc(c.fileUrl);
                      const actionsHtml = [
                        credUrl
                          ? `<a class="btn btn-navy btn-sm" href="${escapeHtml(credUrl)}" target="_blank" rel="noopener noreferrer">Verify Credential</a>`
                          : "",
                        fileSrc
                          ? `<button type="button" class="btn btn-gold btn-sm" data-preview-src="${escapeHtml(fileSrc)}" data-preview-title="${escapeHtml(c.name)}">View Certificate</button>`
                          : ""
                      ]
                        .filter(Boolean)
                        .join("");

                      return `
                        <article class="card cert-card">
                          <div>
                            <div class="meta-line">
                              <span class="meta-kicker-gold">${escapeHtml(c.organization)}</span>
                              ${c.date ? '<span aria-hidden="true">·</span><span>' + escapeHtml(c.date) + "</span>" : ""}
                            </div>
                            <h3 class="cert-title">${escapeHtml(c.name)}</h3>
                          </div>
                          ${actionsHtml ? `<div class="cert-actions">${actionsHtml}</div>` : ""}
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </section>
    `;
  }

  function renderTimelineCardsSection(sec, isAlt, dataObj, mode) {
    const items = (dataObj && dataObj.items) || [];
    const emptyMsg = cleanVisitorEmptyMessage((dataObj && dataObj.emptyMessage) || "No entries added yet.");
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          ${
            items.length === 0
              ? renderEmptyBox(emptyMsg)
              : `<div class="cards-grid-2">
                  ${items
                    .map(function (item) {
                      const linkHref = safeHref(item.link);
                      const imgSrc = safeMediaSrc(item.image);
                      const techList = Array.isArray(item.technologies) ? item.technologies : [];
                      const respList = Array.isArray(item.responsibilities) ? item.responsibilities : [];
                      const mediaBlock = imgSrc
                        ? `<div class="timeline-media${mode === "workshop" ? " timeline-media--below" : ""}">
                             <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.title || item.role)}" data-preview-src="${escapeHtml(imgSrc)}" data-preview-title="${escapeHtml(item.title || item.role)}" />
                           </div>`
                        : "";
                      return `
                        <article class="card">
                          ${mode !== "workshop" ? mediaBlock : ""}
                          <div class="meta-line">
                            ${item.organization || item.organizer || item.venue ? '<span class="meta-kicker-gold">' + escapeHtml(item.organization || item.organizer || item.venue) + "</span>" : ""}
                            ${item.category || item.type ? '<span aria-hidden="true">·</span><span>' + escapeHtml(item.category || item.type) + "</span>" : ""}
                            ${item.date || item.duration ? '<span aria-hidden="true">·</span><span>' + escapeHtml(item.date || item.duration) + "</span>" : ""}
                            ${item.startDate || item.endDate ? '<span aria-hidden="true">·</span><span>' + escapeHtml([item.startDate, item.endDate].filter(Boolean).join(" – ")) + "</span>" : ""}
                          </div>
                          <h3 class="cert-title">${escapeHtml(item.title || item.role)}</h3>
                          ${item.description ? '<p style="margin:0.5rem 0 0;color:var(--color-text-muted);">' + escapeHtml(item.description) + "</p>" : ""}
                          ${mode === "workshop" ? mediaBlock : ""}
                          ${
                            respList.length
                              ? `<ul class="edu-achievements">
                                   ${respList
                                     .map(function (r) {
                                       return "<li>" + escapeHtml(r) + "</li>";
                                     })
                                     .join("")}
                                 </ul>`
                              : ""
                          }
                          ${
                            techList.length
                              ? `<div class="tech-line" style="margin-top:1rem;">
                                   ${techList
                                     .map(function (t) {
                                       return '<span class="tech-item">' + escapeHtml(t) + "</span>";
                                     })
                                     .join("")}
                                 </div>`
                              : ""
                          }
                          ${
                            linkHref
                              ? `<div style="margin-top:1rem;"><a class="btn btn-outline-navy btn-sm" href="${escapeHtml(linkHref)}" target="_blank" rel="noopener noreferrer">${mode === "research" ? "Read Publication" : "View Details"}</a></div>`
                              : ""
                          }
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </section>
    `;
  }

  function renderCodingProfilesSection(sec, isAlt) {
    const profiles = state.codingProfiles || [];
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          ${
            profiles.length === 0
              ? renderEmptyBox("No coding profiles listed yet.")
              : `<div class="cards-grid-3">
                  ${profiles
                    .map(function (cp) {
                      const url = safeHref(cp.url);
                      return `
                        <article class="card profile-card">
                          <div class="profile-card-head">
                            <div class="platform-icon-box">${getSocialSvg(cp.platform)}</div>
                            <div>
                              <h3 class="cert-title" style="margin:0;">${escapeHtml(cp.platform)}</h3>
                              ${
                                cp.username
                                  ? '<div class="meta-line" style="margin:0;"><span>@' + escapeHtml(cp.username) + "</span></div>"
                                  : ""
                              }
                            </div>
                          </div>
                          ${cp.description ? '<p style="margin:0;color:var(--color-text-muted);font-size:0.92rem;">' + escapeHtml(cp.description) + "</p>" : ""}
                          ${
                            url
                              ? `<div style="margin-top:auto;">
                                   <a class="btn btn-navy btn-sm" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Visit ${escapeHtml(cp.platform)}</a>
                                 </div>`
                              : ""
                          }
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </section>
    `;
  }

  function renderResumeSection(sec, isAlt) {
    const r = state.resume;
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          <div class="card resume-card">
            <div>
              <h3 class="subcard-title" style="margin-bottom:0.5rem;">Curriculum Vitae (PDF)</h3>
              <p style="margin:0;color:var(--color-text-muted);">${escapeHtml(r.summary)}</p>
            </div>
            <div class="resume-actions-box">
              <a
                href="${escapeHtml(getResumeAssetUrl())}"
                download="${escapeHtml(getResumeDownloadName())}"
                class="btn btn-gold"
                data-download-resume="true"
              >${escapeHtml(r.buttonLabel || "Download Resume")}</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderContactSection(sec, isAlt) {
    const c = state.contact;
    const emailHref = c.email ? safeHref("mailto:" + c.email) : "";
    const linkedinHref = safeHref(c.linkedin || state.hero.linkedinUrl);
    const githubHref = safeHref(c.github || state.hero.githubUrl);

    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          <div class="contact-grid">
            <div class="card">
              <h3 class="subcard-title">Direct Details</h3>
              <div class="contact-info-list">
                ${
                  c.email && emailHref
                    ? `<div class="contact-info-item">
                         <span class="contact-label">Email</span>
                         <a class="contact-value" href="${escapeHtml(emailHref)}">${escapeHtml(c.email)}</a>
                       </div>`
                    : ""
                }
                ${
                  linkedinHref
                    ? `<div class="contact-info-item">
                         <span class="contact-label">LinkedIn</span>
                         <a class="contact-value" href="${escapeHtml(linkedinHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(linkedinHref)}</a>
                       </div>`
                    : ""
                }
                ${
                  githubHref
                    ? `<div class="contact-info-item">
                         <span class="contact-label">GitHub</span>
                         <a class="contact-value" href="${escapeHtml(githubHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(githubHref)}</a>
                       </div>`
                    : ""
                }
                <div class="contact-info-item">
                  <span class="contact-label">Location</span>
                  <span class="contact-value">${escapeHtml(c.location)}</span>
                </div>
              </div>
            </div>

            <div class="card">
              <h3 class="subcard-title">Send a Message</h3>
              ${c.formNotice ? `<div class="form-notice">${escapeHtml(c.formNotice)}</div>` : ""}
              <form id="contact-form" class="form-grid" novalidate>
                <input
                  type="text"
                  id="contact-gotcha"
                  name="_gotcha"
                  tabindex="-1"
                  autocomplete="off"
                  style="position:absolute;left:-9999px;opacity:0;width:1px;height:1px;"
                  aria-hidden="true"
                />
                <div class="form-row-2">
                  <div class="form-field">
                    <label for="contact-name">Full Name</label>
                    <input type="text" id="contact-name" name="name" placeholder="Enter your full name" maxlength="120" required />
                    <span class="field-error" id="err-contact-name"></span>
                  </div>
                  <div class="form-field">
                    <label for="contact-email">Email Address</label>
                    <input type="email" id="contact-email" name="email" placeholder="you@example.com" maxlength="254" required />
                    <span class="field-error" id="err-contact-email"></span>
                  </div>
                </div>
                <div class="form-field">
                  <label for="contact-subject">Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    list="contact-subject-options"
                    placeholder="Select or enter a subject"
                    maxlength="200"
                    required
                  />
                  <datalist id="contact-subject-options">
                    <option value="Internship Opportunity"></option>
                    <option value="Collaborative Project"></option>
                    <option value="Software Role"></option>
                    <option value="General Inquiry"></option>
                  </datalist>
                  <span class="field-error" id="err-contact-subject"></span>
                </div>
                <div class="form-field">
                  <label for="contact-message">Message</label>
                  <textarea id="contact-message" name="message" rows="4" placeholder="Write your message..." maxlength="5000" required></textarea>
                  <span class="field-error" id="err-contact-message"></span>
                </div>
                <div>
                  <button type="submit" class="btn btn-gold" id="contact-submit-btn">
                    <span class="btn-spinner" id="contact-btn-spinner" hidden aria-hidden="true"></span>
                    <span id="contact-btn-label">Send Message</span>
                  </button>
                </div>
                <div id="contact-form-feedback" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderCustomSection(sec, isAlt) {
    const items = sec.customItems || [];
    const layout = sec.customLayout || "cards";
    return `
      <section class="portfolio-section ${isAlt ? "is-alt" : ""}" id="${escapeHtml(sec.id)}">
        <div class="container">
          ${renderSectionHeader(sec)}
          ${
            items.length === 0
              ? renderEmptyBox("No items added to this section yet.")
              : layout === "paragraphs"
              ? `<div class="card about-prose">
                   ${items
                     .map(function (item) {
                       return (
                         (item.title ? '<h3 class="subcard-title">' + escapeHtml(item.title) + "</h3>" : "") +
                         "<p>" +
                         escapeHtml(item.description) +
                         "</p>"
                       );
                     })
                     .join("")}
                 </div>`
              : `<div class="cards-grid-2">
                   ${items
                     .map(function (item) {
                       const href = safeHref(item.link);
                       return `
                         <article class="card">
                           ${item.meta ? '<div class="meta-line"><span class="meta-kicker-gold">' + escapeHtml(item.meta) + "</span></div>" : ""}
                           <h3 class="cert-title">${escapeHtml(item.title)}</h3>
                           ${item.description ? '<p style="margin:0.4rem 0 0;color:var(--color-text-muted);">' + escapeHtml(item.description) + "</p>" : ""}
                           ${href ? '<div style="margin-top:0.9rem;"><a class="btn btn-outline-navy btn-sm" href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">Open Link</a></div>' : ""}
                         </article>
                       `;
                     })
                     .join("")}
                 </div>`
          }
        </div>
      </section>
    `;
  }

  function renderEmptyBox(message) {
    return `
      <div class="empty-state-card">
        <p style="margin:0;">${escapeHtml(message)}</p>
      </div>
    `;
  }

  function renderPortfolio() {
    const root = document.getElementById("portfolio-root");
    if (!root) return;
    renderNavigation();

    let nonHeroIndex = 0;
    const html = state.sections
      .filter(function (sec) {
        return sec.visible !== false;
      })
      .map(function (sec) {
        if (sec.type === "hero") return renderHeroSection(sec);
        const isAlt = nonHeroIndex % 2 === 1;
        nonHeroIndex += 1;
        switch (sec.type) {
          case "about":
            return renderAboutSection(sec, isAlt);
          case "education":
            return renderEducationSection(sec, isAlt);
          case "skills":
            return renderSkillsSection(sec, isAlt);
          case "projects":
            return renderProjectsSection(sec, isAlt);
          case "certifications":
            return renderCertificationsSection(sec, isAlt);
          case "internships":
            return renderTimelineCardsSection(sec, isAlt, state.internships, "work");
          case "experience":
            return renderTimelineCardsSection(sec, isAlt, state.experience, "work");
          case "achievements":
            return renderTimelineCardsSection(sec, isAlt, state.achievements, "achievement");
          case "workshops":
            return renderTimelineCardsSection(sec, isAlt, state.workshops, "workshop");
          case "research":
            return renderTimelineCardsSection(sec, isAlt, state.research, "research");
          case "codingProfiles":
            return renderCodingProfilesSection(sec, isAlt);
          case "resume":
            return renderResumeSection(sec, isAlt);
          case "contact":
            return renderContactSection(sec, isAlt);
          case "custom":
            return renderCustomSection(sec, isAlt);
          default:
            return renderCustomSection(sec, isAlt);
        }
      })
      .join("");

    root.innerHTML = html;
    renderFooter();
    wireDynamicHandlers();
  }

  /* --------------------------------------------------------------------------
     Dynamic Event Listeners (Photo fallback, Resume download, Contact Form)
     -------------------------------------------------------------------------- */
  function wireDynamicHandlers() {
    const profileImg = document.getElementById("hero-profile-img");
    if (profileImg) {
      profileImg.addEventListener("error", function () {
        if (!profileImg.dataset.retried && !profileImg.getAttribute("src").endsWith("images/profile.jpg")) {
          profileImg.dataset.retried = "true";
          profileImg.setAttribute("src", "images/profile.jpg");
          return;
        }
        const initial = profileImg.getAttribute("data-fallback-initial") || "S";
        const parent = profileImg.parentElement;
        if (!parent) return;
        parent.innerHTML = `
          <div class="profile-fallback">
            <span class="profile-fallback-initial">${escapeHtml(initial)}</span>
          </div>
        `;
      });
    }

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", handleContactSubmit);
    }
  }

  let isContactSubmitting = false;

  function showContactFeedback(isSuccess, text) {
    const feedback = document.getElementById("contact-form-feedback");
    if (!feedback) return;
    feedback.innerHTML = "";
    const box = document.createElement("div");
    box.className = "form-feedback " + (isSuccess ? "is-success" : "is-error");
    box.textContent = text;
    feedback.appendChild(box);
  }

  function isConfiguredValue(val) {
    if (!val || typeof val !== "string") return false;
    const trimmed = val.trim();
    return Boolean(trimmed) && trimmed.indexOf("YOUR_EMAILJS_") !== 0;
  }

  function hasConfiguredEmailJs() {
    const cfg = (state.contact && state.contact.emailjs) || {};
    return (
      isConfiguredValue(cfg.serviceId) &&
      isConfiguredValue(cfg.templateId) &&
      isConfiguredValue(cfg.publicKey)
    );
  }

  async function sendViaClientEmailJs(payload) {
    if (!hasConfiguredEmailJs()) {
      return false;
    }
    const cfg = state.contact.emailjs;
    const templateParams = {
      name: payload.name,
      email: payload.email,
      user_name: payload.name,
      user_email: payload.email,
      from_name: payload.name,
      from_email: payload.email,
      reply_to: payload.email,
      subject: payload.subject,
      title: payload.subject,
      message: payload.message,
      to_email: (state.contact && state.contact.email) || ""
    };

    if (window.emailjs && typeof window.emailjs.send === "function") {
      try {
        const sdkRes = await window.emailjs.send(
          cfg.serviceId.trim(),
          cfg.templateId.trim(),
          templateParams,
          { publicKey: cfg.publicKey.trim() }
        );
        return Boolean(sdkRes && sdkRes.status >= 200 && sdkRes.status < 300);
      } catch (_sdkErr) {
        return false;
      }
    }

    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: cfg.serviceId.trim(),
        template_id: cfg.templateId.trim(),
        user_id: cfg.publicKey.trim(),
        template_params: templateParams
      })
    });
    return res.ok;
  }

  async function handleContactSubmit(e) {
    e.preventDefault();
    if (isContactSubmitting) return;

    const formEl = e.currentTarget;
    const nameEl = document.getElementById("contact-name");
    const emailEl = document.getElementById("contact-email");
    const subjectEl = document.getElementById("contact-subject");
    const msgEl = document.getElementById("contact-message");
    const gotchaEl = document.getElementById("contact-gotcha");
    const submitBtn = document.getElementById("contact-submit-btn");
    const spinnerEl = document.getElementById("contact-btn-spinner");
    const labelEl = document.getElementById("contact-btn-label");
    const feedback = document.getElementById("contact-form-feedback");

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const subject = subjectEl.value.trim();
    const message = msgEl.value.trim();
    const gotcha = gotchaEl ? gotchaEl.value.trim() : "";

    let hasError = false;
    function setErr(id, text) {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
      if (text) hasError = true;
    }

    setErr("err-contact-name", name.length < 2 ? "Please enter your full name (at least 2 characters)." : "");
    setErr(
      "err-contact-email",
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "Please enter a valid email address." : ""
    );
    setErr("err-contact-subject", subject.length < 2 ? "Please select or enter a subject." : "");
    setErr(
      "err-contact-message",
      message.length === 0
        ? "Please enter your message."
        : message.length < 5
        ? "Please enter a message (at least 5 characters)."
        : ""
    );

    if (hasError) {
      if (feedback) {
        showContactFeedback(false, "Please fix the highlighted fields above before sending.");
      }
      return;
    }

    isContactSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
    }
    if (spinnerEl) spinnerEl.hidden = false;
    if (labelEl) labelEl.textContent = "Sending...";
    if (feedback) feedback.innerHTML = "";

    const SUCCESS_TEXT = "Thank you! Your message has been sent successfully. I'll get back to you soon.";
    const FAILURE_TEXT = "Message could not be sent. Please try again or contact me directly through email.";

    try {
      if (hasConfiguredEmailJs()) {
        const sentEmailJs = await sendViaClientEmailJs({
          name: name,
          email: email,
          subject: subject,
          message: message
        });
        if (sentEmailJs) {
          if (formEl && typeof formEl.reset === "function") formEl.reset();
          showContactFeedback(true, SUCCESS_TEXT);
          showToast("Message sent successfully.");
        } else {
          showContactFeedback(false, FAILURE_TEXT);
        }
        return;
      }

      const endpoint = new URL("api/contact", document.baseURI).href;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: email, subject: subject, message: message, _gotcha: gotcha })
      });

      let data = null;
      try {
        data = await res.json();
      } catch (_parseErr) {
        data = null;
      }

      if (res.ok && data && data.ok === true) {
        if (formEl && typeof formEl.reset === "function") formEl.reset();
        showContactFeedback(true, SUCCESS_TEXT);
        showToast("Message sent successfully.");
        return;
      }

      showContactFeedback(false, FAILURE_TEXT);
    } catch (_err) {
      showContactFeedback(false, FAILURE_TEXT);
    } finally {
      isContactSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
      }
      if (spinnerEl) spinnerEl.hidden = true;
      if (labelEl) labelEl.textContent = "Send Message";
    }
  }

  function getResumeAssetUrl() {
    const r = state.resume || {};
    const customSrc = safeMediaSrc(r.customDataUrl);
    if (customSrc) return customSrc;
    return safeMediaSrc(r.filePath) || "assets/Swetha_Resume.pdf";
  }

  function getResumeDownloadName() {
    const r = state.resume || {};
    return r.customFileName || "Swetha_Resume.pdf";
  }

  function isPdfBytes(buffer) {
    if (!buffer || buffer.byteLength < 5) return false;
    const header = new Uint8Array(buffer, 0, 4);
    return header[0] === 0x25 && header[1] === 0x50 && header[2] === 0x44 && header[3] === 0x46;
  }

  async function fetchVerifiedPdfBlob(candidates) {
    for (let i = 0; i < candidates.length; i += 1) {
      const candidate = candidates[i];
      if (!candidate) continue;
      try {
        const resolved = new URL(candidate, document.baseURI).href;
        const res = await fetch(resolved, { credentials: "same-origin" });
        if (!res.ok) continue;
        const buf = await res.arrayBuffer();
        if (isPdfBytes(buf)) {
          return new Blob([buf], { type: "application/pdf" });
        }
      } catch (_err) {
        // Try next candidate path
      }
    }
    return null;
  }

  async function triggerResumeDownload() {
    const primaryUrl = getResumeAssetUrl();
    const downloadName = getResumeDownloadName();

    if (primaryUrl.toLowerCase().startsWith("data:application/pdf")) {
      const a = document.createElement("a");
      a.href = primaryUrl;
      a.download = downloadName;
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        a.remove();
      }, 1500);
      showToast("Downloading resume PDF.");
      return;
    }

    const candidates = [
      primaryUrl,
      "assets/Swetha_Resume.pdf",
      "assets/aistudio/Swetha.S_resume_783ae1f2.pdf",
      "resume/resume.pdf"
    ].filter(function (val, idx, arr) {
      return Boolean(val) && arr.indexOf(val) === idx;
    });

    const blob = await fetchVerifiedPdfBlob(candidates);
    if (blob) {
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = downloadName;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        a.remove();
        URL.revokeObjectURL(blobUrl);
      }, 30000);
      showToast("Downloading resume PDF.");
      return;
    }

    // Fallback direct download if fetch is unavailable (e.g. file:// protocol)
    const fallbackLink = document.createElement("a");
    fallbackLink.href = new URL(primaryUrl, document.baseURI).href;
    fallbackLink.download = downloadName;
    fallbackLink.style.display = "none";
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    setTimeout(function () {
      fallbackLink.remove();
    }, 1500);
    showToast("Downloading resume PDF.");
  }

  function openPreviewModal(src, title) {
    const modal = document.getElementById("preview-modal");
    const titleEl = document.getElementById("preview-modal-title");
    const bodyEl = document.getElementById("preview-modal-body");
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.textContent = title || "Preview";
    const lower = src.toLowerCase();
    if (lower.startsWith("data:application/pdf") || lower.endsWith(".pdf")) {
      bodyEl.innerHTML = '<iframe src="' + escapeHtml(src) + '" title="' + escapeHtml(title || "PDF Preview") + '"></iframe>';
    } else {
      bodyEl.innerHTML = '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(title || "Preview") + '" />';
    }
    modal.hidden = false;
  }

  /* --------------------------------------------------------------------------
     Global Event Delegation & Initialization
     -------------------------------------------------------------------------- */
  function initGlobalEvents() {
    const sectionsBtn = document.getElementById("sections-menu-btn");
    const sectionsMenu = document.getElementById("sections-dropdown-menu");
    if (sectionsBtn && sectionsMenu) {
      sectionsBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const isHidden = sectionsMenu.hidden;
        sectionsMenu.hidden = !isHidden;
        sectionsBtn.setAttribute("aria-expanded", String(isHidden));
      });
      document.addEventListener("click", function (e) {
        if (!sectionsMenu.hidden && !sectionsMenu.contains(e.target) && e.target !== sectionsBtn) {
          sectionsMenu.hidden = true;
          sectionsBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    const mobileToggle = document.getElementById("mobile-menu-toggle");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener("click", function () {
        const isHidden = mobileDrawer.hidden;
        mobileDrawer.hidden = !isHidden;
        mobileToggle.setAttribute("aria-expanded", String(isHidden));
      });
      mobileDrawer.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          mobileDrawer.hidden = true;
          mobileToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    const closePreviewBtn = document.getElementById("close-preview-btn");
    const previewModal = document.getElementById("preview-modal");
    if (closePreviewBtn && previewModal) {
      closePreviewBtn.addEventListener("click", function () {
        previewModal.hidden = true;
      });
      previewModal.addEventListener("click", function (e) {
        if (e.target === previewModal) previewModal.hidden = true;
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (previewModal && !previewModal.hidden) previewModal.hidden = true;
        else if (sectionsMenu && !sectionsMenu.hidden) {
          sectionsMenu.hidden = true;
          sectionsBtn.setAttribute("aria-expanded", "false");
        }
      }
    });

    document.addEventListener("click", function (e) {
      const resumeTrigger = e.target.closest("[data-download-resume]");
      if (resumeTrigger) {
        e.preventDefault();
        triggerResumeDownload();
        return;
      }

      const previewTrigger = e.target.closest("[data-preview-src]");
      if (previewTrigger) {
        openPreviewModal(
          previewTrigger.getAttribute("data-preview-src"),
          previewTrigger.getAttribute("data-preview-title")
        );
        return;
      }

      if (e.target.classList && e.target.classList.contains("dropdown-link") && sectionsMenu) {
        sectionsMenu.hidden = true;
        sectionsBtn.setAttribute("aria-expanded", "false");
      }
    });

    const backToTopBtn = document.getElementById("back-to-top-btn");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      window.addEventListener(
        "scroll",
        function () {
          backToTopBtn.hidden = window.scrollY < 380;
        },
        { passive: true }
      );
    }
  }

  // Boot
  applyTheme();
  renderPortfolio();
  initGlobalEvents();
})();

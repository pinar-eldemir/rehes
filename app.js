document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const menuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mainNav.classList.remove("open"));
    });
  }

  // 1. Render Founding Documents
  const docsGrid = document.getElementById("documentsGrid");
  if (docsGrid && window.REHES_DOCUMENTS) {
    docsGrid.innerHTML = window.REHES_DOCUMENTS.map(
      (doc) => `
      <article class="card">
        <span class="meta-tag">${doc.year} · ${doc.format}</span>
        <h3>${doc.title}</h3>
        <p>${doc.description}</p>
        <a href="${doc.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Download PDF ↗</a>
      </article>
    `
    ).join("");
  }

  // 2. Render Historical Newsletter Archive
  const nlGrid = document.getElementById("newsletterArchiveGrid");
  if (nlGrid && window.REHES_NEWSLETTER_ARCHIVE) {
    nlGrid.innerHTML = window.REHES_NEWSLETTER_ARCHIVE.map(
      (item) => `
      <a href="${item.url}" target="_blank" rel="noopener" class="archive-pill">
        <strong>REHES Newsletter ${item.issue}</strong>
        <span>${item.size} ↗</span>
      </a>
    `
    ).join("");
  }

  // 3. Render Interactive Conferences Explorer
  const confTabs = document.getElementById("confTabs");
  const confDetail = document.getElementById("confDetail");
  if (confTabs && confDetail && window.REHES_CONFERENCES) {
    let activeConfId = window.REHES_CONFERENCES[0].id;

    const renderConf = () => {
      confTabs.innerHTML = window.REHES_CONFERENCES.map(
        (c) => `
        <button class="conf-tab ${c.id === activeConfId ? "active" : ""}" data-id="${c.id}" role="tab" aria-selected="${c.id === activeConfId}">
          <div class="conf-tab-top">
            <span>${c.edition}</span>
            <span>${c.year}</span>
          </div>
          <div class="conf-tab-sub">${c.location} · ${c.date}</div>
        </button>
      `
      ).join("");

      const current = window.REHES_CONFERENCES.find((c) => c.id === activeConfId);
      confDetail.innerHTML = `
        <span class="meta-tag meta-tag-red">${current.edition} · ${current.year}</span>
        <h3>${current.theme}</h3>
        <div class="conf-meta-row">
          <span><strong>Date:</strong> ${current.date}</span>
          <span><strong>Host:</strong> ${current.host}</span>
          <span><strong>Location:</strong> ${current.location}</span>
        </div>
        <p style="color:var(--ink-muted); font-size:0.95rem;">${current.summary}</p>
        <h4 style="font-size:0.86rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--navy); margin:20px 0 8px;">Programme &amp; Highlights</h4>
        <ul class="conf-highlights">
          ${current.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="conf-docs">
          ${current.documents
            .map(
              (d) =>
                `<a href="${d.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${d.label} ↗</a>`
            )
            .join("")}
        </div>
      `;

      confTabs.querySelectorAll(".conf-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeConfId = btn.dataset.id;
          renderConf();
        });
      });
    };

    renderConf();
  }

  // 4. Render Searchable Members Directory
  const membersGrid = document.getElementById("membersGrid");
  const memberSearch = document.getElementById("memberSearch");
  const memberFilters = document.getElementById("memberFilters");
  if (membersGrid && window.REHES_MEMBERS) {
    const filterGroups = ["All", "UZH", "ETH Zürich", "ZHAW", "HSLU", "USI", "FHNW", "UNIL"];
    let activeInst = "All";
    let searchTerm = "";

    const renderMemberFilters = () => {
      memberFilters.innerHTML = filterGroups
        .map(
          (inst) =>
            `<button class="filter-pill ${inst === activeInst ? "active" : ""}" data-inst="${inst}">${inst}</button>`
        )
        .join("");

      memberFilters.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeInst = btn.dataset.inst;
          renderMemberFilters();
          renderMembers();
        });
      });
    };

    const renderMembers = () => {
      const q = searchTerm.trim().toLowerCase();
      const filtered = window.REHES_MEMBERS.filter((m) => {
        const matchesInst = activeInst === "All" || m.institution === activeInst;
        const matchesQuery =
          !q ||
          m.name.toLowerCase().includes(q) ||
          m.institution.toLowerCase().includes(q) ||
          (m.title && m.title.toLowerCase().includes(q));
        return matchesInst && matchesQuery;
      });

      if (!filtered.length) {
        membersGrid.innerHTML = `<p style="color:var(--ink-soft); grid-column:1/-1;">No members match "${searchTerm}".</p>`;
        return;
      }

      membersGrid.innerHTML = filtered
        .map((m) => {
          const fullName = m.title ? `${m.name}, ${m.title}` : m.name;
          const badge = m.isCoordinator
            ? `<span style="color:var(--red); font-weight:600;"> · Coordinator</span>`
            : "";
          const action = m.url
            ? `<a href="${m.url}" target="_blank" rel="noopener" class="member-link-icon">Profile ↗</a>`
            : `<span class="member-link-icon" style="opacity:0.4;">—</span>`;
          return `
            <div class="member-item">
              <div>
                <div class="member-name">${fullName}${badge}</div>
                <div class="member-inst">${m.institution}</div>
              </div>
              ${action}
            </div>
          `;
        })
        .join("");
    };

    memberSearch.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      renderMembers();
    });

    renderMemberFilters();
    renderMembers();
  }

  // 5. Render News & Events Archive
  const newsGrid = document.getElementById("newsGrid");
  const newsFilters = document.getElementById("newsFilters");
  if (newsGrid && newsFilters && window.REHES_NEWS) {
    const categories = ["All", "Network", "Newsletter", "Conference", "Event", "Publication", "Interview"];
    let activeCat = "All";

    const renderNewsFilters = () => {
      newsFilters.innerHTML = categories
        .map(
          (cat) =>
            `<button class="filter-pill ${cat === activeCat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
        )
        .join("");

      newsFilters.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.cat;
          renderNewsFilters();
          renderNews();
        });
      });
    };

    const renderNews = () => {
      const items =
        activeCat === "All"
          ? window.REHES_NEWS
          : window.REHES_NEWS.filter((n) => n.category === activeCat);

      newsGrid.innerHTML = items
        .map((n) => {
          const isExternal = n.url.startsWith("http");
          return `
            <article class="news-card">
              <div>
                <div class="news-card-top">
                  <span class="meta-tag ${n.year === "2026" ? "meta-tag-red" : ""}" style="margin:0;">${n.category}</span>
                  <span class="news-date">${n.date}</span>
                </div>
                <h3 style="margin-top:10px;">${n.title}</h3>
                <p style="margin-top:8px;">${n.summary}</p>
              </div>
              <div>
                <a href="${n.url}" ${isExternal ? 'target="_blank" rel="noopener"' : ""} style="font-size:0.84rem; font-weight:600;">
                  ${isExternal ? "Read more ↗" : "View section →"}
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    };

    renderNewsFilters();
    renderNews();
  }

  // 6. Render Research Mappings & Links
  const mappingsGrid = document.getElementById("mappingsGrid");
  if (mappingsGrid && window.REHES_MAPPINGS) {
    mappingsGrid.innerHTML = window.REHES_MAPPINGS.map(
      (m) => `
      <article class="card">
        <span class="meta-tag">${m.authors}</span>
        <h3>${m.title}</h3>
        <p>${m.description}</p>
        <a href="${m.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${m.label} ↗</a>
      </article>
    `
    ).join("");
  }

  const linksGrid = document.getElementById("linksGrid");
  if (linksGrid && window.REHES_LINKS) {
    const groups = [
      { title: "Institutions in Switzerland", tag: "Switzerland", items: window.REHES_LINKS.swissInstitutions },
      { title: "Similar Projects & Partner Networks", tag: "Networks", items: window.REHES_LINKS.similarProjects },
      { title: "Research Centres Abroad", tag: "International", items: window.REHES_LINKS.centresAbroad },
      { title: "Professional Societies Abroad", tag: "Societies", items: window.REHES_LINKS.societiesAbroad }
    ];

    linksGrid.innerHTML = groups
      .map(
        (g) => `
      <article class="card">
        <span class="meta-tag">${g.tag}</span>
        <h3>${g.title}</h3>
        <ul class="links-list">
          ${g.items
            .map(
              (item) =>
                `<li><a href="${item.url}" target="_blank" rel="noopener">${item.name} ↗</a></li>`
            )
            .join("")}
        </ul>
      </article>
    `
      )
      .join("");
  }
});

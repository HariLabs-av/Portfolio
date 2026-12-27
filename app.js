(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) throw new Error("Portfolio data is missing.");

  const projectGrid = document.querySelector("#project-grid");
  const projectCount = document.querySelector("#project-count");
  const filters = Array.from(document.querySelectorAll(".filter-button"));
  const categoryLabels = {
    systems: "Systems",
    infrastructure: "Infrastructure",
    security: "Security",
    ml: "ML & data",
    web: "Web",
    other: "Other"
  };

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderProjects(filter) {
    const categories = filter === "web" ? ["web", "other"] : [filter];
    const projects = data.projects.filter((project) => filter === "all" || categories.includes(project.category));
    projectGrid.replaceChildren();

    projects.forEach((project, index) => {
      const article = createElement("article", "project-card");

      const top = createElement("div", "project-card-top");
      top.append(
        createElement("span", "project-category", categoryLabels[project.category]),
        createElement("span", "project-language", project.language)
      );

      const title = createElement("h3", "", project.title);
      const description = createElement("p", "project-description", project.description);
      const tags = createElement("ul", "tag-list");
      tags.setAttribute("aria-label", "Project technologies and topics");
      project.tags.forEach((tag) => tags.append(createElement("li", "", tag)));

      const footer = createElement("div", "project-card-footer");
      if (project.repositoryName) {
        const link = createElement("a", "project-link");
        link.href = `https://github.com/HariLabs-av/${encodeURIComponent(project.repositoryName)}`;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.append(
          document.createTextNode(project.repositoryName),
          createElement("span", "link-arrow", "↗")
        );
        footer.append(link);
      } else {
        footer.append(createElement("span", "project-status", project.status));
      }

      article.append(top, title, description, tags, footer);
      projectGrid.append(article);
    });

    projectCount.textContent = `${projects.length.toString().padStart(2, "0")} repositories & projects`;
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      renderProjects(button.dataset.filter);
    });
  });

  const skillsGrid = document.querySelector("#skills-grid");
  data.skills.forEach((group) => {
    const card = createElement("article", "focus-card");
    card.append(
      createElement("span", "focus-number", group.category),
      createElement("h3", "", group.title)
    );
    const list = createElement("ul", "focus-tags");
    group.items.forEach((item) => list.append(createElement("li", "", item)));
    card.append(list);
    skillsGrid.append(card);
  });

  const experienceList = document.querySelector("#experience-list");
  data.experience.forEach((item) => {
    const entry = createElement("article", "timeline-entry");
    const marker = createElement("span", "timeline-marker");
    marker.setAttribute("aria-hidden", "true");
    const copy = createElement("div", "timeline-copy");
    copy.append(
      createElement("h3", "", item.role),
      createElement("p", "timeline-organization", item.organization),
      createElement("p", "timeline-detail", item.detail)
    );
    entry.append(marker, copy, createElement("time", "timeline-date", item.date));
    experienceList.append(entry);
  });

  const educationList = document.querySelector("#education-list");
  data.education.forEach((item) => {
    const card = createElement("article", "education-card");
    card.append(createElement("h3", "", item.degree));
    if (item.institution) card.append(createElement("p", "education-institution", item.institution));
    const detail = createElement("div", "education-detail");
    if (item.detail) detail.append(createElement("span", "", item.detail));
    detail.append(createElement("strong", "", item.result));
    card.append(detail);
    educationList.append(card);
  });

  document.querySelector("#setup-copy").textContent = data.setup;
  document.querySelector("#year").textContent = new Date().getFullYear().toString();
  renderProjects("all");
})();

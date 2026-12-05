(function () {
  "use strict";

  var data = window.SITE_DATA || {};

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderFocus() {
    var host = document.getElementById("focus-list");
    if (!host) return;
    host.innerHTML = (data.focus || [])
      .map(function (item) {
        return "<li>" + esc(item) + "</li>";
      })
      .join("");
  }

  function renderExperience() {
    var host = document.getElementById("experience-list");
    if (!host) return;
    host.innerHTML = (data.experience || [])
      .map(function (job) {
        var points = (job.points || [])
          .map(function (point) {
            return "<li>" + esc(point) + "</li>";
          })
          .join("");
        var meta = [job.location, job.period].filter(Boolean).join(" · ");
        var org = job.url
          ? '<a href="' + esc(job.url) + '" target="_blank" rel="noopener">' + esc(job.org) + "</a>"
          : esc(job.org);
        return (
          '<article class="job">' +
          '<div class="job-head">' +
          "<h3>" + esc(job.role) + "</h3>" +
          '<span class="job-period">' + esc(meta) + "</span>" +
          "</div>" +
          '<p class="job-org">' + org + "</p>" +
          '<ul class="job-points">' + points + "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderCertifications() {
    var host = document.getElementById("certifications-list");
    if (!host) return;
    host.innerHTML = (data.certifications || [])
      .map(function (cert) {
        return "<li>" + esc(cert) + "</li>";
      })
      .join("");
  }

  function renderSkills() {
    var host = document.getElementById("skill-grid");
    if (!host) return;
    host.innerHTML = (data.skills || [])
      .map(function (group) {
        var items = (group.items || [])
          .map(function (item) {
            return "<li>" + esc(item) + "</li>";
          })
          .join("");
        return (
          '<div class="skill-group">' +
          '<p class="skill-category-label">' + esc(group.category) + "</p>" +
          '<ul class="chip-list">' + items + "</ul>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderNotes() {
    var host = document.getElementById("note-grid");
    if (!host) return;
    var essays = [];
    var notes = [];
    (data.notes || []).forEach(function (note) {
      if (note.href) essays.push(note);
      else notes.push(note);
    });
    var html = notes
      .map(function (note) {
        return (
          "<details>" +
          "<summary><h3>" + esc(note.title) + "</h3></summary>" +
          '<div class="collapsible-content">' + esc(note.summary) + "</div>" +
          "</details>"
        );
      })
      .join("");
    if (essays.length) {
      html +=
        "<details>" +
        "<summary><h3>Discussion Essays</h3></summary>" +
        '<div class="collapsible-content essay-list">' +
        '<p class="essay-list-intro">I discuss a topic with an LLM, revise it heavily, then ask the model to turn the discussion into a paper. These are my current thoughts, and I may not update them often.</p>' +
        essays
          .map(function (note) {
            return (
              '<article class="note-link">' +
              '<h3><a href="' + esc(note.href) + '">' + esc(note.title) + "</a></h3>" +
              "<p>" + esc(note.summary) + "</p>" +
              "</article>"
            );
          })
          .join("") +
        "</div></details>";
    }
    host.innerHTML = html;
  }

  function renderHaikus() {
    var host = document.getElementById("haiku-list");
    if (!host) return;
    host.innerHTML = (data.haikus || [])
      .map(function (haiku) {
        var lines = (haiku.lines || [])
          .map(function (line) {
            return "<span>" + esc(line) + "</span>";
          })
          .join("");
        var meta = [haiku.author, haiku.date].filter(Boolean).map(esc).join(" &middot; ");
        var author = meta
          ? '<p class="haiku-author">' + meta + "</p>"
          : "";
        return '<article class="haiku">' + lines + author + "</article>";
      })
      .join("");
  }

  function renderProjects() {
    var host = document.getElementById("project-list");
    if (!host) return;
    host.innerHTML = (data.projects || [])
      .map(function (project) {
        var meta = [project.category, project.status, project.year]
          .filter(Boolean)
          .map(esc)
          .join(" &middot; ");

        var href = project.link;
        var external = href && /^https?:\/\//i.test(href);
        var title = href
          ? external
            ? '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(project.title) + "</a>"
            : '<a href="' + esc(href) + '">' + esc(project.title) + "</a>"
          : esc(project.title);

        return (
          '<article class="project">' +
          "<h3>" + title + "</h3>" +
          '<p class="project-meta">' + meta + "</p>" +
          "<p>" + esc(project.summary) + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function setYear() {
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderFocus();
    renderExperience();
    renderCertifications();
    renderSkills();
    renderNotes();
    renderHaikus();
    renderProjects();
    setYear();
  });
})();

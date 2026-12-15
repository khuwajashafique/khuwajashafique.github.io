---
layout: single
title: "CV"
permalink: /cv/
redirect_from:
  - /resume
author_profile: false
---

{% include base_path %}
{% assign cv_pdf = site.static_files | where: "path", "/files/cv.pdf" | first %}
{% assign cv_tex = site.static_files | where: "path", "/files/cv.tex" | first %}

<p class="cv-actions">
  <a class="pf-btn" href="{{ base_path }}/files/cv.pdf" download="Khuwaja-Shafique-Ahmed-CV.pdf"><i class="fa-solid fa-download" aria-hidden="true"></i> Download CV (PDF)</a>
  <a class="pf-link" href="{{ base_path }}/files/cv.pdf" target="_blank" rel="noopener">Open in a new tab</a>
  {% if cv_tex %}<a class="pf-link" href="{{ base_path }}/files/cv.tex" download>LaTeX source (.tex)</a>{% endif %}
</p>

<div class="cv-preview">
  <object data="{{ base_path }}/files/cv.pdf#view=FitH&toolbar=0" type="application/pdf" aria-label="Preview of my CV">
    <p>Your browser cannot show the PDF here. <a href="{{ base_path }}/files/cv.pdf">Download the CV (PDF)</a>.</p>
  </object>
</div>

{% if cv_tex %}
## LaTeX source
The CV is written in LaTeX. You are welcome to reuse the source as a template: [download `cv.tex`]({{ base_path }}/files/cv.tex).
{% endif %}

---
layout: archive
title: "CV"
permalink: /cv/
author_profile: false
redirect_from:
  - /resume
---

{% include base_path %}

{% assign cv_file = site.static_files | where: "path", "/files/cv.pdf" | first %}
{% if cv_file %}
<p><a href="{{ base_path }}/files/cv.pdf">Download my CV as a PDF</a></p>
{% endif %}

Education
======
* PhD in Science, Technology, and Innovation Policy (in progress), Mehran University Institute of Science, Technology and Development, Mehran University of Engineering and Technology, Jamshoro
* MPhil in Public Policy, Pakistan Institute of Development Economics (PIDE), Islamabad
* MA in Public Policy (First Class), University of Karachi

{% if site.publications.size > 0 %}
Publications
======
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
{% endif %}

{% if site.talks.size > 0 %}
Talks
======
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>
{% endif %}

Teaching
======
  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

Skills
======
* Python and R for data analysis and modeling (in development)
* Writing in English and Sindhi

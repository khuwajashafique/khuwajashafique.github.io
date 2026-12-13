---
layout: page
title: Work
permalink: /work/
description: Projects and teaching by Khuwaja Shafique Ahmed.
---
## Projects

<ul class="projects">
{% for project in site.data.projects %}
  <li>
    <h3>{{ project.title }}</h3>
    {% if project.status %}<p class="meta"><span class="status">{{ project.status }}</span></p>{% endif %}
    <p>{{ project.description }}</p>
    {% if project.links %}
    <p class="project-links">{% for link in project.links %}<a href="{{ link.url }}">{{ link.label }}</a>{% unless forloop.last %} {% endunless %}{% endfor %}</p>
    {% endif %}
  </li>
{% endfor %}
</ul>

## Teaching

I teach MBA students. Courses taught:

- Strategic Management
- Entrepreneurial Marketing

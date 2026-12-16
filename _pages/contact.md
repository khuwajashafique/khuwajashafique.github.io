---
layout: single
title: "Contact"
permalink: /contact/
author_profile: false
---

{% include base_path %}
{% assign a = site.author %}

You are welcome to reach me by email or through any of the profiles below.

<div class="pf-card" style="max-width: 36rem;">
  <p class="pf-card__label" style="border-top: 0; padding-top: 0;">Email</p>
  <ul class="pf-card__links">
    {% if a.email %}<li><a href="mailto:{{ a.email }}"><i class="far fa-fw fa-envelope" aria-hidden="true"></i>{{ a.email }}</a></li>{% endif %}
    {% if a.email_alt %}<li><a href="mailto:{{ a.email_alt }}"><i class="far fa-fw fa-envelope" aria-hidden="true"></i>{{ a.email_alt }}</a></li>{% endif %}
  </ul>

  <p class="pf-card__label">Profiles and social media</p>
  <ul class="pf-card__links">
    {% if a.googlescholar %}<li><a href="{{ a.googlescholar }}"><i class="fa-solid fa-fw fa-graduation-cap" aria-hidden="true"></i>Google Scholar</a></li>{% endif %}
    {% if a.linkedin %}<li><a href="https://www.linkedin.com/in/{{ a.linkedin }}"><i class="fa-brands fa-fw fa-linkedin" aria-hidden="true"></i>LinkedIn <code>{{ a.linkedin }}</code></a></li>{% endif %}
    {% if a.github %}<li><a href="https://github.com/{{ a.github }}"><i class="fa-brands fa-fw fa-github" aria-hidden="true"></i>GitHub <code>{{ a.github }}</code></a></li>{% endif %}
    {% if a.bluesky %}<li><a href="https://bsky.app/profile/{{ a.bluesky }}"><i class="fa-brands fa-fw fa-bluesky" aria-hidden="true"></i>Bluesky <code>{{ a.bluesky }}</code></a></li>{% endif %}
    {% if a.twitter %}<li><a href="https://x.com/{{ a.twitter | remove: '@' }}"><i class="fa-brands fa-fw fa-x-twitter" aria-hidden="true"></i>X <code>{{ a.twitter | remove: '@' }}</code></a></li>{% endif %}
    {% if a.facebook %}<li><a href="{% if a.facebook contains 'http' %}{{ a.facebook }}{% else %}https://www.facebook.com/{{ a.facebook }}{% endif %}"><i class="fa-brands fa-fw fa-facebook" aria-hidden="true"></i>Facebook</a></li>{% endif %}
    {% if a.youtube %}<li><a href="{% if a.youtube contains 'http' %}{{ a.youtube }}{% else %}https://www.youtube.com/@{{ a.youtube }}{% endif %}"><i class="fa-brands fa-fw fa-youtube" aria-hidden="true"></i>YouTube <code>{{ a.youtube }}</code></a></li>{% endif %}
  </ul>
</div>

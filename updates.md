---
layout: page
title: Updates
permalink: /updates/
description: News and short notes from Khuwaja Shafique Ahmed.
---
<ul class="entries">
{% for u in site.data.updates %}
  <li><span class="entry-date">{{ u.date }}</span><span class="entry-text">{{ u.text | markdownify | remove: '<p>' | remove: '</p>' }}</span></li>
{% endfor %}
</ul>

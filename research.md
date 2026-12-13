---
layout: page
title: Research
permalink: /research/
description: Research areas and publications of Khuwaja Shafique Ahmed on industrial policy, clean technology, game theory and technology diffusion.
---
My research asks how industrial policy and innovation systems can support sustainable development in emerging economies. It brings together industrial policy, clean technology, game theory and technology diffusion.

## Research areas

### Political economy of fusion energy
This area looks at how governments, public laboratories and firms position themselves around fusion energy, who bears the cost and who captures the benefit, and what this implies for public investment and governance.

### Net-zero strategies and industrial policy
This area looks at how national net-zero commitments connect to industrial strategy, and what that means for latecomer economies that need to decarbonize and industrialize at the same time.

### Open science and Industry 5.0
This area looks at the role of open science in the move toward Industry 5.0, with attention to who can take part and on what terms.

### Game theory and technology diffusion
This area uses game-theoretic reasoning to study strategic interaction among governments, firms and adopters as clean technologies spread.

{% assign published = site.data.publications | where: "status", "published" %}
{% assign review = site.data.publications | where: "status", "under_review" %}
{% assign prep = site.data.publications | where: "status", "in_preparation" %}

## Publications

{% if published.size > 0 %}
<div class="refs">
{% for pub in published %}
{% include citation.html pub=pub %}
{% endfor %}
</div>
{% else %}
Peer-reviewed publications will be listed here.
{% endif %}

{% if review.size > 0 or prep.size > 0 %}
## Working papers

<div class="refs">
{% for pub in review %}
{% include citation.html pub=pub %}
{% endfor %}
{% for pub in prep %}
{% include citation.html pub=pub %}
{% endfor %}
</div>
{% endif %}

## Code and data

Code for empirical projects is published on [GitHub](https://github.com/khuwajashafique). See the [Work page]({{ '/work/' | relative_url }}) for current projects.

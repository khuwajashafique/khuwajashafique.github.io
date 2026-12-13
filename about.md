---
layout: page
title: About
permalink: /about/
description: About Khuwaja Shafique Ahmed, a PhD candidate in science, technology and innovation policy at Mehran University of Engineering and Technology.
---
I am a PhD candidate in Science, Technology, and Innovation Policy at the {{ site.data.profile.affiliation }}. My academic interests lie at the intersection of industrial policy, clean technology, game theory and technology diffusion, with a focus on sustainable development and innovation in emerging economies.

My path in academia has been driven by one question: how can public policy and innovation systems support social progress? I write in English and Sindhi.

## Education

- **PhD, Science, Technology, and Innovation Policy** (in progress). Mehran University Institute of Science, Technology and Development, Mehran University of Engineering and Technology, Jamshoro.
- **MPhil, Public Policy.** Pakistan Institute of Development Economics (PIDE), Islamabad.
- **MA, Public Policy** (First Class). University of Karachi.

## Teaching

I teach MBA students in Strategic Management and Entrepreneurial Marketing.

## Methods and tools

I am developing my skills in Python and R and apply them to data analysis and modeling in research.

## Beyond research

Hiking, long drives, books and films, and conversations with people from different backgrounds.

## Contact

Email: [{{ site.data.profile.email }}](mailto:{{ site.data.profile.email }})
{% for link in site.data.profile.links %}
- [{{ link.label }}]({{ link.url }})
{%- endfor %}

{% assign cv = site.static_files | where: "path", "/assets/cv.pdf" | first %}
{% if cv %}
[Download my CV (PDF)]({{ '/assets/cv.pdf' | relative_url }})
{% endif %}

#!/usr/bin/env python3
"""One-off fix (2026-11-30): five templates had a mobile menu button (☰) with no
code behind it. Adds open-state CSS and a small script to each."""
import re

TEMPLATES = {
    # template: (panel background, text colour)
    'yoga-pilates-studio': ('rgba(250,247,241,.98)', 'inherit'),
    'group-fitness-studio': ('rgba(246,242,233,.98)', 'inherit'),
    'independent-dance-school': ('rgba(246,240,230,.98)', 'inherit'),
    'open-air-gym': ('var(--black)', '#fff'),
    'public-golf-club': ('rgba(244,240,229,.98)', 'inherit'),
}

CSS = ('@media(max-width:860px){{.nav.menu-open .links{{display:flex;position:absolute;top:100%;left:0;right:0;'
       'flex-direction:column;gap:0;margin:0;padding:6px 20px 14px;background:{bg};color:{fg};'
       'box-shadow:0 14px 28px rgba(0,0,0,.14)}}.nav.menu-open .links a{{padding:13px 0;'
       'border-top:1px solid rgba(127,127,127,.22)}}.menu{{cursor:pointer;min-width:44px;min-height:44px}}}}')

JS = ("(function(){var h=document.querySelector('header.nav'),b=h&&h.querySelector('.menu');if(!b)return;"
      "b.setAttribute('aria-expanded','false');function set(o){h.classList.toggle('menu-open',o);"
      "b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu');"
      "b.textContent=o?'\\u2715':'\\u2630'}b.addEventListener('click',function(){set(!h.classList.contains('menu-open'))});"
      "h.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){set(false)})})})();")

for tid, (bg, fg) in TEMPLATES.items():
    path = f'templates/{tid}/template.html'
    s = open(path, encoding='utf-8').read()
    if 'menu-open' in s:
        print(tid, 'already fixed'); continue
    i = s.rindex('</style>')
    s = s[:i] + CSS.format(bg=bg, fg=fg) + s[i:]
    i = s.rindex('</body>')
    s = s[:i] + '<script>' + JS + '</script>' + s[i:]
    open(path, 'w', encoding='utf-8').write(s)
    print(tid, 'fixed')

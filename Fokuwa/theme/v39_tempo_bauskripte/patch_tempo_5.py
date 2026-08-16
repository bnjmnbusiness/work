"""v39 Tempo Handy, Runde 3c (26.09.2026): Horizon-Produktkarten (Warenkorbseite, Suche, allgemeine Kollektion)
rechneten die Bildbreite am Handy immer mit 100vw, obwohl die Liste dort 2 Spalten zeigt. Warenkorbseite live:
138 + 124 + 77 KB fuer drei Kartenbilder in 832 px. Aufruf: python patch_tempo_5.py <theme-ordner>"""
import io
import sys

T = sys.argv[1]
P = f'{T}/snippets/card-gallery.liquid'
s = io.open(P, encoding='utf-8', newline='').read()
alt = """  elsif section.settings.columns and section.settings.layout_type != 'editorial'
    assign viewport_width = 100.0 | divided_by: section.settings.columns
    assign sizes_attribute = '(min-width: 750px) [viewport_width]vw, 100vw' | replace: '[viewport_width]', viewport_width
    assign image_sizes = sizes_attribute | strip
  endif"""
neu = """  elsif section.settings.columns and section.settings.layout_type != 'editorial'
    assign viewport_width = 100.0 | divided_by: section.settings.columns
    # Tempo Handy (26.09.2026): am Handy die Spaltenzahl der Liste beachten (mobile_columns), statt immer 100vw.
    assign mobile_width = 100
    if section.settings.mobile_columns == '2' or section.settings.mobile_columns == 2
      assign mobile_width = 50
    endif
    assign sizes_attribute = '(min-width: 750px) [viewport_width]vw, [mobile_width]vw' | replace: '[viewport_width]', viewport_width | replace: '[mobile_width]', mobile_width
    assign image_sizes = sizes_attribute | strip
  endif"""
if s.count(alt) != 1:
    raise SystemExit(f'{s.count(alt)}x gefunden')
io.open(P, 'w', encoding='utf-8', newline='').write(s.replace(alt, neu))
print('ok card-gallery.liquid')

"""Ganzes Theme als ZIP fuer themeCreate: die acht Ordner auf oberster Ebene. Aufruf: python zip_bauen.py <basis> <ziel.zip>"""
import os
import sys
import zipfile

basis, ziel = sys.argv[1], sys.argv[2]
n = 0
with zipfile.ZipFile(ziel, 'w', zipfile.ZIP_DEFLATED) as z:
    for ordner in ('assets', 'blocks', 'config', 'layout', 'locales', 'sections', 'snippets', 'templates'):
        for wurzel, _, dateien in os.walk(os.path.join(basis, ordner)):
            for d in sorted(dateien):
                p = os.path.join(wurzel, d)
                arc = os.path.relpath(p, basis).replace(os.sep, '/')
                z.write(p, arc)
                n += 1
print(n, 'Dateien', os.path.getsize(ziel), 'Bytes')
with zipfile.ZipFile(ziel) as z:
    print(z.namelist()[:3])

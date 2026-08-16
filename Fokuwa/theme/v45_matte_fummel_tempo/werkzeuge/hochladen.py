"""Staged Upload an Googles Speicher (von stagedUploadsCreate). Aufruf: python hochladen.py <ziel.json> <datei>
ziel.json = {"url": ..., "parameters": [{"name": ..., "value": ...}, ...]}"""
import json
import sys

import requests

ziel = json.load(open(sys.argv[1], encoding='utf-8'))
datei = sys.argv[2]
felder = [(p['name'], (None, p['value'])) for p in ziel['parameters']]
felder.append(('file', (datei.split('/')[-1].split('\\')[-1], open(datei, 'rb'), 'application/zip')))
r = requests.post(ziel['url'], files=felder, timeout=300)
print(r.status_code)
print(r.text[:500])

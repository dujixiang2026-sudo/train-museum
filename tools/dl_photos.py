#!/usr/bin/env python3
import json, subprocess, os, sys
picks = json.load(open('data/photo-picks.json', encoding='utf-8'))
for pid, p in picks.items():
    out = f'assets/photos/{pid}.jpg'
    if os.path.exists(out):
        continue
    tmp = f'/tmp/{pid}_photo'
    r = subprocess.run(['curl', '-sL', '-m', '90', '-o', tmp, p['url']])
    if r.returncode or not os.path.exists(tmp) or os.path.getsize(tmp) < 10000:
        print('FAIL', pid); continue
    subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '--resampleWidth', '1280', tmp, '--out', out],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print('OK', pid, os.path.getsize(out) // 1024, 'KB')

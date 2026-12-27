#!/usr/bin/env python3
"""通过中文/英文维基百科条目首图获取真实车辆照片（不依赖 Commons 搜索），
再向 Commons 查询该文件的作者与许可，下载 1200px 缩略图。"""
import json, time, urllib.parse, urllib.request, os, sys, re

OUT = 'assets/photos'
META = 'data/photos.json'
UA = 'TrainMuseumBuilder/1.0 (personal project; contact via GitHub dujixiang2026-sudo)'

# 每个条目尝试的维基百科标题（zh 优先，再 en），以及兜底的 Commons 文件名关键词
TITLES = {
 'qj': ['前进型蒸汽机车', 'China Railways QJ'],
 'js': ['建设型蒸汽机车', 'China Railways JS'],
 'rm': ['人民型蒸汽机车', 'China Railways RM'],
 'sy': ['上游型蒸汽机车', 'China Railways SY'],
 'yj': ['跃进型蒸汽机车', 'China Railways YJ'],
 'jf': ['解放型蒸汽机车', 'China Railways JF'],
 'sl': ['胜利型蒸汽机车', 'China Railways SL'],
 'kd': ['KD7型蒸汽机车', 'China Railways KD7'],
 'fd': ['FD型蒸汽机车', 'China Railways FD'],
 'df1': ['东风1型柴油机车', 'DF1 diesel locomotive', 'China Railways DF1'],
 'df2': ['东风2型柴油机车', 'China Railways DF2'],
 'df3': ['东风3型柴油机车', 'China Railways DF3'],
 'df4': ['东风4型柴油机车', 'China Railways DF4'],
 'df4b': ['东风4B型柴油机车', 'China Railways DF4B'],
 'df4c': ['东风4C型柴油机车', 'China Railways DF4C'],
 'df4d': ['东风4D型柴油机车', 'China Railways DF4D'],
 'df5': ['东风5型柴油机车', 'China Railways DF5'],
 'df7': ['东风7型柴油机车', 'China Railways DF7'],
 'df8': ['东风8型柴油机车', 'China Railways DF8'],
 'df8b': ['东风8B型柴油机车', 'China Railways DF8B'],
 'df11': ['东风11型柴油机车', 'China Railways DF11'],
 'df11g': ['东风11G型柴油机车', 'China Railways DF11G'],
 'df12': ['东风12型柴油机车', 'China Railways DF12'],
 'dfh': ['东方红1型柴油机车', '东方红系列柴油机车', 'DFH diesel locomotive'],
 'bj': ['北京型柴油机车', 'Beijing (locomotive)'],
 'ny': ['NY7型柴油机车', 'China Railways NY7'],
 'nd': ['ND5型柴油机车', 'China Railways ND5'],
 'nj2': ['NJ2型柴油机车', 'China Railways NJ2'],
 'ss1': ['韶山1型电力机车', 'China Railways SS1'],
 'ss2': ['韶山2型电力机车', 'China Railways SS2'],
 'ss3': ['韶山3型电力机车', 'China Railways SS3'],
 'ss4': ['韶山4型电力机车', 'China Railways SS4'],
 'ss5': ['韶山5型电力机车', 'China Railways SS5'],
 'ss6': ['韶山6型电力机车', 'China Railways SS6'],
 'ss7': ['韶山7型电力机车', 'China Railways SS7'],
 'ss7e': ['韶山7E型电力机车', 'China Railways SS7E'],
 'ss8': ['韶山8型电力机车', 'China Railways SS8'],
 'ss9': ['韶山9型电力机车', 'China Railways SS9'],
 'hxd1': ['和谐1型电力机车', 'HXD1'],
 'hxd1b': ['和谐1B型电力机车', 'HXD1B'],
 'hxd1c': ['和谐1C型电力机车', 'HXD1C'],
 'hxd1d': ['和谐1D型电力机车', 'HXD1D'],
 'hxd2': ['和谐2型电力机车', 'HXD2'],
 'hxd2b': ['和谐2B型电力机车', 'HXD2B'],
 'hxd2c': ['和谐2C型电力机车', 'HXD2C'],
 'hxd3': ['和谐3型电力机车', 'HXD3'],
 'hxd3b': ['和谐3B型电力机车', 'HXD3B'],
 'hxd3c': ['和谐3C型电力机车', 'HXD3C'],
 'hxd3d': ['和谐3D型电力机车', 'HXD3D'],
 'crh1': ['CRH1', 'China Railways CRH1'],
 'crh2': ['CRH2', 'China Railways CRH2'],
 'crh3': ['CRH3', 'China Railways CRH3'],
 'crh5': ['CRH5', 'China Railways CRH5'],
 'crh6': ['CRH6', 'China Railways CRH6'],
 'crh380a': ['CRH380A', 'China Railways CRH380A'],
 'crh380b': ['CRH380B', 'China Railways CRH380B'],
 'crh380c': ['CRH380C', 'China Railways CRH380CL'],
 'crh380d': ['CRH380D', 'China Railways CRH380D'],
 'cr400af': ['CR400AF', 'China Railways CR400AF'],
 'cr400bf': ['CR400BF', 'China Railways CR400BF'],
 'cr400af-a': ['CR400AF-A', 'China Railways CR400AF'],
 'cr400af-b': ['CR400AF-B', 'China Railways CR400BF'],
 'cr300af': ['CR300AF', 'China Railways CR300AF'],
 'cr300bf': ['CR300BF', 'China Railways CR300BF'],
 'cr200j': ['CR200J', 'China Railways CR200J'],
 'cr450': ['CR450', 'China Railways CR450'],
 'cit': ['CIT400', '高速综合检测列车', 'CRH380AJ'],
 'sh-maglev': ['上海磁浮示范运营线', 'Shanghai maglev train'],
 'maglev-600': ['时速600公里高速磁浮交通系统', 'High-speed maglev'],
 'cs-maglev': ['长沙磁浮快线', 'Changsha Maglev'],
 'bj-maglev': ['北京地铁S1线', 'Beijing Subway S1 line'],
 'metro-a': ['上海地铁01A01型电动列车', 'Shanghai Metro'],
 'metro-b': ['北京地铁DKZ4型电动车组', 'Beijing Subway'],
 'metro-dk': ['北京地铁DK3型电动车组', '北京地铁DK2型电动车组'],
 'metro-lim': ['广州地铁4号线', 'Guangzhou Metro Line 4'],
 'metro-d': ['温州轨道交通S1线', 'Wenzhou Rail Transit'],
 'coach-21': ['中国铁路21型客车', 'China Railway 21'],
 'coach-22': ['中国铁路22型客车', 'China Railway 22'],
 'coach-25g': ['中国铁路25G型客车', 'China Railway 25G'],
 'coach-25k': ['中国铁路25K型客车', 'China Railway 25K'],
 'coach-25t': ['中国铁路25T型客车', 'China Railway 25T'],
 'c64': ['C64型敞车', 'China Railway C64'],
 'c70': ['C70型敞车', 'China Railway C70'],
 'c80': ['C80型敞车', 'China Railway C80'],
 'p70': ['P70型棚车', 'China Railway P70'],
 'g70': ['G70型罐车', 'China Railway G70'],
 'nx70': ['NX70型平车', 'China Railway NX70'],
 'x70': ['X70型集装箱平车', 'China Railway X70'],
}

def get(url, params):
    q = urllib.parse.urlencode(params)
    req = urllib.request.Request(url + '?' + q, headers={'User-Agent': UA})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.loads(r.read().decode('utf-8'))
        except Exception as e:
            print('  retry', attempt, e, file=sys.stderr)
            time.sleep(3 + attempt * 3)
    return None

def wiki_image(lang, title):
    d = get(f'https://{lang}.wikipedia.org/w/api.php', {'action': 'query', 'titles': title, 'redirects': 1,
          'prop': 'pageimages', 'piprop': 'thumbnail|name', 'pithumbsize': 1200, 'format': 'json'})
    if not d or 'query' not in d:
        return None
    for p in d['query']['pages'].values():
        if 'missing' in p or 'thumbnail' not in p:
            return None
        return {'name': p['pageimage'], 'thumb': p['thumbnail']['source']}
    return None

def commons_info(fname):
    d = get('https://commons.wikimedia.org/w/api.php', {'action': 'query', 'titles': 'File:' + fname,
            'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size', 'iiurlwidth': 1200, 'format': 'json'})
    if not d or 'query' not in d:
        return None
    for p in d['query']['pages'].values():
        if 'imageinfo' not in p:
            return None
        ii = p['imageinfo'][0]
        md = ii.get('extmetadata', {})
        art = re.sub('<[^>]+>', '', md.get('Artist', {}).get('value', '')).strip() or '未知作者'
        lic = md.get('LicenseShortName', {}).get('value', '') or '未知许可'
        return {'thumb': ii.get('thumburl', ii['url']), 'page': ii.get('descriptionurl', ''),
                'artist': art[:80], 'license': lic}
    return None

def download(url, path):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as r, open(path, 'wb') as f:
        f.write(r.read())

def main(only=None):
    meta = json.load(open(META, encoding='utf-8')) if os.path.exists(META) else {}
    for pid, titles in TITLES.items():
        if only and pid not in only:
            continue
        if meta.get(pid, {}).get('file'):
            continue
        print(pid, titles[0], flush=True)
        got = None
        for lang in ['zh', 'en']:
            for t in titles:
                w = wiki_image(lang, t)
                if w and not re.search(r'\.(svg|gif|tif)$', w['name'], re.I):
                    got = w
                    break
                time.sleep(0.6)
            if got:
                break
        if not got:
            meta[pid] = {'file': '', 'title': '', 'page': '', 'artist': '', 'license': ''}
            print('  NOT FOUND', flush=True)
            continue
        inf = commons_info(got['name']) or {'thumb': got['thumb'], 'page': '', 'artist': '未知作者', 'license': '见维基百科'}
        path = f'{OUT}/{pid}.jpg'
        try:
            download(inf['thumb'], path)
        except Exception as e:
            print('  DL FAIL', e, flush=True)
            meta[pid] = {'file': '', 'title': got['name'], 'page': inf['page'], 'artist': inf['artist'], 'license': inf['license']}
            continue
        meta[pid] = {'file': f'assets/photos/{pid}.jpg', 'title': got['name'], 'page': inf['page'],
                     'artist': inf['artist'], 'license': inf['license']}
        print('  OK', got['name'], '|', inf['artist'], '|', inf['license'], flush=True)
        json.dump(meta, open(META, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        time.sleep(0.8)
    print('DONE', sum(1 for v in meta.values() if v.get('file')), '/', len(meta))

if __name__ == '__main__':
    main(set(sys.argv[1:]) or None)

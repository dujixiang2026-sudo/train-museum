# 中国列车博物馆 · China Train Museum

一个纯静态的线上列车博物馆，收录中国铁路 88 个代表性车辆系列，分为八个展厅：

| 展厅 | 数量 | 示例 |
|---|---|---|
| 蒸汽机车 | 9 | 前进、建设、人民、上游、跃进、解放、胜利、KD7、FD |
| 内燃机车 | 19 | 东风 1–12 系列、东方红、北京型、NY / ND / NJ2 进口型 |
| 电力机车 | 21 | 韶山 1–9 系列、和谐 1 / 2 / 3 全系列 |
| 动车组 | 18 | CRH1–CRH6、CRH380 系列、CR400 / CR300 / CR200J、CR450、检测列车 |
| 磁浮列车 | 4 | 上海磁浮、时速 600 公里高速磁浮、长沙磁浮、北京 S1 线 |
| 城市轨道 | 5 | A / B / D 型地铁、北京 DK 型、直线电机地铁 |
| 铁路客车 | 5 | 21 / 22 / 25G / 25K / 25T 型 |
| 铁路货车 | 7 | C64 / C70 / C80 敞车、P70 棚车、G70 罐车、NX70 / X70 平车 |

每件展品包含：实车照片、工业博物馆风格的展示效果图（AI 生成）、投产年份、制造单位、最高速度、功率、轴式 / 车型、涂装特征与简介，并提供按年代参观的时间轴视图与全文搜索。

## 本地预览

```bash
python3 -m http.server 8080
# 打开 http://localhost:8080
```

## 目录结构

```
index.html              页面（原生 HTML / CSS / JS，无依赖）
data/steam-diesel.js    蒸汽 + 内燃机车数据
data/electric-emu.js    电力机车 + 动车组数据
data/others.js          磁浮 + 地铁 + 客车 + 货车数据
data/credits.js         实车照片来源与作者署名
assets/photos/<id>.jpg  实车照片（1100px 宽）
assets/models/<id>.jpg  展示效果图（1280px 宽）
tools/                  照片 / 效果图下载与压缩脚本
```

## 新增展品

1. 在对应 `data/*.js` 中按现有格式追加一条记录（id、cat、name、code、year、maker、speed、power、models、livery、desc）。
2. 放入 `assets/photos/<id>.jpg` 与 `assets/models/<id>.jpg`。
3. 在 `data/credits.js` 中补充 `<id>: { url, src, author }`。

## 版权说明

实车照片来源于网络公开资料，版权归原作者或版权方所有；本站为非营利科普项目，若涉及版权问题请通过 Issue 联系，确认后将及时删除或更正署名。效果图由 AI 生成，仅供展陈欣赏。

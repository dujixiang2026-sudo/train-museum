// 列车博物馆 · 车型数据（三）磁悬浮 / 城市轨道 / 客车 / 货车
window.TRAINS = window.TRAINS || [];
window.TRAINS.push(

// ================= 磁悬浮 =================
{ id:'sh-maglev', cat:'maglev', name:'上海磁浮列车', code:'SH-Maglev', year:'2002', maker:'德国西门子、蒂森克虏伯（Transrapid 08）',
  speed:'430 km/h', power:'—', models:'常导电磁悬浮（EMS）；5 节编组；上海龙阳路—浦东机场线',
  livery:'白色车身，配深蓝色和青色腰线，车头为极尖锐的楔形流线型，无车轮，悬浮在轨道上，侧面有“磁浮”字样',
  photo:'Shanghai maglev train',
  desc:'世界上第一条商业运营的高速磁悬浮线路，2002 年 12 月开通，采用德国 Transrapid 技术，最高运营速度 430 km/h，全长约 30 公里，连接龙阳路与浦东机场。' },

{ id:'maglev-600', cat:'maglev', name:'时速 600 公里高速磁浮', code:'HSMS-600', year:'2021', maker:'中车青岛四方机车车辆股份有限公司',
  speed:'600 km/h', power:'—', models:'常导电磁悬浮；6 辆编组；中国自主研发',
  livery:'银白色车身，配蓝色渐变腰线，车头为超长低矮的流线型，侧面有“时速600公里高速磁浮”字样',
  photo:'600 km/h high speed maglev Qingdao',
  desc:'中国自主研发的时速 600 公里高速磁浮交通系统，2021 年在青岛下线，是目前地面速度最快的交通工具之一，代表中国在磁浮领域的技术水平。' },

{ id:'cs-maglev', cat:'maglev', name:'长沙磁浮快线列车', code:'CS-Maglev', year:'2016', maker:'中车株洲电力机车有限公司',
  speed:'100 km/h', power:'—', models:'中低速磁浮；3 辆编组；长沙磁浮快线',
  livery:'白色车身，配红色和灰色腰线，车头为圆润的短流线型，无车轮，侧面有“长沙磁浮”字样',
  photo:'Changsha maglev train',
  desc:'中国首条自主研发的中低速磁浮商业运营线路，2016 年 5 月开通，连接长沙火车南站与黄花机场，最高速度 100 km/h。' },

{ id:'bj-maglev', cat:'maglev', name:'北京 S1 线磁浮列车', code:'BJ-S1', year:'2017', maker:'中车唐山机车车辆有限公司',
  speed:'100 km/h', power:'—', models:'中低速磁浮；北京 S1 线（门头沟线）',
  livery:'白色车身，配红色和灰色腰线，车头为圆润的流线型，侧面有“北京磁浮”字样',
  photo:'Beijing S1 maglev train',
  desc:'北京首条中低速磁浮线路，2017 年 12 月开通，连接石门营与金安桥，最高速度 100 km/h，列車由唐山轨道客车公司制造。' },

// ================= 城市轨道 =================
{ id:'metro-a', cat:'metro', name:'A 型地铁列车', code:'Metro-A', year:'1993', maker:'中车四方、中车长客、中车浦镇、上海阿尔斯通等',
  speed:'80 km/h', power:'—', models:'A 型车；车体宽 3.0 米，载客量大；上海、广州、深圳、南京等城市采用',
  livery:'银白色车身，配城市轨道线路色腰线，车头为略带弧度的流线型，车体宽大，侧面有地铁线路标识',
  photo:'Shanghai Metro Line 1 train',
  desc:'中国地铁的主流车型之一，车体宽 3.0 米、每节定员约 300 人，适用于大客流的干线线路，上海地铁 1 号线于 1993 年开通，是中国大陆首条采用 A 型车的地铁线路。' },

{ id:'metro-b', cat:'metro', name:'B 型地铁列车', code:'Metro-B', year:'1969', maker:'中车长客、中车浦镇、中车四方、北京地铁车辆厂等',
  speed:'80 km/h', power:'—', models:'B 型车；车体宽 2.8 米；北京、成都、西安等城市采用',
  livery:'银白色车身，配线路色腰线，车头为方盒形略带弧度，侧面有地铁线路标识',
  photo:'Beijing Metro train',
  desc:'中国地铁中运用最广泛的车型，车体宽 2.8 米，适用于中等客流线路。北京地铁 1969 年开通时即采用 B 型车，如今全国大多数城市的地铁均以 B 型车为主。' },

{ id:'metro-dk', cat:'metro', name:'北京 DK 型地铁列车', code:'DK', year:'1967', maker:'北京地铁车辆厂（长春客车厂协作）',
  speed:'70 km/h', power:'—', models:'DK1、DK2、DK3、DK8、DK16 等多代车型；北京地铁早期用车',
  livery:'米黄色车身，配绿色和奶油色腰线，车头为方盒形，圆形前照灯，老式地铁列车风格',
  photo:'Beijing Subway DK train',
  desc:'中国最早的国产地铁列车系列，从 1967 年的 DK1 型起，陆续发展出 DK2、DK3、DK8、DK16 等多代车型，伴随北京地铁走过半个多世纪。' },

{ id:'metro-lim', cat:'metro', name:'直线电机地铁列车', code:'LIM Metro', year:'2005', maker:'中车四方（与日本合作）',
  speed:'90 km/h', power:'—', models:'直线电机牵引（LIM）；广州地铁 4 号线、5 号线，北京首都机场线等',
  livery:'银白色车身，配蓝绿色腰线，车头为圆润的流线型，车体较低矮，侧面有线路标识',
  photo:'Guangzhou Metro Line 4 train',
  desc:'采用直线电机牵引的地铁列车，车体低矮、转弯半径小，适合线路陡坡多、半径小的城市。2005 年广州地铁 4 号线开通，是中国大陆首条直线电机地铁线路。' },

{ id:'metro-d', cat:'metro', name:'市域 D 型列车', code:'Metro-D', year:'2019', maker:'中车四方、中车浦镇、中车长客',
  speed:'120～160 km/h', power:'—', models:'市域 D 型车；温州 S1 线、台州 S1 线、上海机场联络线等',
  livery:'银白色车身，配线路色腰线，车头为流线型，车体宽度介于地铁与动车组之间，侧面有市域铁路标识',
  photo:'Wenzhou Metro S1 train',
  desc:'介于地铁与干线铁路之间的市域快轨车型，最高速度 120～160 km/h，2019 年温州 S1 线开通时首次运用，适用于大城市与周边城镇之间的快速通勤。' },

// ================= 客车 =================
{ id:'coach-21', cat:'coach', name:'21 型客车', code:'21', year:'1955', maker:'四方机车车辆厂、大连机车车辆厂等',
  speed:'100～120 km/h', power:'—', models:'21 型硬座车、硬卧车、餐车、行李车等',
  livery:'墨绿色车身，配黄色细腰线，车顶为浅灰色，车窗较小，侧面有“21”编号与铁路路徽',
  photo:'China railway coach 21',
  desc:'中国 1950 年代自主设计的第一代主型客车，1955 年起生产，替代旧型客车，曾长期用于干线客运。' },

{ id:'coach-22', cat:'coach', name:'22 型客车', code:'22', year:'1959', maker:'四方机车车辆厂、长春客车厂、唐山机车车辆厂等',
  speed:'120 km/h', power:'—', models:'22 型硬座车、硬卧车、软卧车、餐车、行李车、邮政车等；含 23 型',
  livery:'墨绿色车身，配黄色细腰线，车顶为浅灰色，车窗较大，侧面有“22”编号与铁路路徽',
  photo:'China railway coach 22',
  desc:'中国生产量最大、运用时间最长的客车系列，1959 年起生产，包括 22 型与 23 型，直到 1990 年代仍是中国铁路客运的主力，俗称“绿皮车”。' },

{ id:'coach-25g', cat:'coach', name:'25G 型客车', code:'25G', year:'1992', maker:'长春客车厂、唐山机车车辆厂、浦镇车辆厂等',
  speed:'120 km/h', power:'—', models:'25G 型硬座车、硬卧车、软卧车、餐车、行李车等；俗称“红皮车”',
  livery:'橘红色与白色相间的车身，车顶为浅灰色，车窗较大，侧面有“25G”编号',
  photo:'China railway coach 25G',
  desc:'25 型客车系列中产量最大的型号，1992 年起大批量生产，橘红涂装被称为“红皮车”，至今仍是中国普速铁路的主力客车。' },

{ id:'coach-25k', cat:'coach', name:'25K 型客车', code:'25K', year:'1996', maker:'长春客车厂、浦镇车辆厂、唐山机车车辆厂等',
  speed:'140 km/h', power:'—', models:'25K 型硬座车、硬卧车、软卧车、餐车、行李车等；快速列车用车',
  livery:'蓝白相间的车身，配红色腰线，车顶为浅灰色，车窗宽大，侧面有“25K”编号',
  photo:'China railway coach 25K',
  desc:'为 1997 年铁路第一次大提速研制的快速客车，最高速度 140 km/h，蓝白涂装一度是中国快速列车的标志。' },

{ id:'coach-25t', cat:'coach', name:'25T 型客车', code:'25T', year:'2003', maker:'长春客车厂、浦镇车辆厂、唐山机车车辆厂等',
  speed:'160 km/h', power:'—', models:'25T 型硬座车、硬卧车、软卧车、高级软卧、餐车、行李车；含青藏高原型',
  livery:'白色车身，配蓝色和灰色腰线，车顶为浅灰色，车窗宽大，侧面有“25T”编号',
  photo:'China railway coach 25T',
  desc:'为 2004 年铁路第五次大提速研制的提速客车，最高速度 160 km/h，用于特快、直达列车；青藏高原型带有供氧与紫外线防护装置。' },

// ================= 货车 =================
{ id:'c64', cat:'freight', name:'C64 型敞车', code:'C64', year:'1990s', maker:'齐齐哈尔车辆厂、株洲车辆厂、眉山车辆厂等',
  speed:'100 km/h', power:'—', models:'C64K、C64H、C64T 等；载重 61 吨；含前代 C62A 型',
  livery:'黑色钢制敞车，车体四壁高而平直，侧面标有“C64”与载重吨位，锈迹斑驳，铁路货车风格',
  photo:'C64 gondola wagon China',
  desc:'中国铁路通用敞车的代表车型，载重 61 吨，用于装运煤炭、矿石、钢材等散装货物，是中国数量最大的铁路货车之一。' },

{ id:'c70', cat:'freight', name:'C70 型敞车', code:'C70', year:'2003', maker:'齐齐哈尔轨道交通装备公司、株洲车辆厂、眉山车辆厂等',
  speed:'100 km/h', power:'—', models:'C70、C70A、C70B 等；载重 70 吨；通用敞车',
  livery:'黑色钢制敞车，车体较 C64 更高，侧面标有“C70”与载重吨位，锈迹斑驳',
  photo:'C70 gondola wagon China',
  desc:'中国 70 吨级通用敞车，2003 年起批量生产，轴重 23 吨，逐步替代 60 吨级的 C62、C64 型，是中国当前通用敞车的主力。' },

{ id:'c80', cat:'freight', name:'C80 型敞车', code:'C80', year:'2005', maker:'齐齐哈尔轨道交通装备公司、包头北创等',
  speed:'100 km/h', power:'—', models:'C80、C80A、C80B、C80E 等；载重 80 吨；大秦线专用敞车',
  livery:'黑色或棕色钢制敞车，车体短高，两辆一组单元连挂，侧面标有“C80”，重载煤运列车风格',
  photo:'C80 gondola wagon Daqin',
  desc:'为大秦重载煤运专线研制的 80 吨级敞车，采用两辆一组的单元结构，是 2 万吨重载组合列车的核心车辆。' },

{ id:'p70', cat:'freight', name:'P70 型棚车', code:'P70', year:'2003', maker:'齐齐哈尔轨道交通装备公司、眉山车辆厂等',
  speed:'120 km/h', power:'—', models:'P70、P70K；载重 70 吨；含前代 P62、P64 型',
  livery:'橄榄绿色或灰色棚车，车体封闭，侧面有滑门与“P70”编号，铁路棚车风格',
  photo:'P70 boxcar China',
  desc:'中国 70 吨级通用棚车，用于装运怕淋晒的包装货物，2003 年起批量生产，替代 60 吨级的 P62、P64 型。' },

{ id:'g70', cat:'freight', name:'G70 型罐车', code:'G70', year:'2003', maker:'西安轨道交通装备公司、济南轨道交通装备公司等',
  speed:'100 km/h', power:'—', models:'G70、G70K；载重 70 吨；含前代 G60、G17 型',
  livery:'银色或黑色圆柱形罐体，带保温层，侧面标有“G70”与介质标识，铁路罐车风格',
  photo:'G70 tank wagon China',
  desc:'中国 70 吨级轻油罐车，2003 年起生产，用于装运汽油、柴油等石油制品，替代 60 吨级的 G60、G17 型。' },

{ id:'nx70', cat:'freight', name:'NX70 型平车', code:'NX70', year:'1998', maker:'北京二七车辆厂、哈尔滨车辆厂等',
  speed:'120 km/h', power:'—', models:'NX70、NX70A；载重 70 吨；集装箱平车与通用平车两用',
  livery:'黑色钢制平车，车体低平，侧面标有“NX70”，可装载集装箱，铁路平车风格',
  photo:'NX70 flat wagon China',
  desc:'中国 70 吨级集装箱专用平车，1998 年起生产，车体低平，便于装卸集装箱，也可装运钢材、木材等货物。' },

{ id:'x70', cat:'freight', name:'X70 型集装箱平车', code:'X70', year:'2005', maker:'齐齐哈尔轨道交通装备公司、北京二七车辆厂等',
  speed:'120 km/h', power:'—', models:'X4K、X6K、X70 等；载重 70 吨；双层集装箱车 X1K 等',
  livery:'黑色钢制平车，车体低平，侧面标有“X70”，装载多只彩色集装箱，铁路集装箱列车风格',
  photo:'X70 container wagon China',
  desc:'中国 70 吨级集装箱专用平车系列，2000 年代起批量生产，广泛用于铁路集装箱专列与中欧班列。' }

);

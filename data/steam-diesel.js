// 列车博物馆 · 车型数据（一）蒸汽机车 / 内燃机车
window.TRAINS = window.TRAINS || [];
window.TRAINS.push(

// ================= 蒸汽机车 =================
{ id:'qj', cat:'steam', name:'前进型', code:'QJ', year:'1956', maker:'大连机车车辆厂设计，大同机车厂等制造',
  speed:'80 km/h', power:'约 2980 马力', models:'轴式 1-5-1（2-10-2）；含后期改进的前进型与工建型（GJ）',
  livery:'全黑锅炉与煤水车，红色车轮，车头正面挂着巨大的红色“前进”铭牌与金属排障器，喷着白色蒸汽',
  photo:'QJ steam locomotive China',
  desc:'中国干线货运蒸汽机车的主力车型，也是中国最后一种大批量生产的蒸汽机车。1956 年由大连机车车辆厂设计试制，后主要由大同机车厂生产，直到 1988 年才停产，总产量超过 4700 台，曾在全国主要干线承担货运牵引任务。' },

{ id:'js', cat:'steam', name:'建设型', code:'JS', year:'1957', maker:'大连机车车辆厂等',
  speed:'85 km/h', power:'约 2270 马力', models:'轴式 1-4-1（2-8-2）；含建设型（JS）与工矿用建设型',
  livery:'黑色锅炉，红色轮对与红色连杆，车头前部有银色排障器，烟囱冒出白色蒸汽',
  photo:'JS steam locomotive China',
  desc:'1957 年大连机车车辆厂在解放型基础上改进设计的干线货运蒸汽机车，结构可靠、运用广泛，是 20 世纪 60～80 年代中国铁路货运的主力车型之一，总产量约 1900 台。' },

{ id:'rm', cat:'steam', name:'人民型', code:'RM', year:'1958', maker:'四方机车车辆厂等',
  speed:'110 km/h', power:'约 1900 马力', models:'轴式 1-3-1（2-6-2），客运蒸汽机车',
  livery:'墨绿色锅炉与煤水车，配金色腰线，红色车轮，车头正面有红色“人民”铭牌',
  photo:'RM steam locomotive China',
  desc:'中国最后一种、也是性能最好的客运蒸汽机车之一。1958 年由四方机车车辆厂在新胜利型基础上改进设计，构造速度 110 km/h，主要用于干线客运，总产量约 230 台。' },

{ id:'sy', cat:'steam', name:'上游型', code:'SY', year:'1960', maker:'唐山机车车辆厂等',
  speed:'80 km/h', power:'约 1500 马力', models:'轴式 1-3-1（2-6-2），工矿与调车用蒸汽机车',
  livery:'黑色锅炉与煤水车，红色车轮，侧面带白色“上游”字样铭牌，适合工矿铁路的小型机车',
  photo:'SY steam locomotive China',
  desc:'1960 年由唐山机车车辆厂设计的工矿、调车用小型蒸汽机车，结构简单、易于维护，广泛用于地方铁路、工矿企业和调车作业，总产量超过 1700 台，是中国产量第二大的蒸汽机车。' },

{ id:'yj', cat:'steam', name:'跃进型', code:'YJ', year:'1958', maker:'济南机车工厂等',
  speed:'60 km/h', power:'约 1100 马力', models:'轴式 1-3-1（2-6-2），工矿用蒸汽机车',
  livery:'黑色小型工矿蒸汽机车，红色车轮，车头带红色“跃进”铭牌，烟囱喷着蒸汽',
  photo:'YJ steam locomotive China',
  desc:'1958 年济南机车工厂在解放型基础上缩小尺寸设计的工矿用蒸汽机车，适合地方铁路与厂矿调车作业，也是中国第一种采用薄板焊接锅炉的蒸汽机车之一。' },

{ id:'jf', cat:'steam', name:'解放型', code:'JF', year:'1952', maker:'四方机车车辆厂等',
  speed:'80 km/h', power:'约 1545 马力', models:'轴式 1-4-1（2-8-2）；新中国第一台“八一号”即为该型',
  livery:'黑色锅炉，红色车轮，车头有红色“解放”铭牌，侧面有白色编号',
  photo:'JF steam locomotive China',
  desc:'1952 年四方机车车辆厂仿制成功，新中国制造的第一台干线货运蒸汽机车“八一号”即属此型，结束了中国不能自行制造机车的历史。该型车在 1950～60 年代广泛用于干线货运。' },

{ id:'sl', cat:'steam', name:'胜利型', code:'SL', year:'1956', maker:'大连机车车辆厂等',
  speed:'100 km/h', power:'约 1500 马力', models:'轴式 1-3-1（2-6-2），客运蒸汽机车',
  livery:'黑色锅炉，红色车轮，车头带红色“胜利”铭牌，煤水车上有白色编号',
  photo:'SL steam locomotive China',
  desc:'1956 年大连机车车辆厂对旧型客运蒸汽机车进行改进设计后制造的客运蒸汽机车，构造速度 100 km/h，曾是 20 世纪 50～60 年代中国干线客运的重要车型，后被人民型取代。' },

{ id:'kd', cat:'steam', name:'KD 型（进口）', code:'KD', year:'1919–1946', maker:'美国、英国等多国制造',
  speed:'约 80 km/h', power:'—', models:'含 KD6、KD7 等多种亚型；KD7 型为 1946 年美国 ALCO 制造',
  livery:'黑色锅炉，红色车轮，车头带老式铜制前照灯，侧面标有 KD7 编号，古典蒸汽机车外形',
  photo:'KD7 steam locomotive China',
  desc:'20 世纪上半叶中国从美国、英国等国进口的一系列客运蒸汽机车的统称，型号繁多。其中 KD7 型为 1946 年前后由美国 ALCO 公司制造，联合国善后救济总署援华，曾在沪宁、京广等干线担当客运。' },

{ id:'fd', cat:'steam', name:'FD 型（进口）', code:'FD', year:'1958', maker:'苏联科洛姆纳机车厂等',
  speed:'85 km/h', power:'约 3000 马力', models:'轴式 1-5-1（2-10-2）；苏联 ФД 型的出口中国型号',
  livery:'黑色大型锅炉，红色车轮与连杆，车头正面带红星和 FD 铭牌，苏联风格蒸汽机车',
  photo:'FD steam locomotive China',
  desc:'原为苏联 1930 年代设计的 ФД 型大型货运蒸汽机车，1958 年起中国从苏联进口上千台，命名为 FD 型，主要配属华北、东北等铁路局承担干线货运，是中国运用过的功率最大的蒸汽机车之一。' },

// ================= 内燃机车 =================
{ id:'df1', cat:'diesel', name:'东风型', code:'DF', year:'1958', maker:'大连机车车辆厂',
  speed:'100 km/h', power:'1800 马力', models:'原称东风 1 型（DF1）；前身为 1958 年的“巨龙”号；轴式 Co-Co',
  livery:'绿底黄带的电传动内燃机车，车头为平直的方盒形驾驶室，顶部有两组散热器百叶窗，侧面有“东风”字样',
  photo:'DF1 diesel locomotive China',
  desc:'中国第一代干线电传动内燃机车。1958 年大连机车车辆厂制成第一台“巨龙”号，后经改进定型为东风型，装用 10L207E 型柴油机，从 1960 年代起逐步替代蒸汽机车，是中国铁路牵引动力内燃化的起点。' },

{ id:'df2', cat:'diesel', name:'东风2型', code:'DF2', year:'1964', maker:'戚墅堰机车车辆厂',
  speed:'95 km/h', power:'1800 马力', models:'轴式 Co-Co；含客运型与调车型',
  livery:'绿色车身，黄色腰线，车头略呈圆弧过渡，体积比东风型略小',
  photo:'DF2 diesel locomotive China',
  desc:'1964 年戚墅堰机车车辆厂制造的干线客货运电传动内燃机车，是中国最早的由戚墅堰厂生产的电传动内燃机车，结构比东风型更为紧凑，主要配属华东地区。' },

{ id:'df3', cat:'diesel', name:'东风3型', code:'DF3', year:'1969', maker:'大连机车车辆厂',
  speed:'100 km/h', power:'1800 马力', models:'轴式 Co-Co；在东风型基础上改进',
  livery:'绿色车身，黄色腰线，车头外形与东风型相似，侧面有“东风3”字样',
  photo:'DF3 diesel locomotive China',
  desc:'大连机车车辆厂在东风型基础上改进设计而成，外形与东风型相近，主要为客运用途，与东风型一起构成 1960～70 年代中国内燃机车的主力。' },

{ id:'df4', cat:'diesel', name:'东风4型', code:'DF4', year:'1969', maker:'大连机车车辆厂等',
  speed:'100 km/h', power:'3300 马力', models:'轴式 Co-Co；含东风 4 型原型、东风 4A 型；后续发展出 4B/4C/4D',
  livery:'橙红色车身，车头为棱角分明的方盒形驾驶室，侧面有大型散热百叶窗与“东风4”字样',
  photo:'DF4 diesel locomotive China',
  desc:'中国第二代电传动内燃机车的开山之作。1969 年大连机车车辆厂制成第一台，装用 16V240Z 型柴油机，功率 3300 马力，由此衍生出 4B、4C、4D 等庞大的东风 4 系列，是中国铁路历史上产量最大、运用最广的内燃机车家族。' },

{ id:'df4b', cat:'diesel', name:'东风4B型', code:'DF4B', year:'1982', maker:'大连机车车辆厂、资阳机车厂等',
  speed:'100 km/h（货运）/ 120 km/h（客运）', power:'3300 马力', models:'轴式 Co-Co；含货运型（橙红涂装）与客运型（橘黄涂装）',
  livery:'货运型为橙红色车身，车头方盒形，侧面有黄色腰线与“东风4B”字样，大型散热百叶窗',
  photo:'DF4B diesel locomotive China',
  desc:'东风 4 系列中产量最大的型号，1982 年起由大连、资阳、大同等多家工厂生产，累计超过 6000 台，曾是中国铁路客货运牵引的绝对主力，至今仍有大量在役，被誉为中国铁路的“功勋机车”。' },

{ id:'df4c', cat:'diesel', name:'东风4C型', code:'DF4C', year:'1985', maker:'大连机车车辆厂、资阳机车厂等',
  speed:'100 km/h', power:'3300 马力', models:'轴式 Co-Co；分客运型与货运型',
  livery:'货运型为橙红色车身，侧面有黄色腰线，车头带风挡玻璃的方盒形驾驶室，外观比 4B 更为简洁',
  photo:'DF4C diesel locomotive China',
  desc:'东风 4B 型的改进型，1985 年起投产，主要为货运用途，部分采用客运涂装。柴油机与传动系统有所改进，可靠性和经济性比 4B 型更好，产量约 1500 台。' },

{ id:'df4d', cat:'diesel', name:'东风4D型', code:'DF4D', year:'1996', maker:'大连机车车辆厂等',
  speed:'145 km/h（客运）', power:'3300 马力', models:'轴式 Co-Co；含客运型（最高 145 km/h）、货运型；以及双节重联的东风 4E 型',
  livery:'橘红色车身，米白色宽腰线，车头为圆滑的流线型，前照灯嵌在弧形前脸中，客运涂装',
  photo:'DF4D diesel locomotive China',
  desc:'1996 年大连机车车辆厂为铁路提速研制的客运内燃机车，采用流线型车头，最高速度 145 km/h，是中国准高速内燃机车的代表。货运型持续生产至 2010 年代，是中国产量较大的最后一种干线内燃机车之一。' },

{ id:'df5', cat:'diesel', name:'东风5型', code:'DF5', year:'1976', maker:'唐山机车车辆厂等',
  speed:'80 km/h', power:'1650 马力', models:'轴式 Co-Co；调车及小运转用；后续有东风 5B、5C 等改进型',
  livery:'橙黄色调车机车，车体较短，驾驶室窗户宽大，侧面有“东风5”字样，顶部有散热器',
  photo:'DF5 diesel locomotive China',
  desc:'中国产量最大的调车内燃机车。1976 年唐山机车车辆厂开始试制，1980 年代起由多家工厂生产，装用 12V240Z 型柴油机，广泛用于编组站与货场的调车作业。' },

{ id:'df7', cat:'diesel', name:'东风7型', code:'DF7', year:'1982', maker:'北京二七机车厂',
  speed:'100 km/h', power:'2000 马力', models:'轴式 Co-Co；含东风 7B、7C（调车）、7D（山区）、7G 等多种亚型',
  livery:'橙红色车身，黄色腰线，车头为平面方盒形，外走廊式车体，侧面有“东风7”字样',
  photo:'DF7 diesel locomotive China',
  desc:'1982 年北京二七机车厂研制的电传动调车内燃机车，采用外走廊车体，司机室视野开阔。其亚型东风 7C 是中国产量最大的调车机车之一，东风 7G 则为出口与地方铁路的改进型。' },

{ id:'df8', cat:'diesel', name:'东风8型', code:'DF8', year:'1984', maker:'戚墅堰机车车辆厂',
  speed:'100 km/h', power:'4500 马力', models:'轴式 Co-Co；货运型；后续发展为东风 8B 型',
  livery:'橙红色车身，车头呈略微前倾的方盒形，车体较长，侧面有大型散热窗与“东风8”字样',
  photo:'DF8 diesel locomotive China',
  desc:'1984 年戚墅堰机车车辆厂研制的大功率货运内燃机车，装用 16V280Z 型柴油机，功率 4500 马力，是中国第一款单机功率突破 4000 马力的内燃机车。' },

{ id:'df8b', cat:'diesel', name:'东风8B型', code:'DF8B', year:'1997', maker:'戚墅堰机车车辆厂等',
  speed:'100 km/h', power:'5000 马力', models:'轴式 Co-Co；含货运型与客运型（涂装不同）',
  livery:'橙红色车身，黄色腰线，车头为方盒形，车体侧面有“东风8B”字样与散热百叶窗，大型干线机车',
  photo:'DF8B diesel locomotive China',
  desc:'东风 8 型的改进型，1997 年起由戚墅堰机车车辆厂批量生产，柴油机功率提升至 5000 马力，是中国铁路 20 世纪末至 21 世纪初的主力货运内燃机车之一。' },

{ id:'df11', cat:'diesel', name:'东风11型', code:'DF11', year:'1992', maker:'戚墅堰机车车辆厂',
  speed:'170 km/h', power:'5000 马力', models:'轴式 Co-Co；准高速客运内燃机车',
  livery:'橘黄色车身，米白色腰线，车头为流线型，前窗倾斜，车身修长，侧面有“东风11”字样',
  photo:'DF11 diesel locomotive China',
  desc:'1992 年戚墅堰机车车辆厂为广深准高速铁路研制的客运内燃机车，最高速度 170 km/h，是中国速度最快的内燃机车之一，长期担当京沪、京广等干线的特快牵引任务。' },

{ id:'df11g', cat:'diesel', name:'东风11G型', code:'DF11G', year:'2001', maker:'戚墅堰机车车辆厂',
  speed:'170 km/h', power:'2 × 5000 马力', models:'双节重联固定编组，轴式 2 ×（Co-Co）',
  livery:'橘黄色双节重联机车，两节车体之间有连接走廊，车头为流线型，车身侧面有“东风11G”字样',
  photo:'DF11G diesel locomotive China',
  desc:'由两节东风 11 型改进机车固定重联组成的双节客运内燃机车，主要用于牵引长途直达特快列车，如京沪线的 Z 字头列车，无需中途更换机车即可跑完全程。' },

{ id:'df12', cat:'diesel', name:'东风12型', code:'DF12', year:'1998', maker:'资阳机车厂',
  speed:'100 km/h', power:'2000 马力', models:'轴式 Co-Co；调车及小运转用内燃机车',
  livery:'橙黄色车身，外走廊式车体，车头为平面方盒形，侧面有“东风12”字样',
  photo:'DF12 diesel locomotive China',
  desc:'资阳机车厂在东风 7 型基础上开发的调车内燃机车，供地方铁路与工矿企业使用，结构可靠、运用灵活，也有部分配属国家铁路的编组站。' },

{ id:'dfh', cat:'diesel', name:'东方红系列', code:'DFH', year:'1964', maker:'四方机车车辆厂等',
  speed:'60～120 km/h', power:'1000～2000 马力', models:'液力传动内燃机车；含东方红 1、2、3、5 型，以及米轨用东方红 21 型',
  livery:'橘红色车身，车头为圆弧流线型，车身侧面有“东方红”字样，车体较小，液力传动调车机车风格',
  photo:'DFH diesel locomotive China',
  desc:'中国采用液力传动的内燃机车家族。东方红 1 型为 1960 年代四方机车车辆厂制造的客运液力机车，东方红 2、5 型为调车用，东方红 21 型则专供云南米轨铁路使用。' },

{ id:'bj', cat:'diesel', name:'北京型', code:'BJ', year:'1970', maker:'北京二七机车厂',
  speed:'99 km/h', power:'1990 马力', models:'轴式 B-B；液力传动客运内燃机车',
  livery:'橘黄色车身，车头为圆润的球鼻流线型，配米白色腰线，侧面有“北京”字样',
  photo:'Beijing BJ diesel locomotive China',
  desc:'北京二七机车厂 1970 年试制的液力传动客运内燃机车，以其圆润的“球鼻”车头闻名，共生产 300 余台，主要担当华北、东北地区的短途客运任务。' },

{ id:'ny', cat:'diesel', name:'NY 型（进口）', code:'NY', year:'1967', maker:'德国亨舍尔（Henschel）等',
  speed:'120 km/h', power:'4000～5000 马力', models:'液力传动内燃机车；含 NY5、NY6、NY7 型',
  livery:'橙红色车身，米白色腰线，车头为方盒形，车身修长，德国制造的液力传动大功率机车风格',
  photo:'NY7 locomotive China',
  desc:'1960～70 年代中国从联邦德国进口的大功率液力传动内燃机车，包括 NY5、NY6、NY7 三种型号，其中 NY7 型功率达 5000 马力，曾配属上海、北京等铁路局担当客运。' },

{ id:'nd', cat:'diesel', name:'ND 型（进口）', code:'ND', year:'1972', maker:'罗马尼亚、法国、美国等',
  speed:'100～120 km/h', power:'2000～4000 马力', models:'电传动内燃机车；含 ND2（罗马尼亚）、ND3、ND4（法国）、ND5（美国 GE C36-7）',
  livery:'橙红色与黑色相间的车身，车头为高大的方盒形，美国 GE 制造的 ND5 型风格，侧面有“ND5”编号',
  photo:'ND5 locomotive China',
  desc:'1970～80 年代中国进口的电传动内燃机车统称。其中 1984 年从美国 GE 公司进口的 ND5 型共 420 台，是中国数量最大的进口内燃机车，长期在东北、华东担当货运。' },

{ id:'nj2', cat:'diesel', name:'NJ2 型（进口）', code:'NJ2', year:'2006', maker:'美国 GE 公司',
  speed:'120 km/h', power:'3800 马力', models:'轴式 Co-Co；青藏铁路专用高原内燃机车',
  livery:'绿色车身，配红色腰线与白色装饰线，车头为方盒形，侧面有“青藏铁路”字样',
  photo:'NJ2 locomotive Tibet',
  desc:'为青藏铁路格尔木—拉萨段定制的高原内燃机车，2005～2006 年由美国 GE 公司制造共 78 台，采用增压补偿技术以适应海拔 4000 米以上的高原环境。' }

);

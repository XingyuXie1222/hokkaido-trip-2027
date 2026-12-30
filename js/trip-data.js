// ============================================================
// 2027 日本北海道 8天7晚 冬季旅行结构化数据（最新更新版 · 隐私已脱敏）
// ============================================================
window.TRIP_DATA = {
  meta: {
    title: "北海道冬日纪行",
    fullTitle: "日本北海道 8天7晚 冬季旅行详尽规划",
    subtitle: "札幌地标与白恋冰箱贴、洞爷湖温泉与温莎雪地摩托、美瑛白须瀑布与旭川慢逛、小樽钱函与天狗山",
    dateRange: "2027.01.16（六）至 01.23（六）",
    budgetSummary: "人均约 8,133 RMB（¥195,980 JPY，不含机票，2人拼房）",
    exchangeRate: "100 JPY ≈ 4.15 RMB",
    passSummary: "JR北海道5日周游券（¥22,000，1/17 至 1/21 连续5天，立省 ¥3,670–¥5,670）"
  },

  // 往返联程机票（真实航班与行李额，姓名/预订号/订单号已完全隐藏打码）
  flights: [
    {
      id: "outbound",
      label: "去程联程",
      date: "2027年1月16日（周六）",
      routeSummary: "上海浦东 PVG → 东京成田 NRT → 札幌新千岁 CTS",
      platform: "去哪儿旅行",
      bookingNo: "************",
      orderNo: "*********",
      passenger: "已隐藏（成人）",
      totalDuration: "总耗时 6小时55分（含成田转机 2小时15分）",
      segments: [
        {
          airline: "Jetstar Japan",
          flightNo: "GK36",
          cabin: "经济舱",
          departTime: "02:20",
          fromCode: "PVG",
          fromAirport: "上海浦东国际机场",
          fromTerminal: "T2",
          arriveTime: "06:20",
          toCode: "NRT",
          toAirport: "东京成田国际机场",
          toTerminal: "T3"
        },
        {
          airline: "Jetstar Japan",
          flightNo: "GK105",
          cabin: "经济舱",
          departTime: "08:35",
          fromCode: "NRT",
          fromAirport: "东京成田国际机场",
          fromTerminal: "T3",
          arriveTime: "10:15",
          toCode: "CTS",
          toAirport: "札幌新千岁机场",
          toTerminal: "D（国内）"
        }
      ],
      layover: {
        airport: "东京成田机场 T3",
        duration: "2小时15分",
        baggageRule: "行李托运至东京成田，无需过境签；需在成田办理入境手续、提取行李过海关后再托运日本国内段。"
      },
      baggageRules: [
        {
          scope: "全程（上海至札幌）",
          handCarry: "个人物品 1 件 + 手提行李 1 件（56×36×23cm），随身总重不超过 7kg",
          checkin: "托运行李 1 件 × 20kg（尺寸上限 100×100×100cm）"
        }
      ],
      notes: "10:15 抵达新千岁国内航站楼 D，前往地下 1F JR 外籍旅客服务处兑换 JR北海道5日周游券（指定 1/17 生效），并一次划好 1/17 北斗4号、1/18、1/20 特急座位。"
    },
    {
      id: "inbound",
      label: "返程联程",
      date: "2027年1月23日（周六）",
      routeSummary: "札幌新千岁 CTS → 福冈 FUK → 上海浦东 PVG",
      platform: "去哪儿旅行",
      bookingNo: "************",
      orderNo: "*********",
      passenger: "已隐藏（成人）",
      totalDuration: "总耗时 8小时50分（含福冈转机 4小时）",
      segments: [
        {
          airline: "Japan Airlines (JAL)",
          flightNo: "JL3510",
          cabin: "经济舱",
          departTime: "11:15",
          fromCode: "CTS",
          fromAirport: "札幌新千岁机场",
          fromTerminal: "D（国内）",
          arriveTime: "14:00",
          toCode: "FUK",
          toAirport: "福冈机场",
          toTerminal: "D（国内）"
        },
        {
          airline: "春秋航空",
          flightNo: "9C6538",
          cabin: "经济舱",
          departTime: "18:00",
          fromCode: "FUK",
          fromAirport: "福冈机场",
          fromTerminal: "I（国际）",
          arriveTime: "19:05",
          toCode: "PVG",
          toAirport: "上海浦东国际机场",
          toTerminal: "T2"
        }
      ],
      layover: {
        airport: "福冈机场（国内 D 转 国际 I）",
        duration: "4小时",
        baggageRule: "行李是否直挂以出发值机柜台现场确认为准；日航转春秋通常需取行李乘免费接驳巴士前往国际航站楼 I 重新值机出境，4 小时时间充裕。"
      },
      baggageRules: [
        {
          scope: "第一段（札幌至福冈 · JL3510）",
          handCarry: "手提行李 1 件（40×30×20cm），随身总重不超过 10kg",
          checkin: "托运行李 2 件 × 23kg（尺寸上限 100×60×40cm）"
        },
        {
          scope: "第二段（福冈至上海 · 9C6538）",
          handCarry: "手提行李 1 件 × 7kg（40×30×20cm）",
          checkin: "托运行李 20kg（尺寸上限 100×60×40cm），返程打包请以此段 20kg 与 7kg 上限为准"
        }
      ],
      notes: "07:15 退房打车至 JR 札幌站，乘 07:45 JR 快速赴新千岁国内航站楼 D（11:15 起飞）。北海道伴手礼可在新千岁国内航站楼买齐，免税品可在福冈国际航站楼补齐。"
    }
  ],

  // 必去清单
  mustVisitChecklist: [
    { id: "mv-1", region: "小樽 D6", name: "天狗山缆车（白天版）", core: true },
    { id: "mv-2", region: "小樽 D6", name: "钱函站海边雪轨", core: false },
    { id: "mv-3", region: "小樽 D6", name: "童话十字路口与堺町通", core: false },
    { id: "mv-4", region: "小樽 D6", name: "八音盒博物馆与大正/北一硝子馆", core: false },
    { id: "mv-5", region: "小樽 D6", name: "船见坂日落坡道", core: false },
    { id: "mv-6", region: "札幌 D5", name: "白色恋人公园 DIY 冰箱贴", core: true },
    { id: "mv-7", region: "札幌 D5/D7", name: "薄野与狸小路商店街", core: true },
    { id: "mv-8", region: "札幌 D1", name: "北海道大学与札幌农学校甜品", core: false },
    { id: "mv-9", region: "札幌 D1", name: "红砖厅舍与时计台 cafe KANOM", core: false },
    { id: "mv-10", region: "札幌 D1", name: "白色灯树节与札幌电视塔", core: true },
    { id: "mv-11", region: "札幌 D7", name: "北海道神宫与六花亭判官饼", core: false },
    { id: "mv-12", region: "札幌 D7", name: "宮越屋珈琲 THE CAFE", core: false },
    { id: "mv-13", region: "札幌 D7", name: "中岛公园雪灯与收官蟹宴", core: true },
    { id: "mv-14", region: "洞爷湖 D2", name: "温莎酒店雪地摩托", core: true },
    { id: "mv-15", region: "洞爷湖 D2/D3", name: "洞爷湖温莎酒店日落与温泉", core: false },
    { id: "mv-16", region: "洞爷湖 D2", name: "洞爷湖温泉街零食补给", core: false },
    { id: "mv-17", region: "美瑛 D4", name: "四季之塔（周二免费开放）", core: false },
    { id: "mv-18", region: "美瑛 D4", name: "白须瀑布与白金温泉", core: true },
    { id: "mv-19", region: "旭川 D3/D4", name: "YAKINIKU WAJIMA 与三光舍寿喜烧", core: false },
    { id: "mv-20", region: "旭川 D3", name: "SWITCH FLAVOR 夜芭菲", core: false }
  ],

  // JR 5日周游券精算
  jrPassBreakdown: [
    { day: "1/17 札幌 → 洞爷（特急北斗4号 · 全车指定席）", singleJpy: "¥6,690", singleRmb: "¥278", note: "5日券 Day 1 免费乘坐" },
    { day: "1/18 洞爷 → 札幌 → 旭川（两段特急联程）", singleJpy: "~¥10,800", singleRmb: "¥448", note: "5日券 Day 2 免费乘坐" },
    { day: "1/19 旭川 ⇄ 美瑛（JR 富良野线往返）", singleJpy: "¥1,360", singleRmb: "¥56", note: "5日券 Day 3 免费乘坐" },
    { day: "1/20 旭川 → 札幌（特急丁香/神威）", singleJpy: "¥5,220", singleRmb: "¥217", note: "5日券 Day 4 免费乘坐" },
    { day: "1/21 札幌 → 钱函 → 南小樽；小樽 → 札幌", singleJpy: "¥1,600–¥3,600", singleRmb: "¥66–¥149", note: "5日券 Day 5 全程免费上下车" }
  ],

  // 8天详细行程（已完全同步最新 9 页更新版攻略）
  days: [
    {
      dayNumber: 1,
      id: "day-1",
      date: "1月16日",
      weekday: "周六",
      area: "札幌",
      title: "抵达新千岁与札幌雪夜地标",
      hotel: "札幌花园宫殿 (Sapporo Garden Palace)",
      jrPassTag: "刷 IC 卡进城（次日启用 5 日券）",
      sunrise: "07:03",
      sunset: "16:26",
      alert: "落地新千岁先去地下 1F JR 外籍旅客服务处兑换 5 日周游券（指定 1/17 生效），一次划好 1/17 08:43 北斗4号、1/18、1/20 特急座位。晚间回酒店在前台用黑猫宅急便把大箱子寄往 Tabist。",
      mapStops: [
        "New Chitose Airport, Chitose, Hokkaido, Japan",
        "Sapporo Garden Palace, Sapporo, Hokkaido, Japan",
        "Hokkaido University, Sapporo, Hokkaido, Japan",
        "Former Hokkaido Government Office, Sapporo, Hokkaido, Japan",
        "Sapporo Clock Tower, Sapporo, Hokkaido, Japan",
        "Sapporo TV Tower, Sapporo, Hokkaido, Japan"
      ],
      commuteLegs: [
        {
          id: "d1-leg1",
          fromName: "新千岁机场",
          toName: "札幌花园宫殿",
          origin: "New Chitose Airport, Chitose, Hokkaido, Japan",
          destination: "Sapporo Garden Palace, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR 快速 + 步行",
          duration: "约 44 分钟",
          distance: "约 50 km",
          cost: "¥1,230（IC 卡）",
          detail: "乘 JR Rapid Airport 至札幌站（约 37 分），顺路买马路对面 シマエナガ Creperie 可丽饼，走地下步行空间 Chikaho 6/8 号口步行 3 分钟至酒店寄包。"
        },
        {
          id: "d1-leg2",
          fromName: "札幌花园宫殿",
          toName: "北海道大学",
          origin: "Sapporo Garden Palace, Sapporo, Hokkaido, Japan",
          destination: "Hokkaido University Sapporo Campus, Sapporo, Hokkaido, Japan",
          mode: "walking",
          modeLabel: "步行",
          duration: "约 12 分钟",
          distance: "约 0.9 km",
          cost: "免费",
          detail: "往北步行直达白杨林荫道、古河讲堂与克拉克博士像，冷了进免费综合博物馆暖身，顺尝札幌农学校甜品。"
        },
        {
          id: "d1-leg3",
          fromName: "北海道大学",
          toName: "红砖厅舍与时计台",
          origin: "Hokkaido University Sapporo Campus, Sapporo, Hokkaido, Japan",
          destination: "Sapporo Clock Tower, Sapporo, Hokkaido, Japan",
          mode: "walking",
          modeLabel: "步行",
          duration: "约 15 分钟",
          distance: "约 1.2 km",
          cost: "免费 / 时计台入馆 ¥200",
          detail: "红砖厅舍紧邻酒店步行 1 分钟，15:00 后顺便办入住轻装下楼，步行 5 分钟至时计台与 cafe KANOM。"
        },
        {
          id: "d1-leg4",
          fromName: "札幌时计台",
          toName: "大通公园与札幌电视塔",
          origin: "Sapporo Clock Tower, Sapporo, Hokkaido, Japan",
          destination: "Sapporo TV Tower, Sapporo, Hokkaido, Japan",
          mode: "walking",
          modeLabel: "步行",
          duration: "约 4 分钟",
          distance: "约 0.3 km",
          cost: "展望台 ¥1,000",
          detail: "16:30 白色灯树节准点亮灯，登 90 米高空展望台俯瞰雪夜灯河，晚间步行去吃汤咖喱。"
        }
      ],
      schedule: [
        {
          period: "抵达与进城",
          timeRange: "10:15 – 13:25",
          items: [
            {
              time: "10:15 – 12:15",
              title: "落地新千岁、兑换 JR 5 日券与拉面道场午餐",
              desc: "出关至地下 1F JR 外籍旅客服务处换券并一次划好 1/17、1/18、1/20 特急座位。机场 3F「北海道拉面道场」午餐，推荐弟子屈拉面或一幻拉面。",
              cost: "约 ¥1,200",
              core: false
            },
            {
              time: "12:30 – 13:25",
              title: "乘 JR 进城、打卡银喉长尾山雀可丽饼与寄存行李",
              desc: "乘 JR Rapid Airport 至札幌站（约 37 分），顺路买札幌站出来马路对面的「シマエナガ Creperie 可丽饼」，从 Chikaho 地下通道 6/8 号口步行 3 分至札幌花园宫殿寄包。",
              cost: "JR ¥1,230",
              core: false
            }
          ]
        },
        {
          period: "白天自然光段",
          timeRange: "13:40 – 16:25",
          items: [
            {
              time: "13:40 – 15:25",
              title: "北海道大学雪景与札幌农学校甜品",
              desc: "往北步行直达白杨林荫道、古河讲堂与克拉克博士像，冷了进免费综合博物馆暖身，并品尝札幌农学校甜品。",
              cost: "校园免费",
              core: false
            },
            {
              time: "15:35 – 16:25",
              title: "红砖厅舍、札幌时计台与 cafe KANOM",
              desc: "红砖厅舍在酒店隔壁（步行 1 分钟），顺便 15:00 后办入住轻装下楼，迎落日余晖拍红砖白雪，步行 5 分至札幌时计台并在 cafe KANOM 小憩。",
              cost: "外景免费 / 入馆 ¥200",
              core: false
            }
          ]
        },
        {
          period: "日落后灯光与美食",
          timeRange: "16:30 – 20:30",
          items: [
            {
              time: "16:30 – 19:00",
              title: "札幌白色灯树节与必登札幌电视塔",
              desc: "16:30 准点亮灯，从北3条广场漫步至站前通与大通公园，登札幌电视塔展望台俯瞰冬日灯河（营业至 21:50）。",
              cost: "展望台 ¥1,000",
              core: true
            },
            {
              time: "19:30",
              title: "札幌招牌汤咖喱晚餐与黑猫寄送大箱",
              desc: "汤咖喱备选：Picante、soup curry king、GARAKU 或奥芝商店。回酒店办理大箱子黑猫宅急便寄往 Tabist，早休息备战明早北斗号。",
              cost: "餐约 ¥1,800；寄箱约 ¥2,000–2,500",
              core: false
            }
          ]
        }
      ]
    },
    {
      dayNumber: 2,
      id: "day-2",
      date: "1月17日",
      weekday: "周日",
      area: "洞爷湖",
      title: "洞爷湖温泉街补给与温莎雪地摩托",
      hotel: "洞爷温莎酒店 IHG (The Windsor Hotel TOYA)",
      jrPassTag: "JR Pass Day 1",
      sunrise: "07:05",
      sunset: "16:31",
      alert: "最晚 1/16 18:00 前通过官网/邮件/电话 (+81-142-73-1111) 预约 1/17 13:00 上山与 1/18 11:30 下山免费接驳巴士，并同步预约 14:00 雪地摩托。小包直接存 JR 洞爷站投币柜（备 100 日元硬币）。山顶无便利店，温泉街买足夜宵零食。",
      mapStops: [
        "Sapporo Station, Sapporo, Hokkaido, Japan",
        "Toya Station, Toyako, Hokkaido, Japan",
        "Toyako Onsen Bus Terminal, Toyako, Hokkaido, Japan",
        "The Windsor Hotel TOYA Resort & Spa, Toyako, Hokkaido, Japan"
      ],
      commuteLegs: [
        {
          id: "d2-leg1",
          fromName: "JR 札幌站",
          toName: "JR 洞爷站",
          origin: "Sapporo Station, Sapporo, Hokkaido, Japan",
          destination: "Toya Station, Toyako, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR 特急北斗4号",
          duration: "1 小时 55 分",
          distance: "约 175 km",
          cost: "JR Pass 免费（原价 ¥6,690）",
          detail: "08:15 退房走地下通道 7 分至札幌站（早餐便利店解决），乘 08:43 北斗4号，10:38 抵洞爷站存小包。"
        },
        {
          id: "d2-leg2",
          fromName: "JR 洞爷站",
          toName: "洞爷湖温泉街",
          origin: "Toya Station, Toyako, Hokkaido, Japan",
          destination: "Toyako Onsen Bus Terminal, Toyako, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "道南巴士",
          duration: "约 18 分钟",
          distance: "约 8.2 km",
          cost: "¥400（备现金）",
          detail: "11:00 站前乘道南巴士至洞爷湖温泉街，在 7-Eleven / Seicomart 买足上山零食泡面牛奶，并在湖畔吃简餐。"
        },
        {
          id: "d2-leg3",
          fromName: "洞爷湖温泉街",
          toName: "JR 洞爷站",
          origin: "Toyako Onsen Bus Terminal, Toyako, Hokkaido, Japan",
          destination: "Toya Station, Toyako, Hokkaido, Japan",
          mode: "driving",
          modeLabel: "道南巴士 / 打车",
          duration: "15–18 分钟",
          distance: "约 8.2 km",
          cost: "巴士 ¥400 / 打车约 ¥1,300",
          detail: "乘 12:01 道南巴士（12:23抵）最稳，或 12:30 直接打车回洞爷站；切忌搭 12:45 巴士以免错过 13:00 温莎班车。"
        },
        {
          id: "d2-leg4",
          fromName: "JR 洞爷站",
          toName: "洞爷温莎酒店",
          origin: "Toya Station, Toyako, Hokkaido, Japan",
          destination: "The Windsor Hotel TOYA Resort & Spa, Toyako, Hokkaido, Japan",
          mode: "driving",
          modeLabel: "酒店免费接驳巴士",
          duration: "约 40 分钟",
          distance: "约 18 km",
          cost: "免费（须预约）",
          detail: "13:00 取包准时乘车，盘山 40 分钟直抵海拔 625 米山顶温莎酒店。"
        }
      ],
      schedule: [
        {
          period: "赴洞爷湖与温泉街补给",
          timeRange: "08:15 – 13:40",
          items: [
            {
              time: "08:15 – 10:38",
              title: "退房、便利店早餐与 JR 特急北斗4号赴洞爷站",
              desc: "走地下通道 7 分钟至札幌站，早餐在便利店解决，乘 08:43 北斗4号抵 JR 洞爷站，轻便小包存站内投币储物柜。",
              cost: "JR Pass 免费",
              core: false
            },
            {
              time: "11:00 – 12:25",
              title: "洞爷湖温泉街采购夜宵零食与湖畔简餐",
              desc: "11:00 乘道南巴士抵温泉街，在 7-Eleven / Seicomart 买足零食、泡面、北海道牛奶酸奶与热饮；简餐推荐 寿し処 あい川、Soup Curry HLAHAL（ハラハル）或 soup curry mog mog。",
              cost: "巴士 ¥400；简餐按需",
              core: false
            },
            {
              time: "13:00 – 13:40",
              title: "回站取包乘温莎免费接驳巴士上山",
              desc: "12:01 公交或 12:30 打车回 JR 洞爷站，13:00 准时乘酒店免费接驳巴士盘山直抵海拔 625 米山顶。",
              cost: "接驳免费",
              core: false
            }
          ]
        },
        {
          period: "白天玩雪与日落蓝调段",
          timeRange: "13:50 – 16:50",
          items: [
            {
              time: "14:00 – 15:30",
              title: "洞爷湖温莎酒店雪地摩托 (Windsor Snow Village)",
              desc: "抵店寄包登记住客权益后直接开玩，向 Gelande Concierge 预约官方雪地摩托观光（20分 ¥7,700 / 40分深度 ¥11,000），玩完顺拍私人雪场大片或体验雪圈。",
              cost: "¥7,700（20分钟）",
              core: true
            },
            {
              time: "15:45 – 16:50",
              title: "洞爷湖与羊蹄山粉紫日落",
              desc: "15:45 领房卡洗去寒气，16:15 在房间落地窗或顶楼全景大堂静赏 16:31 粉紫色雪原日落，聆听大堂现场竖琴演奏。",
              cost: "住客专享",
              core: false
            }
          ]
        },
        {
          period: "日落后温泉与房内夜宵",
          timeRange: "17:00 – 22:00",
          items: [
            {
              time: "17:00 – 18:15",
              title: "恒温泳池与露天温泉「山泉 山ぼうし」",
              desc: "住客免费体验 Crystal Blue Club 恒温室内泳池，或浸泡日式露天温泉赏飘雪星空。",
              cost: "住客免费",
              core: false
            },
            {
              time: "18:30 – 20:30",
              title: "回房享用温泉街采购的零食夜宵",
              desc: "轻松回房享用白天在洞爷湖温泉街买好的零食、泡面与北海道牛奶，睡前再泡一轮夜汤。",
              cost: "已购零食",
              core: false
            }
          ]
        }
      ]
    },
    {
      dayNumber: 3,
      id: "day-3",
      date: "1月18日",
      weekday: "周一",
      area: "洞爷 → 旭川",
      title: "温莎晨汤、跨城转乘与旭川夜烤肉",
      hotel: "旭川庭院酒店 (Court Hotel Asahikawa)",
      jrPassTag: "JR Pass Day 2",
      sunrise: "07:05",
      sunset: "16:22",
      alert: "精准卡 16:25 日落抵旭川，不浪费白天自然光。晚餐 YAKINIKU WAJIMA 烤肉店记得提前取号，23:00 前可去 SWITCH FLAVOR 吃夜芭菲。",
      mapStops: [
        "The Windsor Hotel TOYA Resort & Spa, Toyako, Hokkaido, Japan",
        "Toya Station, Toyako, Hokkaido, Japan",
        "Sapporo Station, Sapporo, Hokkaido, Japan",
        "Court Hotel Asahikawa, Asahikawa, Hokkaido, Japan",
        "YAKINIKU WAJIMA, Asahikawa, Hokkaido, Japan"
      ],
      commuteLegs: [
        {
          id: "d3-leg1",
          fromName: "洞爷温莎酒店",
          toName: "JR 洞爷站",
          origin: "The Windsor Hotel TOYA Resort & Spa, Toyako, Hokkaido, Japan",
          destination: "Toya Station, Toyako, Hokkaido, Japan",
          mode: "driving",
          modeLabel: "酒店免费接驳巴士",
          duration: "约 40 分钟",
          distance: "约 18 km",
          cost: "免费（须预约）",
          detail: "搭乘提前预约的 11:30 温莎下山接驳巴士，12:10 抵 JR 洞爷站。"
        },
        {
          id: "d3-leg2",
          fromName: "JR 洞爷站",
          toName: "JR 札幌站（中转买便当）",
          origin: "Toya Station, Toyako, Hokkaido, Japan",
          destination: "Sapporo Station, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR 特急北斗",
          duration: "1 小时 50 分",
          distance: "约 175 km",
          cost: "JR Pass 免费",
          detail: "约 12:40 发车 → 14:30 抵札幌站，预留 35 分钟缓冲采购铁路便当与热饮。"
        },
        {
          id: "d3-leg3",
          fromName: "JR 札幌站",
          toName: "旭川庭院酒店",
          origin: "Sapporo Station, Sapporo, Hokkaido, Japan",
          destination: "Court Hotel Asahikawa, Asahikawa, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR 特急丁香/神威 + 步行",
          duration: "1 小时 27 分",
          distance: "约 137 km",
          cost: "JR Pass 免费",
          detail: "15:00 发车 → 16:25 抵 JR 旭川站，东改札口/北口步行仅 2 分钟即达酒店，顺路打卡 NORTH CREAM 旭川駅前店。"
        },
        {
          id: "d3-leg4",
          fromName: "旭川庭院酒店",
          toName: "YAKINIKU WAJIMA & SWITCH FLAVOR",
          origin: "Court Hotel Asahikawa, Asahikawa, Hokkaido, Japan",
          destination: "Asahikawa Station, Asahikawa, Hokkaido, Japan",
          mode: "walking",
          modeLabel: "步行",
          duration: "约 8–12 分钟",
          distance: "约 0.7 km",
          cost: "步行免费",
          detail: "入住后先逛见本林公园与旭川站前滑冰场，18:00 吃烤肉，23:00 前去 SWITCH FLAVOR 吃夜芭菲。"
        }
      ],
      schedule: [
        {
          period: "清晨慢享温莎段",
          timeRange: "07:00 – 11:15",
          items: [
            {
              time: "07:05 – 11:00",
              title: "山顶日出、晨汤、温莎景观早餐与从容退房",
              desc: "赏冬日雪景日出再泡一次晨汤，08:00–09:30 享用温莎景观早餐，09:30–11:00 晴朗晨光补拍山顶观景台大片、逛烘焙坊后退房。",
              cost: "温莎早餐按订单/现场",
              core: false
            }
          ]
        },
        {
          period: "跨城铁路拉车段",
          timeRange: "11:30 – 16:25",
          items: [
            {
              time: "11:30 – 14:30",
              title: "下山接驳巴士 → JR 特急北斗返札幌（买铁路便当）",
              desc: "11:30 温莎接驳抵洞爷站，约 12:40 乘特急北斗返札幌，预留 35 分钟缓冲买铁路便当与热饮。",
              cost: "JR Pass 免费；便当约 ¥1,200",
              core: false
            },
            {
              time: "15:00 – 16:25",
              title: "JR 特急丁香/神威号抵旭川 + NORTH CREAM 旭川駅前店",
              desc: "16:25 抵 JR 旭川站，步行 2 分钟入住旭川庭院酒店，顺路品尝 NORTH CREAM 旭川駅前店。",
              cost: "JR Pass 免费",
              core: false
            }
          ]
        },
        {
          period: "日落后旭川夜晚段",
          timeRange: "16:30 – 23:00",
          items: [
            {
              time: "16:30 – 18:00",
              title: "见本林公园与旭川站前滑冰场",
              desc: "入住放下行李后轻松逛见本林公园与旭川站前冬季滑冰场。",
              cost: "按需",
              core: false
            },
            {
              time: "18:00 – 23:00",
              title: "YAKINIKU WAJIMA 烤肉、酱油拉面与 SWITCH FLAVOR 夜芭菲",
              desc: "18:00 提前取号吃 YAKINIKU WAJIMA 烤肉店；夜宵可选旭川酱油拉面（梅光轩 / 蜂屋 / 山头火本店 / 一藏）；23:00 前去 SWITCH FLAVOR 吃夜芭菲。",
              cost: "烤肉约 ¥3,500；拉面约 ¥1,200",
              core: true
            }
          ]
        }
      ]
    },
    {
      dayNumber: 4,
      id: "day-4",
      date: "1月19日",
      weekday: "周二",
      area: "美瑛 · 旭川",
      title: "错峰早班美瑛、白须瀑布与旭川 Citywalk",
      hotel: "旭川庭院酒店 (Court Hotel Asahikawa)",
      jrPassTag: "JR Pass Day 3",
      sunrise: "07:00",
      sunset: "16:23",
      alert: "避开美瑛公交站人流实操：① 乘早班 JR 避开 9–10 点旅游团第一波 10 分钟排队，「旭川信用金库前」人多可提前 15–20 分钟候车；② 道北巴士不收 Suica，备好现金零钱或感应信用卡；③ 抵白金温泉先拍站牌冬季时刻表，若大雪排队过长则 2 人打车直达 JR 站兜底。",
      mapStops: [
        "Asahikawa Station, Asahikawa, Hokkaido, Japan",
        "Biei Station, Biei, Hokkaido, Japan",
        "Biei Town Hall, Biei, Hokkaido, Japan",
        "Shirahige Waterfall, Biei, Hokkaido, Japan",
        "AEON MALL Asahikawa Ekimae, Asahikawa, Hokkaido, Japan"
      ],
      commuteLegs: [
        {
          id: "d4-leg1",
          fromName: "JR 旭川站",
          toName: "JR 美瑛站（错峰早班）",
          origin: "Asahikawa Station, Asahikawa, Hokkaido, Japan",
          destination: "Biei Station, Biei, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR 富良野线",
          duration: "约 35 分钟",
          distance: "约 23.8 km",
          cost: "JR Pass 免费",
          detail: "早餐在便利店解决，乘早班 JR 富良野线赴美瑛站，避开 9–10 点旅游团换乘高峰。"
        },
        {
          id: "d4-leg2",
          fromName: "JR 美瑛站",
          toName: "四季之塔（美瑛町役场）",
          origin: "Biei Station, Biei, Hokkaido, Japan",
          destination: "Biei Town Hall, Biei, Hokkaido, Japan",
          mode: "walking",
          modeLabel: "步行",
          duration: "约 7 分钟",
          distance: "约 0.5 km",
          cost: "免费（周二开放）",
          detail: "10:00–10:40 登顶 32.4 米展望台，上午光线干净通透、游客尚未涌入。"
        },
        {
          id: "d4-leg3",
          fromName: "JR 美瑛站（旭川信用金库前）",
          toName: "白金温泉 / 白须瀑布",
          origin: "Biei Station, Biei, Hokkaido, Japan",
          destination: "Shirahige Waterfall, Biei, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "道北巴士 39/42 路",
          duration: "约 26 分钟 + 步行 3 分",
          distance: "约 20 km",
          cost: "¥900（现金/感应卡）",
          detail: "不收 Suica，提前备好现金或感应信用卡；上蓝河桥拍白须瀑布与钴蓝美瑛川，中午在温泉区简餐暖身。"
        },
        {
          id: "d4-leg4",
          fromName: "白金温泉",
          toName: "JR 旭川站（经美瑛站）",
          origin: "Shirahige Waterfall, Biei, Hokkaido, Japan",
          destination: "Asahikawa Station, Asahikawa, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "道北巴士 + JR 富良野线",
          duration: "约 1 小时 15 分",
          distance: "约 44 km",
          cost: "巴士 ¥900 + JR Pass 免费",
          detail: "13:45–15:00 返程回旭川，务必提前拍下白金温泉站牌冬季班次；遇大雪延误可打车接驳 JR 站。"
        },
        {
          id: "d4-leg5",
          fromName: "JR 旭川站 / 永旺梦乐城",
          toName: "2nd street 旭川花咲店 / すき焼 三光舎",
          origin: "AEON MALL Asahikawa Ekimae, Asahikawa, Hokkaido, Japan",
          destination: "Sankosha Sukiyaki, Asahikawa, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "公交 / 步行",
          duration: "约 10–20 分钟",
          distance: "约 1–3 km",
          cost: "按实际车资",
          detail: "15:15–16:30 旭川市内 Citywalk（永旺梦乐城补暖宝宝与防滑冰爪，视情况逛 2nd street 花咲店），18:00 吃三光舍寿喜烧。"
        }
      ],
      schedule: [
        {
          period: "白天自然光段（错峰先美瑛，午后返旭川）",
          timeRange: "09:20 – 16:30",
          items: [
            {
              time: "09:20 – 09:45",
              title: "旭川错峰早班 JR 赴美瑛",
              desc: "早餐在便利店解决，搭早班 JR 富良野线往美瑛站（约 35 分，JR Pass 免费），避开 9–10 点旅游团与散客集中换乘排队。",
              cost: "JR Pass 免费",
              core: false
            },
            {
              time: "10:00 – 10:40",
              title: "美瑛四季之塔（免费，周二正常开放）",
              desc: "美瑛站旁步行即达，上午光线干净、游客刚下车还没涌向展望台，轻松俯瞰白雪小镇与十胜连峰。",
              cost: "免费",
              core: false
            },
            {
              time: "11:00 – 13:30",
              title: "白须瀑布与白金温泉周边简餐暖身",
              desc: "乘道北巴士 39/42 路赴白金温泉（备现金或感应卡），上蓝河桥拍悬崖冰瀑白须瀑布与不冻美瑛川。中午在温泉区附近吃 cremia 冰淇淋、小猪乌冬面、章鱼小丸子、烤红薯或热乌冬暖身。",
              cost: "单程巴士 ¥900",
              core: true
            },
            {
              time: "13:45 – 15:00",
              title: "美瑛乘公交转 JR 返旭川",
              desc: "乘道北巴士回美瑛站再换乘 JR 富良野线回旭川站（务必提前拍下白金温泉站牌实时冬季班次）。",
              cost: "巴士 + JR Pass 免费",
              core: false
            },
            {
              time: "15:15 – 16:30",
              title: "旭川市内 Citywalk：永旺梦乐城与 2nd street 花咲店",
              desc: "逛站旁永旺梦乐城（补暖宝宝与便携防滑冰爪），视时间与体力逛 2nd street 旭川花咲店。",
              cost: "按需",
              core: false
            }
          ]
        },
        {
          period: "日落后夜晚美食段",
          timeRange: "16:30 – 21:00",
          items: [
            {
              time: "18:00",
              title: "晚餐：すき焼 三光舎 寿喜烧 + 旭川酱油拉面夜宵",
              desc: "晚餐享用百年老店「すき焼 三光舎」寿喜烧；夜宵可选旭川酱油拉面（梅光轩 / 蜂屋 / 山头火本店 / 一藏）。",
              cost: "寿喜烧与拉面按点单",
              core: true
            }
          ]
        }
      ]
    },
    {
      dayNumber: 5,
      id: "day-5",
      date: "1月20日",
      weekday: "周三",
      area: "旭川 → 札幌",
      title: "返札幌、白恋 DIY 冰箱贴与藻岩山夜景",
      hotel: "Tabist THE GREEN SAPPORO",
      jrPassTag: "JR Pass Day 4",
      sunrise: "07:01",
      sunset: "16:31",
      alert: "下火车立刻先去札幌站 Stellar Place 6F 根室花丸抽号（或选 Toriton Kita 8 寿司）。白色恋人公园 16:30 停入；藻岩山如遇大雪停运，备选 JR Tower T38（¥740）。",
      mapStops: [
        "Asahikawa Station, Asahikawa, Hokkaido, Japan",
        "Tabist THE GREEN SAPPORO, Sapporo, Hokkaido, Japan",
        "Shiroi Koibito Park, Sapporo, Hokkaido, Japan",
        "Mt. Moiwa Ropeway, Sapporo, Hokkaido, Japan",
        "Susukino, Sapporo, Hokkaido, Japan"
      ],
      commuteLegs: [
        {
          id: "d5-leg1",
          fromName: "JR 旭川站",
          toName: "Tabist THE GREEN SAPPORO",
          origin: "Asahikawa Station, Asahikawa, Hokkaido, Japan",
          destination: "Tabist THE GREEN SAPPORO, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR 特急 + 地铁东丰线",
          duration: "约 1 小时 40 分",
          distance: "约 139 km",
          cost: "JR Pass 免费 + 地铁 ¥210",
          detail: "早餐便利店解决，09:30 / 10:00 乘特急丁香/神威返札幌，转地铁东丰线 2 站至丰水薄野站 2 号口步行 1 分寄包并确认黑猫大箱。"
        },
        {
          id: "d5-leg2",
          fromName: "JR 札幌站",
          toName: "白色恋人公园",
          origin: "Sapporo Station, Sapporo, Hokkaido, Japan",
          destination: "Shiroi Koibito Park, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "地铁东西线 + 步行",
          duration: "约 32 分钟",
          distance: "约 9.5 km",
          cost: "地铁 ¥290",
          detail: "地铁南北线转东西线至「宫之泽站」（25 分），出站步行 7 分钟抵达。"
        },
        {
          id: "d5-leg3",
          fromName: "白色恋人公园",
          toName: "藻岩山缆车入口",
          origin: "Shiroi Koibito Park, Sapporo, Hokkaido, Japan",
          destination: "Mt. Moiwa Ropeway, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "地铁 + 复古市电 + 接驳巴士",
          duration: "约 50 分钟",
          distance: "约 11 km",
          cost: "地铁 ¥290 + 市电 ¥230",
          detail: "宫之泽乘东西线至西11丁目/大通，转复古路面电车至「缆车入口」，换免费接驳巴士抵山麓站。"
        },
        {
          id: "d5-leg4",
          fromName: "藻岩山缆车入口",
          toName: "薄野商圈 → Tabist 酒店",
          origin: "Mt. Moiwa Ropeway, Sapporo, Hokkaido, Japan",
          destination: "Susukino, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "札幌市电 + 步行 3 分",
          duration: "约 20 分钟",
          distance: "约 4.5 km",
          cost: "市电 ¥230",
          detail: "市电直达薄野打卡尼卡大叔招牌与炭火烤肉，饭后步行 3 分钟即回酒店。"
        }
      ],
      schedule: [
        {
          period: "上午返札幌与回转寿司午餐",
          timeRange: "09:30 – 12:45",
          items: [
            {
              time: "09:30 – 11:15",
              title: "返札幌、寄存小包并确认黑猫大箱",
              desc: "早餐在便利店解决，乘 09:30 / 10:00 JR 特急返札幌，地铁至 Tabist 寄小包并确认黑猫寄达的大箱子（15:00 后入住）。",
              cost: "JR Pass 免费",
              core: false
            },
            {
              time: "11:25 – 12:40",
              title: "午餐：根室花丸回转寿司 或 Toriton Kita 8 寿司",
              desc: "札幌站 Stellar Place 6F 根室花丸回转寿司（下火车立刻先去抽号）或者 Toriton Kita 8 寿司。",
              cost: "约 ¥2,500",
              core: false
            }
          ]
        },
        {
          period: "白天自然光与手作段",
          timeRange: "13:15 – 15:30",
          items: [
            {
              time: "13:15 – 15:30",
              title: "白色恋人公园 DIY 冰箱贴与工厂参观",
              desc: "13:15 先拍户外欧式童话雪屋庭院与整点人偶巡游 → 14:00 参观巧克力产线 → 14:30–15:20 手作体验（DIY 冰箱贴 / 饼干工作坊）→ 15:25 喝热可可买限定伴手礼。",
              cost: "门票 ¥1,200 + 体验费",
              core: true
            }
          ]
        },
        {
          period: "日落后夜景与薄野烤肉",
          timeRange: "16:15 – 21:30",
          items: [
            {
              time: "16:15 – 19:20",
              title: "藻岩山夜景（日本新三大夜景）",
              desc: "乘地铁转复古市电赴缆车入口，约 17:10 登顶欣赏通透雪城万家灯火（大雪停运备选 JR Tower T38 ¥740）。",
              cost: "缆车+电车往返 ¥2,100",
              core: false
            },
            {
              time: "19:35",
              title: "薄野商圈夜游与炭火烤肉晚餐",
              desc: "市电直达薄野打卡尼卡大叔霓虹大招牌。晚餐备选：Utari yakizakana、Kiwami Super Aged Charcoal-Grilled Yakiniku Shibuki（极み超熟成炭火焼肉しぶき）或成吉思汗烤肉，饭后步行 3 分回酒店。",
              cost: "约 ¥3,500+",
              core: true
            }
          ]
        }
      ]
    },
    {
      dayNumber: 6,
      id: "day-6",
      date: "1月21日",
      weekday: "周四",
      area: "小樽",
      title: "钱函海边雪轨、堺町通与白天版天狗山",
      hotel: "Tabist THE GREEN SAPPORO",
      jrPassTag: "JR Pass Day 5（最后一日）",
      sunrise: "07:01",
      sunset: "16:33",
      alert: "札幌往小樽快速 Airport 并非班班停钱函，上车前务必看月台屏幕确认停靠「銭函」，或乘普通列车；钱函→朝里→南小樽坐右侧靠窗看海边雪轨。天狗山已调整为白天版（14:25 登顶，光线最好不挤蓝调）。",
      mapStops: [
        "Sapporo Station, Sapporo, Hokkaido, Japan",
        "Zenibako Station, Otaru, Hokkaido, Japan",
        "Minami-Otaru Station, Otaru, Hokkaido, Japan",
        "Otaru Music Box Museum, Otaru, Hokkaido, Japan",
        "Otaru Tenguyama Ropeway, Otaru, Hokkaido, Japan",
        "Funamizaka Slope, Otaru, Hokkaido, Japan"
      ],
      commuteLegs: [
        {
          id: "d6-leg1",
          fromName: "JR 札幌站",
          toName: "JR 钱函站（天气好时下车）",
          origin: "Sapporo Station, Sapporo, Hokkaido, Japan",
          destination: "Zenibako Station, Otaru, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR 函馆本线",
          duration: "约 28 分钟",
          distance: "约 18 km",
          cost: "JR Pass 免费",
          detail: "早餐便利店解决，08:45 发车约 09:15 抵钱函站，慢拍紧贴石狩湾的白雪海岸月台。"
        },
        {
          id: "d6-leg2",
          fromName: "JR 钱函站",
          toName: "JR 南小樽站",
          origin: "Zenibako Station, Otaru, Hokkaido, Japan",
          destination: "Minami-Otaru Station, Otaru, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR 函馆本线（坐右侧靠窗）",
          duration: "约 20 分钟",
          distance: "约 14 km",
          cost: "JR Pass 免费",
          detail: "09:50 续乘经朝里海边雪轨，10:10 抵南小樽站，出站步行 7 分达童话十字路口，顺行零回头路。"
        },
        {
          id: "d6-leg3",
          fromName: "堺町通 / JR 小樽站 4号台",
          toName: "小樽天狗山缆车（白天版）",
          origin: "Otaru Station, Otaru, Hokkaido, Japan",
          destination: "Otaru Tenguyama Ropeway, Otaru, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "中央巴士9路 + 缆车",
          duration: "约 25 分钟",
          distance: "约 4.5 km",
          cost: "巴士往返 ¥480 + 缆车往返 ¥2,000",
          detail: "13:55 乘午后相对分散班次，约 14:25 登顶俯瞰晴日雪港与《情书》雪山全景，15:15–15:30 下山。"
        },
        {
          id: "d6-leg4",
          fromName: "小樽天狗山",
          toName: "船见坂 → JR 小樽站 → JR 札幌站",
          origin: "Otaru Tenguyama Ropeway, Otaru, Hokkaido, Japan",
          destination: "Funamizaka Slope, Otaru, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "巴士 + 步行 + JR 快速",
          duration: "巴士 17 分 + JR 32 分",
          distance: "约 38 km",
          cost: "JR Pass 免费",
          detail: "15:45–16:30 顺路打卡黄昏船见坂，之后乘 JR 快速返札幌吃拉面/汤咖喱与夜芭菲。"
        }
      ],
      schedule: [
        {
          period: "白天自然光段（钱函 → 南小樽 → 堺町通）",
          timeRange: "08:25 – 13:50",
          items: [
            {
              time: "08:25 – 10:15",
              title: "钱函站海边雪轨打卡与朝里海边列车（天气好时）",
              desc: "早餐便利店解决，地铁至札幌站转 JR 函馆本线（确认停靠钱函），09:15–09:45 拍海边雪轨，09:50 坐右侧靠窗续乘至南小樽站。",
              cost: "JR Pass 免费",
              core: false
            },
            {
              time: "10:20 – 12:40",
              title: "童话十字路口、堺町通商业街与甜品扫街",
              desc: "顺逛八音盒博物馆（免）、大正硝子馆本店（免）与北一硝子三号馆（免），边走边吃 LeTAO 总店双层芝士蛋糕、北菓楼大泡芙与六花亭。",
              cost: "入馆免费；甜品按需",
              core: false
            },
            {
              time: "12:45 – 13:50",
              title: "午餐：うに専門店世壱屋 或 三角市场海鲜丼",
              desc: "品尝海胆专门店世壱屋或三角市场海鲜丼。",
              cost: "约 ¥3,500–4,500",
              core: false
            }
          ]
        },
        {
          period: "午后高光与黄昏坡道",
          timeRange: "13:55 – 16:30",
          items: [
            {
              time: "13:55 – 15:30",
              title: "小樽天狗山缆车（白天版）",
              desc: "从小樽站 4 号站台乘中央巴士 9 路（17 分）搭天狗山缆车，约 14:25 登顶——日照最足、能见度最好，拍完观景台与神社后 15:15–15:30 下山，比傍晚少挤位更省体力。",
              cost: "巴士往返 ¥480 + 缆车 ¥2,000",
              core: true
            },
            {
              time: "15:45 – 16:30",
              title: "船见坂黄昏衔接段",
              desc: "顺路打卡《情书》经典坡道取景地船见坂，俯瞰雪道直通大海与雪港黄昏。",
              cost: "免费",
              core: false
            }
          ]
        },
        {
          period: "返札幌晚餐与夜芭菲",
          timeRange: "17:05 – 20:30",
          items: [
            {
              time: "17:05 – 20:30",
              title: "乘 JR 返札幌吃拉面或汤咖喱 + 特色夜芭菲",
              desc: "晚餐可选札幌味噌拉面（信玄 / 一幻 / 一蘭）或汤咖喱（Picante / soup curry king / SaMa / garaku / スープカレー奥芝商店 実家）；夜芭菲选 Parfaiteria Pal 或 北海道クレープカフェ Berry Garden。",
              cost: "餐约 ¥1,500；夜芭菲约 ¥1,800",
              core: false
            }
          ]
        }
      ]
    },
    {
      dayNumber: 7,
      id: "day-7",
      date: "1月22日",
      weekday: "周五",
      area: "札幌",
      title: "神宫雪林、宮越屋珈琲、中岛公园与收官蟹宴",
      hotel: "Tabist THE GREEN SAPPORO",
      jrPassTag: "札幌地铁 / 打车 / 步行",
      sunrise: "06:59",
      sunset: "16:33",
      alert: "今日行程已优化：09:00 直奔北海道神宫吃现烤判官饼，11:00 开门即进宮越屋珈琲 THE CAFE，午后逛札幌站各大商场与中岛公园雪灯，傍晚狸小路扫货吃 cremia，19:15 收官蟹宴须提前 1 个月预约。",
      mapStops: [
        "Tabist THE GREEN SAPPORO, Sapporo, Hokkaido, Japan",
        "Hokkaido Jingu, Sapporo, Hokkaido, Japan",
        "Miyakoshiya Coffee THE CAFE, Sapporo, Hokkaido, Japan",
        "Sapporo Station, Sapporo, Hokkaido, Japan",
        "Nakajima Park, Sapporo, Hokkaido, Japan",
        "Tanukikoji Shopping Street, Sapporo, Hokkaido, Japan"
      ],
      commuteLegs: [
        {
          id: "d7-leg1",
          fromName: "Tabist 酒店",
          toName: "圆山公园与北海道神宫",
          origin: "Tabist THE GREEN SAPPORO, Sapporo, Hokkaido, Japan",
          destination: "Hokkaido Jingu, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "地铁东西线 + 步行",
          duration: "约 25 分钟",
          distance: "约 5.2 km",
          cost: "地铁 ¥250",
          detail: "乘地铁东西线至「圆山公园站」，趁晨光穿过参天雪林参拜并吃六花亭神宫茶屋现烤判官饼。"
        },
        {
          id: "d7-leg2",
          fromName: "北海道神宫",
          toName: "宮越屋珈琲 THE CAFE",
          origin: "Hokkaido Jingu, Sapporo, Hokkaido, Japan",
          destination: "Miyakoshiya Coffee THE CAFE, Minami 19 Jonishi 16 Chome, Sapporo, Japan",
          mode: "driving",
          modeLabel: "打车直达",
          duration: "约 12–15 分钟",
          distance: "约 4.5 km",
          cost: "约 77–102 RMB",
          detail: "地址：南 19 条西 16 丁目 6-8，11:00 开门即进喝手冲/深焙咖啡暖身歇脚。"
        },
        {
          id: "d7-leg3",
          fromName: "宮越屋珈琲 THE CAFE",
          toName: "札幌站周边商场",
          origin: "Miyakoshiya Coffee THE CAFE, Minami 19 Jonishi 16 Chome, Sapporo, Japan",
          destination: "Sapporo Station, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "市电 / 地铁",
          duration: "约 25–30 分钟",
          distance: "约 5.5 km",
          cost: "约 ¥250–¥460",
          detail: "回札幌站周边吃拉面或汤咖喱，顺逛东急百货、大丸百货、JR Tower、Stellar Place、札幌 PARCO。"
        },
        {
          id: "d7-leg4",
          fromName: "札幌站",
          toName: "中岛公园",
          origin: "Sapporo Station, Sapporo, Hokkaido, Japan",
          destination: "Nakajima Park, Sapporo, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "地铁南北线",
          duration: "约 12 分钟",
          distance: "约 2.6 km",
          cost: "地铁 ¥210",
          detail: "直达中岛公园站，15:35–16:35 漫步厚雪松林与丰平馆，16:30 准点看 1 月限定雪灯亮灯。"
        },
        {
          id: "d7-leg5",
          fromName: "中岛公园",
          toName: "狸小路商店街 & Tabist 酒店",
          origin: "Nakajima Park, Sapporo, Hokkaido, Japan",
          destination: "Tanukikoji Shopping Street, Sapporo, Hokkaido, Japan",
          mode: "walking",
          modeLabel: "地铁 1 站 / 步行",
          duration: "约 12 分钟",
          distance: "约 1.0 km",
          cost: "步行免费 / 地铁 ¥210",
          detail: "狸小路距酒店仅 1–2 分钟，扫货药妆唐吉诃德重了随时拎回酒店放下，19:15 赴收官蟹宴。"
        }
      ],
      schedule: [
        {
          period: "白天自然光慢游与咖啡商场",
          timeRange: "09:00 – 16:35",
          items: [
            {
              time: "09:00 – 10:50",
              title: "圆山公园、北海道神宫与六花亭现烤判官饼",
              desc: "乘地铁东西线至圆山公园站，趁晨光穿过参天雪林参拜，并在六花亭神宫茶屋吃现烤判官饼配免费热茶。",
              cost: "神宫免费；判官饼 ¥150",
              core: false
            },
            {
              time: "11:00 – 12:00",
              title: "打车打卡 Miyakoshiya Coffee 宮越屋珈琲 THE CAFE",
              desc: "打车（约 77–102 rmb）前往南 19 条西 16 丁目 6-8，11:00 开门即进，准点喝手冲/深焙咖啡暖身歇脚。",
              cost: "打车约 ¥1,800–2,400",
              core: false
            },
            {
              time: "12:40 – 15:25",
              title: "札幌站周边午餐与百货商场逛街",
              desc: "午餐二选一：札幌味噌拉面（信玄 / 一幻 / 一蘭）或汤咖喱（Picante / soup curry king / SaMa / garaku / スープカレー奥芝商店 実家）。顺路逛东急百货、大丸百货、JR Tower、Stellar Place、札幌 PARCO，补齐保暖内衣与伴手礼。",
              cost: "餐约 ¥1,500",
              core: false
            },
            {
              time: "15:35 – 16:35",
              title: "中岛公园厚雪松林与 16:30 限定雪灯",
              desc: "乘地铁南北线直达中岛公园站，漫步厚雪松林与丰平馆，16:30 准点看 1 月限定雪灯亮灯。",
              cost: "免费",
              core: false
            }
          ]
        },
        {
          period: "狸小路扫货与收官蟹宴",
          timeRange: "16:45 – 21:30",
          items: [
            {
              time: "16:45 – 19:00",
              title: "狸小路商店街与薄野免税扫货 + cremia 冰淇淋",
              desc: "酒店旁步行 1–2 分钟即达，全天候带顶棚不受风雪影响，一站扫货松本清、大国药妆、唐吉诃德免税（带护照满 ¥5,500 退税），买重顺手拎回酒店放下，顺吃 cremia 冰淇淋。",
              cost: "按需购物",
              core: true
            },
            {
              time: "19:15",
              title: "收官大餐：北海道螃蟹会席",
              desc: "备选：蟹本家、蟹将军、Hyousetsu No Mon 氷雪の門 或 海乃四季（务必提前 1 个月预约），为 8 天旅程完美庆功。",
              cost: "约 ¥6,000–8,000",
              core: true
            }
          ]
        }
      ]
    },
    {
      dayNumber: 8,
      id: "day-8",
      date: "1月23日",
      weekday: "周六",
      area: "札幌 → 福冈 → 上海",
      title: "新千岁伴手礼收官、福冈转机与飞返上海",
      hotel: "10:00 前退房 · 07:15 早出发留缓冲",
      jrPassTag: "打车 + 刷 IC 卡赴机场",
      sunrise: "06:58",
      sunset: "16:35",
      alert: "冬季易遇大雪延误，切忌晚于 08:00 从札幌站发车。实际返程为 11:15 新千岁国内航站楼 D 起飞（JL3510）→ 14:00 抵福冈国内 D 转国际 I（4h 中转）→ 18:00 春秋 9C6538 飞上海浦东 T2（19:05 抵）。打包托运请严守 20kg 上限。",
      mapStops: [
        "Tabist THE GREEN SAPPORO, Sapporo, Hokkaido, Japan",
        "Sapporo Station, Sapporo, Hokkaido, Japan",
        "New Chitose Airport Domestic Terminal, Chitose, Hokkaido, Japan"
      ],
      commuteLegs: [
        {
          id: "d8-leg1",
          fromName: "Tabist 酒店",
          toName: "JR 札幌站",
          origin: "Tabist THE GREEN SAPPORO, Sapporo, Hokkaido, Japan",
          destination: "Sapporo Station, Sapporo, Hokkaido, Japan",
          mode: "driving",
          modeLabel: "打车（强烈推荐）",
          duration: "约 5–8 分钟",
          distance: "约 1.8 km",
          cost: "约 ¥1,000",
          detail: "07:15 退房直接门前打车，避免拉大件行李在雪地上下地铁楼梯。"
        },
        {
          id: "d8-leg2",
          fromName: "JR 札幌站",
          toName: "新千岁机场（国内航站楼 D）",
          origin: "Sapporo Station, Sapporo, Hokkaido, Japan",
          destination: "New Chitose Airport Domestic Terminal, Chitose, Hokkaido, Japan",
          mode: "transit",
          modeLabel: "JR Rapid Airport",
          duration: "37–40 分钟",
          distance: "约 48 km",
          cost: "¥1,230（IC 卡）",
          detail: "07:45 发车约 08:25 抵达新千岁，前往国内航站楼 D 办理日航 JL3510 值机并扫荡机场甜品与伴手礼。"
        }
      ],
      schedule: [
        {
          period: "早出发赴新千岁国内航站楼 D",
          timeRange: "07:15 – 11:15",
          items: [
            {
              time: "07:15 – 08:25",
              title: "退房打车至札幌站 → 乘 07:45 JR 快速赴新千岁",
              desc: "07:15 退房门口打车 5–8 分钟至 JR 札幌站，刷 IC 卡乘 07:45 JR Rapid Airport 抵新千岁机场。",
              cost: "打车约 ¥1,000 + JR ¥1,230",
              core: false
            },
            {
              time: "08:30 – 10:45",
              title: "值机托运 + 新千岁机场伴手礼与甜品拉面一站打卡",
              desc: "办理 JL3510 值机并现场确认福冈行李直挂；在机场一站买齐白色恋人、薯条三兄弟、六花亭、札幌农学校，并打卡 Hokkaido Milk Castella、kinotoya 冰淇淋、milk stand 牛乳、弟子屈拉面或一幻拉面。",
              cost: "按需",
              core: false
            },
            {
              time: "11:15 – 14:00",
              title: "日航 JL3510：札幌新千岁 D 飞福冈国内 D",
              desc: "日本国内段航班，14:00 抵达福冈机场国内航站楼。",
              cost: "已购联程机票",
              core: true
            }
          ]
        },
        {
          period: "福冈转机与飞返上海",
          timeRange: "14:00 – 19:05",
          items: [
            {
              time: "14:00 – 17:30",
              title: "福冈机场转机（国内 D 转 国际 I，停留 4 小时）",
              desc: "取行李乘免费接驳巴士赴国际航站楼 I，办理春秋 9C6538 值机与出境手续，充裕逛免税店并简餐。",
              cost: "接驳免费",
              core: false
            },
            {
              time: "18:00 – 19:05",
              title: "春秋 9C6538：福冈国际 I 飞上海浦东 T2",
              desc: "19:05 落地上海浦东国际机场 T2，圆满结束 8 天北海道冬日之旅。",
              cost: "已购联程机票",
              core: true
            }
          ]
        }
      ]
    }
  ],

  // 4 家酒店总览
  hotels: [
    {
      dates: "1/16 – 1/17（1晚·周六）",
      checkInOut: "15:00 入 / 11:00 退",
      name: "札幌花园宫殿 (Sapporo Garden Palace)",
      status: "已确认",
      confirmed: true,
      address: "〒060-0001 札幌市中央区北1条西6丁目3-1",
      access: "JR 札幌站南口步行 7 分（雪天走地下通道 6/8 号口）",
      tips: "紧邻红砖厅舍（步行 1 分），距北大与大通公园极近；1/16 晚或 1/17 早在前台用黑猫寄大箱往 Tabist。",
      price: "低至约 ¥946 RMB（整间）"
    },
    {
      dates: "1/17 – 1/18（1晚·周日）",
      checkInOut: "15:00 入 / 11:00 退",
      name: "洞爷温莎酒店 IHG (The Windsor Hotel TOYA)",
      status: "待锁单 · 建议尽快",
      confirmed: false,
      address: "洞爷湖町清水（海拔 625 米山顶）",
      access: "JR 洞爷站免费预约接驳巴士 40 分直达",
      tips: "云端俯瞰洞爷湖与羊蹄山；自带雪村雪地摩托、露天温泉与恒温泳池；须提前预约 1/17 13:00 上山与 1/18 11:30 下山班车。",
      price: "低至约 ¥2,154 RMB（含早约 ¥2,500）"
    },
    {
      dates: "1/18 – 1/20（2晚·周一/二）",
      checkInOut: "15:00 入 / 11:00 退",
      name: "旭川庭院酒店 (Court Hotel Asahikawa)",
      status: "待锁单 · 建议尽快",
      confirmed: false,
      address: "旭川市1条通9丁目50-1",
      access: "JR 旭川站东改札/北口步行 2 分",
      tips: "出门 2 分钟即达 JR 旭川站、巴士站台、AEON Mall 与平和通商圈。",
      price: "低至约 ¥2,033 RMB（2晚整间）"
    },
    {
      dates: "1/20 – 1/23（3晚·周三至五）",
      checkInOut: "15:00 入 / 10:00 退",
      name: "Tabist THE GREEN SAPPORO",
      status: "已确认",
      confirmed: true,
      address: "〒060-0063 札幌市中央区南3条西2丁目 2-1-5",
      access: "丰水薄野站 2 号口步行 1 分",
      tips: "薄野核心位置，步行 1–2 分至狸小路、3 分至二条市场、3–4 分至薄野；注意 1/23 退房为 10:00 前，赶早机门前打车去札幌站。",
      price: "已确认订单"
    }
  ],

  // 黑猫宅急便寄送指引
  yamatoGuide: {
    address: "〒060-0063 北海道札幌市中央区南3条西2丁目 2-1-5",
    hotel: "Tabist THE GREEN SAPPORO フロント気付（前台代收）",
    remark: "1月20日チェックイン予定（1/20入住）+ 预订人护照拼音姓名 + 订单号",
    steps: [
      "出发前 1 周发英文/日文邮件给 Tabist THE GREEN SAPPORO，告知将于 1/17 通过 Yamato（黑猫）寄送大行李箱、1/20 入住，确认可代收。",
      "1/16 晚或 1/17 早在札幌花园宫殿前台直接出示上方收件信息，协助填写运单（约 ¥2,000–2,500/件）。"
    ]
  },

  // 预算明细
  budget: [
    { category: "住宿费（7晚含税）", detail: "花园宫殿 + 温莎含早参考 + 旭川庭院2晚 + Tabist 3晚 + 2026北海道及札幌住宿税约 ¥1,900（2人拼房人均）", jpy: "¥83,900", rmb: "¥3,482", ratio: "42.8%" },
    { category: "交通费", detail: "JR北海道5日券 ¥22,000 + 机场往返 ¥2,460 + 洞爷/美瑛道北巴士 + 札幌地铁市电 + 短途打车备用", jpy: "¥34,080", rmb: "¥1,414", ratio: "17.4%" },
    { category: "景点门票与体验", detail: "温莎雪地摩托(20分) ¥7,700 + 白恋门票及手作 ¥2,700 + 电视塔 ¥1,000 + 藻岩山 ¥2,100 + 天狗山 ¥2,000 等", jpy: "¥18,300", rmb: "¥759", ratio: "9.3%" },
    { category: "餐饮美食（8天）", detail: "特色正餐（烤肉 / 寿喜烧 / 海胆海鲜丼 / 蟹宴 / 汤咖喱 / 拉面）+ 咖啡甜品夜芭菲与日常补给", jpy: "¥50,000", rmb: "¥2,075", ratio: "25.5%" },
    { category: "杂费通讯与伴手礼", detail: "8天 eSIM ¥1,200 + 储物柜与黑猫寄送 ¥2,500 + 食品伴手礼 ¥6,000", jpy: "¥9,700", rmb: "¥403", ratio: "5.0%" }
  ],

  // 冬游避坑与预约时间线
  tips: [
    {
      title: "2026年4月起北海道及札幌住宿税新规",
      body: "札幌每晚人均房费 2 万以下收 ¥300、2–5 万收 ¥400、5 万以上收 ¥1,000。即使线上已付全款，税费通常需在前台办理入住时现场另缴。"
    },
    {
      title: "零下 10°C 至零下 2°C 洋葱穿法",
      body: "室内与 JR 暖气极足（22°C+），切忌难穿脱的厚毛衣。推荐速干保暖内衣 + 薄抓绒或羊绒 + 防风长羽绒服，搭配防水防滑雪地靴（或便利店买橡胶冰爪约 ¥1,000）、触屏手套、毛线帽与足底暖宝宝，雪地摩托务必带防风护脸。"
    },
    {
      title: "现金、公交卡与实操避坑",
      body: "道南巴士、旭川巴士、道北巴士均不支持 Suica（道北巴士可现金或感应信用卡）；JR 洞爷站投币储物柜需 100 日元硬币，人均建议随身备 ¥20,000–¥30,000 现金。钱函站停靠务必看清月台屏幕。"
    },
    {
      title: "关键行前预约时间线",
      body: "尽早锁单洞爷温莎与旭川庭院；提前 1–2 个月预购 JR 5 日券、预约白色恋人手作与札幌收官蟹宴；出发前 1–2 周邮件确认 Tabist 代收黑猫行李并向温莎礼宾部锁 1/17 14:00 雪地摩托；最晚 1/16 18:00 前预约 1/17 13:00 上山与 1/18 11:30 下山免费接驳巴士。"
    }
  ]
};

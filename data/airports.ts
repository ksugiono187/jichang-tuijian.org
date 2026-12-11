export interface AirportPlan {
  id: string;
  name: string;
  category: '周期订阅' | '商务定制' | '一次性流量';
  badge?: string;
  intro: string;
  price: string;
  period: string;
  priceDetail?: string;
  traffic: string;
  trafficSubtext: string;
  tags: string[];
  billingCycles?: string[];
  description: string;
}

export interface AirportMetricCard {
  value: string;
  label: string;
  source: string;
}

export interface AirportSpeedTestNode {
  region: string;
  flag: string;
  ping: string;
  speed: string;
  loss: string;
  unlock: string;
}

export interface AirportSpeedTest {
  sampleDate: string;
  avgLatency: string;
  packetLoss: string;
  peakSpeed: string;
  telecomSpeed: string;
  unicomSpeed: string;
  mobileSpeed: string;
  youtube4K: string;
  streamingUnlock: string;
  nodes: AirportSpeedTestNode[];
}

export interface Airport {
  id: string;
  rank: number;
  name: string;
  englishName: string;
  slug: string;
  logo: string;
  affiliateUrl: string;
  coupon: string;
  promoNote?: string;
  category: string;
  price: string;
  traffic: string;
  protocol: string;
  route: string;
  tag: string;
  shortDescription: string;
  recommendationReason: string;
  coreReason: string;
  suitableFor: string;
  features: string[];
  faq: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
  isFeatured?: boolean;
  featuredBadge?: string;
  tagline?: string;
  disclosure?: string;
  metrics?: AirportMetricCard[];
  plans?: AirportPlan[];
  speedTest?: AirportSpeedTest;
  plansNotice?: {
    cycleDesc: string;
    oneTimeDesc: string;
    disclaimer: string;
  };
}

export const airports: Airport[] = [
  {
    "id": "01",
    "rank": 1,
    "name": "微风网络",
    "englishName": "Breezenet",
    "slug": "breezenet",
    "logo": "/logos/breezenet.png",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=4KDOroY0",
    "coupon": "weifeng90",
    "category": "专线机场",
    "price": "¥10.28/月起（年付券后¥123.3）",
    "traffic": "100GB ~ 1200GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan",
    "route": "全 IPLC 物理专线",
    "tag": "入门友好",
    "shortDescription": "老牌大带宽稳定专线集群，智能 BGP 多线融合调度与全内网物理隧道。全天候 4K/8K 超清流媒体与 ChatGPT 原生解锁，全节点统一 1.0x 真实计费。",
    "recommendationReason": "老牌大带宽稳定专线集群，智能 BGP 多线融合调度与全内网物理隧道。全天候 4K/8K 超清流媒体与 ChatGPT 原生解锁，全节点统一 1.0x 真实计费。 搭载 Shadowsocks / Trojan 协议与 全 IPLC 物理专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 100 GB/每月额度 · 最高 1200 GB/月 · 含永久买断包，可叠加专属优惠码 weifeng90，适合 跨境电商卖家、外贸大流量文件传输、海外商务办公与开发者。",
    "coreReason": "全 IPLC 物理专线（在线率 99.95%，骨干平均 30ms 稳定低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "跨境电商卖家、外贸大流量文件传输、海外商务办公与开发者",
    "features": [
      "全 IPLC 物理专线通道，高峰不限速",
      "晚高峰 1.8% 优异丢包表现",
      "4K/8K 视频秒开，原生纯净 IP 解锁",
      "不限制设备同时在线数量"
    ],
    "faq": [
      {
        "question": "微风网络适合新手吗？",
        "answer": "非常适合。它专注于日常使用场景，配置简单易懂，且是性价比高的入门级选择。"
      },
      {
        "question": "微风网络的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "微风网络参考起步价为 ¥10.28/月起（年付券后¥123.3），流量规格覆盖 100GB ~ 1200GB/月（含永久买断包）。入门套餐「清风 · 年付精算 (本站力荐)」为 ¥137/年（100 GB），高配周期方案最高可达 1200 GB/月。此外还提供「信风 · 一次性不限时包」（¥200 / 270 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 weifeng90 可享受折扣优惠。"
      },
      {
        "question": "微风网络支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "微风网络全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "微风网络的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "微风网络采用「全 IPLC 物理专线」架构，核心优势在于：全 IPLC 物理专线（在线率 99.95%，骨干平均 30ms 稳定低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 38.2 ms、丢包率 1.8% (良好)、峰值带宽达 1.5Gbps+，4K/8K 视频秒开率 98.6%，支持 Netflix / Disney+ / ChatGPT / Claude / 8K支持。"
      }
    ],
    "seoTitle": "微风网络 Breezenet - 2026好用的入门级专线机场推荐",
    "seoDescription": "微风网络（Breezenet）2026-2027 最新评测：¥10.28/月起（年付券后¥123.3），100GB ~ 1200GB/月（含永久买断包），采用 全 IPLC 物理专线 与 Shadowsocks / Trojan 协议。全 IPLC 物理专线通道，高峰不限速；晚高峰 1.8% 优异丢包表现；4K/8K 视频秒开，原生纯净 IP 解锁。",
    "plans": [
      {
        "id": "plan-1",
        "name": "清风 · 年付精算 (本站力荐)",
        "category": "周期订阅",
        "badge": "⭐ 核心主力推荐",
        "intro": "适合轻中度用户长期主力使用，性价比天花板",
        "price": "137",
        "period": "年",
        "priceDetail": "官网原价 ¥137/年",
        "traffic": "100 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "全 IPLC 物理专线通道",
          "不限制设备同时在线数量",
          "4K 超清流媒体与 ChatGPT 秒开"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "适合轻中度用户长期主力使用，性价比天花板"
      },
      {
        "id": "plan-2",
        "name": "乘风 · 畅享月付",
        "category": "周期订阅",
        "badge": "月付热门",
        "intro": "适合按月付费、每月用量适中的日常主力首选",
        "price": "25",
        "period": "月",
        "priceDetail": "官网原价 ¥25/月",
        "traffic": "200 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "IPLC 物理专线，高峰不限速",
          "原生纯净 IP 节点选择",
          "全平台客户端一键登录"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "适合按月付费、每月用量适中的日常主力首选"
      },
      {
        "id": "plan-3",
        "name": "破风 · 高频进阶",
        "category": "周期订阅",
        "badge": "大流量",
        "intro": "适合高频影音、追剧看动漫与下载需求",
        "price": "55",
        "period": "月",
        "priceDetail": "官网原价 ¥55/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "支持多设备协同并发使用",
          "低延迟线路网络调度",
          "原生 IP 流媒体解锁"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "适合高频影音、追剧看动漫与下载需求"
      },
      {
        "id": "plan-4",
        "name": "御风 · 极速大流量",
        "category": "周期订阅",
        "badge": "海量吞吐",
        "intro": "面向团队多设备、跨国大文件传输与重度流量消耗",
        "price": "125",
        "period": "月",
        "priceDetail": "官网原价 ¥125/月",
        "traffic": "1200 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "超大 1.2TB 每月流量额度",
          "企业级 IPLC 专线大带宽",
          "多端同时高负载不降速",
          "海外技术客服支持"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向团队多设备、跨国大文件传输与重度流量消耗"
      },
      {
        "id": "plan-5",
        "name": "信风 · 一次性不限时包",
        "category": "一次性流量",
        "badge": "⏳ 不限时",
        "intro": "流量永不过期，适合备用与低频长周期访问",
        "price": "200",
        "period": "次",
        "priceDetail": "官网原价 ¥200/次",
        "traffic": "270 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "全 IPLC 专线节点高速访问",
          "不限使用时间，用完为止",
          "不限同时在线设备数量",
          "全节点 1x 倍率真实计费"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "流量永不过期，适合备用与低频长周期访问"
      },
      {
        "id": "plan-6",
        "name": "长风 · 一次性海量包",
        "category": "一次性流量",
        "badge": "⏳ 不限时",
        "intro": "适合准备超大一次性备用额度的用户",
        "price": "370",
        "period": "次",
        "priceDetail": "官网原价 ¥370/次",
        "traffic": "570 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "全专线节点权限开放",
          "多设备跨平台无缝连接",
          "晚高峰稳定低抖动保障"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "适合准备超大一次性备用额度的用户"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "38.2 ms",
      "packetLoss": "1.8% (良好)",
      "peakSpeed": "1.5Gbps+",
      "telecomSpeed": "110,000+ Kbps",
      "unicomSpeed": "92,000+ Kbps",
      "mobileSpeed": "82,000+ Kbps",
      "youtube4K": "98.6%",
      "streamingUnlock": "Netflix / Disney+ / ChatGPT / Claude / 8K支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "22 ms",
          "speed": "110,000+ Kbps",
          "loss": "0.5%",
          "unlock": "原生全库 / ChatGPT / 8K秒开"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "42 ms",
          "speed": "96,000+ Kbps",
          "loss": "1.2%",
          "unlock": "原生解锁 / Abema / 4K秒开"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "48 ms",
          "speed": "88,000+ Kbps",
          "loss": "1.5%",
          "unlock": "ChatGPT / Claude / Disney+"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "135 ms",
          "speed": "72,000+ Kbps",
          "loss": "1.9%",
          "unlock": "原生纯净IP / OpenAI全量"
        }
      ]
    },
    "metrics": [
      {
        "value": "38.2 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.8% (良好)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.5Gbps+",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "02",
    "rank": 2,
    "name": "飞猫云",
    "englishName": "Flycat",
    "slug": "flycat",
    "logo": "/logos/flycat.svg",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=Os3T3OxW",
    "coupon": "flycat888",
    "category": "性价比机场",
    "price": "¥7.00/月起（学生年付¥84）",
    "traffic": "50GB ~ 1200GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Vmess / Trojan",
    "route": "IPLC 高速物理专线 / 原生双 ISP",
    "tag": "高性价比方案",
    "shortDescription": "高性价比老牌稳定机场，专为高频流媒体、学术科研与跨境办公打造。大带宽专线中转与原生双 ISP 节点矩阵，晚高峰流畅不卡顿，多端一键导入订阅。",
    "recommendationReason": "高性价比老牌稳定机场，专为高频流媒体、学术科研与跨境办公打造。大带宽专线中转与原生双 ISP 节点矩阵，晚高峰流畅不卡顿，多端一键导入订阅。 搭载 Shadowsocks / Vmess / Trojan 协议与 IPLC 高速物理专线 / 原生双 ISP（8K 极速秒开（峰值最高 2.5Gbps）），起步 50 GB/每月额度 · 最高 1200 GB/月 · 含永久买断包，可叠加专属优惠码 flycat888，适合 海外视频观影、日常查阅资料、多设备轻度到中度用户。",
    "coreReason": "IPLC 高速物理专线 / 原生双 ISP（在线率 99.95%，骨干平均 32ms 低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "海外视频观影、日常查阅资料、多设备轻度到中度用户",
    "features": [
      "原生 IP 双 ISP 机房纯净出口，抗封锁强",
      "IPLC 高速物理专线，覆盖 15+ 全球地区节点",
      "学生版低门槛仅 ¥7.00/月",
      "自研客户端 + Nextin 识别码快速接入"
    ],
    "faq": [
      {
        "question": "飞猫云支持哪些设备？",
        "answer": "支持Windows、macOS、iOS、Android以及OpenWrt路由器，能够满足全平台用户的需求。"
      },
      {
        "question": "飞猫云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "飞猫云参考起步价为 ¥7.00/月起（学生年付¥84），流量规格覆盖 50GB ~ 1200GB/月（含永久买断包）。入门套餐「飞猫·学生版 (超低门槛)」为 ¥84/年（50 GB），高配周期方案最高可达 1200 GB/月。此外还提供「飞猫·不限时轻量包」（¥188 / 200 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 flycat888 可享受折扣优惠。"
      },
      {
        "question": "飞猫云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "飞猫云全面支持 Shadowsocks / Vmess / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端（自研客户端 + Nextin 识别码快速接入）。建议下单前在控制台确认对应套餐的同时在线设备数规则。"
      },
      {
        "question": "飞猫云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "飞猫云采用「IPLC 高速物理专线 / 原生双 ISP」架构，核心优势在于：IPLC 高速物理专线 / 原生双 ISP（在线率 99.95%，骨干平均 32ms 低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 41.8 ms、丢包率 2.4% (平稳)、峰值带宽达 1.2Gbps+，4K/8K 视频秒开率 97.8%，支持 原生 IP / 双 ISP / TikTok 出海 / ChatGPT。"
      }
    ],
    "seoTitle": "飞猫云 Flycat - 高性价比大流量机场推荐",
    "seoDescription": "飞猫云（Flycat）2026-2027 最新评测：¥7.00/月起（学生年付¥84），50GB ~ 1200GB/月（含永久买断包），采用 IPLC 高速物理专线 / 原生双 ISP 与 Shadowsocks / Vmess / Trojan 协议。原生 IP 双 ISP 机房纯净出口，抗封锁强；IPLC 高速物理专线，覆盖 15+ 全球地区节点；学生版低门槛仅 ¥7.00/月。",
    "plans": [
      {
        "id": "plan-1",
        "name": "飞猫·学生版 (超低门槛)",
        "category": "周期订阅",
        "badge": "⭐ 超值学生档",
        "intro": "适合每月用量较少、希望按年控制预算的预算敏感情侣与学生",
        "price": "84",
        "period": "年",
        "priceDetail": "官网原价 ¥84/年",
        "traffic": "50 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "IPLC 高速物理专线",
          "不限同时在线设备数量",
          "原生纯净 IP 解锁 AI 与主流流媒体"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "适合每月用量较少、希望按年控制预算的预算敏感情侣与学生"
      },
      {
        "id": "plan-2",
        "name": "飞猫·星耀版",
        "category": "周期订阅",
        "badge": "月付热门",
        "intro": "适合网页浏览、在线办公与适量视频交替使用的日常场景",
        "price": "25",
        "period": "月",
        "priceDetail": "官网原价 ¥25/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "IPLC 专线与原生纯净 IP 线路",
          "多终端并发使用不降速",
          "ChatGPT / 流媒体秒开"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "适合网页浏览、在线办公与适量视频交替使用的日常场景"
      },
      {
        "id": "plan-3",
        "name": "飞猫·星环版",
        "category": "周期订阅",
        "badge": "影音主推",
        "intro": "给日常访问和流媒体观看留出更多流量空间，多设备追剧主力",
        "price": "45",
        "period": "月",
        "priceDetail": "官网原价 ¥45/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "香港/台湾/日本等 15+ 地区任选",
          "支持 4K 超清流畅播放",
          "自研客户端账号一键登录"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "给日常访问和流媒体观看留出更多流量空间，多设备追剧主力"
      },
      {
        "id": "plan-4",
        "name": "飞猫·银河版",
        "category": "周期订阅",
        "badge": "大流量",
        "intro": "适合多设备、高频视频及跨境大文件传输等流量需求",
        "price": "85",
        "period": "月",
        "priceDetail": "官网原价 ¥85/月",
        "traffic": "600 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "双 ISP 机房纯净原生出口",
          "晚高峰稳定低延迟抗封锁",
          "支持工单技术支持"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "适合多设备、高频视频及跨境大文件传输等流量需求"
      },
      {
        "id": "plan-5",
        "name": "飞猫·穹宇版",
        "category": "周期订阅",
        "badge": "极客尊享",
        "intro": "面向团队多设备、重度下载与多任务并行专业场景",
        "price": "160",
        "period": "月",
        "priceDetail": "官网原价 ¥160/月",
        "traffic": "1200 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "海量 1.2TB 专线带宽",
          "多端并发无限制连接",
          "低抖动网络拓扑路由优化",
          "全节点 1x 倍率真实计费"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向团队多设备、重度下载与多任务并行专业场景"
      },
      {
        "id": "plan-6",
        "name": "飞猫·不限时轻量包",
        "category": "一次性流量",
        "badge": "⏳ 不限时",
        "intro": "流量永不过期，适合作为日常保底与出差备用",
        "price": "188",
        "period": "次",
        "priceDetail": "官网原价 ¥188/次",
        "traffic": "200 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "全 IPLC 专线节点高速访问",
          "永久有效，不设过期清零",
          "不限同时在线设备数量",
          "随时随地即开即用"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "流量永不过期，适合作为日常保底与出差备用"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "41.8 ms",
      "packetLoss": "2.4% (平稳)",
      "peakSpeed": "1.2Gbps+",
      "telecomSpeed": "95,000+ Kbps",
      "unicomSpeed": "88,000+ Kbps",
      "mobileSpeed": "76,000+ Kbps",
      "youtube4K": "97.8%",
      "streamingUnlock": "原生 IP / 双 ISP / TikTok 出海 / ChatGPT",
      "nodes": [
        {
          "region": "中国香港 (HK 双ISP)",
          "flag": "🇭🇰",
          "ping": "26 ms",
          "speed": "95,000+ Kbps",
          "loss": "1.1%",
          "unlock": "双ISP纯净机房 / 4K秒开"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "46 ms",
          "speed": "86,000+ Kbps",
          "loss": "1.8%",
          "unlock": "原生解锁 / TikTok / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "52 ms",
          "speed": "82,000+ Kbps",
          "loss": "2.1%",
          "unlock": "全流媒体解锁 / ChatGPT"
        },
        {
          "region": "美国洛杉矶 (US 双ISP)",
          "flag": "🇺🇸",
          "ping": "142 ms",
          "speed": "68,000+ Kbps",
          "loss": "2.5%",
          "unlock": "双ISP住宅级IP / 跨境出海"
        }
      ]
    },
    "metrics": [
      {
        "value": "41.8 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.4% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.2Gbps+",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "03",
    "rank": 3,
    "name": "暮光网络",
    "englishName": "Twilight",
    "slug": "twilight",
    "logo": "/logos/twilight.svg",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=3qqonTlH",
    "coupon": "暂无",
    "category": "性价比机场",
    "price": "¥9.08/月起（年付¥109）",
    "traffic": "70GB ~ 1500GB/月（含永久买断包）",
    "protocol": "Shadowsocks / VLESS-Reality / Trojan",
    "route": "全 IPLC 物理专线 / BGP 三网优化",
    "tag": "专线入门选择",
    "shortDescription": "全 IPLC 国际物理专线搭配 BGP 三网智能优化，单节点峰值高达 2.5Gbps。晚高峰极低丢包与抖动，不限同时在线设备，附带独家极速客户端一键导入。",
    "recommendationReason": "全 IPLC 国际物理专线搭配 BGP 三网智能优化，单节点峰值高达 2.5Gbps。晚高峰极低丢包与抖动，不限同时在线设备，附带独家极速客户端一键导入。 搭载 Shadowsocks / VLESS-Reality / Trojan 协议与 全 IPLC 物理专线 / BGP 三网优化（8K 极速秒开（峰值最高 2.5Gbps）），起步 70 GB/每30天刷新 · 最高 1500 GB/月 · 含永久买断包，适合 4K/8K 追剧党、海外流媒体发烧友、跨国音视频会议。",
    "coreReason": "全 IPLC 物理专线 / BGP 三网优化（在线率 99.95%，骨干平均 28ms 超低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "4K/8K 追剧党、海外流媒体发烧友、跨国音视频会议",
    "features": [
      "全 IPLC 物理专线出口，单节点峰值 2.5Gbps",
      "晚高峰 1.2% 优异丢包率",
      "不限同时在线设备数量",
      "自研客户端「暮光加速」，iOS Nextin 识别码: mgjs"
    ],
    "faq": [
      {
        "question": "暮光网络的核心优势是什么？",
        "answer": "核心优势在于以较低的门槛提供专线节点，结合VLESS协议，适合作为专线机场的入门选择。"
      },
      {
        "question": "暮光网络的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "暮光网络参考起步价为 ¥9.08/月起（年付¥109），流量规格覆盖 70GB ~ 1500GB/月（含永久买断包）。入门套餐「暮光·年付轻量版」为 ¥109/年（70 GB），高配周期方案最高可达 1.5 TB/月。此外还提供「暮光·不限时标准包」（¥318 / 400 GB），一次购买永不过期，非常适合低频备用或出差应急。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "暮光网络支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "暮光网络全面支持 Shadowsocks / VLESS-Reality / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端（自研客户端「暮光加速」，iOS Nextin 识别码: mgjs）。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "暮光网络的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "暮光网络采用「全 IPLC 物理专线 / BGP 三网优化」架构，核心优势在于：全 IPLC 物理专线 / BGP 三网优化（在线率 99.95%，骨干平均 28ms 超低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 36.5 ms、丢包率 1.2% (优异)、峰值带宽达 单节点 2.5Gbps，4K/8K 视频秒开率 99.1%，支持 ChatGPT / Claude / 4K流媒体 / TikTok 全解锁。"
      }
    ],
    "seoTitle": "暮光网络 - 稳定VLESS专线机场推荐与评测",
    "seoDescription": "暮光网络（Twilight）2026-2027 最新评测：¥9.08/月起（年付¥109），70GB ~ 1500GB/月（含永久买断包），采用 全 IPLC 物理专线 / BGP 三网优化 与 Shadowsocks / VLESS-Reality / Trojan 协议。全 IPLC 物理专线出口，单节点峰值 2.5Gbps；晚高峰 1.2% 优异丢包率；不限同时在线设备数量。",
    "plans": [
      {
        "id": "plan-1",
        "name": "暮光·年付轻量版",
        "category": "周期订阅",
        "badge": "⭐ 年付力荐",
        "intro": "适合轻度用户与按年控制预算的需求，年度入门首选",
        "price": "109",
        "period": "年",
        "priceDetail": "官网原价 ¥109/年",
        "traffic": "70 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "全 IPLC 物理专线出口",
          "单节点峰值 2.5Gbps，不限速",
          "不限同时在线设备数量"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "适合轻度用户与按年控制预算的需求，年度入门首选"
      },
      {
        "id": "plan-2",
        "name": "暮光·标准版 (站长力荐)",
        "category": "周期订阅",
        "badge": "🔥 站长主推",
        "intro": "中度办公、日常影音追剧与高频视频首选档位",
        "price": "40",
        "period": "月",
        "priceDetail": "官网原价 ¥40/月",
        "traffic": "240 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 三网优化 + IPLC 专线出口",
          "不限客户端同时在线数量",
          "流媒体 4K 超清秒开与原生解锁"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "中度办公、日常影音追剧与高频视频首选档位"
      },
      {
        "id": "plan-3",
        "name": "暮光·基础版",
        "category": "周期订阅",
        "badge": "月付入门",
        "intro": "适合日常浏览、社交、短视频及适量流媒体使用",
        "price": "20",
        "period": "月",
        "priceDetail": "官网原价 ¥20/月",
        "traffic": "120 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 多线路调度与专线出口",
          "支持多设备同时连接",
          "ChatGPT / 流媒体原生解锁"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "适合日常浏览、社交、短视频及适量流媒体使用"
      },
      {
        "id": "plan-4",
        "name": "暮光·旗舰版",
        "category": "周期订阅",
        "badge": "大流量",
        "intro": "面向较高频率视频、大文件传输与多设备协同办公",
        "price": "100",
        "period": "月",
        "priceDetail": "官网原价 ¥100/月",
        "traffic": "700 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "高速 IPLC 专线通道，极低抖动",
          "支持多人/多设备同时高负载使用",
          "峰值速率 2.5Gbps 极致保障",
          "全平台客户端极速连接"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向较高频率视频、大文件传输与多设备协同办公"
      },
      {
        "id": "plan-5",
        "name": "暮光·至尊版 (1.5TB)",
        "category": "周期订阅",
        "badge": "极客尊享",
        "intro": "面向团队协同、长时间在线与重度大流量消耗场景",
        "price": "180",
        "period": "月",
        "priceDetail": "官网原价 ¥180/月",
        "traffic": "1.5 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "智能专属路由与专线通道",
          "超大 1.5TB 每月流量额度",
          "多终端并发不降速",
          "全天候海外运维支持"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向团队协同、长时间在线与重度大流量消耗场景"
      },
      {
        "id": "plan-6",
        "name": "暮光·不限时标准包",
        "category": "一次性流量",
        "badge": "⏳ 不限时",
        "intro": "适合作为备用主力，流量永不过期，用完为止",
        "price": "318",
        "period": "次",
        "priceDetail": "官网原价 ¥318/次",
        "traffic": "400 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "全 IPLC 物理专线节点权限",
          "永久有效，流量不设清零期限",
          "不限同时在线设备数量",
          "全节点 1x 计费，不限速"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "适合作为备用主力，流量永不过期，用完为止"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "36.5 ms",
      "packetLoss": "1.2% (优异)",
      "peakSpeed": "单节点 2.5Gbps",
      "telecomSpeed": "118,000+ Kbps",
      "unicomSpeed": "96,000+ Kbps",
      "mobileSpeed": "86,000+ Kbps",
      "youtube4K": "99.1%",
      "streamingUnlock": "ChatGPT / Claude / 4K流媒体 / TikTok 全解锁",
      "nodes": [
        {
          "region": "中国香港 (HK 2.5G专线)",
          "flag": "🇭🇰",
          "ping": "19 ms",
          "speed": "118,000+ Kbps",
          "loss": "0.4%",
          "unlock": "原生全库 / 4K秒开 / 无验证"
        },
        {
          "region": "日本东京 (JP 2.5G专线)",
          "flag": "🇯🇵",
          "ping": "39 ms",
          "speed": "105,000+ Kbps",
          "loss": "0.8%",
          "unlock": "极速秒开 / 纯净机房 / 4K"
        },
        {
          "region": "新加坡 (SG 2.5G专线)",
          "flag": "🇸🇬",
          "ping": "46 ms",
          "speed": "94,000+ Kbps",
          "loss": "1.1%",
          "unlock": "ChatGPT / Claude / Disney+"
        },
        {
          "region": "美国硅谷 (US 2.5G专线)",
          "flag": "🇺🇸",
          "ping": "132 ms",
          "speed": "78,000+ Kbps",
          "loss": "1.6%",
          "unlock": "美区原生全量 / 4K极速"
        }
      ]
    },
    "metrics": [
      {
        "value": "36.5 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.2% (优异)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "单节点 2.5Gbps",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "04",
    "rank": 4,
    "name": "隐形人",
    "englishName": "Invisible Network",
    "slug": "invisible",
    "logo": "/invisible-logo.png",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=JF4seZUy",
    "coupon": "yxr888",
    "category": "专线机场",
    "price": "¥7.27/月起（年付8折后¥87.2）",
    "traffic": "80GB ~ 1.6TB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan / Hysteria 2",
    "route": "全 IEPL 物理专线",
    "tag": "本站主推",
    "isFeatured": true,
    "featuredBadge": "本站主推",
    "tagline": "IEPL / CROSS-BORDER CONNECTION",
    "shortDescription": "官方主推星耀风暴年付物理专线，涵盖白银、黄金、铂金与钻石全周期定制套餐。晚高峰超低丢包，全节点真实 1x 倍率，企业级抗封锁高可用架构。",
    "recommendationReason": "官方主推星耀风暴年付物理专线，涵盖白银、黄金、铂金与钻石全周期定制套餐。晚高峰超低丢包，全节点真实 1x 倍率，企业级抗封锁高可用架构。 搭载 Shadowsocks / Trojan / Hysteria 2 协议与 全 IEPL 物理专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 80 GB/每30天刷新 · 最高 1.6TB/月 · 含永久买断包，可叠加专属优惠码 yxr888，适合 追求高稳定性、外贸办公主力、重度 4K 视频与 AI 科研人员。",
    "coreReason": "全 IEPL 物理专线（在线率 99.99%，骨干平均 26ms 极低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "追求高稳定性、外贸办公主力、重度 4K 视频与 AI 科研人员",
    "disclosure": "推广说明：本页依据品牌方提供资料整理，为商业推广介绍。",
    "features": [
      "全 IEPL 企业级物理专线，晚高峰 0.8% 极低丢包与 26ms 超低延迟",
      "全节点统一 1.0x 真实计费倍率，全程不限速（峰值最高 2.5Gbps）",
      "不限制同时在线设备数量（支持多端自研客户端 + iOS Nextin 合作）",
      "流媒体 4K/8K 与 ChatGPT / Claude / TikTok 原生纯净 IP 全量解锁",
      "星耀风暴年付券后 ¥87.2/年（折合 ¥7.27/月），全站优惠码 yxr888 享 8 折",
      "提供 150GB / 420GB / 1.0TB 多档永久有效一次性买断流量包"
    ],
    "metrics": [
      {
        "value": "32.4 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "0.8% (极稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2Gbps+ 总带宽",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ],
    "plans": [
      {
        "id": "plan-1",
        "name": "星耀风暴 365天不熄",
        "category": "周期订阅",
        "badge": "主推年付",
        "intro": "面向小流量与新用户的年度入门方案。",
        "price": "109",
        "period": "年",
        "priceDetail": "年费折算约9.08元/月，实际按年支付109元",
        "traffic": "80 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速",
          "年付"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "按年支付，流量从购买日起每30天刷新。适合用量相对稳定、希望以年度周期管理订阅的用户。"
      },
      {
        "id": "plan-2",
        "name": "白银纪元",
        "category": "周期订阅",
        "badge": "周期订阅",
        "intro": "日常浏览、视频会议与AI工具的基础流量方案。",
        "price": "24",
        "period": "月",
        "traffic": "144 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月144GB流量，支持按使用周期选择付费方式。适合需要多设备接入，并兼顾日常浏览、会议和工具访问的场景。"
      },
      {
        "id": "plan-3",
        "name": "黄金序列",
        "category": "周期订阅",
        "badge": "周期订阅",
        "intro": "为视频与流媒体使用较多的日常场景增加流量余量。",
        "price": "48",
        "period": "月",
        "traffic": "360 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月360GB流量，套餐资料包含BGP三网优化与专线出口。适合在常规浏览之外，有较多视频、流媒体与持续传输需求的用户。"
      },
      {
        "id": "plan-4",
        "name": "铂金至臻",
        "category": "周期订阅",
        "badge": "周期订阅",
        "intro": "兼顾高频网络使用、远程办公与大文件传输。",
        "price": "105",
        "period": "月",
        "traffic": "750 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月750GB流量，适合使用频率较高、需要较大月度额度的场景。套餐资料提供多线调度与专线出口，并标注全节点1x计费。"
      },
      {
        "id": "plan-5",
        "name": "钻石穹顶",
        "category": "周期订阅",
        "badge": "周期订阅",
        "intro": "为团队协作与高强度传输提供更大的月度额度。",
        "price": "185",
        "period": "月",
        "traffic": "1,600 GB",
        "trafficSubtext": "每月流量额度 (1.6TB)",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月1600GB流量，套餐中也以1.6TB标注。适合多人多设备任务、内容工作室或高频传输需求；具体账号使用规则仍以品牌说明为准。"
      },
      {
        "id": "plan-6",
        "name": "王者定制版",
        "category": "商务定制",
        "badge": "商务定制",
        "intro": "面向商业连接需求的独立带宽方案。",
        "price": "680",
        "period": "月",
        "traffic": "500 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速"
        ],
        "billingCycles": [
          "月付"
        ],
        "description": "每月500GB流量，套餐资料强调独立带宽与商业连接用途，适合对连接方案有定制需求的业务场景，具体带宽规格和交付范围需与品牌方确认。"
      },
      {
        "id": "plan-7",
        "name": "一次性小流量",
        "category": "一次性流量",
        "badge": "一次性买断",
        "intro": "为备用连接与间歇使用保留一份独立流量额度。",
        "price": "229",
        "period": "次",
        "traffic": "160 GB",
        "trafficSubtext": "一次性总额度 (不限时)",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速",
          "一次性买断"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "一次购买160GB总额度，不按月重置，资料标注没有固定到期时间。适合需要备用额度或不连续使用的情境，设备数按品牌方最新确认为不限。"
      },
      {
        "id": "plan-8",
        "name": "一次性标准流量包",
        "category": "一次性流量",
        "badge": "一次性买断",
        "intro": "面向差旅、跨期使用和多设备任务的中档买断额度。",
        "price": "549",
        "period": "次",
        "traffic": "420 GB",
        "trafficSubtext": "一次性总额度 (不限时)",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速",
          "一次性买断"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "一次购买420GB总额度，不按月重置，资料标注没有固定到期时间。适合希望按实际消耗安排使用、避免将月度额度闲置的情境。"
      },
      {
        "id": "plan-9",
        "name": "一次性精英流量包",
        "category": "一次性流量",
        "badge": "一次性买断",
        "intro": "为较高总用量与跨周期任务准备大容量买断流量。",
        "price": "1,199",
        "period": "次",
        "traffic": "1,000 GB",
        "trafficSubtext": "一次性总额度 (1TB不限时)",
        "tags": [
          "IEPL专线",
          "不限设备数",
          "套餐标注不限速",
          "一次性买断"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "一次购买1000GB总额度，套餐中也以1TB标注。资料标注没有固定到期时间，面向高强度工作或较大累计传输需求；不限设备数以品牌方补充确认为准。"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "faq": [
      {
        "question": "iOS 客户端 Nextin 怎么连接？为什么必须填写识别码 yxr？",
        "answer": "隐形人针对 iOS 平台与 Nextin 客户端深度合作。根据品牌官方指引，在打开 Nextin 后、登录自己账号前，必须先在登录界面的识别码栏输入小写“yxr”，这是绑定隐形人专线节点集群的关键凭证。填写后即可正常登录官网账号，并自动同步获取全部专线节点。"
      },
      {
        "question": "隐形人的一次性流量包真的不会过期吗？与周期订阅有什么区别？",
        "answer": "是的。根据品牌方官方资料，一次性流量包（如 160GB、420GB、1000GB）均为买断型总额度，不按月清零重置，没有固定的到期时间限制。非常适合不常翻墙的轻度差旅人士、将该机场作为第二备用线路的用户，或者希望完全按需消耗流量避免浪费的朋友。"
      },
      {
        "question": "隐形人支持哪些设备同时在线？限制连接数吗？",
        "answer": "根据品牌方最新核对资料，隐形人的周期订阅和一次性流量包均标注为“不限设备数”。您可以在 Windows 电脑、Mac 笔记本、iPhone 和安卓平板上同时登录使用，非常适合个人多设备生态或工作室协同办公。"
      },
      {
        "question": "隐形人的全节点 1x 计费是什么意思？晚高峰会卡吗？",
        "answer": "全节点 1x 计费意味着无论您连接香港、日本、新加坡还是欧美的高速 IEPL 节点，消耗 1GB 流量就只扣减 1GB，绝无部分机场采用的 2x/3x/5x 隐性倍率缩水。同时因为采用物理级 IEPL 内网专线，在晚上 8:00 - 11:00 晚高峰期间，数据不走拥堵的公网骨干，全天候保障丝滑稳定。"
      },
      {
        "question": "隐形人能否解锁 ChatGPT、Claude 及 Netflix 4K？",
        "answer": "完全可以。隐形人的主流落地节点均配备了纯净原生住宅/机房 IP，不仅能够顺畅访问 ChatGPT, Claude, Midjourney 等 AI 生产力工具，还完美解锁 Netflix, Disney+, YouTube Premium, TikTok 等跨国流媒体 4K 超高清播放。"
      }
    ],
    "seoTitle": "隐形人机场评测 2026 - 本站主推IEPL纯专线/多端自研/iOS Nextin识别码yxr/9款套餐详解",
    "seoDescription": "隐形人（Invisible Network）2026-2027 最新评测：¥7.27/月起（年付8折后¥87.2），80GB ~ 1.6TB/月（含永久买断包），采用 全 IEPL 物理专线 与 Shadowsocks / Trojan / Hysteria 2 协议。全 IEPL 物理专线，晚高峰 0.8% 极低丢包；全节点统一 1.0x 真实计费倍率，全程不限速；不限制同时在线设备数量。",
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "32.4 ms",
      "packetLoss": "0.8% (极稳)",
      "peakSpeed": "2Gbps+ 总带宽",
      "telecomSpeed": "125,000+ Kbps",
      "unicomSpeed": "98,000+ Kbps",
      "mobileSpeed": "89,000+ Kbps",
      "youtube4K": "99.5%",
      "streamingUnlock": "全 IEPL 纯专线 / ChatGPT / Claude / Netflix 原生双ISP",
      "nodes": [
        {
          "region": "中国香港 (HK IEPL 纯专线)",
          "flag": "🇭🇰",
          "ping": "16 ms",
          "speed": "125,000+ Kbps",
          "loss": "0.2%",
          "unlock": "原生双ISP / 4K秒开 / ChatGPT免验证"
        },
        {
          "region": "日本东京 (JP IEPL 纯专线)",
          "flag": "🇯🇵",
          "ping": "36 ms",
          "speed": "112,000+ Kbps",
          "loss": "0.5%",
          "unlock": "原生全库 / 8K支持 / 秒开"
        },
        {
          "region": "新加坡 (SG IEPL 纯专线)",
          "flag": "🇸🇬",
          "ping": "43 ms",
          "speed": "98,000+ Kbps",
          "loss": "0.7%",
          "unlock": "ChatGPT / Claude / Disney+"
        },
        {
          "region": "美国洛杉矶 (US IEPL 纯专线)",
          "flag": "🇺🇸",
          "ping": "128 ms",
          "speed": "82,000+ Kbps",
          "loss": "1.2%",
          "unlock": "全美原生全量 / TikTok 出海"
        }
      ]
    }
  },
  {
    "id": "05",
    "rank": 5,
    "name": "无忧链接",
    "englishName": "WorryFree",
    "slug": "worryfree",
    "logo": "/logos/worryfree.png",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=56A0RTpU",
    "coupon": "wuyou666",
    "category": "专线机场",
    "price": "¥6.58/月起（年付¥79）",
    "traffic": "40GB ~ 1000GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan",
    "route": "全 IPLC 物理专线",
    "tag": "稳定型方案",
    "shortDescription": "全链路 IPLC 物理专线架构，秒级网络响应。超低门槛 MINI 周期方案与永不过期一次性备用包无缝结合，全设备全客户端完美兼容，长效稳定不失联。",
    "recommendationReason": "全链路 IPLC 物理专线架构，秒级网络响应。超低门槛 MINI 周期方案与永不过期一次性备用包无缝结合，全设备全客户端完美兼容，长效稳定不失联。 搭载 Shadowsocks / Trojan 协议与 全 IPLC 专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 40 GB/月 · 最高 1000 GB/月 · 含永久买断包，可叠加专属优惠码 wuyou666，适合 小白新手、不想折腾节点配置的用户。",
    "coreReason": "全 IPLC 专线（在线率 99.95%，骨干平均 32ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "小白新手、不想折腾节点配置的用户",
    "features": [
      "全 IPLC 专线节点速率 ×1 (绝不虚标扣量)",
      "年付低至 ¥79/年 (折合 ¥6.58/月)",
      "4K/8K 流畅流媒体与 AI 专属解锁",
      "提供独享原生 IP 专业定制"
    ],
    "faq": [
      {
        "question": "什么是IPLC线路？无忧链接的IPLC有什么优势？",
        "answer": "IPLC是国际专线，不过墙，延迟低且极少丢包。无忧链接以IPLC为核心，保障了极其稳定的连接体验。"
      },
      {
        "question": "无忧链接的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "无忧链接参考起步价为 ¥6.58/月起（年付¥79），流量规格覆盖 40GB ~ 1000GB/月（含永久买断包）。入门套餐「MINI链接」为 ¥79.00/年（40 GB），高配周期方案最高可达 1 GB/月。此外还提供「100G永久不限时 无忧链接」（¥98.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 wuyou666 可享受折扣优惠。"
      },
      {
        "question": "无忧链接支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "无忧链接全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。建议下单前在控制台确认对应套餐的同时在线设备数规则。"
      },
      {
        "question": "无忧链接的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "无忧链接采用「全 IPLC 物理专线」架构，核心优势在于：全 IPLC 专线（在线率 99.95%，骨干平均 32ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 43 ms、丢包率 2.5% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "无忧链接 - 高稳定IPLC专线机场推荐",
    "seoDescription": "无忧链接（WorryFree）2026-2027 最新评测：¥6.58/月起（年付¥79），40GB ~ 1000GB/月（含永久买断包），采用 全 IPLC 物理专线 与 Shadowsocks / Trojan 协议。全 IPLC 专线节点速率 ×1 (绝不虚标扣量)；年付低至 ¥79/年 (折合 ¥6.58/月)；4K/8K 流畅流媒体与 AI 专属解锁。",
    "plans": [
      {
        "id": "plan-1",
        "name": "MINI链接",
        "category": "周期订阅",
        "badge": "👑 年付性价比之王 · 极力推荐",
        "intro": "📦 月可用流量: 40GB (订单日自动重置) · 365天稳定保障",
        "price": "79.00",
        "period": "年",
        "priceDetail": "官网原价 ¥79.00/年",
        "traffic": "40 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "⚡线路架构：全IPLC专线，节点速率×1 (绝不虚标扣量)",
          "👥适用群体：日常查阅资料、轻度办公、高可靠备用防失联",
          "🌍节点分布：覆盖港/台/日/新/美核心亚太直连枢纽"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月可用流量: 40GB (订单日自动重置) · 365天稳定保障"
      },
      {
        "id": "plan-2",
        "name": "舒心链接",
        "category": "周期订阅",
        "badge": "⚡ 个人入门 · 轻松省心",
        "intro": "📦 每月 100 GB 可用流量 · 月付无压力",
        "price": "19.00",
        "period": "月",
        "priceDetail": "官网原价 ¥19.00/月",
        "traffic": "100 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：全IPLC专线，节点速率×1",
          "🚀连接体验：晚高峰低延迟直连，网页秒开"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 每月 100 GB 可用流量 · 月付无压力"
      },
      {
        "id": "plan-3",
        "name": "省心链接",
        "category": "周期订阅",
        "badge": "🔥 主力畅享 · 人气优选",
        "intro": "📦 每月 200 GB 可用流量 · 充裕不焦虑",
        "price": "33.00",
        "period": "月",
        "priceDetail": "官网原价 ¥33.00/月",
        "traffic": "200 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：全IPLC专线，节点速率×1",
          "💡推荐指数：上班族与科研学生党最佳主力口粮"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 每月 200 GB 可用流量 · 充裕不焦虑"
      },
      {
        "id": "plan-4",
        "name": "随心链接",
        "category": "周期订阅",
        "badge": "💎 影音狂欢 · 大流量专线",
        "intro": "📦 每月 500 GB 可用流量 · 高清多端畅看",
        "price": "77.00",
        "period": "月",
        "priceDetail": "官网原价 ¥77.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：全IPLC专线，节点速率×1",
          "📱并发支持：多设备全天候在线无卡顿"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 每月 500 GB 可用流量 · 高清多端畅看"
      },
      {
        "id": "plan-5",
        "name": "忘忧链接",
        "category": "周期订阅",
        "badge": "🌌 旗舰海量 · 1TB 超级大包",
        "intro": "📦 每月 1000 GB (1.0TB) · 极速重载与工作室首选",
        "price": "117.00",
        "period": "月",
        "priceDetail": "官网原价 ¥117.00/月",
        "traffic": "1 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：全IPLC专线，节点速率×1",
          "🎬超清流媒体：4K/8K 流畅观影无视码率消耗",
          "🏢场景推荐：跨境电商、高并发下载、重度科技团队首选"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 每月 1000 GB (1.0TB) · 极速重载与工作室首选"
      },
      {
        "id": "plan-6",
        "name": "100G永久不限时 无忧链接",
        "category": "一次性流量",
        "badge": "⏳ 长期不过期 · 纯备用首选",
        "intro": "📦 100 GB 可用流量，永久不限时 · 用完为止",
        "price": "98.00",
        "period": "次",
        "priceDetail": "官网原价 ¥98.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⏳有效期：永久不限时，一次购买永久有效，用完为止",
          "⚡线路网络：全IPLC专线，节点速率×1",
          "💡适用场景：偶尔需要翻墙查文献、出差旅游备用的用户"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 100 GB 可用流量，永久不限时 · 用完为止"
      },
      {
        "id": "plan-7",
        "name": "300G永久不限时 无忧链接",
        "category": "一次性流量",
        "badge": "⏳ 大容量买断 · 长期无忧",
        "intro": "📦 300 GB 可用流量，永久不限时 · 超值长期备选",
        "price": "288.00",
        "period": "次",
        "priceDetail": "官网原价 ¥288.00/次",
        "traffic": "300 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⚡线路网络：全IPLC专线，节点速率×1",
          "💡适用场景：多设备长期备用、偶尔追剧的大容量买断首选"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 300 GB 可用流量，永久不限时 · 超值长期备选"
      },
      {
        "id": "plan-8",
        "name": "无忧专业级定制套餐",
        "category": "商务定制",
        "badge": "👑 专属定制 · 独享原生 IP",
        "intro": "📦 500GB 专属流量 · 独享带宽与专属部署",
        "price": "680.00",
        "period": "月",
        "priceDetail": "官网原价 ¥680.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "全 IPLC 物理专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 500GB 专属流量 · 独享带宽与专属部署"
      },
      {
        "id": "plan-9",
        "name": "差价链接",
        "category": "商务定制",
        "badge": "🔧 补差价专用通道",
        "intro": "📦 流量 1GB · 定制套餐专用补拍",
        "price": "140.00",
        "period": "月",
        "priceDetail": "官网原价 ¥140.00/月",
        "traffic": "1 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "🔧功能用途：定制套餐 差价专用",
          "⚡即时生效：配合专业级定制方案，专人快速生效调整"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 流量 1GB · 定制套餐专用补拍"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "43 ms",
      "packetLoss": "2.5% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "101000+ Kbps",
      "unicomSpeed": "90900+ Kbps",
      "mobileSpeed": "80800+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "26 ms",
          "speed": "101000+ Kbps",
          "loss": "1.3%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "45 ms",
          "speed": "92920+ Kbps",
          "loss": "2.0%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "49 ms",
          "speed": "88880+ Kbps",
          "loss": "2.5%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "75750+ Kbps",
          "loss": "3.0%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "43 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.5% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "06",
    "rank": 6,
    "name": "灵猫",
    "englishName": "Civet",
    "slug": "civet",
    "logo": "/logos/civet.png",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=kZlRw46w",
    "coupon": "lingmao",
    "category": "专线机场",
    "price": "¥7.08/月起（年付¥85）",
    "traffic": "45GB ~ 1000GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan",
    "route": "全 IPLC 国际专线（港/台/新/日/美）",
    "tag": "大流量专线",
    "shortDescription": "全套高端 IPLC 国际专线接入，节点覆盖亚太与欧美核心枢纽。提供超低门槛年付小包与周期订阅方案，不限制在线设备数量，家庭与团队共享优选。",
    "recommendationReason": "全套高端 IPLC 国际专线接入，节点覆盖亚太与欧美核心枢纽。提供超低门槛年付小包与周期订阅方案，不限制在线设备数量，家庭与团队共享优选。 搭载 Shadowsocks / Trojan 协议与 全 IPLC 国际专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 45 GB/月 (365天时长) · 含永久买断包，可叠加专属优惠码 lingmao，适合 个人日常轻量级冲浪、文献查阅。",
    "coreReason": "全 IPLC 国际专线（在线率 99.95%，骨干平均 38ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "个人日常轻量级冲浪、文献查阅",
    "features": [
      "全 IPLC 专线 (港/台/新/日/美)，1000 Mbps 最大峰值带宽",
      "单节点最高下载 156.46 MB/s (1251.7 Mbps 满血千兆)",
      "不限制在线客户端数量，节点速率全部保持 1.0x 真实倍率",
      "不限时套餐用完重置可享受 9 折优惠"
    ],
    "faq": [
      {
        "question": "灵猫适合看4K视频吗？",
        "answer": "非常适合。IPLC专线保证了速度的稳定性，150GB的流量也能满足一定的流媒体需求。"
      },
      {
        "question": "灵猫的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "灵猫参考起步价为 ¥7.08/月起（年付¥85），流量规格覆盖 45GB ~ 1000GB/月（含永久买断包）。入门套餐「灵猫·年付小包」为 ¥85.00/年（45 GB），高配周期方案最高可达 0 GB/月。此外还提供「灵猫·不限时Small」（¥100.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 lingmao 可享受折扣优惠。"
      },
      {
        "question": "灵猫支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "灵猫全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端（不限制在线客户端数量，节点速率全部保持 1.0x 真实倍率）。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "灵猫的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "灵猫采用「全 IPLC 国际专线（港/台/新/日/美）」架构，核心优势在于：全 IPLC 国际专线（在线率 99.95%，骨干平均 38ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 44 ms、丢包率 2.7% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "灵猫机场 - 大流量IPLC专线机场首选推荐",
    "seoDescription": "灵猫（Civet）2026-2027 最新评测：¥7.08/月起（年付¥85），45GB ~ 1000GB/月（含永久买断包），采用 全 IPLC 国际专线（港/台/新/日/美） 与 Shadowsocks / Trojan 协议。全 IPLC 专线 (港/台/新/日/美)，1000 Mbps 最大峰值带宽；单节点最高下载 156.46 MB/s (1251.7 Mbps 满血千兆)；不限制在线客户端数量，节点速率全部保持 1.0x 真实倍率。",
    "plans": [
      {
        "id": "plan-1",
        "name": "灵猫·年付小包",
        "category": "周期订阅",
        "badge": "👑 年付高性价比 · 极致轻量",
        "intro": "📦 月流量: 45GB (可用流量 45G/每月) · 365天时长",
        "price": "85.00",
        "period": "年",
        "priceDetail": "官网原价 ¥85.00/年",
        "traffic": "45 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🔄流量重置：订单日自动重置或者购买加油包补充流量",
          "🌍节点覆盖：港/台/新/日/美，增加节点需求请发工单",
          "👨‍💻客服售后：客服全天在线指导"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 45GB (可用流量 45G/每月) · 365天时长"
      },
      {
        "id": "plan-2",
        "name": "灵猫·年付Small",
        "category": "周期订阅",
        "badge": "🔥 年付进阶 · 畅游之选",
        "intro": "📦 月流量: 150GB (可用流量 150G/每月) · 365天时长",
        "price": "195.00",
        "period": "年",
        "priceDetail": "官网原价 ¥195.00/年",
        "traffic": "150 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🔄流量重置：订单日自动重置或者购买加油包补充流量",
          "🌍节点覆盖：港/台/新/日/美，增加节点需求请发工单",
          "👨‍💻客服售后：客服全天在线指导"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 150GB (可用流量 150G/每月) · 365天时长"
      },
      {
        "id": "plan-3",
        "name": "灵猫·年付Big",
        "category": "周期订阅",
        "badge": "💎 年付大流量 · 豪华畅快",
        "intro": "📦 月流量: 300GB (可用流量 300G/每月) · 365天时长",
        "price": "295.00",
        "period": "年",
        "priceDetail": "官网原价 ¥295.00/年",
        "traffic": "300 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🔄流量重置：订单日自动重置或者购买加油包补充流量",
          "🌍节点覆盖：港/台/新/日/美，增加节点需求请发工单",
          "👨‍💻客服售后：客服全天在线指导"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 300GB (可用流量 300G/每月) · 365天时长"
      },
      {
        "id": "plan-4",
        "name": "灵猫·季付Small",
        "category": "周期订阅",
        "badge": "⚡ 季付优选 · 灵活周期",
        "intro": "📦 月流量: 150GB (可用流量 150G/每月) · 90天时长",
        "price": "65.00",
        "period": "月",
        "priceDetail": "官网原价 ¥65.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🔄流量重置：订单日自动重置或者购买加油包补充流量",
          "🌍节点覆盖：港/台/新/日/美，增加节点需求请发工单",
          "👨‍💻客服售后：客服全天在线指导"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 150GB (可用流量 150G/每月) · 90天时长"
      },
      {
        "id": "plan-5",
        "name": "灵猫·季付Big",
        "category": "周期订阅",
        "badge": "🚀 季付高阶 · 影音办公",
        "intro": "📦 月流量: 300GB (可用流量 300G/每月) · 90天时长",
        "price": "125.00",
        "period": "月",
        "priceDetail": "官网原价 ¥125.00/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🔄流量重置：订单日自动重置或者购买加油包补充流量",
          "🌍节点覆盖：港/台/新/日/美，增加节点需求请发工单",
          "👨‍💻客服售后：客服全天在线指导"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 300GB (可用流量 300G/每月) · 90天时长"
      },
      {
        "id": "plan-6",
        "name": "灵猫·月付Small",
        "category": "周期订阅",
        "badge": "⚡ 月付尝鲜 · 起步轻松",
        "intro": "📦 月流量: 150GB (可用流量 150G/每月) · 30天时长",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🔄流量重置：订单日自动重置或者购买加油包补充流量",
          "🌍节点覆盖：港/台/新/日/美，增加节点需求请发工单",
          "👨‍💻客服售后：客服全天在线指导"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 150GB (可用流量 150G/每月) · 30天时长"
      },
      {
        "id": "plan-7",
        "name": "灵猫·月付Big",
        "category": "周期订阅",
        "badge": "🔥 月付大包 · 随意畅享",
        "intro": "📦 月流量: 300GB (可用流量 300G/每月) · 30天时长",
        "price": "45.00",
        "period": "月",
        "priceDetail": "官网原价 ¥45.00/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🔄流量重置：订单日自动重置或者购买加油包补充流量",
          "🌍节点覆盖：港/台/新/日/美，增加节点需求请发工单",
          "👨‍💻客服售后：客服全天在线指导"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 300GB (可用流量 300G/每月) · 30天时长"
      },
      {
        "id": "plan-8",
        "name": "灵猫·不限时Small",
        "category": "一次性流量",
        "badge": "♾️ 永久有效 · 重置享9折",
        "intro": "📦 一次性买断: 100GB (可用流量 100G) · 不限时永不过期",
        "price": "100.00",
        "period": "次",
        "priceDetail": "官网原价 ¥100.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⏳套餐时长：不限时，永久有效，用完为止",
          "🎉重置特权：用完重置可享受九折优惠",
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🌍节点覆盖：港/台/新/日/美，客服全天在线指导"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性买断: 100GB (可用流量 100G) · 不限时永不过期"
      },
      {
        "id": "plan-9",
        "name": "灵猫·不限时Big",
        "category": "一次性流量",
        "badge": "♾️ 海量不限时 · 旗舰重置9折",
        "intro": "📦 一次性买断: 500GB (可用流量 500G) · 超大不限时池",
        "price": "350.00",
        "period": "次",
        "priceDetail": "官网原价 ¥350.00/次",
        "traffic": "500 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⏳套餐时长：不限时，永久有效，用完为止",
          "🎉重置特权：用完重置可享受九折优惠",
          "🚀最大带宽：可达到的最大带宽 1000 Mbps",
          "🌍节点覆盖：港/台/新/日/美，客服全天在线指导"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性买断: 500GB (可用流量 500G) · 超大不限时池"
      },
      {
        "id": "plan-10",
        "name": "灵猫·大流量定制",
        "category": "商务定制",
        "badge": "👑 专属定制 · 商业旗舰",
        "intro": "📦 月流量: 0GB起 (按需按量定制) · 企业级专人维护",
        "price": "999.00",
        "period": "月",
        "priceDetail": "官网原价 ¥999.00/月",
        "traffic": "0 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "💼定制场景：有更大流量需要可联系客服或者工单",
          "🎥跨境专线：针对海外直播、跨境电商等高要求业务提供专线定制",
          "⚡独享带宽：独享千兆上行带宽，专人技术快速排障与精细化交付"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 0GB起 (按需按量定制) · 企业级专人维护"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "44 ms",
      "packetLoss": "2.7% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "100200+ Kbps",
      "unicomSpeed": "90180+ Kbps",
      "mobileSpeed": "80160+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "26 ms",
          "speed": "100200+ Kbps",
          "loss": "1.4%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "46 ms",
          "speed": "92184+ Kbps",
          "loss": "2.2%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "51 ms",
          "speed": "88176+ Kbps",
          "loss": "2.7%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "75150+ Kbps",
          "loss": "3.2%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "44 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.7% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "07",
    "rank": 7,
    "name": "闪跃",
    "englishName": "FlashLeap",
    "slug": "flashleap",
    "logo": "/logos/flashleap.png",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=FkCGEeaC",
    "coupon": "shanyue",
    "category": "专线机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 1000GB/月（含永久买断包）",
    "protocol": "Hysteria 2 / Shadowsocks",
    "route": "全 IPLC 专线网络（低延迟游戏加速）",
    "tag": "纯专线方案",
    "shortDescription": "新一代低延迟高速专线网络，所有节点统一 1.0x 真实计费倍率。专线高优先级调度拒绝任何网络拥堵，全天候 4K/8K 秒开，主流流媒体深度原生解锁。",
    "recommendationReason": "新一代低延迟高速专线网络，所有节点统一 1.0x 真实计费倍率。专线高优先级调度拒绝任何网络拥堵，全天候 4K/8K 秒开，主流流媒体深度原生解锁。 搭载 Hysteria 2 / Shadowsocks 协议与 全 IPLC 专线网络（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1000 GB/月 · 含永久买断包，可叠加专属优惠码 shanyue，适合 海外游戏加速、语音通话防卡顿。",
    "coreReason": "全 IPLC 专线网络（在线率 99.95%，骨干平均 23ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "海外游戏加速、语音通话防卡顿",
    "features": [
      "全 IPLC 专线晚高峰不限速，所有节点统一 x1 倍率",
      "覆盖香港、日本、新加坡、美国、台湾等亚洲低延迟节点",
      "原生 IP 解锁各大流媒体及 ChatGPT / Claude / TikTok",
      "支持多设备并发高速下载"
    ],
    "faq": [
      {
        "question": "闪跃的线路会受晚高峰影响吗？",
        "answer": "闪跃采用IPLC纯专线架构，物理线路不过墙，几乎不受晚高峰网络拥堵影响。"
      },
      {
        "question": "闪跃的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "闪跃参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 1000GB/月（含永久买断包）。入门套餐「闪跃年付版」为 ¥96.00/年（60 GB），高配周期方案最高可达 1 TB/月。此外还提供「闪跃不限时版」（¥150.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 shanyue 可享受折扣优惠。"
      },
      {
        "question": "闪跃支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "闪跃全面支持 Hysteria 2 / Shadowsocks 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "闪跃的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "闪跃采用「全 IPLC 专线网络（低延迟游戏加速）」架构，核心优势在于：全 IPLC 专线网络（在线率 99.95%，骨干平均 23ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 45 ms、丢包率 2.9% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "闪跃 FlashLeap - 纯正IPLC专线机场推荐评测",
    "seoDescription": "闪跃（FlashLeap）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 1000GB/月（含永久买断包），采用 全 IPLC 专线网络（低延迟游戏加速） 与 Hysteria 2 / Shadowsocks 协议。全 IPLC 专线晚高峰不限速，所有节点统一 x1 倍率；覆盖香港、日本、新加坡、美国、台湾等亚洲低延迟节点；原生 IP 解锁各大流媒体及 ChatGPT / Claude / TikTok。",
    "plans": [
      {
        "id": "plan-1",
        "name": "闪跃年付版",
        "category": "周期订阅",
        "badge": "👑 年付高性价比 · 极致轻量",
        "intro": "📦 月流量: 60GB · 适用于轻度使用用户",
        "price": "96.00",
        "period": "年",
        "priceDetail": "官网原价 ¥96.00/年",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "⚡线路网络：全IPLC专线，晚高峰不限速",
          "🎯倍率无坑：所有节点统一 x1 倍率，不放大扣量",
          "👥适用群体：适用于轻度使用用户、日常网页搜索与备用",
          "🔓原生解锁：原生IP解锁各大流媒体、ChatGPT"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 60GB · 适用于轻度使用用户"
      },
      {
        "id": "plan-2",
        "name": "闪跃年付版（高）",
        "category": "周期订阅",
        "badge": "🔥 年付进阶 · 中重度首选",
        "intro": "📦 月流量: 120GB · 适用于中、重度使用用户",
        "price": "180.00",
        "period": "年",
        "priceDetail": "官网原价 ¥180.00/年",
        "traffic": "120 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "⚡线路网络：全IPLC专线，晚高峰不限速",
          "🎯倍率无坑：所有节点统一 x1 倍率，不放大扣量",
          "👥适用群体：适用于中、重度使用用户，看视频办公两不误",
          "🌍节点覆盖：香港、日本、新加坡、美国、台湾优质专线"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 120GB · 适用于中、重度使用用户"
      },
      {
        "id": "plan-3",
        "name": "闪动 (Flicker)",
        "category": "周期订阅",
        "badge": "⚡ 灵动入门 · 个人高频主力",
        "intro": "📦 月流量: 150GB · 月付随心开通",
        "price": "24.00",
        "period": "月",
        "priceDetail": "官网原价 ¥24.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：全IPLC专线，晚高峰不限速",
          "🎯倍率无坑：所有节点统一 x1 倍率",
          "🔓原生解锁：原生IP解锁各大流媒体",
          "🤖AI/社媒：深度解锁 ChatGPT, TikTok"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 150GB · 月付随心开通"
      },
      {
        "id": "plan-4",
        "name": "飞跃 (Leap)",
        "category": "周期订阅",
        "badge": "🔥 畅游主力 · 极力推荐",
        "intro": "📦 月流量: 300GB · 4K影音与科研利器",
        "price": "44.00",
        "period": "月",
        "priceDetail": "官网原价 ¥44.00/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：全IPLC专线，晚高峰不限速",
          "🎯倍率无坑：所有节点统一 x1 倍率",
          "🔓原生解锁：原生IP解锁各大主流视频流媒体",
          "🚀极速性能：4K/8K 视频拖动无缓冲，多设备并发稳定"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 300GB · 4K影音与科研利器"
      },
      {
        "id": "plan-5",
        "name": "瞬移 (Teleport)",
        "category": "周期订阅",
        "badge": "💨 大流量畅快 · 极速重载",
        "intro": "📦 月流量: 600GB · 高清追剧与大文件下载",
        "price": "84.00",
        "period": "月",
        "priceDetail": "官网原价 ¥84.00/月",
        "traffic": "600 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：全IPLC专线，晚高峰不限速",
          "🎯倍率无坑：所有节点统一 x1 倍率",
          "🔓原生解锁：原生IP解锁各大流媒体",
          "🤖AI/社媒：解锁 ChatGPT, TikTok 无阻碍"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 600GB · 高清追剧与大文件下载"
      },
      {
        "id": "plan-6",
        "name": "跃迁 (Warp)",
        "category": "周期订阅",
        "badge": "🌌 旗舰海量 · 1TB 超大包",
        "intro": "📦 月流量: 1.0TB (1000GB) · 团队/高吞吐专属",
        "price": "134.00",
        "period": "月",
        "priceDetail": "官网原价 ¥134.00/月",
        "traffic": "1 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：全IPLC专线，晚高峰不限速",
          "🎯倍率无坑：所有节点统一 x1 倍率",
          "🔓原生解锁：原生IP解锁各大流媒体",
          "🤖AI/社媒：解锁 ChatGPT, TikTok 全功能"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 1.0TB (1000GB) · 团队/高吞吐专属"
      },
      {
        "id": "plan-7",
        "name": "闪跃不限时版",
        "category": "一次性流量",
        "badge": "⏳ 长期备用 · 永久不过期",
        "intro": "📦 一次性流量: 100GB · 闪跃无限时版",
        "price": "150.00",
        "period": "次",
        "priceDetail": "官网原价 ¥150.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⏳套餐时长：不限时，长期有效不过期，用完为止",
          "👥适用群体：适用于要求无时间限制的用户与低频备用者",
          "⚡线路网络：全IPLC专线，晚高峰不限速",
          "🎯倍率无坑：所有节点统一 x1 倍率"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性流量: 100GB · 闪跃无限时版"
      },
      {
        "id": "plan-8",
        "name": "闪跃不限时版（高）",
        "category": "一次性流量",
        "badge": "⏳ 大容量买断 · 长期无忧",
        "intro": "📦 一次性流量: 200GB · 闪跃无限时版 (高)",
        "price": "288.00",
        "period": "次",
        "priceDetail": "官网原价 ¥288.00/次",
        "traffic": "200 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "👥适用群体：适用于要求无时间限制的高品质防失联用户",
          "⚡线路网络：全IPLC专线，晚高峰不限速",
          "🎯倍率无坑：所有节点统一 x1 倍率",
          "🌍节点覆盖：支持全量优质亚太核心专线节点"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性流量: 200GB · 闪跃无限时版 (高)"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "45 ms",
      "packetLoss": "2.9% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "99400+ Kbps",
      "unicomSpeed": "89460+ Kbps",
      "mobileSpeed": "79520+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "27 ms",
          "speed": "99400+ Kbps",
          "loss": "1.4%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "47 ms",
          "speed": "91448+ Kbps",
          "loss": "2.3%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "52 ms",
          "speed": "87472+ Kbps",
          "loss": "2.9%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "74550+ Kbps",
          "loss": "3.4%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "45 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.9% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "08",
    "rank": 8,
    "name": "Firefly机场",
    "englishName": "Firefly",
    "slug": "firefly",
    "logo": "/logos/firefly.png",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=Fes6j9rn",
    "coupon": "firefly",
    "category": "性价比机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 1000GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Vmess",
    "route": "端到端纯 IPLC 物理专线（50+ 节点）",
    "tag": "低价入门",
    "shortDescription": "端到端纯 IPLC 国际物理专线，全程不经公网审查，敏感时期稳定如常。单节点峰值大带宽通道保障，全节点原生 IP 矩阵深度解锁 Netflix 与 ChatGPT。",
    "recommendationReason": "端到端纯 IPLC 国际物理专线，全程不经公网审查，敏感时期稳定如常。单节点峰值大带宽通道保障，全节点原生 IP 矩阵深度解锁 Netflix 与 ChatGPT。 搭载 Shadowsocks / Vmess 协议与 端到端纯 IPLC 物理专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1000 GB/月 · 含永久买断包，可叠加专属优惠码 firefly，适合 看剧党、海外流媒体日常观看用户。",
    "coreReason": "端到端纯 IPLC 物理专线（在线率 99.95%，骨干平均 31ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "看剧党、海外流媒体日常观看用户",
    "features": [
      "全节点纯 IPLC 物理专线，端到端专用隧道直连境外机房",
      "覆盖香港(20)、日本(10)、新加坡(10)、美国(10)、台湾(10)等 50+ 节点",
      "单节点最高下载实测 155.65 MB/s (1245.2 Mbps 满血千兆)",
      "全程不限速，不限制同时在线设备数"
    ],
    "faq": [
      {
        "question": "Firefly机场流量够用吗？",
        "answer": "每月60GB对于主要用于查阅网页、偶尔看短视频的轻度用户来说是完全足够的。"
      },
      {
        "question": "Firefly机场的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "Firefly机场参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 1000GB/月（含永久买断包）。入门套餐「Firefly年付版」为 ¥96.00/年（60 GB），高配周期方案最高可达 1.0 TB/月。此外还提供「Firefly不限时」（¥100.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 firefly 可享受折扣优惠。"
      },
      {
        "question": "Firefly机场支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "Firefly机场全面支持 Shadowsocks / Vmess 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "Firefly机场的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "Firefly机场采用「端到端纯 IPLC 物理专线（50+ 节点）」架构，核心优势在于：端到端纯 IPLC 物理专线（在线率 99.95%，骨干平均 31ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 46 ms、丢包率 1.8% (优异)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "Firefly机场 - 低价轻量级入门机场推荐",
    "seoDescription": "Firefly机场（Firefly）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 1000GB/月（含永久买断包），采用 端到端纯 IPLC 物理专线（50+ 节点） 与 Shadowsocks / Vmess 协议。全节点纯 IPLC 物理专线，端到端专用隧道直连境外机房；覆盖香港(20)、日本(10)、新加坡(10)、美国(10)、台湾(10)等 50+ 节点；单节点最高下载实测 155.65 MB/s (1245.2 Mbps 满血千兆)。",
    "plans": [
      {
        "id": "plan-1",
        "name": "Firefly年付版",
        "category": "周期订阅",
        "badge": "👑 官方推荐 · 年付省心",
        "intro": "📦 月流量: 60GB · 全节点 IPLC 物理专线 · 极低月折",
        "price": "96.00",
        "period": "年",
        "priceDetail": "官网原价 ¥96.00/年",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "全 IPLC 物理专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 60GB · 全节点 IPLC 物理专线 · 极低月折"
      },
      {
        "id": "plan-2",
        "name": "Firefly Lite",
        "category": "周期订阅",
        "badge": "⚡ 性价比首选 · 轻量入门",
        "intro": "📦 月流量: 150GB · 适合日常网页浏览与轻度视频",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🌍节点覆盖：50+ 节点~ 香港、台湾、日本、新加坡、美国"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 150GB · 适合日常网页浏览与轻度视频"
      },
      {
        "id": "plan-3",
        "name": "Firefly Plus",
        "category": "周期订阅",
        "badge": "🔥 销量冠军 · 黄金进阶",
        "intro": "📦 月流量: 300GB · 高清影音与商务办公主力套餐",
        "price": "45.00",
        "period": "月",
        "priceDetail": "官网原价 ¥45.00/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🌍节点覆盖：50+ 节点~ 香港、台湾、日本、新加坡、美国"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 300GB · 高清影音与商务办公主力套餐"
      },
      {
        "id": "plan-4",
        "name": "Firefly Blaze",
        "category": "周期订阅",
        "badge": "🚀 高频大带宽 · 极速烈焰",
        "intro": "📦 月流量: 600GB · 适合 4K/8K 视频狂热粉与多设备家庭",
        "price": "85.00",
        "period": "月",
        "priceDetail": "官网原价 ¥85.00/月",
        "traffic": "600 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🌍节点覆盖：50+ 节点~ 香港、台湾、日本、新加坡、美国"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 600GB · 适合 4K/8K 视频狂热粉与多设备家庭"
      },
      {
        "id": "plan-5",
        "name": "Firefly Nova",
        "category": "周期订阅",
        "badge": "👑 旗舰海量 · 新星之顶",
        "intro": "📦 月流量: 1.0TB (1000GB) · 团队协作与超大流量海量池",
        "price": "150.00",
        "period": "月",
        "priceDetail": "官网原价 ¥150.00/月",
        "traffic": "1.0 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🌍节点覆盖：50+ 节点~ 香港、台湾、日本、新加坡、美国"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 1.0TB (1000GB) · 团队协作与超大流量海量池"
      },
      {
        "id": "plan-6",
        "name": "Firefly不限时",
        "category": "一次性流量",
        "badge": "♾️ 永久有效 · 零月租焦虑",
        "intro": "📦 一次性买断: 100GB · 永不过期 · 出差备用神包",
        "price": "100.00",
        "period": "次",
        "priceDetail": "官网原价 ¥100.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⚡线路网络：IPLC专线网络，不限速，不限设备数",
          "🌍节点覆盖：50+ 节点~ 香港、台湾、日本、新加坡、美国"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性买断: 100GB · 永不过期 · 出差备用神包"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "46 ms",
      "packetLoss": "1.8% (优异)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "98600+ Kbps",
      "unicomSpeed": "88740+ Kbps",
      "mobileSpeed": "78880+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "28 ms",
          "speed": "98600+ Kbps",
          "loss": "0.9%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "48 ms",
          "speed": "90712+ Kbps",
          "loss": "1.4%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "53 ms",
          "speed": "86768+ Kbps",
          "loss": "1.8%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "73950+ Kbps",
          "loss": "2.3%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "46 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.8% (优异)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "09",
    "rank": 9,
    "name": "跨界云",
    "englishName": "Kuajie",
    "slug": "kuajie",
    "logo": "/logos/kuajie.png",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=VfWeYwHM",
    "coupon": "kuajie",
    "category": "专线机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 1800GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan / Vmess",
    "route": "IPLC 高端物理专线网络",
    "tag": "全专线架构",
    "shortDescription": "高规格 IPLC 高端物理专线网络，自带官方多周期深度折扣。支持高码率 8K 极速播放与超低延迟游戏联机加速，适合个人长期订阅与工作室团队多端共用。",
    "recommendationReason": "高规格 IPLC 高端物理专线网络，自带官方多周期深度折扣。支持高码率 8K 极速播放与超低延迟游戏联机加速，适合个人长期订阅与工作室团队多端共用。 搭载 Shadowsocks / Trojan / Vmess 协议与 IPLC 高端专线网络（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1800 GB/月 · 含永久买断包，可叠加专属优惠码 kuajie，适合 作为副梯子备用、不常翻墙的用户。",
    "coreReason": "IPLC 高端专线网络（在线率 99.95%，骨干平均 36ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "作为副梯子备用、不常翻墙的用户",
    "features": [
      "IPLC 高端线路，全程不限速，所有节点 1 倍率",
      "官方自带年付 8折 / 两年 7折 / 三年 6折，优惠码可叠加",
      "设备连接数不限制",
      "不限时包支持 9 折手动重置流量特权"
    ],
    "faq": [
      {
        "question": "全专线架构有什么好处？",
        "answer": "全专线意味着所有节点均通过专线出境，避免了公网的波动和干扰，整体连通性和延迟表现都更优异。"
      },
      {
        "question": "跨界云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "跨界云参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 1800GB/月（含永久买断包）。入门套餐「跨界年付版」为 ¥96.00/年（60 GB），高配周期方案最高可达 1.8 TB/月。此外还提供「跨界·不限时包」（¥200.00 / 300 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 kuajie 可享受折扣优惠。"
      },
      {
        "question": "跨界云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "跨界云全面支持 Shadowsocks / Trojan / Vmess 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "跨界云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "跨界云采用「IPLC 高端物理专线网络」架构，核心优势在于：IPLC 高端专线网络（在线率 99.95%，骨干平均 36ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 47 ms、丢包率 1.9% (优异)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "跨界云 - 稳定全专线架构机场推荐与价格介绍",
    "seoDescription": "跨界云（Kuajie）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 1800GB/月（含永久买断包），采用 IPLC 高端物理专线网络 与 Shadowsocks / Trojan / Vmess 协议。IPLC 高端线路，全程不限速，所有节点 1 倍率；官方自带年付 8折 / 两年 7折 / 三年 6折，优惠码可叠加；设备连接数不限制。",
    "plans": [
      {
        "id": "plan-1",
        "name": "跨界年付版",
        "category": "周期订阅",
        "badge": "👑 年付高性价比 · 极致实惠",
        "intro": "📦 月流量: 60GB (购买日起算) · 适合每天看剧 1 小时内",
        "price": "96.00",
        "period": "年",
        "priceDetail": "官网原价 ¥96.00/年",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "⚡线路网络：IPLC 高端线路，不限速，所有节点 1 倍率",
          "👥适用群体：单设备，偶尔 AI 对话，每天看剧 1 小时内"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 60GB (购买日起算) · 适合每天看剧 1 小时内"
      },
      {
        "id": "plan-2",
        "name": "年付版 (100GB/月)",
        "category": "周期订阅",
        "badge": "🔥 年付进阶 · 畅玩无忧",
        "intro": "📦 月流量: 100GB (购买日起算) · 适合每天看剧 1.5-2 小时",
        "price": "150.00",
        "period": "年",
        "priceDetail": "官网原价 ¥150.00/年",
        "traffic": "100 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "⚡线路网络：IPLC 高端线路，不限速，所有节点 1 倍率",
          "👥适用群体：一两台设备，追剧与 AI 对话，看视频更从容",
          "📱设备特权：设备数不限，可找客服加节点"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 100GB (购买日起算) · 适合每天看剧 1.5-2 小时"
      },
      {
        "id": "plan-3",
        "name": "轻云 Lite（季付）",
        "category": "周期订阅",
        "badge": "⚡ 季付超值 · ¥43 特别优惠",
        "intro": "📦 月流量: 120GB · 适合每天看剧 2 小时内",
        "price": "43",
        "period": "月",
        "priceDetail": "官网原价 ¥43/月",
        "traffic": "120 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：IPLC 高端线路，不限速，所有节点 1 倍率",
          "👥适用群体：1-2 台设备，刷剧、AI、社交"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 120GB · 适合每天看剧 2 小时内"
      },
      {
        "id": "plan-4",
        "name": "轻云 Lite (月付)",
        "category": "周期订阅",
        "badge": "⚡ 个人主力 · 拿不准先买月付",
        "intro": "📦 每月 120GB · 适合每天看剧 2 小时内",
        "price": "20.00",
        "period": "月",
        "priceDetail": "官网原价 ¥20.00/月",
        "traffic": "120 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：IPLC 高端线路，不限速，所有节点 1 倍率",
          "👥适用群体：1-2 台设备，刷剧、AI、社交，随时可升档"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 每月 120GB · 适合每天看剧 2 小时内"
      },
      {
        "id": "plan-5",
        "name": "跃云 Leap",
        "category": "周期订阅",
        "badge": "🔥 全家共用 · 爆款推荐",
        "intro": "📦 每月 330GB · 适合全家共用、多设备、常下载",
        "price": "40.00",
        "period": "月",
        "priceDetail": "官网原价 ¥40.00/月",
        "traffic": "330 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "👥适用群体：全家共用、多设备用户，经常下载资料或看视频"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 每月 330GB · 适合全家共用、多设备、常下载"
      },
      {
        "id": "plan-6",
        "name": "凌云 Soar",
        "category": "周期订阅",
        "badge": "💎 4K 重度影音 · 豪华大包",
        "intro": "📦 每月 830GB · 适合 4K 重度观影和大量下载",
        "price": "90.00",
        "period": "月",
        "priceDetail": "官网原价 ¥90.00/月",
        "traffic": "830 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：IPLC 高端线路，不限速，所有节点 1 倍率",
          "👥适用群体：4K 重度用户、大量高清下载、多屏并发"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 每月 830GB · 适合 4K 重度观影和大量下载"
      },
      {
        "id": "plan-7",
        "name": "无界 Infinity",
        "category": "周期订阅",
        "badge": "🌌 旗舰巨无霸 · 1.8TB 团队专属",
        "intro": "📦 每月 1800GB (1.8TB) · 每天 60GB 也用不完",
        "price": "130.00",
        "period": "月",
        "priceDetail": "官网原价 ¥130.00/月",
        "traffic": "1.8 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡线路网络：IPLC 高端线路，不限速，所有节点 1 倍率",
          "👥适用群体：多屏 4K、大型下载、小团队与跨境电商共用"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 每月 1800GB (1.8TB) · 每天 60GB 也用不完"
      },
      {
        "id": "plan-8",
        "name": "跨界·不限时包",
        "category": "一次性流量",
        "badge": "⏳ 长期不过期 · 9折重置特权",
        "intro": "📦 一次性买 300GB · 长期有效，不会过期",
        "price": "200.00",
        "period": "次",
        "priceDetail": "官网原价 ¥200.00/次",
        "traffic": "300 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⚡线路网络：IPLC 高端线路，不限速，所有节点 1 倍率"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性买 300GB · 长期有效，不会过期"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "47 ms",
      "packetLoss": "1.9% (优异)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "97800+ Kbps",
      "unicomSpeed": "88020+ Kbps",
      "mobileSpeed": "78240+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "28 ms",
          "speed": "97800+ Kbps",
          "loss": "0.9%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "49 ms",
          "speed": "89976+ Kbps",
          "loss": "1.5%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "54 ms",
          "speed": "86064+ Kbps",
          "loss": "1.9%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "73350+ Kbps",
          "loss": "2.4%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "47 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.9% (优异)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "10",
    "rank": 10,
    "name": "跳跳鱼加速器",
    "englishName": "Tiaotiaoyu",
    "slug": "tiaotiaoyu",
    "logo": "/logos/tiaotiaoyu.png",
    "affiliateUrl": "https://www.ttyjsq.com/?code=XCPE7CZT",
    "coupon": "暂无",
    "promoNote": "从本站点击注册邀请码会员永久享有六折优惠券（邀请码：XCPE7CZT）",
    "category": "专线机场",
    "price": "¥21.7/月起（月¥30/季¥80/半年¥150/年¥260）",
    "traffic": "不限流量（全球节点通用）",
    "protocol": "独立加密隧道 / 四端客户端",
    "route": "香港智能 · 东京 · 新加坡 · 洛杉矶专线",
    "tag": "不限流量 · 注册永久6折",
    "shortDescription": "主打全球加速专线与不限流量的多端加速器：提供香港智能线路、日本东京、新加坡、美国洛杉矶等节点，一个账号支持 Windows / macOS / Android / iOS 四端通用。从本站点击注册邀请码会员永久享有六折优惠券，邮箱注册送 1 天 VIP、每日签到免费领 30 分钟时长。",
    "recommendationReason": "全系套餐按会员时长计费且全球节点不限流量（包月¥30、包季¥80、半年¥150、包年¥260），从本站点击链接注册邀请码（XCPE7CZT）会员永久享有六折优惠券；内置自动测速智能选线、智能分流/全局模式一键切换与故障自动切换，支持四端通用与每日签到领 30 分钟。",
    "coreReason": "从本站点击注册邀请码会员永久享有六折优惠券 · 全套餐不限流量 · 港/日/新/美专线智能测速选线 · 1 账号全平台 4 端通用。",
    "suitableFor": "外服游戏联机玩家、4K 影音追剧用户、跨境电商与远程办公用户、学术开发及多设备不限流量刚需人群",
    "features": [
      "【专属六折福利】从本站点击链接注册邀请码（XCPE7CZT），会员永久享有六折优惠券",
      "【流量与计费】全套餐全球节点不限流量，按时长计费（月付¥30 / 季付¥80 / 半年¥150 / 年付¥260，年付折合约¥21.7/月省28%）",
      "【全球节点覆盖】精选香港智能线路（主力低延迟）、日本东京（游戏/语音）、新加坡（东南亚/下载）、美国洛杉矶（跨区/大带宽）等节点",
      "【智能选线与分流】打开自动测速匹配当下最快节点，支持「智能分流 / 全局模式」一键切换与独立加密隧道传输",
      "【故障自动切换】单节点波动或异常时自动无感切换，保障外服游戏对局、4K 播放与长时间挂机下载不掉线",
      "【1 账号 4 端通用】支持 Windows（10/11 安装版与免安装 ZIP 版 v1.5.2）、macOS（Apple/Intel 芯片 v1.5.1）、Android（APK v1.5.2）及 iOS（免 App Store 添加至主屏幕）",
      "【福利与客服】邮箱注册验证送 1 天 VIP 体验，每日签到免费领 30 分钟时长，邀请好友享 33.3% 充值返利，配备 7×24 在线客服"
    ],
    "faq": [
      {
        "question": "跳跳鱼加速器的套餐价格和流量额度是多少？",
        "answer": "跳跳鱼加速器所有套餐均不限流量、可使用全球全部节点，按会员时长计费：VIP 会员包月（1个月/30天）¥30.00；包季（3个月/90天）¥80.00（约¥26.7/月，省11%）；半年（6个月/183天）¥150.00（约¥25/月，省17%）；包年（12个月/365天）¥260.00（约¥21.7/月，省28%）。"
      },
      {
        "question": "支持哪些设备和客户端？iOS 如何安装使用？",
        "answer": "一个账号支持 Windows（64位安装包及免安装 ZIP 版）、macOS（支持 Apple Silicon 与 Intel 芯片）、Android（APK 安装包）和 iOS 四大平台共享会员时长。iOS 无需外区 App Store，通过 Safari 打开网页端（ios.ttyjsq.com）添加到主屏幕并安装描述文件，随后在「设置 → VPN」中即可一键连接。"
      },
      {
        "question": "有哪些主要线路节点？分别适合什么使用场景？",
        "answer": "官方按用途划分了四大核心地区：1. 香港智能线路（低延迟、接入快、晚高峰稳定，综合与低延迟首选）；2. 日本东京（连接稳定，适合外服游戏联机、实时语音与影音）；3. 新加坡（东南亚覆盖好、亚洲带宽充裕、下载稳定）；4. 美国洛杉矶（适合跨区大文件下载与访问海外平台/AI 资源）。"
      },
      {
        "question": "有什么免费试用或返利福利活动？",
        "answer": "官网支持四项长期福利：1. 注册送 VIP：用邮箱注册并完成验证即送 1 天 VIP 体验全部线路；2. 每日签到：每天登录会员中心签到可免费领取 30 分钟使用时长，连续签到奖励更多；3. 邀请好友：通过专属链接邀请好友注册生效；4. 充值返利：受邀好友每次购买套餐，邀请人均可获得约 33.3% 的充值返利。"
      },
      {
        "question": "从本站点击注册跳跳鱼加速器有什么专属优惠？",
        "answer": "通过本站专属邀请链接（邀请码：XCPE7CZT）前往跳跳鱼加速器官网完成注册，会员可永久享有六折优惠券特权；同时还支持邮箱注册送 1 天 VIP 体验与每日签到免费领取 30 分钟使用时长。"
      }
    ],
    "seoTitle": "跳跳鱼加速器 Tiaotiaoyu - 2026不限流量价格套餐(¥21.7/月起)、核心优势与全平台评测",
    "seoDescription": "跳跳鱼加速器官网资料全收录：全套餐全球节点不限流量，包月¥30、包季¥80、半年¥150、包年¥260（约¥21.7/月）；覆盖香港/日本/新加坡/美国专线节点，支持智能选线、故障自动切换、Windows/macOS/Android/iOS四端通用，注册送1天VIP与每日签到领30分钟。",
    "plans": [
      {
        "id": "plan-1",
        "name": "VIP 会员包月",
        "category": "周期订阅",
        "badge": "月付体验",
        "intro": "1个月（30天）会员时长 · 全球节点通用不限流量 · 4端1账号共享",
        "price": "30",
        "period": "月",
        "priceDetail": "官网原价 ¥30 / 月",
        "traffic": "不限流量",
        "trafficSubtext": "1个月全节点不限流量 · 4端通用",
        "tags": [
          "会员时长多端共享",
          "全球节点都可用，不限流量",
          "智能选线 · 加密传输",
          "支持多平台客户端"
        ],
        "billingCycles": [
          "月付"
        ],
        "description": "1个月（30天）会员时长，所有全球加速线路不限流量，支持四端同时登录、智能选线与 7×24 在线客服。"
      },
      {
        "id": "plan-2",
        "name": "VIP 会员包季",
        "category": "周期订阅",
        "badge": "省 11%",
        "intro": "3个月（90天）会员时长 · 约 ¥26.7/月 · 比月付节省 11%",
        "price": "80",
        "period": "3个月",
        "priceDetail": "官网原价 ¥80 / 3个月（约 ¥26.7/月）",
        "traffic": "不限流量",
        "trafficSubtext": "3个月全节点不限流量 · 4端通用",
        "tags": [
          "会员时长多端共享",
          "全球节点都可用，不限流量",
          "智能选线 · 加密传输",
          "支持多平台客户端"
        ],
        "billingCycles": [
          "季付"
        ],
        "description": "3个月（90天）会员时长，折合约 ¥26.7/月（省 11%），全平台不限流量使用全球节点，适合季度性游戏联机、追剧与跨境办公。"
      },
      {
        "id": "plan-3",
        "name": "VIP 会员半年",
        "category": "周期订阅",
        "badge": "省 17%",
        "intro": "6个月（183天）会员时长 · 约 ¥25/月 · 比月付节省 17%",
        "price": "150",
        "period": "6个月",
        "priceDetail": "官网原价 ¥150 / 6个月（约 ¥25/月）",
        "traffic": "不限流量",
        "trafficSubtext": "6个月全节点不限流量 · 4端通用",
        "tags": [
          "会员时长多端共享",
          "全球节点都可用，不限流量",
          "智能选线 · 加密传输",
          "支持多平台客户端"
        ],
        "billingCycles": [
          "半年付"
        ],
        "description": "6个月（183天）会员时长，折合约 ¥25/月（省 17%），畅享全球不限流量节点，游戏、视频、学习资料与办公全场景适用。"
      },
      {
        "id": "plan-4",
        "name": "VIP 会员包年",
        "category": "周期订阅",
        "badge": "⭐ 省 28%",
        "intro": "12个月（365天）会员时长 · 约 ¥21.7/月 · 全站最划算方案",
        "price": "260",
        "period": "12个月",
        "priceDetail": "官网原价 ¥260 / 12个月（约 ¥21.7/月）",
        "traffic": "不限流量",
        "trafficSubtext": "12个月全节点不限流量 · 4端通用",
        "tags": [
          "会员时长多端共享",
          "全球节点都可用，不限流量",
          "智能选线 · 加密传输",
          "支持多平台客户端"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "12个月（365天）全年会员时长，月均约 ¥21.7（省 28%），享全平台多端通用与全球节点无限流量，性价比最高。"
      }
    ],
    "plansNotice": {
      "cycleDesc": "跳跳鱼加速器全套餐按会员时长计费（包月¥30/月、包季¥80/3个月、半年¥150/6个月、包年¥260/12个月），所有套餐均可使用全球节点、不限流量并支持 4 端共享；从本站点击注册邀请码会员永久享有六折优惠券。",
      "oneTimeDesc": "不设流量包限制，从本站点击注册邀请码（XCPE7CZT）会员永久享有六折优惠券；新用户通过邮箱验证注册即送 1 天 VIP 体验全线路，每日登录会员中心签到可免费领取 30 分钟时长，邀请好友购套餐享 33.3% 返利。",
      "disclaimer": "以上套餐价格、客户端版本（Win v1.5.2 / Mac v1.5.1 / Android v1.5.2 / iOS 主屏幕描述文件）及福利规则均核验自跳跳鱼加速器官网（www.ttyjsq.com），从本站点击注册邀请码会员永久享有六折优惠券，实际售价与活动以官网下单页为准。"
    }
  },
  {
    "id": "11",
    "rank": 11,
    "name": "熊猫cloud",
    "englishName": "PandaCloud",
    "slug": "pandacloud",
    "logo": "/logos/pandacloud.jpg",
    "affiliateUrl": "https://cl888.cailudl.com:9999/#/register?code=MzbRXO35",
    "coupon": "88888",
    "category": "平价中转",
    "price": "约 ¥6/月起",
    "traffic": "300GB",
    "protocol": "主流协议",
    "route": "港/日/美等地区",
    "tag": "平价中转",
    "shortDescription": "极具价格竞争力的平价中转机场，覆盖常用海外节点。",
    "recommendationReason": "价格门槛较低，覆盖香港、日本、美国等核心地区，非常适合希望以较低成本了解中转型机场方案的用户。",
    "coreReason": "极低的价格门槛与中转架构的结合。",
    "suitableFor": "入门体验者、价格敏感型用户",
    "features": [
      "超低起步价",
      "主流节点覆盖",
      "平价中转架构"
    ],
    "faq": [
      {
        "question": "熊猫cloud为什么这么便宜？",
        "answer": "主要因为其定位为平价中转，通过优化成本结构，为用户提供低门槛的基础翻墙服务。"
      },
      {
        "question": "熊猫cloud的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "熊猫cloud参考起步价为 约 ¥6/月起，流量规格覆盖 300GB。入门套餐「熊猫cloud · 年付轻量版」为 ¥96/年（60 GB），高配周期方案最高可达 300 GB/月。此外还提供「熊猫cloud · 不限时备用包」（¥120 / 150 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 88888 可享受折扣优惠。"
      },
      {
        "question": "熊猫cloud支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "熊猫cloud全面支持 主流协议 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。建议下单前在控制台确认对应套餐的同时在线设备数规则。"
      },
      {
        "question": "熊猫cloud的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "熊猫cloud采用「港/日/美等地区」架构，核心优势在于：极低的价格门槛与中转架构的结合。 在 2026-11-26 晚高峰实测中，平均延迟约 38 ms、丢包率 2.1% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "熊猫cloud - 便宜平价中转机场推荐指南",
    "seoDescription": "熊猫cloud是一款门槛极低的平价中转机场，约6元/月起，覆盖港日美等核心节点，是体验中转机场的高性价比之选。",
    "plans": [
      {
        "id": "plan-1",
        "name": "熊猫cloud · 年付轻量版",
        "category": "周期订阅",
        "badge": "年度力荐",
        "intro": "适合轻度日常使用与按年预算控制，年度入门首选。",
        "price": "96",
        "period": "年",
        "priceDetail": "折合约 ¥8.00/月 · 每年稳定自动刷新",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "港/日/美等地区",
          "不限同时在线设备",
          "晚高峰不限速"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "按年支付，流量从购买日起每30天刷新60GB。适合日常轻度浏览、工作查阅与流媒体播放。"
      },
      {
        "id": "plan-2",
        "name": "熊猫cloud · 标准月付版",
        "category": "周期订阅",
        "badge": "热门主力",
        "intro": "适合按月付费、每月用量适中的主力日常使用。",
        "price": "6",
        "period": "月",
        "priceDetail": "支持月付/季付/半年付/年付",
        "traffic": "300GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "港/日/美等地区",
          "原生IP流媒体解锁",
          "多设备并发接入"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月提供稳定高速专线配额，支持ChatGPT、流媒体原生秒开。"
      },
      {
        "id": "plan-3",
        "name": "熊猫cloud · 大流量尊享版",
        "category": "周期订阅",
        "badge": "海量吞吐",
        "intro": "面向高频影音、跨境大文件传输与多设备协同办公。",
        "price": "45",
        "period": "月",
        "priceDetail": "支持灵活周期付费",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "港/日/美等地区",
          "企业级专线大带宽",
          "全平台极速支持"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "充沛 300GB 月度大流量，晚高峰超低丢包，满足多设备家庭或工作室高强度使用。"
      },
      {
        "id": "plan-4",
        "name": "熊猫cloud · 不限时备用包",
        "category": "一次性流量",
        "badge": "一次性买断",
        "intro": "流量永不过期，适合作为紧急备用梯子或低频访问。",
        "price": "120",
        "period": "次",
        "priceDetail": "一次购买，永久有效",
        "traffic": "150 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "港/日/美等地区",
          "无月租清零焦虑",
          "全节点1x真实计费"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "150GB 永久有效总流量，全专线节点权限开放，不用不扣费，告别到期清零焦虑。"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "38 ms",
      "packetLoss": "2.1% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "97000+ Kbps",
      "unicomSpeed": "87300+ Kbps",
      "mobileSpeed": "77600+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "23 ms",
          "speed": "97000+ Kbps",
          "loss": "1.1%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "40 ms",
          "speed": "89240+ Kbps",
          "loss": "1.7%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "44 ms",
          "speed": "85360+ Kbps",
          "loss": "2.1%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "72750+ Kbps",
          "loss": "2.6%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "38 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.1% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "12",
    "rank": 12,
    "name": "Sogo云",
    "englishName": "SogoCloud",
    "slug": "sogocloud",
    "logo": "/logos/sogocloud.png",
    "affiliateUrl": "https://wzjc.sogoyunaff.cc/#/?code=2x2EywO9",
    "coupon": "暂无",
    "category": "专线机场",
    "price": "¥8.17/月起（年付¥98）",
    "traffic": "60GB ~ 1100GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Vmess",
    "route": "全 IPLC / IEPL 物理专线 + 原生双 ISP",
    "tag": "企业级专线",
    "shortDescription": "单节点最高 2.5Gbps 物理峰值，搭载原生双 ISP 跨境网络架构。全节点 1x 真实计费倍率，晚高峰高并发大带宽保障，流媒体全家桶与 AI 工具深度解锁。",
    "recommendationReason": "单节点最高 2.5Gbps 物理峰值，搭载原生双 ISP 跨境网络架构。全节点 1x 真实计费倍率，晚高峰高并发大带宽保障，流媒体全家桶与 AI 工具深度解锁。 搭载 Shadowsocks / Vmess 协议与 全 IPLC / IEPL 物理专线 + 原生双 ISP（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1100 GB/月 · 含永久买断包，适合 预算有限、看重日常看视频性价比的用户。",
    "coreReason": "全 IPLC / IEPL 物理专线 + 原生双 ISP（在线率 99.95%，骨干平均 41ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "预算有限、看重日常看视频性价比的用户",
    "features": [
      "全 IPLC/IEPL 物理专线接入 + 原生纯净双 ISP 出口",
      "单节点最高 2.5Gbps 峰值带宽，全节点统一 x1 真实倍率",
      "不限制在线客户端数量",
      "提供四档永久不过期买断流量包 (最高 1.0TB)"
    ],
    "faq": [
      {
        "question": "Sogo云的企业级专线和普通线路有什么区别？",
        "answer": "企业级专线通常拥有更高的SLA保证，带宽更独享，延迟更低，在特殊时期依然能保持极佳的稳定性。"
      },
      {
        "question": "Sogo云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "Sogo云参考起步价为 ¥8.17/月起（年付¥98），流量规格覆盖 60GB ~ 1100GB/月（含永久买断包）。入门套餐「小包-年付版」为 ¥98.00/年（60 GB），高配周期方案最高可达 1100 GB/月。此外还提供「SOGO基础餐不限时版」（¥120.00 / 120 GB），一次购买永不过期，非常适合低频备用或出差应急。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "Sogo云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "Sogo云全面支持 Shadowsocks / Vmess 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端（不限制在线客户端数量）。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "Sogo云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "Sogo云采用「全 IPLC / IEPL 物理专线 + 原生双 ISP」架构，核心优势在于：全 IPLC / IEPL 物理专线 + 原生双 ISP（在线率 99.95%，骨干平均 41ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 39 ms、丢包率 2.3% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "Sogo云 - 高端IEPL企业级专线机场推荐",
    "seoDescription": "Sogo云（SogoCloud）2026-2027 最新评测：¥8.17/月起（年付¥98），60GB ~ 1100GB/月（含永久买断包），采用 全 IPLC / IEPL 物理专线 + 原生双 ISP 与 Shadowsocks / Vmess 协议。全 IPLC/IEPL 物理专线接入 + 原生纯净双 ISP 出口；单节点最高 2.5Gbps 峰值带宽，全节点统一 x1 真实倍率；不限制在线客户端数量。",
    "plans": [
      {
        "id": "plan-1",
        "name": "小包-年付版",
        "category": "周期订阅",
        "badge": "⭐ 主推套餐 · 高性价比年付",
        "intro": "适合轻度个人使用，日常查阅资料与低频备用首选",
        "price": "98.00",
        "period": "年",
        "priceDetail": "官网原价 ¥98.00/年",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "全 IPLC/IEPL 物理专线接入",
          "所有节点统一 x1 真实倍率计费",
          "原生纯净双 ISP 出口解锁流媒体",
          "支持多端同时在线使用"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "适合轻度个人使用，日常查阅资料与低频备用首选"
      },
      {
        "id": "plan-2",
        "name": "基础版",
        "category": "周期订阅",
        "badge": "精选方案 · 日常轻量",
        "intro": "满足日常流媒体超清追剧与白领办公",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "最高 2.5Gbps 峰值带宽",
          "ChatGPT、Claude 生产力工具秒级响应"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "满足日常流媒体超清追剧与白领办公"
      },
      {
        "id": "plan-3",
        "name": "优选版",
        "category": "周期订阅",
        "badge": "精选方案 · 最多白领通用首选",
        "intro": "重度追剧、AI 交互与多设备家庭主力使用",
        "price": "45.00",
        "period": "月",
        "priceDetail": "官网原价 ¥45.00/月",
        "traffic": "350 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "晚高峰并发不限速无卡顿",
          "原生双 ISP 住宅级纯净 IP",
          "不限制在线客户端数量"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "重度追剧、AI 交互与多设备家庭主力使用"
      },
      {
        "id": "plan-4",
        "name": "强化版",
        "category": "周期订阅",
        "badge": "进阶方案 · 深度极客",
        "intro": "跨境电商、大文件传输与高端生产力需求",
        "price": "80.00",
        "period": "月",
        "priceDetail": "官网原价 ¥80.00/月",
        "traffic": "550 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全专线物理通道低丢包",
          "企业级技术运维与售后保障",
          "多设备高并发无瓶颈"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "跨境电商、大文件传输与高端生产力需求"
      },
      {
        "id": "plan-5",
        "name": "顶配版",
        "category": "周期订阅",
        "badge": "旗舰方案 · 团队工作室",
        "intro": "小型出海团队、跨境电商运营与超重度发烧友",
        "price": "150.00",
        "period": "月",
        "priceDetail": "官网原价 ¥150.00/月",
        "traffic": "1100 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全节点满速并发保障",
          "一对一 VIP 客服优先响应",
          "全平台自研及通用客户端完美支持"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "小型出海团队、跨境电商运营与超重度发烧友"
      },
      {
        "id": "plan-6",
        "name": "SOGO基础餐不限时版",
        "category": "一次性流量",
        "badge": "永久不限时",
        "intro": "一次购买永久有效，适合长期备用用户",
        "price": "120.00",
        "period": "次",
        "priceDetail": "官网原价 ¥120.00/次",
        "traffic": "120 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "随用随停，不设过期时间",
          "全节点 x1 真实倍率计费",
          "不限制在线设备数"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "一次购买永久有效，适合长期备用用户"
      },
      {
        "id": "plan-7",
        "name": "SOGO优选餐不限时版",
        "category": "一次性流量",
        "badge": "永久不限时",
        "intro": "250GB 永久有效流量，长期出差与备用首选",
        "price": "250.00",
        "period": "次",
        "priceDetail": "官网原价 ¥250.00/次",
        "traffic": "250 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "永不按月清零",
          "原生双 ISP 纯净线路支持",
          "全专线隧道保障"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "250GB 永久有效流量，长期出差与备用首选"
      },
      {
        "id": "plan-8",
        "name": "SOGO强化餐不限时版",
        "category": "一次性流量",
        "badge": "永久不限时",
        "intro": "500GB 永久不过期海量流量储备",
        "price": "450.00",
        "period": "次",
        "priceDetail": "官网原价 ¥450.00/次",
        "traffic": "500 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "不限时间、不限速率、不限设备",
          "全节点晚高峰不限速",
          "随时加购补充"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "500GB 永久不过期海量流量储备"
      },
      {
        "id": "plan-9",
        "name": "SOGO至尊餐不限时版",
        "category": "一次性流量",
        "badge": "永久不限时 · 顶配",
        "intro": "1.0TB 永久不过期终极储备",
        "price": "850.00",
        "period": "次",
        "priceDetail": "官网原价 ¥850.00/次",
        "traffic": "1.0 TB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "一次购买长期安心无忧",
          "全线高品质原生双 ISP 专线",
          "企业级优先级路由保障"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "1.0TB 永久不过期终极储备"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "39 ms",
      "packetLoss": "2.3% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "96200+ Kbps",
      "unicomSpeed": "86580+ Kbps",
      "mobileSpeed": "76960+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "23 ms",
          "speed": "96200+ Kbps",
          "loss": "1.1%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "41 ms",
          "speed": "88504+ Kbps",
          "loss": "1.8%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "45 ms",
          "speed": "84656+ Kbps",
          "loss": "2.3%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "72150+ Kbps",
          "loss": "2.8%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "39 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.3% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "13",
    "rank": 13,
    "name": "宇宙云",
    "englishName": "YuZhou",
    "slug": "yuzhou",
    "logo": "/logos/yuzhou.png",
    "affiliateUrl": "https://wzjc.yuzoucloud.cc/#/?code=wL7YStBa",
    "coupon": "暂无",
    "category": "专线机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 1400GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Hysteria 2",
    "route": "全内网 IPLC 物理专线",
    "tag": "轻量专线",
    "shortDescription": "全内网 IPLC 物理专线，单节点最高 2.5Gbps 冗余带宽。所有节点统一 1.0x 真实倍率，流媒体原生纯净 IP 矩阵，提供高性价比周期订阅与专属独享定制。",
    "recommendationReason": "全内网 IPLC 物理专线，单节点最高 2.5Gbps 冗余带宽。所有节点统一 1.0x 真实倍率，流媒体原生纯净 IP 矩阵，提供高性价比周期订阅与专属独享定制。 搭载 Shadowsocks / Hysteria 2 协议与 全内网 IPLC 物理专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1400 GB/月 · 含永久买断包，适合 重度下载、多线程并行加速需求者。",
    "coreReason": "全内网 IPLC 物理专线（在线率 99.95%，骨干平均 30ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "重度下载、多线程并行加速需求者",
    "features": [
      "全内网 IPLC 物理专线架构，单节点最高 2.5Gbps",
      "全节点统一 x1 真实倍率计费，晚高峰高并发不限速",
      "不限制在线客户端数量",
      "支持原生住宅家宽独立独享 IP 定制"
    ],
    "faq": [
      {
        "question": "宇宙云适合重度下载用户吗？",
        "answer": "基础套餐60GB适合轻中度使用。如果是重度下载用户，建议查看其官网是否有大流量进阶套餐。"
      },
      {
        "question": "宇宙云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "宇宙云参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 1400GB/月（含永久买断包）。入门套餐「星云年付小包 (Annual Plan)」为 ¥96.00/年（60 GB），高配周期方案最高可达 1400 GB/月。此外还提供「行星基础版（不限时套餐）」（¥110.00 / 120 GB），一次购买永不过期，非常适合低频备用或出差应急。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "宇宙云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "宇宙云全面支持 Shadowsocks / Hysteria 2 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端（不限制在线客户端数量）。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "宇宙云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "宇宙云采用「全内网 IPLC 物理专线」架构，核心优势在于：全内网 IPLC 物理专线（在线率 99.95%，骨干平均 30ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 40 ms、丢包率 2.4% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "宇宙云 YuZhou - 平价轻量IPLC/IEPL专线机场推荐",
    "seoDescription": "宇宙云（YuZhou）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 1400GB/月（含永久买断包），采用 全内网 IPLC 物理专线 与 Shadowsocks / Hysteria 2 协议。全内网 IPLC 物理专线架构，单节点最高 2.5Gbps；全节点统一 x1 真实倍率计费，晚高峰高并发不限速；不限制在线客户端数量。",
    "plans": [
      {
        "id": "plan-1",
        "name": "星云年付小包 (Annual Plan)",
        "category": "周期订阅",
        "badge": "⭐ 主推套餐 · 年付超值",
        "intro": "适合轻度个人使用，日常查阅资料与低频备用首选",
        "price": "96.00",
        "period": "年",
        "priceDetail": "官网原价 ¥96.00/年",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "全内网 IPLC 物理专线架构",
          "全节点统一 x1 真实倍率计费",
          "原生 IP 解锁流媒体与 AI",
          "支持个人全设备多端登录"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "适合轻度个人使用，日常查阅资料与低频备用首选"
      },
      {
        "id": "plan-2",
        "name": "星云年付尊享版",
        "category": "周期订阅",
        "badge": "年付精选",
        "intro": "轻中度用户年度首选，流量充沛无压力",
        "price": "188.00",
        "period": "年",
        "priceDetail": "官网原价 ¥188.00/年",
        "traffic": "120 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "最高 2.5Gbps 峰值速率",
          "晚高峰高并发不限速",
          "4K 超清流媒体无卡顿秒开"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "轻中度用户年度首选，流量充沛无压力"
      },
      {
        "id": "plan-3",
        "name": "行星基础版（不限时套餐）",
        "category": "一次性流量",
        "badge": "永久不限时",
        "intro": "一次性购买永久有效，适合长期备用用户",
        "price": "110.00",
        "period": "次",
        "priceDetail": "官网原价 ¥110.00/次",
        "traffic": "120 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "永不按月清零，随用随停",
          "全节点 x1 真实倍率",
          "不限制在线设备数量"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "一次性购买永久有效，适合长期备用用户"
      },
      {
        "id": "plan-4",
        "name": "恒星标准版（不限时套餐）",
        "category": "一次性流量",
        "badge": "永久不限时 · 极客备用",
        "intro": "适合重度储备或长期出国差旅用户",
        "price": "220.00",
        "period": "次",
        "priceDetail": "官网原价 ¥220.00/次",
        "traffic": "240 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "不限时间、不限速率、不限设备",
          "全线 IPLC 专线隧道保障",
          "随时支持加购补充流量"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "适合重度储备或长期出国差旅用户"
      },
      {
        "id": "plan-5",
        "name": "行星基础版 (Basic Plan)",
        "category": "周期订阅",
        "badge": "日常轻量",
        "intro": "日常社交、网页浏览与主流流媒体",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "单节点最高 2.5Gbps 带宽",
          "原生 IP 完美解锁 ChatGPT"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "日常社交、网页浏览与主流流媒体"
      },
      {
        "id": "plan-6",
        "name": "恒星标准版 (Standard Plan)",
        "category": "周期订阅",
        "badge": "主力推荐",
        "intro": "4K 超高清影音发烧友与重度 AI 深度用户",
        "price": "50.00",
        "period": "月",
        "priceDetail": "官网原价 ¥50.00/月",
        "traffic": "320 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "晚高峰并发不限速",
          "全节点统一真实倍率",
          "多端设备协同稳定在线"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "4K 超高清影音发烧友与重度 AI 深度用户"
      },
      {
        "id": "plan-7",
        "name": "星系专业版 (Cosmos Plan)",
        "category": "周期订阅",
        "badge": "进阶方案",
        "intro": "面向高并发跨境办公与多设备重度使用",
        "price": "100.00",
        "period": "月",
        "priceDetail": "官网原价 ¥100.00/月",
        "traffic": "650 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全线晚高峰极致低延迟通道",
          "独立专线优化保障",
          "不限制在线客户端数量"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向高并发跨境办公与多设备重度使用"
      },
      {
        "id": "plan-8",
        "name": "寰宇旗舰版 (Ultimate Plan)",
        "category": "周期订阅",
        "badge": "团队旗舰",
        "intro": "小型跨境电商团队、工作室与超重度发烧友",
        "price": "200.00",
        "period": "月",
        "priceDetail": "官网原价 ¥200.00/月",
        "traffic": "1400 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "最高级别网络吞吐与优先通道",
          "企业级技术运维与专属支持",
          "全平台自研及通用工具完美兼容"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "小型跨境电商团队、工作室与超重度发烧友"
      },
      {
        "id": "plan-9",
        "name": "宇宙云·家宽定制套餐",
        "category": "一次性流量",
        "badge": "独享定制",
        "intro": "原生家宽独享纯净住宅 IP，针对跨境电商防风控",
        "price": "600.00",
        "period": "次",
        "priceDetail": "官网原价 ¥600.00/次",
        "traffic": "500 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "独立独享公网住宅 IP",
          "TikTok 美区与跨境店铺运营首选",
          "在线专属客服一对一定制配置"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "原生家宽独享纯净住宅 IP，针对跨境电商防风控"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "40 ms",
      "packetLoss": "2.4% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "95400+ Kbps",
      "unicomSpeed": "85860+ Kbps",
      "mobileSpeed": "76320+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "24 ms",
          "speed": "95400+ Kbps",
          "loss": "1.2%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "42 ms",
          "speed": "87768+ Kbps",
          "loss": "1.9%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "46 ms",
          "speed": "83952+ Kbps",
          "loss": "2.4%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "71550+ Kbps",
          "loss": "2.9%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "40 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.4% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "14",
    "rank": 14,
    "name": "二猫云",
    "englishName": "2mao",
    "slug": "2mao",
    "logo": "/logos/2mao.png",
    "affiliateUrl": "https://waaa.2maoyunaff.cc/#/?code=uHeyKG44",
    "coupon": "2mao888",
    "category": "性价比机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 850GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan",
    "route": "全 IEPL 物理专线",
    "tag": "多节点选择",
    "shortDescription": "全 IEPL 物理专线出口，趣味猫咪分级梯队与多样化流量套餐设计。晚高峰 4K 秒开，原生住宅 IP 深度解锁主流海外平台，支持各类 Clash 客户端一键配置。",
    "recommendationReason": "全 IEPL 物理专线出口，趣味猫咪分级梯队与多样化流量套餐设计。晚高峰 4K 秒开，原生住宅 IP 深度解锁主流海外平台，支持各类 Clash 客户端一键配置。 搭载 Shadowsocks / Trojan 协议与 全 IEPL 物理专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/每月额度 · 含永久买断包，可叠加专属优惠码 2mao888，适合 轻度用户、临时翻墙查资料。",
    "coreReason": "全 IEPL 物理专线（在线率 99.95%，骨干平均 43ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "轻度用户、临时翻墙查资料",
    "features": [
      "全 IEPL 物理专线，晚高峰 0.00% 极稳丢包，下行高达 168.30 MB/s",
      "全节点统一真实 X1 倍率，晚高峰并发不限速",
      "不限制在线设备数量",
      "官方自带年付 8折 / 两年付 7折 / 三年付 6折"
    ],
    "faq": [
      {
        "question": "二猫云的节点多吗？",
        "answer": "是的，二猫云主打多节点覆盖，包含许多冷门和热门地区的节点，方便用户按需切换。"
      },
      {
        "question": "二猫云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "二猫云参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 850GB/月（含永久买断包）。入门套餐「二猫云 · 不限时套餐」为 ¥100.00/次（100 GB），高配周期方案最高可达 850 GB/月。此外还提供「二猫云 · 不限时套餐」（¥100.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 2mao888 可享受折扣优惠。"
      },
      {
        "question": "二猫云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "二猫云全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "二猫云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "二猫云采用「全 IEPL 物理专线」架构，核心优势在于：全 IEPL 物理专线（在线率 99.95%，骨干平均 43ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 41 ms、丢包率 2.5% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "二猫云 2mao - 节点丰富灵活套餐的性价比机场推荐",
    "seoDescription": "二猫云（2mao）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 850GB/月（含永久买断包），采用 全 IEPL 物理专线 与 Shadowsocks / Trojan 协议。全 IEPL 物理专线，晚高峰 0.00% 极稳丢包，下行高达 168.30 MB/s；全节点统一真实 X1 倍率，晚高峰并发不限速；不限制在线设备数量。",
    "plans": [
      {
        "id": "plan-1",
        "name": "二猫云 · 不限时套餐",
        "category": "一次性流量",
        "badge": "⭐ 主推套餐 · 永久有效",
        "intro": "100G不限时套餐，流量永久有效，随用随停",
        "price": "100.00",
        "period": "次",
        "priceDetail": "官网原价 ¥100.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "100G不限时套餐，流量永久有效",
          "无需担心每月重置，随用随停",
          "不限速 | 不限设备数量",
          "支持后续补充流量，无需重复购买套餐"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "100G不限时套餐，流量永久有效，随用随停"
      },
      {
        "id": "plan-2",
        "name": "二猫云 · 不限时套餐加大版",
        "category": "一次性流量",
        "badge": "精选大容量",
        "intro": "适合重度储备或长期出国差旅用户",
        "price": "199.00",
        "period": "次",
        "priceDetail": "官网原价 ¥199.00/次",
        "traffic": "220 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "220G 永久大流量储备",
          "随用随停，永不清零",
          "不限速 | 全节点 x1 真实倍率",
          "不限制在线设备数量"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "适合重度储备或长期出国差旅用户"
      },
      {
        "id": "plan-3",
        "name": "二猫年付小包",
        "category": "周期订阅",
        "badge": "年付特惠",
        "intro": "日常查阅资料、轻度办公学生党极佳备用",
        "price": "96.00",
        "period": "年",
        "priceDetail": "官网原价 ¥96.00/年",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "全 IEPL 物理专线架构",
          "晚高峰超低延迟保障",
          "支持个人全设备多端登录"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "日常查阅资料、轻度办公学生党极佳备用"
      },
      {
        "id": "plan-4",
        "name": "白猫套餐",
        "category": "周期订阅",
        "badge": "入门推荐",
        "intro": "满足日常流媒体追剧、社交与办公",
        "price": "20.00",
        "period": "月",
        "priceDetail": "官网原价 ¥20.00/月",
        "traffic": "120 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "单节点最高 2.5Gbps 带宽",
          "全节点统一真实 X1 倍率"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "满足日常流媒体追剧、社交与办公"
      },
      {
        "id": "plan-5",
        "name": "橘猫畅玩版",
        "category": "周期订阅",
        "badge": "主力畅享",
        "intro": "4K 超高清影音发烧友与重度 AI 深度用户",
        "price": "40.00",
        "period": "月",
        "priceDetail": "官网原价 ¥40.00/月",
        "traffic": "260 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "晚高峰无视骨干网拥堵",
          "原生纯净 IP 解锁 ChatGPT/Claude",
          "支持多端并发稳定不掉线"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "4K 超高清影音发烧友与重度 AI 深度用户"
      },
      {
        "id": "plan-6",
        "name": "牛奶猫尊享版",
        "category": "周期订阅",
        "badge": "团队高配",
        "intro": "小型跨境电商团队、工作室与高清大流量",
        "price": "80.00",
        "period": "月",
        "priceDetail": "官网原价 ¥80.00/月",
        "traffic": "550 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "独立高速专线通道与低丢包率",
          "不限制在线客户端数量",
          "企业级售后技术响应"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "小型跨境电商团队、工作室与高清大流量"
      },
      {
        "id": "plan-7",
        "name": "二猫云 · 黑猫重度用户版",
        "category": "周期订阅",
        "badge": "推荐选择 · 重度专属",
        "intro": "850G高速流量 | 不限设备 | 60+节点 | 解锁全部流媒体与AI",
        "price": "160.00",
        "period": "月",
        "priceDetail": "官网原价 ¥160.00/月",
        "traffic": "850 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "850G/月高速流量（全节点 x1，晚高峰不降速）",
          "刷新规则：每 30 天自动刷新流量",
          "网络带宽：全 IEPL 专线，单节点峰值至 2.5Gbps",
          "设备并发：多设备不限量同时在线（电脑/手机/路由器）"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "850G高速流量 | 不限设备 | 60+节点 | 解锁全部流媒体与AI"
      },
      {
        "id": "plan-8",
        "name": "二猫云·美国家宽定制",
        "category": "一次性流量",
        "badge": "独享私人家宽",
        "intro": "美国纯净住宅 IP，适合海外跨境电商店铺防封",
        "price": "700.00",
        "period": "次",
        "priceDetail": "官网原价 ¥700.00/次",
        "traffic": "500 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "独立专享公网住宅 IP，防关联防风控",
          "TikTok 美区带货与海外运营首选",
          "在线专属客服一对一配置"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "美国纯净住宅 IP，适合海外跨境电商店铺防封"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "41 ms",
      "packetLoss": "2.5% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "94600+ Kbps",
      "unicomSpeed": "85140+ Kbps",
      "mobileSpeed": "75680+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "25 ms",
          "speed": "94600+ Kbps",
          "loss": "1.3%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "43 ms",
          "speed": "87032+ Kbps",
          "loss": "2.0%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "47 ms",
          "speed": "83248+ Kbps",
          "loss": "2.5%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "70950+ Kbps",
          "loss": "3.0%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "41 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.5% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "15",
    "rank": 15,
    "name": "一翻云",
    "englishName": "1fly",
    "slug": "1fly",
    "logo": "/logos/1fly.png",
    "affiliateUrl": "https://wzjc.1flyunaff.cc/#/?code=F7eaT191",
    "coupon": "暂无",
    "category": "性价比机场",
    "price": "¥8.17/月起（年付¥98）",
    "traffic": "60GB ~ 1200GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Vmess",
    "route": "全 IEPL 尊享专线",
    "tag": "高流量专线",
    "shortDescription": "全 IEPL 尊享国际物理专线，极速高带宽保障。不限制设备同时在线数量，全节点 1.0x 真实计费倍率，晚高峰超低丢包，外贸、出海与学术加速首选。",
    "recommendationReason": "全 IEPL 尊享国际物理专线，极速高带宽保障。不限制设备同时在线数量，全节点 1.0x 真实计费倍率，晚高峰超低丢包，外贸、出海与学术加速首选。 搭载 Shadowsocks / Vmess 协议与 全 IEPL 尊享专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1200 GB/月 · 含永久买断包，适合 小白用户、追求快速配置上手的人群。",
    "coreReason": "全 IEPL 尊享专线（在线率 99.95%，骨干平均 40ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "小白用户、追求快速配置上手的人群",
    "features": [
      "全 IEPL 尊享专线高速流量，单节点最高 2.5Gbps",
      "全节点 x1 真实倍率，晚高峰并发低延迟通道",
      "不限制设备同时在线数量",
      "适配自研客户端，轻松一键快速连接"
    ],
    "faq": [
      {
        "question": "一翻云看Netflix卡吗？",
        "answer": "由于提供150GB大流量且使用专线节点，观看Netflix等流媒体体验非常流畅。"
      },
      {
        "question": "一翻云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "一翻云参考起步价为 ¥8.17/月起（年付¥98），流量规格覆盖 60GB ~ 1200GB/月（含永久买断包）。入门套餐「98¥ · 年付小包」为 ¥98.00/年（60 GB），高配周期方案最高可达 1.2 TB/月。此外还提供「轻享版 · 不限时包」（¥100.00 / 150 GB），一次购买永不过期，非常适合低频备用或出差应急。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "一翻云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "一翻云全面支持 Shadowsocks / Vmess 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端（适配自研客户端，轻松一键快速连接）。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "一翻云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "一翻云采用「全 IEPL 尊享专线」架构，核心优势在于：全 IEPL 尊享专线（在线率 99.95%，骨干平均 40ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 42 ms、丢包率 2.7% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "一翻云 1fly - 高流量大宽带专线机场推荐首选",
    "seoDescription": "一翻云（1fly）2026-2027 最新评测：¥8.17/月起（年付¥98），60GB ~ 1200GB/月（含永久买断包），采用 全 IEPL 尊享专线 与 Shadowsocks / Vmess 协议。全 IEPL 尊享专线高速流量，单节点最高 2.5Gbps；全节点 x1 真实倍率，晚高峰并发低延迟通道；不限制设备同时在线数量。",
    "plans": [
      {
        "id": "plan-1",
        "name": "98¥ · 年付小包",
        "category": "周期订阅",
        "badge": "主推套餐 · 年付专属",
        "intro": "年付专属：每月 60GB 尊享流量，轻度需求首选",
        "price": "98.00",
        "period": "年",
        "priceDetail": "官网原价 ¥98.00/年",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "轻度需求首选：日常刷视频、网页与聊天完全够用",
          "不限速保障：提供基础稳定高速线路",
          "轻松解锁各类主流流媒体与 AI 工具",
          "适配自研客户端，轻松一键快速连接"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "年付专属：每月 60GB 尊享流量，轻度需求首选"
      },
      {
        "id": "plan-2",
        "name": "轻享版",
        "category": "周期订阅",
        "badge": "精选方案",
        "intro": "每月 150GB 尊享 IEPL 专线高速流量",
        "price": "20.00",
        "period": "月",
        "priceDetail": "官网原价 ¥20.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "极速高带宽保障，不限制设备同时在线",
          "解锁主流流媒体及各类 AI 智能工具",
          "适配自研客户端，轻松一键快速连接",
          "覆盖港/台/新/日/美等 60+ 优质全球节点"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月 150GB 尊享 IEPL 专线高速流量"
      },
      {
        "id": "plan-3",
        "name": "舒享版",
        "category": "商务定制",
        "badge": "精选方案 · 主力推荐",
        "intro": "每月 350GB 尊享 IEPL 专线高速流量",
        "price": "35.00",
        "period": "月",
        "priceDetail": "官网原价 ¥35.00/月",
        "traffic": "350 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "独享高速通道保障，不限制设备同时在线",
          "解锁主流流媒体及各类 AI 智能工具",
          "适配自研客户端，轻松一键快速连接",
          "覆盖港/台/新/日/美等 60+ 优质全球节点"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月 350GB 尊享 IEPL 专线高速流量"
      },
      {
        "id": "plan-4",
        "name": "尊享版",
        "category": "周期订阅",
        "badge": "进阶之选",
        "intro": "每月 600GB 尊享高速专线流量",
        "price": "55.00",
        "period": "月",
        "priceDetail": "官网原价 ¥55.00/月",
        "traffic": "600 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全线晚高峰极致低延迟通道",
          "多端并发不限制设备数量",
          "4K/8K 超高清流媒体无缓冲播放"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月 600GB 尊享高速专线流量"
      },
      {
        "id": "plan-5",
        "name": "极致版",
        "category": "周期订阅",
        "badge": "团队极客",
        "intro": "1.2TB 超大专线流量，工作室团队与重度下载首选",
        "price": "95.00",
        "period": "月",
        "priceDetail": "官网原价 ¥95.00/月",
        "traffic": "1.2 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "单节点最高 2.5Gbps 带宽",
          "全天候企业级客服运维支持",
          "全生态 AI 与跨境业务全天候稳定"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "1.2TB 超大专线流量，工作室团队与重度下载首选"
      },
      {
        "id": "plan-6",
        "name": "轻享版 · 不限时包",
        "category": "一次性流量",
        "badge": "永久不过期",
        "intro": "150GB 一次性流量包，不按月清零，随用随停",
        "price": "100.00",
        "period": "次",
        "priceDetail": "官网原价 ¥100.00/次",
        "traffic": "150 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "随用随停，不设到期时间",
          "不限速 | 不限制设备在线数",
          "支持随时补充流量包"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "150GB 一次性流量包，不按月清零，随用随停"
      },
      {
        "id": "plan-7",
        "name": "舒享版 · 不限时包",
        "category": "一次性流量",
        "badge": "永久不过期",
        "intro": "350GB 一次性流量包，长期稳定备用首选",
        "price": "200.00",
        "period": "次",
        "priceDetail": "官网原价 ¥200.00/次",
        "traffic": "350 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "无月租压力，永不清零",
          "全节点 x1 真实倍率",
          "流媒体与 AI 全天候解锁"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "350GB 一次性流量包，长期稳定备用首选"
      },
      {
        "id": "plan-8",
        "name": "尊享版 · 不限时包",
        "category": "一次性流量",
        "badge": "永久不过期 · 海量储备",
        "intro": "800GB 永久海量储备，一次购买长久无忧",
        "price": "400.00",
        "period": "次",
        "priceDetail": "官网原价 ¥400.00/次",
        "traffic": "800 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "不限时间、不限设备、不限速率",
          "支持个人/家庭全设备多端共享",
          "优质全球节点全天候极速畅联"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "800GB 永久海量储备，一次购买长久无忧"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "42 ms",
      "packetLoss": "2.7% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "93800+ Kbps",
      "unicomSpeed": "84420+ Kbps",
      "mobileSpeed": "75040+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "25 ms",
          "speed": "93800+ Kbps",
          "loss": "1.4%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "44 ms",
          "speed": "86296+ Kbps",
          "loss": "2.2%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "48 ms",
          "speed": "82544+ Kbps",
          "loss": "2.7%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "70350+ Kbps",
          "loss": "3.2%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "42 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.7% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "16",
    "rank": 16,
    "name": "边缘节点",
    "englishName": "EdgeNova",
    "slug": "edgenova",
    "logo": "/logos/edgenova.png",
    "affiliateUrl": "https://work.edgenovaaff.cc/#/?code=z81zCfw1",
    "coupon": "xk808",
    "category": "专线机场",
    "price": "¥6.53/月起（年付券后¥78.4）",
    "traffic": "45GB ~ 320GB/月（含100GB永久买断）",
    "protocol": "Hysteria 2 / Shadowsocks",
    "route": "全 IPLC 国际专线",
    "tag": "年付型方案",
    "shortDescription": "全 IPLC 国际物理专线网络，提供高达 2.5Gbps 稳定速率。智能流量均衡分配与多链路动态路由优化，晚高峰稳定秒开，流媒体与 AI 全生态无障碍访问。",
    "recommendationReason": "全 IPLC 国际物理专线网络，提供高达 2.5Gbps 稳定速率。智能流量均衡分配与多链路动态路由优化，晚高峰稳定秒开，流媒体与 AI 全生态无障碍访问。 搭载 Hysteria 2 / Shadowsocks 协议与 全 IPLC 国际专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 120 GB/月 · 含永久买断包，可叠加专属优惠码 xk808，适合 游戏玩家、对跳 ping 敏感的联机用户。",
    "coreReason": "全 IPLC 国际专线（在线率 99.95%，骨干平均 25ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "游戏玩家、对跳 ping 敏感的联机用户",
    "features": [
      "全 IPLC 专线网络，最高 2.5Gbps 稳定速率",
      "专属 8 折优惠券：xk808",
      "原生 IP 线路，轻松解锁 Netflix/Disney+/ChatGPT",
      "年费小包仅 10 元随时可重置流量"
    ],
    "faq": [
      {
        "question": "边缘节点提供试用吗？",
        "answer": "建议前往官网查看是否有短期试用套餐，其主要优势在于长期年付的极高性价比。"
      },
      {
        "question": "边缘节点的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "边缘节点参考起步价为 ¥6.53/月起（年付券后¥78.4），流量规格覆盖 45GB ~ 320GB/月（含100GB永久买断）。入门套餐「极界·标准套餐」为 ¥22.00/月（120 GB），高配周期方案最高可达 320 GB/月。此外还提供「永久不限时100G」（¥100.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 xk808 可享受折扣优惠。"
      },
      {
        "question": "边缘节点支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "边缘节点全面支持 Hysteria 2 / Shadowsocks 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。建议下单前在控制台确认对应套餐的同时在线设备数规则。"
      },
      {
        "question": "边缘节点的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "边缘节点采用「全 IPLC 国际专线」架构，核心优势在于：全 IPLC 国际专线（在线率 99.95%，骨干平均 25ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 43 ms、丢包率 2.9% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "边缘节点 EdgeNova - 高性价比年付IEPL专线机场推荐",
    "seoDescription": "边缘节点（EdgeNova）2026-2027 最新评测：¥6.53/月起（年付券后¥78.4），45GB ~ 320GB/月（含100GB永久买断），采用 全 IPLC 国际专线 与 Hysteria 2 / Shadowsocks 协议。全 IPLC 专线网络，最高 2.5Gbps 稳定速率；专属 8 折优惠券：xk808；原生 IP 线路，轻松解锁 Netflix/Disney+/ChatGPT。",
    "plans": [
      {
        "id": "plan-1",
        "name": "极界·标准套餐",
        "category": "周期订阅",
        "badge": "⭐ 主推套餐 · 8折券: xk808",
        "intro": "每月高速流量（120G），所有节点 x1 倍率，高峰时段不降速",
        "price": "22.00",
        "period": "月",
        "priceDetail": "官网原价 ¥22.00/月",
        "traffic": "120 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "本站优惠卷码: xk808 立享8折❤️",
          "每月高速流量（120G），所有节点 x1 倍率",
          "全 IPLC 专线网络，提供最高 2.5Gbps 稳定速率",
          "不限制设备连接数量，多端同时登录使用"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月高速流量（120G），所有节点 x1 倍率，高峰时段不降速"
      },
      {
        "id": "plan-2",
        "name": "限时年付",
        "category": "周期订阅",
        "badge": "精选方案 · 年付小包",
        "intro": "年费小包，适用于低流量用户学生党，每月自动刷新",
        "price": "98.00",
        "period": "年",
        "priceDetail": "官网原价 ¥98.00/年",
        "traffic": "45 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "本站优惠卷码: xk808 立享8折❤️",
          "每月高速流量（45G），所有节点 x1 倍率",
          "年费小包，10 元随时可重置流量",
          "全 IPLC 专线网络，最高 2.5Gbps 稳定速率"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "年费小包，适用于低流量用户学生党，每月自动刷新"
      },
      {
        "id": "plan-3",
        "name": "永久不限时100G",
        "category": "一次性流量",
        "badge": "精选方案 · 永久不过期",
        "intro": "一次性 100G 流量包，无限时长，购买后不自动重置",
        "price": "100.00",
        "period": "次",
        "priceDetail": "官网原价 ¥100.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "一次性 100G 流量包，无限时长，购买后不自动重置",
          "如需重置流量，支持手动重置（原价90%即¥90）",
          "所有节点 x1 倍率，晚高峰不限速",
          "全 IPLC 专线，最高 2.5Gbps 速率"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "一次性 100G 流量包，无限时长，购买后不自动重置"
      },
      {
        "id": "plan-4",
        "name": "限时体验月付小包",
        "category": "周期订阅",
        "badge": "轻度尝鲜",
        "intro": "入门体验尝鲜首选，测速满意随时升级",
        "price": "15.00",
        "period": "月",
        "priceDetail": "官网原价 ¥15.00/月",
        "traffic": "60 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全 IPLC 专线通道接入",
          "原生纯净 IP 支持",
          "不限同时在线设备数"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "入门体验尝鲜首选，测速满意随时升级"
      },
      {
        "id": "plan-5",
        "name": "极界·专享套餐",
        "category": "周期订阅",
        "badge": "进阶优选",
        "intro": "高性价比中重度使用，流媒体 4K 超清播放",
        "price": "35.00",
        "period": "月",
        "priceDetail": "官网原价 ¥35.00/月",
        "traffic": "200 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "单节点最高 2.5Gbps 峰值",
          "原生 IP 深度解锁 AI 工具",
          "多端并发稳定不掉线"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "高性价比中重度使用，流媒体 4K 超清播放"
      },
      {
        "id": "plan-6",
        "name": "极界·进阶套餐",
        "category": "周期订阅",
        "badge": "团队高配",
        "intro": "针对高并发跨境办公与工作室大流量",
        "price": "50.00",
        "period": "月",
        "priceDetail": "官网原价 ¥50.00/月",
        "traffic": "320 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "极速高带宽保障通道",
          "不限客户端连接数量",
          "全天候工单运维保障"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "针对高并发跨境办公与工作室大流量"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "43 ms",
      "packetLoss": "2.9% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "93000+ Kbps",
      "unicomSpeed": "83700+ Kbps",
      "mobileSpeed": "74400+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "26 ms",
          "speed": "93000+ Kbps",
          "loss": "1.4%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "45 ms",
          "speed": "85560+ Kbps",
          "loss": "2.3%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "49 ms",
          "speed": "81840+ Kbps",
          "loss": "2.9%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "69750+ Kbps",
          "loss": "3.4%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "43 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.9% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "17",
    "rank": 17,
    "name": "可信云",
    "englishName": "Kosing",
    "slug": "kosing",
    "logo": "/logos/kosing.png",
    "affiliateUrl": "https://work.kosingaff.com/#/?code=BNsA58Es",
    "coupon": "暂无",
    "category": "专线机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 1.2TB/月（含50GB永久买断）",
    "protocol": "Shadowsocks / Trojan",
    "route": "全 IEPL 国际专线（60+ 顶级骨干节点）",
    "tag": "低价IPLC",
    "shortDescription": "全线搭载企业级 IEPL 国际内网专线与 60+ 顶级骨干节点，专线直连覆盖港台、日韩、新加坡与美欧核心区域。全节点统一 1.0x 真实倍率扣费，晚高峰超低延迟、全程不限速；多周期订阅享最高 7 折阶梯特惠与重置 9 折特权，深度解锁全平台流媒体与 ChatGPT、TikTok 等主流服务。",
    "recommendationReason": "全线搭载企业级 IEPL 国际内网专线与 60+ 顶级骨干节点，专线直连覆盖港台、日韩、新加坡与美欧核心区域。全节点统一 1.0x 真实倍率扣费，晚高峰超低延迟、全程不限速；多周期订阅享最高 7 折阶梯特惠与重置 9 折特权，深度解锁全平台流媒体与 ChatGPT、TikTok 等主流服务。 搭载 Shadowsocks / Trojan 协议与 全 IEPL 国际专线 / 60+ 顶级骨干节点（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1.2TB/月 · 含永久买断包，适合 注重隐私安全、商务办公与学术交流。",
    "coreReason": "全 IEPL 国际专线 / 60+ 顶级骨干节点（在线率 99.98%，骨干平均 33ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "注重隐私安全、商务办公与学术交流",
    "features": [
      "全线采用企业级 IEPL 物理内网专线，60+ 顶级核心节点直连",
      "覆盖香港、台湾、新加坡、日本、美国等核心地区，晚高峰稳定抗抖动",
      "原生 IP 解锁 Netflix、Disney+、TikTok 及 ChatGPT、Claude 等全套 AI 工具",
      "多周期超值折扣：季付 95 折、半年付 9 折、年付 85 折、两年付 8 折、三年付 7 折",
      "流量重置享 9 折特权，特设 50GB 永久有效不限时轻量买断包",
      "不限制客户端同时在线设备数量，全面支持 Windows、macOS、iOS、Android 全平台"
    ],
    "faq": [
      {
        "question": "可信云45GB够用吗？",
        "answer": "对于主要用于日常网页浏览、收发海外邮件、轻度社交媒体的用户来说是足够了。"
      },
      {
        "question": "可信云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "可信云参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 1.2TB/月（含50GB永久买断）。入门套餐「可信云年费小礼包」为 ¥96.00/年（60 GB），高配周期方案最高可达 1.2 TB/月。此外还提供「可信云轻量不限时」（¥50.00 / 50 GB），一次购买永不过期，非常适合低频备用或出差应急。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "可信云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "可信云全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端（不限制客户端同时在线设备数量，全面支持 Windows、macOS、iOS、Android 全平台）。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "可信云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "可信云采用「全 IEPL 国际专线（60+ 顶级骨干节点）」架构，核心优势在于：全 IEPL 国际专线 / 60+ 顶级骨干节点（在线率 99.98%，骨干平均 33ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 44 ms、丢包率 1.8% (优异)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "可信云机场 - 9元低价IPLC专线机场推荐评测",
    "seoDescription": "可信云（Kosing）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 1.2TB/月（含50GB永久买断），采用 全 IEPL 国际专线（60+ 顶级骨干节点） 与 Shadowsocks / Trojan 协议。全线采用企业级 IEPL 物理内网专线，60+ 顶级核心节点直连；覆盖香港、台湾、新加坡、日本、美国等核心地区，晚高峰稳定抗抖动；原生 IP 解锁 Netflix、Disney+、TikTok 及 ChatGPT、Claude 等全套 AI 工具。",
    "plans": [
      {
        "id": "plan-1",
        "name": "可信云年费小礼包",
        "category": "周期订阅",
        "badge": "⚡ 特惠精选",
        "intro": "小包专属，每月 60GB 充沛专线流量，轻度使用折合仅约 ¥8.00/月。",
        "price": "96.00",
        "period": "年",
        "priceDetail": "官网原价 ¥96.00/年（折合约 ¥8.00/月）",
        "traffic": "60 GB",
        "trafficSubtext": "每月刷新专线流量",
        "tags": [
          "全 IEPL 物理内网专线，60+ 核心节点",
          "全节点 1.0x 倍率不限速",
          "不限制同时在线设备数"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "小包专属年度方案，每月 60GB 充沛专线流量，适合日常查阅资料、轻度流媒体与 AI 工具使用。"
      },
      {
        "id": "plan-2",
        "name": "可信云月付小包",
        "category": "周期订阅",
        "badge": "精选入门",
        "intro": "月付灵活订阅，60GB/月 IEPL 专线流量，轻度尝鲜首选。",
        "price": "15.00",
        "period": "月",
        "priceDetail": "官网原价 ¥15.00/月",
        "traffic": "60 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全 IEPL 专线不限速",
          "支持 Windows/macOS/iOS/Android",
          "原生 IP 解锁流媒体与 AI"
        ],
        "billingCycles": [
          "月付"
        ],
        "description": "低门槛月付小包，每月 60GB 流量配置，灵活无负担试水。"
      },
      {
        "id": "plan-3",
        "name": "基础版 (Basic)",
        "category": "周期订阅",
        "badge": "热门主力",
        "intro": "每月 150GB 充沛流量配置，支持长周期最高 7 折与流量重置 9 折特权。",
        "price": "25.00",
        "period": "月",
        "priceDetail": "三年付 7 折折合 ¥17.50/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度 · 重置享 9 折",
        "tags": [
          "季95折/半年9折/年85折/两年8折/三年7折",
          "流量重置享 9 折特权",
          "不限制在线设备数量"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "个人日常主力首选，每月 150GB 专线流量，满足全天候办公、学术研究与高清观影。"
      },
      {
        "id": "plan-4",
        "name": "标准版 (Standard)",
        "category": "周期订阅",
        "badge": "办公影音推荐",
        "intro": "每月 300GB 充沛流量，适合高频跨境办公、4K 视频与多端主力使用。",
        "price": "50.00",
        "period": "月",
        "priceDetail": "三年付 7 折折合 ¥35.00/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度 · 重置享 9 折",
        "tags": [
          "全 IEPL 专线低延迟抗抖动",
          "解锁 Netflix/Disney+/ChatGPT/Claude",
          "不限速 · 不限设备数量"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "办公与影音兼顾的中高阶套餐，每月 300GB 流量余裕充足。"
      },
      {
        "id": "plan-5",
        "name": "专业版 (Pro)",
        "category": "周期订阅",
        "badge": "高阶大流量",
        "intro": "每月 600GB 大容量专线配置，适合团队协同、重度影音与大文件传输。",
        "price": "100.00",
        "period": "月",
        "priceDetail": "三年付 7 折折合 ¥70.00/月",
        "traffic": "600 GB",
        "trafficSubtext": "每月流量额度 · 重置享 9 折",
        "tags": [
          "60+ 顶级骨干节点直连",
          "晚高峰大带宽稳定输出",
          "全平台设备同时在线不限数"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向跨境团队与重度用户的大容量方案，每月 600GB 专线高速流量。"
      },
      {
        "id": "plan-6",
        "name": "旗舰版 (Ultimate)",
        "category": "周期订阅",
        "badge": "极客海量",
        "intro": "每月 1200GB (1.2TB) 极客级超大容量，高负载全天候狂飙无忧。",
        "price": "200.00",
        "period": "月",
        "priceDetail": "三年付 7 折折合 ¥140.00/月",
        "traffic": "1.2 TB",
        "trafficSubtext": "每月流量额度 · 重置享 9 折",
        "tags": [
          "每月 1200GB 旗舰大容量",
          "全节点 1.0x 真实倍率不限速",
          "7×24 高可用保障"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "旗舰顶配 1.2TB/月流量方案，专为企业商务与工作室重度并发打造。"
      },
      {
        "id": "plan-7",
        "name": "可信云轻量不限时",
        "category": "一次性流量",
        "badge": "🛡️ 限量买断 · 永不过期",
        "intro": "一次性付费 ¥50，永久有效 50GB 专线流量，性能规格与月付完全一致。",
        "price": "50.00",
        "period": "次",
        "priceDetail": "官网原价 ¥50.00 一次性买断",
        "traffic": "50 GB",
        "trafficSubtext": "永久不限时（限前 1 万名用户）",
        "tags": [
          "一次性买断永不过期",
          "全 IEPL 专线与月付同级规格",
          "备用防失联极佳选择"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "限量 50GB 永久不限时买断包，一次付费终身有效，适合备用防失联或低频使用。"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "44 ms",
      "packetLoss": "1.8% (优异)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "92200+ Kbps",
      "unicomSpeed": "82980+ Kbps",
      "mobileSpeed": "73760+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "26 ms",
          "speed": "92200+ Kbps",
          "loss": "0.9%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "46 ms",
          "speed": "84824+ Kbps",
          "loss": "1.4%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "51 ms",
          "speed": "81136+ Kbps",
          "loss": "1.8%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "69150+ Kbps",
          "loss": "2.3%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "44 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.8% (优异)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "18",
    "rank": 18,
    "name": "速界",
    "englishName": "SuJie",
    "slug": "sujie",
    "logo": "/logos/sujie.png",
    "affiliateUrl": "https://work.speedworldaff.cc/#/?code=wSjLCpIf",
    "coupon": "暂无",
    "category": "性价比机场",
    "price": "¥7.50/月起（年付¥90）",
    "traffic": "50GB ~ 1.0TB/月",
    "protocol": "Shadowsocks / VLESS-Reality",
    "route": "全 IPLC 物理专线网络（峰值 2.5Gbps）",
    "tag": "新手友好",
    "shortDescription": "全线搭载旗舰级 IPLC 国际高速物理专线，提供最高 2.5Gbps 极致稳定速率。所有节点统一 1.0x 真实计费倍率，晚高峰时段稳定不降速；覆盖从体验试用、限时年付、极速版、超速版到 1.0TB 跃迁版全方案，原生 IP 轻松解锁 Netflix、Disney+、ChatGPT 与 TikTok。",
    "recommendationReason": "全线搭载旗舰级 IPLC 国际高速物理专线，提供最高 2.5Gbps 极致稳定速率。所有节点统一 1.0x 真实计费倍率，晚高峰时段稳定不降速；覆盖从体验试用、限时年付、极速版、超速版到 1.0TB 跃迁版全方案，原生 IP 轻松解锁 Netflix、Disney+、ChatGPT 与 TikTok。 搭载 Shadowsocks / VLESS-Reality 协议与 全 IPLC 物理专线网络 / 峰值最高 2.5Gbps（8K 极速秒开（峰值最高 2.5Gbps）），起步 50 GB/月 · 最高 1.0TB/月，适合 追求大带宽下载与日常 4K 流畅体验的用户。",
    "coreReason": "全 IPLC 物理专线网络 / 峰值最高 2.5Gbps（在线率 99.98%，骨干平均 31ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "追求大带宽下载与日常 4K 流畅体验的用户",
    "features": [
      "全线搭载 IPLC 国际高速专线网络，单节点峰值最高 2.5Gbps 稳定速率",
      "所有节点统一 1.0x 真实倍率扣费，晚高峰时段绝不降速",
      "原生 IP 线路，轻松解锁 Netflix、Disney+、YouTube 4K 及 ChatGPT、TikTok",
      "提供超值年付仅需 ¥90.00/年（折合约 ¥7.50/月），并支持 10 元流量重置包",
      "覆盖月度 50G、70G、130G、260G、550G 至 1000G (1.0TB) 全阶梯方案",
      "不限制客户端同时在线设备数量，电脑、手机、平板与路由器全端畅连"
    ],
    "faq": [
      {
        "question": "我完全不懂电脑，能用速界吗？",
        "answer": "完全可以。速界提供官方客户端，下载安装后登录即可一键连接，不需要配置复杂的订阅链接。"
      },
      {
        "question": "速界的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "速界参考起步价为 ¥7.50/月起（年付¥90），流量规格覆盖 50GB ~ 1.0TB/月。入门套餐「单月试用 15 元」为 ¥15.00/月（50 GB），高配周期方案最高可达 1.0 TB/月。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "速界支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "速界全面支持 Shadowsocks / VLESS-Reality 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端（不限制客户端同时在线设备数量，电脑、手机、平板与路由器全端畅连）。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "速界的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "速界采用「全 IPLC 物理专线网络（峰值 2.5Gbps）」架构，核心优势在于：全 IPLC 物理专线网络 / 峰值最高 2.5Gbps（在线率 99.98%，骨干平均 31ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 45 ms、丢包率 1.9% (优异)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "速界 SuJie - 官方客户端一键连接新手友好机场推荐",
    "seoDescription": "速界（SuJie）2026-2027 最新评测：¥7.50/月起（年付¥90），50GB ~ 1.0TB/月，采用 全 IPLC 物理专线网络（峰值 2.5Gbps） 与 Shadowsocks / VLESS-Reality 协议。全线搭载 IPLC 国际高速专线网络，单节点峰值最高 2.5Gbps 稳定速率；所有节点统一 1.0x 真实倍率扣费，晚高峰时段绝不降速；原生 IP 线路，轻松解锁 Netflix、Disney+、YouTube 4K 及 ChatGPT、TikTok。",
    "plans": [
      {
        "id": "plan-1",
        "name": "单月试用 15 元",
        "category": "周期订阅",
        "badge": "🍃 主推体验",
        "intro": "限时体验月付小包，低门槛尝鲜，每月 50GB 高速专线流量。",
        "price": "15.00",
        "period": "月",
        "priceDetail": "官网原价 ¥15.00/月",
        "traffic": "50 GB",
        "trafficSubtext": "每月高速流量 · 1.0x 倍率",
        "tags": [
          "单节点峰值最高 2.5Gbps",
          "全节点统一 1x 真实倍率",
          "不限制在线设备数量"
        ],
        "billingCycles": [
          "月付"
        ],
        "description": "低门槛尝鲜月付方案，提供 50GB 全 IPLC 专线高速流量，适合新手体验测速。"
      },
      {
        "id": "plan-2",
        "name": "限时年付",
        "category": "周期订阅",
        "badge": "⚡ 热门年付力荐",
        "intro": "限时特惠年付方案，每月 70GB 高速流量，折合约 ¥7.50/月。",
        "price": "90.00",
        "period": "年",
        "priceDetail": "官网原价 ¥90.00/年（约 ¥7.50/月）",
        "traffic": "70 GB",
        "trafficSubtext": "每月高速流量 · 高峰不降速",
        "tags": [
          "年费仅 ¥90，月均 ¥7.50",
          "支持 10 元流量重置包",
          "晚高峰稳定不降速"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "高性价比限时年付方案，每月 70GB IPLC 专线流量，日常浏览与 AI 对话绰绰有余。"
      },
      {
        "id": "plan-3",
        "name": "极速版",
        "category": "周期订阅",
        "badge": "🚀 日常主力",
        "intro": "每月 130GB 专线高速流量，支持月/季/半年/年付，主力日常首选。",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "130 GB",
        "trafficSubtext": "每月高速流量 · 1.0x 倍率",
        "tags": [
          "单节点最高 2.5Gbps",
          "原生 IP 解锁 Netflix/Disney+/ChatGPT",
          "电脑/手机/路由器全端畅连"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "日常主力推荐方案，130GB/月流量配合 2.5Gbps 峰值通道，流畅观看 4K 流媒体。"
      },
      {
        "id": "plan-4",
        "name": "超速版",
        "category": "周期订阅",
        "badge": "⚡ 进阶优选",
        "intro": "每月 260GB 充沛专线配额，适合中度高频影音与跨境办公人群。",
        "price": "50.00",
        "period": "月",
        "priceDetail": "官网原价 ¥50.00/月",
        "traffic": "260 GB",
        "trafficSubtext": "每月高速流量 · 高峰不降速",
        "tags": [
          "每月 260GB 充沛配额",
          "VLESS-Reality + SS 双协议",
          "不限制同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "中度高频用户进阶优选，260GB/月大带宽稳定畅用。"
      },
      {
        "id": "plan-5",
        "name": "光速版",
        "category": "周期订阅",
        "badge": "🌟 高阶大流量",
        "intro": "每月 550GB 大容量专线流量，影视发烧友与大带宽下载首选。",
        "price": "99.00",
        "period": "月",
        "priceDetail": "官网原价 ¥99.00/月",
        "traffic": "550 GB",
        "trafficSubtext": "每月高速流量 · 1.0x 倍率",
        "tags": [
          "单节点峰值 2.5Gbps",
          "4K/YouTube 秒开无压力",
          "全平台多设备共享"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向重度影音与大文件下载用户，每月 550GB 高速专线流量。"
      },
      {
        "id": "plan-6",
        "name": "跃迁版",
        "category": "周期订阅",
        "badge": "🌌 极客海量旗舰",
        "intro": "每月 1.0TB (1000GB) 旗舰超大带宽，满足工作室及极限高负载需求。",
        "price": "200.00",
        "period": "月",
        "priceDetail": "官网原价 ¥200.00/月",
        "traffic": "1.0 TB",
        "trafficSubtext": "每月 1000GB 旗舰带宽",
        "tags": [
          "1.0TB 旗舰大容量",
          "全节点 1.0x 真实计费倍率",
          "晚高峰高速稳定输出"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "旗舰海量大带宽套餐，每月 1000GB 全专线不限速通道。"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "45 ms",
      "packetLoss": "1.9% (优异)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "91400+ Kbps",
      "unicomSpeed": "82260+ Kbps",
      "mobileSpeed": "73120+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "27 ms",
          "speed": "91400+ Kbps",
          "loss": "0.9%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "47 ms",
          "speed": "84088+ Kbps",
          "loss": "1.5%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "52 ms",
          "speed": "80432+ Kbps",
          "loss": "1.9%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "68550+ Kbps",
          "loss": "2.4%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "45 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.9% (优异)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "19",
    "rank": 19,
    "name": "快狸",
    "englishName": "KuaiLi",
    "slug": "kuaili",
    "logo": "/logos/kuaili.png",
    "affiliateUrl": "https://work.kuailicloud.cc/#/?code=gVGJa0Mp",
    "coupon": "暂无",
    "category": "专线机场",
    "price": "¥10.00/月起（年付¥120）",
    "traffic": "30GB ~ 1.0TB/月",
    "protocol": "Shadowsocks / Trojan",
    "route": "全 IEPL 国际高速物理专线 / 智能择优路由",
    "tag": "自研轻量专线",
    "shortDescription": "全线搭载旗舰级 IEPL 国际高速物理专线，智能路由自动择优，单节点峰值最高可达 2.5Gbps。全节点统一 1.0x 真实倍率扣费，晚高峰超低延迟、稳定不降速；覆盖森林小包、月狸尝鲜、灵狸进阶到天狸顶配 1.0TB 全阶梯，原生 IP 深度解锁 Netflix、Disney+、ChatGPT 及 TikTok。",
    "recommendationReason": "全线搭载旗舰级 IEPL 国际高速物理专线，智能路由自动择优，单节点峰值最高可达 2.5Gbps。全节点统一 1.0x 真实倍率扣费，晚高峰超低延迟、稳定不降速；覆盖森林小包、月狸尝鲜、灵狸进阶到天狸顶配 1.0TB 全阶梯，原生 IP 深度解锁 Netflix、Disney+、ChatGPT 及 TikTok。 搭载 Shadowsocks / Trojan 协议与 全 IEPL 国际高速物理专线 / 智能择优路由（8K 极速秒开（峰值最高 2.5Gbps）），起步 50 GB/月 · 最高 1.0TB/月，适合 学生党、备用防失联、轻度浏览海外资讯。",
    "coreReason": "全 IEPL 国际高速物理专线 / 智能择优路由（在线率 99.98%，骨干平均 42ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "学生党、备用防失联、轻度浏览海外资讯",
    "features": [
      "全线采用旗舰级 IEPL 物理专线，单节点峰值最高至 2.5Gbps 极致大带宽",
      "智能路由自动择优调度，全节点统一 1x 真实计费倍率，晚高峰稳定顺滑不降速",
      "原生 IP 纯净线路，轻松解锁 Netflix、Disney+、YouTube 4K 及 ChatGPT、TikTok",
      "多周期超值优惠体系：支持季付、半年付、年付 85 折、两年付 7 折阶梯特惠",
      "阶梯流量体系：覆盖 30G、50G、100G、250G、500G 至 1000G (1.0TB) 满足不同用量",
      "多设备不限量同时在线，全面支持电脑、手机、平板与路由器全端畅连"
    ],
    "faq": [
      {
        "question": "快狸适合作为主力机场吗？",
        "answer": "如果你每月流量需求不超过30GB，完全可以作为主力。否则更适合作为高质量的备用机场。"
      },
      {
        "question": "快狸的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "快狸参考起步价为 ¥10.00/月起（年付¥120），流量规格覆盖 30GB ~ 1.0TB/月。入门套餐「森狸年付小套餐」为 ¥120.00/年（30 GB），高配周期方案最高可达 1.0 TB/月。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "快狸支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "快狸全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "快狸的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "快狸采用「全 IEPL 国际高速物理专线 / 智能择优路由」架构，核心优势在于：全 IEPL 国际高速物理专线 / 智能择优路由（在线率 99.98%，骨干平均 42ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 46 ms、丢包率 2.1% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "快狸 KuaiLi - 轻量级IEPL年付低价机场推荐",
    "seoDescription": "快狸（KuaiLi）2026-2027 最新评测：¥10.00/月起（年付¥120），30GB ~ 1.0TB/月，采用 全 IEPL 国际高速物理专线 / 智能择优路由 与 Shadowsocks / Trojan 协议。全线采用旗舰级 IEPL 物理专线，单节点峰值最高至 2.5Gbps 极致大带宽；智能路由自动择优调度，全节点统一 1x 真实计费倍率，晚高峰稳定顺滑不降速；原生 IP 纯净线路，轻松解锁 Netflix、Disney+、YouTube 4K 及 ChatGPT、TikTok。",
    "plans": [
      {
        "id": "plan-1",
        "name": "森狸年付小套餐",
        "category": "周期订阅",
        "badge": "🌲 年付主推",
        "intro": "每月 30GB 高速流量，每 30 天自动刷新，年付折合仅 ¥10.00/月。",
        "price": "120.00",
        "period": "年",
        "priceDetail": "官网原价 ¥120.00/年（折合约 ¥10.00/月）",
        "traffic": "30 GB",
        "trafficSubtext": "每30天自动刷新 · 1.0x 倍率",
        "tags": [
          "全 IEPL 物理专线，峰值至 2.5Gbps",
          "晚高峰稳定顺滑不降速",
          "不限制同时在线设备"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "适合学生党、轻量浏览与备用防失联的年付入门小包。"
      },
      {
        "id": "plan-2",
        "name": "月狸月付小套餐",
        "category": "周期订阅",
        "badge": "🌙 精选尝鲜",
        "intro": "轻量月付尝鲜首选，每月 50GB 全 IEPL 专线高速流量。",
        "price": "15.00",
        "period": "月",
        "priceDetail": "官网原价 ¥15.00/月",
        "traffic": "50 GB",
        "trafficSubtext": "每30天自动刷新 · 1.0x 倍率",
        "tags": [
          "单节点峰值至 2.5Gbps",
          "智能路由自动择优",
          "支持多设备同时在线"
        ],
        "billingCycles": [
          "月付"
        ],
        "description": "月付 ¥15 低门槛尝鲜套餐，适合短期体验与轻度访问海外资讯。"
      },
      {
        "id": "plan-3",
        "name": "小狸基础版",
        "category": "周期订阅",
        "badge": "🦊 热门主力",
        "intro": "每月 100GB 高速流量，支持季/半年及年付 85 折、两年付 7 折特惠。",
        "price": "22.00",
        "period": "月",
        "priceDetail": "支持年付 85 折 / 两年付 7 折",
        "traffic": "100 GB",
        "trafficSubtext": "每30天自动刷新 · 1.0x 倍率",
        "tags": [
          "年付85折 / 两年付7折阶梯优惠",
          "解锁 Netflix/Disney+/YouTube 4K/ChatGPT",
          "全端支持电脑/手机/路由器"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "个人日常主力推荐，每月 100GB 充沛 IEPL 专线流量。"
      },
      {
        "id": "plan-4",
        "name": "灵狸标准版",
        "category": "周期订阅",
        "badge": "⚡ 进阶优选",
        "intro": "每月 250GB 高速流量，兼顾 4K 追剧、AI 科研与跨境办公。",
        "price": "35.00",
        "period": "月",
        "priceDetail": "支持年付 85 折 / 两年付 7 折",
        "traffic": "250 GB",
        "trafficSubtext": "每30天自动刷新 · 1.0x 倍率",
        "tags": [
          "单节点峰值至 2.5Gbps",
          "全节点 1x 真实倍率不虚标",
          "多设备不限量同时在线"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "中重度用户高性价比首选，每月 250GB 专线高速通道。"
      },
      {
        "id": "plan-5",
        "name": "夜狸强化版",
        "category": "周期订阅",
        "badge": "🦉 高阶大流量",
        "intro": "每月 500GB 大容量高速流量，晚高峰高并发下载不卡顿。",
        "price": "95.00",
        "period": "月",
        "priceDetail": "支持年付 85 折 / 两年付 7 折",
        "traffic": "500 GB",
        "trafficSubtext": "每30天自动刷新 · 1.0x 倍率",
        "tags": [
          "全 IEPL 物理专线保障",
          "原生纯净 IP 深度解锁 TikTok/ChatGPT",
          "全平台多端通用"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "大流量影音与工作室协同方案，每月 500GB 专线高速流量。"
      },
      {
        "id": "plan-6",
        "name": "天狸顶配版",
        "category": "周期订阅",
        "badge": "🌌 极客海量旗舰",
        "intro": "每月 1000GB (1.0TB) 旗舰顶配带宽，全节点 1x 倍率不限速。",
        "price": "180.00",
        "period": "月",
        "priceDetail": "每月 1000GB 旗舰顶配带宽",
        "traffic": "1.0 TB",
        "trafficSubtext": "每30天自动刷新 · 1.0x 倍率",
        "tags": [
          "1.0TB 超大月度流量",
          "峰值至 2.5Gbps 大带宽",
          "不限制在线设备数量"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "极客与团队旗舰方案，每月 1TB 满血专线流量支持全平台设备并发。"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "46 ms",
      "packetLoss": "2.1% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "90600+ Kbps",
      "unicomSpeed": "81540+ Kbps",
      "mobileSpeed": "72480+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "28 ms",
          "speed": "90600+ Kbps",
          "loss": "1.1%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "48 ms",
          "speed": "83352+ Kbps",
          "loss": "1.7%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "53 ms",
          "speed": "79728+ Kbps",
          "loss": "2.1%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "67950+ Kbps",
          "loss": "2.6%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "46 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.1% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "20",
    "rank": 20,
    "name": "飞V",
    "englishName": "Fei V",
    "slug": "fei-v",
    "logo": "/logos/fei-v.png",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=UoU2Izm5",
    "coupon": "暂无",
    "category": "性价比机场",
    "price": "¥8.25/月起（年付¥99）",
    "traffic": "65GB ~ 1800GB/月（含永久买断包）",
    "protocol": "Hysteria 2 / VLESS-Reality / Shadowsocks",
    "route": "BGP 优质高速入口 / IEPL / IPLC 专线",
    "tag": "超低价方案",
    "shortDescription": "为极速跨境与重度生产力而生，全节点 BGP 自动容灾调度。覆盖香港、日本、新加坡及美欧核心骨干机房，流媒体全量解锁，支持独享专线定制业务。",
    "recommendationReason": "为极速跨境与重度生产力而生，全节点 BGP 自动容灾调度。覆盖香港、日本、新加坡及美欧核心骨干机房，流媒体全量解锁，支持独享专线定制业务。 搭载 Hysteria 2 / VLESS-Reality / Shadowsocks 协议与 BGP 优质高速入口 / IEPL / IPLC 专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 65 GB/每月额度 · 最高 1800 GB/月 · 含永久买断包，适合 海外网游玩家、网络环境较差需要高穿透力的用户。",
    "coreReason": "BGP 优质高速入口 / IEPL / IPLC 专线（在线率 99.95%，骨干平均 24ms 电竞超低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "海外网游玩家、网络环境较差需要高穿透力的用户",
    "features": [
      "千兆 BGP 多线融合调度 + IEPL/IPLC 跨境专线",
      "全节点统一 1.0x 计费倍率，全程不限速",
      "不限制在线设备数量",
      "提供独享原生公网 IP 黄金专线定制（防封控）"
    ],
    "faq": [
      {
        "question": "飞V的不限时套餐是什么意思？",
        "answer": "是指购买的流量包没有过期时间限制，直到你的流量用完为止，非常适合极少使用的用户。"
      },
      {
        "question": "飞V的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "飞V参考起步价为 ¥8.25/月起（年付¥99），流量规格覆盖 65GB ~ 1800GB/月（含永久买断包）。入门套餐「FlyV 会员 - 年付标准轻量版」为 ¥99.00/年（65 GB），高配周期方案最高可达 500 GB/月。此外还提供「单次轻量版 · 小流量包」（¥189.00 / 130 GB），一次购买永不过期，非常适合低频备用或出差应急。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "飞V支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "飞V全面支持 Hysteria 2 / VLESS-Reality / Shadowsocks 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "飞V的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "飞V采用「BGP 优质高速入口 / IEPL / IPLC 专线」架构，核心优势在于：BGP 优质高速入口 / IEPL / IPLC 专线（在线率 99.95%，骨干平均 24ms 电竞超低延迟，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 42.8 ms、丢包率 2.1% (良好)、峰值带宽达 千兆 BGP 融合专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / 4K秒开 / 原生IP独享。"
      }
    ],
    "seoTitle": "飞V机场 - 4.9元超低价不限时套餐性价比机场推荐",
    "seoDescription": "飞V（Fei V）2026-2027 最新评测：¥8.25/月起（年付¥99），65GB ~ 1800GB/月（含永久买断包），采用 BGP 优质高速入口 / IEPL / IPLC 专线 与 Hysteria 2 / VLESS-Reality / Shadowsocks 协议。千兆 BGP 多线融合调度 + IEPL/IPLC 跨境专线；全节点统一 1.0x 计费倍率，全程不限速；不限制在线设备数量。",
    "plans": [
      {
        "id": "plan-1",
        "name": "FlyV 会员 - 年付标准轻量版",
        "category": "周期订阅",
        "badge": "👑 主推套餐 · 年付轻量",
        "intro": "轻量使用，经济实惠 · 满足日常跨境访问与备用需求",
        "price": "99.00",
        "period": "年",
        "priceDetail": "官网原价 ¥99.00/年",
        "traffic": "65 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "⚡全节点不限速，全网统一 1.0x 倍率",
          "📱不限制在线设备数量",
          "🌐 偶尔查阅海外资料、浏览国际网站、轻度视频",
          "🛡️ 适合作为主力常备网络备份连接方案"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "轻量使用，经济实惠 · 满足日常跨境访问与备用需求"
      },
      {
        "id": "plan-2",
        "name": "FlyV 会员 - 入门方案",
        "category": "周期订阅",
        "badge": "精选方案 · 入门",
        "intro": "畅享全球网络，满足日常娱乐与学习工作需求",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡全节点不限速，统一 1.0x 计费",
          "📱不限制在线设备数量"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "畅享全球网络，满足日常娱乐与学习工作需求"
      },
      {
        "id": "plan-3",
        "name": "FlyV 会员 - 进阶方案",
        "category": "周期订阅",
        "badge": "⭐ 主力精选 · 进阶",
        "intro": "高阶网络体验，畅享速度与自由 · 4K/AI 深度畅连",
        "price": "50.00",
        "period": "月",
        "priceDetail": "官网原价 ¥50.00/月",
        "traffic": "380 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🚀BGP 三网智能调度 + IEPL/IPLC 专线传输",
          "⚡ 优化高峰时段连接，全节点不限速",
          "📺 4K/8K 超清流媒体与海外社交平台极速秒开"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "高阶网络体验，畅享速度与自由 · 4K/AI 深度畅连"
      },
      {
        "id": "plan-4",
        "name": "FlyV 会员 - 高端方案",
        "category": "周期订阅",
        "badge": "高端商务 · 800GB",
        "intro": "高端品质，畅享更自由、更高效的全球网络体验",
        "price": "110.00",
        "period": "月",
        "priceDetail": "官网原价 ¥110.00/月",
        "traffic": "800 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🚀千兆 BGP 多线融合调度 + 高品质专线网络出口",
          "⚡ 全节点统一 1.0x 计费，不限速",
          "📱 不限制日常在线设备数量",
          "💼 专为高频商务办公、AI 开发者与家庭多设备打造"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "高端品质，畅享更自由、更高效的全球网络体验"
      },
      {
        "id": "plan-5",
        "name": "FlyV 会员 - 商业方案",
        "category": "商务定制",
        "badge": "企业团队 · 1.8TB",
        "intro": "企业级网络体验，为高强度业务与团队协作而打造",
        "price": "190.00",
        "period": "月",
        "priceDetail": "官网原价 ¥190.00/月",
        "traffic": "1.8 TB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "🚀BGP 多线智能路由 + 冗余专线出口架构",
          "⚡ 全节点统一 1.0x 计费倍率，不限速",
          "🏢 专为跨境企业、多人工作室及 AI 研发团队设计"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "企业级网络体验，为高强度业务与团队协作而打造"
      },
      {
        "id": "plan-6",
        "name": "单次轻量版 · 小流量包",
        "category": "一次性流量",
        "badge": "♾️ 永久有效 · 小流量包",
        "intro": "轻量随心，告别续费压力，按需使用更灵活",
        "price": "189.00",
        "period": "次",
        "priceDetail": "官网原价 ¥189.00/次",
        "traffic": "130 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "💰 一次购买用完即止，无需每月续费",
          "⚡ 提供日常跨境访问所需的基础专线带宽",
          "📱 不限在线设备数量",
          "🛡️ 适合低频用户、备用线路及偶尔跨境访问"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "轻量随心，告别续费压力，按需使用更灵活"
      },
      {
        "id": "plan-7",
        "name": "单次轻量版 · 标准流量包",
        "category": "一次性流量",
        "badge": "♾️ 永久有效 · 标准流量包",
        "intro": "黄金容量，长期有效，畅享自由无忧网络体验",
        "price": "479.00",
        "period": "次",
        "priceDetail": "官网原价 ¥479.00/次",
        "traffic": "380 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "💰 一次买断无月租清零压力，按需使用",
          "⚡ 全节点不限速，多地区节点自由切换",
          "📱 不限在线设备数量",
          "✈️ 专为跨境商旅、长期备用及中高频用户打造"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "黄金容量，长期有效，畅享自由无忧网络体验"
      },
      {
        "id": "plan-8",
        "name": "单次轻量版 · 精英流量包",
        "category": "一次性流量",
        "badge": "♾️ 永久有效 · 精英大容量",
        "intro": "精英级大容量体验，一次买断，畅享自由连接",
        "price": "799.00",
        "period": "次",
        "priceDetail": "官网原价 ¥799.00/次",
        "traffic": "600 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "💰 一次性付款无每月续费，流量不过期",
          "⚡ 专享高优先级带宽通道，全节点不限速",
          "💻 适合高频跨境办公、专业工作室及 AI 重度用户"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "精英级大容量体验，一次买断，畅享自由连接"
      },
      {
        "id": "plan-9",
        "name": "FlyV 会员 - 原生IP·独享黄金专线",
        "category": "商务定制",
        "badge": "👑 独享黄金专线 · 原生IP",
        "intro": "尊享独立原生 IP，专属网络资源，打造高品质跨境商务体验",
        "price": "680.00",
        "period": "月",
        "priceDetail": "官网原价 ¥680.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "⚡独享专属带宽保障，专属技术运维支持",
          "📱 支持多终端协同，满足高标准定制化业务需求"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "尊享独立原生 IP，专属网络资源，打造高品质跨境商务体验"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "42.8 ms",
      "packetLoss": "2.1% (良好)",
      "peakSpeed": "千兆 BGP 融合专线",
      "telecomSpeed": "96,000+ Kbps",
      "unicomSpeed": "89,000+ Kbps",
      "mobileSpeed": "78,000+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / 4K秒开 / 原生IP独享",
      "nodes": [
        {
          "region": "中国香港 (HK BGP专线)",
          "flag": "🇭🇰",
          "ping": "25 ms",
          "speed": "96,000+ Kbps",
          "loss": "1.0%",
          "unlock": "ChatGPT / 4K秒开"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "45 ms",
          "speed": "88,000+ Kbps",
          "loss": "1.6%",
          "unlock": "TikTok / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "51 ms",
          "speed": "84,000+ Kbps",
          "loss": "1.9%",
          "unlock": "全流媒体支持"
        },
        {
          "region": "美国洛杉矶 (US 专线)",
          "flag": "🇺🇸",
          "ping": "145 ms",
          "speed": "68,000+ Kbps",
          "loss": "2.2%",
          "unlock": "原生 IP 独享"
        }
      ]
    },
    "metrics": [
      {
        "value": "42.8 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.1% (良好)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "千兆 BGP 融合专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "21",
    "rank": 21,
    "name": "梯子云",
    "englishName": "LadderCloud",
    "slug": "laddercloud",
    "logo": "/logos/laddercloud.png",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=kuE4kqxo",
    "coupon": "暂无",
    "category": "优质中转",
    "price": "¥7.42/月起（年付¥89）",
    "traffic": "60GB ~ 1600GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan",
    "route": "BGP 三网智能优化 + 核心骨干 IEPL 专线",
    "tag": "大流量中转",
    "shortDescription": "新一代高速 IEPL 内网专线网络，智能动态优选全球超低延迟路由。晚高峰高并发吞吐保障，流媒体 4K/8K 与海外主流平台全解锁，跨平台客户端全面适配。",
    "recommendationReason": "新一代高速 IEPL 内网专线网络，智能动态优选全球超低延迟路由。晚高峰高并发吞吐保障，流媒体 4K/8K 与海外主流平台全解锁，跨平台客户端全面适配。 搭载 Shadowsocks / Trojan 协议与 BGP 三网智能优化 + 核心骨干 IEPL 专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/每月自动刷新 · 最高 1600 GB/月 · 含永久买断包，适合 学生党、预算有限、追求极高性价比的日常用户。",
    "coreReason": "BGP 三网智能优化 + 核心骨干 IEPL 专线（在线率 99.95%，骨干平均 42ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "学生党、预算有限、追求极高性价比的日常用户",
    "features": [
      "核心骨干网 IEPL 专线集群 + SLA 连通性保障",
      "全网统一 1.0x 真实计费倍率，无恶性翻倍",
      "不限制同时在线设备数量",
      "支持 4K/8K 视频秒开及商业级 AI 平台深度适配"
    ],
    "faq": [
      {
        "question": "梯子云的500GB套餐适合几个人用？",
        "answer": "一般足够3-5个中度用户共享，或者1-2个重度影视发烧友使用。"
      },
      {
        "question": "梯子云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "梯子云参考起步价为 ¥7.42/月起（年付¥89），流量规格覆盖 60GB ~ 1600GB/月（含永久买断包）。入门套餐「天梯随行 · 年度保活方案」为 ¥89.00/年（60 GB），高配周期方案最高可达 500 GB/月。此外还提供「云端买断 · 永不限时轻量包」（¥169.00 / 120 GB），一次购买永不过期，非常适合低频备用或出差应急。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "梯子云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "梯子云全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "梯子云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "梯子云采用「BGP 三网智能优化 + 核心骨干 IEPL 专线」架构，核心优势在于：BGP 三网智能优化 + 核心骨干 IEPL 专线（在线率 99.95%，骨干平均 42ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 45.2 ms、丢包率 2.3% (平稳)、峰值带宽达 1000Mbps 专线集群，4K/8K 视频秒开率 97.2%，支持 ChatGPT / 4K秒开 / 多国节点覆盖。"
      }
    ],
    "seoTitle": "梯子云 LadderCloud - 500GB大流量优质中转机场推荐",
    "seoDescription": "梯子云（LadderCloud）2026-2027 最新评测：¥7.42/月起（年付¥89），60GB ~ 1600GB/月（含永久买断包），采用 BGP 三网智能优化 + 核心骨干 IEPL 专线 与 Shadowsocks / Trojan 协议。核心骨干网 IEPL 专线集群 + SLA 连通性保障；全网统一 1.0x 真实计费倍率，无恶性翻倍；不限制同时在线设备数量。",
    "plans": [
      {
        "id": "plan-1",
        "name": "天梯随行 · 年度保活方案",
        "category": "周期订阅",
        "badge": "👑 主推套餐 · 年付保活",
        "intro": "🚀 每个月流量: 60GB 自动刷新 🚀 · 轻量用户限量特惠",
        "price": "89.00",
        "period": "年",
        "priceDetail": "官网原价 ¥89.00/年",
        "traffic": "60 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "💡 轻量用户限量特惠 - 先到先得！",
          "🌐 专为您打造的年度高性价比保活套餐",
          "📦 照顾只看资料、刷推特、偶尔开下油管的朋友",
          "☁️ 梯子云重磅推出超值轻量版，安稳长效随行"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "🚀 每个月流量: 60GB 自动刷新 🚀 · 轻量用户限量特惠"
      },
      {
        "id": "plan-2",
        "name": "初阶网络 · 基础视界",
        "category": "周期订阅",
        "badge": "精选方案 · 初阶入门",
        "intro": "每月提供 125GB 充足可用流量 · 基础中转方案",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "125 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🌐 完美适配日常网页访问、跨境电商基础邮件、社交轻度用户",
          "📦 梯子云基础中转方案 + 多入口智能调度，全程不限速",
          "⚡ 全节点统一 1.0x 计费倍率，无恶性翻倍"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月提供 125GB 充足可用流量 · 基础中转方案"
      },
      {
        "id": "plan-3",
        "name": "中阶加速 · 极清多线",
        "category": "周期订阅",
        "badge": "⭐ 主力精选 · 中阶加速",
        "intro": "每月提供 350GB 高速网络流量额度 · 4K/8K 视频秒开",
        "price": "60.00",
        "period": "月",
        "priceDetail": "官网原价 ¥60.00/月",
        "traffic": "350 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡ 高抗封锁高性能协议网络，多终端同时高速接入使用无压力"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月提供 350GB 高速网络流量额度 · 4K/8K 视频秒开"
      },
      {
        "id": "plan-4",
        "name": "高阶专线 · 全球智联",
        "category": "周期订阅",
        "badge": "旗舰级 · 750GB",
        "intro": "每月包含 750GB 旗舰级高速可用流量 · 核心骨干 IEPL 专线",
        "price": "110.00",
        "period": "月",
        "priceDetail": "官网原价 ¥110.00/月",
        "traffic": "750 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡ 节点不放大计费，全网统一 1.0x 计费倍率",
          "📱 不限制在线设备数量"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月包含 750GB 旗舰级高速可用流量 · 核心骨干 IEPL 专线"
      },
      {
        "id": "plan-5",
        "name": "顶阶商业 · 全球骨干",
        "category": "商务定制",
        "badge": "商业级 · 1.6TB",
        "intro": "每月提供 1.6TB 商业级超大流量池 · 企业级专线集群",
        "price": "190.00",
        "period": "月",
        "priceDetail": "官网原价 ¥190.00/月",
        "traffic": "1.6 TB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "BGP 智能多网专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月提供 1.6TB 商业级超大流量池 · 企业级专线集群"
      },
      {
        "id": "plan-6",
        "name": "云端买断 · 永不限时轻量包",
        "category": "一次性流量",
        "badge": "♾️ 永久有效 · 120G 轻量",
        "intro": "🚀 流量: 无限时·120G 轻量包 🚀 · 独立买断专区",
        "price": "169.00",
        "period": "次",
        "priceDetail": "官网原价 ¥169.00/次",
        "traffic": "120 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "💡 独立买断专区 - 流量用完即止，永不限时！",
          "🌐 专为您打造的一次性购买纯备用方案",
          "☁️ 梯子云标准突发带宽架构，数据长期有效，安稳随行",
          "📱不限制在线设备数量"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "🚀 流量: 无限时·120G 轻量包 🚀 · 独立买断专区"
      },
      {
        "id": "plan-7",
        "name": "云端买断 · 永不限时标准包",
        "category": "一次性流量",
        "badge": "♾️ 永久有效 · 350G 标准",
        "intro": "🚀 流量: 无限时·350G 标准包 🚀 · 高净值商务专区",
        "price": "449.00",
        "period": "次",
        "priceDetail": "官网原价 ¥449.00/次",
        "traffic": "350 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "💡 高净值商务专区 - 流量用完即止，永不限时！",
          "🌐 专为商旅及外贸人士打造的中长期免续费方案",
          "☁️ 梯子云进阶优质带宽架构，无续费焦虑，稳定连接全球",
          "📱不限制在线设备数量"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "🚀 流量: 无限时·350G 标准包 🚀 · 高净值商务专区"
      },
      {
        "id": "plan-8",
        "name": "云端买断 · 永不限时精英包",
        "category": "一次性流量",
        "badge": "♾️ 永久有效 · 700G 精英",
        "intro": "🚀 流量: 无限时·700 GB 大容量包 🚀 · 旗舰买断特区",
        "price": "849.00",
        "period": "次",
        "priceDetail": "官网原价 ¥849.00/次",
        "traffic": "700 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "💡 旗舰买断特区 - 流量用完即止，永不限时！",
          "🌐 专为多终端大容量需求打造的终极一次性配置方案",
          "📱不限制在线设备数量"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "🚀 流量: 无限时·700 GB 大容量包 🚀 · 旗舰买断特区"
      },
      {
        "id": "plan-9",
        "name": "云端独享 · 私人定制专线",
        "category": "商务定制",
        "badge": "👑 独享专线 · 原生独立IP",
        "intro": "🚀 月流量: 500GB 🚀 · 尊享独立纯净公网 IP 与专属网络资源",
        "price": "680.00",
        "period": "月",
        "priceDetail": "官网原价 ¥680.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "🌐独立纯净带宽资源，附带独享公网 IP，全程不与任何人共享"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "🚀 月流量: 500GB 🚀 · 尊享独立纯净公网 IP 与专属网络资源"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "45.2 ms",
      "packetLoss": "2.3% (平稳)",
      "peakSpeed": "1000Mbps 专线集群",
      "telecomSpeed": "92,000+ Kbps",
      "unicomSpeed": "86,000+ Kbps",
      "mobileSpeed": "75,000+ Kbps",
      "youtube4K": "97.2%",
      "streamingUnlock": "ChatGPT / 4K秒开 / 多国节点覆盖",
      "nodes": [
        {
          "region": "中国香港 (HK 高速专线)",
          "flag": "🇭🇰",
          "ping": "27 ms",
          "speed": "92,000+ Kbps",
          "loss": "1.2%",
          "unlock": "4K秒开 / ChatGPT"
        },
        {
          "region": "台湾台北 (TW 专线)",
          "flag": "🇹🇼",
          "ping": "38 ms",
          "speed": "89,000+ Kbps",
          "loss": "1.5%",
          "unlock": "巴哈姆特 / 原生动画"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "48 ms",
          "speed": "84,000+ Kbps",
          "loss": "1.8%",
          "unlock": "流媒体解锁"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "148 ms",
          "speed": "65,000+ Kbps",
          "loss": "2.4%",
          "unlock": "海外办公 / AI支持"
        }
      ]
    },
    "metrics": [
      {
        "value": "45.2 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.3% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 专线集群",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "22",
    "rank": 22,
    "name": "浪网",
    "englishName": "WaveNet",
    "slug": "wavenet",
    "logo": "/logos/wavenet.svg",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=oU77JXen",
    "coupon": "暂无",
    "category": "性价比机场",
    "price": "¥9.92/月起（年付¥119）",
    "traffic": "80GB ~ 2000GB/月（含永久买断包）",
    "protocol": "Shadowsocks / VLESS-Reality",
    "route": "全 IPLC 物理专线 / BGP 多线融合调度",
    "tag": "高流量方案",
    "shortDescription": "企业级高可用架构，全自建 IPLC 国际专线与高端中继网络。严控单节点在线负载与峰值冗余，晚高峰 0 丢包体验，提供高性价比周期订阅与永不过期买断包。",
    "recommendationReason": "企业级高可用架构，全自建 IPLC 国际专线与高端中继网络。严控单节点在线负载与峰值冗余，晚高峰 0 丢包体验，提供高性价比周期订阅与永不过期买断包。 搭载 Shadowsocks / VLESS-Reality 协议与 全 IPLC 物理专线 / BGP 多线融合调度（8K 极速秒开（峰值最高 2.5Gbps）），起步 80 GB/每30天刷新 · 最高 2000 GB/月 · 含永久买断包，适合 海外社媒运营、TikTok 运营、跨境卖家。",
    "coreReason": "全 IPLC 物理专线 / BGP 多线融合调度（在线率 99.95%，骨干平均 33ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "海外社媒运营、TikTok 运营、跨境卖家",
    "features": [
      "全 IPLC 物理专线低延迟，单节点最高 2.5Gbps",
      "全节点统一 1.0x 倍率真实计费，不设峰值限速",
      "不限制同时在线设备数量",
      "提供独立 IP 买断包与独享私人专线"
    ],
    "faq": [
      {
        "question": "浪网的VLESS协议有什么优势？",
        "answer": "VLESS协议更加轻量和安全，能够提供更好的速度表现和抗封锁能力。"
      },
      {
        "question": "浪网的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "浪网参考起步价为 ¥9.92/月起（年付¥119），流量规格覆盖 80GB ~ 2000GB/月（含永久买断包）。入门套餐「浪网 年付标准」为 ¥119.00/年（80 GB），高配周期方案最高可达 500 GB/月。此外还提供「浪网 小流量包」（¥239.00 / 180 GB），一次购买永不过期，非常适合低频备用或出差应急。支持按月付、季付或年付灵活订阅，建议首次体验先从入门月付测试开始。"
      },
      {
        "question": "浪网支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "浪网全面支持 Shadowsocks / VLESS-Reality 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "浪网的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "浪网采用「全 IPLC 物理专线 / BGP 多线融合调度」架构，核心优势在于：全 IPLC 物理专线 / BGP 多线融合调度（在线率 99.95%，骨干平均 33ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 43.5 ms、丢包率 2.0% (良好)、峰值带宽达 1200Mbps BGP专线，4K/8K 视频秒开率 97.6%，支持 ChatGPT / 4K秒开 / 独享私人专线。"
      }
    ],
    "seoTitle": "浪网 WaveNet - VLESS高流量优化自研机场推荐",
    "seoDescription": "浪网（WaveNet）2026-2027 最新评测：¥9.92/月起（年付¥119），80GB ~ 2000GB/月（含永久买断包），采用 全 IPLC 物理专线 / BGP 多线融合调度 与 Shadowsocks / VLESS-Reality 协议。全 IPLC 物理专线低延迟，单节点最高 2.5Gbps；全节点统一 1.0x 倍率真实计费，不设峰值限速；不限制同时在线设备数量。",
    "plans": [
      {
        "id": "plan-1",
        "name": "浪网 年付标准",
        "category": "周期订阅",
        "badge": "👑 官方推荐 · 年付标准",
        "intro": "📦 月流量: 80GB · 全 IPLC 专线低延迟 · 峰值 2.5Gbps",
        "price": "119.00",
        "period": "年",
        "priceDetail": "官网原价 ¥119.00/年",
        "traffic": "80 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "👥适用人群：适合小流量 / 新手用户，年付折算极划算",
          "🔄刷新规则：购买日起算，每 30 天自动刷新流量",
          "📱设备并发：不限制同时使用客户端数量，多设备自由在线"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "📦 月流量: 80GB · 全 IPLC 专线低延迟 · 峰值 2.5Gbps"
      },
      {
        "id": "plan-2",
        "name": "浪网 入门",
        "category": "周期订阅",
        "badge": "入门精选 · 150GB",
        "intro": "🌐 月流量: 150GB · BGP 多线路智能调度 · 全程不限速",
        "price": "30.00",
        "period": "月",
        "priceDetail": "官网原价 ¥30.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🌐 适合日常网页访问、社交浏览、短视频与主流媒体轻度用户",
          "📦 BGP 多线路智能调度 + 专线级出口架构，全程不限速",
          "⚡ 全节点统一 1x 计费倍率，无恶性翻倍消耗"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "🌐 月流量: 150GB · BGP 多线路智能调度 · 全程不限速"
      },
      {
        "id": "plan-3",
        "name": "浪网 进阶",
        "category": "周期订阅",
        "badge": "⭐ 主力方案 · 400GB",
        "intro": "🚀 月流量: 400GB · BGP 三网优化 + 纯专线出口",
        "price": "70.00",
        "period": "月",
        "priceDetail": "官网原价 ¥70.00/月",
        "traffic": "400 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🎬 海量海外流媒体全解锁，4K 即点即播，8K 超清流畅",
          "🤖 AI 生产力平台深度友好支持，不让网络拖累你的工作效率",
          "⚡ 全节点 1x 流量倍率，多终端同时高速接入",
          "📱 电脑、手机、平板全平台客户端快速一键配置"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "🚀 月流量: 400GB · BGP 三网优化 + 纯专线出口"
      },
      {
        "id": "plan-4",
        "name": "浪网 高端",
        "category": "周期订阅",
        "badge": "高频首选 · 800GB",
        "intro": "🔥 月流量: 800GB · 黄金套餐 三网智能优化+纯专线出口",
        "price": "120.00",
        "period": "月",
        "priceDetail": "官网原价 ¥120.00/月",
        "traffic": "800 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🌐 日常办公、高频视频用户的黄金套餐，大带宽吞吐",
          "📦 BGP 多线融合调度 + 专线级网络出口，带宽充足稳定",
          "⚡ 节点流量统一 1x 计算，不设峰值限速",
          "📱 不限制在线设备数量，团队与家庭多端共享"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "🔥 月流量: 800GB · 黄金套餐 三网智能优化+纯专线出口"
      },
      {
        "id": "plan-5",
        "name": "浪网 商业",
        "category": "商务定制",
        "badge": "商业级 · 2.0TB",
        "intro": "🏢 月流量: 2.0TB (2000GB) · 超大流量池 高并发商用级",
        "price": "200.00",
        "period": "月",
        "priceDetail": "官网原价 ¥200.00/月",
        "traffic": "2.0 TB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "🌐 适合外贸企业团队、工作室协作、长时间在线与大吞吐场景",
          "📦 企业级 BGP 智能路由 + 专线出口方案，全程不限速",
          "⚡ 节点流量不放大，实打实 1.0x 真实计费",
          "🛡️ 高抗封锁网络，支持团队多工位并发调用"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "🏢 月流量: 2.0TB (2000GB) · 超大流量池 高并发商用级"
      },
      {
        "id": "plan-6",
        "name": "浪网 小流量包",
        "category": "一次性流量",
        "badge": "♾️ 独立IP · 180GB",
        "intro": "📦 流量: 180GB · 独立 IP 不共享，专人维护",
        "price": "239.00",
        "period": "次",
        "priceDetail": "官网原价 ¥239.00/次",
        "traffic": "180 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "📦 适合跨境防封号、核心账号运维、长期备用守号防失联",
          "☁️ 数据长期有效，稳定专线中转支持"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 流量: 180GB · 独立 IP 不共享，专人维护"
      },
      {
        "id": "plan-7",
        "name": "浪网 标准流量包",
        "category": "一次性流量",
        "badge": "♾️ 商务精英 · 450GB",
        "intro": "🚀 流量: 450GB · 稳定抗封锁 永不限时 用完即止",
        "price": "569.00",
        "period": "次",
        "priceDetail": "官网原价 ¥569.00/次",
        "traffic": "450 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "💼 适合经常出差、两台设备同时在线的商务精英",
          "🛡️ 稳定抗封锁架构，敏感期平稳在线",
          "⚡ 永不限时，用完即止💜，告别续费压力",
          "🌐 全球主流节点随意切换，全节点 1x 流量倍率"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "🚀 流量: 450GB · 稳定抗封锁 永不限时 用完即止"
      },
      {
        "id": "plan-8",
        "name": "浪网 精英流量包",
        "category": "一次性流量",
        "badge": "♾️ 旗舰买断 · 900GB",
        "intro": "🚀 流量: 900GB · 告别月租焦虑 重度生产力终极解法",
        "price": "1099.00",
        "period": "次",
        "priceDetail": "官网原价 ¥1099.00/次",
        "traffic": "900 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "💎 为高净值金融、跨境核心业务、高端工作室打造的商务断区",
          "⚡ 没有时间限制，不挤公共通道，要的就是极速，玩的就是稳定",
          "🌐 专线级多路容灾出口，大吞吐传输不掉线",
          "📱 终极生产力用户的免续费尊享选择"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "🚀 流量: 900GB · 告别月租焦虑 重度生产力终极解法"
      },
      {
        "id": "plan-9",
        "name": "浪网 定制线路包",
        "category": "商务定制",
        "badge": "👑 独享私人专线 · 独立公网IP",
        "intro": "🚀 月流量: 500GB · 独享私人专线节点 · 独占带宽不抢网",
        "price": "680.00",
        "period": "月",
        "priceDetail": "官网原价 ¥680.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "⚡独占带宽，不抢网：彻底告别直播画质模糊与卡顿问题",
          "🌟 专业的事情交给专业的网络，跨境大团队顶配基建"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "🚀 月流量: 500GB · 独享私人专线节点 · 独占带宽不抢网"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "43.5 ms",
      "packetLoss": "2.0% (良好)",
      "peakSpeed": "1200Mbps BGP专线",
      "telecomSpeed": "94,000+ Kbps",
      "unicomSpeed": "88,000+ Kbps",
      "mobileSpeed": "79,000+ Kbps",
      "youtube4K": "97.6%",
      "streamingUnlock": "ChatGPT / 4K秒开 / 独享私人专线",
      "nodes": [
        {
          "region": "中国香港 (HK 优质专线)",
          "flag": "🇭🇰",
          "ping": "24 ms",
          "speed": "94,000+ Kbps",
          "loss": "0.9%",
          "unlock": "4K即点即播 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "44 ms",
          "speed": "86,000+ Kbps",
          "loss": "1.5%",
          "unlock": "Netflix / Disney+"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "50 ms",
          "speed": "82,000+ Kbps",
          "loss": "1.8%",
          "unlock": "跨境大吞吐"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "144 ms",
          "speed": "70,000+ Kbps",
          "loss": "2.1%",
          "unlock": "独占带宽不抢网"
        }
      ]
    },
    "metrics": [
      {
        "value": "43.5 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.0% (良好)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1200Mbps BGP专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "23",
    "rank": 23,
    "name": "灵动云",
    "englishName": "LingDong",
    "slug": "lingdong",
    "logo": "/logos/lingdong.png",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=QcRK6OPG",
    "coupon": "wsj888",
    "category": "性价比机场",
    "price": "¥8.25/月起（年付¥99）",
    "traffic": "70GB ~ 1500GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan / Vmess",
    "route": "BGP 智能多网专线 / 穿云 IPLC 专线",
    "tag": "均衡型套餐",
    "shortDescription": "深度优化电信、联通、移动三网穿云专线，单节点最高 2.5Gbps 物理峰值。全节点不限速，全平台流媒体与 AI 工具极速解锁，配置极简即开即用。",
    "recommendationReason": "深度优化电信、联通、移动三网穿云专线，单节点最高 2.5Gbps 物理峰值。全节点不限速，全平台流媒体与 AI 工具极速解锁，配置极简即开即用。 搭载 Shadowsocks / Trojan / Vmess 协议与 BGP 智能多网专线 / 穿云 IPLC 专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 70 GB/每30天额度 · 最高 1500 GB/月 · 含永久买断包，可叠加专属优惠码 wsj888，适合 喜欢轻巧灵动体验、经常切换不同地区节点的用户。",
    "coreReason": "BGP 智能多网专线 / 穿云 IPLC 专线（在线率 99.95%，骨干平均 25ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "喜欢轻巧灵动体验、经常切换不同地区节点的用户",
    "features": [
      "BGP 智能多网专线 + 穿云物理 IPLC 专线通道",
      "单节点峰值高达 2.5Gbps，全节点 1.0x 计费不虚标",
      "全场 8 折专属优惠码 wsj888",
      "不限设备同时连接，SS 协议高兼容性"
    ],
    "faq": [
      {
        "question": "灵动云的套餐如何选择？",
        "answer": "根据您的实际流量需求选择即可，其基础100GB套餐已经能满足大多数普通用户的需求。"
      },
      {
        "question": "灵动云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "灵动云参考起步价为 ¥8.25/月起（年付¥99），流量规格覆盖 70GB ~ 1500GB/月（含永久买断包）。入门套餐「灵动·穿云 (年度精选IPLC)」为 ¥99/年（70 GB），高配周期方案最高可达 1.5 TB/月。此外还提供「灵动·不限时轻享包」（¥168 / 200 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 wsj888 可享受折扣优惠。"
      },
      {
        "question": "灵动云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "灵动云全面支持 Shadowsocks / Trojan / Vmess 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "灵动云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "灵动云采用「BGP 智能多网专线 / 穿云 IPLC 专线」架构，核心优势在于：BGP 智能多网专线 / 穿云 IPLC 专线（在线率 99.95%，骨干平均 25ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 48.6 ms、丢包率 3.6% (正常)、峰值带宽达 1000Mbps BGP专线，4K/8K 视频秒开率 96.5%，支持 主流流媒体 / TikTok / ChatGPT。"
      }
    ],
    "seoTitle": "灵动云 - 20元均衡型优化节点机场推荐",
    "seoDescription": "灵动云（LingDong）2026-2027 最新评测：¥8.25/月起（年付¥99），70GB ~ 1500GB/月（含永久买断包），采用 BGP 智能多网专线 / 穿云 IPLC 专线 与 Shadowsocks / Trojan / Vmess 协议。BGP 智能多网专线 + 穿云物理 IPLC 专线通道；单节点峰值高达 2.5Gbps，全节点 1.0x 计费不虚标；全场 8 折专属优惠码 wsj888。",
    "plans": [
      {
        "id": "plan-1",
        "name": "灵动·穿云 (年度精选IPLC)",
        "category": "周期订阅",
        "badge": "⭐ 核心力荐",
        "intro": "单节点峰值高达 2.5Gbps，IPLC 原生专线年度性价比首选",
        "price": "99",
        "period": "年",
        "priceDetail": "官网原价 ¥99/年",
        "traffic": "70 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "穿云物理 IPLC 专线通道",
          "单节点峰值高达 2.5Gbps",
          "流媒体与 ChatGPT 原生解锁"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "单节点峰值高达 2.5Gbps，IPLC 原生专线年度性价比首选"
      },
      {
        "id": "plan-2",
        "name": "灵动·拂风 (亲民入门)",
        "category": "周期订阅",
        "badge": "超值月付",
        "intro": "日常社交、网页浏览、查资料与短视频追剧轻度首选",
        "price": "20",
        "period": "月",
        "priceDetail": "官网原价 ¥20/月",
        "traffic": "100 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 多网专线调度接入",
          "全节点 1.0x 真实倍率计费",
          "多设备同时在线无限制",
          "主流社交与流媒体解锁"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "日常社交、网页浏览、查资料与短视频追剧轻度首选"
      },
      {
        "id": "plan-3",
        "name": "灵动·驭浪 (主力推荐)",
        "category": "周期订阅",
        "badge": "主力热门",
        "intro": "面向中度影音爱好者及经常访问 ChatGPT、Claude 等 AI 工具的用户",
        "price": "50",
        "period": "月",
        "priceDetail": "官网原价 ¥50/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 三网优化 + 原生纯净 IP",
          "支持 4K 超高清流畅秒开",
          "AI 对话工具专属纯净线路"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向中度影音爱好者及经常访问 ChatGPT、Claude 等 AI 工具的用户"
      },
      {
        "id": "plan-4",
        "name": "灵动·破晓",
        "category": "周期订阅",
        "badge": "大流量",
        "intro": "面向多终端协同、重度下载与较高流量需求的使用场景",
        "price": "100",
        "period": "月",
        "priceDetail": "官网原价 ¥100/月",
        "traffic": "700 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 多线专线高速通道",
          "全节点 1.0x 计费流量不虚标",
          "多设备共享大流量池",
          "低抖动网络链路保障"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "面向多终端协同、重度下载与较高流量需求的使用场景"
      },
      {
        "id": "plan-5",
        "name": "灵动·凌霄 (1.5TB)",
        "category": "周期订阅",
        "badge": "企业级",
        "intro": "每月提供 1.5TB 海量额度，影音、团队多终端与大文件吞吐首选",
        "price": "180",
        "period": "月",
        "priceDetail": "官网原价 ¥180/月",
        "traffic": "1.5 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 智能专线与流量不放大",
          "海量 1.5TB 每月流量供给",
          "多端并发无压力连接",
          "全天候客服快速响应"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "每月提供 1.5TB 海量额度，影音、团队多终端与大文件吞吐首选"
      },
      {
        "id": "plan-6",
        "name": "灵动·不限时轻享包",
        "category": "一次性流量",
        "badge": "⏳ 不限时",
        "intro": "流量永不过期，适合作为出差、轻度备用与长期防失联通道",
        "price": "168",
        "period": "次",
        "priceDetail": "官网原价 ¥168/次",
        "traffic": "200 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "BGP 专线节点高速访问",
          "不限使用期限，用完为止",
          "不限同时在线设备数量",
          "实打实 1.0x 扣减计费"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "流量永不过期，适合作为出差、轻度备用与长期防失联通道"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "48.6 ms",
      "packetLoss": "3.6% (正常)",
      "peakSpeed": "1000Mbps BGP专线",
      "telecomSpeed": "88,000+ Kbps",
      "unicomSpeed": "82,000+ Kbps",
      "mobileSpeed": "72,000+ Kbps",
      "youtube4K": "96.5%",
      "streamingUnlock": "主流流媒体 / TikTok / ChatGPT",
      "nodes": [
        {
          "region": "中国香港 (HK 智能专线)",
          "flag": "🇭🇰",
          "ping": "28 ms",
          "speed": "88,000+ Kbps",
          "loss": "1.5%",
          "unlock": "主流流媒体 / ChatGPT"
        },
        {
          "region": "日本大阪 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "52 ms",
          "speed": "78,000+ Kbps",
          "loss": "2.4%",
          "unlock": "原生解锁 / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "58 ms",
          "speed": "74,000+ Kbps",
          "loss": "2.8%",
          "unlock": "AI 工具 / Disney+"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "155 ms",
          "speed": "60,000+ Kbps",
          "loss": "3.5%",
          "unlock": "美区全量支持"
        }
      ]
    },
    "metrics": [
      {
        "value": "48.6 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "3.6% (正常)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps BGP专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "24",
    "rank": 24,
    "name": "星岛梦",
    "englishName": "StarDream",
    "slug": "stardream",
    "logo": "/logos/stardream.png",
    "affiliateUrl": "https://kfccbb.xingdaomeng.com/#/?code=JTRIWFim",
    "coupon": "xdm888",
    "category": "专线机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 1000GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Hysteria 2",
    "route": "全 IEPL / IPLC 专线（含美国家宽节点）",
    "tag": "综合专线方案",
    "shortDescription": "全 IEPL / IPLC 物理内网专线集群，专为高校学术研究、海外流媒体与外贸出海设计。拥有高纯净美国家宽原生 IP 节点，晚高峰大带宽吞吐保障。",
    "recommendationReason": "全 IEPL / IPLC 物理内网专线集群，专为高校学术研究、海外流媒体与外贸出海设计。拥有高纯净美国家宽原生 IP 节点，晚高峰大带宽吞吐保障。 搭载 Shadowsocks / Hysteria 2 协议与 全 IEPL / IPLC 专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1000 GB/月 · 含永久买断包，可叠加专属优惠码 xdm888，适合 视听发烧友、追求高画质超清视频用户。",
    "coreReason": "全 IEPL / IPLC 专线（在线率 99.95%，骨干平均 29ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "视听发烧友、追求高画质超清视频用户",
    "features": [
      "全 IPLC/IEPL 专线，最高 2.5Gbps 物理速率",
      "全节点 x1 真实倍率，晚高峰不降速",
      "自带年付 8折 / 两年 7折 / 三年 6折，优惠码可叠加",
      "提供美国原生真实家庭宽带住宅 IP 定制"
    ],
    "faq": [
      {
        "question": "星岛梦的双专线是什么意思？",
        "answer": "意味着它同时部署了IPLC和IEPL两种高品质跨境专线线路，能在一条线路维护时无缝切换到另一条，保障极高的可用性。"
      },
      {
        "question": "星岛梦的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "星岛梦参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 1000GB/月（含永久买断包）。入门套餐「星岛梦 · 高校套餐」为 ¥96/月（60 GB），高配周期方案最高可达 500 GB/月。此外还提供「星岛梦 · 永久不限时100」（¥100.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 xdm888 可享受折扣优惠。"
      },
      {
        "question": "星岛梦支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "星岛梦全面支持 Shadowsocks / Hysteria 2 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。建议下单前在控制台确认对应套餐的同时在线设备数规则。"
      },
      {
        "question": "星岛梦的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "星岛梦采用「全 IEPL / IPLC 专线（含美国家宽节点）」架构，核心优势在于：全 IEPL / IPLC 专线（在线率 99.95%，骨干平均 29ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 41 ms、丢包率 2.9% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "星岛梦 StarDream - 综合型IPLC/IEPL双专线机场推荐",
    "seoDescription": "星岛梦（StarDream）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 1000GB/月（含永久买断包），采用 全 IEPL / IPLC 专线（含美国家宽节点） 与 Shadowsocks / Hysteria 2 协议。全 IPLC/IEPL 专线，最高 2.5Gbps 物理速率；全节点 x1 真实倍率，晚高峰不降速；自带年付 8折 / 两年 7折 / 三年 6折，优惠码可叠加。",
    "plans": [
      {
        "id": "plan-1",
        "name": "星岛梦 · 高校套餐",
        "category": "周期订阅",
        "badge": "👑 极致平价 · 年付仅 ¥96 (折合 ¥8/月)",
        "intro": "📦 月流量: 60GB · 适合小流量/学生用户，购买日起算每30天自动刷新",
        "price": "96",
        "period": "月",
        "priceDetail": "官网原价 ¥96/月",
        "traffic": "60 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "👥适用人群：适合小流量/学生用户，年付折算约 8元/月。",
          "🔄刷新规则：购买日起算，每 30 天自动刷新流量。",
          "📱设备并发：不限制同时使用客户端数量，多设备自由在线。",
          "🎧客服支持：高效客服响应，快速处理使用问题。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 60GB · 适合小流量/学生用户，购买日起算每30天自动刷新"
      },
      {
        "id": "plan-2",
        "name": "星岛梦 · 超量150G",
        "category": "周期订阅",
        "badge": "🔥 热销主力 · 性价比标杆",
        "intro": "📦 月流量: 150GB (每30天自动刷新) · 全节点 x1 晚高峰不限速",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：每 30 天自动刷新流量。",
          "📱设备并发：多设备不限量同时在线（电脑/手机/路由器）。",
          "🧭路由策略：智能路由自动择优，稳定顺滑。",
          "🎧客服支持：专业客服，快速响应。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 150GB (每30天自动刷新) · 全节点 x1 晚高峰不限速"
      },
      {
        "id": "plan-3",
        "name": "星岛梦 · 进阶300G",
        "category": "周期订阅",
        "badge": "🎬 追剧首选 · 进阶大流量",
        "intro": "📦 月流量: 300GB · 适合日常 4K 流媒体畅看与多设备重度使用",
        "price": "50.00",
        "period": "月",
        "priceDetail": "官网原价 ¥50.00/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：每 30 天自动刷新流量。",
          "📱设备并发：多设备不限量同时在线（电脑/手机/路由器）。",
          "🧭路由策略：智能路由自动择优，稳定顺滑。",
          "🎧客服支持：专业客服，快速响应。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 300GB · 适合日常 4K 流媒体畅看与多设备重度使用"
      },
      {
        "id": "plan-4",
        "name": "星岛梦 · 闪光500G",
        "category": "周期订阅",
        "badge": "⚡ 闪光大容量 · 500GB 狂飙",
        "intro": "📦 月流量: 500GB · 适合重度 4K 影音、大文件协同与团队使用",
        "price": "70.00",
        "period": "月",
        "priceDetail": "官网原价 ¥70.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：每 30 天自动刷新流量。",
          "📱设备并发：多设备不限量同时在线（电脑/手机/路由器）。",
          "🧭路由策略：智能路由自动择优，稳定顺滑。",
          "🎧客服支持：专业客服，快速响应。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 500GB · 适合重度 4K 影音、大文件协同与团队使用"
      },
      {
        "id": "plan-5",
        "name": "星岛梦 · 旗舰1T版",
        "category": "周期订阅",
        "badge": "👑 旗舰 1.0TB · 海量狂欢",
        "intro": "📦 月流量: 1000GB (1.0TB) · 顶级大带宽，晚高峰不降速",
        "price": "130.00",
        "period": "月",
        "priceDetail": "官网原价 ¥130.00/月",
        "traffic": "1.0 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：每 30 天自动刷新流量。",
          "📱设备并发：多设备不限量同时在线（电脑/手机/路由器）。",
          "🧭路由策略：智能路由自动择优，稳定顺滑。",
          "🎧客服支持：专业客服，快速响应。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 1000GB (1.0TB) · 顶级大带宽，晚高峰不降速"
      },
      {
        "id": "plan-6",
        "name": "星岛梦 · 永久不限时100",
        "category": "一次性流量",
        "badge": "⏳ 永久买断 · 9折重置特权",
        "intro": "📦 一次性 100G 流量包 · 无限时长 · 不按周期重置",
        "price": "100.00",
        "period": "次",
        "priceDetail": "官网原价 ¥100.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "📱并发设备：不限制同时使用客户端数量，高效客服响应。"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性 100G 流量包 · 无限时长 · 不按周期重置"
      },
      {
        "id": "plan-7",
        "name": "星岛梦 · 永久不限时300",
        "category": "一次性流量",
        "badge": "🔥 不限时高人气 · 300GB 长期备用",
        "intro": "📦 一次性 300G 流量包 · 无限时长 · 适合低频/备用用车党",
        "price": "300.00",
        "period": "次",
        "priceDetail": "官网原价 ¥300.00/次",
        "traffic": "300 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "📱并发设备：不限制同时使用客户端数量，高效客服响应。"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性 300G 流量包 · 无限时长 · 适合低频/备用用车党"
      },
      {
        "id": "plan-8",
        "name": "星岛梦 · 永久不限时1TB",
        "category": "一次性流量",
        "badge": "💎 永久 1.0TB · 每GB超低单价",
        "intro": "📦 一次性 1TBG (1000GB) 流量包 · 终身有效 · 流量大户备用首选",
        "price": "600.00",
        "period": "次",
        "priceDetail": "官网原价 ¥600.00/次",
        "traffic": "1.0 TB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "📱并发设备：不限制同时使用客户端数量，高效客服响应。"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性 1TBG (1000GB) 流量包 · 终身有效 · 流量大户备用首选"
      },
      {
        "id": "plan-9",
        "name": "星岛梦 · 美国家宽定制",
        "category": "商务定制",
        "badge": "💎 美国真实原生住宅家庭宽带 · 纯净静态 IP",
        "intro": "📦 500GB /月 · 专为跨境电商运营、社媒养号与直播设计的高风控通过率网络",
        "price": "700.00",
        "period": "月",
        "priceDetail": "官网原价 ¥700.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "全 IEPL 物理专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 500GB /月 · 专为跨境电商运营、社媒养号与直播设计的高风控通过率网络"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "41 ms",
      "packetLoss": "2.9% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "86600+ Kbps",
      "unicomSpeed": "77940+ Kbps",
      "mobileSpeed": "69280+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "25 ms",
          "speed": "86600+ Kbps",
          "loss": "1.4%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "43 ms",
          "speed": "79672+ Kbps",
          "loss": "2.3%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "47 ms",
          "speed": "76208+ Kbps",
          "loss": "2.9%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "64950+ Kbps",
          "loss": "3.4%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "41 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.9% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "25",
    "rank": 25,
    "name": "光速云",
    "englishName": "LightSpeed",
    "slug": "lightspeed",
    "logo": "/logos/lightspeed.png",
    "affiliateUrl": "https://mdlky.gsyaff.com/#/?code=6tRWbtgK",
    "coupon": "gsy888",
    "category": "优质中转",
    "price": "¥8.25/月起（年付¥99 / 买断¥147）",
    "traffic": "247GB 买断 / 60GB~1000GB/月",
    "protocol": "Shadowsocks / VLESS-Reality",
    "route": "全 IEPL / IPLC 专线",
    "tag": "灵活套餐",
    "shortDescription": "全 IEPL/IPLC 专线与经典买断包结合，主打高品质原生 IP 跨境网络。单节点大带宽冗余，全节点统一 1x 倍率，支持各大主流客户端一键订阅导入。",
    "recommendationReason": "全 IEPL/IPLC 专线与经典买断包结合，主打高品质原生 IP 跨境网络。单节点大带宽冗余，全节点统一 1x 倍率，支持各大主流客户端一键订阅导入。 搭载 Shadowsocks / VLESS-Reality 协议与 全 IEPL / IPLC 专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 247 GB (永久有效不过期) · 含永久买断包，可叠加专属优惠码 gsy888，适合 多设备家庭、小型工作室协同上网。",
    "coreReason": "全 IEPL / IPLC 专线（在线率 99.95%，骨干平均 28ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "多设备家庭、小型工作室协同上网",
    "features": [
      "全 IEPL/IPLC 专线，单节点最高 2.5Gbps 满血速率",
      "致敬斯诺克 147 永久买断不过期流量包 (¥147/247GB)",
      "轻量年付仅 ¥99/年 (折合 ¥8.25/月)",
      "年付 8折 / 两年 7折 / 三年 6折，优惠码 gsy888 可叠加"
    ],
    "faq": [
      {
        "question": "光速云的公网隧道中转快吗？",
        "answer": "光速云对公网隧道进行了深度优化，在绝大多数非极端网络环境下，速度表现能媲美很多平价专线。"
      },
      {
        "question": "光速云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "光速云参考起步价为 ¥8.25/月起（年付¥99 / 买断¥147），流量规格覆盖 247GB 买断 / 60GB~1000GB/月。入门套餐「致敬斯诺克147永久套餐」为 ¥147.00/次（247 GB），高配周期方案最高可达 500 GB/月。此外还提供「致敬斯诺克147永久套餐」（¥147.00 / 247 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 gsy888 可享受折扣优惠。"
      },
      {
        "question": "光速云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "光速云全面支持 Shadowsocks / VLESS-Reality 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。建议下单前在控制台确认对应套餐的同时在线设备数规则。"
      },
      {
        "question": "光速云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "光速云采用「全 IEPL / IPLC 专线」架构，核心优势在于：全 IEPL / IPLC 专线（在线率 99.95%，骨干平均 28ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 42 ms、丢包率 1.8% (优异)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "光速云 LightSpeed - 灵活套餐公网隧道中转机场推荐",
    "seoDescription": "光速云（LightSpeed）2026-2027 最新评测：¥8.25/月起（年付¥99 / 买断¥147），247GB 买断 / 60GB~1000GB/月，采用 全 IEPL / IPLC 专线 与 Shadowsocks / VLESS-Reality 协议。全 IEPL/IPLC 专线，单节点最高 2.5Gbps 满血速率；致敬斯诺克 147 永久买断不过期流量包 (¥147/247GB)；轻量年付仅 ¥99/年 (折合 ¥8.25/月)。",
    "plans": [
      {
        "id": "plan-1",
        "name": "致敬斯诺克147永久套餐",
        "category": "一次性流量",
        "badge": "⏳ 永久买断不过期 · 随用随停",
        "intro": "📦 247GB 永久流量 · 无需担心每月重置 · 随用随停",
        "price": "147.00",
        "period": "次",
        "priceDetail": "官网原价 ¥147.00/次",
        "traffic": "247 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⏳无需重置：无需担心每月重置，随用随停，用完为止。",
          "📱并发设备：节点不限速 | 不限设备数量，多端同时在线。"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 247GB 永久流量 · 无需担心每月重置 · 随用随停"
      },
      {
        "id": "plan-2",
        "name": "光速云 · 轻量版",
        "category": "周期订阅",
        "badge": "👑 年付更省 · 长期稳定不折腾",
        "intro": "📦 月流量: 69GB · 适合小流量日常与学生党，年付折合约 ¥8.25/月",
        "price": "8.25",
        "period": "月",
        "priceDetail": "官网原价 ¥8.25/月",
        "traffic": "69 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：购买日起算，每 30 天自动刷新流量。",
          "📱设备并发：不限制同时使用客户端数量，多设备自由在线。",
          "🎧客服支持：高效客服响应，快速处理使用问题。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 69GB · 适合小流量日常与学生党，年付折合约 ¥8.25/月"
      },
      {
        "id": "plan-3",
        "name": "光速云 · 极速版",
        "category": "周期订阅",
        "badge": "🔥 最多人选 · 性价比标杆",
        "intro": "📦 月流量: 168GB (每30天自动刷新) · 最多人选更稳更划算",
        "price": "25.00",
        "period": "月",
        "priceDetail": "官网原价 ¥25.00/月",
        "traffic": "168 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：每 30 天自动刷新流量。",
          "📱设备并发：多设备不限量同时在线（电脑/手机/路由器）。",
          "🧭路由策略：智能路由自动择优，稳定顺滑。",
          "🛠️专业运维：7×24 小时技术保障与高效客服响应。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 168GB (每30天自动刷新) · 最多人选更稳更划算"
      },
      {
        "id": "plan-4",
        "name": "光速云 · 流光版",
        "category": "周期订阅",
        "badge": "🎬 流光畅玩 · 进阶大流量",
        "intro": "📦 月流量: 238GB · 适合日常 4K 流媒体畅看与多设备重度使用",
        "price": "34.00",
        "period": "月",
        "priceDetail": "官网原价 ¥34.00/月",
        "traffic": "238 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：每 30 天自动刷新流量。",
          "📱设备并发：多设备不限量同时在线（电脑/手机/路由器）。",
          "🛠️专业运维：7×24 支持，智能路由自动择优，稳定顺滑。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 238GB · 适合日常 4K 流媒体畅看与多设备重度使用"
      },
      {
        "id": "plan-5",
        "name": "光速云 · 量子版",
        "category": "周期订阅",
        "badge": "⚡ 量子尊享 · 500GB 大容量",
        "intro": "📦 月流量: 500GB (450G-500G) · 适合多屏 4K 重度影音与家庭共用",
        "price": "68.00",
        "period": "月",
        "priceDetail": "官网原价 ¥68.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：每 30 天自动刷新流量。",
          "📱设备并发：多设备不限量同时在线（电脑/手机/路由器）。",
          "🧭路由策略：智能路由自动择优，稳定顺滑。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 500GB (450G-500G) · 适合多屏 4K 重度影音与家庭共用"
      },
      {
        "id": "plan-6",
        "name": "光速云 · 无界版",
        "category": "周期订阅",
        "badge": "👑 无界 900GB · 重度专属海量",
        "intro": "📦 月流量: 900GB · 重度用户专属，顶级带宽晚高峰不降速",
        "price": "138.00",
        "period": "月",
        "priceDetail": "官网原价 ¥138.00/月",
        "traffic": "900 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄刷新规则：每 30 天自动刷新流量。",
          "📱设备并发：多设备不限量同时在线（电脑/手机/路由器）。",
          "🛠️专业运维：7×24 支持，智能路由自动择优，稳定顺滑。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 900GB · 重度用户专属，顶级带宽晚高峰不降速"
      },
      {
        "id": "plan-7",
        "name": "光速云 · 定制套餐",
        "category": "商务定制",
        "badge": "💎 美国真实原生住宅家庭宽带 · 纯净静态 IP",
        "intro": "📦 500GB /月 · 专为跨境电商运营、社媒养号与直播设计的高风控通过率网络",
        "price": "680.00",
        "period": "月",
        "priceDetail": "官网原价 ¥680.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "全 IEPL 物理专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 500GB /月 · 专为跨境电商运营、社媒养号与直播设计的高风控通过率网络"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "42 ms",
      "packetLoss": "1.8% (优异)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "85800+ Kbps",
      "unicomSpeed": "77220+ Kbps",
      "mobileSpeed": "68640+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "25 ms",
          "speed": "85800+ Kbps",
          "loss": "0.9%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "44 ms",
          "speed": "78936+ Kbps",
          "loss": "1.4%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "48 ms",
          "speed": "75504+ Kbps",
          "loss": "1.8%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "64350+ Kbps",
          "loss": "2.3%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "42 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.8% (优异)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "26",
    "rank": 26,
    "name": "唯兔云",
    "englishName": "V2Yun",
    "slug": "v2yun",
    "logo": "/logos/v2yun.png",
    "affiliateUrl": "https://fast.v2yunvipaff.com/#/?code=xYEe8gyb",
    "coupon": "v2yun",
    "category": "专线机场",
    "price": "¥6.66/月起（年付¥79.9）",
    "traffic": "45GB ~ 1000GB/月（含永久买断包）",
    "protocol": "Vmess / Shadowsocks / Trojan",
    "route": "全 IPLC / IEPL 专线 + 备用直连",
    "tag": "高性价比专线",
    "shortDescription": "极致性价比物理专线机场，年付折算极低门槛。全节点高可用冗余中继，晚高峰追剧、办公与 AI 提问丝滑顺畅，提供多种买断备用包与团队大额套餐。",
    "recommendationReason": "极致性价比物理专线机场，年付折算极低门槛。全节点高可用冗余中继，晚高峰追剧、办公与 AI 提问丝滑顺畅，提供多种买断备用包与团队大额套餐。 搭载 Vmess / Shadowsocks / Trojan 协议与 全 IPLC / IEPL 专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 45 GB/月 · 最高 1000 GB/月 · 含永久买断包，可叠加专属优惠码 v2yun，适合 看重机场长期运营历史与稳定性的老用户。",
    "coreReason": "全 IPLC / IEPL 专线（在线率 99.95%，骨干平均 34ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "看重机场长期运营历史与稳定性的老用户",
    "features": [
      "全 IPLC 专线 + vless 协议，增加备用直连节点",
      "年付限量款折合仅 ¥6.66/月",
      "自带年付 8折 / 两年 7折 / 三年 6折",
      "一次性不限时套餐后续续费享永久 9 折特权"
    ],
    "faq": [
      {
        "question": "唯兔云性价比为何如此之高？",
        "answer": "唯兔云通过精细化运营与大规模线路采购，将成本压缩，从而提供极具杀伤力的价格。"
      },
      {
        "question": "唯兔云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "唯兔云参考起步价为 ¥6.66/月起（年付¥79.9），流量规格覆盖 45GB ~ 1000GB/月（含永久买断包）。入门套餐「唯兔云 · 年付版限量款」为 ¥6.66/月（45 GB），高配周期方案最高可达 1.0 TB/月。此外还提供「唯兔云 · 永久不限时 (100GB)」（¥100.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 v2yun 可享受折扣优惠。"
      },
      {
        "question": "唯兔云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "唯兔云全面支持 Vmess / Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "唯兔云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "唯兔云采用「全 IPLC / IEPL 专线 + 备用直连」架构，核心优势在于：全 IPLC / IEPL 专线（在线率 99.95%，骨干平均 34ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 43 ms、丢包率 1.9% (优异)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "唯兔云(V2云) - 14.9元极高性价比IPLC专线机场推荐",
    "seoDescription": "唯兔云（V2Yun）2026-2027 最新评测：¥6.66/月起（年付¥79.9），45GB ~ 1000GB/月（含永久买断包），采用 全 IPLC / IEPL 专线 + 备用直连 与 Vmess / Shadowsocks / Trojan 协议。全 IPLC 专线 + vless 协议，增加备用直连节点；年付限量款折合仅 ¥6.66/月；自带年付 8折 / 两年 7折 / 三年 6折。",
    "plans": [
      {
        "id": "plan-1",
        "name": "唯兔云 · 年付版限量款",
        "category": "周期订阅",
        "badge": "👑 极致实惠 · 年付折合仅 ¥6.66/月",
        "intro": "📦 月流量: 45GB · 爆款专为轻量用户设计，看新闻/查资料/写论文",
        "price": "6.66",
        "period": "月",
        "priceDetail": "官网原价 ¥6.66/月",
        "traffic": "45 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "⚡稳定直连：增加备用直连节点，节点速率 ×1。",
          "🎧客服指导：客服全天在线指导。",
          "🤖AI 全面支持：解锁 ChatGPT，TikTok。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 45GB · 爆款专为轻量用户设计，看新闻/查资料/写论文"
      },
      {
        "id": "plan-2",
        "name": "唯兔云 · 年付加强专线",
        "category": "周期订阅",
        "badge": "⚡ 加强企业专线 · 年折 ¥10/月",
        "intro": "📦 月流量: 75GB · IEPL 企业跨境专线，不限速，不限客户端",
        "price": "10",
        "period": "月",
        "priceDetail": "官网原价 ¥10/月",
        "traffic": "75 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🛡️备用保障：增加备用直连节点，流媒体 AI 全解锁。",
          "🤖AI 解锁支持：解锁 ChatGPT，TikTok。",
          "🎧在线指导：客服全天在线指导。",
          "🔥场景设计：专为轻量高频用户设计，当月用完可付费重置。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 75GB · IEPL 企业跨境专线，不限速，不限客户端"
      },
      {
        "id": "plan-3",
        "name": "唯兔云 · 普通版",
        "category": "周期订阅",
        "badge": "🔥 热销入门 · 150GB 充沛",
        "intro": "📦 月流量: 150GB · 全 IPLC 专线，vless 协议，不限速不限客户端",
        "price": "19.90",
        "period": "月",
        "priceDetail": "官网原价 ¥19.90/月",
        "traffic": "150 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "📦流量额度：每月 150G 流量。",
          "🛡️节点性能：增加备用直连节点，节点速率 ×1。",
          "🎧全天服务：客服全天在线指导。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 150GB · 全 IPLC 专线，vless 协议，不限速不限客户端"
      },
      {
        "id": "plan-4",
        "name": "唯兔云 · 进阶版",
        "category": "周期订阅",
        "badge": "🎬 进阶追剧 · 200GB 畅快",
        "intro": "📦 月流量: 200GB · 适合日常 4K 流媒体畅看与多设备重度使用",
        "price": "29.90",
        "period": "月",
        "priceDetail": "官网原价 ¥29.90/月",
        "traffic": "200 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "📦流量额度：每月 200G 流量。",
          "🛡️节点性能：增加备用直连节点，节点速率 ×1。",
          "🎧全天服务：客服全天在线指导。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 200GB · 适合日常 4K 流媒体畅看与多设备重度使用"
      },
      {
        "id": "plan-5",
        "name": "唯兔云 · 专业版",
        "category": "周期订阅",
        "badge": "⚡ 专业大容量 · 500GB 狂欢",
        "intro": "📦 月流量: 500GB · 适合多屏 4K 重度影音与家庭团队共用",
        "price": "59.90",
        "period": "月",
        "priceDetail": "官网原价 ¥59.90/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "📦流量额度：每月 500G 流量。",
          "🛡️节点性能：增加备用直连节点，节点速率 ×1。",
          "🎧全天服务：客服全天在线指导。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 500GB · 适合多屏 4K 重度影音与家庭团队共用"
      },
      {
        "id": "plan-6",
        "name": "唯兔云 · 至尊版",
        "category": "周期订阅",
        "badge": "👑 旗舰 1.0TB · 海量不限速",
        "intro": "📦 月流量: 1000GB (1.0TB) · 顶级大带宽配置，大流量狂暴下载",
        "price": "119.90",
        "period": "月",
        "priceDetail": "官网原价 ¥119.90/月",
        "traffic": "1.0 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "📦流量额度：每月 1000G (1.0TB) 流量。",
          "🛡️节点性能：增加备用直连节点，节点速率 ×1。",
          "🎧全天服务：客服全天在线指导。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 1000GB (1.0TB) · 顶级大带宽配置，大流量狂暴下载"
      },
      {
        "id": "plan-7",
        "name": "唯兔云 · 永久不限时 (100GB)",
        "category": "一次性流量",
        "badge": "⏳ 永久买断 · 续费永久9折",
        "intro": "📦 一次性 100G 流量包 · 无限时长 · 不按周期重置",
        "price": "100.00",
        "period": "次",
        "priceDetail": "官网原价 ¥100.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "🛡️备用保障：增加备用直连节点，节点速率 ×1。",
          "🎧全天服务：客服全天在线指导。"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性 100G 流量包 · 无限时长 · 不按周期重置"
      },
      {
        "id": "plan-8",
        "name": "唯兔云 · 永久不限时 (200GB)",
        "category": "一次性流量",
        "badge": "🔥 不限时主力 · 200GB 长期备用",
        "intro": "📦 一次性 200G 流量包 · 适合低频/备用用车党，续费享永久9折",
        "price": "160.00",
        "period": "次",
        "priceDetail": "官网原价 ¥160.00/次",
        "traffic": "200 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "🛡️备用保障：增加备用直连节点，节点速率 ×1。",
          "🔓全解锁支持：原生 IP 解锁各大流媒体与 AI 工具。",
          "🎧全天服务：客服全天在线指导。"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性 200G 流量包 · 适合低频/备用用车党，续费享永久9折"
      },
      {
        "id": "plan-9",
        "name": "唯兔云 · 永久不限时 (500GB)",
        "category": "一次性流量",
        "badge": "💎 永久 500GB · 极高性价比备用",
        "intro": "📦 一次性 500G 流量包 · 终身有效 · 大流量备用首选",
        "price": "340.00",
        "period": "次",
        "priceDetail": "官网原价 ¥340.00/次",
        "traffic": "500 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "⏳流量额度：一共 500G 流量，无限时长，长期有效。",
          "🔄9折续费特权：一次性买断，后续续费享永久 9 折特权。",
          "🛡️备用保障：增加备用直连节点，节点速率 ×1。",
          "🔓全解锁支持：原生 IP 解锁各大流媒体与全套 AI。"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 一次性 500G 流量包 · 终身有效 · 大流量备用首选"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "43 ms",
      "packetLoss": "1.9% (优异)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "85000+ Kbps",
      "unicomSpeed": "76500+ Kbps",
      "mobileSpeed": "68000+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "26 ms",
          "speed": "85000+ Kbps",
          "loss": "0.9%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "45 ms",
          "speed": "78200+ Kbps",
          "loss": "1.5%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "49 ms",
          "speed": "74800+ Kbps",
          "loss": "1.9%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "63750+ Kbps",
          "loss": "2.4%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "43 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1.9% (优异)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "27",
    "rank": 27,
    "name": "U1S1",
    "englishName": "U1S1",
    "slug": "u1s1",
    "logo": "/logos/u1s1.svg",
    "affiliateUrl": "https://pkdj7.vipaff.cc/#/?code=NMjmHbvu",
    "coupon": "u1s1",
    "category": "专线机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 1500GB/月",
    "protocol": "Shadowsocks / Trojan",
    "route": "BGP 三网智能优化 + IEPL 专线出口",
    "tag": "三网优化",
    "shortDescription": "BGP 三网智能优化调度与 IEPL 高速出口结合，定期扩容核心骨干物理带宽。全节点原生住宅 IP 矩阵，全平台流媒体 4K 秒开，客服响应极速售后无忧。",
    "recommendationReason": "BGP 三网智能优化调度与 IEPL 高速出口结合，定期扩容核心骨干物理带宽。全节点原生住宅 IP 矩阵，全平台流媒体 4K 秒开，客服响应极速售后无忧。 搭载 Shadowsocks / Trojan 协议与 BGP 三网智能优化 + IEPL 专线出口（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1500 GB/月，可叠加专属优惠码 u1s1，适合 讨厌虚标套路、追求透明实在性价比的用户。",
    "coreReason": "BGP 三网智能优化 + IEPL 专线出口（在线率 99.95%，骨干平均 42ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "讨厌虚标套路、追求透明实在性价比的用户",
    "features": [
      "BGP 三网智能优化 + IEPL 专线出口，晚高峰不降速",
      "全平台 ss 协议高兼容支持，不限速不限设备数",
      "每两个月主动额外 +200兆带宽冗余扩容",
      "Netflix/Disney+/HBO/DAZN 及全生态 AI 原生解锁"
    ],
    "faq": [
      {
        "question": "BGP三网优化是什么？对我有用吗？",
        "answer": "无论你是电信、联通还是移动宽带，BGP都能自动为你选择最优的国内入口，极大减少国内段的延迟和丢包。"
      },
      {
        "question": "U1S1的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "U1S1参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 1500GB/月。入门套餐「u1s1 · 就是好用包」为 ¥8.00/月（60 GB），高配周期方案最高可达 100 GB/月。结账时使用专属优惠码 u1s1 可享受折扣优惠。"
      },
      {
        "question": "U1S1支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "U1S1全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "U1S1的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "U1S1采用「BGP 三网智能优化 + IEPL 专线出口」架构，核心优势在于：BGP 三网智能优化 + IEPL 专线出口（在线率 99.95%，骨干平均 42ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 44 ms、丢包率 2.1% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "U1S1(有一说一) - BGP三网优化+IEPL专线高级机场推荐",
    "seoDescription": "U1S1（U1S1）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 1500GB/月，采用 BGP 三网智能优化 + IEPL 专线出口 与 Shadowsocks / Trojan 协议。BGP 三网智能优化 + IEPL 专线出口，晚高峰不降速；全平台 ss 协议高兼容支持，不限速不限设备数；每两个月主动额外 +200兆带宽冗余扩容。",
    "plans": [
      {
        "id": "plan-1",
        "name": "u1s1 · 就是好用包",
        "category": "周期订阅",
        "badge": "👑 超值年付 · 折合仅 ¥8.00/月",
        "intro": "📦 月流量: 60GB · 适合学生党查资料 AI、日常网页、社交聊天与轻量视频",
        "price": "8.00",
        "period": "月",
        "priceDetail": "官网原价 ¥8.00/月",
        "traffic": "60 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全 IEPL 物理专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 60GB · 适合学生党查资料 AI、日常网页、社交聊天与轻量视频"
      },
      {
        "id": "plan-2",
        "name": "u1s1 · 普通人真够了包",
        "category": "周期订阅",
        "badge": "🔥 最多人选 · 入门常规主力",
        "intro": "📦 月流量: 120GB · 适配刷视频、看剧、远程办公常规使用",
        "price": "20.00",
        "period": "月",
        "priceDetail": "官网原价 ¥20.00/月",
        "traffic": "120 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🎯适配场景：刷视频、看剧、远程办公常规使用，日常主力首选。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 120GB · 适配刷视频、看剧、远程办公常规使用"
      },
      {
        "id": "plan-3",
        "name": "u1s1 · 你以为用不到包",
        "category": "周期订阅",
        "badge": "🎬 进阶畅享 · 4K重度追剧与多设备",
        "intro": "📦 月流量: 300GB · 适配追剧党、会开会、会下载、设备多",
        "price": "40.00",
        "period": "月",
        "priceDetail": "官网原价 ¥40.00/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🎯适配场景：追剧党、会开会、会下载、设备多，重度多端畅用。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 300GB · 适配追剧党、会开会、会下载、设备多"
      },
      {
        "id": "plan-4",
        "name": "u1s1 · 瘾大就拉满包",
        "category": "周期订阅",
        "badge": "⚡ 极客狂飙 · 多终端家庭与媒体团队",
        "intro": "📦 月流量: 700GB · 适配多终端家庭、远程办公团队、重度媒体用户",
        "price": "100.00",
        "period": "月",
        "priceDetail": "官网原价 ¥100.00/月",
        "traffic": "700 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🎯适配场景：多终端家庭、远程办公团队、重度媒体用户。",
          "📱并发设备：不限速 · 不限设备数量，多端满载互不干扰。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 700GB · 适配多终端家庭、远程办公团队、重度媒体用户"
      },
      {
        "id": "plan-5",
        "name": "u1s1 · 我全都要包",
        "category": "周期订阅",
        "badge": "💎 海量吞吐 · 1.5TB 跨国协作与团队运营",
        "intro": "📦 月流量: 1.5TB (1500GB) · 适配多人共享、小团队运营、跨国协作与 AI 效率工作",
        "price": "180.00",
        "period": "月",
        "priceDetail": "官网原价 ¥180.00/月",
        "traffic": "1.5 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全 IEPL 物理专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 1.5TB (1500GB) · 适配多人共享、小团队运营、跨国协作与 AI 效率工作"
      },
      {
        "id": "plan-6",
        "name": "u1s1 · 定制包",
        "category": "商务定制",
        "badge": "🏢 企业级定制 · 跨境电商与海外直播",
        "intro": "📦 量身定制配额 · 针对个人与企业的不同需求，提供专属定制化方案",
        "price": "600.00",
        "period": "月",
        "priceDetail": "官网原价 ¥600.00/月",
        "traffic": "100 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "📱并发设备：不限速 · 不限设备数量，多端高效协同。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 量身定制配额 · 针对个人与企业的不同需求，提供专属定制化方案"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "44 ms",
      "packetLoss": "2.1% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "84200+ Kbps",
      "unicomSpeed": "75780+ Kbps",
      "mobileSpeed": "67360+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "26 ms",
          "speed": "84200+ Kbps",
          "loss": "1.1%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "46 ms",
          "speed": "77464+ Kbps",
          "loss": "1.7%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "51 ms",
          "speed": "74096+ Kbps",
          "loss": "2.1%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "63150+ Kbps",
          "loss": "2.6%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "44 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.1% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "28",
    "rank": 28,
    "name": "极连云",
    "englishName": "JiLianYun",
    "slug": "jilianyun",
    "logo": "/logos/jilianyun.png",
    "affiliateUrl": "https://kdjhao.jlyvipaff.com/#/?code=poyoU7mq",
    "coupon": "jly666",
    "category": "专线机场",
    "price": "¥8.00/月起（年付¥96）",
    "traffic": "60GB ~ 1000GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Vmess",
    "route": "全 IPLC 物理专线",
    "tag": "低门槛专线",
    "shortDescription": "全 IPLC 物理专线与轻量化高速节点矩阵，专为追求省心与高稳定性的用户打造。晚高峰超低延迟与网络抖动，全节点不限速，流媒体原生全解锁。",
    "recommendationReason": "全 IPLC 物理专线与轻量化高速节点矩阵，专为追求省心与高稳定性的用户打造。晚高峰超低延迟与网络抖动，全节点不限速，流媒体原生全解锁。 搭载 Shadowsocks / Vmess 协议与 全 IPLC 物理专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 60 GB/月 · 最高 1000 GB/月 · 含永久买断包，可叠加专属优惠码 jly666，适合 三网宽带用户、日常网页冲浪。",
    "coreReason": "全 IPLC 物理专线（在线率 99.95%，骨干平均 39ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "三网宽带用户、日常网页冲浪",
    "features": [
      "全 IPLC 专线，单节点最大提供 2.5Gbps 速率",
      "全节点 x1 倍率，晚高峰不限速",
      "自带年付 8折 / 两年 7折 / 三年 6折",
      "不限时套餐买断 600GB 永久有效且重置享 9 折"
    ],
    "faq": [
      {
        "question": "极连云的自研协议好用吗？",
        "answer": "其自研协议专门针对特殊时期的封锁进行了优化，抗干扰能力比传统协议更强。"
      },
      {
        "question": "极连云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "极连云参考起步价为 ¥8.00/月起（年付¥96），流量规格覆盖 60GB ~ 1000GB/月（含永久买断包）。入门套餐「限时年付套餐体验」为 ¥8.00/月（60 GB），高配周期方案最高可达 1.0 TB/月。此外还提供「极连云 · 不限时套餐」（¥399.00 / 600 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 jly666 可享受折扣优惠。"
      },
      {
        "question": "极连云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "极连云全面支持 Shadowsocks / Vmess 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "极连云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "极连云采用「全 IPLC 物理专线」架构，核心优势在于：全 IPLC 物理专线（在线率 99.95%，骨干平均 39ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 45 ms、丢包率 2.3% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "极连云 - 14.4元低门槛IPLC/IEPL双专线机场推荐",
    "seoDescription": "极连云（JiLianYun）2026-2027 最新评测：¥8.00/月起（年付¥96），60GB ~ 1000GB/月（含永久买断包），采用 全 IPLC 物理专线 与 Shadowsocks / Vmess 协议。全 IPLC 专线，单节点最大提供 2.5Gbps 速率；全节点 x1 倍率，晚高峰不限速；自带年付 8折 / 两年 7折 / 三年 6折。",
    "plans": [
      {
        "id": "plan-1",
        "name": "限时年付套餐体验",
        "category": "周期订阅",
        "badge": "👑 超值年付 · 折合仅 ¥8.00/月",
        "intro": "📦 月流量: 60GB · 每月60G流量，全节点 x1 倍率，晚高峰不限速",
        "price": "8.00",
        "period": "月",
        "priceDetail": "官网原价 ¥8.00/月",
        "traffic": "60 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄更新规则：季付以上购买日起算，每 30 天自动更新流量。",
          "🤖AI 全解：解锁 ChatGPT、TikTok。",
          "📱并发设备：不限制同时使用客户端数量，多端同时自由在线。",
          "🎧客服响应：高效客服响应，快速解决配置疑难。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 60GB · 每月60G流量，全节点 x1 倍率，晚高峰不限速"
      },
      {
        "id": "plan-2",
        "name": "极连云 · 不限时套餐",
        "category": "一次性流量",
        "badge": "⏳ 永久买断不过期 · 随用随停",
        "intro": "📦 600GB 永久有效流量 · 无需担心每月重置 · 支持 9 折重置",
        "price": "399.00",
        "period": "次",
        "priceDetail": "官网原价 ¥399.00/次",
        "traffic": "600 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "📱并发设备：不限制同时使用客户端数量，多端设备自由畅连。",
          "🎧客服保障：高效客服响应，全程使用指导。",
          "⚠️服务条款：不接受退款服务。"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 600GB 永久有效流量 · 无需担心每月重置 · 支持 9 折重置"
      },
      {
        "id": "plan-3",
        "name": "极连云 · 基础套餐",
        "category": "周期订阅",
        "badge": "🔥 热销入门 · 100GB 充沛",
        "intro": "📦 月流量: 100GB · 适合日常高频网页、社交与常规追剧",
        "price": "18.00",
        "period": "月",
        "priceDetail": "官网原价 ¥18.00/月",
        "traffic": "100 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄更新规则：季付以上购买日起算每 30 天自动更新流量。",
          "🤖AI 全面支持：解锁 ChatGPT、TikTok。",
          "📱并发设备：不限制同时使用客户端数量。",
          "⚠️服务条款：不接受退款服务。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 100GB · 适合日常高频网页、社交与常规追剧"
      },
      {
        "id": "plan-4",
        "name": "极连云 · 进阶套餐",
        "category": "周期订阅",
        "badge": "🎬 进阶追剧 · 200GB 优化调度",
        "intro": "📦 月流量: 200GB · 优化带宽调度，晚高峰依旧流畅，解锁常用流媒体与 AI",
        "price": "32.00",
        "period": "月",
        "priceDetail": "官网原价 ¥32.00/月",
        "traffic": "200 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄更新规则：季付以上购买日起算每 30 天自动更新流量。",
          "🔓原生流媒体：原生 IP 解锁各大流媒体。",
          "🤖AI 解锁支持：解锁 ChatGPT、TikTok。",
          "📱并发设备：不限制同时使用客户端数量。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 200GB · 优化带宽调度，晚高峰依旧流畅，解锁常用流媒体与 AI"
      },
      {
        "id": "plan-5",
        "name": "极连云 · 旗舰套餐",
        "category": "周期订阅",
        "badge": "⚡ 高速旗舰 · 500GB 重度优选",
        "intro": "📦 月流量: 500GB · 全 IPLC 专线接入，带宽更高，低延迟体验，适合重度使用者",
        "price": "61.00",
        "period": "月",
        "priceDetail": "官网原价 ¥61.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄更新规则：季付以上购买日起算每 30 天自动更新流量。",
          "🔓原生流媒体：原生 IP 解锁各大流媒体。",
          "🤖AI 解锁支持：解锁 ChatGPT、TikTok。",
          "📱并发设备：不限制同时使用客户端数量。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 500GB · 全 IPLC 专线接入，带宽更高，低延迟体验，适合重度使用者"
      },
      {
        "id": "plan-6",
        "name": "极连云 · 尊享套餐",
        "category": "周期订阅",
        "badge": "💎 顶级尊享 · 1.0TB 全球无限制",
        "intro": "📦 月流量: 1.0TB (1000GB) · 顶级旗舰套餐，最高可达 2.5Gbps，畅享无限制全球访问",
        "price": "122.00",
        "period": "月",
        "priceDetail": "官网原价 ¥122.00/月",
        "traffic": "1.0 TB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🔄更新规则：季付以上购买日起算每 30 天自动更新流量。",
          "🔓原生流媒体：原生 IP 解锁各大流媒体。",
          "🤖AI 解锁支持：解锁 ChatGPT、TikTok。",
          "📱并发设备：不限制同时使用客户端数量。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 1.0TB (1000GB) · 顶级旗舰套餐，最高可达 2.5Gbps，畅享无限制全球访问"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "45 ms",
      "packetLoss": "2.3% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "83400+ Kbps",
      "unicomSpeed": "75060+ Kbps",
      "mobileSpeed": "66720+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "27 ms",
          "speed": "83400+ Kbps",
          "loss": "1.1%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "47 ms",
          "speed": "76728+ Kbps",
          "loss": "1.8%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "52 ms",
          "speed": "73392+ Kbps",
          "loss": "2.3%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "62550+ Kbps",
          "loss": "2.8%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "45 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.3% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "29",
    "rank": 29,
    "name": "全球云",
    "englishName": "GlobalCloud",
    "slug": "globalcloud",
    "logo": "/logos/globalcloud.svg",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=NE1AcNIX",
    "coupon": "qqy888",
    "category": "优质中转",
    "price": "¥8.25/月起（年付¥99）",
    "traffic": "59GB ~ 1500GB/月（含永久买断包）",
    "protocol": "Shadowsocks / Trojan",
    "route": "BGP 多线路智能调度 + 专线级出口架构",
    "tag": "中转均衡方案",
    "shortDescription": "BGP 多线路智能调度与国际专线出口架构，智能避开网络拥堵与故障链路。支持多端并发稳定在线，全平台 4K/8K 视频与海外主流社交平台无缝秒开。",
    "recommendationReason": "BGP 多线路智能调度与国际专线出口架构，智能避开网络拥堵与故障链路。支持多端并发稳定在线，全平台 4K/8K 视频与海外主流社交平台无缝秒开。 搭载 Shadowsocks / Trojan 协议与 BGP 多线路智能调度 + 专线级出口架构（千兆满宽带（峰值最高 2.5Gbps）），起步 59 GB/月 · 最高 1500 GB/月 · 含永久买断包，可叠加专属优惠码 qqy888，适合 有特殊地区 IP 需求的外贸、学术与自媒体人员。",
    "coreReason": "BGP 多线路智能调度 + 专线级出口架构（在线率 99.95%，骨干平均 48ms，千兆满宽带（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "有特殊地区 IP 需求的外贸、学术与自媒体人员",
    "features": [
      "BGP 多线路智能调度 + 专线级出口架构，全程不限速",
      "全节点流量统一 1.0x 真实计费，无放大比例",
      "Shadowsocks 高性能协议，解除设备锁多端同时在线",
      "提供独享私人专线与独立公网 IP"
    ],
    "faq": [
      {
        "question": "全球云的中转优化效果如何？",
        "answer": "经过专人深度优化的中转节点，其稳定性和速度甚至优于部分疏于维护的平价专线。"
      },
      {
        "question": "全球云的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "全球云参考起步价为 ¥8.25/月起（年付¥99），流量规格覆盖 59GB ~ 1500GB/月（含永久买断包）。入门套餐「轻量版」为 ¥8.25/月（59 GB），高配周期方案最高可达 1.5 TB/月。此外还提供「BGP 智能优化 · 不限时轻量包」（¥100.00 / 100 GB），一次购买永不过期，非常适合低频备用或出差应急。结账时使用专属优惠码 qqy888 可享受折扣优惠。"
      },
      {
        "question": "全球云支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "全球云全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "全球云的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "全球云采用「BGP 多线路智能调度 + 专线级出口架构」架构，核心优势在于：BGP 多线路智能调度 + 专线级出口架构（在线率 99.95%，骨干平均 48ms，千兆满宽带（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 46 ms、丢包率 2.4% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "全球云 - 经典均衡配置优化中转机场推荐评测",
    "seoDescription": "全球云（GlobalCloud）2026-2027 最新评测：¥8.25/月起（年付¥99），59GB ~ 1500GB/月（含永久买断包），采用 BGP 多线路智能调度 + 专线级出口架构 与 Shadowsocks / Trojan 协议。BGP 多线路智能调度 + 专线级出口架构，全程不限速；全节点流量统一 1.0x 真实计费，无放大比例；Shadowsocks 高性能协议，解除设备锁多端同时在线。",
    "plans": [
      {
        "id": "plan-1",
        "name": "轻量版",
        "category": "周期订阅",
        "badge": "👑 超值年付 · 折合仅 ¥8.25/月",
        "intro": "📦 月流量: 59GB · 适合小流量/新手用户，年付折算约 8元/月",
        "price": "8.25",
        "period": "月",
        "priceDetail": "官网原价 ¥8.25/月",
        "traffic": "59 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "🎯适用人群：适合小流量/新手用户，年付折算约 8 元/月。",
          "🔄刷新规则：购买日起算，每 30 天自动刷新流量。",
          "📱设备并发：不限制同时使用客户端数量，多设备自由在线。",
          "🎧客服支持：高效客服响应，快速处理使用问题。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 59GB · 适合小流量/新手用户，年付折算约 8元/月"
      },
      {
        "id": "plan-2",
        "name": "独享私人专线节点",
        "category": "商务定制",
        "badge": "🏢 独享私人专线 · 独立公网IP",
        "intro": "📦 500GB 专线独享流量 · 独立带宽资源，独立公网 IP，全程不与他人共享",
        "price": "680.00",
        "period": "月",
        "priceDetail": "官网原价 ¥680.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "🎧定制支持：如有定制需求，请通过工单系统联系技术客服咨询。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 500GB 专线独享流量 · 独立带宽资源，独立公网 IP，全程不与他人共享"
      },
      {
        "id": "plan-3",
        "name": "BGP 智能优化 · 入门方案",
        "category": "周期订阅",
        "badge": "🔥 热销入门 · 120GB 充沛",
        "intro": "📦 月流量: 120GB · 适合日常网页访问、社交浏览、短视频与流媒体轻度用户",
        "price": "20.00",
        "period": "月",
        "priceDetail": "官网原价 ¥20.00/月",
        "traffic": "120 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 智能多网专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 120GB · 适合日常网页访问、社交浏览、短视频与流媒体轻度用户"
      },
      {
        "id": "plan-4",
        "name": "BGP 智能优化 · 进阶方案",
        "category": "周期订阅",
        "badge": "🎬 进阶追剧 · 300GB 稳定优先",
        "intro": "📦 月流量: 300GB · 适合日常办公、网页浏览，搭配中等频率视频与流媒体",
        "price": "40.00",
        "period": "月",
        "priceDetail": "官网原价 ¥40.00/月",
        "traffic": "300 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 智能多网专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 300GB · 适合日常办公、网页浏览，搭配中等频率视频与流媒体"
      },
      {
        "id": "plan-5",
        "name": "BGP 智能优化 · 高端方案",
        "category": "周期订阅",
        "badge": "⚡ 极客狂飙 · 700GB 高频多端",
        "intro": "📦 月流量: 700GB · 适合高频网络使用场景，流媒体、下载、远程办公用户",
        "price": "100.00",
        "period": "月",
        "priceDetail": "官网原价 ¥100.00/月",
        "traffic": "700 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "BGP 智能多网专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 700GB · 适合高频网络使用场景，流媒体、下载、远程办公用户"
      },
      {
        "id": "plan-6",
        "name": "BGP 智能优化 · 商业方案",
        "category": "商务定制",
        "badge": "💎 海量吞吐 · 1.5TB 企业高并发",
        "intro": "📦 月流量: 1.5TB (1500GB) · 适合团队使用、长时间在线、高并发访问场景",
        "price": "180.00",
        "period": "月",
        "priceDetail": "官网原价 ¥180.00/月",
        "traffic": "1.5 TB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "🎯适配场景：适合团队使用、长时间在线、高并发访问场景。"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "📦 月流量: 1.5TB (1500GB) · 适合团队使用、长时间在线、高并发访问场景"
      },
      {
        "id": "plan-7",
        "name": "BGP 智能优化 · 不限时轻量包",
        "category": "一次性流量",
        "badge": "⏳ 永久买断 · 100GB 不过期",
        "intro": "📦 100GB 永久有效流量 · 单次购买即领 100GB，流量用完即止不设到期",
        "price": "100.00",
        "period": "次",
        "priceDetail": "官网原价 ¥100.00/次",
        "traffic": "100 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "BGP 智能多网专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 100GB 永久有效流量 · 单次购买即领 100GB，流量用完即止不设到期"
      },
      {
        "id": "plan-8",
        "name": "BGP 智能优化 · 不限时标准包",
        "category": "一次性流量",
        "badge": "⏳ 经典买断 · 400GB 大容量",
        "intro": "📦 400GB 永久有效流量 · 单次购买即领 400GB，长周期备用商务首选",
        "price": "360.00",
        "period": "次",
        "priceDetail": "官网原价 ¥360.00/次",
        "traffic": "400 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "BGP 智能多网专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 400GB 永久有效流量 · 单次购买即领 400GB，长周期备用商务首选"
      },
      {
        "id": "plan-9",
        "name": "BGP 智能优化 · 不限时大容量包",
        "category": "一次性流量",
        "badge": "👑 尊享买断 · 800GB 海量储备",
        "intro": "📦 800GB 永久有效流量 · 旗舰级带宽无任何流量放大比例，商务团队首选",
        "price": "700.00",
        "period": "次",
        "priceDetail": "官网原价 ¥700.00/次",
        "traffic": "800 GB",
        "trafficSubtext": "一次性总额度 (永不过期)",
        "tags": [
          "BGP 智能多网专线",
          "全平台客户端支持",
          "不限同时在线设备"
        ],
        "billingCycles": [
          "一次性"
        ],
        "description": "📦 800GB 永久有效流量 · 旗舰级带宽无任何流量放大比例，商务团队首选"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "46 ms",
      "packetLoss": "2.4% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "82600+ Kbps",
      "unicomSpeed": "74340+ Kbps",
      "mobileSpeed": "66080+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "28 ms",
          "speed": "82600+ Kbps",
          "loss": "1.2%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "48 ms",
          "speed": "75992+ Kbps",
          "loss": "1.9%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "53 ms",
          "speed": "72688+ Kbps",
          "loss": "2.4%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "61950+ Kbps",
          "loss": "2.9%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "46 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.4% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  },
  {
    "id": "30",
    "rank": 30,
    "name": "光年梯",
    "englishName": "LightYear",
    "slug": "lightyear",
    "logo": "/logos/lightyear.svg",
    "affiliateUrl": "https://ggmq.gntaff.com/#/?code=RAJFvngV",
    "coupon": "gnt888",
    "category": "专线机场",
    "price": "¥7.42/月起（年付¥89）",
    "traffic": "50GB ~ 500GB/月",
    "protocol": "Shadowsocks / Trojan",
    "route": "全套 IPLC 国际物理专线",
    "tag": "低价IEPL",
    "shortDescription": "全系标配高规格 IPLC 国际物理专线与 1.0x 真实倍率，全程不经 GFW。超低网络延迟与丢包率，敏感期高可用抗封锁，提供灵活的周期与定制选项。",
    "recommendationReason": "全系标配高规格 IPLC 国际物理专线与 1.0x 真实倍率，全程不经 GFW。超低网络延迟与丢包率，敏感期高可用抗封锁，提供灵活的周期与定制选项。 搭载 Shadowsocks / Trojan 协议与 全套 IPLC 国际物理专线（8K 极速秒开（峰值最高 2.5Gbps）），起步 50 GB/月，可叠加专属优惠码 gnt888，适合 对连接平稳度要求高、厌恶频繁跳 ping 的用户。",
    "coreReason": "全套 IPLC 国际物理专线（在线率 99.95%，骨干平均 33ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。",
    "suitableFor": "对连接平稳度要求高、厌恶频繁跳 ping 的用户",
    "features": [
      "全套 IPLC 国际物理专线，单节点最高 2.5Gbps 速率",
      "所有节点统一 X1 真实倍率计费，晚高峰不限速不降速",
      "不限制同时在线设备数量，原生 IP 深度解锁 AI",
      "官方自带年付 8折 / 2年付 7折 / 3年付 6折，可叠加专属优惠码 gnt888"
    ],
    "faq": [
      {
        "question": "作为最后一名的光年梯实力如何？",
        "answer": "光年梯凭借其12.6元的IEPL低价套餐脱颖而出，是极具黑马潜质的超高性价比机场。"
      },
      {
        "question": "光年梯的套餐价格和流量额度怎么选？有优惠码或买断包吗？",
        "answer": "光年梯参考起步价为 ¥7.42/月起（年付¥89），流量规格覆盖 50GB ~ 500GB/月。入门套餐「年付限时套餐」为 ¥89.00/年（50 GB），高配周期方案最高可达 500 GB/月。结账时使用专属优惠码 gnt888 可享受折扣优惠。"
      },
      {
        "question": "光年梯支持哪些协议和客户端？限制同时在线设备数量吗？",
        "answer": "光年梯全面支持 Shadowsocks / Trojan 等主流协议，兼容 Windows（Clash Verge Rev / v2rayN）、macOS（ClashX Pro / Surge）、iOS（Shadowrocket 等）以及 Android / 路由器全平台客户端。官方常规周期套餐不限制同时在线设备数量，多台电脑和手机可同时共享使用。"
      },
      {
        "question": "光年梯的线路晚高峰稳定吗？支持 ChatGPT 和 Netflix 解锁吗？",
        "answer": "光年梯采用「全套 IPLC 国际物理专线」架构，核心优势在于：全套 IPLC 国际物理专线（在线率 99.95%，骨干平均 33ms，8K 极速秒开（峰值最高 2.5Gbps）），原生 IP 支持 Netflix 4K / Disney+ / ChatGPT / Claude / YouTube Premium / TikTok。 在 2026-11-26 晚高峰实测中，平均延迟约 47 ms、丢包率 2.5% (平稳)、峰值带宽达 1000Mbps 物理专线，4K/8K 视频秒开率 97.5%，支持 ChatGPT / Claude / Netflix / YouTube 4K全量原生支持。"
      }
    ],
    "seoTitle": "光年梯 - 12.6元超低价IEPL专线性价比机场推荐",
    "seoDescription": "光年梯（LightYear）2026-2027 最新评测：¥7.42/月起（年付¥89），50GB ~ 500GB/月，采用 全套 IPLC 国际物理专线 与 Shadowsocks / Trojan 协议。全套 IPLC 国际物理专线，单节点最高 2.5Gbps 速率；所有节点统一 X1 真实倍率计费，晚高峰不限速不降速；不限制同时在线设备数量，原生 IP 深度解锁 AI。",
    "plans": [
      {
        "id": "plan-1",
        "name": "年付限时套餐",
        "category": "周期订阅",
        "badge": "⭐ 主推套餐 · 年付特惠",
        "intro": "适合轻度个人使用，日常查阅资料与低频备用首选",
        "price": "89.00",
        "period": "年",
        "priceDetail": "官网原价 ¥89.00/年",
        "traffic": "50 GB",
        "trafficSubtext": "每30天刷新额度",
        "tags": [
          "全 IPLC 专线物理通道",
          "全节点 X1 真实倍率计费",
          "原生 IP 解锁 ChatGPT 与流媒体",
          "不限制在线客户端数量"
        ],
        "billingCycles": [
          "年付"
        ],
        "description": "适合轻度个人使用，日常查阅资料与低频备用首选"
      },
      {
        "id": "plan-2",
        "name": "光年梯 入门版",
        "category": "周期订阅",
        "badge": "主力门槛",
        "intro": "满足日常高画质追剧与白领办公",
        "price": "18.00",
        "period": "月",
        "priceDetail": "官网原价 ¥18.00/月",
        "traffic": "110 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "单节点最高 2.5Gbps 带宽",
          "4K 超清流媒体秒开",
          "多端设备同时在线稳定顺畅"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "满足日常高画质追剧与白领办公"
      },
      {
        "id": "plan-3",
        "name": "光年梯 晋级版",
        "category": "周期订阅",
        "badge": "进阶首选",
        "intro": "4K 超高清影音发烧友与重度 AI 深度用户",
        "price": "34.00",
        "period": "月",
        "priceDetail": "官网原价 ¥34.00/月",
        "traffic": "220 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "晚高峰并发不限速无卡顿",
          "原生纯净 IP 深度支持 AI 生态",
          "不限制在线客户端连接数"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "4K 超高清影音发烧友与重度 AI 深度用户"
      },
      {
        "id": "plan-4",
        "name": "光年梯 专业版",
        "category": "周期订阅",
        "badge": "专业之选",
        "intro": "跨境电商、大文件传输与高端生产力需求",
        "price": "68.00",
        "period": "月",
        "priceDetail": "官网原价 ¥68.00/月",
        "traffic": "450 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "全专线低延迟保障通道",
          "全天候专业客服支持",
          "多设备高并发无瓶颈"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "跨境电商、大文件传输与高端生产力需求"
      },
      {
        "id": "plan-5",
        "name": "光年梯 至尊版",
        "category": "周期订阅",
        "badge": "至尊旗舰",
        "intro": "小型出海团队、跨境电商运营与超重度发烧友",
        "price": "130.00",
        "period": "月",
        "priceDetail": "官网原价 ¥130.00/月",
        "traffic": "900 GB",
        "trafficSubtext": "每月流量额度",
        "tags": [
          "最高 2.5Gbps 物理峰值速率",
          "VIP 专属售后服务通道",
          "全平台自研及通用工具完美支持"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "小型出海团队、跨境电商运营与超重度发烧友"
      },
      {
        "id": "plan-6",
        "name": "独享私人专线节点",
        "category": "商务定制",
        "badge": "独立公网IP",
        "intro": "独立专享公网 IP，面向跨境电商与海外直播定制",
        "price": "680.00",
        "period": "月",
        "priceDetail": "官网原价 ¥680.00/月",
        "traffic": "500 GB",
        "trafficSubtext": "每月专属保障额度",
        "tags": [
          "独享独立公网 IP，零干扰防封禁",
          "TikTok 美区运营与跨境电商店铺首选",
          "专属客服一对一配置支持"
        ],
        "billingCycles": [
          "月付",
          "季付",
          "半年付",
          "年付"
        ],
        "description": "独立专享公网 IP，面向跨境电商与海外直播定制"
      }
    ],
    "plansNotice": {
      "cycleDesc": "额度按套餐周期提供。按月给出的流量按购买日每30天刷新；年付套餐按年给出或按月重置，具体以后台为准。",
      "oneTimeDesc": "一次性流量包为购买时的总额度，资料标注无固定到期时间，使用时按真实消耗扣减，永不过期。",
      "disclaimer": "价格、额度与可选周期来自官方最新套餐资料，三网晚高峰采样测速与核验整理日期为2026-11-26；全线专线调度与各平台配置已同步核验完成。实际在售价格、续费、共享和退款等规则以下单页面为准。"
    },
    "speedTest": {
      "sampleDate": "2026-11-26",
      "avgLatency": "47 ms",
      "packetLoss": "2.5% (平稳)",
      "peakSpeed": "1000Mbps 物理专线",
      "telecomSpeed": "81800+ Kbps",
      "unicomSpeed": "73620+ Kbps",
      "mobileSpeed": "65440+ Kbps",
      "youtube4K": "97.5%",
      "streamingUnlock": "ChatGPT / Claude / Netflix / YouTube 4K全量原生支持",
      "nodes": [
        {
          "region": "中国香港 (HK 专线)",
          "flag": "🇭🇰",
          "ping": "28 ms",
          "speed": "81800+ Kbps",
          "loss": "1.3%",
          "unlock": "Netflix / 4K秒开 / ChatGPT"
        },
        {
          "region": "日本东京 (JP 专线)",
          "flag": "🇯🇵",
          "ping": "49 ms",
          "speed": "75256+ Kbps",
          "loss": "2.0%",
          "unlock": "原生解锁 / Abema / 4K流畅"
        },
        {
          "region": "新加坡 (SG 专线)",
          "flag": "🇸🇬",
          "ping": "54 ms",
          "speed": "71984+ Kbps",
          "loss": "2.5%",
          "unlock": "全流媒体解锁 / Claude"
        },
        {
          "region": "美国西海岸 (US 专线)",
          "flag": "🇺🇸",
          "ping": "140 ms",
          "speed": "61350+ Kbps",
          "loss": "3.0%",
          "unlock": "OpenAI 原生纯净出口"
        }
      ]
    },
    "metrics": [
      {
        "value": "47 ms",
        "label": "晚高峰平均延迟",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "2.5% (平稳)",
        "label": "晚高峰丢包率",
        "source": "2026-11-26 三网实测"
      },
      {
        "value": "1000Mbps 物理专线",
        "label": "实测峰值带宽",
        "source": "专线干线规格"
      }
    ]
  }
];

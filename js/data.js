/**
 * 博雅包装官网集中数据模块
 * 统一管理：八大产品基础信息、智能选型规则、真实工厂图集
 */
window.BOYA_DATA = (function () {
  "use strict";

  var PRODUCTS = [
    {
      key: "opp",
      name: "OPP 透明自粘袋",
      shortName: "OPP 自粘袋",
      category: "garment",
      categoryLabel: "服装内包装",
      url: "products/opp-self-adhesive-bag.html",
      image: "assets/real/r_opp.jpg",
      material: "高透 BOPP / OPP",
      specSummary: "高透防尘、自带不干胶封口、可选透气孔",
      moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
      keywords: "opp 自粘袋 透明袋 服装内包装 t恤 衬衫 针织衫 平口袋 透气孔",
    },
    {
      key: "zipper",
      name: "PE 拉链袋 / 骨条袋",
      shortName: "PE 拉链袋",
      category: "garment",
      categoryLabel: "服装内包装",
      url: "products/pe-zipper-bag.html",
      image: "assets/real/r_zipper.jpg",
      material: "全新料 LDPE / 磨砂 CPE",
      specSummary: "柔软耐拉、滑块拉链反复开合、适合羽绒服与品牌服饰",
      moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
      keywords: "pe 拉链袋 骨条袋 磨砂袋 服装拉链袋 羽绒服包装袋 卫衣 毛衣 品牌定制",
    },
    {
      key: "garment",
      name: "防尘挂衣袋",
      shortName: "防尘挂衣袋",
      category: "garment",
      categoryLabel: "服装内包装",
      url: "products/garment-dust-bag.html",
      image: "assets/real/r_garment.jpg",
      material: "PEVA / 透明 PE",
      specSummary: "顶部衣架挂口、立式防尘防潮、适配大衣西装羽绒服",
      moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
      keywords: "防尘挂衣袋 西装袋 大衣防尘套 羽绒服防尘袋 挂装 服装厂 干洗店",
    },
    {
      key: "fourfinger",
      name: "四指冲孔手提袋",
      shortName: "四指冲孔手提袋",
      category: "tote",
      categoryLabel: "门店手提袋",
      url: "products/tote-bag.html",
      image: "assets/real/r_fourfinger.jpg",
      material: "全新料 PE / 高压低密料",
      specSummary: "承重稳固、手感顺滑、支持 8 色凹版品牌 LOGO 印刷",
      moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
      keywords: "手提袋 四指袋 冲孔手提袋 服装门店 品牌袋 购物袋 礼袋 印logo",
    },
    {
      key: "courier",
      name: "破坏性防水快递袋",
      shortName: "防水快递袋",
      category: "courier",
      categoryLabel: "电商快递袋",
      url: "products/courier-bag.html",
      image: "assets/p_courier.jpg",
      material: "共挤防撕 PE 膜",
      specSummary: "防水防潮、破坏性封口防拆、适合服装电商及仓储发货",
      moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
      keywords: "快递袋 防水快递袋 破坏性封口 电商发货 物流袋 服装快递袋 直播发货",
    },
    {
      key: "vacuum",
      name: "商用光面真空袋",
      shortName: "商用真空袋",
      category: "vacuum",
      categoryLabel: "食品真空袋",
      url: "products/vacuum-bag.html",
      image: "assets/p_vacuum.jpg",
      material: "PA / PE 尼龙共挤膜",
      specSummary: "耐 -35℃ 至 100℃、密封抽气阻隔强，仅限商用室式真空机",
      moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
      keywords: "真空袋 光面真空袋 商用真空袋 坚果 干货 冷冻 抽真空 尼龙袋",
    },
    {
      key: "ziplock",
      name: "PE 自封密封袋",
      shortName: "PE 自封袋",
      category: "garment",
      categoryLabel: "服装内包装",
      url: "products/pe-ziplock-bag.html",
      image: "assets/real/r_ziplock.jpg",
      material: "高透全新料 LDPE",
      specSummary: "按压凹凸骨条密封、防潮防尘、适合小件服饰配件与收纳",
      moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
      keywords: "自封袋 密封袋 凹凸扣 骨袋 配件袋 内衣 袜子 辅料 防潮收纳",
    },
    {
      key: "vest",
      name: "背心马夹袋",
      shortName: "背心马夹袋",
      category: "tote",
      categoryLabel: "门店手提袋",
      url: "products/vest-bag.html",
      image: "assets/real/r_vest.jpg",
      material: "高拉力 HDPE / LDPE",
      specSummary: "韧性强不易拉断、尺寸与厚度可按需定制、支持单双面印刷",
      moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
      keywords: "背心袋 马夹袋 商超袋 外卖打包袋 购物袋 零售袋 便利店",
    },
  ];

  var PRODUCT_MAP = {};
  for (var i = 0; i < PRODUCTS.length; i++) {
    PRODUCT_MAP[PRODUCTS[i].key] = PRODUCTS[i];
  }

  // 智能选型助手：10 类常见包装物品与动态需求推荐规则
  var SELECTOR_ITEMS = [
    {
      id: "tshirt",
      label: "T恤 / 衬衫 / 轻薄上衣",
      needs: [
        {
          id: "clear_cost",
          label: "高透平铺展示、性价比高（电商/批发常用）",
          productKey: "opp",
          size: "24×35 cm 或 26×38 cm（含封口约 4 cm）",
          material: "高透 OPP，双面 5–7 丝，建议加圆孔透气孔",
          moq: "常规现货 48 小时发货；印 LOGO 定制 5,000 个起",
          reason: "OPP 材质透明度高、挺括不皱，平铺叠放展示效果清晰，单价经济，适合服装工厂批量出货与电商内包装。",
        },
        {
          id: "brand_reusable",
          label: "磨砂质感、可反复开合（品牌服饰升级）",
          productKey: "zipper",
          size: "25×35 cm 或 28×38 cm",
          material: "磨砂 PE / CPE，双面 14–16 丝，配白色滑块拉链与透气孔",
          moq: "常规现货 48 小时发货；定制尺寸印刷 5,000 个起",
          reason: "磨砂拉链袋手感细腻、耐揉折不易破口，顾客试穿后仍可反复封口收纳，显著提升开箱品牌感。",
        },
      ],
    },
    {
      id: "sweater",
      label: "毛衣 / 针织衫 / 卫衣",
      needs: [
        {
          id: "zipper_brand",
          label: "柔软耐磨、可反复开合（推荐首选）",
          productKey: "zipper",
          size: "30×40 cm（常规款）或 32×42 cm（加厚或宽松款）",
          quoteSize: "30×40 cm 或 32×42 cm",
          material: "透明或磨砂 PE 拉链袋，双面 14–18 丝，带透气孔",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "针织衫与卫衣体积偏厚，PE 拉链袋柔软抗拉、不脆裂，搭配透气孔方便排气叠放装箱。常规折叠选 30×40 cm；衣物加厚、宽松或折叠后偏大时选大一号 32×42 cm，留出装袋与封口余量。",
          sizeNote: "常规折叠选 30×40 cm；加厚、宽松或折叠后偏大的款式选大一号 32×42 cm。",
          guideLabel: "毛衣 / 针织衫 / 卫衣（可反复开合）",
        },
        {
          id: "opp_bulk",
          label: "工厂大批量平铺防尘出货",
          productKey: "opp",
          size: "30×42 cm 或 32×45 cm",
          material: "加厚 OPP 自粘袋，双面 6–8 丝",
          moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
          reason: "大批量出货控制单件成本时，可选用加厚款 OPP 自粘袋，清晰透视颜色尺码便于仓管分拣。",
        },
      ],
    },
    {
      id: "downjacket",
      label: "羽绒服 / 厚外套 / 棉服",
      needs: [
        {
          id: "zipper_thick",
          label: "折叠收纳、加厚耐拉防爆边（主流方案）",
          productKey: "zipper",
          size: "35×45 cm 或 40×50 cm",
          material: "加厚磨砂/透明 PE 拉链袋，双面 16–20 丝，必加透气孔",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "羽绒服蓬松回弹力大，16–20 丝加厚 PE 袋配合排气孔可快速压缩空气且封边牢固不易崩裂。",
        },
        {
          id: "hang_dust",
          label: "门店/展厅挂装防尘展示",
          productKey: "garment",
          size: "60×90 cm 或 60×100 cm",
          material: "透明 PE / 半透 PEVA 防尘挂衣袋",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "立体悬挂不压羽绒蓬松度，顶部预留标准衣架孔，适合实体门店陈列与高客单价发货。",
        },
      ],
    },
    {
      id: "coat",
      label: "大衣 / 西装 / 礼服（挂装）",
      needs: [
        {
          id: "long_hang",
          label: "中长款挂装防尘、避免折痕",
          productKey: "garment",
          size: "60×100 cm（短外套/西装）或 60×120 cm（长款大衣）",
          material: "高透 PE 或磨砂 PEVA 防尘套，支持顶部加斜肩与印标",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "呢大衣与西装对版型要求高，挂衣防尘套能有效隔绝灰尘与水汽，避免折叠起皱。",
        },
        {
          id: "large_zipper",
          label: "电商折叠邮寄保护内袋",
          productKey: "zipper",
          size: "40×50 cm 或 45×55 cm",
          material: "加厚磨砂 PE 拉链袋，双面 18–20 丝",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "电商发大衣若需对折装箱，大号加厚磨砂拉链袋可提供更稳妥的防潮与质感体验。",
        },
      ],
    },
    {
      id: "pants",
      label: "裤装 / 牛仔裤 / 半身裙",
      needs: [
        {
          id: "pants_opp",
          label: "清晰展示版型洗水色、平价出货",
          productKey: "opp",
          size: "26×38 cm 或 28×40 cm",
          material: "加厚高透 OPP 自粘袋，双面 6–8 丝",
          moq: "常规现货 48 小时发货；印刷定制 5,000 个起",
          reason: "牛仔裤较重且有金属拉链/纽扣，建议适当加厚至 6–8 丝，防止装袋刮破。",
        },
        {
          id: "pants_zipper",
          label: "防刮耐拉、品牌内包装",
          productKey: "zipper",
          size: "28×38 cm 或 30×40 cm",
          material: "全新料 PE 拉链袋，双面 14–16 丝",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "PE 材质柔韧性好，不易被裤子五金扣划破，可印制品牌洗护提示与尺码区。",
        },
      ],
    },
    {
      id: "kids",
      label: "童装 / 内衣 / 袜子及配饰",
      needs: [
        {
          id: "kids_ziplock",
          label: "小件防潮密封、方便分类分装",
          productKey: "ziplock",
          size: "14×20 cm、18×25 cm 或 20×28 cm",
          material: "高透全新料 PE 自封密封袋，双面 10–14 丝",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "凹凸骨条按压密封紧密、操作快捷，适合内衣、袜子、发饰及服装辅料分装防潮。",
        },
        {
          id: "kids_zipper",
          label: "套装童装品牌展示（可反复开合）",
          productKey: "zipper",
          size: "22×30 cm 或 25×35 cm",
          material: "磨砂 PE 滑块拉链袋，双面 14 丝",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "手感柔顺无锐利边角，套装童装收纳更显精致，支持印制环保提醒与品牌 LOGO。",
        },
      ],
    },
    {
      id: "retail_tote",
      label: "门店购物手提袋 / 品牌伴手礼",
      needs: [
        {
          id: "fourfinger_brand",
          label: "品牌形象好、挺括手提（服装门店首选）",
          productKey: "fourfinger",
          size: "30×40 cm（单件上衣）或 35×45 cm（外套/多件装）",
          material: "全新料 PE 四指冲孔手提袋，双面 12–16 丝，支持 8 色凹版印刷",
          moq: "常规现货 48 小时发货；定制印 LOGO 5,000 个起",
          reason: "四指冲孔提手承重稳固不勒手，大面积正面非常适合展示品牌视觉 LOGO，是连锁服装门店常用袋型。",
        },
        {
          id: "vest_retail",
          label: "大容量高性价比打包",
          productKey: "vest",
          size: "32×52 cm 或 38×60 cm",
          material: "加厚 HDPE/LDPE 背心马夹袋，双面 5–8 丝",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "侧边风琴折底容量更大，适合多件装批发拿货或商超零售场景。",
        },
      ],
    },
    {
      id: "ecommerce_ship",
      label: "电商服装发货外包装",
      needs: [
        {
          id: "courier_waterproof",
          label: "防水防撕、破坏性防拆封口（快递外袋）",
          productKey: "courier",
          size: "28×42 cm（单件）或 38×52 cm（厚外套/多件）",
          material: "黑白/银灰共挤防水 PE 快递膜，双面 12–14 丝",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "强粘性破坏性封口一撕即毁，防雨防污且轻量化省运费，适合服装电商、直播间与仓配中心发货。",
        },
      ],
    },
    {
      id: "food_vacuum",
      label: "干货 / 坚果 / 熟食抽真空包装",
      needs: [
        {
          id: "commercial_vacuum",
          label: "商用室式真空机抽真空、冷藏冷冻/水煮",
          productKey: "vacuum",
          size: "15×25 cm、20×30 cm 或 25×35 cm（按克重选配）",
          material: "PA/PE 尼龙共挤光面真空袋，双面 16–20 丝，耐 -35℃ 至 100℃",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "阻隔性与耐穿刺性好，适合商用室式真空机批量抽气封装。注：光面袋不适用于家用无气嘴外抽式真空机。",
        },
      ],
    },
    {
      id: "supermarket",
      label: "商超生鲜 / 外卖打包",
      needs: [
        {
          id: "vest_heavy",
          label: "承重抗拉、大批量高频使用",
          productKey: "vest",
          size: "26×42 cm（中号）、32×52 cm（大号）或按需定制",
          material: "高拉力 HDPE / LDPE 背心袋，厚度按承重定制",
          moq: "常规现货 48 小时发货；定制印刷 5,000 个起",
          reason: "背心提手承重分散、不易撕裂，可按商超、餐饮外带及门店打包规格批量定制并加印店铺信息。",
        },
      ],
    },
  ];

  var FACTORY_GALLERY = [
    {
      id: "printing",
      tabLabel: "8 色高速凹版印刷车间",
      image: "assets/real/f_workshop.jpg",
      alt: "台州博雅塑料包装有限公司 8 色电脑高速凹版印刷机实景",
      caption: "厂内配备 8 色电脑高速凹版印刷生产线，套色稳定、油墨附着牢固，满足品牌包装袋多色定制需求。",
    },
    {
      id: "material",
      tabLabel: "原料与膜卷仓储区",
      image: "assets/real/f_material.jpg",
      alt: "台州博雅塑料包装有限公司全新料粒子与吹膜卷材仓储实拍",
      caption: "常备常规尺寸膜卷与全新料粒子库存，源头直供，常规现货规格 48 小时内快速出货。",
    },
    {
      id: "exterior",
      tabLabel: "台州博雅工厂实景",
      image: "assets/real/f_exterior.jpg",
      alt: "台州博雅塑料包装有限公司浙江台州椒江厂区外景实拍",
      caption: "实体工厂位于浙江台州椒江区洪家上洋桥路15号，占地 2,000 ㎡，欢迎品牌方与采购商预约实地验厂。",
    },
  ];

  // ===== 统一选型数据：选型指南 guide.html 与各产品页尺寸表均由 SELECTOR_ITEMS 派生 =====
  function findNeed(itemId, needId) {
    for (var a = 0; a < SELECTOR_ITEMS.length; a++) {
      if (SELECTOR_ITEMS[a].id !== itemId) continue;
      for (var b = 0; b < SELECTOR_ITEMS[a].needs.length; b++) {
        if (SELECTOR_ITEMS[a].needs[b].id === needId) {
          return { item: SELECTOR_ITEMS[a], need: SELECTOR_ITEMS[a].needs[b] };
        }
      }
    }
    return null;
  }

  // 选型指南表格行顺序：[物品 id, 需求 id, 可选的行标题]
  var GUIDE_ORDER = [
    ["tshirt", "clear_cost"],
    ["tshirt", "brand_reusable"],
    ["sweater", "opp_bulk"],
    ["sweater", "zipper_brand"],
    ["pants", "pants_opp"],
    ["pants", "pants_zipper"],
    ["kids", "kids_ziplock"],
    ["kids", "kids_zipper"],
    ["downjacket", "zipper_thick"],
    ["downjacket", "hang_dust"],
    ["coat", "long_hang"],
    ["coat", "large_zipper"],
    ["retail_tote", "fourfinger_brand"],
    ["retail_tote", "vest_retail"],
    ["ecommerce_ship", "courier_waterproof"],
    ["food_vacuum", "commercial_vacuum"],
    ["supermarket", "vest_heavy"],
  ];

  var GUIDE_ROWS = [];
  for (var g = 0; g < GUIDE_ORDER.length; g++) {
    var hit = findNeed(GUIDE_ORDER[g][0], GUIDE_ORDER[g][1]);
    if (!hit) continue;
    var prodG = PRODUCT_MAP[hit.need.productKey] || {};
    GUIDE_ROWS.push({
      itemId: hit.item.id,
      needId: hit.need.id,
      label: hit.need.guideLabel || hit.item.label,
      need: hit.need.label,
      productKey: hit.need.productKey,
      productName: prodG.name || "",
      productUrl: prodG.url || "guide.html",
      size: hit.need.size,
      material: hit.need.material,
      note: hit.need.sizeNote || "",
    });
  }

  // 各产品页「参考尺寸」表：同一产品对应的全部选型行
  var PRODUCT_SIZE_ROWS = {};
  for (var r = 0; r < GUIDE_ROWS.length; r++) {
    var row = GUIDE_ROWS[r];
    if (!PRODUCT_SIZE_ROWS[row.productKey]) PRODUCT_SIZE_ROWS[row.productKey] = [];
    PRODUCT_SIZE_ROWS[row.productKey].push(row);
  }

  // 羽绒服折叠发货的统一口径（FAQ 引用）
  var downNeed = findNeed("downjacket", "zipper_thick");
  var DOWN_JACKET_ZIPPER_SIZE = downNeed ? downNeed.need.size : "";

  return {
    PRODUCTS: PRODUCTS,
    PRODUCT_MAP: PRODUCT_MAP,
    SELECTOR_ITEMS: SELECTOR_ITEMS,
    GUIDE_ROWS: GUIDE_ROWS,
    PRODUCT_SIZE_ROWS: PRODUCT_SIZE_ROWS,
    DOWN_JACKET_ZIPPER_SIZE: DOWN_JACKET_ZIPPER_SIZE,
    FACTORY_GALLERY: FACTORY_GALLERY,
  };
})();

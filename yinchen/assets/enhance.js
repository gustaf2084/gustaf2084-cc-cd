/* 茵臣九华黄精 · 交互闭环（官方商城三码弹窗 / 系列与新闻详情 / 加盟手册 / 九华基地小笺 / 页脚锚点平滑跳转） */
(function () {
  const HOTLINE_DISPLAY = "400-7611-888";
  const HOTLINE_TEL = "tel:4007611888";

  const SERIES_DATA = {
    "series.di": {
      eyebrow: "PRODUCT SERIES · 地系列",
      title: "茵臣 · 地系列九华黄精",
      tone: "#b7a37d",
      img: "./assets/series-di-erfDpqU_.webp",
      tags: ["北纬30°道地产区", "日常轻滋补", "古法九蒸九晒"],
      lead: "精选九华山北纬 30° 山地缓坡优质多花黄精，遵循传统蒸晒节律，软糯甘润，适合作为日常餐后与办公轻养滋补。",
      points: [
        "产区定位：安徽池州青阳县海拔 300~1000 米酸性黄壤山地",
        "口感风味：反复蒸晒去麻去涩，入口绵软甘甜、无负担",
        "适合人群：熬夜加班、日常温和食养与初次品鉴九华黄精人士"
      ]
    },
    "series.cang": {
      eyebrow: "PRODUCT SERIES · 藏系列",
      title: "茵臣 · 藏系列典藏黄精",
      tone: "#7b523f",
      img: "./assets/series-cang-BHKv1qu3.webp",
      tags: ["5000亩核心生态基地", "高多糖甄选", "足龄采挖"],
      lead: "源自九华核心产区 5000 亩自建生态基地，严选足龄肥厚根茎与核心品级原料，多糖含量显著高于药典基准。",
      points: [
        "原料溯源：自有生态种植基地直供，育种、种植到加工全链可控",
        "核心品质：九华山“山、水、土、气”孕育，质地油润醇厚",
        "包装规格：典藏黑金礼盒分装，自饮珍藏与高端商务馈赠皆宜"
      ]
    },
    "series.gift": {
      eyebrow: "PRODUCT SERIES · 礼赠专区",
      title: "茵臣 · 礼赠专区",
      tone: "#1f0f06",
      img: "./assets/series-gift-BrcAC9Ui.webp",
      tags: ["东方礼盒美学", "节庆家宴", "企业定制"],
      lead: "将国家地理标志保护产品九华黄精融入东方美学礼盒设计，提供佳节拜访、长辈康养与企业团购定制礼赠方案。",
      points: [
        "礼盒组合：涵盖即食黄精果、黄精茶饮与典藏组合装",
        "适用场景：中秋端午佳节、探望长辈、客户答谢与政企伴手礼",
        "团购服务：支持批量采购与定制咨询，可直拨服务热线对接"
      ]
    }
  };

  const NEWS_DATA = {
    "news.0": {
      eyebrow: "BRAND STORY · 2026.05.07",
      title: "茵臣九华黄精：九蒸九晒，九华山核心产地即食",
      paragraphs: [
        "九华黄精素有“仙人余粮”之誉，生品带微麻，唯有经过严苛的九蒸九晒传统炮制，方能转涩为甘、由燥化润。",
        "茵臣坚持核心产地鲜采直制，结合现代化洁净控温工艺还原古法蒸晒节律，让每一颗即食黄精都保有饱满油润色泽与山野软糯口感，开袋即享东方滋补。"
      ]
    },
    "news.1": {
      eyebrow: "TASTE & WELLNESS · 2026.04.28",
      title: "嚼一口山野软糯，补一味自然元气",
      paragraphs: [
        "相比传统炖煮耗时费力，现代药食同源滋补更看重“随时可享、温和持久”。",
        "茵臣九华黄精入口柔软不粘牙，回甘清雅，无论是清晨配一杯温茶、午后工作间隙小憩，还是差旅随行携带，都能以轻松自然的方式为日常续航。"
      ]
    },
    "news.2": {
      eyebrow: "ECOLOGICAL BASE · 2026.04.16",
      title: "没有基地何谈正宗：5000亩九华黄精生态基地",
      paragraphs: [
        "道地药材的品质根基在产地。安徽茵臣扎根安徽池州青阳县九华山核心生态带，建设 1 号至 6 号共 5000 亩标准化生态种植基地。",
        "产区海拔 300~1000 米，气候湿润、酸性黄壤肥沃，从选种育苗、林下仿野生抚育到采收加工全程建立溯源体系，只为守住纯正九华风味。"
      ]
    },
    "news.3": {
      eyebrow: "OFFLINE STORES · 2026.04.03",
      title: "线下多家实体店，品牌企业更有保障",
      paragraphs: [
        "作为九华黄精产业协会会长单位，安徽茵臣健康产业发展有限公司不仅布局线上官方旗舰渠道，更在全国推进品牌专卖店与九华黄精文化体验馆建设。",
        "看得见的生态基地、摸得着的实体门店与完善的售后体系，让每一次选购与合作都更安心透明。"
      ]
    },
    "news.4": {
      eyebrow: "CRAFTSMANSHIP · 2026.03.21",
      title: "遵循九蒸九晒古法工艺，造就道地好品质",
      paragraphs: [
        "蒸以透芯、晒以凝香。茵臣研发团队在传承古法九蒸九晒精髓的同时，对蒸制火候、水分梯度与多糖留存率进行精细化标准控制。",
        "成品外观黑亮油润、内里绵密香甜，最大程度留存九华黄精天然营养精华。"
      ]
    },
    "news.5": {
      eyebrow: "GEOGRAPHICAL INDICATION · 2026.03.09",
      title: "真正在九华山有产区的才是真九华黄精",
      paragraphs: [
        "“中国黄精看九华，九华黄精选茵臣。”得天独厚的“山、水、土、气”自然禀赋，使九华黄精荣获国家地理标志保护产品认证，多糖含量显著高于药典标准。",
        "认准真实产区基地与品牌官方渠道，才能品尝到名副其实的道地九华黄精。"
      ]
    }
  };

  const EXTRA_MODALS = {
    "join-handbook": {
      eyebrow: "FRANCHISE HANDBOOK · 招商加盟",
      title: "茵臣九华黄精 · 专卖店加盟合作概览",
      lead: "依托九华黄精产业协会会长单位背书与 5000 亩生态基地直供优势，茵臣面向全国招募城市合伙人与品牌专卖店伙伴。",
      points: [
        "全产业链支撑：自有育种、生态基地、现代化生产中心与完整品系供给",
        "门店赋能体系：统一东方品牌视觉设计、开业陈列指导与产品知识培训",
        "合作流程：电话咨询意向 → 产区与文化馆实地考察 → 方案洽谈签约 → 筹建开业扶持"
      ]
    },
    "footer.consult": {
      eyebrow: "CUSTOMER CARE · 客户咨询",
      title: "客户咨询与团购对接",
      lead: "无论您是个人选购品鉴、企业礼赠定制，还是门店合作咨询，均可致电官方服务热线或通过下方官方商城渠道联系我们。",
      points: [
        "官方服务热线：400-7611-888",
        "公司地址：安徽省池州市青阳县经济开发区伯益上东城服务中心A区407室",
        "官方渠道：京东商城、淘宝商城及“茵臣官方”公众号均可直达"
      ]
    },
    "footer.faq": {
      eyebrow: "FAQ · 常见问题",
      title: "九华黄精选购与食用常见问答",
      lead: "为您整理日常食用、保存与选购九华黄精的常见疑问：",
      points: [
        "每日建议用量：即食黄精日常建议每日 1–2 颗，细嚼慢咽或搭配温水/清茶食用",
        "如何辨别道地品质：优质九华黄精经九蒸九晒后表里乌黑油润、质地软糯、味甜不麻口",
        "保存方式：密封置于阴凉干燥处避光保存，开封后建议尽快食用以保最佳风味"
      ]
    },
    "footer.jobs": {
      eyebrow: "CAREERS · 招贤纳士",
      title: "加入安徽茵臣健康产业",
      lead: "我们欢迎热爱大健康与道地药食同源产业的伙伴加入，共同深耕九华黄精品牌与生态事业。",
      points: [
        "常驻办公地点：安徽省池州市青阳县经济开发区伯益上东城服务中心A区407室",
        "开放方向：品牌运营、渠道招商、门店顾问与食品研发生产协作",
        "联系对接：致电 400-7611-888 咨询最新岗位信息"
      ]
    }
  };

  const SPOT_INFO = {
    "1号基地": { tag: "核心生态区 · 低山缓坡", desc: "位于九华山南麓大愿文化园周边生态缓坡，土层深厚湿润，适宜黄精幼苗繁育与林下抚育。" },
    "2号基地": { tag: "林下仿野生 · 酸性黄壤", desc: "背山面阳、植被茂密，依托天然阔叶林遮阴环境，保留野生多花黄精生长节律。" },
    "3号基地": { tag: "中海拔坡地 · 山泉滋养", desc: "毗邻山涧水系，四季云雾缭绕、昼夜温差适中，有利于根茎多糖与有效成分积累。" },
    "4号基地": { tag: "高山生态带 · 核心产区", desc: "地处九华山中高海拔山地带，空气清冽纯净，是茵臣藏系列足龄原料重点产区。" },
    "5号基地": { tag: "月身宝殿东麓 · 标准化基地", desc: "兼具生态保护与标准化管护，串联生产中心实现鲜采快速锁鲜加工。" },
    "6号基地": { tag: "高海拔云雾区 · 珍品抚育", desc: "临近天台峰高海拔云雾带，生长周期更长，根茎肥厚饱满、道地风味浓郁。" },
    "天台峰": { tag: "九华地标 · 高山云海", desc: "九华山标志性高峰，北纬 30° 季风云雾在此汇聚，孕育独特山地小气候。" },
    "月身宝殿": { tag: "九华核心文化地标", desc: "九华山核心人文腹地，周边环绕多处茵臣核心生态种植基地。" },
    "茵臣生产中心": { tag: "现代化洁净加工基地", desc: "集清洗、九蒸九晒古法结合现代控温炮制、检测与包装于一体的全链生产中心。" },
    "茵臣黄精文化馆": { tag: "品牌文化与品鉴体验", desc: "展示九华黄精千年药食文化、生态种植工艺与全系列产品的线下体验空间。" },
    "大愿文化园": { tag: "九华山门户地标", desc: "位于青阳县九华山脚下，邻近 1 号生态种植基地与品牌文旅线路。" },
    "九华镇": { tag: "九华山核心镇区", desc: "串联产区与文旅服务的重要节点。" },
    "九华乡": { tag: "道地药材核心乡镇", desc: "九华黄精传统种植与地理标志核心覆盖区域之一。" }
  };

  const ANCHOR_MAP = {
    "productCenter": "#products",
    "footer.profile": "#profile",
    "footer.di": "#products",
    "footer.cang": "#products",
    "footer.gift": "#products",
    "footer.join": "#join",
    "footer.news": "#about"
  };

  function smoothTo(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    if (window.__ycSmooth && typeof window.__ycSmooth.to === "function") {
      window.__ycSmooth.to(el, 1.4);
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // 构建统一弹窗 DOM
  const modal = document.createElement("div");
  modal.className = "yc-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="yc-modal__panel" data-lenis-prevent>
      <div class="yc-modal__head">
        <div>
          <span class="yc-modal__eyebrow" id="ycModalEyebrow"></span>
          <h3 class="yc-modal__title" id="ycModalTitle"></h3>
        </div>
        <button type="button" class="yc-modal__close" aria-label="关闭弹窗">×</button>
      </div>
      <div class="yc-modal__body" id="ycModalBody"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const eyebrowEl = modal.querySelector("#ycModalEyebrow");
  const titleEl = modal.querySelector("#ycModalTitle");
  const bodyEl = modal.querySelector("#ycModalBody");
  const closeBtn = modal.querySelector(".yc-modal__close");

  function openModal(eyebrow, title, html) {
    eyebrowEl.textContent = eyebrow;
    titleEl.textContent = title;
    bodyEl.innerHTML = html;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    if (window.__ycSmooth && typeof window.__ycSmooth.stop === "function") {
      window.__ycSmooth.stop();
    }
    bindModalButtons();
  }

  function closeModal() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (window.__ycSmooth && typeof window.__ycSmooth.start === "function") {
      window.__ycSmooth.start();
    }
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function bindModalButtons() {
    const copyBtn = bodyEl.querySelector("[data-copy-tel]");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(HOTLINE_DISPLAY);
          copyBtn.textContent = "已复制热线 " + HOTLINE_DISPLAY + " ✓";
        } catch {
          copyBtn.textContent = "热线：" + HOTLINE_DISPLAY;
        }
      });
    }
    const mallBtn = bodyEl.querySelector("[data-open-mall]");
    if (mallBtn) {
      mallBtn.addEventListener("click", () => openMallModal());
    }
  }

  function openMallModal() {
    openModal(
      "OFFICIAL CHANNELS · 官方商城",
      "扫码直达茵臣官方渠道",
      `
        <p>请使用微信、京东或淘宝扫一扫下方官方二维码，选购九华山核心产区直供产品：</p>
        <div class="yc-mall-grid">
          <div class="yc-mall-card">
            <img src="./assets/qr-jd-DlOxsJ_e.svg" alt="京东商城二维码" />
            <div><strong>京东商城</strong><span>官方旗舰渠道</span></div>
          </div>
          <div class="yc-mall-card">
            <img src="./assets/qr-taobao-CTsWrTNJ.webp" alt="淘宝商城二维码" />
            <div><strong>淘宝商城</strong><span>官方直营店铺</span></div>
          </div>
          <div class="yc-mall-card">
            <img src="./assets/qr-official-DsIW4ZQo.svg" alt="茵臣官方二维码" />
            <div><strong>茵臣官方</strong><span>品牌资讯与客服</span></div>
          </div>
        </div>
        <div class="yc-modal__actions">
          <a class="yc-btn yc-btn--primary" href="${HOTLINE_TEL}">致电服务热线 ${HOTLINE_DISPLAY}</a>
          <button type="button" class="yc-btn yc-btn--ghost" data-copy-tel>复制服务热线</button>
        </div>
      `
    );
  }

  function openSeriesModal(key) {
    const item = SERIES_DATA[key];
    if (!item) return;
    openModal(
      item.eyebrow,
      item.title,
      `
        <div class="yc-modal__hero">
          <div class="yc-modal__thumb" style="background:${item.tone}"><img src="${item.img}" alt="${item.title}" /></div>
          <div>
            <div class="yc-modal__tags">${item.tags.map((t) => `<span class="yc-modal__tag">${t}</span>`).join("")}</div>
            <p>${item.lead}</p>
          </div>
        </div>
        <ul class="yc-modal__list">${item.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
        <div class="yc-modal__actions">
          <button type="button" class="yc-btn yc-btn--primary" data-open-mall>扫码前往官方商城 ↗</button>
          <a class="yc-btn yc-btn--ghost" href="${HOTLINE_TEL}">咨询热线 ${HOTLINE_DISPLAY}</a>
        </div>
      `
    );
  }

  function openNewsModal(key) {
    const item = NEWS_DATA[key];
    if (!item) return;
    openModal(
      item.eyebrow,
      item.title,
      `
        ${item.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        <div class="yc-modal__actions">
          <button type="button" class="yc-btn yc-btn--primary" data-open-mall>前往官方商城 ↗</button>
          <a class="yc-btn yc-btn--ghost" href="${HOTLINE_TEL}">联系茵臣 ${HOTLINE_DISPLAY}</a>
        </div>
      `
    );
  }

  function openExtraModal(key) {
    const item = EXTRA_MODALS[key];
    if (!item) return;
    openModal(
      item.eyebrow,
      item.title,
      `
        <p>${item.lead}</p>
        <ul class="yc-modal__list">${item.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
        <div class="yc-modal__actions">
          <a class="yc-btn yc-btn--primary" href="${HOTLINE_TEL}">拨打热线 ${HOTLINE_DISPLAY}</a>
          <button type="button" class="yc-btn yc-btn--ghost" data-copy-tel>复制热线号码</button>
          <button type="button" class="yc-btn yc-btn--ghost" data-open-mall>查看官方商城码</button>
        </div>
      `
    );
  }

  // 接管全部 21 处原本为空的 data-link 元素 + 专卖店加盟手册按钮
  function wireLinks() {
    document.querySelectorAll("a[data-link]").forEach((a) => {
      const key = a.dataset.link || "";
      a.removeAttribute("aria-disabled");

      a.addEventListener("click", (e) => {
        e.preventDefault();
        // 关闭移动菜单（若打开）
        document.dispatchEvent(new CustomEvent("yc:navigate"));

        if (key === "mall") {
          openMallModal();
        } else if (key === "productCenter") {
          smoothTo(".series");
        } else if (SERIES_DATA[key]) {
          openSeriesModal(key);
        } else if (NEWS_DATA[key]) {
          openNewsModal(key);
        } else if (EXTRA_MODALS[key]) {
          openExtraModal(key);
        } else if (ANCHOR_MAP[key]) {
          smoothTo(ANCHOR_MAP[key]);
        }
      });
    });

    const handbookBtn = document.querySelector('[data-action="join-handbook"]');
    if (handbookBtn) {
      handbookBtn.addEventListener("click", () => openExtraModal("join-handbook"));
    }
  }

  // 九华道地：增加基地小笺与快捷基地点位选择，与地图红点双向联动
  function enhanceOriginMap() {
    const panel = document.querySelector(".origin__panel");
    const spotsList = document.querySelector(".spots");
    if (!panel || !spotsList) return;

    const quickNames = ["1号基地", "2号基地", "3号基地", "4号基地", "5号基地", "6号基地", "茵臣生产中心", "茵臣黄精文化馆"];
    const box = document.createElement("div");
    box.className = "origin__note-box";
    box.innerHTML = `
      <div class="origin__pills" role="tablist" aria-label="核心基地与设施快捷定位">
        ${quickNames.map((n, idx) => `<button type="button" class="origin__pill${idx === 0 ? " is-on" : ""}" data-spot-name="${n}">${n}</button>`).join("")}
      </div>
      <div class="origin__note-head">
        <strong id="ycSpotTitle">1号基地</strong>
        <span id="ycSpotTag">${SPOT_INFO["1号基地"].tag}</span>
      </div>
      <p class="origin__note-desc" id="ycSpotDesc">${SPOT_INFO["1号基地"].desc}</p>
    `;
    panel.appendChild(box);

    const titleEl = box.querySelector("#ycSpotTitle");
    const tagEl = box.querySelector("#ycSpotTag");
    const descEl = box.querySelector("#ycSpotDesc");
    const pills = Array.from(box.querySelectorAll(".origin__pill"));

    function selectSpot(name, highlightMap) {
      const info = SPOT_INFO[name];
      if (!info) return;
      titleEl.textContent = name;
      tagEl.textContent = info.tag;
      descEl.textContent = info.desc;
      pills.forEach((p) => p.classList.toggle("is-on", p.dataset.spotName === name));

      if (highlightMap) {
        const allSpots = Array.from(spotsList.querySelectorAll(".spot"));
        allSpots.forEach((li) => {
          const btn = li.querySelector("button");
          const match = btn && btn.getAttribute("aria-label") === name;
          li.classList.toggle("is-picked", Boolean(match));
        });
      }
    }

    pills.forEach((p) => {
      p.addEventListener("click", () => selectSpot(p.dataset.spotName, true));
    });

    // 监听地图上任意红点点击（红点由主脚本注入，用事件委托保证生效）
    spotsList.addEventListener("click", (e) => {
      const btn = e.target.closest && e.target.closest("button.spot__dot");
      if (!btn) return;
      const name = btn.getAttribute("aria-label");
      if (name && SPOT_INFO[name]) {
        selectSpot(name, false);
      }
    });
  }

  function init() {
    wireLinks();
    enhanceOriginMap();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

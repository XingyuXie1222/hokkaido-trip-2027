(function () {
  "use strict";

  const STORAGE_KEYS = {
    API_KEY: "hokkaido_trip_gmaps_key",
    CHECKLIST: "hokkaido_trip_checklist_v2"
  };

  const data = window.TRIP_DATA;

  const PAGES = [
    { id: "flights", shortLabel: "机票总览", fullLabel: "机票与行程总览" },
    ...data.days.map((d) => ({
      id: d.id,
      shortLabel: `D${d.dayNumber} ${d.area.split(" ")[0]}`,
      fullLabel: `Day ${d.dayNumber} · ${d.date} ${d.area}`
    })),
    { id: "guide", shortLabel: "住宿与预算", fullLabel: "住宿、黑猫寄行李与预算" }
  ];

  // 极淡和风雪轮纹（Yukinowa）装饰 SVG
  const SNOW_CREST_SVG = `
    <svg class="snow-crest" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="24" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>
      <line x1="32" y1="6" x2="32" y2="58" stroke="currentColor" stroke-width="1.2"/>
      <line x1="9.5" y1="19" x2="54.5" y2="45" stroke="currentColor" stroke-width="1.2"/>
      <line x1="54.5" y1="19" x2="9.5" y2="45" stroke="currentColor" stroke-width="1.2"/>
      <polygon points="32,18 44,25 44,39 32,46 20,39 20,25" stroke="currentColor" stroke-width="1.2"/>
      <circle cx="32" cy="32" r="4" stroke="currentColor" stroke-width="1.2"/>
    </svg>
  `;

  const state = {
    currentPage: "flights",
    selectedLegByDay: {},
    travelModeByDay: {},
    checkedIds: loadChecklist()
  };

  function getApiKey() {
    const localKey = (localStorage.getItem(STORAGE_KEYS.API_KEY) || "").trim();
    if (localKey) return localKey;
    return ((window.TRIP_CONFIG && window.TRIP_CONFIG.googleMapsEmbedApiKey) || "").trim();
  }

  function loadChecklist() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CHECKLIST);
      if (raw) return new Set(JSON.parse(raw));
    } catch (_) {}
    return new Set();
  }

  function saveChecklist() {
    localStorage.setItem(STORAGE_KEYS.CHECKLIST, JSON.stringify(Array.from(state.checkedIds)));
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildExternalDirectionsUrl(origin, destination, mode) {
    const params = new URLSearchParams({
      api: "1",
      origin: origin,
      destination: destination,
      travelmode: mode || "transit"
    });
    return `https://www.google.com/maps/dir/?${params.toString()}`;
  }

  function buildMultiStopUrl(stops) {
    if (!stops || stops.length < 2) return "https://www.google.com/maps";
    return `https://www.google.com/maps/dir/${stops.map((s) => encodeURIComponent(s)).join("/")}/`;
  }

  function buildEmbedMapUrl(leg, mode) {
    const apiKey = getApiKey();
    const lang = (window.TRIP_CONFIG && window.TRIP_CONFIG.language) || "zh-CN";
    const activeMode = mode || leg.mode || "transit";

    if (apiKey) {
      const params = new URLSearchParams({
        key: apiKey,
        origin: leg.origin,
        destination: leg.destination,
        mode: activeMode,
        language: lang
      });
      return `https://www.google.com/maps/embed/v1/directions?${params.toString()}`;
    }

    const dirflgMap = { transit: "r", walking: "w", driving: "d" };
    const params = new URLSearchParams({
      saddr: leg.origin,
      daddr: leg.destination,
      dirflg: dirflgMap[activeMode] || "r",
      hl: lang,
      output: "embed"
    });
    return `https://maps.google.com/maps?${params.toString()}`;
  }

  function updateApiKeyStatus() {
    const el = document.getElementById("apiKeyStatusText");
    if (!el) return;
    el.textContent = getApiKey()
      ? "谷歌地图：已启用 Embed API 实时换乘路线"
      : "谷歌地图：免 Key 预览与一键实时导航";
  }

  function renderNav() {
    const desktopNav = document.getElementById("primaryNav");
    const mobileNav = document.getElementById("mobileNavList");

    desktopNav.innerHTML = PAGES.map(
      (p) => `
      <button class="nav-link ${p.id === state.currentPage ? "active" : ""}" data-page="${esc(p.id)}" type="button">
        ${esc(p.shortLabel)}
      </button>
    `
    ).join("");

    mobileNav.innerHTML = PAGES.map(
      (p) => `
      <button class="mobile-nav-item ${p.id === state.currentPage ? "active" : ""}" data-page="${esc(p.id)}" type="button">
        ${esc(p.fullLabel)}
      </button>
    `
    ).join("");

    desktopNav.querySelectorAll("[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-page")));
    });

    mobileNav.querySelectorAll("[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo(btn.getAttribute("data-page"));
        closeMobileDrawer();
      });
    });
  }

  function renderPager() {
    const pager = document.getElementById("pagerBar");
    const idx = PAGES.findIndex((p) => p.id === state.currentPage);
    const prev = idx > 0 ? PAGES[idx - 1] : null;
    const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

    pager.innerHTML = `
      <div>
        ${
          prev
            ? `<button class="btn-secondary" data-goto="${esc(prev.id)}" type="button">&larr; ${esc(prev.fullLabel)}</button>`
            : ""
        }
      </div>
      <div>
        ${
          next
            ? `<button class="btn-primary" data-goto="${esc(next.id)}" type="button">${esc(next.fullLabel)} &rarr;</button>`
            : ""
        }
      </div>
    `;

    pager.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-goto")));
    });
  }

  // ============================================================
  // 首页：机票总览 + 8 日目录 + 必去清单 + JR 5 日券精算
  // ============================================================
  function renderFlightsPage() {
    const flightsHtml = data.flights
      .map((f) => {
        const renderSeg = (seg, idx) => `
          <div class="segment-row">
            <div class="segment-carrier">第 ${idx + 1} 程：<strong>${esc(seg.airline)} ${esc(seg.flightNo)}</strong>（${esc(seg.cabin)}）</div>
            <div class="segment-grid">
              <div>
                <div class="airport-code">${esc(seg.fromCode)}</div>
                <div class="airport-time">${esc(seg.departTime)}</div>
                <div class="airport-name">${esc(seg.fromAirport)} ${esc(seg.fromTerminal)}</div>
              </div>
              <div class="segment-arrow">→</div>
              <div style="text-align:right;">
                <div class="airport-code">${esc(seg.toCode)}</div>
                <div class="airport-time">${esc(seg.arriveTime)}</div>
                <div class="airport-name">${esc(seg.toAirport)} ${esc(seg.toTerminal)}</div>
              </div>
            </div>
          </div>
        `;

        const baggageHtml = f.baggageRules
          .map(
            (b) => `
          <div>
            <strong>${esc(b.scope)}</strong>：手提 ${esc(b.handCarry)}；托运 ${esc(b.checkin)}。
          </div>
        `
          )
          .join("");

        return `
        <article class="ticket-sheet">
          <div class="ticket-top">
            <h3 class="ticket-title">${esc(f.label)}</h3>
            <span class="ticket-date">${esc(f.date)}</span>
          </div>

          <div class="ticket-meta">
            <span>平台：<strong>${esc(f.platform)}</strong></span>
            <span>乘机人：<strong>${esc(f.passenger)}</strong></span>
            <span>预订号：<strong>${esc(f.bookingNo)}</strong></span>
            <span>订单号：<strong>${esc(f.orderNo)}</strong></span>
          </div>

          ${renderSeg(f.segments[0], 0)}

          <div class="layover-band">
            <strong>中转：${esc(f.layover.airport)}（停留 ${esc(f.layover.duration)}）</strong><br />
            ${esc(f.layover.baggageRule)}
          </div>

          ${renderSeg(f.segments[1], 1)}

          <div class="baggage-list">${baggageHtml}</div>
          <p class="ticket-note">${esc(f.notes)}</p>
        </article>
      `;
      })
      .join("");

    const dayIndexHtml = data.days
      .map(
        (d) => `
      <button class="day-index-cell" data-jump="${esc(d.id)}" type="button">
        <div class="day-index-num">
          <span>Day ${d.dayNumber} · ${esc(d.date)}</span>
          <span>日落 ${esc(d.sunset)}</span>
        </div>
        <div class="day-index-area">${esc(d.area)}</div>
        <div class="day-index-desc">${esc(d.title)}</div>
      </button>
    `
      )
      .join("");

    const checklistHtml = data.mustVisitChecklist
      .map((item) => {
        const checked = state.checkedIds.has(item.id);
        return `
        <label class="check-item ${checked ? "checked" : ""}">
          <input type="checkbox" data-check-id="${esc(item.id)}" ${checked ? "checked" : ""} />
          <span>${item.core ? '<span class="core-mark">核心</span>' : ""}${esc(item.name)}</span>
          <span class="check-region">${esc(item.region)}</span>
        </label>
      `;
      })
      .join("");

    const jrRowsHtml = data.jrPassBreakdown
      .map(
        (r) => `
      <tr>
        <td>${esc(r.day)}</td>
        <td>${esc(r.singleJpy)}</td>
        <td>${esc(r.singleRmb)}</td>
        <td>${esc(r.note)}</td>
      </tr>
    `
      )
      .join("");

    const container = document.getElementById("pageContainer");
    container.innerHTML = `
      <header class="page-header">
        <div class="page-header-copy">
          <h1 class="page-title">${esc(data.meta.fullTitle)}</h1>
          <p class="page-lead">${esc(data.meta.subtitle)}</p>
          <div class="page-meta-line">
            <span>行程日期：<strong>${esc(data.meta.dateRange)}</strong></span>
            <span>人均预算：<strong>${esc(data.meta.budgetSummary)}</strong></span>
          </div>
        </div>
        ${SNOW_CREST_SVG}
      </header>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">往返联程机票总览</h2>
          <span class="section-note">姓名与订单号已脱敏隐藏，行李额按春秋返程 20kg 上限控制</span>
        </div>
        <div class="flight-grid">${flightsHtml}</div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">八日行程目录</h2>
          <span class="section-note">点击任意一天查看顶部谷歌地图通勤路线与时间轴</span>
        </div>
        <div class="day-index-grid">${dayIndexHtml}</div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">核心清单打卡</h2>
          <span class="section-note">已完成 ${state.checkedIds.size} / ${data.mustVisitChecklist.length} 项</span>
        </div>
        <div class="checklist-grid">${checklistHtml}</div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">JR 北海道 5 日周游券精算（1/17 至 1/21）</h2>
          <span class="section-note">提前线上预购价 ¥22,000（约 ¥913 RMB）</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>覆盖车次</th>
                <th>单买票价</th>
                <th>折合人民币</th>
                <th>使用说明</th>
              </tr>
            </thead>
            <tbody>
              ${jrRowsHtml}
              <tr class="summary-row">
                <td>5 天单买合计</td>
                <td>¥25,670–¥27,670</td>
                <td>¥1,065–¥1,148</td>
                <td>使用 5 日周游券立省 ¥3,670–¥5,670</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    `;

    container.querySelectorAll("[data-jump]").forEach((el) => {
      el.addEventListener("click", () => navigateTo(el.getAttribute("data-jump")));
    });

    container.querySelectorAll("[data-check-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-check-id");
        if (cb.checked) state.checkedIds.add(id);
        else state.checkedIds.delete(id);
        saveChecklist();
        renderFlightsPage();
      });
    });
  }

  // ============================================================
  // 每日独立行程页（顶部内置谷歌地图通勤视图 + 完整时间轴）
  // ============================================================
  function renderDayPage(day) {
    const selectedLegId = state.selectedLegByDay[day.id] || day.commuteLegs[0].id;
    const activeLeg = day.commuteLegs.find((l) => l.id === selectedLegId) || day.commuteLegs[0];
    const activeMode = state.travelModeByDay[day.id] || activeLeg.mode || "transit";

    const embedUrl = buildEmbedMapUrl(activeLeg, activeMode);
    const externalLegUrl = buildExternalDirectionsUrl(activeLeg.origin, activeLeg.destination, activeMode);
    const fullDayRouteUrl = buildMultiStopUrl(day.mapStops);
    const hasKey = Boolean(getApiKey());

    const legsHtml = day.commuteLegs
      .map((leg, idx) => {
        const isSelected = leg.id === activeLeg.id;
        const legExtUrl = buildExternalDirectionsUrl(leg.origin, leg.destination, leg.mode);
        return `
        <div class="leg-row ${isSelected ? "active" : ""}" data-select-leg="${esc(leg.id)}">
          <div class="leg-name">${idx + 1}. ${esc(leg.fromName)} → ${esc(leg.toName)}</div>
          <div class="leg-stats">
            ${esc(leg.modeLabel)} <span>· 耗时 ${esc(leg.duration)} · 距离 ${esc(leg.distance)} · ${esc(leg.cost)}</span>
          </div>
          <p class="leg-desc">${esc(leg.detail)}</p>
          <a class="leg-direct-link" href="${esc(legExtUrl)}" target="_blank" rel="noopener noreferrer" data-stop-prop="1">
            在 Google Maps 查看实时通勤 →
          </a>
        </div>
      `;
      })
      .join("");

    const scheduleHtml = day.schedule
      .map((block) => {
        const rowsHtml = block.items
          .map(
            (item) => `
          <div class="timeline-row ${item.core ? "is-core" : ""}">
            <div class="timeline-time">${esc(item.time)}</div>
            <div>
              <h3 class="timeline-heading">
                ${item.core ? '<span class="core-mark">核心</span>' : ""}${esc(item.title)}
              </h3>
              <p class="timeline-desc">${esc(item.desc)}</p>
              ${item.cost ? `<div class="timeline-cost">费用参考：${esc(item.cost)}</div>` : ""}
            </div>
          </div>
        `
          )
          .join("");

        return `
        <section class="period-group">
          <div class="period-head">
            <h2 class="period-title">${esc(block.period)}</h2>
            <span class="period-range">${esc(block.timeRange)}</span>
          </div>
          <div class="timeline-list">${rowsHtml}</div>
        </section>
      `;
      })
      .join("");

    const container = document.getElementById("pageContainer");
    container.innerHTML = `
      <header class="page-header">
        <div class="page-header-copy">
          <h1 class="page-title">Day ${day.dayNumber} · ${esc(day.title)}</h1>
          <div class="page-meta-line">
            <span>日期：<strong>${esc(day.date)}（${esc(day.weekday)}）</strong></span>
            <span>住宿：<strong>${esc(day.hotel)}</strong></span>
            <span>交通券：<strong>${esc(day.jrPassTag)}</strong></span>
            <span>日出 ${esc(day.sunrise)} / 日落 ${esc(day.sunset)}</span>
          </div>
        </div>
        ${SNOW_CREST_SVG}
      </header>

      <section class="map-stage" aria-label="当日谷歌地图与通勤路线">
        <div class="map-bar">
          <div class="map-bar-left">
            <span class="map-route-heading">${esc(activeLeg.fromName)} → ${esc(activeLeg.toName)}</span>
            <div class="segmented-control" role="group" aria-label="切换通勤方式">
              <button class="seg-option ${activeMode === "transit" ? "active" : ""}" data-mode="transit" type="button">公交与JR</button>
              <button class="seg-option ${activeMode === "walking" ? "active" : ""}" data-mode="walking" type="button">步行</button>
              <button class="seg-option ${activeMode === "driving" ? "active" : ""}" data-mode="driving" type="button">打车与驾车</button>
            </div>
          </div>
          <div class="map-bar-links">
            <a href="${esc(externalLegUrl)}" target="_blank" rel="noopener noreferrer">当前段实时导航 →</a>
            <a href="${esc(fullDayRouteUrl)}" target="_blank" rel="noopener noreferrer">全天多点路线 →</a>
          </div>
        </div>

        <div class="map-split">
          <div class="map-viewport">
            <iframe
              class="map-iframe"
              title="Day ${day.dayNumber} Google Maps 通勤路线"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              src="${esc(embedUrl)}"
              allowfullscreen
            ></iframe>
            ${
              !hasKey
                ? `
              <div class="map-key-strip">
                <span>填入免费的 Google Maps Embed API Key 可直接在地图内渲染实时换乘蓝线。</span>
                <button class="link-btn" id="inlineConfigKeyBtn" type="button">立即配置 Key</button>
              </div>
            `
                : ""
            }
          </div>

          <div class="leg-list">
            <div class="leg-list-head">
              <span>今日点对点通勤方案（点击切换地图）</span>
              <span>共 ${day.commuteLegs.length} 段</span>
            </div>
            ${legsHtml}
          </div>
        </div>
      </section>

      ${day.alert ? `<div class="notice-band"><strong>今日关键提醒：</strong>${esc(day.alert)}</div>` : ""}

      ${scheduleHtml}
    `;

    container.querySelectorAll("[data-select-leg]").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-prop]")) return;
        const legId = row.getAttribute("data-select-leg");
        const nextLeg = day.commuteLegs.find((l) => l.id === legId);
        state.selectedLegByDay[day.id] = legId;
        if (nextLeg) state.travelModeByDay[day.id] = nextLeg.mode;
        renderDayPage(day);
      });
    });

    container.querySelectorAll("[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.travelModeByDay[day.id] = btn.getAttribute("data-mode");
        renderDayPage(day);
      });
    });

    const inlineKeyBtn = document.getElementById("inlineConfigKeyBtn");
    if (inlineKeyBtn) inlineKeyBtn.addEventListener("click", openConfigModal);
  }

  // ============================================================
  // 实用手册页：住宿、黑猫寄行李、预算明细与避坑
  // ============================================================
  function renderGuidePage() {
    const hotelsHtml = data.hotels
      .map((h) => {
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + " " + h.address)}`;
        return `
        <article class="editorial-sheet">
          <h3>${esc(h.name)}</h3>
          <p class="${h.confirmed ? "status-text-confirmed" : "status-text-pending"}">
            ${esc(h.status)} · ${esc(h.dates)} · ${esc(h.checkInOut)} · ${esc(h.price)}
          </p>
          <p><strong>日文地址：</strong>${esc(h.address)}</p>
          <p><strong>交通位置：</strong>${esc(h.access)}</p>
          <p>${esc(h.tips)}</p>
          <div class="sheet-actions">
            <a href="${esc(mapsUrl)}" target="_blank" rel="noopener noreferrer">Google Maps 定位 →</a>
            <button class="link-btn" data-copy="${esc(h.address)}" type="button">复制日文地址</button>
          </div>
        </article>
      `;
      })
      .join("");

    const budgetRowsHtml = data.budget
      .map(
        (b) => `
      <tr>
        <td style="font-weight:600;white-space:nowrap;">${esc(b.category)}</td>
        <td>${esc(b.detail)}</td>
        <td style="white-space:nowrap;">${esc(b.jpy)}</td>
        <td style="white-space:nowrap;font-weight:700;">${esc(b.rmb)}</td>
        <td>${esc(b.ratio)}</td>
      </tr>
    `
      )
      .join("");

    const tipsHtml = data.tips
      .map(
        (t) => `
      <article class="editorial-sheet">
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.body)}</p>
      </article>
    `
      )
      .join("");

    const container = document.getElementById("pageContainer");
    container.innerHTML = `
      <header class="page-header">
        <div class="page-header-copy">
          <h1 class="page-title">住宿、行李寄送与冬游手册</h1>
          <p class="page-lead">全程四家锁定住宿日文地址、跨酒店黑猫宅急便填单信息、人均开销预算与行前预约清单。</p>
        </div>
        ${SNOW_CREST_SVG}
      </header>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">全程四家住宿总览</h2>
          <span class="section-note">点击即可一键复制日文地址或打开谷歌定位</span>
        </div>
        <div class="editorial-grid">${hotelsHtml}</div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">黑猫宅急便跨酒店寄行李指南（1/17 寄，1/20 收）</h2>
          <button class="link-btn" data-copy="${esc(data.yamatoGuide.address + " " + data.yamatoGuide.hotel)}" type="button">复制收件地址</button>
        </div>
        <div class="yamato-panel">
          <p><strong>收件地址：</strong>${esc(data.yamatoGuide.address)}</p>
          <p><strong>收件酒店：</strong>${esc(data.yamatoGuide.hotel)}</p>
          <p><strong>备注栏：</strong>${esc(data.yamatoGuide.remark)}</p>
          <ul>
            ${data.yamatoGuide.steps.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ul>
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">人均预算明细（不含往返机票）</h2>
          <span class="section-note">2人拼房人均计算，汇率参考 100 JPY ≈ 4.15 RMB</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>费用大类</th>
                <th>明细说明</th>
                <th>日元</th>
                <th>人民币</th>
                <th>占比</th>
              </tr>
            </thead>
            <tbody>
              ${budgetRowsHtml}
              <tr class="summary-row">
                <td>人均总计</td>
                <td>纯公交舒适版（含雪地摩托与白恋手作）</td>
                <td>¥195,980</td>
                <td>¥8,133</td>
                <td>100%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">一月中旬北海道冬游避坑与预约时间线</h2>
        </div>
        <div class="editorial-grid">${tipsHtml}</div>
      </section>
    `;

    container.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-copy");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            const old = btn.textContent;
            btn.textContent = "已复制";
            setTimeout(() => (btn.textContent = old), 1400);
          });
        }
      });
    });
  }

  // ============================================================
  // 路由与交互绑定
  // ============================================================
  function resolvePageFromHash() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim();
    if (PAGES.some((p) => p.id === raw)) return raw;
    return "flights";
  }

  function navigateTo(pageId) {
    if (!PAGES.some((p) => p.id === pageId)) pageId = "flights";
    if (window.location.hash !== `#${pageId}`) {
      window.location.hash = `#${pageId}`;
    } else {
      renderCurrentPage();
    }
  }

  function renderCurrentPage() {
    state.currentPage = resolvePageFromHash();
    renderNav();
    renderPager();
    updateApiKeyStatus();

    if (state.currentPage === "flights") {
      renderFlightsPage();
    } else if (state.currentPage === "guide") {
      renderGuidePage();
    } else {
      const day = data.days.find((d) => d.id === state.currentPage);
      if (day) renderDayPage(day);
      else renderFlightsPage();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openConfigModal() {
    document.getElementById("apiKeyInput").value = getApiKey();
    document.getElementById("configModal").hidden = false;
  }

  function closeConfigModal() {
    document.getElementById("configModal").hidden = true;
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById("mobileDrawer");
    const btn = document.getElementById("mobileMenuBtn");
    drawer.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }

  function init() {
    window.addEventListener("hashchange", renderCurrentPage);

    document.getElementById("openMapConfigBtn").addEventListener("click", openConfigModal);
    document.getElementById("closeConfigModal").addEventListener("click", closeConfigModal);

    document.getElementById("saveApiKeyBtn").addEventListener("click", () => {
      const val = document.getElementById("apiKeyInput").value.trim();
      if (val) localStorage.setItem(STORAGE_KEYS.API_KEY, val);
      else localStorage.removeItem(STORAGE_KEYS.API_KEY);
      closeConfigModal();
      renderCurrentPage();
    });

    document.getElementById("clearApiKeyBtn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.API_KEY);
      document.getElementById("apiKeyInput").value = "";
      closeConfigModal();
      renderCurrentPage();
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    mobileBtn.addEventListener("click", () => {
      const drawer = document.getElementById("mobileDrawer");
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      mobileBtn.setAttribute("aria-expanded", String(opening));
    });

    renderCurrentPage();
  }

  init();
})();

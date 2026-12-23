(function () {
  "use strict";

  var siteCfg = window.BOYA_SITE_CONFIG || {
    phone: "0576-88030192",
    companyName: "台州博雅塑料包装有限公司",
  };
  var data = window.BOYA_DATA || {
    PRODUCTS: [],
    PRODUCT_MAP: {},
    SELECTOR_ITEMS: [],
    FACTORY_GALLERY: [],
  };

  /* ========== 1. 吸顶导航滚动状态 ========== */
  var siteHeader = document.getElementById("site-header");
  if (siteHeader) {
    var onScroll = function () {
      if (window.scrollY > 12) {
        siteHeader.classList.add("is-scrolled");
      } else {
        siteHeader.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ========== 2. 桌面端产品下拉菜单 ========== */
  var dropdownToggle = document.getElementById("nav-products-toggle");
  var dropdownWrap = document.getElementById("nav-products-dropdown");
  if (dropdownToggle && dropdownWrap) {
    var closeDropdown = function () {
      dropdownWrap.classList.remove("is-open");
      dropdownToggle.setAttribute("aria-expanded", "false");
    };
    dropdownToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = dropdownWrap.classList.toggle("is-open");
      dropdownToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!dropdownWrap.contains(e.target)) closeDropdown();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDropdown();
    });
  }

  /* ========== 3. 移动端汉堡抽屉菜单 ========== */
  var menuOpenBtn = document.getElementById("mobile-menu-open");
  var menuCloseBtn = document.getElementById("mobile-menu-close");
  var mobileDrawer = document.getElementById("mobile-drawer");
  var mobileBackdrop = document.getElementById("mobile-drawer-backdrop");

  function setDrawerOpen(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    if (menuOpenBtn) menuOpenBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("no-scroll", open);
    if (open && menuCloseBtn) {
      menuCloseBtn.focus();
    } else if (!open && menuOpenBtn) {
      menuOpenBtn.focus();
    }
  }

  if (menuOpenBtn && mobileDrawer) {
    menuOpenBtn.addEventListener("click", function () {
      setDrawerOpen(true);
    });
  }
  if (menuCloseBtn) {
    menuCloseBtn.addEventListener("click", function () {
      setDrawerOpen(false);
    });
  }
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener("click", function () {
      setDrawerOpen(false);
    });
  }
  if (mobileDrawer) {
    mobileDrawer.addEventListener("click", function (e) {
      if (e.target.closest("a[href]")) setDrawerOpen(false);
    });
  }

  /* ========== 4. 微信二维码弹窗 ========== */
  var wechatModal = document.getElementById("wechat-modal");
  var wechatCloseBtn = document.getElementById("wechat-modal-close");
  var lastModalTrigger = null;

  function openWechatModal(trigger) {
    if (!wechatModal) return;
    lastModalTrigger = trigger || document.activeElement;
    wechatModal.hidden = false;
    requestAnimationFrame(function () {
      wechatModal.classList.add("is-open");
    });
    document.body.classList.add("no-scroll");
    if (wechatCloseBtn) wechatCloseBtn.focus();
  }

  function closeWechatModal() {
    if (!wechatModal || wechatModal.hidden) return;
    wechatModal.classList.remove("is-open");
    wechatModal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
      lastModalTrigger.focus();
    }
  }

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-open-wechat]");
    if (trigger) {
      e.preventDefault();
      openWechatModal(trigger);
      return;
    }
    if (wechatModal && !wechatModal.hidden && e.target === wechatModal) {
      closeWechatModal();
    }
  });

  if (wechatCloseBtn) {
    wechatCloseBtn.addEventListener("click", closeWechatModal);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (wechatModal && !wechatModal.hidden) closeWechatModal();
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) setDrawerOpen(false);
    }
  });

  /* ========== 5. 导航搜索快速定位到产品目录 ========== */
  var headerSearchBtn = document.getElementById("header-search-btn");
  var productSearchInput = document.getElementById("product-search-input");
  if (headerSearchBtn && productSearchInput) {
    headerSearchBtn.addEventListener("click", function () {
      var productsSec = document.getElementById("products");
      if (productsSec) productsSec.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(function () {
        productSearchInput.focus();
      }, 320);
    });
  }

  /* ========== 6. 八大产品中心：用途筛选 + 关键词搜索 ========== */
  var filterButtons = document.querySelectorAll("[data-filter-cat]");
  var productCards = document.querySelectorAll("[data-product-card]");
  var productsEmpty = document.getElementById("products-empty");
  var currentCategory = "all";

  function applyProductFilter() {
    if (!productCards.length) return;
    var q = productSearchInput ? productSearchInput.value.trim().toLowerCase() : "";
    var visibleCount = 0;

    for (var i = 0; i < productCards.length; i++) {
      var card = productCards[i];
      var cat = card.getAttribute("data-category") || "";
      var kw = (card.getAttribute("data-keywords") || "").toLowerCase();
      var text = (card.textContent || "").toLowerCase();

      var matchCat = currentCategory === "all" || cat === currentCategory;
      var matchQuery = !q || kw.indexOf(q) !== -1 || text.indexOf(q) !== -1;
      var show = matchCat && matchQuery;

      card.hidden = !show;
      if (show) visibleCount++;
    }

    if (productsEmpty) {
      productsEmpty.hidden = visibleCount > 0;
    }
  }

  function setCategoryFilter(cat) {
    currentCategory = cat || "all";
    for (var i = 0; i < filterButtons.length; i++) {
      var btn = filterButtons[i];
      var isActive = btn.getAttribute("data-filter-cat") === currentCategory;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }
    applyProductFilter();
  }

  for (var f = 0; f < filterButtons.length; f++) {
    filterButtons[f].addEventListener("click", function () {
      setCategoryFilter(this.getAttribute("data-filter-cat"));
    });
  }

  if (productSearchInput) {
    productSearchInput.addEventListener("input", applyProductFilter);
  }

  // 按用途选包装袋卡片点击 -> 联动筛选并滚动到八大产品中心
  document.addEventListener("click", function (e) {
    var purposeCard = e.target.closest("[data-purpose-cat]");
    if (!purposeCard) return;
    var cat = purposeCard.getAttribute("data-purpose-cat");
    var productsSec = document.getElementById("products");
    if (cat && productsSec) {
      e.preventDefault();
      if (productSearchInput) productSearchInput.value = "";
      setCategoryFilter(cat);
      productsSec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* ========== 7. 智能包装袋选型助手 ========== */
  var itemSelect = document.getElementById("selector-item");
  var needSelect = document.getElementById("selector-need");
  var selectorBtn = document.getElementById("selector-submit");
  var selectorResult = document.getElementById("selector-result");

  function findSelectorItem(itemId) {
    for (var i = 0; i < data.SELECTOR_ITEMS.length; i++) {
      if (data.SELECTOR_ITEMS[i].id === itemId) return data.SELECTOR_ITEMS[i];
    }
    return null;
  }

  function populateNeeds(itemId) {
    if (!needSelect) return;
    needSelect.innerHTML = "";
    var item = findSelectorItem(itemId);
    if (!item) {
      var opt0 = document.createElement("option");
      opt0.value = "";
      opt0.textContent = "请先选择包装物品";
      needSelect.appendChild(opt0);
      needSelect.disabled = true;
      return;
    }
    needSelect.disabled = false;
    for (var i = 0; i < item.needs.length; i++) {
      var opt = document.createElement("option");
      opt.value = item.needs[i].id;
      opt.textContent = item.needs[i].label;
      needSelect.appendChild(opt);
    }
  }

  if (itemSelect && needSelect && data.SELECTOR_ITEMS.length) {
    // 填充 10 类物品选项
    for (var s = 0; s < data.SELECTOR_ITEMS.length; s++) {
      var optItem = document.createElement("option");
      optItem.value = data.SELECTOR_ITEMS[s].id;
      optItem.textContent = data.SELECTOR_ITEMS[s].label;
      itemSelect.appendChild(optItem);
    }
    itemSelect.addEventListener("change", function () {
      populateNeeds(itemSelect.value);
    });
  }

  if (selectorBtn && itemSelect && needSelect && selectorResult) {
    selectorBtn.addEventListener("click", function () {
      var itemId = itemSelect.value;
      if (!itemId && data.SELECTOR_ITEMS.length) {
        itemId = data.SELECTOR_ITEMS[0].id;
        itemSelect.value = itemId;
        populateNeeds(itemId);
      }
      var item = findSelectorItem(itemId);
      if (!item) return;

      var needId = needSelect.value || item.needs[0].id;
      var rec = item.needs[0];
      for (var i = 0; i < item.needs.length; i++) {
        if (item.needs[i].id === needId) {
          rec = item.needs[i];
          break;
        }
      }

      var prod = data.PRODUCT_MAP[rec.productKey] || {
        name: "塑料包装袋",
        url: "guide.html",
        image: "assets/real/r_zipper.jpg",
      };

      var resTitle = document.getElementById("sel-res-title");
      var resMeta = document.getElementById("sel-res-meta");
      var resSize = document.getElementById("sel-res-size");
      var resMaterial = document.getElementById("sel-res-material");
      var resMoq = document.getElementById("sel-res-moq");
      var resReason = document.getElementById("sel-res-reason");
      var resDetailLink = document.getElementById("sel-res-detail");
      var resQuoteBtn = document.getElementById("sel-res-quote");

      if (resTitle) resTitle.textContent = prod.name;
      if (resMeta) resMeta.textContent = "适用物品：" + item.label + " · 需求：" + rec.label;
      if (resSize) resSize.textContent = rec.size;
      if (resMaterial) resMaterial.textContent = rec.material;
      if (resMoq) resMoq.textContent = rec.moq;
      if (resReason) resReason.textContent = rec.reason;
      if (resDetailLink) resDetailLink.setAttribute("href", prod.url);

      if (resQuoteBtn) {
        resQuoteBtn.setAttribute("data-product", rec.productKey);
        resQuoteBtn.setAttribute("data-usage", item.label);
        resQuoteBtn.setAttribute("data-size", rec.quoteSize || rec.size);
        resQuoteBtn.setAttribute("data-material", rec.material || "");
        resQuoteBtn.removeAttribute("data-note");
      }

      selectorResult.hidden = false;
      selectorResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* ========== 8. 走进博雅工厂：真实车间图集切换 ========== */
  var factoryTabs = document.querySelectorAll("[data-factory-tab]");
  var factoryImg = document.getElementById("factory-main-img");
  var factoryCaption = document.getElementById("factory-caption");

  if (factoryTabs.length && factoryImg) {
    for (var t = 0; t < factoryTabs.length; t++) {
      factoryTabs[t].addEventListener("click", function () {
        var id = this.getAttribute("data-factory-tab");
        var found = null;
        for (var j = 0; j < data.FACTORY_GALLERY.length; j++) {
          if (data.FACTORY_GALLERY[j].id === id) {
            found = data.FACTORY_GALLERY[j];
            break;
          }
        }
        if (!found) return;
        for (var k = 0; k < factoryTabs.length; k++) {
          var active = factoryTabs[k] === this;
          factoryTabs[k].classList.toggle("is-active", active);
          factoryTabs[k].setAttribute("aria-selected", active ? "true" : "false");
        }
        factoryImg.setAttribute("src", found.image);
        factoryImg.setAttribute("alt", found.alt);
        if (factoryCaption) factoryCaption.textContent = found.caption;
      });
    }
  }

  /* ========== 9. 联系询价：预填、校验、在线提交与微信询价单生成 ========== */
  var form = document.getElementById("quote-form");
  var nameInput = document.getElementById("name");
  var phoneInput = document.getElementById("phone");
  var productSelect = document.getElementById("product");
  var usageInput = document.getElementById("usage");
  var sizeInput = document.getElementById("size");
  var quantityInput = document.getElementById("quantity");
  var printingSelect = document.getElementById("printing");
  var messageBox = document.getElementById("message");
  var statusBox = document.getElementById("form-status");
  var wechatSummaryBox = document.getElementById("wechat-summary-box");
  var wechatSummaryText = document.getElementById("wechat-summary-text");
  var copyWechatBtn = document.getElementById("copy-wechat-btn");
  var copyFeedback = document.getElementById("copy-feedback");
  var generateWechatBtn = document.getElementById("generate-wechat-btn");

  function getEndpoint() {
    var cfg = window.BOYA_QUOTE_CONFIG || {};
    var url = String(cfg.quoteEndpoint || "").trim();
    if (/^\/(?!\/)/.test(url)) return url;
    if (/^https?:\/\//i.test(url)) return url;
    return "";
  }

  // 智能选型带入的材质偏好：独立状态，不写入用户可编辑的补充说明
  var materialPref = "";
  var materialPrefProduct = "";
  var materialPrefField = document.getElementById("material-pref-field");
  var materialPrefValue = document.getElementById("material-pref-value");
  var materialPrefClear = document.getElementById("material-pref-clear");
  var prefillBanner = document.getElementById("quote-prefill-banner");
  var prefillText = document.getElementById("quote-prefill-text");
  var prefilledFromTrigger = false;

  function renderMaterialPref() {
    if (!materialPrefField) return;
    materialPrefField.hidden = !materialPref;
    if (materialPrefValue) materialPrefValue.textContent = materialPref;
  }

  function setMaterialPref(value, productName) {
    materialPref = value || "";
    materialPrefProduct = productName || "";
    renderMaterialPref();
  }

  if (materialPrefClear) {
    materialPrefClear.addEventListener("click", function () {
      setMaterialPref("", "");
    });
  }

  if (productSelect) {
    productSelect.addEventListener("change", function () {
      // 用户改选了其他产品时，原选型的材质建议不再适用
      if (materialPref && materialPrefProduct && productSelect.value !== materialPrefProduct) {
        setMaterialPref("", "");
      }
    });
  }

  function updatePrefillBanner() {
    if (!prefillBanner || !prefillText) return;
    if (!prefilledFromTrigger) {
      prefillBanner.hidden = true;
      return;
    }
    var prod = productSelect ? productSelect.value : "";
    var size = sizeInput ? sizeInput.value.trim() : "";
    function esc(v) {
      return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    prefillText.innerHTML =
      '<span class="prefill-part">产品：' + esc(prod || "待推荐") + "</span>" +
      '<span class="prefill-sep" aria-hidden="true">|</span>' +
      '<span class="prefill-part">尺寸：' + esc(size || "待确认") + "</span>";
    prefillBanner.hidden = false;
  }

  [productSelect, sizeInput].forEach(function (el) {
    if (!el) return;
    el.addEventListener("input", updatePrefillBanner);
    el.addEventListener("change", updatePrefillBanner);
  });

  function prefillQuote(opts) {
    if (!opts) return;
    if (opts.productKey && productSelect && data.PRODUCT_MAP[opts.productKey]) {
      productSelect.value = data.PRODUCT_MAP[opts.productKey].name;
    } else if (opts.productName && productSelect) {
      productSelect.value = opts.productName;
    }
    if (opts.usage && usageInput) {
      usageInput.value = opts.usage;
    }
    if (opts.size && sizeInput) {
      sizeInput.value = opts.size;
    }
    if (opts.printing && printingSelect) {
      printingSelect.value = opts.printing;
    }
    // 补充说明只保留用户自己填写的内容；若此前被旧版本自动写入的推荐文本残留，则清掉
    if (messageBox && messageBox.dataset.autofill === "1") {
      messageBox.value = "";
      messageBox.dataset.autofill = "0";
    }
    if (opts.material) {
      setMaterialPref(opts.material, productSelect ? productSelect.value : "");
    } else if (opts.productKey) {
      setMaterialPref("", "");
    }
    // 兼容旧链接里的 data-note / ?note=：不再写入补充说明
  }

  function scrollToQuoteForm(focusEl) {
    var card = document.getElementById("quote-form-card") || document.getElementById("quote");
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    if (focusEl) {
      setTimeout(function () {
        try {
          focusEl.focus({ preventScroll: true });
        } catch (err) {}
      }, 450);
    }
  }

  // 读取 URL 参数 ?product=zipper&usage=...&size=...
  function readUrlParams() {
    var params = new URLSearchParams(window.location.search);
    var p = params.get("product");
    var usage = params.get("usage");
    var size = params.get("size");
    var printing = params.get("printing");
    if (p || usage || size || printing) {
      prefillQuote({
        productKey: p || "",
        usage: usage || "",
        size: size || "",
        printing: printing || "",
      });
      if (p || size) {
        prefilledFromTrigger = true;
        updatePrefillBanner();
      }
      if (window.location.hash === "#quote" && (p || size)) {
        setTimeout(function () {
          scrollToQuoteForm(null);
        }, 60);
      }
    }
  }
  readUrlParams();

  // 站内所有带 data-product / data-note / data-quote-trigger 的点击预填
  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-product], [data-note], [data-printing]");
    if (!trigger) return;
    // 忽略纯产品卡片容器自身，只拦截按钮或链接
    if (trigger.hasAttribute("data-product-card")) return;

    var quoteSec = document.getElementById("quote");
    // 子页面链接到 ../index.html?product=...#quote 时放行跳转
    if (!quoteSec) return;

    e.preventDefault();
    var pKey = trigger.getAttribute("data-product") || "";
    var usage = trigger.getAttribute("data-usage") || "";
    var size = trigger.getAttribute("data-size") || "";
    var printing = trigger.getAttribute("data-printing") || "";
    var material = trigger.getAttribute("data-material") || "";

    prefillQuote({
      productKey: pKey,
      usage: usage,
      size: size,
      printing: printing,
      material: material,
    });

    if (pKey || size) {
      prefilledFromTrigger = true;
    }
    updatePrefillBanner();

    if (pKey) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("product", pKey);
        url.hash = "quote";
        history.replaceState(null, "", url);
      } catch (err) {}
    }

    // 从选型或产品入口跳转时，默认停在「微信快速询价」
    if (typeof setQuoteMode === "function") setQuoteMode("wechat");
    scrollToQuoteForm(productSelect && !productSelect.value ? productSelect : sizeInput || productSelect);
  });

  /* ========== 9b. 询价方式双 Tab：微信快速询价（推荐） / 提交需求等回电 ========== */
  var quoteTabs = document.querySelectorAll("[data-quote-tab]");
  var quoteTabHint = document.getElementById("quote-tab-hint");
  var quoteMode = "wechat";

  function setQuoteMode(mode) {
    quoteMode = mode === "callback" ? "callback" : "wechat";
    if (form) form.setAttribute("data-quote-mode", quoteMode);
    for (var i = 0; i < quoteTabs.length; i++) {
      var active = quoteTabs[i].getAttribute("data-quote-tab") === quoteMode;
      quoteTabs[i].classList.toggle("is-active", active);
      quoteTabs[i].setAttribute("aria-selected", active ? "true" : "false");
      quoteTabs[i].setAttribute("tabindex", active ? "0" : "-1");
    }
    var modeOnly = document.querySelectorAll("[data-mode-only]");
    for (var j = 0; j < modeOnly.length; j++) {
      modeOnly[j].hidden = modeOnly[j].getAttribute("data-mode-only") !== quoteMode;
    }
    if (nameInput) {
      if (quoteMode === "callback") nameInput.setAttribute("required", "");
      else nameInput.removeAttribute("required");
    }
    if (phoneInput) {
      if (quoteMode === "callback") phoneInput.setAttribute("required", "");
      else phoneInput.removeAttribute("required");
    }
    if (quoteMode === "wechat") {
      setFieldError(nameInput, "name-error", "");
      setFieldError(phoneInput, "phone-error", "");
    }
    if (quoteTabHint) {
      quoteTabHint.textContent =
        quoteMode === "wechat"
          ? "填写产品和采购需求即可生成微信询价单，称呼和电话可不填；复制后扫码发给业务微信。"
          : "请填写称呼和联系电话（必填），提交后直达工厂企业微信，业务人员会尽快回电。";
    }
  }

  for (var qt = 0; qt < quoteTabs.length; qt++) {
    quoteTabs[qt].addEventListener("click", function () {
      setQuoteMode(this.getAttribute("data-quote-tab"));
    });
    quoteTabs[qt].addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      var next = quoteMode === "wechat" ? "callback" : "wechat";
      setQuoteMode(next);
      var btn = document.querySelector('[data-quote-tab="' + next + '"]');
      if (btn) btn.focus();
    });
  }
  if (quoteTabs.length) setQuoteMode("wechat");

  /* ========== 9c. 手机端联系方式折叠 ========== */
  var contactPanel = document.getElementById("contact-panel");
  if (contactPanel) {
    var mobileMq = window.matchMedia("(max-width: 900px)");
    var syncContactPanel = function () {
      if (mobileMq.matches) contactPanel.removeAttribute("open");
      else contactPanel.setAttribute("open", "");
    };
    syncContactPanel();
    if (mobileMq.addEventListener) mobileMq.addEventListener("change", syncContactPanel);
    else if (mobileMq.addListener) mobileMq.addListener(syncContactPanel);
    var contactSummary = contactPanel.querySelector("summary");
    if (contactSummary) {
      contactSummary.addEventListener("click", function (e) {
        if (!mobileMq.matches) e.preventDefault();
      });
    }
  }

  /* ========== 9d. 选型指南 / 产品页尺寸表：以 js/data.js 为唯一数据源校验并同步 ========== */
  (function syncSizeTables() {
    var bodies = document.querySelectorAll("[data-size-source]");
    if (!bodies.length || !data.GUIDE_ROWS) return;
    var inProducts = /\/products\//.test(window.location.pathname);
    function esc(v) {
      return String(v == null ? "" : v)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }
    function sizeCell(r) {
      return esc(r.size) + (r.note ? '<span class="size-why">' + esc(r.note) + "</span>" : "");
    }
    for (var b = 0; b < bodies.length; b++) {
      var body = bodies[b];
      var kind = body.getAttribute("data-size-source");
      var rows = kind === "product" ? (data.PRODUCT_SIZE_ROWS || {})[body.getAttribute("data-product-key")] || [] : data.GUIDE_ROWS;
      var html = "";
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var href = kind === "product" ? "" : (inProducts ? "../" : "") + r.productUrl;
        html +=
          '<tr data-item="' + esc(r.itemId) + '" data-need="' + esc(r.needId) + '">' +
          '<td data-label="包装物品 / 场景">' + esc(r.label) + "</td>" +
          (kind === "product" ? "" : '<td data-label="包装需求">' + esc(r.need) + "</td>") +
          (kind === "product" ? "" : '<td data-label="推荐袋型"><a href="' + esc(href) + '">' + esc(r.productName) + "</a></td>") +
          '<td data-label="推荐尺寸">' + sizeCell(r) + "</td>" +
          '<td data-label="建议材质与厚度">' + esc(r.material) + "</td>" +
          "</tr>";
      }
      var norm = function (h) {
        return h.replace(/\s+/g, " ").replace(/> </g, "><").trim();
      };
      if (norm(body.innerHTML) !== norm(html)) {
        body.innerHTML = html;
        body.setAttribute("data-size-synced", "1");
      } else {
        body.setAttribute("data-size-synced", "match");
      }
    }
  })();

  function validPhone(value) {
    var compact = value.trim().replace(/[\s()（）]/g, "");
    return /^1[3-9]\d{9}$/.test(compact) || /^0\d{2,3}-?\d{7,8}$/.test(compact);
  }

  function setFieldError(input, errorId, text) {
    var err = document.getElementById(errorId);
    if (err) err.textContent = text || "";
    if (!input) return;
    if (text) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
    } else {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
    }
  }

  function showStatus(text, type) {
    if (!statusBox) return;
    statusBox.hidden = false;
    statusBox.className = "form-status" + (type ? " is-" + type : "");
    statusBox.textContent = text;
  }

  function buildWechatText() {
    // 始终以表单当前值为准（用户手动修改后的内容优先）
    var val = function (el) {
      return el ? String(el.value || "").trim() : "";
    };
    var lines = ["博雅包装询价单"];
    lines.push("产品：" + (val(productSelect) || "待推荐"));
    lines.push("用途：" + (val(usageInput) || "待确认"));
    lines.push("采购尺寸：" + (val(sizeInput) || "待确认"));
    lines.push("采购数量：" + (val(quantityInput) || "待确认"));
    lines.push("印刷要求：" + (val(printingSelect) || "待确认"));
    if (materialPref) lines.push("材质偏好：" + materialPref);
    var msg = val(messageBox);
    if (msg) lines.push("补充说明：" + msg);
    var nm = val(nameInput);
    var ph = val(phoneInput);
    if (nm || ph) {
      lines.push("联系方式：" + [nm, ph].filter(Boolean).join(" "));
    }
    lines.push("请协助确认价格、交期及合适的厚度。");
    return lines.join("\n");
  }

  function showWechatSummary() {
    if (!wechatSummaryBox || !wechatSummaryText) return;
    wechatSummaryText.value = buildWechatText();
    wechatSummaryBox.hidden = false;
    if (copyFeedback) copyFeedback.textContent = "";
    wechatSummaryBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function copyTextWithFallback(text, onDone) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          onDone(true);
        })
        .catch(function () {
          fallbackCopy(text, onDone);
        });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      onDone(!!ok);
    } catch (e) {
      onDone(false);
    }
  }

  if (generateWechatBtn) {
    generateWechatBtn.addEventListener("click", function () {
      showWechatSummary();
      showStatus("已为您生成标准微信询价单，请复制下方内容并扫码添加微信发送给业务人员。", "info");
    });
  }

  if (copyWechatBtn && wechatSummaryText) {
    copyWechatBtn.addEventListener("click", function () {
      copyTextWithFallback(wechatSummaryText.value, function (ok) {
        if (copyFeedback) {
          copyFeedback.textContent = ok
            ? "已复制到剪贴板，可直接粘贴到微信发送。"
            : "自动复制受限，请全选上方文本框手动复制。";
        }
      });
    });
  }

  // 一键复制电话按钮（弹窗内或页面内）
  document.addEventListener("click", function (e) {
    var copyPhoneBtn = e.target.closest("[data-copy-phone]");
    if (!copyPhoneBtn) return;
    var phone = copyPhoneBtn.getAttribute("data-copy-phone") || siteCfg.phone;
    copyTextWithFallback(phone, function (ok) {
      var orig = copyPhoneBtn.getAttribute("data-orig-label") || copyPhoneBtn.textContent;
      copyPhoneBtn.setAttribute("data-orig-label", orig);
      copyPhoneBtn.textContent = ok ? "已复制号码 " + phone : phone;
      setTimeout(function () {
        copyPhoneBtn.textContent = orig;
      }, 2200);
    });
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (quoteTabs.length && quoteMode === "wechat") {
        // 微信快速询价模式下按回车：直接生成微信询价单，不校验称呼和电话
        showWechatSummary();
        showStatus("已为您生成微信询价单，请复制下方内容并扫码添加微信发送给业务人员。", "info");
        return;
      }
      var nameVal = nameInput ? nameInput.value.trim() : "";
      var phoneVal = phoneInput ? phoneInput.value.trim() : "";
      var nameErr = nameVal ? "" : "请填写您的称呼。";
      var phoneErr = !phoneVal
        ? "请填写联系电话。"
        : !validPhone(phoneVal)
          ? "请填写有效的 11 位手机号或带区号固定电话。"
          : "";

      setFieldError(nameInput, "name-error", nameErr);
      setFieldError(phoneInput, "phone-error", phoneErr);
      if (nameErr || phoneErr) {
        showStatus("请先完善标红的必填信息后再提交。", "error");
        (nameErr ? nameInput : phoneInput).focus();
        return;
      }

      var ep = getEndpoint();
      if (!ep) {
        showWechatSummary();
        showStatus("当前站点为纯静态部署，尚未接通在线提交接口。已为您自动生成微信询价单，请复制并扫码微信或致电 " + siteCfg.phone + "。", "info");
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
      }
      showStatus("正在提交询价信息，请稍候…", "info");

      var hpInput = form.querySelector('input[name="website"]');
      var payload = {
        name: nameVal,
        phone: phoneVal,
        product: productSelect ? productSelect.value : "",
        usage: usageInput ? usageInput.value.trim() : "",
        size: sizeInput ? sizeInput.value.trim() : "",
        quantity: quantityInput ? quantityInput.value.trim() : "",
        printing: printingSelect ? printingSelect.value : "",
        message: messageBox ? messageBox.value.trim() : "",
        website: hpInput ? hpInput.value : "",
        source: "boya-website",
        page: window.location.pathname + window.location.search,
      };

      fetch(ep, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(function (res) {
          return res
            .json()
            .catch(function () {
              return null;
            })
            .then(function (body) {
              if (res.ok && body && body.ok) {
                showStatus("询价已收到，业务人员将尽快通过您留下的电话联系您。如需加急也可直接扫码微信沟通。", "success");
                form.reset();
                if (wechatSummaryBox) wechatSummaryBox.hidden = true;
              } else {
                var msg =
                  (body && body.error) ||
                  "当前环境暂不支持在线接口直投（如纯静态页面），已为您自动生成微信询价单，请复制后扫码发给我们或致电 " +
                    siteCfg.phone +
                    "。";
                showWechatSummary();
                showStatus(msg, "error");
              }
            });
        })
        .catch(function () {
          showWechatSummary();
          showStatus("网络或接口暂不可用，已为您自动生成微信询价单，请复制后通过微信或电话 " + siteCfg.phone + " 联系我们。", "error");
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.removeAttribute("aria-busy");
          }
        });
    });
  }
})();

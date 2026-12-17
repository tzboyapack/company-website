(function () {
  "use strict";

  var PRODUCTS = {
    opp: "OPP 透明自粘袋",
    zipper: "PE 拉链袋 / 骨条袋",
    fourfinger: "四指冲孔手提袋",
    ziplock: "PE 自封密封袋",
    vacuum: "商用光面真空袋",
    vest: "背心马夹袋",
    courier: "破坏性防水快递袋",
    garment: "防尘挂衣袋",
  };

  var form = document.getElementById("quote-form");
  var productSelect = document.getElementById("product");
  var messageBox = document.getElementById("message");
  var statusBox = document.getElementById("form-status");
  var channelNote = document.getElementById("form-channel");
  var nameInput = document.getElementById("name");
  var phoneInput = document.getElementById("phone");

  function endpoint() {
    var cfg = window.BOYA_QUOTE_CONFIG || {};
    var url = String(cfg.quoteEndpoint || "").trim();
    if (!/^https?:\/\//i.test(url)) return "";
    return url;
  }

  function setProduct(key) {
    if (!productSelect || !PRODUCTS[key]) return;
    productSelect.value = PRODUCTS[key];
  }

  function applyNote(note) {
    if (!messageBox || !note) return;
    if (!messageBox.value.trim() || messageBox.dataset.autofill === "1") {
      messageBox.value = note;
      messageBox.dataset.autofill = "1";
    }
  }

  function readQuery() {
    var params = new URLSearchParams(window.location.search);
    setProduct(params.get("product") || "");
  }

  if (messageBox) {
    messageBox.addEventListener("input", function () {
      messageBox.dataset.autofill = "0";
    });
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest("a[data-product], a[data-note]");
    if (!link) return;
    var key = link.getAttribute("data-product");
    var note = link.getAttribute("data-note");
    var quote = document.getElementById("quote");
    // Subpages link to index.html?product=...#quote — allow normal navigation.
    if (!quote) return;
    event.preventDefault();
    if (key) setProduct(key);
    if (note) applyNote(note);
    if (key) {
      var url = new URL(window.location.href);
      url.searchParams.set("product", key);
      url.hash = "quote";
      history.replaceState(null, "", url);
    } else if (link.hash) {
      history.replaceState(null, "", link.hash);
    }
    quote.scrollIntoView({ behavior: "smooth", block: "start" });
    if (nameInput && !nameInput.value.trim()) nameInput.focus({ preventScroll: true });
  });

  readQuery();

  var configured = endpoint();
  if (channelNote && configured) {
    channelNote.textContent = "填写并提交后，我们会按您留下的电话联系。也可以直接通过页面上的微信联系我们。";
  }

  function showStatus(text) {
    if (!statusBox) return;
    statusBox.hidden = false;
    statusBox.textContent = text;
  }

  function setFieldError(input, errorId, text) {
    var error = document.getElementById(errorId);
    if (error) error.textContent = text || "";
    if (!input) return;
    if (text) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
    } else {
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
    }
  }

  function validPhone(value) {
    var compact = value.trim().replace(/[\s()（）]/g, "");
    return /^1[3-9]\d{9}$/.test(compact) || /^0\d{2,3}-?\d{7,8}$/.test(compact);
  }

  function validate() {
    var name = nameInput ? nameInput.value.trim() : "";
    var phone = phoneInput ? phoneInput.value.trim() : "";
    var nameError = "";
    var phoneError = "";
    if (!name) nameError = "请填写称呼。";
    else if (name.length > 40) nameError = "称呼请控制在 40 个字以内。";
    if (!phone) phoneError = "请填写联系电话。";
    else if (!validPhone(phone)) phoneError = "请填写有效的手机号或带区号的固定电话。";
    setFieldError(nameInput, "name-error", nameError);
    setFieldError(phoneInput, "phone-error", phoneError);
    return !nameError && !phoneError;
  }

  function payload() {
    function val(id) {
      var el = document.getElementById(id);
      return el ? el.value.trim() : "";
    }
    return {
      name: val("name"),
      phone: val("phone"),
      product: val("product"),
      size: val("size"),
      quantity: val("quantity"),
      message: val("message"),
      source: "boya-website",
    };
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) {
        showStatus("请先补全称呼和联系电话。");
        var firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      var url = endpoint();
      if (!url) {
        showStatus("在线提交尚未开通，这次没有提交出去。请通过页面上的电话或微信联系我们。");
        return;
      }
      var button = form.querySelector("[type='submit']");
      if (button) button.disabled = true;
      showStatus("正在提交，请稍候。");
      fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload()),
      })
        .then(function (res) {
          if (res.ok) {
            showStatus("我们已收到您的询价，会按留下的电话联系。也可以直接通过页面上的微信联系我们。");
          } else {
            showStatus("这次没有提交出去。请通过页面上的电话或微信联系我们。");
          }
        })
        .catch(function () {
          showStatus("这次没有提交出去。请通过页面上的电话或微信联系我们。");
        })
        .then(function () {
          if (button) button.disabled = false;
        });
    });
  }

  var searchInput = document.getElementById("product-search-input");
  var searchEmpty = document.getElementById("search-empty");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".pcard"));

  function filterProducts() {
    if (!searchInput) return;
    var query = searchInput.value.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var haystack = (card.getAttribute("data-name") || "").toLowerCase();
      var match = !query || haystack.indexOf(query) !== -1;
      card.classList.toggle("is-hidden", !match);
      if (match) visible += 1;
    });
    if (searchEmpty) searchEmpty.classList.toggle("is-hidden", visible !== 0 || !query);
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
    function focusSearch() {
      if (window.location.hash === "#product-search") searchInput.focus();
    }
    window.addEventListener("hashchange", focusSearch);
    focusSearch();
  }

  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (nav && navToggle) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) navToggle.checked = false;
    });
  }

  var bar = document.querySelector(".mobile-bar");
  var quote = document.getElementById("quote");
  var barFrame = 0;

  function syncQuoteBar() {
    barFrame = 0;
    if (!bar || !quote) return;
    if (!window.matchMedia("(max-width: 800px)").matches) {
      bar.classList.remove("is-hidden");
      document.body.classList.remove("quote-open");
      return;
    }
    var rect = quote.getBoundingClientRect();
    var vh = window.innerHeight || 800;
    var onQuote = rect.top < vh * 0.62 && rect.bottom > vh * 0.28;
    bar.classList.toggle("is-hidden", onQuote);
    document.body.classList.toggle("quote-open", onQuote);
  }

  function requestBarSync() {
    if (barFrame) return;
    barFrame = window.requestAnimationFrame(syncQuoteBar);
  }

  window.addEventListener("scroll", requestBarSync, { passive: true });
  window.addEventListener("resize", requestBarSync);
  window.addEventListener("hashchange", requestBarSync);
  syncQuoteBar();
})();

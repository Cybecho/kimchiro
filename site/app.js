(() => {
  "use strict";
  const config = window.KIMCHIRO_CONFIG || {};
  const form = document.querySelector("#reservation-form");
  const title = document.querySelector("#hero-title");
  const params = new URLSearchParams(location.search);
  const campaign = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = params.get(key);
    if (/^[a-z][a-z0-9_-]{0,47}$/i.test(value || "")) campaign[key] = value;
  }

  let variant = "default";
  let variantLocked = false;
  let analytics;
  let pending = [];
  function track(name, details = {}) {
    const properties = { ...campaign, variant, ...details };
    if (analytics) analytics.capture(name, properties);
    else if (config.posthogToken && pending.length < 25) pending.push([name, properties]);
  }

  // 1. 사전예약 폼 (index.html 전용 — 서브페이지에서도 안전하게 분기)
  if (form) {
    const input = form.elements.contact;
    const button = document.querySelector("#submit-reservation");
    const btnGifWrap = button ? button.querySelector(".btn-gif-wrap") : null;
    const btnStatusText = button ? button.querySelector(".btn-status-text") : null;
    const status = document.querySelector("#form-status");

    function setSubmitVisual(statusText) {
      if (!button) return;
      if (btnGifWrap && btnStatusText) {
        if (statusText) {
          btnGifWrap.hidden = true;
          btnStatusText.hidden = false;
          btnStatusText.textContent = statusText;
          button.classList.add("is-status-mode");
        } else {
          btnGifWrap.hidden = false;
          btnStatusText.hidden = true;
          btnStatusText.textContent = "";
          button.classList.remove("is-status-mode");
        }
      } else {
        button.textContent = statusText || "★ 무료 사전예약 접수하기";
      }
    }

    const drafts = { email: "", phone: "" };
    let method = "email";
    let sending = false;
    function switchMethod(next) {
      drafts[method] = input.value;
      method = next;
      const byPhone = method === "phone";
      input.type = byPhone ? "tel" : "email";
      input.autocomplete = byPhone ? "tel" : "email";
      input.placeholder = byPhone
        ? "여기에 휴대전화 번호를 입력하세요 (010-1234-5678)"
        : "여기에 이메일을 입력하세요 (name@example.com)";
      input.value = drafts[method];
      input.setCustomValidity("");
      const label = document.querySelector("#contact-label");
      if (label) label.textContent = byPhone ? "휴대전화 번호" : "이메일 주소";
      if (status) status.textContent = "";
    }
    form.elements.method.forEach(radio => {
      radio.addEventListener("change", () => switchMethod(radio.value));
    });
    if (form.elements.method.value === "phone") switchMethod("phone");
    input.addEventListener("input", () => input.setCustomValidity(""));
    form.addEventListener("focusin", () => { variantLocked = true; });

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (sending) return;
      const contact = method === "phone" ? input.value.replace(/[\s().-]/g, "") : input.value.trim();
      if (method === "phone" && !/^(?:010\d{8}|01[16789]\d{7,8}|\+[1-9]\d{7,14})$/.test(contact)) {
        input.setCustomValidity("010-1234-5678 또는 국가번호가 포함된 휴대전화 번호를 입력해 주세요.");
        input.reportValidity();
        return;
      }
      if (!form.reportValidity() || form.elements._honey.value) return;
      const fields = Object.fromEntries(new FormData(form));
      fields.contact = contact;
      fields.method = method;
      fields.variant = variant;
      Object.assign(fields, campaign);
      sending = true;
      const controls = [...form.querySelectorAll("input, button")];
      controls.forEach(el => { el.disabled = true; });
      setSubmitVisual("사전예약 접수 중…");
      status.textContent = "";
      track("waitlist_click", { position: "form" });
      const timeout = new AbortController();
      const timer = setTimeout(() => timeout.abort(), 20000);
      let accepted = false;
      try {
        const endpoint = form.action.replace("https://formsubmit.co/", "https://formsubmit.co/ajax/");
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          credentials: "omit",
          body: JSON.stringify(fields),
          signal: timeout.signal,
        });
        const result = await response.json();
        if (!response.ok || ![true, "true"].includes(result?.success)) {
          if (/activat/i.test(result?.message || "")) {
            status.textContent = "접수 서비스가 운영자의 수신 인증을 기다리고 있어요. 문의·취소 링크에서 접수 여부를 확인해 주세요.";
            return;
          }
          throw new Error("Unconfirmed submission");
        }
        accepted = true;
        input.value = drafts.email = drafts.phone = "";
        setSubmitVisual("★ 사전예약 접수 완료 ★");
        status.textContent = "사전예약을 받았어요. 첫 구독 소식을 남겨주신 연락처로 알려드릴게요.";
        track("waitlist_submitted");
      } catch {
        status.textContent = "접수 결과를 확인하지 못했어요. 입력한 연락처는 그대로 두었으니 다시 시도하거나 아래 문의·취소로 확인해 주세요.";
      } finally {
        clearTimeout(timer);
        sending = false;
        if (!accepted) {
          controls.forEach(el => { el.disabled = false; });
          setSubmitVisual("");
        }
      }
    });
  }

  // 2. CTA 클릭 추적
  for (const link of document.querySelectorAll("[data-waitlist-cta]")) {
    link.addEventListener("click", () => {
      variantLocked = true;
      track("reservation_section_click", { position: link.dataset.position });
    });
  }

  // 3. 집안·장인 도슨트 탭 전환
  const docentTabs = [...document.querySelectorAll("[data-docent-tab]")];
  const docentPanels = [...document.querySelectorAll("[data-docent-panel]")];
  function selectDocent(id, byUser = false) {
    for (const tab of docentTabs) {
      const active = tab.dataset.docentTab === id;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    }
    for (const panel of docentPanels) {
      const active = panel.dataset.docentPanel === id;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    }
    if (byUser) track("docent_card_view", { card: id });
  }
  for (const tab of docentTabs) {
    tab.addEventListener("click", () => selectDocent(tab.dataset.docentTab, true));
  }
  for (const jump of document.querySelectorAll("[data-jump-docent]")) {
    jump.addEventListener("click", () => selectDocent(jump.dataset.jumpDocent, true));
  }

  // 4. 깍두기 반장 연재만화 보기 모드 전환 (banjang.html 전용)
  const comicEpisodes = [...document.querySelectorAll("[data-comic-ep]")];
  const modeAllBtn = document.querySelector("#mode-all-btn");
  const modeSingleBtn = document.querySelector("#mode-single-btn");
  if (comicEpisodes.length && modeAllBtn && modeSingleBtn) {
    let comicMode = "all";
    let currentEp = 1;

    function renderComics() {
      modeAllBtn.classList.toggle("is-active", comicMode === "all");
      modeSingleBtn.classList.toggle("is-active", comicMode === "single");
      for (const ep of comicEpisodes) {
        const num = Number(ep.dataset.comicEp);
        ep.hidden = comicMode === "single" && num !== currentEp;
      }
    }

    modeAllBtn.addEventListener("click", () => {
      comicMode = "all";
      renderComics();
    });
    modeSingleBtn.addEventListener("click", () => {
      comicMode = "single";
      renderComics();
    });

    for (const jump of document.querySelectorAll("[data-ep-jump]")) {
      jump.addEventListener("click", event => {
        const targetNum = Number(jump.dataset.epJump);
        if (comicMode === "single") {
          event.preventDefault();
          currentEp = targetNum;
          renderComics();
          const targetEl = document.querySelector(`#ep-0${targetNum}`);
          if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    for (const navBtn of document.querySelectorAll("[data-ep-step]")) {
      navBtn.addEventListener("click", () => {
        const nextNum = Number(navBtn.dataset.epStep);
        if (nextNum < 1 || nextNum > comicEpisodes.length) return;
        currentEp = nextNum;
        if (comicMode === "single") renderComics();
        const targetEl = document.querySelector(`#ep-0${nextNum}`);
        if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  // 5. 즐겨찾기 안내
  const bookmarkBtn = document.querySelector("#bookmark-btn");
  if (bookmarkBtn) {
    bookmarkBtn.addEventListener("click", () => {
      alert("Ctrl+D (Mac은 Cmd+D)를 눌러 '김치로'를 즐겨찾기에 추가해 주세요!");
    });
  }

  // 6. 스크롤 끝 감지 & PostHog 분석
  function whenVisible(element, callback) {
    if (!element || !("IntersectionObserver" in window)) return false;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        callback();
      }
    });
    observer.observe(element);
    return true;
  }
  whenVisible(document.querySelector("#story-end"), () => track("story_end_view"));

  async function startAnalytics() {
    if (!/^phc_[A-Za-z0-9_-]+$/.test(config.posthogToken || "")) return;
    if (!["https://us.i.posthog.com", "https://eu.i.posthog.com"].includes(config.posthogHost)) return;
    try {
      const { default: sdk } = await import("https://cdn.jsdelivr.net/npm/posthog-js@1.457.11/dist/module.js");
      analytics = sdk.init(config.posthogToken, {
        api_host: config.posthogHost,
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: false,
        capture_performance: false,
        disable_session_recording: true,
        disable_surveys: true,
        disable_heatmaps: true,
        disable_external_dependency_loading: true,
        disable_geoip: true,
        save_campaign_params: false,
        save_referrer: false,
        person_profiles: "never",
        persistence: "localStorage",
        property_denylist: ["$current_url", "$referrer", "$initial_referrer", "$initial_current_url"],
      });
      analytics.capture("landing_view", { ...campaign, page: location.pathname.split("/").pop() || "index.html" });
      for (const [name, properties] of pending) analytics.capture(name, properties);
      pending = [];
      if (config.experimentEnabled && form && title) {
        analytics.onFeatureFlags(() => {
          if (variantLocked || variant !== "default") return;
          const key = "kimchiro-hero";
          const value = analytics.getFeatureFlag(key, { send_event: false });
          if (!["control", "test"].includes(value)) return;
          variant = value;
          if (value === "test") title.textContent = "우리 집 입맛에 맞는 김치 구독, 사전예약하세요.";
          analytics.getFeatureFlag(key);
        });
      }
    } catch {
      // The signup form works independently when analytics is blocked.
    }
  }
  startAnalytics();
})();

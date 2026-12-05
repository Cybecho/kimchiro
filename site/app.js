(() => {
  "use strict";
  const config = window.KIMCHIRO_CONFIG;
  const formId = /^[a-zA-Z0-9]+$/.test(config.tallyFormId) ? config.tallyFormId : "";
  const mount = document.querySelector("#form-mount");
  const status = document.querySelector("#form-status");
  const title = document.querySelector("#hero-title");
  const tallyOrigin = "https://tally.so";
  const params = new URLSearchParams(location.search);
  const campaign = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = params.get(key);
    if (/^[a-z][a-z0-9_-]{0,47}$/i.test(value || "")) campaign[key] = value;
  }

  let variant = "default";
  let variantLocked = false;
  let analytics;
  let frame;
  let pending = [];
  const trackedSubmissions = new Set();
  function track(name, details = {}) {
    const properties = { ...campaign, variant, ...details };
    if (analytics) analytics.capture(name, properties);
    else if (config.posthogToken && pending.length < 25) pending.push([name, properties]);
  }

  function openForm() {
    variantLocked = true;
    if (!formId || frame) return;
    const fields = { ...campaign, variant };
    const formUrl = new URL("/r/" + formId, tallyOrigin);
    formUrl.search = new URLSearchParams(fields);
    const direct = document.createElement("a");
    direct.href = formUrl.href;
    direct.target = "_blank";
    direct.rel = "noopener noreferrer";
    direct.textContent = "신청 폼을 새 창에서 열기";
    const embedUrl = new URL("/embed/" + formId, tallyOrigin);
    embedUrl.search = new URLSearchParams({ ...fields, hideTitle: "1", transparentBackground: "1", alignLeft: "1" });
    frame = document.createElement("iframe");
    frame.title = "김치로 첫 맛보기 팩 출시 알림 신청";
    frame.src = embedUrl.href;
    frame.height = "480";
    frame.referrerPolicy = "no-referrer";
    status.replaceChildren(direct);
    mount.append(frame);
  }

  window.addEventListener("message", event => {
    if (!frame || event.source !== frame.contentWindow || event.origin !== tallyOrigin) return;
    let message = event.data;
    if (typeof message === "string") {
      try { message = JSON.parse(message); } catch { return; }
    }
    if (message?.event !== "Tally.FormSubmitted") return;
    const payload = message.payload;
    if (payload?.formId !== formId || typeof payload.id !== "string" || !payload.id || trackedSubmissions.has(payload.id)) return;
    trackedSubmissions.add(payload.id);
    track("waitlist_submitted");
    status.textContent = "신청을 받았습니다. 첫 맛보기 팩이 출시되면 이메일로 알려드릴게요.";
  });

  for (const link of document.querySelectorAll("[data-waitlist-cta]")) {
    link.addEventListener("click", () => {
      variantLocked = true;
      track("waitlist_click", { position: link.dataset.position });
      openForm();
    });
  }

  function whenVisible(element, callback) {
    if (!("IntersectionObserver" in window)) return false;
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
  if (formId) {
    if (!whenVisible(mount.parentElement, openForm)) openForm();
  } else {
    document.querySelector("#intake-note").hidden = false;
    status.textContent = "출시 알림 접수를 준비하고 있어요. 신청이 열리면 여기에서 이메일을 남길 수 있어요.";
  }

  async function startAnalytics() {
    if (!/^phc_[A-Za-z0-9_-]+$/.test(config.posthogToken)) return;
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
      analytics.capture("landing_view", campaign);
      for (const [name, properties] of pending) analytics.capture(name, properties);
      pending = [];
      if (config.experimentEnabled) {
        analytics.onFeatureFlags(() => {
          if (variantLocked || variant !== "default") return;
          const key = "kimchiro-hero";
          const value = analytics.getFeatureFlag(key, { send_event: false });
          if (!["control", "test"].includes(value)) return;
          variant = value;
          if (value === "test") title.textContent = "세 가지 김치 중 우리 집 입맛은 어느 쪽일까요?";
          analytics.getFeatureFlag(key);
        });
      }
    } catch {
      // The signup form works independently when analytics is blocked.
    }
  }
  startAnalytics();
})();

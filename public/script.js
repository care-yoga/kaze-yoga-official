/* ==========================================================================
   風ヨガサークル — Site Configuration & Interactive Behavior
   ★ 予約フォームURLやSNSリンクは下の SITE_CONFIG を書き換えるだけで全体に反映されます
   ========================================================================== */

const SITE_CONFIG = {
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScMIp1x5kDkqWTpMVJ7sx6IG5DS_doermaF00aTzo5A-Cj87g/viewform?usp=header",
  instagramUrl: "https://www.instagram.com/kaze_yoga_kokokara_care/",
  lineUrl: "https://lin.ee/V7MaR1PV",
  lineId: "@093euttd",
  googleMeetIosUrl: "https://apps.apple.com/jp/app/google-meet/id1096918571",
  googleMeetAndroidUrl: "https://play.google.com/store/apps/details?id=com.google.android.apps.tachyon&hl=ja",
  scheduleSummary: "毎月 第1・第3金曜日（月1〜2回） 19:00〜20:00",
  feeText: "1回 300円（都度払い・当日現金）",
  venueName: "東神楽町ふれあい交流館",
  venueAddress: "北海道上川郡東神楽町ひじり野北1条1丁目1−3"
};

/* 2025年12月〜2026年12月 全21回・参加者有効回答74件より（個人特定リスク除去済） */
const SURVEY_VOICES = [
  {
    category: "リラックス・睡眠",
    attr: "初回参加",
    text: "サウナ後のような「ととのい感」を感じました。とても良かったので是非継続したいと思っています。"
  },
  {
    category: "冷え・温まり",
    attr: "継続参加",
    text: "呼吸が深くなり、冷え性ですが手足が温かくなって帰ることができます。いつも心地よい時間です。"
  },
  {
    category: "声・誘導",
    attr: "継続参加",
    text: "穏やかな話し方なので身構えることなく話がすっと入ってきます。具体的に意識する体の部位を示してくれ、体や心のほぐし方の説明も自然に心に染みこみます。"
  },
  {
    category: "肩・首・腰",
    attr: "継続参加",
    text: "終わった後、背中の重だるい感じが楽になりました。背骨が伸びたような感じと、呼吸が楽になっていました！"
  },
  {
    category: "リラックス・睡眠",
    attr: "初回参加",
    text: "仕事で疲れ切っていて行くのを迷っていましたが、とてもゆったりできる時間を過ごせて気持ちもスッキリしました。"
  },
  {
    category: "初心者・安心",
    attr: "継続参加",
    text: "座布団を使ったヨガは膝の負担が軽減されて、高齢の方にも安心できる方法だと新たな発見でした。"
  },
  {
    category: "リラックス・睡眠",
    attr: "継続参加",
    text: "びっくりするほど深く眠れました。"
  },
  {
    category: "冷え・温まり",
    attr: "継続参加",
    text: "太陽礼拝で血流が良くなったのかじわりと発汗もあり、いつも足が冷たいのですが終わった後血行が良くなり足先が赤く温かく感じ感動しています。"
  },
  {
    category: "肩・首・腰",
    attr: "継続参加",
    text: "帰って空を見上げた時、いつもより楽に上を向けました。お陰でキレイな星が沢山見れて心地よいです。"
  },
  {
    category: "声・誘導",
    attr: "継続参加",
    text: "先生の声のガイドがいつも心地よいです。ゆっくり丁寧な呼吸や身体に集中するガイドが癒されます。"
  },
  {
    category: "リラックス・睡眠",
    attr: "継続参加",
    text: "1人で動画を見ながら取り組むより、集中してできるのでより効果を感じました。呼吸を意識できるのがとてもよいです。"
  },
  {
    category: "初心者・安心",
    attr: "初回参加",
    text: "ブロックを利用するのでやりやすかったです。柔軟ができて良かったです。"
  },
  {
    category: "肩・首・腰",
    attr: "継続参加",
    text: "呼吸が深まり、腰痛も楽になりました。誘導も心地よく、いつも楽しみに参加させてもらっています。"
  },
  {
    category: "冷え・温まり",
    attr: "継続参加",
    text: "身体が芯から温まる感じがあり、軽くなりました。いつも心地よい時間をありがとうございます。"
  },
  {
    category: "声・誘導",
    attr: "継続参加",
    text: "意識を向ける場所を声がけしてくれることで、姿勢が変わりました。"
  },
  {
    category: "初心者・安心",
    attr: "初期参加",
    text: "初心者の私でも無理なくできました。とても丁寧なご指導ありがとうございました。"
  },
  {
    category: "リラックス・睡眠",
    attr: "継続参加",
    text: "普段、無意識に体の力が入ってしまうタイプで色々不調が出てしまいますが、ヨガにより心身ともにリラックスできて体が軽くなり、とても貴重な時間です。"
  },
  {
    category: "肩・首・腰",
    attr: "継続参加",
    text: "数日腰痛がありましたが軽減され、翌朝は呼吸が深くなっているのを感じました。"
  }
];

const LEGAL_CONTENT = {
  privacy: {
    title: "プライバシーポリシー",
    html: `
      <p>風ヨガサークル（以下、「当サークル」）は、参加者の皆様の個人情報を適切に保護するため、以下のプライバシーポリシーを定めています。</p>
      <h4>1. 個人情報の収集</h4>
      <p>当サークルは、レッスンの予約やお問い合わせの際に、氏名、メールアドレス、電話番号等の個人情報を収集いたします。</p>
      <h4>2. 個人情報の利用目的</h4>
      <p>収集した個人情報は、レッスンの予約管理、緊急時の連絡、活動スケジュールの案内にのみ利用します。</p>
      <h4>3. アンケート内容の取り扱い</h4>
      <p>レッスン後アンケートにご協力いただいた内容は、事前にご了承をいただいた範囲において、個人を特定できない形に加工したうえでホームページや広報案内に活用させていただく場合があります。</p>
    `
  },
  terms: {
    title: "利用規約（サークルルール）",
    html: `
      <p>皆様が心地よくサークルに参加いただくためのルールです。ご予約前にご確認ください。</p>
      <h4>予約と参加費のお支払い</h4>
      <p>対面レッスンは事前予約制です。Googleフォームよりお申し込みください。参加費（300円）は、<strong>当日現地にて現金でお支払い</strong>いただきます。お釣りのないようご用意いただけると助かります。</p>
      <p>公式LINE登録者限定のオンラインレッスン（Google Meet・不定期開催）は、事前申込不要・現在は無料で実施しています。開催日程や参加URLは公式LINEにてご案内します。なお、<strong>オンラインレッスンへのご参加（入室）をもって、本利用規約および免責事項に同意されたものとみなします。</strong></p>
      <h4>オンラインレッスンの通信料・環境について</h4>
      <p>Google Meetアプリは無料でご利用いただけますが、アプリのダウンロードおよびレッスン受講時に発生するデータ通信料は参加者様のご負担となります。Wi-Fi環境でのご参加をおすすめします。</p>
      <h4>キャンセルについて</h4>
      <p>キャンセル料は発生しませんが、準備の都合上、欠席が判明した時点で速やかにご連絡をお願いいたします。</p>
      <h4>禁止事項</h4>
      <ul>
        <li>他の参加者への迷惑行為、プライバシーを侵害する行為</li>
        <li>宗教、ネットワークビジネス、他団体への勧誘行為</li>
        <li>許可なくレッスン内容を撮影・録音・配信する行為</li>
      </ul>
    `
  },
  disclaimer: {
    title: "免責事項・大切なお知らせ",
    html: `
      <h4>運営形態について</h4>
      <p>本サークルは、営利を目的としない個人運営のヨガサークルです。</p>
      <h4>医療行為ではありません</h4>
      <p>当サークルで行うヨガは、医療行為・治療・診断を目的としたものではありません。持病をお持ちの方、妊娠中の方、体調に不安のある方は、事前に医師へご相談のうえ、ご自身の判断でご参加ください。</p>
      <h4>安全・免責について</h4>
      <p>レッスン中およびレッスン前後に生じたケガ・体調不良・事故等については、当サークルでは一切の責任を負いかねます。無理のない範囲で、ご自身の体調と相談しながらご参加ください。</p>
      <h4>オンラインレッスン固有のご注意と免責</h4>
      <p>公式LINE限定のオンラインレッスンは事前のお申し込みを設けておらず、カメラオフでのご参加も可能なため、講師側で事前の持病・身体的リスクの確認や、画面越しでの姿勢確認・個別対応を行うことができません。</p>
      <p>そのため、周囲の安全確保（家具への接触や転倒の防止等）および体調管理はすべて<strong>参加者ご自身の責任</strong>にて行っていただき、少しでも痛みや違和感がある場合は直ちに中止・休憩してください。オンラインレッスン中・前後に生じたケガ・体調不良・器物破損・通信トラブル等について当サークルは責任を負いかねます。オンラインレッスンへのご参加（入室）をもって、上記の内容に同意いただいたものとみなします。</p>
    `
  },
  law: {
    title: "運営者情報（特定商取引法に基づく表記）",
    html: `
      <p>※当サークルは非営利の個人運営サークルですが、透明性確保のため以下を明記します。</p>
      <table>
        <tbody>
          <tr><th>運営団体名</th><td>風ヨガサークル</td></tr>
          <tr><th>代表者</th><td>KAZUKI</td></tr>
          <tr><th>活動場所</th><td>北海道上川郡東神楽町（東神楽町ふれあい交流館内）／オンライン（Google Meet・不定期）</td></tr>
          <tr><th>参加費</th><td>対面：1回 300円（当日、現地にて現金払い）／公式LINE限定オンライン：現在無料</td></tr>
          <tr><th>キャンセル料</th><td>無料（欠席の際は事前にご連絡ください）</td></tr>
        </tbody>
      </table>
    `
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Bind dynamic config URLs
  document.querySelectorAll("[data-form-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.googleFormUrl);
  });
  document.querySelectorAll("[data-instagram-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.instagramUrl);
  });
  document.querySelectorAll("[data-line-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.lineUrl);
  });
  document.querySelectorAll("[data-meet-ios-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.googleMeetIosUrl);
  });
  document.querySelectorAll("[data-meet-android-link]").forEach((el) => {
    el.setAttribute("href", SITE_CONFIG.googleMeetAndroidUrl);
  });
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Sticky header state
  const header = document.getElementById("site-header");
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  // 3. Mobile navigation drawer
  const navToggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");

  const setDrawer = (open) => {
    if (!drawer || !navToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  navToggle?.addEventListener("click", () => setDrawer(true));
  drawerClose?.addEventListener("click", () => setDrawer(false));
  drawer?.addEventListener("click", (e) => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  // 4. Scroll reveal & animated survey bars
  const revealEls = document.querySelectorAll(".reveal");
  const barFills = document.querySelectorAll(".bar-fill[data-width]");

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const barObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.width = el.getAttribute("data-width") || "0%";
            barObs.unobserve(el);
          }
        });
      },
      { threshold: 0.25 }
    );
    barFills.forEach((el) => barObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    barFills.forEach((el) => {
      el.style.width = el.getAttribute("data-width") || "0%";
    });
  }

  // 5. Filterable participant voices
  const tabsWrap = document.getElementById("voice-tabs");
  const voicesGrid = document.getElementById("voices-grid");
  const moreBtn = document.getElementById("voices-more-btn");

  const categories = ["すべて", "リラックス・睡眠", "冷え・温まり", "肩・首・腰", "声・誘導", "初心者・安心"];
  let currentCategory = "すべて";
  let showAllInDefault = false;

  const renderVoices = () => {
    if (!voicesGrid || !tabsWrap) return;

    tabsWrap.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          role="tab"
          aria-selected="${cat === currentCategory}"
          class="voice-tab${cat === currentCategory ? " is-active" : ""}"
          data-voice-cat="${cat}"
        >${cat}</button>
      `
      )
      .join("");

    tabsWrap.querySelectorAll(".voice-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCategory = btn.getAttribute("data-voice-cat") || "すべて";
        showAllInDefault = false;
        renderVoices();
      });
    });

    const filtered =
      currentCategory === "すべて"
        ? SURVEY_VOICES
        : SURVEY_VOICES.filter((v) => v.category === currentCategory);

    const visible =
      currentCategory === "すべて" && !showAllInDefault
        ? filtered.slice(0, 6)
        : filtered;

    voicesGrid.innerHTML = visible
      .map(
        (v) => `
        <article class="voice-card">
          <p class="voice-quote">「${v.text}」</p>
          <footer class="voice-footer">
            <span class="voice-cat">${v.category}</span>
            <span class="voice-attr">${v.attr}</span>
          </footer>
        </article>
      `
      )
      .join("");

    if (moreBtn) {
      const needsToggle = currentCategory === "すべて" && filtered.length > 6;
      moreBtn.hidden = !needsToggle;
      moreBtn.textContent = showAllInDefault
        ? "表示をたたむ"
        : `すべての声を見る（全${filtered.length}件）`;
    }
  };

  moreBtn?.addEventListener("click", () => {
    showAllInDefault = !showAllInDefault;
    renderVoices();
  });

  renderVoices();

  // 6. FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const willOpen = !item.classList.contains("is-open");
      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  });

  // 7. Legal Modal
  const modalBackdrop = document.getElementById("legal-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  let lastTrigger = null;

  const openModal = (key, triggerEl) => {
    const data = LEGAL_CONTENT[key];
    if (!data || !modalBackdrop || !modalTitle || !modalBody) return;
    lastTrigger = triggerEl;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalBackdrop.querySelector("[data-modal-close]")?.focus();
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastTrigger?.focus();
  };

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-legal"), btn);
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modalBackdrop?.classList.contains("is-open")) closeModal();
      if (drawer?.classList.contains("is-open")) setDrawer(false);
    }
  });
});

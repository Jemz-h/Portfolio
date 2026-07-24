// ═══════════════════════════════════════════════════════════════════════════
// I18N — language dictionary + nav dropdown switcher
// Swaps textContent (or innerHTML for the one key with inline markup) on
// every [data-i18n] element. No persistence beyond the current tab session.
// ═══════════════════════════════════════════════════════════════════════════
(function () {
  const HTML_KEYS = new Set(["hero.bio"]); // keys whose value contains markup

  const I18N = {
    en: {
      "nav.about": "About", "nav.projects": "Projects", "nav.skills": "Skills", "nav.contact": "Contact",
      "hero.eyebrow": "Hello, world. I'm",
      "hero.bio": "A web developer specializing in <span style=\"color:var(--neon);\">WordPress</span> and <span style=\"color:var(--neon);\">Shopify</span> builds — from custom themes and plugins to full online stores — plus general full-stack development when a project calls for it. I care about clean code, elegant interfaces, and shipping things that actually work.",
      "hero.ctaBtn": "SEE HOW I WORK ▶",
      "hero.role": "WordPress & Shopify Developer",
      "hero.class": "CLASS", "hero.classVal": "Web & E-Commerce Dev",
      "hero.exp": "EXP", "hero.expVal": "X Years",
      "hero.base": "BASE", "hero.baseVal": "Quezon City, Philippines",
      "hero.status": "STATUS", "hero.statusVal": "● Open to Work",
      "hero.contactBtn": "CONTACT",
      "how.label": "how i work",
      "how.step1Title": "Discovery & Scope",
      "how.step1Desc": "We talk through what you need — store, theme, plugin, or custom build — and I scope the work clearly before anything starts.",
      "how.step2Title": "Build & Iterate",
      "how.step2Desc": "I build in focused milestones with regular check-ins, so you see progress early and can steer before it's locked in.",
      "how.step3Title": "Launch & Support",
      "how.step3Desc": "I test, deploy, and stay on for fixes and tweaks after launch — your site doesn't become someone else's problem.",
      "testimonial.quote": "Jeremiah took a messy WooCommerce setup and turned it into something fast and easy to manage. Clear communication the whole way through.",
      "testimonial.name": "Client Name", "testimonial.role": "Store Owner",
      "portfolio.label": "projects",
      "portfolio.viewSite": "VISIT SITE ↗",
      "portfolio.p1Tag": "WordPress · B2B Wholesale",
      "portfolio.p1Desc": "Wholesale storefront for custom-branded and retail-ready eyewear accessories, serving optometry practices across Australia and New Zealand.",
      "portfolio.p2Tag": "WordPress · E-Commerce",
      "portfolio.p2Desc": "WordPress store for magnifiers, microscopes, and low-vision aids, with a catalogue of 250+ products and shop-by-need browsing.",
      "portfolio.p3Tag": "WordPress · DTC",
      "portfolio.p3Desc": "DTC WordPress storefront for a natural, DEET-free insect repellent brand — wristbands, sprays, and roll-ons made in France.",
      "about.label": "about",
      "about.p1": "I help businesses launch and grow on WordPress and Shopify — custom themes, plugin builds, store setups, speed and SEO fixes, and migrations between platforms. If it runs on WordPress or Shopify, I can build it, fix it, or make it faster.",
      "about.p2": "Beyond that, I'm a general web developer comfortable across the stack — custom web apps, APIs, and integrations — for projects that need something WordPress or Shopify alone can't cover.",
      "about.p3": "I've worked with startups, agencies, and solo store owners — and I bring the same level of care to each engagement, big or small.",
      "about.achieveLabel": "ACHIEVEMENTS UNLOCKED",
      "about.achieve1": "Shipped X WordPress & Shopify sites",
      "about.achieve2": "Built and launched X online stores",
      "about.achieve3": "Worked with clients in X countries",
      "about.achieve4": "Improved site speed/SEO on X projects",
      "about.achieve5": "Open source contributor",
      "skills.label": "skills", "skills.cat2": "Shopify & E-Commerce", "skills.cat3": "General Web Dev",
      "timeline.label": "experience",
      "timeline.role1": "Senior WordPress / Shopify Developer", "timeline.place1": "Company Name · Full-time",
      "timeline.desc1": "Brief description of your role and what you built or achieved.",
      "timeline.role2": "Web Developer", "timeline.place2": "Company Name · Full-time",
      "timeline.desc2": "Brief description of your role and what you built or achieved.",
      "timeline.role3": "Junior Developer", "timeline.place3": "Company Name · Internship",
      "timeline.desc3": "Brief description of your internship and what you learned.",
      "timeline.role4": "B.S. Computer Science", "timeline.place4": "University Name",
      "timeline.desc4": "Graduated with honors. Major in [field]. Minor in [field].",
      "contact.label": "contact",
      "contact.heading": "Need a WordPress or Shopify site built?",
      "contact.sub": "Open to freelance projects, full-time roles, and general web development work too.",
      "contact.github": "GitHub ↗", "contact.linkedin": "LinkedIn ↗",
      "footer.built": "Built by Jeremiah Villaret · 2026", "footer.pressStart": "[ PRESS START ]",
    },

    fil: {
      "nav.about": "Tungkol", "nav.projects": "Mga Proyekto", "nav.skills": "Kasanayan", "nav.contact": "Kontak",
      "hero.eyebrow": "Kumusta, mundo. Ako si",
      "hero.bio": "Web developer na dalubhasa sa <span style=\"color:var(--neon);\">WordPress</span> at <span style=\"color:var(--neon);\">Shopify</span> builds — mula sa custom na themes at plugins hanggang sa kumpletong online stores — kasama ang general full-stack development kapag kinakailangan ng proyekto. Mahalaga sa akin ang malinis na code, magandang interface, at paghahatid ng mga gawang talagang gumagana.",
      "hero.ctaBtn": "TINGNAN PARAAN NG TRABAHO ▶",
      "hero.role": "WordPress at Shopify Developer",
      "hero.class": "URI", "hero.classVal": "Web at E-Commerce Dev",
      "hero.exp": "KARANASAN", "hero.expVal": "X Taon",
      "hero.base": "LOKASYON", "hero.baseVal": "Lungsod Quezon, Pilipinas",
      "hero.status": "KATAYUAN", "hero.statusVal": "● Bukas para sa Trabaho",
      "hero.contactBtn": "KONTAKIN",
      "how.label": "paraan ng trabaho",
      "how.step1Title": "Pagsusuri at Saklaw",
      "how.step1Desc": "Pag-uusapan natin ang iyong kailangan — tindahan, tema, plugin, o custom build — at malinaw kong tatakdaan ang saklaw ng trabaho bago magsimula.",
      "how.step2Title": "Pagbuo at Pag-improve",
      "how.step2Desc": "Gagawin ko ito sa mga milestone na may regular na check-in, para makita mo agad ang progreso at makapagbigay ng direksyon bago ito matapos.",
      "how.step3Title": "Paglunsad at Suporta",
      "how.step3Desc": "Susubukan, ideploy, at susuportahan ko ang ayos at pagbabago pagkatapos ng paglunsad — hindi ko iiwan ang site mo sa iba.",
      "testimonial.quote": "Ginawa ni Jeremiah na maayos at mabilis ang dating magulong WooCommerce setup ko. Malinaw ang komunikasyon sa buong proseso.",
      "testimonial.name": "Pangalan ng Kliyente", "testimonial.role": "May-ari ng Tindahan",
      "portfolio.label": "mga proyekto",
      "portfolio.viewSite": "BISITAHIN ↗",
      "portfolio.p1Tag": "WordPress · B2B Wholesale",
      "portfolio.p1Desc": "Wholesale storefront para sa custom-branded at retail-ready eyewear accessories, naglilingkod sa mga optometry practice sa Australia at New Zealand.",
      "portfolio.p2Tag": "WordPress · E-Commerce",
      "portfolio.p2Desc": "WordPress store para sa mga magnifier, mikroskopyo, at low-vision aids, na may 250+ produkto at shop-by-need na pagba-browse.",
      "portfolio.p3Tag": "WordPress · DTC",
      "portfolio.p3Desc": "DTC WordPress storefront para sa natural, DEET-free na insect repellent brand — wristband, spray, at roll-on na gawa sa France.",
      "about.label": "tungkol",
      "about.p1": "Tumutulong ako sa mga negosyo na maglunsad at lumago sa WordPress at Shopify — custom themes, plugin builds, store setups, ayos sa bilis at SEO, at migrasyon sa pagitan ng mga platform. Kung tumatakbo ito sa WordPress o Shopify, kaya kong buuin, ayusin, o gawing mas mabilis.",
      "about.p2": "Bukod dito, isa akong pangkalahatang web developer na komportable sa buong stack — custom web apps, APIs, at integrations — para sa mga proyektong nangangailangan ng higit pa sa WordPress o Shopify.",
      "about.p3": "Nakatrabaho ko na ang mga startup, ahensya, at mga nag-iisang tindahan — at pareho ang antas ng pag-aalaga ko sa bawat proyekto, malaki man o maliit.",
      "about.achieveLabel": "MGA NATAPOS NA GAWAIN",
      "about.achieve1": "Natapos ang X na WordPress at Shopify site",
      "about.achieve2": "Nabuo at nailunsad ang X na online store",
      "about.achieve3": "Nakatrabaho ang mga kliyente sa X na bansa",
      "about.achieve4": "Pinabuti ang bilis ng site/SEO sa X na proyekto",
      "about.achieve5": "Kontribyutor sa open source",
      "skills.label": "kasanayan", "skills.cat2": "Shopify at E-Commerce", "skills.cat3": "Pangkalahatang Web Dev",
      "timeline.label": "karanasan",
      "timeline.role1": "Senior WordPress / Shopify Developer", "timeline.place1": "Pangalan ng Kompanya · Full-time",
      "timeline.desc1": "Maikling paglalarawan ng iyong tungkulin at ang ginawa o natamo mo.",
      "timeline.role2": "Web Developer", "timeline.place2": "Pangalan ng Kompanya · Full-time",
      "timeline.desc2": "Maikling paglalarawan ng iyong tungkulin at ang ginawa o natamo mo.",
      "timeline.role3": "Junior Developer", "timeline.place3": "Pangalan ng Kompanya · Internship",
      "timeline.desc3": "Maikling paglalarawan ng iyong internship at natutunan mo.",
      "timeline.role4": "B.S. Computer Science", "timeline.place4": "Pangalan ng Unibersidad",
      "timeline.desc4": "Nagtapos na may parangal. Major sa [larangan]. Minor sa [larangan].",
      "contact.label": "kontak",
      "contact.heading": "Kailangan ng WordPress o Shopify site?",
      "contact.sub": "Bukas sa mga freelance project, full-time na trabaho, at pangkalahatang web development din.",
      "contact.github": "GitHub ↗", "contact.linkedin": "LinkedIn ↗",
      "footer.built": "Ginawa ni Jeremiah Villaret · 2026", "footer.pressStart": "[ PINDUTIN ANG START ]",
    },

    ja: {
      "nav.about": "概要", "nav.projects": "実績", "nav.skills": "スキル", "nav.contact": "問い合わせ",
      "hero.eyebrow": "こんにちは。私は",
      "hero.bio": "<span style=\"color:var(--neon);\">WordPress</span>と<span style=\"color:var(--neon);\">Shopify</span>の構築を専門とするウェブ開発者です。カスタムテーマやプラグインから本格的なオンラインストアまで、必要に応じて一般的なフルスタック開発も行います。クリーンなコード、洗練されたインターフェース、そして実際に機能するものを届けることを大切にしています。",
      "hero.ctaBtn": "仕事の進め方を見る ▶",
      "hero.role": "WordPress・Shopify 開発者",
      "hero.class": "職種", "hero.classVal": "ウェブ・ECサイト開発",
      "hero.exp": "経験", "hero.expVal": "X 年",
      "hero.base": "拠点", "hero.baseVal": "ケソンシティ、フィリピン",
      "hero.status": "状況", "hero.statusVal": "● 仕事受付中",
      "hero.contactBtn": "連絡する",
      "how.label": "仕事の進め方",
      "how.step1Title": "ヒアリングと範囲設定",
      "how.step1Desc": "ストア、テーマ、プラグイン、カスタム開発など、必要な内容について話し合い、作業範囲を明確にしてから始めます。",
      "how.step2Title": "構築と改善",
      "how.step2Desc": "定期的な確認を交えながらマイルストーン単位で構築するので、早い段階で進捗を確認し、方向性を調整できます。",
      "how.step3Title": "公開とサポート",
      "how.step3Desc": "テストと公開を行い、公開後の修正や調整にも対応します。サイトを置き去りにはしません。",
      "testimonial.quote": "Jeremiahは複雑だったWooCommerceの設定を、速くて管理しやすいものに変えてくれました。最初から最後まで連絡もスムーズでした。",
      "testimonial.name": "クライアント名", "testimonial.role": "ストア運営者",
      "portfolio.label": "実績",
      "portfolio.viewSite": "サイトを見る ↗",
      "portfolio.p1Tag": "WordPress・卸売",
      "portfolio.p1Desc": "オーストラリア・ニュージーランドの眼鏡店向けに、カスタムブランドおよび販売用アイウェアアクセサリーを扱う卸売ストア。",
      "portfolio.p2Tag": "WordPress・ECサイト",
      "portfolio.p2Desc": "拡大鏡、顕微鏡、ロービジョン補助具を扱うWordPressストア。250点以上の商品とニーズ別の閲覧機能を備える。",
      "portfolio.p3Tag": "WordPress・D2C",
      "portfolio.p3Desc": "フランス製、DEETフリーの天然由来虫よけブランドのD2C向けWordPressストア — リストバンド、スプレー、ロールオンを展開。",
      "about.label": "概要",
      "about.p1": "WordPressやShopifyでのビジネスの立ち上げと成長を支援しています。カスタムテーマ、プラグイン制作、ストア構築、速度・SEO改善、プラットフォーム間の移行などに対応します。WordPressやShopify上で動くものなら、構築・修正・高速化が可能です。",
      "about.p2": "それ以外にも、カスタムウェブアプリ、API、連携機能など、WordPressやShopifyだけでは対応できないプロジェクトにも幅広く対応する一般的なウェブ開発者です。",
      "about.p3": "スタートアップ、代理店、個人のストア運営者まで幅広く対応してきました。規模の大小を問わず、同じ熱意で取り組んでいます。",
      "about.achieveLabel": "達成した実績",
      "about.achieve1": "WordPress・Shopifyサイトを X 件構築",
      "about.achieve2": "オンラインストアを X 件構築・公開",
      "about.achieve3": "X カ国のクライアントと協業",
      "about.achieve4": "X 件のプロジェクトで速度・SEOを改善",
      "about.achieve5": "オープンソースへの貢献",
      "skills.label": "スキル", "skills.cat2": "Shopify・ECサイト", "skills.cat3": "一般ウェブ開発",
      "timeline.label": "経歴",
      "timeline.role1": "シニア WordPress / Shopify 開発者", "timeline.place1": "会社名 · 正社員",
      "timeline.desc1": "担当した役割と達成した成果の簡単な説明。",
      "timeline.role2": "ウェブ開発者", "timeline.place2": "会社名 · 正社員",
      "timeline.desc2": "担当した役割と達成した成果の簡単な説明。",
      "timeline.role3": "ジュニア開発者", "timeline.place3": "会社名 · インターンシップ",
      "timeline.desc3": "インターンシップの内容と学んだことの簡単な説明。",
      "timeline.role4": "コンピュータサイエンス学士", "timeline.place4": "大学名",
      "timeline.desc4": "優等で卒業。専攻：[分野]。副専攻：[分野]。",
      "contact.label": "問い合わせ",
      "contact.heading": "WordPressやShopifyのサイト構築をお考えですか？",
      "contact.sub": "フリーランス案件、正社員のお仕事、一般的なウェブ開発のご相談も受け付けています。",
      "contact.github": "GitHub ↗", "contact.linkedin": "LinkedIn ↗",
      "footer.built": "制作: Jeremiah Villaret · 2026", "footer.pressStart": "[ プレス スタート ]",
    },

    es: {
      "nav.about": "Acerca de", "nav.projects": "Proyectos", "nav.skills": "Habilidades", "nav.contact": "Contacto",
      "hero.eyebrow": "Hola, mundo. Soy",
      "hero.bio": "Desarrollador web especializado en <span style=\"color:var(--neon);\">WordPress</span> y <span style=\"color:var(--neon);\">Shopify</span> — desde temas y plugins personalizados hasta tiendas en línea completas — además de desarrollo full-stack general cuando el proyecto lo requiere. Me importa el código limpio, las interfaces elegantes y entregar cosas que realmente funcionan.",
      "hero.ctaBtn": "VER CÓMO TRABAJO ▶",
      "hero.role": "Desarrollador de WordPress y Shopify",
      "hero.class": "CLASE", "hero.classVal": "Desarrollo Web y E-Commerce",
      "hero.exp": "EXPERIENCIA", "hero.expVal": "X años",
      "hero.base": "UBICACIÓN", "hero.baseVal": "Quezon City, Filipinas",
      "hero.status": "ESTADO", "hero.statusVal": "● Disponible para trabajar",
      "hero.contactBtn": "CONTACTAR",
      "how.label": "cómo trabajo",
      "how.step1Title": "Descubrimiento y alcance",
      "how.step1Desc": "Hablamos sobre lo que necesitas — tienda, tema, plugin o desarrollo personalizado — y defino el alcance claramente antes de empezar.",
      "how.step2Title": "Construcción e iteración",
      "how.step2Desc": "Construyo en hitos enfocados con revisiones regulares, para que veas avances pronto y puedas orientar el rumbo antes de que quede fijo.",
      "how.step3Title": "Lanzamiento y soporte",
      "how.step3Desc": "Pruebo, implemento y sigo disponible para ajustes después del lanzamiento — tu sitio no se convierte en el problema de otra persona.",
      "testimonial.quote": "Jeremiah tomó una configuración desordenada de WooCommerce y la convirtió en algo rápido y fácil de manejar. Comunicación clara durante todo el proceso.",
      "testimonial.name": "Nombre del cliente", "testimonial.role": "Propietario de tienda",
      "portfolio.label": "proyectos",
      "portfolio.viewSite": "VISITAR SITIO ↗",
      "portfolio.p1Tag": "WordPress · Mayorista B2B",
      "portfolio.p1Desc": "Tienda mayorista de accesorios de óptica personalizados y listos para vender, para ópticas de Australia y Nueva Zelanda.",
      "portfolio.p2Tag": "WordPress · E-Commerce",
      "portfolio.p2Desc": "Tienda WordPress de lupas, microscopios y ayudas para baja visión, con más de 250 productos y navegación por necesidad.",
      "portfolio.p3Tag": "WordPress · D2C",
      "portfolio.p3Desc": "Tienda WordPress D2C para una marca de repelente de insectos natural y libre de DEET — pulseras, aerosoles y roll-ons hechos en Francia.",
      "about.label": "acerca de",
      "about.p1": "Ayudo a las empresas a lanzar y crecer en WordPress y Shopify — temas personalizados, plugins, configuración de tiendas, mejoras de velocidad y SEO, y migraciones entre plataformas. Si funciona en WordPress o Shopify, puedo construirlo, repararlo o hacerlo más rápido.",
      "about.p2": "Además, soy un desarrollador web general cómodo en toda la pila tecnológica — aplicaciones web personalizadas, APIs e integraciones — para proyectos que necesitan algo que WordPress o Shopify por sí solos no pueden cubrir.",
      "about.p3": "He trabajado con startups, agencias y propietarios de tiendas individuales, y aporto el mismo nivel de cuidado a cada proyecto, grande o pequeño.",
      "about.achieveLabel": "LOGROS DESBLOQUEADOS",
      "about.achieve1": "Entregué X sitios de WordPress y Shopify",
      "about.achieve2": "Construí y lancé X tiendas en línea",
      "about.achieve3": "Trabajé con clientes en X países",
      "about.achieve4": "Mejoré la velocidad/SEO en X proyectos",
      "about.achieve5": "Contribuyente de código abierto",
      "skills.label": "habilidades", "skills.cat2": "Shopify y E-Commerce", "skills.cat3": "Desarrollo Web General",
      "timeline.label": "experiencia",
      "timeline.role1": "Desarrollador Senior de WordPress / Shopify", "timeline.place1": "Nombre de la empresa · Tiempo completo",
      "timeline.desc1": "Breve descripción de tu rol y lo que construiste o lograste.",
      "timeline.role2": "Desarrollador Web", "timeline.place2": "Nombre de la empresa · Tiempo completo",
      "timeline.desc2": "Breve descripción de tu rol y lo que construiste o lograste.",
      "timeline.role3": "Desarrollador Junior", "timeline.place3": "Nombre de la empresa · Pasantía",
      "timeline.desc3": "Breve descripción de tu pasantía y lo que aprendiste.",
      "timeline.role4": "Licenciatura en Ciencias de la Computación", "timeline.place4": "Nombre de la universidad",
      "timeline.desc4": "Graduado con honores. Especialización en [campo]. Subespecialización en [campo].",
      "contact.label": "contacto",
      "contact.heading": "¿Necesitas un sitio de WordPress o Shopify?",
      "contact.sub": "Disponible para proyectos freelance, puestos de tiempo completo y desarrollo web en general.",
      "contact.github": "GitHub ↗", "contact.linkedin": "LinkedIn ↗",
      "footer.built": "Hecho por Jeremiah Villaret · 2026", "footer.pressStart": "[ PULSA START ]",
    },
  };

  let currentLang = "en";

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const value = dict[key];
      if (value == null) return;
      if (HTML_KEYS.has(key)) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });
    document.documentElement.setAttribute("lang", lang === "fil" ? "tl" : lang);
    currentLang = lang;
  }

  function initLangSwitch() {
    const switchEl   = document.getElementById("langSwitch");
    const currentBtn = document.getElementById("langCurrent");
    const menu       = document.getElementById("langMenu");
    const label      = document.getElementById("langCurrentLabel");
    if (!switchEl || !currentBtn || !menu) return;

    const LABELS = { en: "EN", fil: "FIL", ja: "JA", es: "ES" };

    function close() {
      switchEl.classList.remove("open");
      currentBtn.setAttribute("aria-expanded", "false");
    }

    currentBtn.addEventListener("click", e => {
      e.stopPropagation();
      switchEl.classList.toggle("open");
      currentBtn.setAttribute("aria-expanded", switchEl.classList.contains("open") ? "true" : "false");
    });

    document.addEventListener("click", e => {
      if (!switchEl.contains(e.target)) close();
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") close();
    });

    menu.querySelectorAll(".lang-option").forEach(opt => {
      opt.addEventListener("click", () => {
        const lang = opt.getAttribute("data-lang");
        menu.querySelectorAll(".lang-option").forEach(o => o.classList.remove("active"));
        opt.classList.add("active");
        if (label) label.textContent = LABELS[lang] || lang.toUpperCase();
        applyLang(lang);
        close();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLangSwitch);
  } else {
    initLangSwitch();
  }
})();

const navLinks = document.querySelectorAll(".nav-list a");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

// Open/close mobile menu
menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});

// Close button reuses the same toggle
menuCloseButton.addEventListener("click", () => menuOpenButton.click());

// Close menu after tapping a link (only when it's open)
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (document.body.classList.contains("show-mobile-menu")) {
      menuOpenButton.click();
    }
  });
});
// Background images rotate automatically every 60 seconds.
// Replace or add image paths in this array to use your own photos.
const backgrounds = [
  "img/solar-installation.jpg",
  "img/gen-installation.JPG",
  "img/wiring.webp"
];

const hero = document.querySelector("#hero");
const dots = [...document.querySelectorAll(".dot")];
let currentSlide = 0;
let rotationTimer;

if (hero) {
  function showSlide(index) {
    currentSlide = (index + backgrounds.length) % backgrounds.length;
    hero.style.backgroundImage = `url("${backgrounds[currentSlide]}")`;

    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === currentSlide;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-current", active ? "true" : "false");
    });
  }

  function startRotation() {
    clearInterval(rotationTimer);
    rotationTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 5 * 1000);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slide));
      startRotation();
    });
  });

  showSlide(0);
  startRotation();
}

// ---------- ACTIVE NAV LINK ----------
const navAnchors = document.querySelectorAll(".nav-list a:not(.button)");
const currentPage = location.pathname.split("/").pop() || "home.html";

// separate pages: highlight the link for the page you are on
navAnchors.forEach((a) => {
  const file = a.getAttribute("href").split("#")[0];
  if (file && file === currentPage) a.classList.add("active");
});

// same-page links (#about, #services...): highlight the one you click
navAnchors.forEach((a) => {
  a.addEventListener("click", () => {
    if (a.getAttribute("href").startsWith("#")) {
      navAnchors.forEach((x) => x.classList.remove("active"));
      a.classList.add("active");
    }
  });
});


// ---------- IMAGE POPUP ----------
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = `
  <button class="lightbox-close" type="button" aria-label="Close">&times;</button>
  <img src="" alt="">
`;
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector("img");

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

// open on image click, close on dark area or X
document.addEventListener("click", (e) => {
  const img = e.target.closest(".svc-card img, .pd-card img");

  if (img) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    return;
  }

  if (e.target === lightbox || e.target.closest(".lightbox-close")) {
    closeLightbox();
  }
});

// close with Esc key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// swipe down to close (phones)
let touchStartY = 0;

lightbox.addEventListener("touchstart", (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].clientY - touchStartY;
  if (diff > 80) closeLightbox();
}, { passive: true });


// ---------- CALCULATOR ----------
(function () {
  const calc = document.getElementById("calculator");
  if (!calc) return;

  /* ===== SETTINGS ===== */
  const CFG = {
    whatsapp: "2349133609470",   // your number, international format
    panelWatts: 450
  };

  /* ===== SYSTEM PACKAGES =====
     low and high are the price range in naira.
     Update them when market prices change. */
  const TIERS = [
    { kva: 1.5, battery: 2.4, panels: [3, 3],   maxWatts: 1000,  maxKwh: 3,
      low: 850000,  high: 1500000,
      type: "Off-grid inverter system",
      best: "Lights, fans, TV, laptop and router." },

    { kva: 3.5, battery: 5,   panels: [6, 6],   maxWatts: 2500,  maxKwh: 6,
      low: 1800000, high: 3000000,
      type: "Hybrid inverter system",
      best: "Flats, small shops and homes with a fridge or freezer." },

    { kva: 5,   battery: 7.5, panels: [8, 8],   maxWatts: 4000,  maxKwh: 8,
      low: 2500000, high: 4500000,
      type: "Hybrid inverter system",
      best: "A 3-bedroom home without AC, or a small office." },

    { kva: 10,  battery: 10,  panels: [10, 12], maxWatts: 8000,  maxKwh: 10,
      low: 4500000, high: 8000000,
      type: "Hybrid system (single or three-phase)",
      best: "Large homes with an AC, clinics and schools." },

    { kva: 15,  battery: 15,  panels: [16, 18], maxWatts: 12000, maxKwh: 16,
      low: 6500000, high: 11000000,
      type: "Three-phase hybrid system",
      best: "Several ACs, small hotels and larger offices." },

    { kva: 20,  battery: 20,  panels: [20, 24], maxWatts: 16000, maxKwh: 22,
      low: 9000000, high: 14000000,
      type: "Three-phase hybrid system",
      best: "Large homes with many ACs, plazas and light commercial sites." }
  ];

  /* surge = motor load with a start-up spike, always = runs day and night */
  const APPLIANCES = [
    { name: "LED Bulbs",               watts: 9,    hours: 6,   icon: "fa-lightbulb" },
    { name: "Ceiling Fan",             watts: 75,   hours: 8,   icon: "fa-fan" },
    { name: "Standing Fan",            watts: 55,   hours: 8,   icon: "fa-wind" },
    { name: '32" TV',                  watts: 60,   hours: 5,   icon: "fa-tv" },
    { name: '55" Smart TV',            watts: 150,  hours: 5,   icon: "fa-tv" },
    { name: "Refrigerator (200L)",     watts: 150,  hours: 8,   icon: "fa-temperature-low", surge: true, always: true },
    { name: "Deep Freezer (300L)",     watts: 200,  hours: 8,   icon: "fa-snowflake", surge: true, always: true },
    { name: "1HP Air Conditioner",     watts: 900,  hours: 6,   icon: "fa-temperature-arrow-down", surge: true },
    { name: "Microwave Oven",          watts: 1200, hours: 0.5, icon: "fa-fire" },
    { name: "Electric Cooker",         watts: 2000, hours: 1.5, icon: "fa-fire-burner" },
    { name: "Pressing Iron",           watts: 1000, hours: 0.5, icon: "fa-shirt" },
    { name: "Washing Machine",         watts: 500,  hours: 1,   icon: "fa-soap", surge: true },
    { name: "Water Pump (0.5HP)",      watts: 375,  hours: 2,   icon: "fa-droplet", surge: true },
    { name: "Computer/Laptop",         watts: 65,   hours: 6,   icon: "fa-laptop" },
    { name: "DSTV Decoder",            watts: 30,   hours: 5,   icon: "fa-satellite-dish" },
    { name: "Security Cameras (4x)",   watts: 40,   hours: 24,  icon: "fa-video", always: true },
    { name: "WiFi Router",             watts: 15,   hours: 24,  icon: "fa-wifi", always: true }
  ];

  const qty = APPLIANCES.map(() => 0);
  let tab = "builder";

  const list = document.getElementById("calc-list");
  const qLoad = document.getElementById("q-load");
  const qHours = document.getElementById("q-hours");
  const quoteBtn = document.getElementById("calc-quote");
  const baseLink = `https://wa.me/${CFG.whatsapp}`;

  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  const setNotes = (notes) => {
    const el = document.getElementById("s-notes");
    if (el) el.innerHTML = notes.map((n) => `<li>${n}</li>`).join("");
  };
  const fmt = (n) => Math.round(n).toLocaleString("en-NG");

  // build the appliance list
  list.innerHTML = APPLIANCES.map((a, i) => `
    <div class="calc-item" data-i="${i}">
      <i class="fa-solid ${a.icon}" aria-hidden="true"></i>
      <div class="calc-info">
        <strong>${a.name}</strong>
        <span>${a.watts}W each</span>
      </div>
      <div class="calc-qty">
        <button type="button" data-act="minus" aria-label="Remove one ${a.name}">&minus;</button>
        <output>0</output>
        <button type="button" data-act="plus" aria-label="Add one ${a.name}">+</button>
      </div>
    </div>
  `).join("");

  list.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;

    const item = btn.closest(".calc-item");
    const i = Number(item.dataset.i);
    const change = btn.dataset.act === "plus" ? 1 : -1;

    qty[i] = Math.min(99, Math.max(0, qty[i] + change));
    item.querySelector("output").textContent = qty[i];
    item.classList.toggle("on", qty[i] > 0);
    update();
  });

  // tabs
  document.querySelectorAll(".calc-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      tab = btn.dataset.tab;

      document.querySelectorAll(".calc-tab").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn);
      });

      document.getElementById("pane-quick").hidden = tab !== "quick";
      document.getElementById("pane-builder").hidden = tab !== "builder";
      update();
    });
  });

  // quick estimate presets and inputs
  document.querySelectorAll(".calc-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".calc-chip").forEach((c) => c.classList.toggle("on", c === chip));
      qLoad.value = chip.dataset.load;
      qHours.value = chip.dataset.hours;
      update();
    });
  });

  qLoad.addEventListener("input", update);
  qHours.addEventListener("input", update);

  function getLoad() {
    if (tab === "quick") {
      const w = Math.max(0, Number(qLoad.value) || 0);
      const h = Math.min(24, Math.max(0, Number(qHours.value) || 0));
      return { watts: w, kwh: (w * h) / 1000, surge: false, always: false };
    }

    let watts = 0;
    let kwh = 0;
    let surge = false;
    let always = false;

    APPLIANCES.forEach((a, i) => {
      if (qty[i] === 0) return;
      watts += a.watts * qty[i];
      kwh += (a.watts * qty[i] * a.hours) / 1000;
      if (a.surge) surge = true;
      if (a.always) always = true;
    });

    return { watts, kwh, surge, always };
  }

  function showEmpty() {
    ["s-daily", "s-panels", "s-battery", "s-inverter", "s-capex", "s-type"]
      .forEach((id) => set(id, "—"));
    set("s-best", "");
    setNotes([]);
    quoteBtn.href = baseLink;
  }

  function showCustom(watts, kwh) {
    ["s-panels", "s-battery", "s-inverter"].forEach((id) => set(id, "—"));
    set("s-capex", "Custom - contact us");
    set("s-type", "Custom system");
    set("s-best", "Loads this size need a site survey. A hybrid with generator backup or a commercial plant is usually the right fit.");
    setNotes([]);

    const msg =
      "Hello, I used the calculator on your website.\n" +
      `Load: ${fmt(watts)}W\n` +
      `Daily energy: ${kwh.toFixed(1)} kWh\n` +
      "This needs a custom system. Please send me a quote.";
    quoteBtn.href = `${baseLink}?text=${encodeURIComponent(msg)}`;
  }

  function update() {
    const { watts, kwh, surge, always } = getLoad();

    set("calc-total", fmt(watts) + "W Total");
    set("s-panel-w", "× " + CFG.panelWatts + "W");

    if (watts === 0 || kwh === 0) {
      showEmpty();
      return;
    }

    set("s-daily", kwh.toFixed(1));

    const tier = TIERS.find((t) => watts <= t.maxWatts && kwh <= t.maxKwh);
    if (!tier) {
      showCustom(watts, kwh);
      return;
    }

    const panelText = tier.panels[0] === tier.panels[1] 
      ? String(tier.panels[0])
      : tier.panels[0] + "–" + tier.panels[1];

    set("s-panels", panelText);
    set("s-battery", tier.battery);
    set("s-inverter", tier.kva);
    set("s-capex", fmt(tier.low) + " - " + fmt(tier.high));
    set("s-type", tier.type);
    set("s-best", "Best for: " + tier.best);

    // notes about this particular load
    const notes = [];
    if (surge) {
      notes.push("Heavy motor loads (AC, pump, freezer) draw extra power when they start, so the inverter has extra headroom.");
    }
    if (always) {
      notes.push("Always-on loads (fridge, freezer, cameras, router) run overnight, so the battery matters as much as the panels.");
    }
    if (watts > tier.maxWatts * 0.85 || kwh > tier.maxKwh * 0.85) {
      notes.push("You are close to the limit of this package. A slightly bigger system leaves room to add appliances later.");
    }
    setNotes(notes);

    const msg =
      "Hello, I used the calculator on your website.\n" +
      `Load: ${fmt(watts)}W\n` +
      `Daily energy: ${kwh.toFixed(1)} kWh\n` +
      `Suggested system: ${tier.type}, ${tier.kva} kVA inverter, ` +
      `${tier.battery} kWh battery, ${panelText} x ${CFG.panelWatts}W panels.\n` +
      `Estimated cost: N${fmt(tier.low)} - N${fmt(tier.high)}.\n` +
      "Please send me a quote.";
    quoteBtn.href = `${baseLink}?text=${encodeURIComponent(msg)}`;
  }

  update();
})();

// ---------- AI CHAT BOX ----------
(function () {
  const log = document.getElementById("ai-log");
  if (!log) return;

  const CFG = {
    endpoint: "",               // put your chat function address here to use real AI
    whatsapp: "2348012345678"   // your number, international format
  };

  const form = document.getElementById("ai-form");
  const input = document.getElementById("ai-input");
  const chips = document.getElementById("ai-chips");
  const sendBtn = form.querySelector("button");
  const history = [];

  /* built-in answers, used when no AI endpoint is set */
  const ANSWERS = [
    {
      keys: ["hello", "hey", " hi ", "good morning", "good afternoon"],
      text: "Hello! I can help with solar packages, products, prices and our calculator. What would you like to know?"
    },
    {
      keys: ["service", "offer", "what do you", "install"],
      text: "We do solar installation, power generator sales, electrical wiring and e-mobility (EV charging) infrastructure. You can see all of them on our Services page."
    },
    {
      keys: ["size", "how many panel", "what system", "which system", "need", "recommend", "suitable", "kva"],
      text: "The right size depends on what you want to power. Pick your appliances in our calculator and it recommends the inverter, battery and panels.\n\nRoughly: 1.5 kVA for lights, fans and TV; 3.5 kVA for a flat or small shop; 5 kVA for a 3-bedroom home without AC; 10 kVA for a large home with an AC; 15 to 20 kVA for several ACs or small commercial use."
    },
    {
      keys: ["cost", "price", "how much", "budget", "afford", "naira", "expensive"],
      text: "Rough estimates by system size:\n1.5 kVA: ₦850,000 - ₦1.5m\n3.5 kVA: ₦1.8m - ₦3m\n5 kVA: ₦2.5m - ₦4.5m\n10 kVA: ₦4.5m - ₦8m\n15 kVA: ₦6.5m - ₦11m\n20 kVA: ₦9m - ₦14m\n\nThe final price is confirmed after a site survey. The calculator gives a range for your exact load.",
      handoff: true
    },
    {
      keys: [" ac ", "air condition", "aircon"],
      text: "Yes, but ACs need a bigger system. A 1HP AC uses about 900W, so plan for at least a 5 kVA system, and more if it runs for many hours or alongside a fridge, freezer and other appliances. Add it in the calculator to see the exact recommendation."
    },
    {
      keys: ["battery", "lithium", "tubular", "backup"],
      text: "The battery stores power for the night and for blackouts. Lithium costs more up front but lasts longer than tubular batteries and needs less maintenance. The calculator suggests a battery size for your load."
    },
    {
      keys: ["generator", "diesel", "petrol"],
      text: "We sell power generators, and we can pair one with solar as backup. Solar and a battery cut your fuel use, and the generator covers long cloudy spells or heavy loads."
    },
    {
      keys: ["product", "buy", "sell", "panel", "inverter", "stock", "available"],
      text: "You can browse solar panels, inverters, batteries, generators, lighting and EV chargers on our Products page. Availability and specifications are confirmed individually, so request a product if you don't see what you need.",
      handoff: true
    },
    {
      keys: [" ev ", "electric car", "charging", "e-mobility"],
      text: "Yes, we install EV charging stations for homes, offices and car parks, including the power system behind them."
    },
    {
      keys: ["wiring", "electrician", "electrical"],
      text: "We do professional, safe electrical wiring for new buildings and renovations."
    },
    {
      keys: ["how long", " time ", " days ", " weeks ", " when "],
      text: "Timelines depend on the size of the system and the site. We confirm the schedule after the site survey.",
      handoff: true
    },
    {
      keys: ["quote", "survey", "contact", "whatsapp", " call ", "reach", "talk", "speak", "human"],
      text: "You can request a free quote on our Quote page, or send your calculator result with the Send a Quote button. For the quickest reply, chat with our team on WhatsApp.",
      handoff: true
    }
  ];

  function localAnswer(q) {
    const text = " " + q.toLowerCase().replace(/[^a-z0-9 ]/g, " ") + " ";
    let best = null;
    let top = 0;

    ANSWERS.forEach((a) => {
      const hits = a.keys.filter((k) => text.includes(k)).length;
      if (hits > top) {
        top = hits;
        best = a;
      }
    });
    return best;
  }

  function addMsg(role, text) {
    const div = document.createElement("div");
    div.className = "ai-msg " + role;
    div.textContent = text;           // textContent keeps user text safe
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function addHandoff(question) {
    const div = document.createElement("div");
    div.className = "ai-msg bot";

    const a = document.createElement("a");
    a.href = `https://wa.me/${CFG.whatsapp}?text=` +
      encodeURIComponent("Hello, I have a question: " + question);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "Chat with our team on WhatsApp";

    div.appendChild(a);
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  async function ask(question) {
    addMsg("user", question);
    history.push({ role: "user", content: question });
    chips.hidden = true;
    sendBtn.disabled = true;

    const typing = addMsg("bot typing", "…");
    let reply = "";
    let handoff = false;

    if (CFG.endpoint) {
      try {
        const res = await fetch(CFG.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.slice(-10) })
        });
        if (!res.ok) throw new Error("bad response");
        const data = await res.json();
        reply = (data.reply || "").trim();
      } catch (err) {
        reply = "";
      }
    } else {
      await new Promise((r) => setTimeout(r, 500));
    }

    if (!reply) {
      const found = localAnswer(question);
      reply = found
        ? found.text
        : "I'm not sure about that one, but our team can answer it directly.";
      handoff = !found || Boolean(found.handoff);
    }

    typing.remove();
    addMsg("bot", reply);
    history.push({ role: "assistant", content: reply });
    if (handoff) addHandoff(question);

    sendBtn.disabled = false;
    input.focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q || sendBtn.disabled) return;
    input.value = "";
    ask(q);
  });

  chips.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn && !sendBtn.disabled) ask(btn.textContent);
  });

  addMsg("bot", "Hello! I can help with solar packages, products, prices and the calculator. What would you like to know?");
})();


// ---------- CONTACT FORM ----------
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const CFG = {
    formspree: "https://formspree.io/f/YOUR_FORM_ID", // your Formspree form address
    whatsapp: "2349133609470",                        // international format, no plus
    alsoWhatsApp: false                               // true = also open WhatsApp
  };

  const status = document.getElementById("ct-status");
  const btn = form.querySelector(".ct-btn");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const d = new FormData(form);
    const name = d.get("name");

    status.classList.remove("ok");
    status.textContent = "";
    btn.disabled = true;
    btn.textContent = "Sending...";

    if (CFG.alsoWhatsApp) {
      const text =
        "Hello, I sent a message from your website.\n\n" +
        `Name: ${name}\n` +
        `Email: ${d.get("email")}\n` +
        `Subject: ${d.get("subject")}\n\n` +
        `Message: ${d.get("message")}`;
      window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
    }

    try {
      const res = await fetch(CFG.formspree, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: `New message from ${name}: ${d.get("subject")}`,
          name: name,
          email: d.get("email"),
          subject: d.get("subject"),
          message: d.get("message")
        })
      });

      if (res.ok) {
        form.reset();
        status.classList.add("ok");
        status.textContent = "Thank you! Your message has been sent. We will reply soon.";
      } else {
        status.textContent = "Sorry, your message could not be sent. Please try WhatsApp or call us.";
      }
    } catch (err) {
      status.textContent = "Network error. Please try WhatsApp or call us.";
    }

    btn.disabled = false;
    btn.textContent = "Send Message";
  });
})();
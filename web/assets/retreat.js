"use strict";(()=>{function R(e){let o={},a=(r,c)=>{let n=typeof e[r]=="string"?e[r].trim().replace(/\s+/g," "):"";return(!n||n.length>c)&&(o[r]="Please complete this field."),n},s=a("name",75),h=a("company",100),u=a("property",1e3),i=a("capacity",80),p=a("rate",24).replace(/^(IDR|Rp)\s*/i,""),m=a("contact",120),f=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m);!f&&!/^\+?[1-9]\d{7,14}$/.test(m.replace(/[ ().-]/g,""))&&(o.contact="Enter an email or a WhatsApp number with country code."),/[1-9]/.test(i)||(o.capacity="Enter a number of villas or bedrooms."),/^[1-9]\d{0,2}([., ]\d{3})*$|^[1-9]\d+$/.test(p)||(o.rate="Enter a whole amount in IDR, for example 7,500,000."),/^https?:\/\//i.test(u)||(u="https://"+u);try{let r=new URL(u);if(!/^[\w.-]+\.[a-z]{2,}$/i.test(r.hostname)||r.username||r.password||/\s/.test(u))throw Error()}catch{o.property="Enter a property link, for example yourvilla.com."}return{fields:{Name:s,Company:h,Property:u,"Villas / bedrooms":i,"Nightly rate (IDR)":p.replace(/[., ]/g,""),[f?"Email":"WhatsApp"]:m},errors:o}}var d=e=>document.querySelector(e),x=d("#nav"),q=d("#toggle"),C=d("#ways"),A=d("#choices"),b=matchMedia("(max-width:980px)");function w(e){C.setAttribute("aria-expanded",String(e)),A.hidden=!e}function S(e){q.setAttribute("aria-expanded",String(e)),x.classList.toggle("open",e),w(e&&b.matches)}q.onclick=()=>S(!x.classList.contains("open"));C.onclick=()=>w(A.hidden);document.addEventListener("keydown",e=>{e.key==="Escape"&&(x.classList.contains("open")?(S(!1),q.focus()):A.hidden||(w(!1),C.focus()))});for(let e of["focusin","click"])document.addEventListener(e,o=>{!o.target.closest("#nav,#toggle")||e==="click"&&o.target.closest("#nav a")?S(!1):!b.matches&&!o.target.closest(".menuwrap")&&w(!1)});b.addEventListener("change",()=>S(!1));var g=d(".floating"),B=d("#contact"),D=d("#partners")||d(".hero"),T=scrollY,j;function v(){document.activeElement!==g&&(g.hidden=!0)}function N(){let e=scrollY-T;if(!(Math.abs(e)<8)){if(T=scrollY,!b.matches||e>0||D.getBoundingClientRect().bottom>=0||B.getBoundingClientRect().top<=innerHeight)return v();g.hidden=!1,clearTimeout(j),j=setTimeout(v,3400)}}var E=!1;addEventListener("scroll",()=>{E||(E=!0,requestAnimationFrame(()=>{N(),E=!1}))},{passive:!0});addEventListener("resize",v);addEventListener("hashchange",v);g.addEventListener("blur",v);g.addEventListener("click",()=>{g.hidden=!0});var z={blueprint:"contact",scope:"contact",overview:"partners",experiences:"partners",setting:"operations",questions:"faq"},k=z[location.hash.slice(1)];typeof k=="string"&&document.getElementById(k)&&location.replace("#"+k);var P=document.querySelectorAll("[data-price]");for(let e of P)e.onclick=()=>{let o=e.getAttribute("aria-pressed")==="false";for(let a of P){let s=a===e&&o;a.setAttribute("aria-pressed",String(s)),a.textContent=s?"Remove from preview":"+ Add to Villa Stay"}d(".preview output").textContent="Preview only \xB7 IDR "+(o?Number(e.dataset.price):0).toLocaleString("en-GB")+" per guest"};var t=d("#contact-form");if(t){let f=function(){let r=i.value!=="none";m.disabled=!r,m.closest("label").hidden=!r,r&&(p.checked=!0)},y=function(){if(s.profile==="villa"){let{errors:r}=R(Object.fromEntries(new FormData(t)));for(let c of t.querySelectorAll("[required]"))c.setCustomValidity(r[c.name]||"")}else{let r=t.elements.contact,c=r.value.trim();for(let n of t.querySelectorAll("input[required]"))n.setCustomValidity(n.value&&!n.value.trim()?s.missing:"");c&&r.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)||/^\+?[1-9]\d{7,14}$/.test(c.replace(/[ ().-]/g,""))?"":s.invalid)}};F=f,I=y;let e=t.querySelector(".status"),o=t.querySelector("button"),a=o.firstChild.nodeValue,s=t.dataset,h=new URLSearchParams(location.search).get("organiser");t.elements.organiserType?.type==="select-one"&&["host","agency","villa","company","estate","optimizing"].includes(h)&&(t.elements.organiserType.value=h,t.elements.organiserType.selectedOptions[0].defaultSelected=!0);let u=t.querySelector(".preferences"),i=t.elements.bookingSupport,p=t.querySelector('[name="services"][value="booking"]'),m=t.elements.platform;i.onchange=()=>{p.checked=i.value!=="none",f()},p.onchange=()=>{p.checked?i.value==="none"&&(i.value="review"):i.value="none",f()},document.querySelectorAll("[data-setup]").forEach(r=>r.addEventListener("click",()=>{u.open=!0,i.value==="none"&&(i.value="review"),f()})),f(),t.addEventListener("input",()=>{y(),o.disabled||(e.textContent="")}),t.addEventListener("submit",async r=>{if(r.preventDefault(),y(),o.disabled||!t.reportValidity())return;let c=new FormData(t),n=Object.fromEntries(c),L=s.profile;n.lang=document.documentElement.lang,n.services=c.getAll("services"),n.profile=L;let V=[...t.querySelectorAll("[data-extra]")].filter(l=>l.value.trim()).map(l=>l.dataset.extra+": "+l.value.trim());for(let l of t.querySelectorAll("[data-extra]"))delete n[l.name];if(n.brief=["Source: "+s.source,"Profile: "+n.organiserType,...V,"Services: "+(n.services.join(", ")||"discuss"),"Branding: "+n.branding,"Booking support: "+n.bookingSupport,n.platform&&"Platform: "+n.platform.trim()].filter(Boolean).join(`
`),n.groupSize&&(n.groupSize=String(Number(n.groupSize))),t.dataset.review==="offline"){e.textContent=document.documentElement.lang==="id"?"Pratinjau saja. Permintaan tidak dikirim.":"Preview only. No enquiry was sent.",e.focus();return}o.disabled=!0,o.firstChild.nodeValue=s.pending,e.textContent="";try{let l=await fetch(t.action,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n),signal:AbortSignal.timeout(15e3)});if(!l.ok||!(await l.json()).ok)throw Error("Unconfirmed");t.dispatchEvent(new CustomEvent("rp-form-success",{detail:{enquiry_type:n.organiserType,profile:L}})),t.reset(),u.open=!1,f(),e.textContent=s.sent}catch{t.dispatchEvent(new CustomEvent("rp-form-error",{detail:{error_type:"delivery"}})),e.textContent=s.failed+" ";for(let l of["https://wa.me","mailto:"]){let $=document.querySelector('.direct a[href^="'+l+'"]').cloneNode(!0);e.append($)}}finally{o.disabled=!1,o.firstChild.nodeValue=a,e.focus()}})}var F,I;if(["retreatpartners.id","www.retreatpartners.id"].includes(location.hostname)){let e=document.createElement("script");e.src="/assets/gtm.js",document.head.append(e)}})();
/* === RP INTERACTION UPGRADE === */
(()=>{
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const mobileNav = matchMedia("(max-width: 980px)");

  // 1. Always open new documents & fragment-free restores cleanly at the top
  try { history.scrollRestoration = "manual"; } catch {}
  const startAtTop = () => {
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };
  startAtTop();
  window.addEventListener("pageshow", startAtTop);
  window.addEventListener("popstate", startAtTop);

  // 2. Smart fixed glass header + passive hero scroll parallax
  const header = document.querySelector("header");
  const hero = document.querySelector(".hero");
  const nav = document.querySelector("#nav");
  const toggle = document.querySelector("#toggle");
  const ways = document.querySelector("#ways");
  const choices = document.querySelector("#choices");
  const menuwrap = document.querySelector(".menuwrap");

  let rafPending = false;
  const syncScroll = () => {
    rafPending = false;
    const y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 28);
    if (hero && !reduced.matches) {
      const h = hero.offsetHeight || 1;
      if (y <= h * 1.15) {
        const p = Math.max(0, Math.min(1, y / h));
        hero.style.setProperty("--hero-p", p.toFixed(3));
      }
    }
  };
  syncScroll();
  window.addEventListener("scroll", () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(syncScroll);
    }
  }, { passive: true });
  window.addEventListener("resize", syncScroll, { passive: true });

  // 3. Sync body.nav-open backdrop state & outside-backdrop tap-to-close
  if (nav && toggle) {
    const syncMenuClass = () => {
      document.body.classList.toggle("nav-open", nav.classList.contains("open"));
    };
    new MutationObserver(syncMenuClass).observe(nav, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && header && !header.contains(e.target)) {
        toggle.click();
      }
    });
  }

  // 4. Desktop hover-intent for Ways to retreat megamenu
  if (menuwrap && ways && choices) {
    let closeTimer = 0;
    let hoverOpenedAt = 0;
    menuwrap.addEventListener("pointerenter", () => {
      if (!finePointer.matches || mobileNav.matches) return;
      clearTimeout(closeTimer);
      if (choices.hidden) {
        hoverOpenedAt = Date.now();
        ways.click();
      }
    });
    ways.addEventListener("click", (e) => {
      if (e.isTrusted && Date.now() - hoverOpenedAt < 450 && !choices.hidden) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    }, true);
    menuwrap.addEventListener("pointerleave", () => {
      if (!finePointer.matches || mobileNav.matches) return;
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        if (!choices.hidden && !menuwrap.contains(document.activeElement)) ways.click();
      }, 150);
    });
  }

  // 5. Mark active route in header and footer navigation
  const normPath = (p) => (p.endsWith("/") ? p : p + "/");
  const curPath = normPath(location.pathname || "/");
  document.querySelectorAll("header nav a[href], footer nav a[href]").forEach((a) => {
    const href = a.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.includes("#")) return;
    try {
      const u = new URL(href, location.origin);
      if (u.origin === location.origin && normPath(u.pathname) === curPath) {
        a.classList.add("is-current");
        if (!a.hasAttribute("aria-current")) a.setAttribute("aria-current", "page");
      }
    } catch {}
  });

  // 6. Pointer-tracked radial champagne light on buttons
  if (finePointer.matches) {
    document.querySelectorAll(".button").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
        btn.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
      }, { passive: true });
    });
  }

  // 7. Sticky detail sub-navigation active section spy
  const quickLinks = [...document.querySelectorAll(".quick a[href^='#']")];
  if (quickLinks.length && "IntersectionObserver" in window) {
    const map = new Map();
    quickLinks.forEach((a) => {
      const sec = document.getElementById(a.getAttribute("href").slice(1));
      if (sec) map.set(sec, a);
    });
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          quickLinks.forEach((a) => a.classList.remove("is-current"));
          map.get(entry.target)?.classList.add("is-current");
        }
      });
    }, { rootMargin: "-22% 0px -62% 0px" });
    map.forEach((_, sec) => spy.observe(sec));
  }

  // 8. Below-the-fold scroll-reveal choreography (never touches hero or initial viewport)
  if (!reduced.matches && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(
      ".section h2, .pathrow, .specialty, .team-roles li, .commercial > div, .stages li, .steps li, .time, .leadrole, .branches a, .formats > div, .handover .wrap > *, .copy > h3, .copy > img"
    );
    const fold = window.innerHeight * 0.92;
    const rev = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          rev.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -48px 0px", threshold: 0.08 });

    let groupParent = null;
    let groupIdx = 0;
    targets.forEach((el) => {
      if (el.closest(".hero")) return;
      const r = el.getBoundingClientRect();
      if (r.top < fold) return;
      if (el.parentElement === groupParent) {
        groupIdx = Math.min(groupIdx + 1, 5);
      } else {
        groupParent = el.parentElement;
        groupIdx = 0;
      }
      if (groupIdx > 0) el.style.setProperty("--d", (groupIdx * 45) + "ms");
      el.setAttribute("data-reveal", "");
      rev.observe(el);
    });
  }

  // 9. Instant hover/touch HTML prefetch + cross-page top gold progress sheen
  const prefetched = new Set();
  const prefetchUrl = (a) => {
    const href = a.getAttribute("href") || "";
    if (!href.startsWith("/") || href.startsWith("//")) return;
    const clean = href.split("#")[0];
    if (!clean || clean === location.pathname || prefetched.has(clean)) return;
    prefetched.add(clean);
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = clean;
    document.head.append(link);
  };
  document.addEventListener("pointerenter", (e) => {
    const a = e.target.closest?.("a[href]");
    if (a) prefetchUrl(a);
  }, true);
  document.addEventListener("touchstart", (e) => {
    const a = e.target.closest?.("a[href]");
    if (a) prefetchUrl(a);
  }, { passive: true });
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.("a[href]");
    if (!a || a.target || a.hasAttribute("download")) return;
    try {
      const u = new URL(a.href, location.href);
      if (u.origin === location.origin && u.pathname !== location.pathname && header) {
        setTimeout(() => header.classList.add("is-loading"), 75);
      }
    } catch {}
  });
  window.addEventListener("pageshow", () => header?.classList.remove("is-loading"));

  // 10. Route #contact-form submissions directly through WhatsApp (with silent background API backup)
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    const roleNamesEn = {
      agency: "Travel agency",
      villa: "Villa manager or owner",
      host: "Retreat host",
      company: "Company or team",
      estate: "Private group or individual",
      optimizing: "Course organiser",
    };
    const roleNamesId = {
      agency: "Agen perjalanan",
      villa: "Manajer atau pemilik vila",
      host: "Penyelenggara retreat",
      company: "Perusahaan atau tim",
      estate: "Grup pribadi atau keluarga",
      optimizing: "Penyelenggara kursus",
    };
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      contactForm.dispatchEvent(new Event("input", { bubbles: true }));
      const submitBtn = contactForm.querySelector("button");
      if (submitBtn?.disabled || !contactForm.reportValidity()) {
        return;
      }

      const fd = new FormData(contactForm);
      const raw = Object.fromEntries(fd);
      if (raw.website) return;

      const isId = document.documentElement.lang === "id";
      const ds = contactForm.dataset;
      const statusEl = contactForm.querySelector(".status");
      const prefs = contactForm.querySelector(".preferences");

      const orgEl = contactForm.elements.organiserType;
      const roleVal = (raw.organiserType || "").trim();
      const roleLabel =
        orgEl?.selectedOptions?.[0]?.textContent?.trim() ||
        (isId ? roleNamesId[roleVal] : roleNamesEn[roleVal]) ||
        roleVal;

      const serviceLabels = [...contactForm.querySelectorAll('[name="services"]:checked')]
        .map((cb) => cb.closest("label")?.textContent?.trim() || cb.value)
        .filter(Boolean);

      const extras = [...contactForm.querySelectorAll("[data-extra]")]
        .filter((el) => el.value.trim())
        .map((el) => el.dataset.extra + ": " + el.value.trim());

      const lines = [
        isId
          ? "Halo Retreat Partners, saya ingin mengirim rincian rencana retreat di Bali:"
          : "Hello Retreat Partners, I would like to send my Bali retreat brief:",
        "",
        raw.name?.trim() && (isId ? "Nama: " : "Name: ") + raw.name.trim(),
        roleLabel && (isId ? "Peran: " : "Role: ") + roleLabel,
        raw.contact?.trim() && (isId ? "Kontak balasan: " : "Reply contact: ") + raw.contact.trim(),
        raw.company?.trim() && (isId ? "Perusahaan / merek: " : "Company / brand: ") + raw.company.trim(),
        raw.property?.trim() && "Property: " + raw.property.trim(),
        raw.capacity?.trim() && "Villas / bedrooms: " + raw.capacity.trim(),
        raw.rate?.trim() && "Nightly rate (IDR): " + raw.rate.trim(),
        raw.groupSize?.trim() && (isId ? "Perkiraan tamu: " : "Estimated guests: ") + String(Number(raw.groupSize)),
        raw.dates?.trim() && (isId ? "Tanggal / waktu: " : "Dates / timeline: ") + raw.dates.trim(),
        ...extras,
        serviceLabels.length && (isId ? "Layanan: " : "Services: ") + serviceLabels.join(", "),
        raw.branding && raw.branding !== "unsure" && (isId ? "Merek tamu: " : "Guest branding: ") + raw.branding,
        raw.bookingSupport && raw.bookingSupport !== "none" &&
          (isId ? "Dukungan pemesanan: " : "Booking support: ") +
          raw.bookingSupport +
          (raw.platform?.trim() ? " (" + raw.platform.trim() + ")" : ""),
        (isId ? "Halaman: " : "Page: ") + (ds.source || location.pathname),
      ].filter(Boolean);

      const waUrl = "https://wa.me/6289674072020?text=" + encodeURIComponent(lines.join("\n"));

      if (ds.review === "offline") {
        if (statusEl) {
          statusEl.textContent = isId
            ? "Pratinjau saja. Pesan WhatsApp tidak dibuka."
            : "Preview only. WhatsApp was not opened.";
          statusEl.focus();
        }
        return;
      }

      if (statusEl) {
        statusEl.textContent = isId
          ? "Rincian retreat Anda siap dikirim melalui WhatsApp. "
          : "Your retreat brief is ready in WhatsApp. ";
        const link = document.createElement("a");
        link.href = waUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = isId ? "Buka WhatsApp ↗" : "Open WhatsApp ↗";
        statusEl.append(link);
        statusEl.focus();
      }

      contactForm.dispatchEvent(
        new CustomEvent("rp-form-success", {
          detail: { enquiry_type: roleVal, profile: ds.profile, delivery: "whatsapp" },
        })
      );

      // Silent background API copy when running on live domain
      if (!["localhost", "127.0.0.1"].includes(location.hostname)) {
        try {
          const payload = { ...raw };
          payload.lang = document.documentElement.lang;
          payload.services = fd.getAll("services");
          payload.profile = ds.profile;
          for (const el of contactForm.querySelectorAll("[data-extra]")) delete payload[el.name];
          payload.brief = [
            "Source: " + ds.source,
            "Profile: " + payload.organiserType,
            ...extras,
            "Services: " + (payload.services.join(", ") || "discuss"),
            "Branding: " + payload.branding,
            "Booking support: " + payload.bookingSupport,
            payload.platform && "Platform: " + payload.platform.trim(),
          ].filter(Boolean).join("\n");
          if (payload.groupSize) payload.groupSize = String(Number(payload.groupSize));
          fetch(contactForm.action, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            keepalive: true,
          }).catch(() => {});
        } catch {}
      }

      contactForm.reset();
      if (prefs) prefs.open = false;

      if (!["localhost", "127.0.0.1"].includes(location.hostname)) {
        try {
          window.open(waUrl, "_blank", "noopener,noreferrer");
        } catch {}
      }
    }, true);
  }
})();

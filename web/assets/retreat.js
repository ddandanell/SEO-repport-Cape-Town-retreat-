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

  const header = document.querySelector("header");
  const hero = document.querySelector(".hero");
  const nav = document.querySelector("#nav");
  const toggle = document.querySelector("#toggle");
  const ways = document.querySelector("#ways");
  const choices = document.querySelector("#choices");
  const menuwrap = document.querySelector(".menuwrap");

  // 2. Global Lenis Smooth Scroll synchronized with GSAP ScrollTrigger
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  let lenis = null;

  if (!reduced.matches && window.Lenis && gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    lenis = new window.Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      syncTouch: false,
      autoRaf: false,
    });
    window.__rpLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor glides via Lenis
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const rawHref = a.getAttribute("href") || "";
      let hash = "";
      if (rawHref.startsWith("#")) {
        hash = rawHref;
      } else if (rawHref.includes("#")) {
        try {
          const u = new URL(rawHref, location.href);
          if (u.origin === location.origin && u.pathname === location.pathname) hash = u.hash;
        } catch {}
      }
      if (!hash || hash === "#") return;
      const target = hash === "#top" ? document.body : document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      if (nav?.classList.contains("open") && toggle) toggle.click();
      lenis.scrollTo(hash === "#top" ? 0 : target, {
        offset: hash === "#top" ? 0 : -84,
        duration: 1.12,
      });
      if (hash !== "#top" && history.pushState) {
        history.pushState(null, "", hash);
      }
    });
  }

  // 3. Smart fixed glass header + passive hero scroll progress variable
  let scrollProgress = 0;
  let rafPending = false;
  const syncScroll = () => {
    rafPending = false;
    const y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 28);
    if (hero && !reduced.matches) {
      const h = hero.offsetHeight || 1;
      if (y <= h * 1.2) {
        scrollProgress = Math.max(0, Math.min(1, y / h));
        hero.style.setProperty("--hero-p", scrollProgress.toFixed(3));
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

  // 4. Home starts via native autoplay, even before this module runs.
  // Other routes wait for the hero to be visible before loading their film.
  const film = hero?.querySelector(".hero-film");
  const controls = hero?.querySelector(".film-controls");
  if (film && controls && film.canPlayType("video/mp4")) {
    const button = controls.querySelector(".film-toggle");
    const caption = controls.querySelector(".film-caption");
    const timeline = controls.querySelector(".film-timeline");
    const portrait = matchMedia("(max-aspect-ratio: 1/1)");
    const connection = navigator.connection;
    const [vertical, horizontal] = film.querySelectorAll("source");
    const sourceForViewport = () => portrait.matches
      ? vertical?.src ?? film.dataset.portrait
      : horizontal?.src ?? film.dataset.landscape;
    const saveData = () => connection?.saveData || (!vertical && /^(slow-)?2g$/.test(connection?.effectiveType));
    const indonesian = document.documentElement.lang === "id";
    const playLabel = indonesian ? "Lanjutkan video latar" : "Resume background video";
    let userPaused = false;
    let waitingForGesture = false;
    const showPoster = () => {
      hero.classList.remove("has-frame");
      film.classList.add("awaiting-playback");
    };
    showPoster();
    film.defaultMuted = true;
    film.muted = true;
    film.playsInline = true;
    const pauseLabel = indonesian ? "Jeda video latar" : "Pause background video";
    const scenes = film.dataset.scenes.split("|").map(cue => {
      const [frame, label] = cue.split(":");
      const segment = document.createElement("span");
      timeline.append(segment);
      return { start: Number(frame) / 24, label, segment };
    });
    let current = -1;
    const canObserve = "IntersectionObserver" in window;
    let visible = !canObserve || (film.autoplay && hero.getBoundingClientRect().bottom > 0);
    // Avoid restarting a request the HTML parser has already made.
    let activeSource = film.autoplay ? film.currentSrc || sourceForViewport() : "";
    let requested = !reduced.matches && !saveData();
    let failed = false;
    let attempt = 0;

    const updateScene = () => {
      if (!Number.isFinite(film.duration)) return;
      const time = film.currentTime;
      let i = scenes.length - 1;
      while (i > 0 && time < scenes[i].start) i--;
      const { start, label, segment } = scenes[i];
      if (i !== current) {
        current = i;
        caption.textContent = label;
        scenes.forEach(({ segment }, n) => {
          segment.classList.toggle("complete", n < i);
          segment.classList.toggle("current", n === i);
        });
        if (!reduced.matches) caption.animate?.(
          [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 400, easing: "ease-out" }
        );
      }
      const end = scenes[i+1]?.start ?? film.duration;
      segment.style.setProperty("--played", ((time - start) / (end - start)).toFixed(3));
    };
    const setPlaying = playing => {
      controls.hidden = failed || (!playing && !userPaused);
      controls.classList.toggle("is-playing", playing);
      button.setAttribute("aria-label", playing ? pauseLabel : playLabel);
    };
    const syncFilm = () => {
      const id = ++attempt;
      if (failed || !visible || document.hidden || !requested) {
        film.pause();
        return;
      }
      const src = sourceForViewport();
      if (activeSource !== src) {
        showPoster();
        activeSource = src;
        film.src = src;
      }
      film.muted = true;
      if (!film.paused) return;
      film.play().catch(error => {
        if (attempt !== id) return;
        if (!film.paused) return;
        waitingForGesture = error.name === "NotAllowedError";
        showPoster();
        setPlaying(false);
      });
    };
    const onPlaying = () => {
      if (film.paused) return;
      if (!requested || !visible || document.hidden) {
        film.pause();
        return;
      }
      waitingForGesture = false;
      film.classList.remove("awaiting-playback");
      hero.classList.add("has-frame");
      updateScene();
      setPlaying(true);
    };
    film.addEventListener("playing", onPlaying);
    film.addEventListener("timeupdate", updateScene);
    film.addEventListener("pause", () => {
      if (!film.paused) return;
      if (!userPaused && film.currentTime < 0.1) showPoster();
      if (!userPaused && requested && visible && !document.hidden) waitingForGesture = true;
      setPlaying(false);
    });
    const onError = event => {
      // WebKit also reports an error for a source skipped by its media query.
      if (event && event.target !== film && event.target.src !== activeSource) return;
      failed = true;
      film.autoplay = false;
      controls.hidden = true;
      showPoster();
    };
    film.addEventListener("error", onError, true);
    button.addEventListener("click", () => {
      userPaused = !film.paused;
      requested = !userPaused;
      syncFilm();
    });
    if (canObserve) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncFilm();
      }).observe(hero);
    }
    const respectPreferences = () => {
      if (reduced.matches || saveData()) {
        requested = false;
        syncFilm();
      }
    };
    reduced.addEventListener("change", respectPreferences);
    connection?.addEventListener?.("change", respectPreferences);
    portrait.addEventListener("change", syncFilm);
    document.addEventListener("visibilitychange", syncFilm);
    window.addEventListener("pageshow", syncFilm);
    window.addEventListener("pagehide", () => film.pause());
    // Retry once on a trusted interaction if the browser denied autoplay.
    const unlock = () => {
      if (!waitingForGesture || !visible || !requested || document.hidden) return;
      waitingForGesture = false;
      syncFilm();
    };
    document.addEventListener("touchend", unlock, { passive: true });
    document.addEventListener("click", unlock);
    document.addEventListener("keydown", unlock);
    film.addEventListener("canplay", () => {
      if (film.paused && !waitingForGesture && requested) syncFilm();
    });
    if (film.error || (activeSource && film.currentSrc && film.networkState === film.NETWORK_NO_SOURCE)) onError();
    if (!failed && !film.paused && film.readyState >= film.HAVE_CURRENT_DATA) onPlaying();
    syncFilm();
  }

  const heroCanvas = hero?.querySelector("[data-hero-canvas]");
  const embedSlot = hero?.querySelector(".hero-embed-slot");
  if (hero && heroCanvas && !reduced.matches) {
    let pointerX = 0.5;
    let pointerY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;
    let heroVisible = true;

    if (finePointer.matches) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        targetX = Math.max(0, Math.min(1, (e.clientX - r.left) / (r.width || 1)));
        targetY = Math.max(0, Math.min(1, (e.clientY - r.top) / (r.height || 1)));
        hero.style.setProperty("--px", ((targetX - 0.5) * 2).toFixed(3));
        hero.style.setProperty("--py", ((targetY - 0.5) * 2).toFixed(3));
      }, { passive: true });
    }

    // A film replaces the animated canvas. Never run two renderers together.
    if (!film) {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          heroVisible = entries[0]?.isIntersecting ?? true;
        }, { threshold: 0.01 }).observe(hero);
      }

      // Optional Unicorn Studio embed auto-mounter when data-unicorn-studio is populated
      const unicornId = embedSlot?.dataset.unicornStudio?.trim();
      if (unicornId && embedSlot) {
        embedSlot.hidden = false;
        const mount = document.createElement("div");
        mount.setAttribute("data-us-project", unicornId);
        mount.style.cssText = "width:100%;height:100%";
        embedSlot.append(mount);
      }

      // Optional FFmpeg WebP frame-sequence scroll scrubber when data-frame-sequence is populated
      const seqPattern = embedSlot?.dataset.frameSequence?.trim();
      const seqCount = Number(embedSlot?.dataset.frameCount || 0);
      if (seqPattern && seqCount > 1) {
        const ctx2d = heroCanvas.getContext("2d");
        heroCanvas.style.mixBlendMode = "normal";
        heroCanvas.style.opacity = "1";
        const frames = new Array(seqCount);
        let currentFrame = 0;
        const frameUrl = (idx) =>
          seqPattern.replace("%04d", String(idx + 1).padStart(4, "0"));
        const drawCover = (img) => {
          if (!ctx2d || !img || !img.complete || !img.naturalWidth) return;
          const dpr = Math.min(window.devicePixelRatio || 1, 1.85);
          const w = Math.round(hero.clientWidth * dpr);
          const h = Math.round(hero.clientHeight * dpr);
          if (heroCanvas.width !== w || heroCanvas.height !== h) {
            heroCanvas.width = w;
            heroCanvas.height = h;
          }
          const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          ctx2d.clearRect(0, 0, w, h);
          ctx2d.drawImage(img, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
        };
        const loadFrame = (i) => {
          if (frames[i]) return;
          const im = new Image();
          im.decoding = "async";
          im.src = frameUrl(i);
          im.onload = () => { if (i === currentFrame) drawCover(im); };
          frames[i] = im;
        };
        loadFrame(0);
        const preloadRest = () => { for (let i = 1; i < seqCount; i++) loadFrame(i); };
        if ("requestIdleCallback" in window) requestIdleCallback(preloadRest);
        else setTimeout(preloadRest, 250);
        if (gsap && ScrollTrigger) {
          ScrollTrigger.create({
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.4,
            onUpdate: (self) => {
              currentFrame = Math.min(seqCount - 1, Math.max(0, Math.round(self.progress * (seqCount - 1))));
              drawCover(frames[currentFrame]);
            },
          });
        }
      } else {
        // Interactive WebGL Tropical Golden-Hour Caustics & Horizon Atmosphere Shader (with 2D Canvas fallback)
        let gl = null;
        try {
          gl = heroCanvas.getContext("webgl", {
            alpha: true,
            antialias: false,
            depth: false,
            stencil: false,
            premultipliedAlpha: false,
            powerPreference: "low-power",
          });
        } catch {}

        let program = null;
        let uTime = null;
        let uRes = null;
        let uMouse = null;
        let uScroll = null;

        if (gl) {
          const compile = (type, src) => {
            const sh = gl.createShader(type);
            gl.shaderSource(sh, src);
            gl.compileShader(sh);
            if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
              gl.deleteShader(sh);
              return null;
            }
            return sh;
          };
          const vs = compile(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}");
          const fs = compile(gl.FRAGMENT_SHADER, [
            "precision mediump float;",
            "uniform vec2 u_res;",
            "uniform vec2 u_mouse;",
            "uniform float u_time;",
            "uniform float u_scroll;",
            "float wave(vec2 p, float t){",
            "  float v = sin(p.x * 3.1 + t * 0.55) * cos(p.y * 2.7 - t * 0.42);",
            "  v += 0.55 * sin((p.x + p.y) * 4.6 - t * 0.72);",
            "  v += 0.3 * cos(length(p - u_mouse) * 7.5 - t * 1.05);",
            "  return v;",
            "}",
            "void main(){",
            "  vec2 uv = gl_FragCoord.xy / max(u_res, vec2(1.0));",
            "  vec2 p = uv;",
            "  p.x *= u_res.x / max(u_res.y, 1.0);",
            "  vec2 m = u_mouse;",
            "  m.x *= u_res.x / max(u_res.y, 1.0);",
            "  float t = u_time;",
            "  float w1 = wave(p * 1.15, t);",
            "  float w2 = wave(p * 1.85 + vec2(w1 * 0.14), t * 0.85);",
            "  float caustic = smoothstep(0.35, 1.25, w1 + w2 * 0.65);",
            "  float spot = exp(-3.4 * length(p - vec2(m.x, 1.0 - m.y)));",
            "  float horizon = smoothstep(0.95, 0.12, uv.y) * (1.0 - u_scroll * 0.45);",
            "  vec3 champagne = vec3(0.93, 0.83, 0.64);",
            "  vec3 terracotta = vec3(0.76, 0.46, 0.31);",
            "  vec3 col = mix(terracotta, champagne, 0.72 + 0.28 * sin(t * 0.25 + uv.x * 2.0));",
            "  float alpha = (caustic * 0.12 + spot * 0.14) * (0.45 + 0.55 * horizon);",
            "  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.24));",
            "}"
          ].join("\n"));

          if (vs && fs) {
            program = gl.createProgram();
            gl.attachShader(program, vs);
            gl.attachShader(program, fs);
            gl.linkProgram(program);
            if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
              gl.useProgram(program);
              const buf = gl.createBuffer();
              gl.bindBuffer(gl.ARRAY_BUFFER, buf);
              gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
              const loc = gl.getAttribLocation(program, "a");
              gl.enableVertexAttribArray(loc);
              gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
              uTime = gl.getUniformLocation(program, "u_time");
              uRes = gl.getUniformLocation(program, "u_res");
              uMouse = gl.getUniformLocation(program, "u_mouse");
              uScroll = gl.getUniformLocation(program, "u_scroll");
            } else {
              program = null;
            }
          }
        }

        const ctxFallback = !program ? heroCanvas.getContext("2d") : null;
        const resizeCanvas = () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          const w = Math.max(1, Math.round(hero.clientWidth * (program ? dpr * 0.65 : 0.5)));
          const h = Math.max(1, Math.round(hero.clientHeight * (program ? dpr * 0.65 : 0.5)));
          if (heroCanvas.width !== w || heroCanvas.height !== h) {
            heroCanvas.width = w;
            heroCanvas.height = h;
            if (program && gl) gl.viewport(0, 0, w, h);
          }
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas, { passive: true });

        const startTs = performance.now();
        const tickHero = (now) => {
          if (heroVisible && !document.hidden) {
            pointerX += (targetX - pointerX) * 0.06;
            pointerY += (targetY - pointerY) * 0.06;
            const t = (now - startTs) * 0.001;
            const w = heroCanvas.width;
            const h = heroCanvas.height;
            if (program && gl) {
              gl.clearColor(0, 0, 0, 0);
              gl.clear(gl.COLOR_BUFFER_BIT);
              gl.uniform1f(uTime, t);
              gl.uniform2f(uRes, w, h);
              gl.uniform2f(uMouse, pointerX, pointerY);
              gl.uniform1f(uScroll, scrollProgress);
              gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            } else if (ctxFallback) {
              ctxFallback.clearRect(0, 0, w, h);
              const gx = w * (pointerX * 0.6 + 0.2 + Math.sin(t * 0.5) * 0.06);
              const gy = h * (pointerY * 0.6 + 0.2 + Math.cos(t * 0.4) * 0.06);
              const grad = ctxFallback.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.55);
              grad.addColorStop(0, "rgba(237, 213, 168, 0.18)");
              grad.addColorStop(0.55, "rgba(198, 122, 87, 0.07)");
              grad.addColorStop(1, "rgba(0, 0, 0, 0)");
              ctxFallback.fillStyle = grad;
              ctxFallback.fillRect(0, 0, w, h);
            }
          }
          requestAnimationFrame(tickHero);
        };
        requestAnimationFrame(tickHero);
      }
    }

    // GSAP ScrollTrigger Hero Scrubbing (Atelier Seal rotation + subtle foreground drift, zero clipping)
    if (gsap && ScrollTrigger) {
      const sealImg = hero.querySelector(".hero-seal img");
      if (sealImg) {
        gsap.to(sealImg, {
          rotation: 135,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
      const heroCopy = hero.querySelector(".hero-copy");
      if (heroCopy) {
        gsap.to(heroCopy, {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }
  }

  // 5. GSAP ScrollTrigger 6-Stage Process Rail Scrubbing (#process)
  if (!reduced.matches && gsap && ScrollTrigger) {
    const processSec = document.querySelector("#process");
    const processFill = processSec?.querySelector(".process-fill");
    const stageItems = processSec ? [...processSec.querySelectorAll(".stages li")] : [];
    if (processSec && processFill && stageItems.length) {
      stageItems[0].classList.add("is-active");
      ScrollTrigger.create({
        trigger: processSec,
        start: "top 74%",
        end: "bottom 56%",
        scrub: 0.45,
        onUpdate: (self) => {
          const p = Math.max(0.08, Math.min(1, self.progress));
          processFill.style.transform = "scaleX(" + p.toFixed(3) + ")";
          const activeCount = Math.max(1, Math.ceil(self.progress * stageItems.length));
          stageItems.forEach((li, idx) => li.classList.toggle("is-active", idx < activeCount));
        },
      });
    }
  }

  // 6. Sync body.nav-open backdrop state, Lenis pause/resume, & outside-backdrop tap-to-close
  if (nav && toggle) {
    nav.setAttribute("data-lenis-prevent", "");
    const syncMenuClass = () => {
      const isOpen = nav.classList.contains("open");
      document.body.classList.toggle("nav-open", isOpen);
      if (lenis) {
        if (isOpen) lenis.stop();
        else lenis.start();
      }
    };
    new MutationObserver(syncMenuClass).observe(nav, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && header && !header.contains(e.target)) {
        toggle.click();
      }
    });
  }

  // 7. Desktop hover-intent for Ways to retreat megamenu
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

  // 8. Mark active route in header and footer navigation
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

  // 9. Pointer-tracked radial champagne light + GSAP Magnetic Pull on Buttons
  if (finePointer.matches) {
    document.querySelectorAll(".button").forEach((btn) => {
      const xTo = (!reduced.matches && gsap)
        ? gsap.quickTo(btn, "x", { duration: 0.36, ease: "power3.out" })
        : null;
      const yTo = (!reduced.matches && gsap)
        ? gsap.quickTo(btn, "y", { duration: 0.36, ease: "power3.out" })
        : null;

      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const lx = e.clientX - r.left;
        const ly = e.clientY - r.top;
        btn.style.setProperty("--mx", lx.toFixed(1) + "px");
        btn.style.setProperty("--my", ly.toFixed(1) + "px");
        if (xTo && yTo) {
          const dx = ((lx / (r.width || 1)) - 0.5) * 9;
          const dy = ((ly / (r.height || 1)) - 0.5) * 6;
          xTo(Math.max(-5, Math.min(5, dx)));
          yTo(Math.max(-3.5, Math.min(3.5, dy)));
        }
      }, { passive: true });

      if (xTo && yTo) {
        btn.addEventListener("pointerleave", () => {
          xTo(0);
          yTo(0);
        }, { passive: true });
      }
    });
  }

  // 10. Sticky detail sub-navigation active section spy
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

  // 11. Staggered below-the-fold scroll-reveal choreography (never hides hero or initial viewport)
  if (!reduced.matches && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(
      ".section h2, .paths > div, .pathrow, .specialty, .team-roles li, .commercial > div, .stages li, .steps li, .time, .bali-ops-showcase, .sun-arc-card, .leadrole, .branches a, .formats > div, .handover .wrap > *, .copy > h3, .copy > img"
    );
    const fold = window.innerHeight * 0.94;
    const rev = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          rev.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -42px 0px", threshold: 0.06 });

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
      if (groupIdx > 0) el.style.setProperty("--d", (groupIdx * 48) + "ms");
      el.setAttribute("data-reveal", "");
      rev.observe(el);
    });
  }

  // 12. Instant hover/touch HTML prefetch + cross-page top gold progress sheen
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

  // 13. Route #contact-form submissions directly through WhatsApp (with silent background API backup)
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

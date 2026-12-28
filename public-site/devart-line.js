/* "Made with ♥ by devart." – the small line at the end of this website. https://devart.build
   <devart-line heart="#ff6b6b"></devart-line>: takes the footer's font, size and colour, and the page's language.
   heart = the client's colour, dot = the full stop (devart's blue). Plays once when it comes into view;
   the mouse makes the heart jump again. Same file on every site: change the master, not a copy. */
if (typeof customElements !== "undefined" && !customElements.get("devart-line")) {
  const TEXT = {
    en: ["Made with", "", "by", ["coffee", "care", "late nights"], "Made with love by devart. Opens devart.build"],
    sq: ["Punuar me", "", "nga", ["kafe", "kujdes", "net pa gjumë"], "Punuar me dashuri nga devart. Hap devart.build"],
    mk: ["Направено со", "", "од", ["кафе", "грижа", "трпение"], "Направено со љубов од devart. Отвора devart.build"],
    de: ["Mit", "gemacht", "von", ["Kaffee", "Sorgfalt", "Geduld"], "Mit Liebe gemacht von devart. Öffnet devart.build"],
  };
  const HEART = "M12 20.6C5.6 16.2 2.4 12.9 2.4 8.9c0-2.9 2.2-5 4.9-5 1.9 0 3.6 1 4.7 2.8 1.1-1.8 2.8-2.8 4.7-2.8 2.7 0 4.9 2.1 4.9 5 0 4-3.2 7.3-9.6 11.7z";
  const LETTERS = [["d","M98.8,880.5c-14,0-26.7-3.6-38-10.7c-11.3-7.1-20.3-16.8-26.9-29C27.3,828.7,24,815,24,799.9c0-15.3,3.3-29.1,9.9-41.3c6.6-12.2,15.5-21.9,26.9-29.1c11.3-7.2,24-10.8,38-10.8c9.9,0,18.9,1.8,27,5.5c8.1,3.7,14.9,8.6,20.6,14.9V644.2h35.6v233h-35.6v-16.8c-5.6,6.3-12.5,11.2-20.6,14.7C117.7,878.7,108.7,880.5,98.8,880.5z M104.6,846.9c13.2,0,23.8-4.4,31.9-13.3c8.1-8.8,12.1-20.2,12.1-34c0-14-4-25.4-12.1-34.1c-8.1-8.7-18.7-13.1-31.9-13.1c-12.9,0-23.5,4.4-31.7,13.1c-8.2,8.7-12.3,20.1-12.3,34.1c0,13.8,4.1,25.1,12.3,34C81.1,842.4,91.6,846.9,104.6,846.9z"],["e","M267.7,880.5c-15.5,0-29.5-3.5-41.9-10.5c-12.4-7-22.2-16.7-29.5-29c-7.2-12.3-10.8-26.1-10.8-41.4c0-15.3,3.6-29.1,10.7-41.3c7.1-12.2,16.8-21.8,29-29c12.2-7.1,25.7-10.7,40.6-10.7c14.5,0,27.2,3.3,38.4,10c11.1,6.7,19.8,15.9,26.2,27.5c6.4,11.7,9.5,24.9,9.5,39.8c0,4.7-0.6,10.4-1.9,16.8H222.1c2.6,10.6,7.9,18.9,15.9,25.1c8,6.1,17.8,9.2,29.5,9.2c8,0,15.4-1.4,22.2-4.2c6.8-2.8,12.6-6.9,17.3-12.3l22.7,23c-7.6,8.8-16.7,15.5-27.5,20.1C291.2,878.2,279.8,880.5,267.7,880.5z M265.1,751.4c-11,0-20.3,2.9-27.8,8.6c-7.6,5.7-12.6,13.6-15.2,23.8h82.9C300.4,762.2,287.1,751.4,265.1,751.4z"],["v","M392.3,877.3l-70.9-155.4h39.5l42.4,99.4l42.7-99.4h37.9l-70.9,155.4H392.3z"],["a","M538.9,880.5c-14,0-26.7-3.6-38-10.7c-11.3-7.1-20.3-16.8-26.9-29c-6.6-12.2-9.9-25.8-9.9-40.9c0-15.3,3.3-29.1,9.9-41.3c6.6-12.2,15.5-21.9,26.9-29.1c11.3-7.2,24-10.8,38-10.8c9.9,0,18.9,1.8,27,5.5c8.1,3.7,14.9,8.6,20.6,14.9v-17.2h35.6v155.4h-35.6v-16.8c-5.6,6.3-12.5,11.2-20.6,14.7C557.9,878.7,548.8,880.5,538.9,880.5z M544.7,846.9c13.2,0,23.8-4.4,31.9-13.3c8.1-8.8,12.1-20.2,12.1-34c0-14-4-25.4-12.1-34.1c-8.1-8.7-18.7-13.1-31.9-13.1c-12.9,0-23.5,4.4-31.7,13.1c-8.2,8.7-12.3,20.1-12.3,34.1c0,13.8,4.1,25.1,12.3,34C521.2,842.4,531.8,846.9,544.7,846.9z"],["r","M635.7,877.3V721.9h35.6v16.2c4.3-6,9.9-10.8,16.7-14.2c6.8-3.4,14.7-5.2,23.8-5.2c15.3,0,28.2,5.9,38.5,17.8l-23.3,24c-5.6-5.6-12.7-8.4-21.4-8.4c-9.9,0-18.1,3.1-24.6,9.4c-6.5,6.3-9.7,16.1-9.7,29.5v86.4H635.7z"],["t","M765.8,877.3V754.3h-37.2v-32.4h37.2v-64.7h35.6v64.7h37.2V754.3h-37.2v123H765.8z"]];
  const CSS = `
:host{display:inline-block;font-size:inherit;line-height:1;white-space:nowrap;letter-spacing:normal;text-transform:none;--h:currentColor;--d:#8fb8ff}
a{position:relative;display:inline-flex;align-items:baseline;gap:.28em;padding-block:1em;margin-block:-1em;color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent;cursor:pointer}
a:focus-visible{outline:2px solid currentColor;outline-offset:.2em;border-radius:.3em}
.t{opacity:.8}
.h{flex:none;width:1.02em;height:1.02em;margin-bottom:-.13em;overflow:visible;color:var(--h)}
.h path{fill:currentColor;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;transform-box:fill-box;transform-origin:50% 62%}
.w{position:relative;display:inline-block;width:0;margin-right:-.28em}
.w::before{content:"\\200b"}
.w span{position:absolute;left:0;top:0;opacity:0}
.n{position:relative;display:inline-block}
.n svg{display:block;height:1.14em;width:auto;aspect-ratio:868/250;margin-bottom:-.041em;overflow:visible;fill:currentColor}
.d{position:absolute;left:93.67%;bottom:0;width:5.44%;aspect-ratio:1;border-radius:50%;background:var(--d)}
.g{flex:none;width:.62em;height:.62em;margin-left:-.02em;align-self:center;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s cubic-bezier(.22,1,.36,1)}
.f{position:absolute;left:0;top:0;width:.52em;height:.52em;margin:-.26em 0 0 -.26em;opacity:0;pointer-events:none;fill:var(--h);overflow:visible}
.wait .d,.wait .g{opacity:0}
.words .h path{opacity:0}
@media (hover:hover){a:hover .t{opacity:1}a:hover .g{transform:translate(.1em,-.1em)}}`;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const spring = "cubic-bezier(.22,1,.36,1)";
  const beat = (el, delay, big) => el.animate([{ scale: 1 }, { scale: 0.84, offset: 0.22 }, { scale: big, offset: 0.5 }, { scale: 0.96, offset: 0.76 }, { scale: 1 }], { duration: 460, delay, easing: "ease-in-out" });

  class DevartLine extends HTMLElement {
    connectedCallback() {
      if (!this.shadowRoot) {
        const root = this.attachShadow({ mode: "open" });
        try { const s = new CSSStyleSheet(); s.replaceSync(CSS); root.adoptedStyleSheets = [s]; } catch { root.appendChild(document.createElement("style")).textContent = CSS; }
        root.appendChild(document.createElement("div"));
      }
      this.draw();
      this.said = new MutationObserver(() => this.draw());
      this.said.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      this.view = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting) && !this.done) { this.done = true; this.view.disconnect(); setTimeout(() => this.play(true), 250); } }, { threshold: 1 });
      if (!this.done) this.view.observe(this);
    }
    disconnectedCallback() { this.said?.disconnect(); this.view?.disconnect(); }

    draw() {
      const lang = (this.getAttribute("lang") || this.parentElement?.closest("[lang]")?.lang || "en").slice(0, 2).toLowerCase();
      const now = TEXT[lang] ? lang : "en";
      if (now === this.now) return;
      this.now = now;
      const [a, b, c, words, label] = TEXT[now];
      this.shadowRoot.lastElementChild.innerHTML = `<a href="https://devart.build/${now === "sq" ? "sq/" : ""}" target="_blank" rel="noopener nofollow" aria-label="${label}"><span class="t">${a}</span><span class="w" aria-hidden="true">${words.map((x) => `<span>${x}</span>`).join("")}</span><svg class="h" viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART}"/></svg>${b ? `<span class="t">${b}</span>` : ""}<span class="t">${c}</span><span class="n"><svg viewBox="18 636 868 250" aria-hidden="true">${LETTERS.map(([k, d]) => `<path data-l="${k}" d="${d}"/>`).join("")}</svg><i class="d"></i></span><svg class="g" viewBox="0 0 10 10" aria-hidden="true"><path pathLength="1" d="M1.2 8.8 8.6 1.4M2.8 1.4H8.6V7.2"/></svg><svg class="f" viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART}"/></svg></a>`;
      const link = (this.link = this.shadowRoot.querySelector("a"));
      for (const [k, v] of [["--h", "heart"], ["--d", "dot"]]) if (this.getAttribute(v)) link.style.setProperty(k, this.getAttribute(v));
      if (!this.done && !calm.matches) link.classList.add("wait");
      link.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && this.done && this.play(false));
    }

    async play(first) {
      const a = this.link;
      if (calm.matches) return a.classList.remove("wait");
      if (this.busy) return;
      this.busy = true;
      try {
        if (first) { a.classList.add("wait", "words"); await this.words(a); }
        a.classList.remove("words");
        await this.jump(a, first);
      } catch { /* taken off the page in the middle */ }
      a.classList.remove("wait", "words");
      this.busy = false;
    }

    // it says a few honest words first, then settles on the heart
    words(a) {
      const h = a.querySelector(".h"), W = [...a.querySelectorAll(".w span")], own = h.getBoundingClientRect().width;
      const push = W.map((s) => s.getBoundingClientRect().width - own), step = 660, all = step * W.length, end = all + 60;
      W.forEach((s, i) => s.animate([{ opacity: 0, transform: "translateY(.7em)", easing: spring }, { opacity: 1, transform: "none", offset: 0.3 }, { opacity: 1, transform: "none", offset: 0.76, easing: "ease-in" }, { opacity: 0, transform: "translateY(-.7em)" }], { duration: step, delay: Math.max(0, i * step - 70), fill: "backwards" }));
      const fr = push.flatMap((x, i) => [{ offset: (i * step) / end, marginRight: x + "px" }, { offset: ((i + 0.66) * step) / end, marginRight: x + "px", easing: "cubic-bezier(.65,0,.35,1)" }]);
      h.animate([...fr, { offset: 1, marginRight: "0px" }], { duration: end });
      return h.firstElementChild.animate([{ opacity: 1, scale: 0 }, { opacity: 1, scale: 1.3, offset: 0.55 }, { opacity: 1, scale: 1 }], { duration: 380, delay: all - 90, easing: spring }).finished;
    }

    // a small heart jumps out, hops over the letters, lands as the full stop, and an arrow points to the website
    jump(a, first) {
      const $ = (s) => a.querySelector(s), h = $(".h"), f = $(".f"), d = $(".d"), n = $(".n svg"), g = $(".g");
      const o = a.getBoundingClientRect(), k = a.offsetWidth / o.width || 1;
      const box = (e) => { const r = e.getBoundingClientRect(); return { x: (r.left - o.left) * k, y: (r.top - o.top) * k, w: r.width * k, h: r.height * k }; };
      const H = box(h), D = box(d), em = parseFloat(getComputedStyle(a).fontSize), half = em * 0.24, from = getComputedStyle(h).color;
      const on = (key) => { const r = box(n.querySelector(`[data-l="${key}"]`)); return { x: r.x + r.w / 2, y: r.y - half }; };
      const P = [{ x: H.x + H.w / 2, y: H.y + H.h * 0.4 }, on("e"), on("a"), { x: D.x + D.w / 2, y: D.y + D.h - half }];
      const hops = [[620, em * 1.15], [400, em * 0.85], [470, em * 0.75]], all = 1490, start = first ? 200 : 330, end = start + all;
      const frames = [], hits = []; let t = 0;
      hops.forEach(([ms, up], i) => {
        const p = P[i], q = P[i + 1], top = Math.min(p.y, q.y) - up, r1 = Math.sqrt(p.y - top), mid = r1 / (r1 + Math.sqrt(q.y - top));
        for (let s = 0; s <= 14; s++) {
          const u = s / 14, y = u < mid ? top + (p.y - top) * (1 - u / mid) ** 2 : top + (q.y - top) * ((u - mid) / (1 - mid)) ** 2;
          const land = Math.max(0, 1 - Math.min(i ? u : 1, 1 - u) * 9), grow = i ? 1 : Math.min(1, 0.4 + u * 2);
          frames.push({ offset: Math.min(1, (t + u * ms) / all), transform: `translate(${(p.x + (q.x - p.x) * u).toFixed(2)}px,${y.toFixed(2)}px) rotate(${((i + u) * 14 - 14).toFixed(1)}deg) scale(${((1 + land * 0.28) * grow).toFixed(3)},${((1 - land * 0.3) * grow).toFixed(3)})` });
        }
        t += ms; hits.push(t);
      });
      if (!first) beat(h.firstElementChild, 0, 1.34);
      f.animate(frames, { duration: all, delay: start });
      f.animate([{ opacity: 1 }, { opacity: 1 }], { duration: all, delay: start });
      f.animate([{ fill: from }, { fill: from, offset: 0.55 }, { fill: getComputedStyle(d).backgroundColor }], { duration: all, delay: start });
      [1, 3].forEach((c, i) => LETTERS.forEach(([l], j) => {
        const far = Math.abs(j - c); if (far > 1) return; const dip = far ? 9 : 30;
        n.querySelector(`[data-l="${l}"]`).animate([{ transform: "none" }, { transform: `translateY(${dip}px)`, offset: 0.22 }, { transform: `translateY(${-dip * 0.3}px)`, offset: 0.58 }, { transform: "none" }], { duration: 420, delay: start + hits[i] - 20, easing: "ease-out" });
      }));
      d.animate([{ opacity: 0 }, { opacity: 0 }], { duration: end });
      d.animate([{ opacity: 1, transform: "scale(2.9,2.1)" }, { opacity: 1, transform: "scale(.8,1.25)", offset: 0.4 }, { opacity: 1, transform: "scale(1.14,.9)", offset: 0.72 }, { opacity: 1, transform: "none" }], { duration: 420, delay: end, easing: "ease-out" });
      beat(h.firstElementChild, end + 60, 1.16);
      a.classList.remove("wait"); // from here on the animations themselves keep the full stop and the arrow back
      g.animate([{ opacity: 0 }, { opacity: 0 }], { duration: end + 140 });
      g.firstElementChild.animate([{ strokeDasharray: "0 1.2" }, { strokeDasharray: "1.2 0" }], { duration: 420, delay: end + 140, easing: spring });
      return g.animate([{ opacity: 1, translate: "-.35em .35em" }, { opacity: 1, translate: "0 0" }], { duration: 420, delay: end + 140, easing: spring }).finished;
    }
  }
  customElements.define("devart-line", DevartLine);
}

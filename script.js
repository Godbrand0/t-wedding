(() => {
  const W = window.WEDDING;
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const fill = (attr, text) => document.querySelectorAll(`[data-${attr}]`).forEach((node) => (node.textContent = text));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ?now=2026-12-19T11:30:00%2B01:00 previews how the page looks at that moment
  const preview = Date.parse(new URLSearchParams(location.search).get("now"));
  const offset = preview ? preview - Date.now() : 0;
  const now = () => Date.now() + offset;
  const at = (time) => Date.parse(`${W.date}T${time}:00${W.utcOffset}`);
  const clock = (time) => {
    const [h, m] = time.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  };
  const maps = (place) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

  /* ---------- Words ---------- */
  const names = W.names.join(" & ");
  const dateText = new Intl.DateTimeFormat("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${W.date}T00:00:00Z`));
  fill("names", names);
  fill("date", dateText);
  fill("place", W.place);
  fill("hashtag", W.hashtag);
  fill("staynote", W.stayNote);
  document.querySelectorAll("[data-rsvp]").forEach((a) => (a.href = W.rsvp));
  document.querySelectorAll("[data-registry]").forEach((a) => (a.href = W.registry));
  $("#welcomeText").append(...W.welcome.map((line) => el("p", "", line)));
  // The families' invitation, as worded on the printed card, after the "You're invited" line
  const families = el("div", "families");
  families.append(el("p", "families-say", "The families of"), el("p", "families-names", W.families.bride),
    el("p", "families-say", "with"), el("p", "families-names", W.families.groom),
    el("p", "families-say", "cordially invite you to the wedding of their children"));
  $("#welcomeText").firstElementChild.after(families);

  /* ---------- Carousel ---------- */
  const track = $("#track");
  W.carousel.forEach((src, i) => {
    const img = el("img");
    img.src = src;
    img.alt = `${names}, photo ${i + 1}`;
    if (i > 2) img.loading = "lazy";
    track.append(img);
  });
  const slideWidth = () => track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
  const positions = () => Math.max(1, W.carousel.length - Math.round(track.clientWidth / slideWidth()) + 1);
  const current = () => Math.round(track.scrollLeft / slideWidth());
  const go = (i) => track.scrollTo({ left: ((i + positions()) % positions()) * slideWidth(), behavior: still ? "auto" : "smooth" });
  const drawPips = () => {
    const count = positions();
    if ($("#pips").children.length !== count) {
      $("#pips").replaceChildren(...Array.from({ length: count }, (_, i) => {
        const pip = el("button");
        pip.type = "button";
        pip.setAttribute("aria-label", `Show photo ${i + 1}`);
        pip.addEventListener("click", () => go(i));
        return pip;
      }));
    }
    [...$("#pips").children].forEach((pip, i) => pip.setAttribute("aria-current", String(i === current())));
  };
  $("#prev").addEventListener("click", () => go(current() - 1));
  $("#next").addEventListener("click", () => go(current() + 1));
  track.addEventListener("scroll", () => requestAnimationFrame(drawPips), { passive: true });
  addEventListener("resize", drawPips);
  drawPips();

  let paused = false;
  const carousel = $(".carousel");
  // a mouse or keyboard pauses it while there; a finger holds it for a while after the last touch
  let restUntil = 0;
  carousel.addEventListener("pointerenter", (event) => event.pointerType === "mouse" && (paused = true));
  carousel.addEventListener("pointerleave", (event) => event.pointerType === "mouse" && (paused = false));
  carousel.addEventListener("focusin", () => (paused = true));
  carousel.addEventListener("focusout", () => (paused = false));
  ["touchstart", "touchmove", "touchend", "touchcancel"].forEach((type) => carousel.addEventListener(type, () => (restUntil = Date.now() + 8000), { passive: true }));
  if (!still) setInterval(() => !paused && Date.now() > restUntil && !document.hidden && go(current() + 1), 4500);

  /* ---------- Faded pictures at the sides ---------- */
  const sides = [$("#sideLeft"), $("#sideRight")];
  sides.forEach((side, s) => W.backdrop.forEach((pair) => {
    const img = el("img");
    img.src = pair[s];
    img.alt = "";
    img.loading = "lazy";
    side.append(img);
  }));
  let shown = -1;
  const showBackdrop = (i) => {
    if (i === shown) return;
    shown = i;
    sides.forEach((side) => [...side.children].forEach((img, j) => img.classList.toggle("on", j === i)));
  };
  showBackdrop(0);

  /* ---------- Order of events ---------- */
  const rows = [];
  W.parts.forEach((part) => {
    const box = el("div", "part reveal");
    const head = el("div", "part-head");
    const where = `${part.venue}, ${part.address}`;
    const link = el("a", "", "Directions →");
    link.href = maps(where);
    link.target = "_blank";
    link.rel = "noopener";
    head.append(el("h3", "", part.name), el("p", "hours", `${clock(part.start)} – ${clock(part.end)}`), el("p", "", where), link);

    const list = el("ol", "timeline");
    part.events.forEach((event) => {
      const row = el("li", "reveal");
      const time = el("time", "", clock(event.time));
      time.dateTime = `${W.date}T${event.time}`;
      const what = el("div", "what");
      what.append(el("h4", "", event.title));
      if (event.note) what.append(el("small", "", event.note));
      row.append(time, what);
      list.append(row);
      rows.push({ row, start: at(event.time), end: at(part.end) });
    });
    box.append(head, list);
    if (part.note) box.append(el("p", "part-note", part.note));
    $("#parts").append(box);
  });

  /* ---------- Countdown ----------
     Before the day: counts down to the church wedding.
     On the day: counts down to the end of whatever is happening, or to the start of what's next. */
  const windows = W.parts.map((part) => ({ name: part.name, start: at(part.start), end: at(part.end) }));
  const phaseOf = (t) => {
    for (const w of windows) {
      if (t < w.start) return { label: `Until the ${w.name.toLowerCase()}`, target: w.start, days: t < w.start - 864e5 };
      if (t < w.end) return { label: `${w.name} in progress`, sub: `ends at ${new Date(w.end).toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Africa/Lagos" })}`, target: w.end, from: w.start };
    }
    return null;
  };

  const units = $("#units");
  // the heading is read out by screen readers, so only write it when the words change
  let heading = "";
  const setHeading = (label, sub) => {
    const words = `${label} ${sub || ""}`;
    if (words === heading) return;
    heading = words;
    $("#phase").replaceChildren(label, ...(sub ? [el("small", "", sub)] : []));
  };
  const tick = () => {
    const t = now();
    const phase = phaseOf(t);
    const bar = $("#bar");

    if (!phase) {
      setHeading("Happily married 💍");
      units.replaceChildren(el("p", "", "Thank you for celebrating with us."));
      bar.hidden = true;
    } else {
      setHeading(phase.label, phase.sub);
      const left = Math.max(0, phase.target - t);
      const parts = [["days", left / 864e5], ["hrs", (left / 36e5) % 24], ["mins", (left / 6e4) % 60], ["secs", (left / 1e3) % 60]];
      const wanted = left >= 864e5 ? parts : parts.slice(1);
      if (units.dataset.size !== String(wanted.length)) {
        units.dataset.size = wanted.length;
        units.replaceChildren(...wanted.map(([label]) => {
          const unit = el("div");
          unit.append(el("b"), el("span", "", label));
          return unit;
        }));
      }
      wanted.forEach(([, value], i) => {
        const digits = units.children[i].firstChild;
        const text = String(Math.floor(value)).padStart(2, "0");
        if (digits.textContent === text) return;
        digits.textContent = text;
        digits.classList.remove("flip");
        void digits.offsetWidth; // restart the drop-in animation
        digits.classList.add("flip");
      });
      bar.hidden = !phase.from;
      if (phase.from) bar.firstChild.style.width = `${(100 * (t - phase.from)) / (phase.target - phase.from)}%`;
    }

    // In the order of events: the latest item that has started is "now"
    const live = rows.filter((r) => r.start <= t && t < r.end).pop();
    $("#oos").classList.toggle("live", Boolean(live)); // red dot on the button while something is happening
    rows.forEach((r) => {
      r.row.classList.toggle("now", r === live);
      r.row.classList.toggle("done", r.start <= t && r !== live);
    });
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- Hymns ----------
     One slide per hymn, with tabs to jump between them. Each hymn's words scroll on their own,
     so the section stays short. */
  const hymnTrack = $("#hymnTrack");
  const hymnTabs = $("#hymnTabs");
  hymnTrack.append(...W.hymns.map((hymn, i) => {
    const slide = el("article", "hymn");
    slide.id = `hymn-${i}`;
    slide.setAttribute("role", "tabpanel");
    slide.setAttribute("aria-label", `${hymn.when}: ${hymn.title}`);
    const words = el("div", "hymn-words");
    words.tabIndex = 0; // so keyboard users can scroll the words
    if (hymn.lyrics.length) {
      hymn.lyrics.forEach((verse) => {
        const lines = verse.split("\n");
        // A first line like "Verse 1", "Chorus", "Bridge (sing twice)" or "Ending" becomes a small label
        const label = /^(verse\b.*|chorus\b.*|refrain\b.*|bridge\b.*|ending\b.*|tag\b.*)$/i.test(lines[0].trim()) ? lines.shift().trim() : "";
        const block = el("p", /^(chorus|refrain|bridge)/i.test(label) ? "chorus" : "");
        if (label) block.append(el("span", "chorus-label", label));
        lines.forEach((line, k) => block.append(...(k ? [el("br"), line] : [line])));
        words.append(block);
      });
    } else {
      words.append(el("p", "hymn-soon", "The words will be added here soon."));
    }
    slide.append(el("p", "hymn-when", hymn.when), el("h3", "hymn-title", hymn.title),
      el("p", "hymn-by", hymn.by), el("p", "hymn-first", `“${hymn.firstLine}”`), words);

    const tab = el("button", "hymn-tab");
    tab.type = "button";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", slide.id);
    tab.append(el("span", "", hymn.when.replace(/ hymn$/i, "")), el("b", "", hymn.title));
    tab.addEventListener("click", () => hymnTrack.scrollTo({ left: i * hymnTrack.clientWidth, behavior: still ? "auto" : "smooth" }));
    hymnTabs.append(tab);
    return slide;
  }));
  const markHymn = () => {
    const shownHymn = Math.round(hymnTrack.scrollLeft / hymnTrack.clientWidth);
    [...hymnTabs.children].forEach((tab, j) => tab.setAttribute("aria-selected", String(j === shownHymn)));
  };
  hymnTrack.addEventListener("scroll", () => requestAnimationFrame(markHymn), { passive: true });
  markHymn();

  /* ---------- Story, party, stay, Q&A ---------- */
  $("#storyText").append(...W.story.map((text) => el("p", "reveal", text)));
  W.storyPhotos.forEach((src) => {
    const img = el("img", "reveal wipe");
    img.src = src;
    img.alt = names;
    img.loading = "lazy";
    $("#storyPhotos").append(img);
  });
  W.storyQA.forEach(([q, a]) => $("#storyQA").append(el("dt", "reveal", q), el("dd", "reveal", a)));

  // Wedding party: photo cards. Tapping one opens that side's people one at a time, starting with the one tapped.
  const sideName = { bride: "The Bride's Side", groom: "The Groom's Side" };
  [["bride", "#brideSide"], ["groom", "#groomSide"]].forEach(([side, list]) => W.party[side].forEach((person, i) => {
    const item = el("li", "member reveal pop");
    const card = el("button", "photo");
    card.type = "button";
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", `${person.name}, ${person.role}. Read more`);
    const img = el("img");
    img.src = person.photo;
    img.alt = "";
    img.loading = "lazy";
    const more = el("span", "more");
    more.append(el("i", "on-touch", "Tap to read more"), el("i", "on-mouse", "Click to read more"));
    card.append(img, more);
    card.addEventListener("click", () => openProfile(side, i));
    item.append(card, el("b", "", person.name), el("span", "", person.role));
    $(list).append(item);
  }));

  const profile = $("#profile");
  const profileTrack = $("#profileTrack");
  const prevPerson = $("#profilePrev");
  const nextPerson = $("#profileNext");
  let slides = [];
  const personShown = () => Math.round(profileTrack.scrollLeft / profileTrack.clientWidth);
  const updateProfile = () => {
    const i = Math.min(personShown(), slides.length - 1);
    prevPerson.disabled = i === 0; // the carousel stops at the first and last person of the side
    nextPerson.disabled = i === slides.length - 1;
    $("#profileCount").textContent = `${i + 1} of ${slides.length}`;
    slides.forEach((slide, j) => slide.setAttribute("aria-hidden", String(j !== i)));
  };
  const openProfile = (side, index) => {
    $("#profileSide").textContent = sideName[side];
    slides = W.party[side].map((person, i) => {
      const slide = el("article", "slide");
      slide.setAttribute("aria-label", `${person.name}, ${i + 1} of ${W.party[side].length}`);
      const img = el("img");
      img.src = person.photo;
      img.alt = person.name;
      const text = el("div", "slide-text");
      text.append(el("h3", "", person.name), el("p", "slide-role", person.role), el("p", "slide-tag", person.tag),
        ...person.bio.split("\n\n").map((words) => el("p", "", words)));
      slide.append(img, text);
      return slide;
    });
    profileTrack.replaceChildren(...slides);
    profile.showModal();
    profileTrack.scrollTo({ left: index * profileTrack.clientWidth, behavior: "instant" });
    updateProfile();
    profileTrack.focus({ preventScroll: true });
  };
  const step = (direction) => profileTrack.scrollBy({ left: direction * profileTrack.clientWidth, behavior: still ? "auto" : "smooth" });
  prevPerson.addEventListener("click", () => step(-1));
  nextPerson.addEventListener("click", () => step(1));
  profileTrack.addEventListener("scroll", () => requestAnimationFrame(updateProfile), { passive: true });
  profile.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  });
  $("#profileClose").addEventListener("click", () => profile.close());
  profile.addEventListener("click", (event) => event.target === profile && profile.close()); // click outside closes
  addEventListener("resize", () => profile.open && profileTrack.scrollTo({ left: personShown() * profileTrack.clientWidth, behavior: "instant" }));

  W.stays.forEach((stay) => {
    const item = el("li", "reveal");
    const link = el("a", "", "View on map →");
    link.href = maps(`${stay.name}, Jos, Plateau`);
    link.target = "_blank";
    link.rel = "noopener";
    item.append(el("b", "", stay.name), el("span", "", stay.distance), el("br"), link);
    $("#stays").append(item);
  });

  W.faq.forEach(([q, a]) => {
    const item = el("details", "reveal");
    item.append(el("summary", "", q), el("p", "", a));
    $("#faqList").append(item);
  });

  W.contacts.forEach(([who, number]) => {
    const link = el("a", "", `${who} · ${number}`);
    link.href = `https://wa.me/234${number.replace(/^0/, "")}`;
    link.target = "_blank";
    link.rel = "noopener";
    const item = el("li", "reveal pop");
    item.append(link);
    $("#contacts").append(item);
  });

  /* ---------- Vines and flowers ----------
     Corners of every section, plus a little flourish under each heading. They draw themselves in as you scroll. */
  const art = (kind, place) => `<svg class="vine ${place} reveal" aria-hidden="true" focusable="false"><use href="#${kind}"/></svg>`;
  document.querySelectorAll(".panel").forEach((panel, i) => {
    const corners = panel.matches(".intro, .closing") ? ["tl", "tr", "bl", "br"] : i % 2 ? ["tr", "bl"] : ["tl", "br"];
    panel.insertAdjacentHTML("afterbegin", corners.map((corner) => art("vine", corner)).join(""));
    panel.querySelector("h2")?.insertAdjacentHTML("afterend", art("flourish", "under"));
  });
  $(".column").insertAdjacentHTML("afterbegin", ["left", "right"].map((side) =>
    `<svg class="edge ${side}" aria-hidden="true" focusable="false"><rect width="100%" height="100%" fill="url(#climb)"/></svg>`).join(""));
  document.querySelectorAll(".part + .part").forEach((part) => part.insertAdjacentHTML("afterbegin", art("flourish", "between")));

  /* ---------- Scrolling: header size, menu, side pictures, fade-ins ---------- */
  const header = $(".masthead");
  addEventListener("scroll", () => header.classList.toggle("compact", scrollY > 80), { passive: true });

  const menu = $("#menu");
  const nav = $("#nav");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      nav.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });

  const links = [...nav.querySelectorAll("a")];
  const panels = [...document.querySelectorAll(".panel[data-bg]")];
  const middle = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      showBackdrop(Number(entry.target.dataset.bg) % W.backdrop.length);
      links.forEach((a) => a.setAttribute("aria-current", String(a.hash === `#${entry.target.id}`)));
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  panels.forEach((panel) => middle.observe(panel));

  /* ---------- Section animations ----------
     Each section rises in, then its contents follow one after another as they come into view. */
  document.querySelectorAll(".panel").forEach((panel) => {
    panel.classList.add("scene");
    [...panel.children].forEach((child) => {
      if (child.matches(".reveal, .vine, h1, h2") || child.querySelector(".reveal")) return;
      child.classList.add("reveal");
    });
  });
  const reveal = new IntersectionObserver((entries) => {
    // things that come into view together appear in a quick cascade, top to bottom
    entries.filter((entry) => entry.isIntersecting).forEach((entry, k) => {
      const node = entry.target;
      if (k && !node.matches(".vine")) { // vines keep their own timing
        node.style.transitionDelay = `${Math.min(k, 8) * 0.1}s`;
        setTimeout(() => (node.style.transitionDelay = ""), 3500);
      }
      node.classList.add("in");
      reveal.unobserve(node);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  const startReveals = () => document.querySelectorAll(".reveal, .scene").forEach((node) => reveal.observe(node));

  /* ---------- Loading screen ----------
     Stays up until the fonts and first photos are ready (and long enough to enjoy the rings drawing),
     then fades away while the page comes in. Shorter on a second visit in the same session. */
  const loaderBar = $("#loaderBar");
  const ready = (img) => (img.complete ? Promise.resolve() : new Promise((done) => {
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
  }));
  const waits = [document.fonts ? document.fonts.ready : Promise.resolve(), ...[...track.querySelectorAll("img")].slice(0, 3).map(ready)];
  let doneCount = 0;
  waits.forEach((wait) => wait.then(() => (loaderBar.style.width = `${10 + (90 * ++doneCount) / waits.length}%`)));
  let seenBefore = false;
  try {
    seenBefore = sessionStorage.getItem("loaded") === "yes";
    sessionStorage.setItem("loaded", "yes");
  } catch {}
  const pause = (ms) => new Promise((done) => setTimeout(done, ms));
  Promise.race([Promise.all([...waits, pause(still || seenBefore ? 700 : 2600)]), pause(7000)]).then(async () => {
    loaderBar.style.width = "100%";
    await pause(250);
    document.documentElement.classList.add("ready");
    setTimeout(() => $("#loader").remove(), 1400);
    setTimeout(startReveals, 400);
  });

  /* ---------- Add to calendar (both events) ---------- */
  $("#calendar").addEventListener("click", () => {
    const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
    const escape = (text) => text.replace(/([,;\\])/g, "\\$1");
    const events = W.parts.flatMap((part, i) => [
      "BEGIN:VEVENT", `UID:${W.date}-${i}@purdam-and-bolaji`, `DTSTAMP:${stamp(Date.now())}`,
      `DTSTART:${stamp(at(part.start))}`, `DTEND:${stamp(at(part.end))}`,
      `SUMMARY:${escape(`${names} · ${part.name}`)}`, `LOCATION:${escape(`${part.venue}, ${part.address}`)}`,
      "END:VEVENT",
    ]);
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding//EN", ...events, "END:VCALENDAR"].join("\r\n");
    const link = el("a");
    link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    link.download = "purdam-and-bolaji.ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
})();

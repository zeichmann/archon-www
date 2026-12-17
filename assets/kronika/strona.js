(() => {
  const root = document.getElementById("bbt-kierunki");
  const book = bladesBetweenTurnsCatalogue;
  const assetBase = new URL(".", document.currentScript.src);
  const art = Object.fromEntries(Object.entries(book.art).map(([key, path]) => [key, new URL(path, assetBase).href]));
  const files = "ABCDEFGHI";
  const {roman, bonus, phaseColours} = book.layout.cycle;
  const scenes = ["board3d", "board2d", "arena"];
  const armies = ["light", "dark"];
  const groups = ["all", ...armies, "elemental"];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const paintingFor = id => book.art["folio-" + id] ? "folio-" + id : id;

  function artBackground(element, property, key) {
    element.style.setProperty(property, 'url("' + art[key] + '")');
  }

  function pose(element, number) {
    element.style.backgroundPosition = (number % 4) * 100 / 3 + "% " + Math.floor(number / 4) * 100 / 3 + "%";
  }

  function imageFor(image, key, alt) {
    if (image.src !== art[key]) image.src = art[key];
    if (alt !== undefined) image.alt = alt;
  }

  function marker(parent, className, text) {
    const span = document.createElement("span");
    if (className) span.className = className;
    if (text !== undefined) span.textContent = text;
    parent.append(span);
    return span;
  }

  function drawSquares(grid, squareClass) {
    grid.replaceChildren();
    book.layout.rows.forEach((row, rank) => {
      [...row].forEach((tone, file) => {
        const square = marker(grid, squareClass);
        square.dataset.tone = tone;
        square.setAttribute("aria-hidden", "true");
        if (book.layout.powerPoints.includes(files[file] + (rank + 1))) {
          square.dataset.power = "";
          square.classList.add("power-point");
        }
      });
    });
  }

  function prepareBoard(page, withArmy) {
    const paper = page.querySelector(".board-paper");
    const board = paper.querySelector(".board-marks");
    const fileLabels = paper.querySelector(".file-labels");
    const rankLabels = paper.querySelector(".rank-labels");
    fileLabels.replaceChildren();
    rankLabels.replaceChildren();
    [...files].forEach((file, index) => {
      marker(fileLabels, "", file);
      marker(rankLabels, "", index + 1);
    });
    drawSquares(board, "square");
    if (!withArmy) return null;
    marker(board, "route-line");
    marker(board, "destination");
    const moving = {};
    book.layout.pieces.forEach(([position, slot]) => {
      const piece = marker(board, "unit");
      piece.style.setProperty("--file", files.indexOf(position[0]));
      piece.style.setProperty("--rank", Number(position[1]) - 1);
      pose(piece, book.units[slot].plate);
      if (position === "A1" || position === "I1") {
        piece.classList.add("moving-unit");
        moving[position === "A1" ? "light" : "dark"] = piece;
      }
    });
    return moving;
  }

  function prepareHome(page) {
    const sections = [...page.querySelectorAll('.edition-nav > a[href^="#"]')].map(link => ({
      link, target: document.querySelector(link.hash)
    })).reverse();
    const mastDownload = page.querySelector(".mast-download");

    let active = sections.find(item => item.link.hasAttribute("aria-current"));
    function highlightSection() {
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = bottom ? sections[0] : sections.find(item =>
        item.target.getBoundingClientRect().top <= innerHeight * .32 &&
        (item.link.hash !== "#blades-cycle" || getComputedStyle(item.link).display !== "none")
      );
      if (current && current !== active) {
        active?.link.removeAttribute("aria-current");
        current.link.setAttribute("aria-current", "location");
        if (current.link.hash === "#blades-download") mastDownload.setAttribute("aria-current", "location");
        else mastDownload.removeAttribute("aria-current");
        active = current;
      }
    }
    window.addEventListener("scroll", highlightSection, { passive: true });
    window.addEventListener("resize", highlightSection);
    // The top link is selected in HTML. Scroll and resize keep it in sync.
    if (location.hash) requestAnimationFrame(highlightSection);

    const embers = page.querySelector(".embers");
    if (embers && !reducedMotion.matches) {
      for (let i = 0; i < 29; i++) {
        const spark = document.createElement("i");
        spark.style.left = (i * 13 % 61) + "%";
        spark.style.bottom = (i * 19 % 28) + "%";
        spark.style.animationDelay = -(i * 1.53) + "s";
        embers.append(spark);
      }
    }
  }

  function prepareZoom(dialog, onZoom) {
    const area = dialog.querySelector(".zoom-area");
    const toggle = dialog.querySelector(".zoom-toggle");

    function setZoom(enabled, pointer) {
      area.classList.toggle("zoomed", enabled);
      toggle.setAttribute("aria-pressed", String(enabled));
      if (!enabled) {
        area.removeAttribute("tabindex");
        return;
      }
      onZoom?.();
      const bounds = area.getBoundingClientRect();
      const x = pointer ? (pointer.clientX - bounds.left) / bounds.width : .5;
      const portrait = area.querySelector(".folio-full:not([hidden])");
      const y = pointer ? (pointer.clientY - bounds.top) / bounds.height : portrait ? .37 : .5;
      area.scrollLeft = area.scrollWidth * x - area.clientWidth / 2;
      area.scrollTop = area.scrollHeight * y - area.clientHeight / 2;
      area.tabIndex = 0;
      area.focus({ preventScroll: true });
    }

    toggle.addEventListener("click", () => setZoom(!area.classList.contains("zoomed")));
    // Touch uses native scrolling. A mouse can drag the enlarged image as well.
    let drag;
    area.addEventListener("pointerdown", event => {
      drag = null;
      if (event.pointerType !== "mouse" || event.button !== 0 || !area.classList.contains("zoomed")) return;
      drag = { x: event.clientX, y: event.clientY, left: area.scrollLeft, top: area.scrollTop };
      area.setPointerCapture(event.pointerId);
    });
    area.addEventListener("pointermove", event => {
      if (!drag || !area.hasPointerCapture(event.pointerId)) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (Math.hypot(dx, dy) > 4) drag.moved = true;
      area.scrollLeft = drag.left - dx;
      area.scrollTop = drag.top - dy;
    });
    area.addEventListener("click", event => {
      if (!drag?.moved) setZoom(!area.classList.contains("zoomed"), event);
    });
    dialog.addEventListener("close", () => setZoom(false));
    return () => setZoom(false);
  }

  function prepareSlideshow(dialog, word) {
    const play = dialog.querySelector(".autoplay");
    const still = dialog.querySelector(".large-still");
    const titles = ["scene3d", "scene2d", "sceneArena"];
    let frame = 0;
    let timer;
    const resetZoom = prepareZoom(dialog, () => autoplay(false));

    function display(index) {
      resetZoom();
      frame = (index + scenes.length) % scenes.length;
      const key = scenes[frame];
      imageFor(still, key, word(key + "Alt"));
      dialog.querySelector(".scene-name").textContent = word(titles[frame]);
      dialog.querySelector(".large-caption").textContent = word(key + "Caption");
    }

    function autoplay(enabled) {
      if (enabled) resetZoom();
      clearInterval(timer);
      timer = enabled ? setInterval(() => display(frame + 1), 5500) : null;
      play.textContent = enabled ? play.dataset.stop : play.dataset.start;
    }

    function step(direction) {
      autoplay(false);
      display(frame + direction);
    }

    play.addEventListener("click", () => autoplay(!timer));
    dialog.querySelectorAll("[data-frame]").forEach(button => {
      button.addEventListener("click", () => step(Number(button.dataset.frame)));
    });
    dialog.addEventListener("keydown", event => {
      if (event.target.closest(".zoomed")) return;
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    });
    dialog.addEventListener("close", () => autoplay(false));

    return function open(scene, startPlaying = false) {
      display(scenes.indexOf(scene));
      autoplay(startPlaying && !reducedMotion.matches);
      dialog.showModal();
    };
  }

  function createPage(page) {
    const key = page.id === "bbt-atlas" ? "atlas" : "duel";
    const isAtlas = key === "atlas";
    const defaultSide = isAtlas ? "light" : "dark";
    const defaults = { light: "valkyrie", dark: isAtlas ? "sorceress" : "manticore", elemental: "elemental-air" };
    const query = new URLSearchParams(location.search);
    const firstSide = armies.includes(query.get("side")) ? query.get("side") : defaultSide;
    const lang = document.documentElement.lang;
    const otherLanguage = lang === "en" ? "pl" : "en";
    const alternatePage = page.querySelector("a.language-control").href;
    const languageVisit = "bbt:language:" + key;
    if (query.get("lang") === otherLanguage) {
      const target = new URL(alternatePage);
      query.delete("lang");
      target.search = query.toString();
      target.hash = location.hash;
      location.replace(target.href);
      return;
    }
    const defaultScene = isAtlas ? "board3d" : "arena";
    const openingPhase = side => side === "light" ? 3 : 2;
    const requestedPhase = roman.indexOf(query.get("phase"));
    const defaultPhase = requestedPhase < 0 ? openingPhase(firstSide) : requestedPhase;
    const defaultTrial = "solstice";
    const byUnitId = new Map(book.units.map(unit => [unit.id, unit]));
    const pair = {};
    if (!isAtlas) {
      for (const side of armies) {
        const requested = byUnitId.get(query.get(side));
        pair[side] = requested?.side === side ? requested.id : defaults[side];
      }
    }
    const state = {
      lang,
      moved: false, side: firstSide, group: firstSide, unit: pair[firstSide] || defaults[firstSide],
      study: "portrait", selections: {},
      scene: defaultScene, phase: defaultPhase, trial: defaultTrial
    };
    const find = selector => page.querySelector(selector);
    const all = selector => [...page.querySelectorAll(selector)];
    const word = name => book.words[name][state.lang === "en" ? 1 : 0];
    const track = find(".portrait-track");
    const unitTabs = all(".portrait-tab");
    const trials = new Map(book.trials.map(trial => [trial.id, trial]));
    const sun = find(".sun-chapter");
    const dialog = find(".still-dialog");
    const artDialog = find(".art-dialog");
    const collection = group => group === "all" ? book.units : book.units.filter(unit => unit.side === group);
    const unitButton = id => unitTabs.find(button => button.dataset.unit === id);
    // The square board already has an aspect ratio. Build its cells and pieces
    // near the viewport, with the current move even after a language switch.
    let mover;
    function positionPieces() {
      if (!mover) return;
      mover.light.style.setProperty("--file", state.side === "light" && state.moved ? 3 : 0);
      mover.dark.style.setProperty("--file", state.side === "dark" && state.moved ? 5 : 8);
    }

    function buildBoard() {
      mover = prepareBoard(page, isAtlas);
      positionPieces();
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        buildBoard();
      }, { rootMargin: "600px 0px" });
      observer.observe(sun);
    } else {
      buildBoard();
    }

    const phaseButtons = all("button[data-phase]");
    phaseButtons.forEach((button, i) => button.style.setProperty("--tone", phaseColours[i]));
    const showSlides = prepareSlideshow(dialog, word);
    prepareZoom(artDialog);

    function showChoice(buttons, dataName, selection) {
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset[dataName] === selection)));
    }

    function renderHero() {
      const dark = state.side === "dark";
      page.dataset.side = state.side;
      showChoice(all("[data-realm]"), "realm", state.side);
      document.body.dataset.side = state.side;
      if (isAtlas) {
        const note = word(dark ? (state.moved ? "nightEnd" : "nightStart") : (state.moved ? "moveEnd" : "moveStart"));
        const start = dark ? "I1" : "A1", end = dark ? "F1" : "D1";
        find(".lesson-copy h2").textContent = word(dark ? "nightFlight" : "flight");
        positionPieces();
        find(".move-link").setAttribute("aria-pressed", String(state.moved));
        find(".move-label").textContent = word(state.moved ? "undo" : dark ? "nightMove" : "move");
        find(".move-coords").textContent = state.moved ? end + " → " + start : start + " → " + end;
        find(".move-note").textContent = note;
        find(".board-paper").setAttribute("aria-label", word("boardLabel") + ". " + note);
        return;
      }
      renderMatchup();
    }

    // Only the two armies have matchup records. A summoned elemental is a separate bestiary entry.
    function combatant(side) {
      const unit = byUnitId.get(pair[side]);
      const stats = unit.id === "shapeshifter" ? byUnitId.get(pair.light) : unit;
      return { unit, stats, details: unit[lang] };
    }

    function renderMatchup() {
      showChoice(all("[data-pick]"), "pick", state.side);
      for (const side of armies) {
        const {unit, stats, details} = combatant(side);
        const timing = wikiStats[stats.id];
        const panel = find("." + side + "-pick");
        panel.dataset.fighterId = unit.id;
        imageFor(panel.querySelector(".fighter-art"), unit.id);
        panel.querySelector("strong").textContent = details.name;
        panel.querySelector(".fighter-health").textContent = stats.health;
        panel.querySelector(".fighter-damage").textContent = timing.attack === "area" ? stats.force * 6 + "/s" : stats.force;
        panel.querySelector(".fighter-cooldown").textContent = (timing.frames / 60).toLocaleString(lang, {maximumFractionDigits: 2}) + " s";
        find(".score-" + side + " dt").textContent = details.name;
      }
      const {unit, details} = combatant(state.side);
      find(".duel-credit").textContent = details.name + " · " + word(state.side);
      find(".fighter-copy h2").textContent = details.weapon;
      find(".fighter-description").textContent = details.duelTip;
      find(".fighter-profile").hash = unit.id;
      find(".matchup-link").hash = unit.id + "/matchups";

      // The fixed AI sample is independent of the board's interactive light cycle.
      const [,wins,draws,losses] = wikiStats[pair.light].results.find(([id]) => id === pair.dark);
      const total = wins + draws + losses;
      find(".score-light dd").textContent = wins;
      find(".score-draw dd").textContent = draws;
      find(".score-dark dd").textContent = losses;
      const bar = find(".score-track");
      bar.style.setProperty("--wins", (100 * wins / total) + "%");
      bar.style.setProperty("--draws-end", (100 * (wins + draws) / total) + "%");
      renderStartingHealth();
    }

    function renderStartingHealth() {
      const light = bonus[state.phase];
      const rival = state.side === "light" ? pair.dark : pair.light;
      find(".hp-link").hash = ["health", "formula", pair[state.side], rival, roman[state.phase]].join("/");
      for (const side of armies) {
        const {stats, details} = combatant(side);
        const amount = side === "light" ? light : 7 - light;
        const row = find(".start-" + side);
        row.querySelector("dt").textContent = details.name;
        const total = document.createElement("strong");
        total.textContent = (stats.health + amount) + (lang === "pl" ? " PŻ" : " HP");
        row.querySelector("dd").replaceChildren(stats.health + " + " + amount + " = ", total);
      }
    }

    function renderScene() {
      showChoice(all("[data-scene]"), "scene", state.scene);
      imageFor(find(".capture-img"), state.scene, word(state.scene + "Alt"));
      find(".capture-caption").textContent = word(state.scene + "Caption");
    }

    function renderPhase() {
      const light = bonus[state.phase];
      const hp = lang === "pl" ? "PŻ" : "HP";
      sun.dataset.phase = state.phase;
      sun.style.setProperty("--shift", phaseColours[state.phase]);
      showChoice(phaseButtons, "phase", String(state.phase));
      const readout = find(".phase-readout");
      readout.style.setProperty("--advantage", (light / 7 * 100) + "%");
      find(".phase-light b").textContent = "+" + light + " " + hp;
      find(".phase-dark b").textContent = "+" + (7 - light) + " " + hp;
      if (!isAtlas) renderStartingHealth();
    }

    function revealUnit(smooth = false) {
      if (!track.clientWidth) return;
      const button = unitTabs.find(b => b.dataset.unit === state.unit);
      const box = track.getBoundingClientRect();
      const tile = button.getBoundingClientRect();
      const distance = Math.min(0, tile.left - box.left - 3) + Math.max(0, tile.right - box.right + 3);
      if (distance) track.scrollBy({ left: distance, behavior: smooth && !reducedMotion.matches ? "smooth" : "instant" });
    }

    function renderStudy(unit) {
      const summoned = unit.side === "elemental";
      const study = state.study === "study";
      const stage = find(".plate-stage");
      const sheet = find(".study-figure");
      const bookIcon = find(".study-book");
      const name = unit[state.lang].name;
      const view = word(summoned ? "summoning" : "figurine");
      stage.dataset.study = state.study;
      const sprite = summoned ? bookIcon : sheet;
      sheet.hidden = summoned;
      bookIcon.hidden = !summoned;
      [sheet, bookIcon].forEach(el => el.setAttribute("aria-hidden", "true"));
      if (study) {
        sprite.setAttribute("role", "img");
        sprite.setAttribute("aria-hidden", "false");
        sprite.setAttribute("aria-label", view + " · " + name);
      }
      if (!summoned) pose(sheet, unit.plate);
      artBackground(stage, "--plate-ground", summoned ? paintingFor(unit.id) : unit.side === "light" ? "solstice" : "return");
      const inscription = find(".spell-inscription");
      inscription.hidden = !(summoned && study);
      inscription.textContent = unit[state.lang].weapon;
      find('button[data-study="study"]').textContent = view;
      showChoice(all("button[data-study]"), "study", state.study);
      const painting = find(".unit-illustration");
      if (!study) imageFor(painting, paintingFor(unit.id), unit[state.lang].alt);
      painting.hidden = study;
      find(".art-enlarge").setAttribute("aria-label", word("expandArt") + " · " + name + " · " + (study ? view : word("painting")));
    }

    function renderUnit(smooth = false, reveal = true) {
      const unit = byUnitId.get(state.unit);
      const pool = collection(state.group);
      const index = pool.indexOf(unit);
      const details = unit[state.lang];
      showChoice(all("[data-group]"), "group", state.group);
      track.setAttribute("aria-label", word("rosterTitle") + " · " + word(state.group === "all" ? "every" : state.group === "elemental" ? "elementals" : state.group));
      unitTabs.forEach(button => {
        const selected = button.dataset.unit === state.unit;
        button.hidden = state.group !== "all" && byUnitId.get(button.dataset.unit).side !== state.group;
        button.setAttribute("aria-selected", String(selected));
        button.tabIndex = selected ? 0 : -1;
      });
      const profile = find(".unit-profile");
      profile.dataset.side = unit.side;
      profile.setAttribute("aria-labelledby", unitButton(unit.id).id);
      find(".unit-origin").textContent = details.tag;
      find(".unit-name").textContent = details.name;
      find(".wiki-profile").hash = unit.id;
      const versus = find(".unit-versus");
      versus.hidden = !armies.includes(unit.side);
      if (isAtlas && !versus.hidden) versus.href = siteNavigation.duelUrl(unit);
      find(".unit-lore").textContent = details.lore;
      find(".unit-weapon").textContent = details.weapon;
      find(".unit-copy").textContent = details.text;
      const copied = unit.id === "shapeshifter";
      find('[data-copy="baseHealth"]').textContent = word(copied ? "boardHealth" : "baseHealth");
      find(".fact-health").textContent = unit.health;
      // Continuous area damage is six times the base attack force per second.
      const area = unit.id === "phoenix" || unit.id === "banshee";
      find(".fact-force").textContent = copied ? word("copied") : area ? unit.force * 6 + "/s" : unit.force;
      const summoned = unit.side === "elemental";
      find(".fact-travel-label").textContent = word(summoned ? "duration" : "boardRange");
      find(".fact-travel").textContent = summoned ? word("oneDuel") : unit.range + " " + word(unit.range === 5 ? "fiveSquares" : "squares");
      find(".unit-count").textContent = details.name + " · " + (index + 1) + " / " + pool.length;
      renderStudy(unit);
      if (reveal) revealUnit(smooth);
      if (!isAtlas && armies.includes(unit.side) && (unit.side !== state.side || pair[unit.side] !== unit.id)) {
        state.side = unit.side;
        pair[unit.side] = unit.id;
        renderHero();
      }
    }

    function enlargeArt() {
      const unit = byUnitId.get(state.unit);
      const study = state.study === "study", summoned = unit.side === "elemental";
      const painting = find(".folio-full"), model = find(".full-figure"), ground = find(".full-ground");
      const grimoire = find(".full-book"), spell = find(".full-spell");
      if (!study) imageFor(painting, paintingFor(unit.id), unit[state.lang].alt);
      painting.hidden = study;
      ground.hidden = !study;
      model.hidden = !study || summoned;
      grimoire.hidden = !study || !summoned;
      spell.hidden = grimoire.hidden;
      if (study) {
        artBackground(ground, "--plate-ground", summoned ? paintingFor(unit.id) : unit.side === "light" ? "solstice" : "return");
        if (summoned) spell.textContent = unit[state.lang].weapon;
        else pose(model, unit.plate);
      }
      const view = study ? (summoned ? "summoning" : "figurine") : "painting";
      find(".art-caption").textContent = unit[state.lang].name + " · " + word(view);
      artDialog.showModal();
    }

    function renderTrial() {
      const trial = trials.get(state.trial);
      showChoice(all("[data-trial]"), "trial", trial.id);
      const illustration = find(".trial-illustration");
      const key = trial.art || trial.id;
      // Keep the selected trial when its image is still waiting for the viewport.
      if (illustration.hasAttribute("data-src")) illustration.dataset.src = art[key];
      else imageFor(illustration, key);
      find(".trial-brief").dataset.scenario = trial.id;
      find(".trial-location").textContent = [word(trial.side), trial.limit + " " + word(trial.limit < 5 ? "trialLimit" : "trialLong"), trial.target.join(" / ")].join(" · ");
      find(".trial-link").hash = "trials/" + trial.id;
      find(".trial-name").textContent = trial[state.lang].name;
      find(".trial-description").textContent = trial[state.lang].text;
    }

    function renderLanguage() {
      all("img[data-art]").forEach(im => imageFor(im, im.dataset.art));
      page.lang = state.lang;
      if (page.dataset.label) page.setAttribute("aria-label", word(page.dataset.label));
      all("[data-copy]").forEach(el => {
        const copy = word(el.dataset.copy);
        if (el.textContent !== copy) el.textContent = copy;
      });
      all("[data-label]").forEach(el => el.setAttribute("aria-label", word(el.dataset.label)));
      all("[data-alt]").forEach(el => { el.alt = word(el.dataset.alt); });
      all(".language-control").forEach(el => {
        const language = state.lang === "pl" ? "English" : "Polski";
        const alternate = state.lang === "pl" ? "en" : "pl";
        el.textContent = el.closest("footer, .language-list") ? language : alternate.toUpperCase();
        el.lang = alternate;
        el.setAttribute("aria-label", language);
      });
      unitTabs.forEach(button => { button.querySelector("span").textContent = byUnitId.get(button.dataset.unit)[state.lang].name; });
      all("[data-trial]").forEach(button => { button.textContent = trials.get(button.dataset.trial)[state.lang].name; });
      renderHero();
      renderScene();
      renderPhase();
      // ResizeObserver positions the selected tab after the first layout.
      renderUnit(false, !window.ResizeObserver);
      renderTrial();
    }

    function changeUnit(id, smooth) {
      state.unit = id;
      state.selections[state.group] = id;
      renderUnit(smooth);
    }

    function setSelectionParams(url) {
      if (state.side !== defaultSide || query.has("side")) url.searchParams.set("side", state.side);
      else url.searchParams.delete("side");
      if (state.phase !== openingPhase(state.side)) url.searchParams.set("phase", roman[state.phase]);
      else url.searchParams.delete("phase");
      if (isAtlas) return;
      for (const side of armies) {
        if (pair[side] !== defaults[side]) url.searchParams.set(side, pair[side]);
        else url.searchParams.delete(side);
      }
    }

    function updateLanguageLinks() {
      const target = new URL(alternatePage);
      setSelectionParams(target);
      target.hash = location.hash;
      all(".language-control").forEach(link => { link.href = target.href; });
    }

    function writeLocation(fragment) {
      const url = new URL(location.href);
      if (fragment) url.hash = "blades-" + fragment;
      setSelectionParams(url);
      url.searchParams.delete("lang");
      try { history.replaceState(null, "", url); } catch { /* Embedded file viewers may restrict URL changes. */ }
      updateLanguageLinks();
    }

    function selectCollection(group) {
      state.selections[state.group] = state.unit;
      const pool = collection(group);
      const previous = state.selections[group];
      const eligible = id => pool.some(unit => unit.id === id);
      if (isAtlas && armies.includes(group) && state.side !== group) {
        state.side = group;
        state.moved = false;
        state.phase = openingPhase(group);
        renderPhase();
        renderHero();
        writeLocation();
      }
      state.group = group;
      if (pair[group]) state.unit = pair[group];
      else if (eligible(previous)) state.unit = previous;
      else if (!eligible(state.unit)) state.unit = defaults[group] || pool[0].id;
      renderUnit();
    }

    function chooseFighter(side, direction) {
      const pool = collection(side);
      const index = pool.findIndex(unit => unit.id === pair[side]);
      state.selections[state.group] = state.unit;
      state.group = side;
      changeUnit(pool[(index + direction + pool.length) % pool.length].id, false);
      writeLocation(location.hash ? "landing" : "");
    }

    // The translation can wrap differently above the reader's current section.
    const readingPoints = all("main > section, .duel-lower, .phases, .unit-biography, .trial-brief, .site-colophon");
    function readingPosition() {
      const bar = find(".site-mast").getBoundingClientRect().bottom;
      let point = -1, offset = Infinity;
      readingPoints.forEach((element, index) => {
        const distance = bar - element.getBoundingClientRect().top;
        if (distance >= -12 && distance < offset) { point = index; offset = distance; }
      });
      return {point, offset, scroll: window.scrollY};
    }

    page.addEventListener("click", event => {
      if (event.target.closest(".feature-duel")) {
        state.scene = "arena";
        renderScene();
      }
      const languageLink = event.target.closest("a.language-control");
      if (languageLink) {
        if (!(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
          try {
            sessionStorage.setItem(languageVisit, JSON.stringify({ destination: languageLink.href, state, ...readingPosition() }));
          } catch { /* The regular language link works when storage is disabled. */ }
        }
        return;
      }
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.pick || button.dataset.fighter) {
        chooseFighter(button.dataset.pick || button.dataset.fighter, Number(button.dataset.direction || 0));
      } else if (button.dataset.realm || button.dataset.group) {
        selectCollection(button.dataset.realm || button.dataset.group);
        if (button.dataset.group) writeLocation("unit-" + state.unit);
      } else if (button.matches(".move-link")) {
        state.moved = !state.moved; renderHero();
      } else if (button.matches(".arena-link")) {
        showSlides("arena");
      } else if (button.dataset.scene) {
        state.scene = button.dataset.scene;
        renderScene();
      } else if (button.dataset.phase) {
        state.phase = Number(button.dataset.phase);
        renderPhase();
        writeLocation();
      } else if (button.dataset.unit) {
        changeUnit(button.dataset.unit, true);
        writeLocation("unit-" + state.unit);
      } else if (button.dataset.step) {
        const pool = collection(state.group);
        const index = pool.findIndex(unit => unit.id === state.unit);
        const next = (index + Number(button.dataset.step) + pool.length) % pool.length;
        changeUnit(pool[next].id, Math.abs(next - index) === 1);
        writeLocation("unit-" + state.unit);
      } else if (button.dataset.study) {
        state.study = button.dataset.study;
        renderStudy(byUnitId.get(state.unit));
      } else if (button.matches(".art-enlarge")) {
        enlargeArt(); return;
      } else if (button.matches(".close-art")) {
        artDialog.close(); return;
      } else if (button.dataset.trial) {
        state.trial = button.dataset.trial;
        renderTrial();
        writeLocation("trial-" + state.trial);
      } else if (button.matches(".show-game")) {
        showSlides("board3d", true);
      } else if (button.matches(".enlarge-capture")) {
        showSlides(state.scene);
      } else if (button.matches(".close-capture")) {
        dialog.close(); return;
      } else { return; }
    });

    track.addEventListener("keydown", event => {
      const button = event.target.closest("[data-unit]");
      if (!button) return;
      const tabs = unitTabs.filter(item => !item.hidden);
      const last = tabs.length - 1;
      const index = tabs.indexOf(button);
      const next = { Home: 0, End: last, ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + last) % tabs.length }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      changeUnit(tabs[next].dataset.unit, false);
      writeLocation("unit-" + state.unit);
      tabs[next].focus({ preventScroll: true });
    });
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
    artDialog.addEventListener("click", event => { if (event.target === artDialog) artDialog.close(); });
    if (window.ResizeObserver) new ResizeObserver(() => revealUnit()).observe(track);
    function restoreLanguageVisit(value) {
      if (!value || typeof value !== "object") return;
      state.moved = value.moved === true;
      state.side = armies.includes(value.side) ? value.side : defaultSide;
      const pastUnit = byUnitId.get(value.unit);
      state.group = groups.includes(value.group) ? value.group : pastUnit?.side || state.side;
      if (armies.includes(state.group)) state.side = state.group;
      const pool = collection(state.group);
      state.unit = pool.some(unit => unit.id === value.unit) ? value.unit : defaults[state.group] || pool[0].id;
      state.selections = {};
      for (const group of groups) {
        const previous = value.selections?.[group];
        if (collection(group).some(unit => unit.id === previous)) state.selections[group] = previous;
      }
      state.study = value.study === "study" ? "study" : "portrait";
      state.trial = trials.has(value.trial) ? value.trial : defaultTrial;
      state.scene = scenes.includes(value.scene) ? value.scene : defaultScene;
      state.phase = Number.isInteger(value.phase) && roman[value.phase] ? value.phase : defaultPhase;
    }

    function openLinkedEntry() {
      const fragment = location.hash.slice(1);
      const unitId = fragment.replace(/^blades-(?:unit|tab)-/, "");
      const trialId = fragment.replace(/^blades-trial-(?:tab-)?/, "");
      if (unitId !== fragment && byUnitId.has(unitId)) {
        selectCollection(byUnitId.get(unitId).side);
        changeUnit(unitId, false);
        if (!isAtlas) writeLocation();
        find(".bestiary-chapter").scrollIntoView({ behavior: "instant" });
      } else if (trialId !== fragment && trials.has(trialId)) {
        state.trial = trialId;
        renderTrial();
        find(".trials-chapter").scrollIntoView({ behavior: "instant" });
      }
    }

    let visit;
    try {
      visit = JSON.parse(sessionStorage.getItem(languageVisit));
      sessionStorage.removeItem(languageVisit);
    } catch { /* An explicit locale and faction are also available from the URL. */ }
    const switchedLanguage = visit?.destination === location.href;
    // Position deep links and restored language visits using real chapter heights.
    if (location.hash || switchedLanguage) page.classList.add("linked-view");
    if (switchedLanguage) restoreLanguageVisit(visit.state);
    // Each locale already ships the default text, stats and selections.
    // Avoid rebuilding those nodes or calculating the same matchup twice.
    if (!switchedLanguage && !location.search && !location.hash) {
      if (isAtlas) renderHero();
      else {
        for (const side of armies) imageFor(find("." + side + "-pick .fighter-art"), pair[side]);
      }
      renderPhase();
    } else {
      renderLanguage();
      updateLanguageLinks();
    }
    if (switchedLanguage && Number.isFinite(visit.scroll)) {
      document.fonts.ready.then(() => {
        const point = readingPoints[visit.point];
        const bar = find(".site-mast").getBoundingClientRect().bottom;
        const top = point && Number.isFinite(visit.offset)
          ? window.scrollY + point.getBoundingClientRect().top + visit.offset - bar : visit.scroll;
        window.scrollTo({ top, behavior: "instant" });
      });
    } else if (!switchedLanguage) {
      openLinkedEntry();
    }
    prepareHome(page);
    watchArtwork(page);
    window.addEventListener("hashchange", () => {
      if (location.hash && !document.getElementById(location.hash.slice(1))) page.classList.add("linked-view");
      openLinkedEntry();
      updateLanguageLinks();
    });
  }
  createPage(root.querySelector(".bbt-page"));
})();

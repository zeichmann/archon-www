(()=>{
  const $ = (selector, root = document) => root.querySelector(selector);
  const lang = document.documentElement.lang;
  const t = (pl, en) => lang === "pl" ? pl : en;
  const book = bladesBetweenTurnsCatalogue;
  const duelTitle = t("Twarzą w twarz", "Face to Face");
  const duelPage = $(".library-links .nav-cross").getAttribute("href");
  const assetBase = new URL("../", document.currentScript.src);
  const art = id => new URL(book.art[id], assetBase).href;
  const chapters = wikiChapters(t);
  const skills = wikiSkills(t);
  const groups = [t("Przewodnik", "Guide"), t("Zasady gry", "Game rules"), t("Rozgrywka", "Gameplay"), t("Wersja rozwojowa", "Development")];
  const sides = {light: t("Światłość", "Light"), dark: t("Ciemność", "Dark"), elemental: t("Żywiołaki", "Elementals")};
  const travel = {ground: t("Marsz","Ground"), fly: t("Lot","Flight"), teleport: t("Teleportacja","Teleport"), summon: t("Przyzwanie","Summon")};
  const attacks = {shot: t("Pocisk","Projectile"), melee: t("Zwarcie","Melee"), area: t("Obszar","Area"), copy: t("Kopia","Copy")};
  const elements = {earth: t("Ziemia","Earth"), fire: t("Ogień","Fire"), bolt: t("Piorun","Lightning"), ice: t("Lód","Ice"), copy: t("Według rywala","From opponent")};
  const openers = {parry: t("Udana parada","Successful parry"), dodge:t("Unik","Dodge"), feint:t("Zwód","Feint"), heavy:t("Pełne ładowanie","Full charge"), power:t("Moc","Power")};
  const units = book.units.map(unit => ({...unit, ...unit[lang], ...wikiStats[unit.id],
    squares: book.layout.pieces.filter(([,i]) => book.units[i] === unit).map(([field]) => field)}));
  const unitById = new Map(units.map(u => [u.id, u]));
  const unitAt = new Map(book.layout.pieces.map(([field, i]) => [field, units[i]]));
  const {roman, bonus, phaseColours} = book.layout.cycle;
  const hp = t("PŻ","HP");
  const number = n => n.toLocaleString(lang, {maximumFractionDigits:2});
  const time = s => number(s) + " s";
  const damage = u => u.attack === "copy" ? attacks.copy : u.attack === "area" ? `${u.force*6}/s` : u.force;
  const move = u => travel[u.movement] + (u.range ? ` · ${u.range}` : "");
  const cooldown = u => u.frames ? time(u.frames / 60) : attacks.copy;
  const main = $("#content"), nav = $("#contents");
  const query = $("#query"), results = $("#results");
  const escape = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
  const inline = s => escape(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\[([a-z0-9/-]+)\|([^\]]+)\]/g,'<a href="#$1">$2</a>');
  const paths = {
    book: "M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15",
    flag: "M5 22V3m0 1c5-5 9 4 15-1v11c-6 5-10-4-15 1",
    people: "M2 21v-2a7 6 0 0 1 14 0v2M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0m11-3a4 4 0 0 1 0 7m2 3q4 1 4 7",
    keys:"M2 5h20v14H2zM5 9h1m3 0h1m4 0h1m3 0h1M5 12h1m3 0h1m4 0h1m3 0h1M8 15h8",
    board:"M3 3h18v18H3zM9 3v18m6 0V3M3 9h18m0 6H3",
    sun:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
    heart:"M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5z",
    magic:"M4 20 17 7m-6 1 6-1-1 6M5 3v5M2.5 5.5h5M19 14v7m-3.5-3.5h7M19 2l3 3",
    crown:"M4 17 2 6l6 5 4-8 4 8 6-5-2 11zM5 21h14",
    swords:"M4 20 18 6M6 4l14 16M2 2l5 1-4 4zM22 2l-5 1 4 4zM3 13l8 8m2 0 8-8",
    seal:"M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M7 14 4 22l6-3 2-3 2 3 6 3-3-8M12 6l2 3-2 3-2-3z",
    spark:"m12 1 3 8 7 3-7 3-3 8-3-8-7-3 7-3z",
    bolt:"M14 2 4 14h7l-1 8 10-13h-7z",
    earth:"M2 20 9 5l4 8 3-5 6 12zM6 12l3 2 3-2m1 1 1.5 3",
    ice:"M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l3.6-1.5L7 6M20 13l-3.6 1.5L17 18M4 13l3.6 1.5L7 18M20 11l-3.6-1.5L17 6",
    flame:"M12 2c1 6-6 7-4 11l-4-3c-3 9 4 12 8 12s11-4 8-13l-2 3c0-6-4-8-6-10Z",
    columns:"M2 8l10-6 10 6H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20",
    play:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4z",
    moon:"M21 15A10 10 0 0 1 9 3a10 10 0 1 0 12 12Z",
    compare:"M8 5H3v16h5zM21 5h-5v16h5zM12 2v20",
  };
  const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[key]}"/></svg>`;
  const link = (id, label) => `<a href="#${id}">${escape(label)}</a>`;
  const portrait = (u, defer = true) => `<img alt="" decoding="async" ${defer ? "data-src" : 'loading="lazy" src'}="${art("thumb-"+u.id)}">`;
  const nameLink = (u, defer = true) => `<a class="portrait-link" href="#${u.id}">${portrait(u, defer)}<span>${u.name}</span></a>`;
  const caption = (id, title) => `<h2><a href="#${id}">${escape(title)}</a></h2>`;
  const row = cells => `<tr>${cells.map((s,i) => i ? `<td>${inline(s)}</td>` : `<th scope="row">${inline(s)}</th>`).join("")}</tr>`;
  function table([columns, ...rows]) {
    return `<div class="table-wrap"><table><thead><tr>${columns.map(s=>`<th scope="col">${inline(s)}</th>`).join("")}</tr></thead><tbody>${rows.map(row).join("")}</tbody></table></div>`;
  }
  const lines = rows => `<dl class="facts">${rows.map(([term,text]) => `<div><dt>${term}</dt><dd>${inline(text)}</dd></div>`).join("")}</dl>`;
  function mastery(u) {
    const {seconds, remaining, combo, transform} = u.mastery;
    if (seconds) return t(`Wygraj w czasie do ${seconds} s.`,`Win within ${seconds} s.`);
    if (remaining) return t(`Wygraj z co najmniej ${remaining}% PŻ.`,`Win with at least ${remaining}% HP.`);
    if (combo) return openers[skills[u.id].opener]+t(" i trafienie w ciągu 3 s. Wygraj pojedynek.", " and a hit within 3 s. Win the duel.");
    if (transform) return t("Wygraj po przemianie w trybie legendarnym.", "Win after transforming in Legendary mode.");
    return t("Pokonaj rywala z większą początkową pulą życia.", "Defeat a foe with more starting HP.");
  }
  function matchupTable(u) {
    const labels=t(["Wygrane","Remisy","Porażki"],["Wins","Draws","Losses"]);
    function openPair(rival) {
      const title = duelTitle + " · " + u.name + " / " + rival.name;
      return `<a class="pair-link" href="${escape(siteNavigation.duelUrl(u, rival))}" aria-label="${title}" title="${title}">${icon("swords")}</a>`;
    }
    return `<div class="table-wrap">
      <table class="matchup ${u.side}">
        <caption>${t("Bilans postaci","Record for")} · ${u.name}</caption>
        <thead><tr><th scope="col">${t("Rywal","Opponent")}</th>
          ${labels.map((label,i)=>`<th scope="col" class="result-${i}">${label}</th>`).join("")}
          <th scope="col"><span class="read-out">${duelTitle}</span>${icon("swords")}</th>
        </tr></thead>
        <tbody>${u.results.map(([id,...scores])=>`<tr>
          <th scope="row">${nameLink(unitById.get(id))}</th>
          ${scores.map((score,i)=>`<td class="result-${i}">${score}</td>`).join("")}
          <td class="pair-cell">${openPair(unitById.get(id))}</td>
        </tr><tr class="meter" aria-hidden="true"><td colspan="5">
          <div>${scores.map((score,i)=>`<span class="result-${i}" style="flex:${score}"></span>`).join("")}</div>
        </td></tr>`).join("")}</tbody>
      </table>
    </div>`;
  }

  function phaseTable() {
    return `<div class="table-wrap">
      <table class="phases-chart">
        <thead><tr><th scope="col">${t("Faza","Phase")}</th>
        <th scope="col">${sides.light}</th><th scope="col">${sides.dark}</th></tr></thead>
        <tbody>${bonus.map((n,i)=>`<tr>
          <th scope="row"><i style="background:${phaseColours[i]}"></i>${roman[i]}${i===0?t(" · noc"," · night"):i===5?t(" · dzień"," · day"):""}</th>
          ${[n,7-n].map(points=>`<td><span>+${points} ${hp}</span><b style="--level:${points/7*100}%" aria-hidden="true"></b></td>`).join("")}
        </tr>`).join("")}</tbody>
      </table>
    </div>`;
  }

  const heavyElement={bolt:"fire",fire:"bolt",ice:"earth",earth:"ice",copy:"copy"};
  function infusion(u) {
    const [normal,first,second]=skills[u.id].elements;
    const labels=t(["Atak","Ciężki atak","Po mocy I","Po mocy II"],["Attack","Heavy attack","After power I","After power II"]);
    if (normal==="copy") return `<p>${t("Zwykły i ciężki atak mają żywioły rywala. Po każdej z dwóch mocy obowiązuje żywioł z kolumny „Po mocy I” skopiowanej postaci. W starciu dwóch Zmiennokształtnych sprawdź kartę","Normal and heavy attacks use the opponent’s elements. Both powers use the copied fighter’s “After power I” element. For two Shapeshifters, see the profile of the")} ${link("archer/skills",t("Łuczniczki","Archer"))}.</p>`;
    return `<dl class="element-strip">${[normal,heavyElement[normal],first,second].map((e,i)=>
      `<div class="sign-${e}"><dt>${labels[i]}</dt><dd>${icon(e==="fire" ? "flame" : e)}${elements[e]}</dd></div>`).join("")}</dl>`;
  }

  function renderShortcuts(u) {
    const place=u.squares.length
      ? `<a href="#board/map/${u.squares[0]}">${icon("board")}${t("Pokaż na planszy","Show on board")}</a>`
      : `<a href="#spells/summon">${icon("magic")}${t("Przyzwanie","Summon")}</a>`;
    return `<div class="profile-actions">${place}
      <a href="#health/formula/${u.id}">${icon("heart")}${t("Oblicz PŻ","Calculate HP")}</a>
      ${u.results ? `<a href="${escape(siteNavigation.duelUrl(u))}">${icon("swords")}${duelTitle}</a>` : ""}
    </div>`;
  }

  function profile(u) {
    const s = skills[u.id], mage = u.movement === "teleport", summoned = u.side === "elemental";
    const attackName = u.attack === "copy" ? t("Broń rywala", "Opponent’s weapon") : u.weapon;
    const combat = [[t("Atak","Attack"),`${attackName} · ${attacks[u.attack]}`],
      [t("Obrażenia","Damage"),damage(u)], [t("Odnowienie","Cooldown"),cooldown(u)]];
    if (u.frames) {
      combat.push([t("Zamach","Wind-up"),time(u.attack === "area" ? .3 : u.attack === "melee" || u.id === "archer" ? .24 : .2)],
        [t("Ruch na arenie","Arena speed"),number(["golem","troll","elemental-earth"].includes(u.id) ? 2.25 : 3)+t(" pola/s"," tiles/s")]);
    }
    if (u.speed) combat.push([t("Lot pocisku","Projectile speed"),number(u.speed)+t(" pola/s"," tiles/s")]);
    if (u.attack === "area") combat.push([t("Promień / czas","Radius / duration"),u.id==="phoenix" ? t("2,15 pola / 1 s","2.15 tiles / 1 s") : t("1,8 pola / 0,9 s","1.8 tiles / 0.9 s")]);
    const sections = [];
    const section = (id,title,...blocks) => sections.push({id,title,blocks});
    const boardText = summoned ?
      t("Pojawia się losowo po użyciu czaru [spells/summon|Przyzwanie żywiołaka]. Pomija premię koloru i znika po walce. W wersji rozwojowej możesz wybrać go bezpośrednio w [pantheon|Panteonie].",
        "Appears at random through [spells/summon|Summon Elemental]. Ignores colour bonuses and vanishes after combat. In the development build you can pick it directly in [pantheon|the Pantheon].") :
      t(`${u.squares.length===1?"Pole startowe":"Pola startowe"} w pełnej partii — **${u.squares.join(", ")}**. `,`${u.squares.length===1?"Starting square":"Starting squares"} in a full match — **${u.squares.join(", ")}**. `) +
      (mage ? t("Zwykły ruch omija figury i nie zużywa magii. [spells|Siedem czarów] jest dostępnych także z punktu mocy. Każdy wykorzystany czar zmniejsza pulę życia w walce o 1.",
                "Normal movement skips blockers without using magic. [spells|Seven spells] remain available on a power point. Each spent spell reduces duel health by 1.") :
        u.movement === "fly" ? t("[board/fly|Lot] omija zajęte pola, także po przekątnej.", "[board/fly|Flight] ignores occupied squares, including diagonals.") :
          t("[board/ground|Marsz] pozwala skręcać, ale drogę blokują inne figury.", "[board/ground|Ground movement] allows turns, but other pieces block the route."));
    section("battle",t("Na planszy i na arenie","Board and arena"),boardText,{facts:combat},u.text,
      u.attack === "copy" ? t("Do walki bierze bazowe maksimum życia rywala lub 10 PŻ przeciw żywiołakowi. Po zwycięstwie wraca z 10 PŻ. [health/exceptions|Zobacz wyjątki].","Use the opponent’s base maximum health or 10 HP against an Elemental. Return with 10 HP after victory. [health/exceptions|See exceptions].") :
      t("Zobacz [duel/attacks|zasady ataku] i [health/formula|sposób obliczania zdrowia na arenie].", "See [duel/attacks|attack rules] and the [health/formula|arena health formula]."));
    if (u.results) section("matchups",t("Starcia z rywalami","Matchups"),
      t("Każda para rozegrała 12 symulacji AI na trzech arenach, z pełnym zdrowiem na starcie. Po 60 s bez zwycięzcy zapisywano remis. Wygrana daje 2 punkty, remis 1. Przy równej sumie o kolejności decyduje bilans zdrowia. To wyniki symulacji, a pole, rany i taktyka zmieniają przebieg partii.",
        "Each pairing played 12 AI simulations across three arenas, starting at full health. Unresolved fights after 60 s counted as draws. Each win scores 2 and a draw scores 1. Health balance breaks ties. Field colour, wounds and tactics can change your results."),
      {matchups:u.id});
    section("skills",t("Moce i styl","Powers and style"),
      t("Umiejętności działają w [epic|trybie epickim] i [legendary|legendarnym]. Wybierz jedną z dwóch mocy przed rozpoczęciem walki.",
        "Available under [epic|Epic] and [legendary|Legendary] rules. Choose one power before the fight."),
      {facts:[[t("Moc I","Power I"),s.first],[t("Moc II","Power II"),s.second],[t("Styl","Style"),s.style],
        [t("Kombinacja","Combo"),openers[s.opener]+t(" → trafienie w ciągu 3 s. "," → hit within 3 s. ")+s.combo],
        [t("Wsparcie","Support"),s.support]]},
      {infusion:u.id},
      t("[elements|Reakcje] · [elements/heavy|Ciężki atak] · [epic/support|Duety] · [controls/extra|Sterowanie]","[elements|Reactions] · [elements/heavy|Heavy attack] · [epic/support|Duets] · [controls/extra|Controls]"));
    section("legend",t("Talent i przemiana","Talent and transformation"),
      {facts:[[t("Talent","Talent"),s.talent],[t("Przemiana","Form"),`**${s.form}**`],[t("Efekt mocy","Power bonus"),s.support]]},
      t("W [legendary/form|trybie legendarnym] przemiana po trzech punktach przywraca pełną moc. Użyj jej w ciągu 5 s, aby uzyskać dodatkowy efekt. Dar [pantheon/road|Wielkość] zmienia te wartości na 2 punkty i 8 s.", "In [legendary/form|Legendary mode], transforming at three points refills power. Cast within 5 s for the extra effect. The [pantheon/road|Ascension gift] changes these values to 2 points and 8 s."));
    section("mastery",t("Próba mistrzowska","Mastery trial"),mastery(u),t("[replays/mastery|Wszystkie cele mistrzowskie] · [replays/awards|Nagrody w Kronice]","[replays/mastery|All mastery goals] · [replays/awards|Chronicle rewards]"));
    return {id:u.id, title:u.name, lead:u.lore, art:u.id, unit:u, sections};
  }

  const profiles = units.map(profile);
  const articles = [...chapters, ...profiles];
  const byId = new Map(articles.map(a => [a.id, a]));
  nav.insertAdjacentHTML("beforeend", groups.map((group,i) => `<div class="nav-group${i===3?" upcoming":""}"><h2>${group}</h2>${chapters.filter(a => a.group === i).map(a =>
    `<a href="#${a.id}">${icon(a.icon)}${a.id==="wiki" ? t("Start wiki","Wiki home") : a.title}</a>`).join("")}</div>`).join("") +
    `<a class="revision" href="#modes/versions">Preview 3 · ${t("Wersje gry","Game versions")} →</a>`);
  function gallery() {
    return `<div class="section-title">${caption("wiki/roster",t("Postacie","Characters"))}<a class="compare" href="#characters">${icon("compare")}${t("Porównaj statystyki","Compare stats")}</a></div>
      ${Object.entries(sides).map(([side,label],i)=>`<section class="faction ${side}">
      <h3>${icon(["sun","moon","spark"][i])}${label}</h3>
      <div class="portraits">${units.filter(u=>u.side===side).map(u=>`<a href="#${u.id}">${portrait(u)}<span>${u.name.replace("Zmienno", "Zmienno&shy;").replace("Czaro", "Czaro&shy;")}</span></a>`).join("")}</div>
      </section>`).join("")}`;
  }
  function home() {
    return `<div class="home-art" data-part="roster">${gallery()}</div>
      <div class="index-list" data-part="rules">${caption("wiki/rules", t("Zasady i tryby gry","Rules and modes"))}
      ${groups.slice(1).map((group,i)=>`<section><h3>${group}</h3>${chapters.filter(c=>c.group===i+1).map(c=>`<a href="#${c.id}">${icon(c.icon)}${c.title}</a>`).join("")}</section>`).join("")}</div>
      <p class="revision-note">${inline(t("Podstawy dotyczą **Preview 3**. Zaawansowane tryby są opisane osobno. [modes/versions|Porównaj wersje gry].","Core rules cover **Preview 3**. Advanced modes are documented separately. [modes/versions|Compare game versions]."))}</p>`;
  }
  function banner(a, part) {
    const sourceAttr = part ? "data-src" : "src";
    if (a.unit) {
      const u=a.unit;
      return `<div class="profile-head ${u.side}">
        <img class="painting" fetchpriority="high" ${sourceAttr}="${art(book.art["folio-"+u.id] ? "folio-"+u.id : u.id)}" alt="${u.alt}">
        <div><div class="eyebrow">${sides[u.side]}</div><h1>${u.name}</h1>
          <p>${u.lore}</p><dl class="principal">${[[u.attack==="copy" ? t("PŻ na planszy","Board HP") : t("Bazowe PŻ","Base HP"),u.health],[t("Ruch","Move"), move(u)],[t("Obrażenia","Damage"),damage(u)]].map(([label,v])=>`<div><dt>${label}</dt><dd>${v}</dd></div>`).join("")}</dl>
          ${renderShortcuts(u)}
        </div></div>`;
    }
    const landing = a.id==="wiki";
    const duelArt = new URL("../hero-walkiria-smok.jpg",assetBase).href;
    const duelMobile = new URL("../hero-walkiria-smok-mobile.jpg",assetBase).href;
    const artwork = {
      characters:"folio-valkyrie", health:"phoenix", spells:"wizard", victory:"knight",
      epic:"dragon", elements:"elemental-fire", legendary:"sorceress", pantheon:"golem", replays:"shapeshifter"
    };
    const source = a.id==="duel" ? duelArt : art(artwork[a.id] || a.art);
    const image = `<img alt="" fetchpriority="high" ${sourceAttr}="${source}">`;
    return `<div class="banner ${landing ? "front" : artwork[a.id] ? "illustrated" : ""}">
      ${a.id==="duel" ? `<picture><source media="(max-width: 760px) and (max-aspect-ratio: 3/2)" ${sourceAttr}set="${duelMobile}">${image}</picture>` : image}
      <div class="banner-text"><div class="eyebrow">${landing ? "Blades Between Turns" : a.group===3 ? edition(a) : groups[a.group]}</div>
      <h1>${a.title}</h1><p>${a.lead}</p>
      ${landing ? `<div class="quick"><a href="#start">${t("Pierwsze kroki","Getting started")} <span aria-hidden="true">→</span></a><a href="#controls">${icon("keys")}${t("Sterowanie","Controls")}</a></div>`:a.id==="duel" ? `<div class="quick"><a href="${duelPage}">${icon("swords")}${duelTitle}</a></div>`:""}</div></div>`;
  }
  function block(b) {
    if (Array.isArray(b)) return table(b);
    if (b.facts) return lines(b.facts);
    if (b.matchups) return matchupTable(unitById.get(b.matchups));
    if (b.infusion) return infusion(unitById.get(b.infusion));
    if (b==="@mastery") return table([[t("Postać","Character"),t("Warunek","Requirement")],
      ...units.map(u=>[`[${u.id}|${u.name}]`,mastery(u)])]);
    if (b==="@phases") return phaseTable();
    if (b.startsWith("@")) return `<div id="${b.slice(1)}"></div>`;
    return `<p>${inline(b)}</p>`;
  }
  function isNew(a, section) {
    return a.group===3 || (a.id==="controls" && section==="extra") ||
      (a.id==="modes" && section==="appearance") ||
      (a.unit && ["skills","legend","mastery"].includes(section));
  }
  function edition(a, section) {
    if (!isNew(a, section)) return "";
    return `<a class="development" href="#modes/versions">${groups[3]} · ${t("po Preview 3","after Preview 3")}</a>`;
  }
  function reading(a) {
    return `<div class="text-columns"><div class="entries">${a.sections.map(s=>`<section class="entry${a.group===3?" later":""}" data-part="${s.id}">${caption(a.id+"/"+s.id,s.title)}${edition(a,s.id)}${s.blocks.map(block).join("")}</section>`).join("")}</div>
      ${a.sections.length>1 ? `<nav class="on-page" aria-label="${t("W tym artykule","In this article")}"><h2>${t("W tym artykule","In this article")}</h2>${a.sections.map(s=>link(a.id+"/"+s.id,s.title)).join("")}</nav>`:""}</div>`;
  }
  function pagination(a) {
    const pool = a.unit ? profiles : chapters;
    const i=pool.indexOf(a);
    const prev=pool[i-1] || (a.unit && profiles.at(-1)), next=pool[i+1] || (a.unit ? profiles[0] : chapters[0]);
    return `<footer class="paging">${prev?`<a href="#${prev.id}"><small>← ${t("Poprzednia","Previous")}</small>${prev.title}</a>`:""}<a href="#${next.id}"><small>${t("Następna","Next")} →</small>${next.title}</a></footer>`;
  }

  function compare() {
    const target = $("#stats");
    const columns = [
      [t("Postać","Character"), nameLink, u=>u.name],
      [t("Ruch","Move"), move, u=>u.range || 0],
      [hp, u=>u.health, u=>u.health],
      [t("Atak","Attack"), u=>attacks[u.attack], u=>attacks[u.attack]],
      [t("Siła","Damage"), damage, u=>u.attack==="area" ? u.force*6 : u.force],
      [t("Odnowienie","Cooldown"), cooldown, u=>u.frames || Infinity]
    ];
    let side = "all", sort = -1, order = 1;
    target.innerHTML=`<div class="filters">${Object.entries({all:t("Wszystkie","All"),...sides}).map(([id,name])=>`<button data-side="${id}">${name}</button>`).join("")}</div>
      <div class="mobile-order">
        ${select("sort-field",t("Sortuj według","Sort by"),[[-1,t("Kolejność w grze","Game order")],...columns.map(([name],i)=>[i,name])],-1)}
        <button type="button" class="direction" aria-label="${t("Odwróć kolejność","Reverse order")}">↑</button>
      </div>
      <div class="table-wrap"><table><thead><tr>${columns.map(([label],i)=>`<th scope="col"><button data-sort="${i}">${label} <span aria-hidden="true"></span></button></th>`).join("")}</tr></thead><tbody></tbody></table></div>`;
    function update() {
      const shown = units.filter(u=>side==="all" || u.side===side);
      if (sort>=0) {
        const get=columns[sort][2];
        // Copies have no fixed damage or cooldown and summons have no board move.
        const missing = u => sort===1 ? !u.range : [4,5].includes(sort) && !u.frames;
        shown.sort((a,b)=>{
          if (missing(a) || missing(b)) return Number(missing(a))-Number(missing(b));
          return order*(typeof get(a)==="string" ? get(a).localeCompare(get(b),lang) : get(a)-get(b));
        });
      }
      $("#sort-field").value=String(sort);
      $(".direction",target).disabled=sort===-1;
      $(".direction",target).textContent=order===1 ? "↑" : "↓";
      for (const button of target.querySelectorAll("[data-side]")) button.setAttribute("aria-pressed",button.dataset.side===side);
      for (const button of target.querySelectorAll("[data-sort]")) {
        const active=Number(button.dataset.sort)===sort;
        button.parentNode.setAttribute("aria-sort",active ? order===1 ? "ascending":"descending":"none");
        $("span",button).textContent=active ? order===1 ? "↑" : "↓" : "↕";
      }
      $("tbody",target).innerHTML=shown.map(u=>`<tr>${columns.map(([,display],i)=> i?`<td data-label="${columns[i][0]}">${display(u)}</td>`:`<th scope="row">${display(u)}</th>`).join("")}</tr>`).join("");
      watchArtwork(main);
    }
    $("#sort-field").onchange=e=>{
      sort=Number(e.target.value);
      order=[1,2,4].includes(sort)?-1:1;
      update();
    };
    target.onclick=e=>{
      const b=e.target.closest("button");
      if (!b) return;
      if (b.dataset.side) side=b.dataset.side;
      else if (b.matches(".direction")) order*=-1;
      else {
        const column=Number(b.dataset.sort);
        order=sort===column?-order:[1,2,4].includes(column)?-1:1;
        sort=column;
      }
      update();
    };
    update();
  }

  function select(id,label,options,selected) {
    return `<label>${label}<select id="${id}">${options.map(([value,name])=>`<option value="${value}"${selected===value?" selected":""}>${name}</option>`).join("")}</select></label>`;
  }
  function calculator() {
    const area=$("#calculator");
    const list=units.map(u=>[u.id,u.name]);
    area.innerHTML=`<div class="inputs">${select("fighter",t("Postać","Fighter"),list,"knight")}
      ${select("opponent",t("Rywal","Opponent"),list,"dragon")}
      ${select("field",t("Pole i faza","Square and phase"),[[7,t("Stałe jasne","Light")],[0,t("Stałe ciemne","Dark")],...roman.map((phase,i)=>[i+10,t("Zmienne ","Shifting ")+phase])],13)}
      ${select("wounds",t("PŻ na planszy","Board HP"),[])}
      ${select("spells",t("Zużyte czary","Spent spells"),Array.from({length:8},(_,i)=>[i,i]))}
      ${select("wins",t("Wygrane","Wins"),[[0,"0"],[1,"1–2"],[3,"3+"]])}</div><output></output>`;
    function update(reset) {
      const u=unitById.get($("#fighter").value);
      const mage=u.movement==="teleport", shape=u.id==="shapeshifter", elemental=u.side==="elemental";
      const field=Number($("#field").value);
      const light=field>=10?bonus[field-10]:field;
      const colour=u.side==="light"?light:7-light;
      const enemy=unitById.get($("#opponent").value);
      if (reset) {
        $("#wounds").innerHTML=Array.from({length:u.health},(_,i)=>`<option>${u.health-i}</option>`).join("");
        $("#wins").value="0";
        $("#spells").value="0";
      }
      $("#wounds").parentElement.hidden=shape || elemental;
      $("#field").parentElement.hidden=$("#wins").parentElement.hidden=elemental;
      $("#opponent").parentElement.hidden=!shape;
      $("#spells").parentElement.hidden=!mage;
      const base=shape ? enemy.side==="elemental"?10:enemy.health : Number($("#wounds").value);
      const penalty=mage ? Number($("#spells").value):0;
      const extra=Number($("#wins").value)>0 ? 1:0;
      const total=elemental ? u.health : Math.max(1,base+colour-penalty)+extra;
      $("output",area).innerHTML=`<strong>${total} ${hp}</strong><span>${elemental ? t("Bez premii pola","No field bonus") :
        `${base} + ${colour} − ${penalty}${base+colour-penalty<1?" → 1":""} + ${extra} = ${total}`}</span>`;
    }
    area.onchange=e=>update(e.target.id==="fighter");
    update(true);
  }

  const letters="ABCDEFGHI";
  const square=(x,y)=>letters[x]+(y+1);
  const fields=book.layout.rows.flatMap((row,y)=>[...row].map((tone,x)=>({id:square(x,y),x,y,tone})));
  function destinations(from,u) {
    const allowed = new Set();
    if (u.movement!=="ground") {
      for (const {id,x,y} of fields) {
        if (unitAt.get(id)?.side!==u.side && Math.max(Math.abs(x-from.x),Math.abs(y-from.y))<=u.range) allowed.add(id);
      }
    } else {
      const queue=[[from.x,from.y,0]];
      for (const [x,y,d] of queue) {
        if (d>=u.range) continue;
        for (const [cx,cy] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]) {
          if (cx<0 || cy<0 || cx>=9 || cy>=9) continue;
          const id=square(cx,cy), occupant=unitAt.get(id);
          if (allowed.has(id) || occupant?.side===u.side) continue;
          allowed.add(id);
          if (!occupant) queue.push([cx,cy,d+1]);
        }
      }
    }
    return allowed;
  }
  function atlas() {
    const area=$("#board");
    let current=fields.find(f=>f.id==="B5");
    area.innerHTML=`<p>${t("Wybierz figurę, aby zobaczyć jej możliwe ruchy oznaczone złotem. Wybierz dowolne pole, aby porównać premie. Mapa pokazuje początek partii.","Select a piece to see its legal moves in gold. Choose any square to compare bonuses. This map shows the opening position.")}</p>
      <div class="atlas" data-defer-art><div class="squares"><span></span>${[...letters].map(c=>`<span>${c}</span>`).join("")}
      ${fields.map(({x,y,id,tone})=>{
        const u=unitAt.get(id);
        const point=book.layout.powerPoints.includes(id);
        return `${x===0?`<span>${y+1}</span>`:""}<button data-field="${id}" class="tile ${tone} ${point?"point":""}">${u?`<i style="background-position:${u.plate%4*100/3}% ${Math.floor(u.plate/4)*100/3}%"></i>`:""}</button>`;
      }).join("")}</div><div class="tile-detail">${select("phase",t("Faza światła","Light phase"),roman.map((p,i)=>[i,p]),3)}<div role="status"></div></div></div>`;
    const buttons=[...area.querySelectorAll(".tile")];
    function update() {
      const phase=Number($("#phase").value);
      const u=unitAt.get(current.id), allowed=u ? destinations(current,u):new Set();
      const light=current.tone==="S" ? bonus[phase] : current.tone==="L" ? 7:0;
      const tone={L:t("Jasne","Light"),D:t("Ciemne","Dark"),S:t("Zmienne","Shifting")};
      area.style.setProperty("--shade",phaseColours[phase]);
      for (const b of buttons) {
        const id=b.dataset.field;
        b.classList.toggle("allowed",allowed.has(id));
        b.setAttribute("aria-pressed",id===current.id);
        b.tabIndex=id===current.id ? 0:-1;
        b.setAttribute("aria-label", [id,unitAt.get(id)?.name,book.layout.powerPoints.includes(id)?t("punkt mocy","power point"):"",allowed.has(id)?t("legalny ruch","legal move"):""].filter(Boolean).join(" "));
        b.title=id+(unitAt.get(id)?" · "+unitAt.get(id).name:"")+(allowed.has(id)?t(" · legalny ruch"," · legal move"):"");
      }
      const point=book.layout.powerPoints.includes(current.id);
      $('[role="status"]',area).innerHTML=`<h3>${current.id} · ${tone[current.tone]}</h3>
        ${point?`<p>◇ ${link("board/points",t("Punkt mocy","Power point"))}</p>`:""}
        ${u?`${nameLink(u, false)}<p>${move(u)}<br>${t("Możliwe ruchy","Legal moves")} · ${allowed.size}</p>`:`<p>${t("Wolne pole","Empty square")}</p>`}
        ${u && allowed.size ? `<span class="read-out">${[...allowed].join(", ")}</span>` : ""}
        <p>${sides.light} <b>+${light} ${hp}</b><br>${sides.dark} <b>+${7-light} ${hp}</b></p>`;
    }
    area.onclick=e=>{
      const tile=e.target.closest(".tile");
      if (tile) { current=fields.find(f=>f.id===tile.dataset.field); update(); }
    };
    area.onkeydown=e=>{
      if (!e.target.matches(".tile")) return;
      const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key];
      if (!step) return;
      e.preventDefault();
      const i=buttons.indexOf(e.target)+step;
      if (!fields[i] || Math.abs(fields[i].x-current.x)>1) return;
      current=fields[i];
      update();
      buttons[i].focus();
    };
    $("#phase").onchange=update;
    update();
  }

  // Search chapter headings, body text and fighter skills without accents.
  const normalize = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("ł","l").replace(/[^a-z0-9]+/g," ").trim();
  const index=[];
  function buildSearchIndex() {
    for (const a of articles) {
      const item = (id,label,body) => index.push({a,id,label,name:normalize(label),body:normalize(body)});
      item(a.id,a.title,[a.lead,a.unit && [a.unit.pl.name,a.unit.en.name,sides[a.unit.side],move(a.unit),a.unit.weapon,...a.unit.squares]].flat().join(" "));
      for (const s of a.sections) {
        const body=s.blocks.map(b=>{
          if (!b.infusion) return b.facts || b;
          const [normal,first,second]=skills[b.infusion].elements;
          return [normal,heavyElement[normal],first,second].map(key=>elements[key]);
        });
        if (a.id==="health" && s.id==="formula") body.push(t("kalkulator zdrowia PŻ","HP health calculator"));
        if (a.id==="board" && s.id==="map") body.push(t("mapa planszy pola legalne ruchy","board map tiles legal moves"));
        item(a.id+"/"+s.id,s.title,[a.title,...body].flat(Infinity).join(" "));
      }
    }
  }
  let cursor=-1;
  function hideSearch() {
    results.hidden=true;
    query.setAttribute("aria-expanded","false");
    query.removeAttribute("aria-activedescendant");
    cursor=-1;
  }
  function markResult(position) {
    const options=results.querySelectorAll("a");
    if (!options.length) return;
    cursor=(position+options.length)%options.length;
    options.forEach((option,i)=>option.setAttribute("aria-selected",i===cursor));
    query.setAttribute("aria-activedescendant",options[cursor].id);
    options[cursor].scrollIntoView({block:"nearest",behavior:"instant"});
  }
  function search() {
    hideSearch();
    const term=normalize(query.value);
    $("#search-status").textContent="";
    if (!term) return;
    if (!index.length) buildSearchIndex();
    const words=term.split(" ");
    const score=r=>r.name===term?0:r.name.startsWith(term)?1:r.name.includes(term)?2:r.body.includes(term)?3:4;
    const seen=new Set();
    const matches=index.filter(r=>words.every(w=>r.name.includes(w)||r.body.includes(w)))
      .sort((a,b)=>score(a)-score(b)).filter(r=>{
        if (seen.has(r.a.id)) return false;
        seen.add(r.a.id);
        return true;
      });
    const message = matches.length ? t("Liczba wyników","Results")+" · "+matches.length : t("Brak wyników. Spróbuj innego hasła.","No results. Try a different term.");
    $("#search-status").textContent=message;
    results.innerHTML=matches.length ? matches.map(({a,id,label},i)=>`<a href="#${id}" id="option-${i}" role="option" tabindex="-1" aria-selected="false">
      ${a.unit?portrait(a.unit, false):icon(a.icon)}<span>${a.title}${id===a.id?"":`<small>${label}</small>`}${isNew(a,id.split("/")[1])?`<small class="version-label">${groups[3]}</small>`:""}</span></a>`).join(""):`<p>${message}</p>`;
    results.hidden=false;
    results.scrollTop=0;
    query.setAttribute("aria-expanded","true");
  }
  query.oninput=search;
  query.onclick=()=>{ if (results.hidden) search(); };
  query.onfocus=()=>{siteNavigation.close();search();};
  query.onkeydown=e=>{
    if (e.key==="Escape") { e.preventDefault(); hideSearch(); query.blur(); return; }
    if (e.key==="Tab") hideSearch();
    if (["ArrowDown","ArrowUp"].includes(e.key)) {
      e.preventDefault();
      if (results.hidden) search();
      markResult(e.key==="ArrowUp" ? cursor<0 ? -1 : cursor-1 : cursor+1);
    }
    if (e.key==="Enter" && !results.hidden) {
      e.preventDefault();
      results.querySelectorAll("a")[Math.max(cursor,0)]?.click();
    }
  };
  document.addEventListener("keydown",e=>{
    if (e.key==="/" && !e.ctrlKey && !e.altKey && !e.metaKey && !e.target.matches("input,select,textarea")) {
      e.preventDefault();siteNavigation.close();query.focus();query.select();
    }
  });
  document.addEventListener("click",e=>{
    if (!e.target.closest(".lookup")) hideSearch();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button!==0) return;
    const language = e.target.closest(".language-control");
    if (language) {
      rememberReading(language.href);
      return;
    }
    const a=e.target.closest('a[href^="#"]');
    if (!a) return;
    if (results.contains(a)) { query.value=""; hideSearch(); }
    siteNavigation.close();
    if (a.hash===location.hash || a.hash==="#content") {
      e.preventDefault();
      show(a.hash==="#content" ? "" : location.hash.split("/")[1]);
    }
  });
  function show(part) {
    const section=[...main.querySelectorAll("[data-part]")].find(el=>el.dataset.part===part);
    for (const entry of main.querySelectorAll(".later")) entry.classList.toggle("targeted",entry===section);
    const target=section || main;
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    if (section) section.scrollIntoView({behavior:"instant"});
    else window.scrollTo({top:0,behavior:"instant"});
  }
  let active;
  function trackSection() {
    const list=$(".on-page");
    if (!list) return;
    const top=$(".library-bar").getBoundingClientRect().bottom + 65;
    let selected=active.sections[0].id;
    for (const entry of main.querySelectorAll(".entry")) {
      if (entry.getBoundingClientRect().top>top) break;
      selected=entry.dataset.part;
    }
    if (window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)
      selected=active.sections.at(-1).id;
    for (const a of list.querySelectorAll("a")) {
      if (a.hash.endsWith("/"+selected)) a.setAttribute("aria-current","location");
      else a.removeAttribute("aria-current");
    }
  }
  window.addEventListener("scroll",trackSection,{passive:true});
  window.addEventListener("resize",trackSection);
  function navigate() {
    const [id,part,choice,rival,phase]=location.hash.slice(1).split("/");
    const a=byId.get(id) || chapters[0];
    const landing=!active && !id && !part;
    hideSearch();
    siteNavigation.close();
    for (const control of document.querySelectorAll(".language-control")) control.hash=location.hash;
    if (active!==a) {
      active=a;
      document.title=`${a.title} · ${a.id==="wiki"?"":"Wiki · "}Blades Between Turns`;
      const crumb=a.id==="wiki"?"":`<nav class="crumb" aria-label="${t("Ścieżka","Breadcrumbs")}">${link("wiki","Wiki")}<span>›</span>${a.unit?link("characters",t("Postacie","Characters"))+"<span>›</span>":""}${a.title}</nav>`;
      main.innerHTML=`${crumb}<article class="${a.id}">${banner(a,part)}${a.id==="wiki"?home():reading(a)}</article>${a.id==="wiki"?"":pagination(a)}`;
      if (a.id==="characters") compare();
      if (a.id==="board") atlas();
      if (a.id==="health") calculator();
      const key=a.unit?"characters":a.id;
      for (const link of nav.querySelectorAll(".nav-group a")) {
        if (link.hash==="#"+key) link.setAttribute("aria-current","page");
        else link.removeAttribute("aria-current");
      }
      const current=$(".nav-group [aria-current]",nav);
      if (!landing && nav.clientHeight && (current.offsetTop<nav.scrollTop || current.offsetTop+current.offsetHeight>nav.scrollTop+nav.clientHeight)) {
        nav.scrollTop=current.offsetTop-nav.clientHeight/2;
      }
    }
    if (a.id==="board" && part==="map") {
      $(".atlas", main).removeAttribute("data-defer-art");
      if (fields.some(field=>field.id===choice)) $(`[data-field="${choice}"]`,main).click();
    }
    if (a.id==="health" && part==="formula" && unitById.has(choice)) {
      $("#fighter").value=choice;
      if (unitById.has(rival)) $("#opponent").value=rival;
      if (roman.includes(phase)) $("#field").value=String(10+roman.indexOf(phase));
      $("#fighter").dispatchEvent(new Event("change",{bubbles:true}));
    }
    // Opening the index needs neither focus transfer nor a forced scroll.
    if (!landing) show(part);
    watchArtwork(main);
    trackSection();
  }
  // Preserve the reader's place and tool settings on an explicit language switch.
  const languageVisit = "bbt:language:wiki";
  function rememberReading(destination) {
    const top = $(".library-bar").getBoundingClientRect().bottom;
    const entry = [...main.querySelectorAll("[data-part]")].findLast(el => el.getBoundingClientRect().top <= top+32);
    const fields = Object.fromEntries([...main.querySelectorAll("select")].map(el=>[el.id, el.value]));
    const visit = {
      destination, fields, part: entry?.dataset.part,
      offset: entry ? top-entry.getBoundingClientRect().top : 0, scroll: scrollY,
      square: $('.tile[aria-pressed="true"]')?.dataset.field,
      filter: $('.filters [aria-pressed="true"]')?.dataset.side,
      order: $("#stats .direction")?.textContent
    };
    try { sessionStorage.setItem(languageVisit, JSON.stringify(visit)); } catch { /* The fragment still travels with the link. */ }
  }
  function resumeReading() {
    let visit;
    try {
      visit = JSON.parse(sessionStorage.getItem(languageVisit));
      sessionStorage.removeItem(languageVisit);
    } catch { return; }
    if (visit?.destination !== location.href) return;
    for (const select of main.querySelectorAll("select")) {
      const value = visit.fields[select.id];
      if ([...select.options].some(option=>option.value===value)) {
        select.value=value;
        select.dispatchEvent(new Event("change",{bubbles:true}));
      }
    }
    if (visit.filter) {
      [...main.querySelectorAll(".filters button")].find(b=>b.dataset.side===visit.filter)?.click();
      const direction = $("#stats .direction");
      if (direction && direction.textContent!==visit.order) direction.click();
    }
    if (visit.square) [...main.querySelectorAll(".tile")].find(b=>b.dataset.field===visit.square)?.click();
    const entry = [...main.querySelectorAll("[data-part]")].find(e=>e.dataset.part===visit.part);
    document.fonts.ready.then(()=>{
      const top = $(".library-bar").getBoundingClientRect().bottom;
      window.scrollTo({top:entry ? scrollY+entry.getBoundingClientRect().top-top+visit.offset : visit.scroll, behavior:"instant"});
    });
  }
  window.addEventListener("hashchange",navigate);
  navigate();
  resumeReading();
})();

// Each chapter and section has a permanent, language-independent address.
// Text supports **emphasis** and [chapter/section|cross references].
function wikiChapters(t) {
  const chapters = [];
  let current;
  function chapter(group, id, icon, art, title, lead) {
    current = {group, id, icon, art, title, lead, sections: []};
    chapters.push(current);
  }
  function section(id, title, ...blocks) {
    current.sections.push({id, title, blocks});
  }
  chapter(0, "wiki", "book", "hall", t("Wiki gry", "Game wiki"),
    t("Poznaj obie armie, sprawdź zasady ruchu i przygotuj się do walki o pięć punktów mocy.",
      "Meet both armies, explore the board and prepare to fight for the five power points."));
  chapter(0, "start", "flag", "gate", t("Pierwsze kroki", "Getting started"),
    t("Dowodzisz Światłością albo Ciemnością. Na planszy decydujesz, gdzie dojdzie do starcia. Na arenie przejmujesz sterowanie jedną postacią.",
      "Lead Light or Dark. Choose where to fight on the board, then take control of a single fighter in the arena."));
  section("game", t("Od czego zacząć", "Your first game"),
    t("Wybierz **Nowa gra → Pierwsze starcie**, aby przećwiczyć lot Walkirii z C5 na E5. W Arkadach utrzymaj jedną z pieczęci i przeprowadź Rycerza przez otwartą bramę. Szczegóły znajdziesz w [trials/seal|Śladzie pojedynku].",
      "Choose **New game → First clash** to practise flying the Valkyrie from C5 to E5. Hold a seal in the Arcades and guide the Knight through the open gate. See [trials/seal|Duel’s Trace] for the full objective."),
    t("W pełnej partii każda armia ma **18 figur**. Wybierz stronę i sprawdź, kto zaczyna. Na starcie Czarodziej na A5 i Czarodziejka na I5 kontrolują po jednym punkcie. E1, E5 i E9 są wolne.",
      "A full game starts with **18 pieces per army**. Pick a side and check who goes first. The Wizard on A5 and the Sorceress on I5 each hold one point. E1, E5 and E9 are empty."));
  section("turn", t("Tura krok po kroku", "Playing a turn"),
    t("**1. Sprawdź pole.** Zanim wybierzesz figurę, porównaj kolor celu i prognozę światła. Twoja tura to jeden ruch albo jeden [spells|czar]. Dwie kolejne tury, po jednej dla każdej strony, tworzą rundę.",
      "**1. Inspect the target.** Compare its colour with the light forecast before choosing a piece. A turn is one move or one [spells|spell]. Two consecutive turns, one per side, form a round."),
    t("**2. Wybierz figurę.** Wybór zobowiązuje do ruchu tą figurą. Figury bez legalnego ruchu nie można wybrać, chyba że jest magiem, który nadal może czarować. Złote narożniki oznaczają wolną drogę, rubinowy znak zapowiada pojedynek. Kliknij cel albo zatwierdź go Enterem. Ponowne kliknięcie maga otwiera księgę.",
      "**2. Select a piece.** This commits you to moving it. You cannot select a piece without a legal move, except a mage who can still cast. Gold corners mark a move and a ruby mark warns of a duel. Click the destination or confirm with Enter. Select a mage again to open the spellbook."),
    t("**3. Rozstrzygnij starcie.** Na pustym polu kończysz ruch. Na polu przeciwnika obie figury trafiają na [duel|arenę]. Zwycięzca zajmuje pole, pokonana figura schodzi z planszy. Po obustronnej śmierci pole zostaje puste.",
      "**3. Resolve the move.** An empty square ends the move. Enter an enemy square and both pieces go to the [duel|arena]. The winner holds the square and the loser leaves the board. If both die, the square is vacant."),
    t("**4. Sprawdź wynik.** Po drugim ruchu rundy zmienia się [light|światło], uwalniają się odpowiedni więźniowie i działa leczenie. Po każdej turze gra sprawdza [victory|warunki zwycięstwa].",
      "**4. Check the result.** After the second turn of a round, [light|light] advances, eligible prisoners are freed and healing takes effect. The game checks [victory|victory conditions] after each turn."));
  section("example", t("Przykładowe otwarcie", "An example opening"),
    t("Jeśli zaczyna Światłość, [knight|Rycerz] z B5 może maszerować przez C5 i D5 na E5. Od razu kontrolujesz dwa punkty. Goblin z H5 może jednak w swojej turze dotrzeć przez G5 i F5 na to samo pole. Obaj zaczną z premią obliczoną dla E5 przed końcem rundy.",
      "If Light starts, the [knight|Knight] on B5 can march via C5 and D5 to E5. You immediately control two points. The Goblin on H5 can reach the same square via G5 and F5 on its turn. Both get the E5 bonus before the round ends."),
    t("W takim pojedynku Rycerz ma 5 + 4 = **9 PŻ**, a Goblin 5 + 3 = **8 PŻ**. Obie figury zadają po 5 obrażeń. Nawet przy przewadze światła potrzeba dwóch celnych ciosów. [board|Sprawdź pozycję na mapie].",
      "The Knight enters with 5 + 4 = **9 HP** and the Goblin with 5 + 3 = **8 HP**. Both deal 5 damage. Even with the light advantage it takes two hits to win. [board|Inspect the starting position]."));

  chapter(0, "characters", "people", "hall", t("Porównanie postaci", "Compare characters"),
    t("Porównaj ruch na planszy, bazowe zdrowie, atak i czas odnowienia. Wybierz imię, by otworzyć szczegółową kartę postaci.",
      "Compare board movement, base health, attacks and recovery time. Select a name to open the full character profile."));
  section("stats", t("Parametry postaci", "Character statistics"), "@stats",
    t("Siła oznacza obrażenia na trafienie. Przy atakach obszarowych tabela pokazuje obrażenia na sekundę. Odnowienie zaczyna się wraz z zamachem. Zamach i czas lotu pocisku mogą opóźnić następne trafienie.",
      "Damage is per hit, or per second for area attacks. Cooldown starts at the beginning of the wind-up. Wind-up and projectile travel may delay the next hit."),
    t("Zmiennokształtny ma na planszy 10 PŻ. Na arenie kopiuje atak, tempo ruchu i bazowe zdrowie rywala z wyjątkiem [health/exceptions|walk z żywiołakami]. Żywiołak pojawia się na arenie po [spells/summon|przyzwaniu] i znika po walce. Wartości zdrowia w tabeli pomijają [health|premie i osłabienia].",
      "The Shapeshifter has 10 board HP. It copies its opponent’s attack, speed and base health, with a [health/exceptions|health exception against Elementals]. An Elemental enters the arena when [spells/summon|summoned] and vanishes after combat. Health values exclude [health|bonuses and penalties]."));

  chapter(0, "controls", "keys", "gates", t("Sterowanie", "Controls"),
    t("W grze solo korzystasz z klawiszy pierwszego gracza po obu stronach konfliktu. W grze lokalnej Światłość ma pierwszy zestaw, Ciemność drugi.",
      "In solo play use the first set of controls for either side. In local multiplayer Light uses the first set and Dark the second."));
  section("map", t("Menu i plansza", "Menu and board"),
    t([["Czynność","Sterowanie"],["Pomiń wstęp","Kliknięcie, Spacja lub Esc"],["Wybierz stronę","Strzałki albo 1 (Światłość) i 2 (Ciemność), potem Enter"],["Figura i cel","Kliknięcie lub strzałki i Enter"],["Księga czarów","Kliknij ponownie maga lub wybierz Magia"],["Przybliż / oddal","Kółko myszy"],["Obróć w 3D","Przeciągnij lewym przyciskiem"],["Przesuń","W 3D przeciągnij prawym lub środkowym przyciskiem, w 2D przeciągnij planszę"],["Pokaż figurę / całą planszę","F / R"],["Pomiń zbliżenie przed walką","Spacja · [modes/appearance|wersja rozwojowa]"],["Menu lub pauza","Esc"],["Pełny ekran","F11"]],
      [["Action","Input"],["Skip intro","Click, Space or Esc"],["Choose a side","Arrows or 1 (Light) and 2 (Dark), then Enter"],["Piece and target","Click or use arrows and Enter"],["Spellbook","Select your mage again or choose Magic"],["Zoom","Mouse wheel"],["Rotate in 3D","Drag with the left button"],["Pan","Right or middle drag in 3D, drag the board in 2D"],["Focus piece / entire board","F / R"],["Skip the camera close-up","Space · [modes/appearance|development build]"],["Menu or pause","Esc"],["Full screen","F11"]]));
  section("arena", t("Pojedynek", "Duel"),
    t([["Czynność","Gracz 1","Gracz 2"],["Ruch i kierunek ataku","W A S D","Strzałki"],["Atak","Spacja lub lewy przycisk myszy na arenie","Enter lub prawy Ctrl"]],
      [["Action","Player 1","Player 2"],["Move and aim","W A S D","Arrows"],["Attack","Space or left click in arena","Enter or right Ctrl"]]),
    t("Kierunek wybiera ruch postaci. Po rozpoczęciu zamachu jest już ustalony. Puść atak, by znów poruszać się podczas odnowienia.",
      "Your movement sets the attack direction. It locks when wind-up begins. Release the attack button to move during cooldown."));
  section("extra", t("Dodatkowe klawisze w wersji rozwojowej", "Additional development controls"),
    t([["Epicki i legendarny","Gracz 1","Gracz 2"],["Wybór mocy w odliczaniu","Z","Przecinek"],["Wybór wsparcia w odliczaniu","G","L"],["Unik","Lewy Shift","Prawy Shift"],["Moc, riposta lub próba sił","E","Kropka lub Num 0"],["Parada lub zwód","Q","Ukośnik lub Num 1"],["Styl postaci","C","M"],["Wsparcie lub zmiana w drużynie","F","K"]],
      [["Epic and Legendary","Player 1","Player 2"],["Select power in countdown","Z","Comma"],["Select helper in countdown","G","L"],["Dodge","Left Shift","Right Shift"],["Power, riposte or clash","E","Period or Num 0"],["Parry or feint","Q","Slash or Num 1"],["Character style","C","M"],["Support or team swap","F","K"]]),
    t("Po walce lokalnej dostępne są [replays|powtórki]. R pokazuje końcówkę, H najlepsze akcje, T pozwala przejąć pokonaną figurę, P zapisuje pełne nagranie, jeśli jest dostępne.",
      "Local [replays|replays] use R for the ending, H for highlights, T to take over the loser and P to save the full fight when available."));

  chapter(1, "board", "board", "nightMap", t("Plansza i ruch", "Board and movement"),
    t("Kolumny od A do I biegną z lewej do prawej, a wiersze od 1 do 9 z góry na dół. Światłość zaczyna w kolumnach A i B, Ciemność w H i I.",
      "Columns A to I run left to right and rows 1 to 9 run top to bottom. Light starts in columns A and B, Dark in H and I."));
  section("map", t("Ustawienie początkowe", "Starting position"), "@board");
  section("ground", t("Marsz", "Ground movement"),
    t("Jeden krok to jedno pole w pionie lub poziomie. Możesz skręcać i skończyć wcześniej. Pole zajęte przez sojusznika jest niedostępne. Na pole wroga wolno wejść wyłącznie na końcu trasy. Nie przejdziesz przez żadną figurę.",
      "Each step moves one square vertically or horizontally. You can turn or stop early. Friendly squares are barred. An enemy square can only be your last step. All pieces block passage."),
    t("[unicorn|Jednorożec] ma cztery kroki, pozostali piechurzy trzy. Przykładowo B2 → C2 → D2 → D3 to trzy kroki. Golem na A2 jest na starcie otoczony przez własne figury.",
      "The [unicorn|Unicorn] gets four steps, other ground pieces get three. For example B2 → C2 → D2 → D3 costs three steps. The Golem on A2 starts boxed in by allies."));
  section("fly", t("Lot i teleportacja maga", "Flight and mage movement"),
    t("Latający i magowie pomijają zajęte pola po drodze. Liczy się większa z dwóch odległości, w kolumnach i w wierszach. Ruch z A1 na D4 kosztuje 3 pola. Cel musi być pusty albo wrogi.",
      "Flyers and mages ignore intervening pieces. Distance is the larger of the horizontal and vertical differences. A1 to D4 costs 3 squares. The destination must be empty or hostile."),
    t("Mag w zwykłym ruchu przemieszcza się do 3 pól, także na punkt mocy. Ten ruch nie zużywa [spells/teleport|czaru Teleportacja]. Zasięg lotu zależy od [characters|typu figury].",
      "A mage can move up to 3 squares as a normal move, even onto a power point. This leaves the [spells/teleport|Teleport spell] available. Flight range depends on [characters|piece type]."));
  section("points", t("Pięć punktów mocy", "Five power points"),
    t("Kontrolujesz punkt, dopóki zajmuje go twoja figura. W [modes/appearance|wersji rozwojowej] kryształ jest srebrny na wolnym polu, złoty pod figurą Światłości i ametystowy pod figurą Ciemności.",
      "Control lasts only while your piece occupies the point. In the [modes/appearance|development build], crystals are silver when vacant, gold under Light and amethyst under Dark."),
    t([["Pole","Kolor","Arena"],["A5","Jasne","Dziedziniec"],["I5","Ciemne","Dziedziniec"],["E1, E9","Zmienne","Dziedziniec"],["E5","Zmienne","Arkady"]],
      [["Square","Colour","Arena"],["A5","Light","Courtyard"],["I5","Dark","Courtyard"],["E1, E9","Shifting","Courtyard"],["E5","Shifting","Arcades"]]),
    t("Punkt zapewnia **1 PŻ po rundzie** i chroni przed bezpośrednimi czarami obu stron. Mag na punkcie nadal może czarować. Figurę na punkcie można zaatakować zwykłym ruchem. Mag chroniony przez punkt nie może użyć na sobie Uzdrowienia ani Teleportacji. Zajęcie wszystkich pięciu daje [victory|zwycięstwo].",
      "A point grants **1 HP per round** and protects against direct spells from either side. A mage standing on one can still cast. A normal move can attack a holder. A protected mage cannot target itself with Heal or Teleport. Capturing all five wins [victory|the game]."));

  chapter(1, "light", "sun", "solstice", t("Cykl światła", "Light cycle"),
    t("25 pól pozostaje jasnych i 25 ciemnych. Pozostałe 31 zmienia kolor po każdej pełnej rundzie. Premia zależy od pola, na którym dochodzi do starcia.",
      "25 squares stay light and 25 stay dark. The other 31 change after each full round. The bonus depends on the battlefield square."));
  section("cycle", t("Sześć faz", "Six phases"), "@phases",
    t("Gdy zaczyna Światłość, gra rusza od fazy **IV** i zmierza ku nocy. Gdy zaczyna Ciemność, cykl rusza od **III** ku dniowi. Na końcu skali kierunek się odwraca. Pełny powrót do tej samej fazy i kierunku trwa dziesięć rund.",
      "If Light moves first, start at phase **IV** heading towards night. If Dark starts, begin at **III** heading towards day. The cycle reverses at each end. It takes ten rounds to return to the same phase and direction."),
    t("Fazy pośrednie to świt, gdy plansza jaśnieje, albo zmierzch, gdy ciemnieje. Opcja **Po rundzie** pokazuje przyszły kolor. Podgląd zdrowia w pojedynku nadal używa bieżącej fazy.",
      "Intermediate phases are dawn while brightening or dusk while dimming. **After round** previews the next colour. Duel health previews still use the current phase."));
  section("bonus", t("Premia koloru", "Colour bonus"),
    t("Jasne pole zawsze daje Światłości +7 PŻ i Ciemności +0. Ciemne pole działa odwrotnie. Na zmiennym polu suma premii zawsze wynosi 7. Na każdy pojedynek oblicza się ją od nowa, również po [spells/teleport|Teleportacji].",
      "A permanent light square gives Light +7 HP and Dark +0. A permanent dark square reverses this. Shifting bonuses always add up to 7. Recalculate for every fight, including after [spells/teleport|Teleport]."),
    t("Atak na E5 w fazie II daje Światłości 1, a Ciemności 6 dodatkowych PŻ. Jeśli plansza jaśnieje, po rundzie będzie to 3 i 4. Przeczekanie rundy zmniejszy różnicę z pięciu do jednego punktu.",
      "An attack on E5 in phase II gives Light 1 and Dark 6 extra HP. If the board is brightening, next round gives 3 and 4. Waiting a round reduces the gap from five points to one."));
  section("release", t("Pełnia dnia i nocy", "Full day and night"),
    t("W fazie VI więzy tracą wszystkie figury Światłości, w I wszystkie figury Ciemności. Strona w swojej pełni odzyskuje po rundzie po 1 PŻ na każdej żywej figurze, także na stałym polu wroga. Na punkcie mocy efekt sumuje się do +2.",
      "Phase VI frees all Light prisoners and phase I frees Dark prisoners. At its peak each side heals 1 HP per living piece at round end, even on permanent enemy ground. This stacks with a power point for +2."),
    t("[spells/time|Odwrócenie czasu] zmienia kierunek lub przeskakuje na drugi koniec skali. Uwolnienie odbywa się także przy takim przeskoku, a leczenie wyłącznie po pełnej rundzie.",
      "[spells/time|Reverse Time] changes direction or jumps to the opposite end of the scale. A jump also frees prisoners, while healing only happens at round end."));

  chapter(1, "health", "heart", "return", t("Zdrowie i awanse", "Health and ranks"),
    t("Punkty życia na planszy utrzymują się między turami. Na arenie dochodzą premie za kolor i doświadczenie oraz koszt zużytych zaklęć.",
      "Board health persists across turns. Arena health also accounts for colour, experience and the cost of spells already used."));
  section("formula", t("Zdrowie na wejściu", "Starting health"),
    t("Zacznij od bieżących PŻ na planszy, dodaj [light/bonus|premię pola] i w przypadku maga odejmij liczbę jego wykorzystanych czarów. Wynik poniżej 1 podnieś do 1. Na końcu dolicz premię za awans.",
      "Start with current board HP, add the [light/bonus|field bonus] and, for a mage, subtract spells already cast. Raise any result below 1 to 1. Finally add the rank bonus."),
    "@calculator",
    t("Przykład dla Czarodziejki z 3 PŻ po dwóch czarach na jasnym polu i z jednym zwycięstwem. Najpierw 3 + 0 − 2 = 1, następnie +1 za awans. Pojedynek zaczyna z **2 PŻ**.",
      "A Sorceress with 3 HP, two spells spent and one victory on a light square starts at 3 + 0 − 2 = 1, then gains 1 for rank. She enters with **2 HP**."));
  section("exceptions", t("Dwa wyjątki", "Two exceptions"),
    t("[shapeshifter|Zmiennokształtny] bierze maksymalne bazowe zdrowie przeciwnika, nawet gdy ten jest ranny. Przeciw żywiołakowi kopiuje jego atak, ale zachowuje własną podstawę 10 PŻ. Kolor i awans liczy dla siebie. Po wygranej wraca do 10 PŻ.",
      "The [shapeshifter|Shapeshifter] uses its opponent’s maximum base health, even against a wounded foe. Against an Elemental it copies the attack but keeps its own base of 10 HP. Its own colour and rank bonuses apply. It returns with 10 HP after a win."),
    t("Żywiołak przyzwany na planszy walczy z własną pulą życia bez premii, awansu i kosztu magii. Nie zostaje na planszy, nawet jeśli pokona obrońcę.",
      "An Elemental summoned on the board uses its own health pool without a bonus, rank or spell cost. It leaves even if it defeats the defender."));
  section("wounds", t("Rany i leczenie po pojedynku", "Wounds and healing"),
    t("Pozostałe PŻ zaokrąglij w górę i porównaj ze zdrowiem sprzed walki. Na planszę wraca **mniejsza z tych wartości**. Rycerz z 5 PŻ, który kończy z 6,1 PŻ, zachowa 5. Jeśli zostanie mu 2,1 PŻ, wróci z 3.",
      "Round remaining HP up and compare with health before the duel. Keep **the lower value**. A Knight entering with 5 board HP who finishes with 6.1 keeps 5. Finishing with 2.1 leaves him with 3."),
    t("Po rundzie każda żywa figura na punkcie mocy odzyskuje 1 PŻ. Drugi punkt może dać [light/release|pełnia światła lub mroku]. Leczenie zatrzymuje się na bazowym maksimum. [spells/heal|Uzdrowienie] od razu przywraca pełne zdrowie.",
      "Each living holder of a power point heals 1 HP at round end. The [light/release|light or dark peak] can supply a second point. Healing stops at base maximum. [spells/heal|Heal] restores full health immediately."));
  section("rank", t("Doświadczenie i weterani", "Experience and veterans"),
    t([["Wygrane danej figury","Premia na arenie"],["0","Bazowe parametry"],["1–2 · Zaprawiona","+1 PŻ"],["3 i więcej · Weteran","+1 PŻ i czas odnowienia zwykłego ataku krótszy o 5%"]],
      [["Wins by that piece","Arena bonus"],["0","Base statistics"],["1–2 · Seasoned","+1 HP"],["3 or more · Veteran","+1 HP and 5% shorter normal attack cooldown"]]),
    t("Wygrane liczą się dla konkretnej figury, także w obronie. Awans nie zwiększa limitu zdrowia na planszy ani zasięgu. Wskrzeszona figura zachowuje wcześniejsze zwycięstwa. Próby rozgrywasz bez awansów.",
      "Wins belong to the individual piece and include defensive victories. Ranks leave board health limits and movement unchanged. A revived piece keeps its wins. Trials disable promotion."));

  chapter(1, "spells", "magic", "gates", t("Księga czarów", "Spellbook"),
    t("Czarodziej i Czarodziejka mają po siedem zaklęć. Każde można rzucić raz w partii, w miejsce zwykłego ruchu.",
      "The Wizard and Sorceress each know seven spells. Each can be cast once per match in place of a normal move."));
  section("casting", t("Kto może czarować", "Who can cast"),
    t("Wybierz żywego, wolnego maga i kliknij go ponownie lub wybierz **Magia**. Wskaż czar, a potem wymagane cele. Anulowanie wyboru nie zużywa czaru ani tury. Po śmierci albo uwięzieniu maga księga jest niedostępna.",
      "Select a living, free mage and select it again or choose **Magic**. Pick a spell and its targets. Cancelling targeting preserves both spell and turn. A dead or imprisoned mage cannot open the book."),
    t("Każdy wykorzystany czar odejmuje magowi **1 PŻ przy wejściu na arenę**. Koszt obowiązuje już w walce wywołanej tym czarem. [health/formula|Minimalne zdrowie] przed premią za awans to 1. Punkty mocy chronią też przed własnymi zaklęciami.",
      "Every spell spent costs the mage **1 HP on entry to the arena**, including a duel triggered by that spell. [health/formula|Minimum health] before rank is 1. Power points also block friendly spells."));
  section("teleport", t("Teleportacja", "Teleport"),
    t("Wskaż swoją żywą, wolną figurę poza punktem mocy. Przenieś ją na dowolne inne puste albo wrogie pole poza punktami mocy. Odległość i przeszkody nie mają znaczenia. Na zajętym polu od razu rozpoczyna się pojedynek.",
      "Choose one of your living, free pieces off a power point. Send it to any other empty or hostile square outside power points, ignoring distance and blockers. A hostile destination triggers a duel."));
  section("heal", t("Uzdrowienie", "Heal"),
    t("Przywraca maksymalne zdrowie jednej własnej figurze poza punktem mocy, również uwięzionej. Więzy i koszt wcześniej użytych zaklęć pozostają. Możesz zużyć czar na zdrowej figurze, więc sprawdź jej PŻ.",
      "Restore a friendly piece off a power point to maximum board health, even if imprisoned. Bonds and spell penalties remain. A full-health piece can consume this spell, so check HP first."));
  section("time", t("Odwrócenie czasu", "Reverse Time"),
    t("Nie wymaga celu. W fazach II–V odwraca kierunek [light|cyklu] przy zachowaniu aktualnej jasności. Na jednym z krańców natychmiast przenosi na drugi i uwalnia więźniów uprzywilejowanej strony. Jeśli czar kończy rundę, potem następuje zwykły krok cyklu.",
      "Needs no target. In phases II–V reverse the [light|cycle] without changing brightness. At either extreme jump to the opposite end and free the favoured side. If the spell ends a round, the regular phase step follows."));
  section("exchange", t("Zamiana miejsc", "Exchange"),
    t("Wybierz dwie różne żywe figury poza punktami mocy. Obie muszą być wolne. Mogą należeć do tej samej armii lub do przeciwnych stron. Zamieniają się polami bez pojedynku i bez limitu odległości.",
      "Select two different living, free pieces outside power points. They can belong to the same or opposing sides. They swap squares at any distance without a duel."));
  section("summon", t("Przyzwanie żywiołaka", "Summon Elemental"),
    t("Wskaż wroga poza punktem mocy, także więźnia. Gra losuje [elemental-air|powietrze], [elemental-fire|ogień], [elemental-earth|ziemię] albo [elemental-water|wodę]. Kolejne przyzwanie w partii wyklucza poprzedni żywioł.",
      "Target an enemy outside power points, including a prisoner. The game draws [elemental-air|Air], [elemental-fire|Fire], [elemental-earth|Earth] or [elemental-water|Water]. The next summon in the match excludes the previous element."),
    t("Żywiołak walczy zamiast jednej z twoich figur i znika po starciu. Gdy pokona przeciwnika, pole zostaje wolne. Jeżeli obrońca wygra, pozostaje na swojej pozycji z uwzględnieniem odniesionych ran.",
      "The Elemental fights in place of a board piece and vanishes afterwards. Defeating the enemy leaves the square empty. A surviving defender stays put and carries its wounds."));
  section("revive", t("Wskrzeszenie", "Revive"),
    t("Wybierz poległą własną figurę i wolne pole tuż obok maga, także po skosie. Punkt mocy jest wykluczony. Figura wraca z pełnym zdrowiem i bez więzów. Gdy wszystkie sąsiednie pola są zajęte lub chronione, najpierw przygotuj miejsce.",
      "Choose a fallen friendly piece and an empty square immediately next to the mage, including diagonals. Power points are excluded. It returns at full health and free of bonds. If all neighbours are occupied or protected, clear space first."));
  section("prison", t("Uwięzienie", "Imprison"),
    t("Wybierz wolnego wroga poza punktem mocy. Nie uwięzisz figury Światłości w fazie VI ani Ciemności w fazie I. Łańcuch blokuje ruch i czarowanie. Więzień nadal zajmuje pole i broni się na arenie.",
      "Target a free enemy off a power point. Light is immune in phase VI and Dark in phase I. Chains block movement and casting. Prisoners still occupy their square and defend themselves in a duel."),
    t("Więzy znikają w [light/release|pełni własnej strony]. Uwięzienie ostatniej wolnej figury może zakończyć grę, jeśli na początku tury przeciwnika wszystkie jego figury nadal są uwięzione.",
      "Bonds break at [light/release|the prisoner’s own peak]. Capturing the last free piece can end the match if all enemy pieces remain imprisoned when their turn starts."));

  chapter(1, "victory", "crown", "gate", t("Zwycięstwo i remis", "Victory and draws"),
    t("Po zamknięciu tury o wyniku decyduje stan planszy. Samo pokonanie wrogiego maga odbiera dostęp do magii, ale armia może dalej grać.",
      "The board at the end of each turn determines the outcome. Defeating the enemy mage shuts down magic, but its army can keep playing."));
  section("win", t("Trzy drogi do wygranej", "Three ways to win"),
    t("**Kontrola.** Zajmij jednocześnie [board/points|A5, E1, E5, E9 i I5]. Po zajęciu piątego punktu zwyciężasz od razu. Nie musisz czekać na odpowiedź przeciwnika.",
      "**Control.** Occupy [board/points|A5, E1, E5, E9 and I5] simultaneously. The fifth point wins immediately, before the opponent can respond."),
    t("**Eliminacja.** Pokonaj wszystkie figury przeciwnika i zachowaj przynajmniej jedną własną. Tymczasowe przyzwanie znika po walce.",
      "**Elimination.** Defeat every enemy piece while keeping at least one of your own. A temporary summon disappears after combat."),
    t("**Uwięzienie.** Gdy nadchodzi tura przeciwnika, żadna z jego żywych figur nie może być wolna. Pamiętaj, że na końcu rundy może jeszcze zadziałać uwolnienie.",
      "**Imprisonment.** When the enemy turn begins, every surviving enemy piece must be imprisoned. Remember that end-of-round release can still intervene."));
  section("draw", t("Dwie sytuacje remisowe", "Two ways to draw"),
    t("Jeśli ostatnie figury obu stron zginą w tym samym pojedynku, pada remis. Drugi przypadek to **12 pełnych rund bez pojedynku**, gdy po obu stronach pozostały najwyżej po dwie figury.",
      "A simultaneous defeat of both last pieces is a draw. So are **12 complete rounds without a duel** when each side has at most two pieces left."),
    t("Licznik sprawdza się po każdej rundzie. Pojedynek zeruje serię, podobnie jak zakończenie rundy z więcej niż dwiema figurami u którejkolwiek strony. W [trials|próbach] obowiązują osobne cele i limity ruchów.",
      "The count updates after each round. A duel resets it, as does ending a round with more than two pieces on either side. [trials|Trials] have their own objectives and limits."));
  chapter(2, "duel", "swords", "gates", t("Pojedynek na arenie", "Arena duels"),
    t("Wkroczenie na pole wroga otwiera walkę w czasie rzeczywistym. Obie strony mogą się ruszać i atakować równocześnie.",
      "Entering a hostile square starts a real-time fight. Both sides can move and attack at the same time."));
  section("ready", t("Przed pierwszym ciosem", "Before the first hit"),
    t("Sprawdź [health|zdrowie startowe], rodzaj ataku i podgląd kryształów. Osiem kierunków ruchu to także osiem kierunków celowania. Rozpoczęty atak dochodzi do skutku po puszczeniu klawisza. Trzymanie przycisku unieruchamia figurę także podczas odnowienia.",
      "Check [health|starting health], attack type and crystal layout. The eight movement directions also set aim. Releasing the key during wind-up lets the attack finish. Holding attack keeps you still even during cooldown."),
    t("Przygotowanie większości strzałów trwa 0,20 s. Łuczniczka i walczący wręcz potrzebują 0,24 s, a atak obszarowy 0,30 s. Obserwuj zamach i oznaczenia na posadzce. Po ataku odsuń się, zanim rywal odpowie.",
      "Most shots take 0.20 s to prepare. The Archer and melee fighters need 0.24 s, area attacks 0.30 s. Watch the wind-up and floor markings. Move away after attacking before your opponent answers."));
  section("attacks", t("Trzy rodzaje ataku", "Three attack types"),
    t("**Pocisk.** Celuj wzdłuż wolnego korytarza. Pełny kryształ zatrzymuje pocisk. Dopóki poprzedni zwykły pocisk jest w locie, kolejny nie wystartuje nawet po odnowieniu ataku.",
      "**Projectile.** Aim down an open lane. Solid crystals stop shots. A second ordinary shot cannot launch while the previous one is in flight, even if cooldown has ended."),
    t("**Zwarcie.** [knight|Rycerz] i [goblin|Goblin] trafiają raz w przednim łuku, w odległości poniżej 1,35 pola. Cios jest aktywny przez 0,22 s. Obie figury zadają 5 obrażeń i odnawiają atak w około 0,67 s.",
      "**Melee.** The [knight|Knight] and [goblin|Goblin] strike once in a forward arc at a distance under 1.35 tiles. A strike is active for 0.22 s. Both deal 5 damage and recover in about 0.67 s."),
    t("**Obszar.** [phoenix|Feniks] płonie przez 1 s, pozostaje w miejscu, jest niewrażliwy i zadaje 12 obrażeń na sekundę. [banshee|Banshee] krzyczy przez 0,9 s, zadaje 6 obrażeń na sekundę, może ruszyć po puszczeniu klawisza i nadal przyjmuje trafienia. Liczy się czas w zasięgu.",
      "**Area.** The [phoenix|Phoenix] burns for 1 s, immobile and invulnerable, dealing 12 damage per second. The [banshee|Banshee] screams for 0.9 s at 6 damage per second, can move once you release attack and remains vulnerable. Damage depends on exposure time."));
  section("crystals", t("Kryształy i osłony", "Crystals and cover"),
    t("**Pełny kryształ** blokuje ruch i pociski. **Półprzezroczysty** zmniejsza o połowę prędkość ruchu figur i pocisków. **Zanikający** zostawia wolną drogę. Gra przelicza jasność co 1,1 s. Pełny cykl zajmuje 15,4 s. Grupy kryształów są przesunięte względem siebie o cztery kroki.",
      "**Solid crystals** block movement and shots. **Translucent crystals** halve movement and projectile speed. **Faded crystals** leave a clear path. Brightness advances every 1.1 s in a 15.4 s cycle, with groups offset by four steps."),
    t("Jasność kryształu narasta od 0 do 7 i opada do 0. Gdy równa się premii Światłości na polu, kryształ znika. Różnica 1 oznacza spowolnienie, większa oznacza pełną przeszkodę.",
      "Crystal brightness climbs from 0 to 7 and falls back. It disappears when brightness equals the square’s Light bonus. A difference of 1 slows movement, a larger difference makes a solid obstacle."),
    t("**Arkady na E5** mają stały kryształ pośrodku. **Dziedziniec** na pozostałych punktach mocy ma wolną linię przez środek. Poza nimi układ jest losowany. Kryształy areny to przeszkody, a [board/points|punkty mocy] na planszy wyznaczają kontrolę.",
      "**Arcades on E5** has a permanent centre crystal. The **Courtyard** at other power points has an open middle lane. Other squares use random layouts. Arena crystals provide cover while board [board/points|power points] determine control."));
  section("result", t("Powrót na planszę", "Back to the board"),
    t("Gdy zdrowie spadnie do zera, figura ginie. Atakujący po wygranej zajmuje cel, obrońca po wygranej zostaje na miejscu. Równoczesna śmierć usuwa obie figury. Ocalony zachowuje [health/wounds|rany] i może [health/rank|awansować]. Limit 60 sekund pojedynku w [pantheon|Panteonie] dotyczy osobnego trybu.",
      "Zero health means defeat. A winning attacker takes the destination, a winning defender stays. Simultaneous defeat removes both pieces. A survivor carries [health/wounds|wounds] and can [health/rank|rank up]. The [pantheon|Pantheon] duel’s 60-second limit belongs to that separate mode."));

  chapter(2, "trials", "seal", "solstice", t("Cztery próby", "Four trials"),
    t("Każda próba ustala pozycje, pierwszy ruch, fazę i dostępne czary. Licznik obejmuje twoje ruchy, w tym zaklęcia. Zasady walki są klasyczne, awanse wyłączone.",
      "Each trial sets the pieces, first move, phase and spells. The move limit counts your own turns, including spells. Duels are classic and ranks disabled."));
  section("solstice", t("Przesilenie", "Solstice"),
    t("**Światłość · 3 ruchy · faza IV, zmierzch.** Odbij E5, a potem utrzymaj je przez cztery kolejne tury obu stron łącznie. Ruch zdobywający E5 nie wlicza się do obrony. Utrata pola w trakcie obrony kończy próbę porażką. Masz jedno [spells/time|Odwrócenie czasu].",
      "**Light · 3 moves · phase IV, dusk.** Take E5 and hold it for the next four turns across both sides. The capture itself does not count towards defence. Losing the square during defence fails the trial. You have one [spells/time|Reverse Time]."),
    t("**Światłość** · C5 Czarodziej, D5 Rycerz, D4 Łuczniczka, E3 Walkiria. **Ciemność** · E5 Goblin, G5 Mantykora, F7 Banshee, G7 Troll.",
      "**Light** · C5 Wizard, D5 Knight, D4 Archer, E3 Valkyrie. **Dark** · E5 Goblin, G5 Manticore, F7 Banshee, G7 Troll."));
  section("gates", t("Dwie bramy", "Two Gates"),
    t("**Ciemność · 6 ruchów · faza II, świt.** Zajmij jednocześnie E1 i E9. Możesz odbijać utracone bramy do wyczerpania ruchów. Nie ma czarów. Wyślij siły na oba skrzydła, zanim zmieni się przewaga koloru.",
      "**Dark · 6 moves · phase II, dawn.** Hold E1 and E9 simultaneously. You can retake lost gates until time runs out. No spells. Send fighters to both wings before the colour advantage shifts."),
    t("**Ciemność** · D2 Bazyliszek, E2 Goblin, E7 Troll, F8 Mantykora. **Światłość** · E1 Łuczniczka, E9 Walkiria, G2 Rycerz, G8 Dżinn.",
      "**Dark** · D2 Basilisk, E2 Goblin, E7 Troll, F8 Manticore. **Light** · E1 Archer, E9 Valkyrie, G2 Knight, G8 Djinni."));
  section("return", t("Powrót czarodziejki", "The Sorceress Returns"),
    t("**Ciemność · 5 ruchów · faza III, świt.** Doprowadź Czarodziejkę z B5 na I5. Jej śmierć kończy próbę. Masz jedno [spells/heal|Uzdrowienie]. Zasięg 3 oznacza co najmniej trzy ruchy na pokonanie siedmiu kolumn. Na I5 chroni cię kolor, lecz nie zadziała tam leczenie czarem.",
      "**Dark · 5 moves · phase III, dawn.** Get the Sorceress from B5 to I5. Her death fails the trial. You have one [spells/heal|Heal]. Range 3 requires at least three moves to cross seven columns. I5 favours you but blocks the healing spell."),
    t("**Ciemność** · B5 Czarodziejka (3 PŻ), C6 Goblin, D7 Banshee, F6 Mantykora. **Światłość** · I5 Rycerz (3 PŻ), E5 Golem, G4 Łuczniczka, G7 Jednorożec.",
      "**Dark** · B5 Sorceress (3 HP), C6 Goblin, D7 Banshee, F6 Manticore. **Light** · I5 Knight (3 HP), E5 Golem, G4 Archer, G7 Unicorn."));
  section("seal", t("Ślad pojedynku", "Duel’s Trace"),
    t("**Światłość · 4 ruchy · faza IV, zmierzch.** Walkiria startuje na C5, Rycerze na F4 i F6. Ciemność ma Goblina na E5 i Bazyliszka na A5. Czarów brak. Zaatakuj Walkirią E5.",
      "**Light · 4 moves · phase IV, dusk.** The Valkyrie starts on C5, Knights on F4 and F6. Dark has a Goblin on E5 and Basilisk on A5. No spells. Attack E5 with the Valkyrie."),
    t("W Arkadach samotnie utrzymaj jedną pieczęć przez **1 s**. Opuszczenie jej lub wejście przeciwnika przerywa naliczanie. Bez rozstrzygniętej pieczęci próba przepada. Północna otwiera F4–E4, południowa F6–E6.",
      "Hold a seal alone in the Arcades for **1 s**. Leaving or sharing the seal resets progress. Failing to settle a seal loses the trial. North opens F4–E4, south F6–E6."),
    t("Po pojedynku brama jest otwarta przez **dwie tury**, wliczając odpowiedź Ciemności. Przeprowadź Rycerza przez właściwe przejście i przeżyj ewentualny pojedynek. Na arenie możesz wybrać **Spróbuj ponownie**, po wygaśnięciu bramy **Ponów krok**.",
      "The gate stays open for **two turns**, including Dark’s reply. March a Knight through the correct passage and survive any resulting duel. Choose **Retry** in the arena or **Retry step** after the gate closes."));

  chapter(2, "modes", "people", "return", t("Tryby gry i zapis", "Game modes and saves"),
    t("W nowej partii ustaw rywala, poziom komputera i stronę wykonującą pierwszy ruch. Do wyboru armii wrócisz przez czołówkę.",
      "Choose opponent, computer level and the first side to move in a new game. Return to the intro to change armies."));
  section("local", t("Gra lokalna", "Local play"),
    t("Zagraj przeciw komputerowi, we dwoje na jednym urządzeniu albo uruchom pokaz dwóch armii AI. W lokalnym pojedynku dwóch graczy obie osoby korzystają jednocześnie z [controls|osobnych klawiszy].",
      "Play the computer, share one device with a friend or watch two AI armies. During local duels both players use [controls|separate keys] simultaneously."),
    t("Przełączenie 2D i 3D zachowuje fazę, wybraną figurę i celowanie czarem. W wersji rozwojowej możesz też wybrać [modes/appearance|otoczenie i poziom oprawy].",
      "Switching 2D and 3D preserves phase, selection and spell targeting. The development build also lets you select the [modes/appearance|board environment and detail level]."));
  section("computer", t("Poziomy komputera", "Computer difficulty"),
    t("Komputer porównuje dostępne ruchy i czary. Ocenia zdrowie na docelowym polu, wartość figur, zagrożenia i kontrolę punktów mocy. Na arenie obowiązują go te same przeszkody i czasy odnowienia co gracza.",
      "The computer compares legal moves and spells. It weighs health at the destination, piece value, threats and power point control. Arena obstacles and cooldowns apply to both players alike."),
    t([["Poziom","Wybór ruchu na planszy"],["Łagodny","Losuje spośród maksymalnie sześciu najwyżej ocenionych ruchów."],["Klasyczny","Wybiera najwyżej oceniony ruch w bieżącej pozycji."],["Wymagający","Przed podjęciem decyzji sprawdza też możliwą odpowiedź przeciwnika."]],
      [["Difficulty","Board decision"],["Gentle","Chooses randomly among up to six top-rated moves."],["Classic","Chooses the highest-rated move in the current position."],["Demanding","Also considers the opponent’s reply before committing."]]),
    t("Poziom komputera i zasady pojedynków ustawia się osobno. Trzy pierwsze [trials|próby] używają klasycznego poziomu komputera, a Ślad pojedynku łagodnego.",
      "Difficulty and duel rules are separate settings. The first three [trials|trials] use Classic difficulty and Duel’s Trace uses Gentle."));
  section("online", t("Pokój online", "Online rooms"),
    t("W menu **Zagraj online** wybierz **Zaloguj przez azgames** i zatwierdź kod gry w przeglądarce. Możesz też grać jako gość. Wybierz **Utwórz pokój** i przekaż kod drugiej osobie. Gość wpisuje sześcioznakowy kod pokoju. Oboje musicie korzystać z tego samego serwera. Opcja **Zmień serwer** pozwala wskazać inny. Mecz sieciowy korzysta z klasycznych reguł.",
      "In **Play online**, choose **Sign in with AZGames** and approve the game code in your browser, or play as a guest. Choose **Create room** and share the room code with your opponent. The guest enters the six-character code. Both players need the same server. Use **Change server** to select another one. Online matches use classic rules."));
  section("save", t("Kontynuowanie partii", "Continuing a match"),
    t("Gra zapisuje rozstrzygnięte tury przeciw komputerowi i w grze lokalnej we dwoje. **Kontynuuj** pokazuje rundę i stronę na ruchu. Zamknięcie w trakcie walki przywraca ostatnią zakończoną turę. Próby, pokaz i pokoje online mają osobne sesje.",
      "Computer matches and local two-player games save completed turns. **Continue** shows round and side to move. Closing during combat returns to the last resolved turn. Trials, demos and online rooms use separate sessions."),
    t("Profil lokalny może zapisywać tylko jedno uruchomione okno. Jeśli kolejne działa bez zapisu, zamknij okno korzystające z profilu i uruchom grę ponownie.",
      "Only one running instance can save to the local profile. If another window opens without saving, close the instance holding the profile and restart the game."));
  section("appearance", t("Oprawa planszy 2D i 3D", "2D and 3D board visuals"),
    t("W menu **Ustawienia → Plansza** możesz podczas partii zmienić otoczenie i poziom oprawy. Wybór grafiki jest niezależny od zasad pojedynków. Możesz więc grać na zasadach klasycznych z legendarną oprawą.",
      "Open **Settings → Board** during a match to change the environment and visual detail. These settings are independent of the duel rules. For instance, you can play Classic duels with Legendary visuals."),
    t([["Poziom","Co widać na planszy"],["Klasyczny","Animacja wybranej figury."],["Epicki","Animacje armii, czarów i pór dnia oraz ślady po pojedynkach."],["Legendarny","Dodatkowe detale obrzeża planszy i rozbudowane zbliżenie kamery."]],
      [["Detail level","Board effects"],["Classic","The selected piece animates."],["Epic","Armies, spells and changes of light animate. Duels leave marks on the board."],["Legendary","Extra detail around the board and a more elaborate camera approach."]]),
    t("**Otoczenie** · Stół kartografa, Sala tronowa, Wieża czarodzieja, Świątynia zaćmienia, Niebiańska cytadela i Smocza forteca.",
      "**Environments** · Cartographer’s Table, Throne Room, Wizard’s Tower, Eclipse Temple, Celestial Citadel and Dragon Fortress."),
    t("Złote narożniki oznaczają cel ruchu, rubinowy znak zapowiada pojedynek, a łańcuch oznacza więźnia. Aby zobaczyć najazd kamery, wybierz oprawę epicką lub legendarną, włącz **Najazd kamery** oraz przejścia do areny w zakładce **Dźwięk**. Spacja pomija zbliżenie.",
      "Gold corners mark a move destination, a ruby symbol signals a duel and a chain marks a prisoner. For a camera close-up, choose Epic or Legendary visuals, enable the camera approach and turn on arena transitions under **Sound**. Space skips the close-up."));
  section("versions", t("Preview 4 i wersja rozwojowa", "Preview 4 and development"),
    t("Podstawowe rozdziały opisują wydanie **0.1.0-preview.4**. Rozdziały oznaczone **Wersja rozwojowa** i dodatkowe umiejętności na kartach opisują późniejsze zmiany w grze. Wersja instalacyjna ze strony nie zawiera tych dodatków.",
      "Core chapters cover **0.1.0-preview.4**. Sections marked **Development** and the additional abilities on character pages cover later game changes. The installer on this site predates these additions."),
    t("W wersji rozwojowej wybierz zasady klasyczne, [epic|epickie] lub [legendary|legendarne] na całą lokalną partię. Zapis zachowa wybór. Starsze zapisy bez wyboru trybu, próby i gra online używają zasad klasycznych.",
      "In development builds choose classic, [epic|Epic] or [legendary|Legendary] rules for a full local match. Saves preserve that choice. Older saves without a mode, trials and online play use classic rules."));

  chapter(3, "epic", "spark", "gates", t("Pojedynki epickie", "Epic duels"),
    t("Do zasad klasycznych dochodzą uniki, parady, moce, style i wsparcie. Cały ten zestaw obowiązuje też w trybie legendarnym.",
      "Epic adds dodges, parries, powers, styles and support to classic rules. These additions also apply in Legendary mode."));
  section("defence", t("Unik, parada i riposta", "Dodge, parry and riposte"),
    t("**Unik** trwa 0,18 s i zwykle odnawia się co 3 s. Jeśli trafienie przypada na pierwsze 0,12 s uniku, zyskujesz **3 s na kontrę** i od razu odzyskujesz zwykły atak.",
      "**Dodge** lasts 0.18 s and normally recharges in 3 s. Evade a hit in the first 0.12 s to refresh your normal attack and open a **3 s counter window**."),
    t("**Kontra.** Zwykły atak ma wtedy o 55% krótszy zamach i czas odnowienia. Możesz też wycelować ruchem i użyć klawisza mocy. Ta darmowa riposta ma pierwszeństwo przed naładowaną mocą, rusza po 0,11 s i sięga 4,8 pola. Zatrzymuje ją pełny kryształ.",
      "**Counter.** Your next normal attack has a 55% shorter wind-up and cooldown. Alternatively, aim with movement and press power. A free riposte takes priority over a charged power, starts after 0.11 s and reaches 4.8 tiles. A solid crystal can intercept it."),
    t("**Parada** przez 0,18 s zatrzymuje jeden cios w zwarciu albo odbija pocisk. Sukces otwiera to samo trzysekundowe okno kontry i przywraca równowagę. Po chybieniu przez 0,4 s otrzymujesz od rywala o 25% więcej obrażeń. Odnowienie trwa 1,6 s.",
      "**Parry** stops one melee hit or reflects a projectile within 0.18 s. Success opens the same three-second counter window and restores balance. Missing leaves you taking 25% more enemy damage for 0.4 s. Cooldown is 1.6 s."),
    t("**Zwód** przerywa własny zwykły zamach. Użyj parady, gdy do trafienia zostało więcej niż 0,065 s. Zwykły atak odnowi się po 0,19 s, kolejny zwód po 1,3 s.",
      "**Feint** by parrying during a normal wind-up with more than 0.065 s remaining. This cancels the attack. The next attack is ready in 0.19 s and the next feint in 1.3 s."));
  section("balance", t("Równowaga i oszołomienie", "Balance and stagger"),
    t("Fioletowy pasek pokazuje równowagę. Każde pojedyncze trafienie za co najmniej 1 PŻ może ją naruszyć. Cios za 2 PŻ odbiera 44% paska, a pojedyncze uderzenie może zabrać najwyżej 70%. Równowaga wraca w tempie 6,5 punktu procentowego na sekundę.",
      "The violet bar shows balance. A single hit of at least 1 HP can reduce it. A 2 HP hit removes 44% of the bar and no single hit can take more than 70%. Balance recovers at 6.5 percentage points per second."),
    t("Przełamanie przerywa bieżący atak i zatrzymuje postać na 0,38 s. Przez 2,4 s od przełamania postać jest odporna na kolejne zachwianie. Udana parada od razu odnawia cały pasek.",
      "A break interrupts the attack and stops the fighter for 0.38 s. The fighter resists another stagger for 2.4 s from the break. A successful parry restores the whole bar immediately."));
  section("power", t("Moce, style i kombinacje", "Powers, styles and combos"),
    t("Podczas odliczania zmieniaj moc klawiszem Z lub przecinkiem. Odprawa taktyczna wstrzymuje odliczanie. Zwykle zaczynasz z 25% mocy i odzyskujesz 13,5 punktu procentowego na sekundę. Trafienia i przyjęte obrażenia przyspieszają ładowanie. Pełny pasek pozwala użyć mocy z zamachem 0,26 s. Gdy rywal straci 20% maksymalnych PŻ w jednym trafieniu, odzyska 9% paska mocy, a atakujący 6%.",
      "Switch between two powers with Z or comma during countdown. Tactical briefing pauses the clock. Normally you start at 25% power and gain 13.5 percentage points per second. Hitting and taking damage accelerate charging. A full bar allows a cast with a 0.26 s wind-up. A hit taking 20% of the opponent’s maximum HP charges the opponent by 9% of a bar and the attacker by 6%."),
    t("**Styl** uruchamiasz C albo M, zwykle co 7 s. To osobna zdolność. **Ciężki atak** wymaga trzymania zwykłego ataku przez dodatkowe 0,42 s po zamachu i zadaje o 40% więcej obrażeń. Zmienia też [elements/heavy|żywioł trafienia].",
      "**Style** is a separate skill on C or M, normally available every 7 s. For a **heavy attack** keep holding the ordinary attack for another 0.42 s after wind-up to deal 40% more damage. This also changes the [elements/heavy|element of the hit]."),
    t("**Kombinacja** wymaga właściwego otwarcia i trafienia w ciągu 3 s. Po otwarciu mocą wykonaj kolejny atak. [characters|Karty postaci] podają oba warianty mocy, styl, otwarcie i efekt każdej kombinacji.",
      "A **combo** requires a specific opener followed by a hit within 3 s. After opening with a power, make another attack. [characters|Character profiles] list both powers, style, opener and combo reward."));
  section("support", t("Wsparcie i sześć duetów", "Support and six duets"),
    t("Wolny sojusznik na polu sąsiadującym z celem, również po skosie, może pomóc **raz w pojedynku**. W odliczaniu wybierasz go G lub L, wzywasz F lub K. W Panteonie ustaw wsparcie ręcznie lub wybierz **Dobierz duet** w pojedynku, lustrzanym starciu albo treningu.",
      "A free ally next to the target, diagonals included, can help **once per duel**. Choose with G or L during countdown and call with F or K. In Pantheon choose a helper or use **Match duet** in single, mirror or training fights."),
    t([["Para w dowolnej kolejności","Wspólny atak"],["[wizard|Czarodziej] i [knight|Rycerz]","Magiczna szarża z osłoną"],["[archer|Łuczniczka] i [djinni|Dżinn]","Widmowa salwa z dwóch miejsc"],["[golem|Golem] i [phoenix|Feniks]","Deszcz płonących skał wokół rywala"],["[sorceress|Czarodziejka] i [dragon|Smok]","Burza czarnego ognia odbiera moc"],["[basilisk|Bazyliszek] i [manticore|Mantykora]","Kamienna trucizna z opóźnionym unieruchomieniem"],["[elemental-air|Powietrze] i [elemental-water|Woda]","Wir wodny wciąga do środka"]],
      [["Pair in either order","Joint attack"],["[wizard|Wizard] and [knight|Knight]","Shielded magic charge"],["[archer|Archer] and [djinni|Djinni]","Spectral volley from two positions"],["[golem|Golem] and [phoenix|Phoenix]","Burning rock rain around the enemy"],["[sorceress|Sorceress] and [dragon|Dragon]","Black firestorm drains power"],["[basilisk|Basilisk] and [manticore|Manticore]","Stone venom with delayed binding"],["[elemental-air|Air] and [elemental-water|Water]","Whirlpool pulls the enemy in"]]));
  section("runes", t("Runy i ostatnia szansa", "Runes and last stand"),
    t("Pierwsza runa może pojawić się po 4 s, kolejne co 9 s. Masz 5 s na zajęcie jej bez rywala. Runa natychmiast uzupełnia 40% paska mocy. Przez 4 s błogosławieństwo zwiększa prędkość ruchu o 16%, a obrażenia o 20%. W Królu areny środkowa runa służy punktacji.",
      "The first rune can appear after 4 s and subsequent ones every 9 s. You have 5 s to occupy it alone. The rune instantly grants 40% of a power bar. Its 4 s blessing increases movement speed by 16% and damage by 20%. King of the Arena uses a scoring rune instead."),
    t("Kiedy po trafieniu zostanie ci mniej niż 20% życia, raz w walce odzyskasz unik i premię na 3 s. W zwarciu prędkość ruchu rośnie o 40%. U strzelców zamach i czas odnowienia skracają się o 35%. Ataki obszarowe zadają o 45% więcej obrażeń.",
      "Falling below 20% health after a hit restores dodge once per duel and grants a 3 s bonus. Melee fighters move 40% faster. Shooters have 35% shorter wind-up and cooldown. Area attacks deal 45% more damage."));

  chapter(3, "elements", "flame", "return", t("Żywioły i kryształy", "Elements and crystals"),
    t("W epickich i legendarnych walkach łączysz znaki na rywalu. Sprawdź żywioł ataku i obu wariantów mocy na karcie swojej figury.",
      "Epic and Legendary fights let you combine marks on an enemy. Check your fighter’s profile for the elements of attacks and both power choices."));
  section("pairs", t("Sześć reakcji", "Six reactions"),
    t("Zwykłe trafienie zostawia znak na **6 s**. Po mocy lub ripoście pierwszy celny atak w ciągu **5 s** niesie żywioł wzmocnienia. Dwa różne znaki w dowolnej kolejności reagują i znikają. Trucizna i dalsze obrażenia od tego samego płomienia nie powtarzają reakcji.",
      "Normal hits mark the enemy for **6 s**. After a power or riposte the first hit within **5 s** carries the enhanced element. Two different marks react in either order and disappear. Poison and further damage from the same flame do not repeat the reaction."),
    t([["Para","Reakcja"],["Ogień + lód","Para spowalnia na 1,6 s"],["Lód + piorun","Porażenie dodaje 1,5 obrażenia"],["Ziemia + ogień","Lawa pali przez 2 s"],["Ziemia + piorun","Wstrząs odrzuca i dodaje 0,75 obrażenia"],["Ogień + piorun","Plazma odrzuca i dodaje 1,25 obrażenia"],["Ziemia + lód","Kryształowe więzienie zatrzymuje na 0,85 s"]],
      [["Pair","Reaction"],["Fire + ice","Steam slows for 1.6 s"],["Ice + lightning","Shock adds 1.5 damage"],["Earth + fire","Lava burns for 2 s"],["Earth + lightning","Fracture knocks back and adds 0.75 damage"],["Fire + lightning","Plasma knocks back and adds 1.25 damage"],["Earth + ice","Crystal prison binds for 0.85 s"]]));
  section("heavy", t("Żywioł ciężkiego ataku", "Heavy attack elements"),
    t("Pełne ładowanie zmienia żywioł względem zwykłego trafienia. Ta zasada ma pierwszeństwo przed wzmocnieniem po mocy lub ripoście. Ciężkie trafienie zużywa wzmocnienie. Ponowienie tego samego znaku odświeża jego czas do 6 s.",
      "Full charge changes the normal hit’s element. It overrides and consumes an infusion from a power or riposte. Repeating the same mark refreshes its 6 s timer."),
    t([["Zwykły atak","Ciężki atak","Reakcja po obu"],["Ogień","Piorun","Plazma"],["Piorun","Ogień","Plazma"],["Ziemia","Lód","Kryształowe więzienie"],["Lód","Ziemia","Kryształowe więzienie"]],
      [["Normal hit","Heavy hit","Reaction from both"],["Fire","Lightning","Plasma"],["Lightning","Fire","Plasma"],["Earth","Ice","Crystal prison"],["Ice","Earth","Crystal prison"]]),
    t("Przykładowo [archer|Łuczniczka] nakłada zwykłą strzałą lód. Jeśli w ciągu 6 s trafi w pełni naładowaną strzałą, dołoży ziemię i zatrzyma przeciwnika na 0,85 s.",
      "For example, the [archer|Archer] marks an enemy with ice using a normal arrow. A fully charged arrow within 6 s adds earth and binds the enemy for 0.85 s."));
  section("status", t("Spowolnienie, trucizna i ogień", "Slow, poison and fire"),
    t("Spowolnienie ogranicza prędkość ruchu do 48% zwykłego tempa. Trucizna odbiera 0,85 PŻ na sekundę, podpalenie 0,75 PŻ na sekundę. To dwa różne efekty i mogą działać naraz.",
      "Slow reduces movement to 48% of normal speed. Poison drains 0.85 HP per second and burning drains 0.75 HP per second. They can apply together."),
    t("Stanie w płomieniach [dragon|Smoka] lub [elemental-fire|Żywiołaka ognia] zadaje 2 obrażenia na sekundę. Kilka nakładających się płomieni tej samej mocy nie mnoży obrażeń. Na poziomie legendarnym Żywiołak ognia jest odporny na ogień i lawę.",
      "Standing in the [dragon|Dragon’s] or [elemental-fire|Fire Elemental’s] flames deals 2 damage per second. Overlapping flames from the same power do not multiply damage. In Legendary mode the Fire Elemental resists fire and lava."));
  section("cover", t("Zderzenia i rozbijanie osłon", "Collisions and breaking cover"),
    t("Wrogie pociski przy zderzeniu gasną i odpychają pobliskie figury. Szarża Rycerza w smoczy oddech gasi ogień i odrzuca obie strony. Lód zamraża kryształ na 8 s. Piorun trafiający w zamrożony kryształ wywołuje rozprysk. Każda figura w promieniu 2,25 pola może stracić 1,5 PŻ. Na Lodowisku wystarcza sam piorun.",
      "Opposing projectiles cancel on collision and push nearby fighters away. Knight charge into Dragon breath puts out the flames and knocks both back. Ice freezes a crystal for 8 s. Lightning hitting a frozen crystal triggers a burst that deals 1.5 damage to either fighter within 2.25 tiles. On Ice, lightning alone is enough."),
    t("Pocisk, riposta, szarża Rycerza lub wstrząs Golema mogą rozbić pełny kryształ. Pierwsze rozbicie otwiera drogę na co najmniej 2,5 s. Kryształ czeka z powrotem, aż obie figury zejdą z jego miejsca. Każde rozbicie daje 22% paska mocy figurom bliżej niż 2,1 pola. Pocisk ciężki lub wzmocniony może raz odbić się pod skosem.",
      "A shot, riposte, Knight charge or Golem shockwave can break a solid crystal. The first break opens a path for at least 2.5 s. The crystal waits until both fighters clear it before returning. Each break grants 22% of a power bar to fighters closer than 2.1 tiles. A glancing heavy or enhanced shot can bounce once."),
    t("Za drugim razem kryształ upada od strony atakującego. Zejdź z linii w ciągu 0,44 s. Odłamki dają osłonę przez 3,6 s. Pierwsza figura przy podstawie w ciągu 7 s od rozbicia dostaje 25% paska mocy. Odłamki lodu spowalniają na 1,2 s, ogień podpala na 1,4 s, ziemia oszałamia na 0,22 s, a piorun odbiera 0,85 PŻ. Pęknięcie zostaje do końca starcia. Centralny kryształ Arkad jest stały.",
      "On the second break the crystal falls away from the attacker. Clear the line in 0.44 s. Debris forms cover for 3.6 s. The first fighter at the base within 7 s collects 25% of a power bar. Ice debris slows for 1.2 s, fire burns for 1.4 s, earth staggers for 0.22 s and lightning deals 0.85 damage. The fracture lasts for the duel. The central Arcades crystal remains fixed."));

  chapter(3, "legendary", "crown", "gate", t("Pojedynki legendarne", "Legendary duels"),
    t("Każda postać zyskuje talent i przemianę. Arena zmienia się podczas walki, a komputer reaguje na powtarzane kierunki ataku i ucieczki.",
      "Each character gains a talent and transformation. Terrain changes during combat and the computer adapts to repeated attack and escape patterns."));
  section("form", t("Przemiana i talent", "Transformation and talent"),
    t("Talent działa pasywnie. Zbierz **3 punkty** za udane parady, idealne uniki, runy, ciężkie trafienia lub kombinacje. Raz na życie figury uruchomi się przemiana na **5 s**. Moc się wypełni, a jej użycie da dodatkowy efekt opisany na [characters|karcie postaci].",
      "Talents are passive. Earn **3 points** from successful parries, perfect dodges, runes, heavy hits or combos. Once per life a **5 s** transformation fills your power bar. Casting during it adds the effect listed on the [characters|character profile]."));
  section("clash", t("Starcie mocy i próba siły", "Power clashes and strength tests"),
    t("Gdy obie moce ruszą w odstępie do 0,21 s, akcja zwalnia sześciokrotnie. Masz 1,16 s na ponowne naciśnięcie przycisku mocy. Liczy się pierwsza próba. Wygrywa gracz, który trafi bliżej środka złotego pola, czyli 0,82 s od początku próby. Zwycięzca wyzwala swoją moc i zadaje dodatkowe 1,5 obrażenia. Remis gasi obie moce i wywołuje falę odrzutu. Szarża Rycerza i smoczy oddech mają [elements/cover|własną interakcję].",
      "Powers started within 0.21 s slow the action sixfold. Press power again in the gold zone. Only the first attempt counts. Aim for 0.82 s in the 1.16 s window. Closest to the centre wins, releasing their power and dealing 1.5 extra damage. A tie cancels both powers and creates a shockwave. Knight charge and Dragon breath follow [elements/cover|a separate interaction]."),
    t("Jednoczesne ciosy w zwarciu z przeciwnych kierunków mogą rozpocząć próbę siły. Naciśnij E lub kropkę w złotym polu, aby zadać 3 obrażenia i odepchnąć rywala. Kolejna próba jest możliwa po 7 s.",
      "Simultaneous opposing melee strikes can trigger a strength test. Press E or period in the gold zone to deal 3 damage and push the enemy away. Another test can start after 7 s."));
  section("terrain", t("Sześć aren planszy", "Six board arenas"),
    t([["Pole","Arena i działanie"],["Jasne","**Lodowisko.** Golem, Troll, Smok i Żywiołak ziemi kruszą lód. Szczeliny spowalniają również postać, która je zostawiła."],["Ciemne","**Wulkan.** Lodowy pocisk przez ostrzeżenie lub lawę tworzy przejście."],["Zmienne, np. F5","**Burza.** Piorun w kręgu zadaje 2,5 obrażenia. Łuk do trzech kryształów może zadać 1 obrażenie poza kręgiem."],["Zmienne, np. C5","**Mrok.** Mgła zmniejsza szybkość pocisków do 56%. Błysk mocy lub zderzenia rozjaśnia ją na 1,65 s."],["E5","**Ruiny.** Kolumna przy upadku zadaje 2 obrażenia i daje osłonę na 4,1 s."],["A5, I5, E1, E9","**Portale.** Pocisk przechodzi raz, figura ponownie po 2 s. Zmieniają się pary bram."]],
      [["Square","Arena and effect"],["Light","**Ice.** Golem, Troll, Dragon and Earth Elemental crack the ice. Fissures can slow their creator too."],["Dark","**Volcano.** An ice shot through a warning or lava creates a path."],["Shifting, e.g. F5","**Storm.** A strike in the circle deals 2.5 damage. Arcs to up to three crystals can deal 1 damage outside it."],["Shifting, e.g. C5","**Mist.** Fog slows projectiles to 56% speed. A power or collision flash lifts it for 1.65 s."],["E5","**Ruins.** A falling column deals 2 damage and gives cover for 4.1 s."],["A5, I5, E1, E9","**Portals.** Each projectile can pass once, a fighter every 2 s. Gate pairs change."]]),
    t("Punkty mocy mają pierwszeństwo. Na pozostałych polach zmiennych dodaj numer kolumny (A = 1) i wiersza. Nieparzysta suma oznacza Burzę, parzysta Mrok. Co 7 s zmienia się faza areny, z ostrzeżeniem 1,5 s wcześniej. Pęknięcia, lawa, piorun i kolumna dają 1,15 s na reakcję. Pierwszy obrys pojawia się po 1,65 s. Po uderzeniu do kolejnej zapowiedzi mijają 3,2 s. Zagrożenia celują naprzemiennie w obie strony.",
      "Power points take priority. For other shifting squares add column number (A = 1) to row. Odd means Storm, even means Mist. The arena shifts every 7 s with 1.5 s warning. Cracks, lava, lightning and columns give 1.15 s to react. The first warning appears after 1.65 s. Each strike is followed by 3.2 s until the next warning. Hazards alternate between sides."));

  chapter(3, "pantheon", "columns", "hall", t("Panteon pojedynków", "Duel Pantheon"),
    t("Zestaw dowolne dwie z 20 postaci niezależnie od armii. Wybierz pole, zasady, moce, poziom komputera i graczy. Po wyjściu wrócisz do partii na planszy.",
      "Pair any two of the 20 characters regardless of army. Set field, rules, powers, computer level and players. Return to the board match afterwards."));
  section("play", t("Pojedynek, trening i turniej", "Duel, training and tournament"),
    t("**Pojedynek.** Graj przeciw AI, we dwoje albo oglądaj AI. Po 60 s symulacji o wyniku decyduje procent pozostałego życia. Dwie te same postacie są dozwolone. Dwaj Zmiennokształtni przejmują profil ataku Łuczniczki.",
      "**Duel.** Face AI, play locally or watch AI. After 60 s of simulation the remaining health percentage decides. Duplicates are allowed. Two Shapeshifters both use the Archer’s attack profile."),
    t("**Trening.** Zdrowie jest niewyczerpane. Wyjdź klawiszem Esc. Aby poćwiczyć konkretną sytuację, wybierz fragment [replays|powtórki].",
      "**Training.** Health is unlimited. Exit with Esc. To practise a particular situation, select part of a [replays|replay]."),
    t("**Turniej.** Wybierz swoją figurę po lewej. Z 20 uczestników po czterech pojedynkach wstępnych zostaje 16. Do finału włącznie odbywa się 19 walk. W grze solo AI prowadzi starcia bez twojej figury. Przy remisie awans rozstrzyga losowanie.",
      "**Tournament.** Select your fighter on the left. Four preliminary duels reduce 20 entrants to 16. The bracket takes 19 fights including the final. Solo AI handles matches without your fighter. A draw sends a randomly selected fighter through."));
  section("score", t("Rozstrzygnięcie po 60 sekundach", "Scoring after 60 seconds"),
    t("W Panteonie przy braku rozstrzygnięcia po 60 sekundach symulacji gra porównuje ułamki pozostałego życia. Przykładowo 4 z 5 PŻ wygrywa z 12 z 20 PŻ, bo 80% to więcej niż 60%. W treningu limit nie obowiązuje.",
      "If a Pantheon fight is still undecided after 60 seconds of simulation, the game compares the fractions of health remaining. For example, 4 of 5 HP beats 12 of 20 HP because 80% beats 60%. Training has no time limit."),
    t("**Drużyny** porównują średnią procentową całej trójki. Poległa figura wnosi 0%, zdrowy rezerwowy 100%. W **Królu areny** rozstrzygają punkty. Równy wynik daje remis, z wyjątkiem losowania awansu w turnieju. W Przetrwaniu i na Drodze Legendy do kontynuacji potrzebujesz wygranej.",
      "**Teams** compare the average percentage of all three fighters. A defeated piece contributes 0% and a healthy reserve 100%. **King of the Arena** compares points. Equal scores draw, except for random advancement in a tournament. Survival and Legend Road require a win to continue."));
  section("variants", t("Warianty pojedynku", "Duel variants"),
    t([["Wariant","Cel i ograniczenia"],["Drużyny 3 na 3","Trzy różne figury. F lub K zmienia zawodnika najwcześniej po 4 s od poprzedniej zmiany. Rezerwowy zachowuje PŻ. Po porażce automatycznie wchodzi następna żywa figura."],["Przetrwanie","Wygrana przywraca 15% maksymalnych PŻ. Kolejne fale wzmacniają życie rywala o 6% na falę, do +60%."],["Lustrzany","Ten sam typ postaci, moc i wsparcie. Obie strony otrzymują średnią z dwóch początkowych pul PŻ."],["Król areny","Zdobądź 10 punktów. Samotna kontrola środkowej runy daje 1 na sekundę. Pokonanie rywala daje 2. Pokonany wraca z pełnym zdrowiem."],["Losowy","Losowe postacie, moce i arena. Dodatkowo +30% PŻ, −25% PŻ albo odnowienie krótsze o 30%."],["Próba Tytanów","Pokonaj jednego z czterech tytanów w trzech fazach."],["Droga Legendy","Wygraj 10 kolejnych walk tą samą figurą. Tylko tryb legendarny."]],
      [["Variant","Goal and constraints"],["Teams of three","Pick three distinct fighters per side. Swap using F or K with a 4 s cooldown between swaps. Reserves retain HP. Defeat automatically brings in the next surviving fighter."],["Survival","A win restores 15% maximum HP. Enemies gain 6% health per wave up to +60%."],["Mirror","Same fighter type, power and helper. Both receive the average of their two starting health pools."],["King of the Arena","Reach 10 points. Hold the centre rune alone for 1 point per second. Defeating the opponent awards 2. The defeated fighter returns at full health."],["Random","Random fighters, powers and arena plus +30% HP, −25% HP or 30% shorter cooldown."],["Titan trial","Defeat one of four titans across three phases."],["Legend Road","Win 10 consecutive fights with one fighter. Legendary only."]]));
  section("relay", t("Kiedy można zmienić zawodnika", "When to tag a teammate"),
    t("W drużynie muszą żyć przynajmniej dwie figury. Zmiana czeka na zakończenie zamachu, ciosu lub wybuchu. W wyższych trybach blokują ją także aktywny styl, unik, szarża, oszołomienie i unieruchomienie.",
      "At least two teammates must be alive. Wait until the wind-up, strike or burst ends. In higher modes an active style, dodge, rush, stagger or immobilisation also prevents a swap."),
    t("Następna żywa figura zajmuje pozycję poprzednika i patrzy w tę samą stronę. Przez 0,25 s czeka na zwykły atak. Przy zmianie znikają pociski, płomienie i ognisty ślad schodzącej postaci.",
      "The next living teammate inherits the outgoing fighter’s position and facing and waits 0.25 s to attack. Swapping clears the departing fighter’s shots, flames and fire trail."));
  section("titans", t("Czterej tytani", "Four titans"),
    t("Smok, Kolos i Władca Cieni wchodzą w kolejne fazy przy 66% i 33% zdrowia. Feniks przechodzi do następnej fazy po odrodzeniu. Od drugiej fazy obserwuj dwie strefy ostrzegawcze. **Pradawny Smok** ma trzy złote pieczęcie. Każda aktywna obniża obrażenia o 18%. Zajmuj je kolejno. **Kamienny Kolos** ma trzy warstwy pancerza. Rozbijające je trafienia musi dzielić ponad 0,4 s. Dopóki jest chroniony, przyjmuje 35% obrażeń, po rozbiciu pancerza 140%.",
      "Dragon, Colossus and Shadow Lord change phases at 66% and 33% health. Phoenix advances on rebirth. From phase two watch two warning zones. The **Ancient Dragon** has three gold seals, each reducing damage by 18%. Occupy them in turn. The **Stone Colossus** has three armour layers. Hits that strip them must be more than 0.4 s apart. It takes 35% damage while protected and 140% once stripped."),
    t("**Władca Cieni** podczas znikania przyjmuje tylko 20% obrażeń i w wyższych trybach tworzy iluzję. **Nieśmiertelny Feniks** zaczyna z 8 PŻ i odradza się dwukrotnie z pełnym zdrowiem. Zachowaj zasoby na ostatnią fazę.",
      "The **Shadow Lord** takes only 20% damage while vanished and creates a decoy in higher modes. The **Immortal Phoenix** starts with 8 HP and resurrects twice at full health. Save resources for the final phase."));
  section("road", t("Droga Legendy i 12 darów", "Legend Road and 12 gifts"),
    t("Etapy 3, 6 i 9 to Kolos, Władca Cieni i Feniks. Na każdym kolejnym etapie premia do zdrowia przeciwnika rośnie o 7,5 punktu procentowego. Finałowy Smok na etapie 10 dostaje jeszcze mnożnik ×1,25 i pełny pasek mocy. Po 4 i 8 zwycięstwach rośnie poziom komputera, maksymalnie do Wymagającego. Po każdej wygranej przed finałem wybierz jeden z trzech darów. Zbierzesz do dziewięciu różnych darów na tę wyprawę. Porażka albo remis kończy wyprawę.",
      "Stages 3, 6 and 9 feature Colossus, Shadow Lord and Phoenix. Each new stage adds 7.5 percentage points to the enemy health bonus. The final Dragon at stage 10 gets an additional ×1.25 multiplier and full power. After 4 and 8 victories AI difficulty rises one step, up to Demanding. After each win before the final choose one of three gifts. Collect up to nine distinct gifts for this run. A loss or draw ends the run."),
    t([["Dar","Efekt"],["Podwójny unik","Dwa uniki bez przerwy w parze"],["Łańcuch burzy","Dodatkowy piorun przy trafieniu co 3 s"],["Odnowa","+1 PŻ co 5 s"],["Drugi żywioł","Co drugie trafienie niesie żywioł mocy"],["Sobowtór","Iluzja po uniku przechwytuje pocisk"],["Wielkość","Przemiana po 2 punktach trwa 8 s"],["Lustrzana osłona","Odbicie jednego pocisku co 6 s"],["Witalność","+3 PŻ na start walki"],["Skupienie","Pełna moc na start"],["Lekki krok","+15% szybkości ruchu"],["Rytm walki","Odnowienie stylu krótsze o 35%"],["Opiekun","Raz poniżej 30% PŻ ochrona na 1,4 s"]],
      [["Gift","Effect"],["Double dodge","Two consecutive dodges per pair"],["Storm chain","An extra lightning strike on hit every 3 s"],["Renewal","+1 HP every 5 s"],["Second element","Every other hit carries the power element"],["Double","Dodging leaves a shot-catching decoy"],["Ascension","Transformation at 2 points lasts 8 s"],["Mirror shield","Reflect one shot every 6 s"],["Vitality","+3 HP at the start of each fight"],["Focus","Full starting power"],["Light step","+15% movement speed"],["Rhythm","35% shorter style cooldown"],["Guardian","Once below 30% HP, protection for 1.4 s"]]));
  section("arenas", t("Specjalne areny Panteonu", "Special Pantheon arenas"),
    t("W trybie epickim i legendarnym możesz zastąpić pole planszy jedną z sześciu specjalnych aren.",
      "In Epic and Legendary modes you can replace a board square with one of six special arenas."),
    t([["Arena","Zasada"],["Niebiańska Cytadela","Dwie ruchome platformy dają dodatkowe 22% paska mocy na sekundę."],["Kuźnia Tytanów","Po 1 s ostrzeżenia pas zadaje 2,6 obrażenia na sekundę przez 2 s."],["Sala Luster","Pierwsze odbicia pojawiają się po 0,4 s, kolejne co 4 s. Przez maksymalnie 2,8 s każde przechwytuje jeden pocisk."],["Otchłań","Poza kurczącym się kręgiem tracisz 2 PŻ na sekundę i wracasz ku środkowi."],["Świątynia Czasu","Fioletowe kręgi ograniczają tempo ruchu, lotu pocisków i odnowienia zwykłego ataku do 45%."],["Tron Bogów","Co 5 s tron zmienia stronę. Właściciel w centrum ma błogosławieństwo i odzyskuje 0,85 PŻ na sekundę."]],
      [["Arena","Rule"],["Celestial Citadel","Two moving platforms grant an extra 22% of a power bar per second."],["Forge of Titans","After a 1 s warning the hot strip deals 2.6 damage per second for 2 s."],["Hall of Mirrors","Reflections appear after 0.4 s, then every 4 s. Each can catch one shot within 2.8 s."],["Abyss","Outside the shrinking circle lose 2 HP per second and drift inward."],["Temple of Time","Violet circles reduce movement, projectile speed and normal attack recovery to 45%."],["Throne of Gods","Ownership switches every 5 s. The owner gains a blessing and 0.85 HP per second at the centre."]]));

  chapter(3, "replays", "play", "return", t("Powtórki i wyróżnienia", "Replays and awards"),
    t("Po lokalnym pojedynku możesz odtworzyć końcówkę, przejąć pokonaną postać albo zapisać walkę w archiwum. Ćwiczenie zachowuje oryginalny wynik.",
      "After a local fight replay the ending, take over the losing fighter or save the duel. Practice preserves the original result."));
  section("archive", t("Odtwarzanie i trening", "Playback and practice"),
    t("**R** odtwarza do trzech ostatnich sekund, a ponowne naciśnięcie pomija powtórkę. **T** po porażce daje kontrolę nad pokonaną figurą do końca powtórki. Rywal odtwarza swoje ruchy.",
      "**R** plays up to the last three seconds. Press again to skip. **T** after a loss lets you control the defeated fighter for the rest of the replay against recorded moves."),
    t("**P** po wyniku lub w krótkiej powtórce zapisuje pełny pojedynek do 10 minut. Archiwum przechowuje osiem nagrań, zastępując najstarsze. Wyłączone są pokoje online, próba z pieczęciami, trening z nieskończonym zdrowiem i rozstrzygnięcia na punkty.",
      "**P** on the result screen or during a short replay saves a full fight of up to 10 minutes. The archive keeps eight, replacing the oldest. Online rooms, the seal trial, unlimited-health training and points decisions are excluded."),
    t("**H** otwiera najlepsze momenty pełnej walki z oceną od D do SSS. Wybierz stronę i akcję do obejrzenia albo ćwiczenia. W archiwum przyciskiem **Ćwicz** wyznaczysz własny odcinek. R powtarza fragment, H lub Esc wraca z najlepszych momentów.",
      "**H** opens highlights for a full fight graded D to SSS. Select a side and event to watch or practise. Use **Practise** in the archive to set your own interval. R repeats the segment, H or Esc returns from highlights."));
  section("awards", t("Wyróżnienia i Kronika", "Awards and Chronicle"),
    t([["Wyróżnienie","Warunek zwycięstwa"],["Perfekcja","Ani razu nie stracić zdrowia. Leczenie nie cofa obrażeń."],["Ostatni oddech","Zakończyć z mniej niż 10% PŻ."],["Mistrz kontry","Wygrać ripostą, odbitym pociskiem lub szybką kontrą."],["Pogromca gigantów","Pokonać rywala z przynajmniej o 50% większym zdrowiem startowym."]],
      [["Award","Winning condition"],["Perfection","Never lose health. Healing does not undo damage."],["Last breath","Finish below 10% HP."],["Counter master","Win by riposte, reflected shot or quick counter."],["Giant slayer","Beat a foe starting with at least 50% more health."]]),
    t("W jednej walce można zdobyć kilka wyróżnień. Kronika pomija próby na planszy, mecze online, trening bez limitu zdrowia, pokazy AI i odtwarzanie nagrań. Pokazuje 32 ostatnie wyniki lokalne, statystyki postaci, rekord przetrwania i 20 prób mistrzowskich. W drużynach wynik dostają kończący walkę. Pierwsze trzy mistrzostwa odblokowują bursztynowy materiał, podstawkę i aurę, kolejne trzy ich ametystowe wersje. Tytuły i ozdoby nie zmieniają parametrów.",
      "One win can earn multiple awards. The Chronicle excludes board trials, online matches, unlimited-health training, AI demos and replay playback. It records the last 32 local results, fighter stats, survival best and 20 mastery trials. Team results go to the finishing fighters. The first three masteries unlock amber material, base and aura, the next three their amethyst versions. Titles and cosmetics leave stats unchanged."));
  section("mastery", t("Próby mistrzowskie postaci", "Character mastery trials"),
    t("Każde mistrzostwo wymaga zwycięstwa daną figurą. Liczy się wynik sterowanej przez ciebie postaci. Wymóg większej puli życia oznacza dowolną przewagę rywala na początku walki. Wyróżnienie Pogromca gigantów ma wyższy próg.",
      "Each mastery requires a win with that fighter. Your controlled character must meet the condition. A higher health pool means any starting HP advantage for the opponent. The Giant slayer award has a higher threshold."),
    "@mastery");
  return chapters;
}

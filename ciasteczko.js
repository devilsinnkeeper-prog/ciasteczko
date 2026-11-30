// ===== Ciasteczko z wróżbą – kod do akcji "JavaScript" w BotRix =====
// Plik ładowany z internetu przez krótką linijkę wklejoną w BotRix.
// Kod nie łączy się z żadnym serwerem – tylko rysuje animację w widżecie.
(function () {
  // ---------- USTAWIENIA ----------
  var USER = window.FC_USER || ""; // nick przekazany z BotRixa
  var HOLD_MS = 7000;        // jak długo karteczka jest widoczna (ms)
  var FORTUNES = [
    "Jak się nie odwrócisz tak rzyć z tyłu.",
    "Twój kolejny ruch będzie spektakularny. Auć.",
    "W Twoim życiu pojawi się ktoś wyjątkowy. Konkretnie to wyjątkowy dzban.",
    "Gwiazdy mówią: jeszcze tylko jeden hunt, boss, dostęp...",
    "Odwaga zaczyna się w tym samym miejscu co lag.",
    "Zamknij oczy i mapclick.",
    "Kto rano wstaje, temu stamina szybciej się kończy.",
    "Szczęśliwe liczby nie istnieją. Szczęśliwe ciasteczka zresztą też.",
    "Pewien sekret wkrótce wyjdzie na jaw. Prawdopodobnie przez przypadek, na streamie.",
    "Zainwestuj w kolejne ciasteczko. Gorzej już być nie może.",
    "Nie licz wygranych. Ich ilość nie stanowi matematycznego wyzwania.",
    "Dziś unikaj spoilerów.",
    "Czujesz zapach lasu. To nie natura. To nadchodząca deska.",
    "Ktoś myśli o Tobie. Czyżby Henricus?",
    "Spodziewaj się nieoczekiwanego. Ale nie tego.",
    "Najgorsza decyzja dnia jeszcze przed Tobą.",
    "Wielka magia wymaga wielkich poświęceń. Zacznij od portfela.",
    "Odpocznij. Nawet boss ma cooldown 20h.",
    "Ta wróżba jest pusta.",
    "Dziś wszystko pójdzie z planem, ale nie wiem czyim.",
    "Szklanka jest do połowy pełna, ale dalej może zalać Ci klawiaturę.",
    "Na czacie czai się ktoś, kto zna Twoje grzechy.",
    "Szykuje się tydzień pełen wyzwać ale większość możesz zignorować.",
    "Nie każda deska to porażka. Czasem to content.",
    "Wkrótce dostaniesz wiadomość. Resztę pozostawiam Twojej wyobraźni.",
    "To nie jest dobry dzień na ciasteczko z wróżbą.",
    "Wszyscy chcą Twojego dobra. Nie pozwól go sobie zabrać!",
    "Przyszłość zapisana jest Comic Sansem.",
    "Twoja następna rozgrywka przejdzie do historii. Prawdopodobnie jako przestroga.",
    "Uważaj na koty. Wiedzą więcej, niż mówią.",
    "Czeka Cię przygoda. Spakuj dodatkowe majty.",
    "Twoja cierpliwość zostanie wystawiona na próbę.",
    "Dzisiaj wyglądasz jak milion TC!.",
    "Grawitacja nie pyta o zgodę.",
    "Za punkty kanału szczęścia nie kupisz ale ciasteczko owszem.",
    "Twoja intuicja ma dziś wolne.",
    "Jesteś gotowy na walkę z bossem.",
    "Czasem wystarczy jeden rzut, żeby odmienić cały EQ.",
    "Niespodzianka czai się tuż za rogiem ale to róg Belzebuba.",
    "Gdy nadejdzie czas białego zimna nie jedz żółtego śniegu.",
    "Nie trać nadziei. Ktoś kiedyś musi wydropić rare.",
    "Masz szansę wbić level, nie spartacz tego!",
    "Twój char zasługuje na nowy outfit.",
    "Zanim wejdziesz na spota, sprawdź czy masz manę.",
    "Wkrótce osiągniesz nowy poziom absurdu."
  ];
  // --------------------------------

  if (/^\$\(/.test(USER)) USER = "";

  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  var ID = "fc" + Math.random().toString(36).slice(2, 8);
  var css =
    "#" + ID + "{position:fixed;inset:0;pointer-events:none;z-index:99999;font-family:Georgia,'Times New Roman',serif}" +
    "#" + ID + " .st{position:absolute;left:50%;top:55%;width:0;height:0}" +
    "#" + ID + " .ck{position:absolute;left:-160px;top:-110px;width:320px;height:220px;transform:scale(0);opacity:0;filter:drop-shadow(0 12px 18px rgba(0,0,0,.45))}" +
    "#" + ID + " .hf{position:absolute;top:0;width:320px;height:220px;transition:transform .7s cubic-bezier(.2,1.4,.4,1),opacity .5s}" +
    "#" + ID + " .hf svg{width:100%;height:100%;overflow:visible}" +
    "#" + ID + " .l{left:0;transform-origin:45% 60%}" +
    "#" + ID + " .r{left:0;transform-origin:55% 60%}" +
    "#" + ID + " .ck.pop{animation:" + ID + "pop .6s cubic-bezier(.3,1.6,.5,1) forwards}" +
    "#" + ID + " .ck.shk{opacity:1;transform:scale(1);animation:" + ID + "shk .9s ease-in-out}" +
    "#" + ID + " .ck.brk,#" + ID + " .ck.gone{opacity:1;transform:scale(1)}" +
    "#" + ID + " .ck.brk .l{transform:translate(-260px,40px) rotate(-28deg)}" +
    "#" + ID + " .ck.brk .r{transform:translate(260px,40px) rotate(28deg)}" +
    "#" + ID + " .ck.gone .hf{opacity:0}" +
    "#" + ID + " .ck.gone .l{transform:translate(-300px,120px) rotate(-40deg)}" +
    "#" + ID + " .ck.gone .r{transform:translate(300px,120px) rotate(40deg)}" +
    "@keyframes " + ID + "pop{0%{transform:scale(0) rotate(-20deg);opacity:0}100%{transform:scale(1) rotate(0);opacity:1}}" +
    "@keyframes " + ID + "shk{0%,100%{transform:rotate(0)}15%{transform:rotate(-6deg)}30%{transform:rotate(6deg)}45%{transform:rotate(-8deg) scale(1.03)}60%{transform:rotate(8deg) scale(1.03)}75%{transform:rotate(-4deg) scale(1.06)}90%{transform:rotate(3deg) scale(1.08)}}" +
    "#" + ID + " .sl{position:absolute;left:50%;top:-10px;transform:translate(-50%,0) scaleX(0);width:640px;max-width:80vw;padding:22px 34px 20px;box-sizing:border-box;" +
      "background:repeating-linear-gradient(0deg,rgba(0,0,0,.015) 0 2px,transparent 2px 4px),#fffaf0;color:#5a3a1a;border-radius:4px;" +
      "box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 0 0 1px rgba(150,110,60,.25);text-align:center;opacity:0}" +
    "#" + ID + " .sl.out{animation:" + ID + "out .9s cubic-bezier(.2,1.2,.4,1) forwards}" +
    "#" + ID + " .sl.hide{opacity:1;transform:translate(-50%,-40px);animation:" + ID + "hide .6s ease-in forwards}" +
    "@keyframes " + ID + "out{0%{opacity:1;transform:translate(-50%,20px) scaleX(0) scaleY(.4)}60%{opacity:1;transform:translate(-50%,-50px) scaleX(1.04) scaleY(1)}100%{opacity:1;transform:translate(-50%,-40px) scaleX(1) scaleY(1)}}" +
    "@keyframes " + ID + "hide{to{opacity:0;transform:translate(-50%,-80px) scale(.9)}}" +
    "#" + ID + " .who{font-family:'Trebuchet MS','Segoe UI',sans-serif;font-size:20px;letter-spacing:.04em;color:#c0392b;margin-bottom:8px;font-weight:bold}" +
    "#" + ID + " .tx{font-size:30px;line-height:1.3;font-style:italic;min-height:1.3em}" +
    "#" + ID + " .lk{margin-top:10px;font-family:'Trebuchet MS','Segoe UI',sans-serif;font-size:16px;color:#9b7a55;opacity:0;transition:opacity .6s}" +
    "#" + ID + " .lk.on{opacity:1}" +
    "#" + ID + " .cr{position:absolute;border-radius:40%}" +
    "#" + ID + " .sp{position:absolute;color:#ffd76a;font-size:22px;text-shadow:0 0 8px rgba(255,215,106,.9)}";

  // okrągłe ciasteczko z kawałkami czekolady, pękające wzdłuż zygzaka
  var CRACK = "L152,182 L173,148 L147,112 L171,76 L150,42 Z";
  function half(side) {
    var cid = ID + side;
    var d = "M160,10 A100,100 0 0 " + (side === "l" ? 0 : 1) + " 160,210 " + CRACK;
    return '<svg viewBox="0 0 320 220"><defs>' +
      '<radialGradient id="' + cid + 'g" cx="45%" cy="40%" r="60%">' +
      '<stop offset="0" stop-color="#f4cd85"/><stop offset=".7" stop-color="#e0a352"/><stop offset="1" stop-color="#b9772f"/></radialGradient>' +
      '<clipPath id="' + cid + 'c"><path d="' + d + '"/></clipPath></defs>' +
      '<g clip-path="url(#' + cid + 'c)">' +
      '<circle cx="160" cy="110" r="100" fill="url(#' + cid + 'g)"/>' +
      '<path d="M95,60 A80,80 0 0 1 150,32" fill="none" stroke="#fff3c9" stroke-width="7" stroke-linecap="round" opacity=".5"/>' +
      '<g fill="#5b3418">' +
      '<ellipse cx="112" cy="72" rx="10" ry="8"/><ellipse cx="205" cy="62" rx="9" ry="7"/>' +
      '<ellipse cx="88" cy="140" rx="11" ry="8"/><ellipse cx="140" cy="165" rx="9" ry="8"/>' +
      '<ellipse cx="218" cy="135" rx="10" ry="9"/><ellipse cx="185" cy="100" rx="8" ry="7"/>' +
      '<ellipse cx="122" cy="118" rx="7" ry="6"/><ellipse cx="190" cy="180" rx="8" ry="6"/>' +
      '<ellipse cx="240" cy="95" rx="6" ry="5"/><ellipse cx="80" cy="100" rx="6" ry="5"/></g>' +
      '<g fill="#b9772f" opacity=".5"><circle cx="100" cy="185" r="2"/><circle cx="230" cy="170" r="2"/><circle cx="160" cy="45" r="2"/></g></g>' +
      '<path d="' + d + '" fill="none" stroke="#9c5f22" stroke-width="3" stroke-linejoin="round"/></svg>';
  }

  var root = document.createElement("div");
  root.id = ID;
  var style = document.createElement("style");
  style.textContent = css;
  root.appendChild(style);
  var st = document.createElement("div");
  st.className = "st";
  root.appendChild(st);
  document.body.appendChild(root);

  var slip = document.createElement("div");
  slip.className = "sl";
  var who = document.createElement("div");
  who.className = "who";
  who.textContent = "🍪 " + (USER ? "Wróżba dla " + USER : "Twoja wróżba");
  var tx = document.createElement("div");
  tx.className = "tx";
  var lk = document.createElement("div");
  lk.className = "lk";
  slip.appendChild(who); slip.appendChild(tx); slip.appendChild(lk);

  var ck = document.createElement("div");
  ck.className = "ck";
  ck.innerHTML =
    '<div class="hf l">' + half("l") + "</div>" +
    '<div class="hf r">' + half("r") + "</div>";
  st.appendChild(slip);
  st.appendChild(ck);

  function burst() {
    var i, el, a, d, dx, dy;
    for (i = 0; i < 22; i++) {
      el = document.createElement("div");
      el.className = "cr";
      var s = 4 + Math.random() * 9;
      el.style.cssText = "width:" + s + "px;height:" + s * (0.6 + Math.random() * 0.6) + "px;left:" + (-s / 2) + "px;top:0;background:" +
        pick(["#d9a04a", "#e8b766", "#b8752a", "#f2cf87"]);
      st.appendChild(el);
      a = Math.random() * Math.PI * 2; d = 80 + Math.random() * 160;
      dx = Math.cos(a) * d; dy = Math.sin(a) * d * 0.6;
      (function (el) {
        el.animate([
          { transform: "translate(0,0)", opacity: 1 },
          { transform: "translate(" + dx + "px," + (dy - 40) + "px) rotate(" + Math.random() * 360 + "deg)", opacity: 1, offset: 0.5 },
          { transform: "translate(" + dx * 1.2 + "px," + (dy + 220) + "px) rotate(" + Math.random() * 720 + "deg)", opacity: 0 }
        ], { duration: 1200 + Math.random() * 500, easing: "cubic-bezier(.2,.6,.4,1)" }).onfinish = function () { el.remove(); };
      })(el);
    }
    for (i = 0; i < 10; i++) {
      el = document.createElement("div");
      el.className = "sp";
      el.textContent = pick(["✦", "✧", "★", "✨"]);
      st.appendChild(el);
      a = Math.random() * Math.PI * 2; d = 120 + Math.random() * 160;
      (function (el, a, d) {
        el.animate([
          { transform: "translate(-50%,-50%) scale(.2)", opacity: 0 },
          { transform: "translate(" + Math.cos(a) * d + "px," + (Math.sin(a) * d - 60) + "px) scale(1.2)", opacity: 1, offset: 0.4 },
          { transform: "translate(" + Math.cos(a) * d * 1.1 + "px," + (Math.sin(a) * d - 90) + "px) scale(.6)", opacity: 0 }
        ], { duration: 1400 + Math.random() * 600, easing: "ease-out" }).onfinish = function () { el.remove(); };
      })(el, a, d);
    }
  }

  (async function () {
    try {
      ck.classList.add("pop");                       await wait(700);
      ck.classList.remove("pop"); ck.classList.add("shk"); await wait(900);
      ck.classList.remove("shk"); ck.classList.add("brk"); burst(); await wait(250);
      slip.classList.add("out");                     await wait(700);
      var f = pick(FORTUNES);
      for (var i = 0; i < f.length; i++) { tx.textContent += f[i]; await wait(f[i] === " " ? 18 : 32); }
      var n = []; for (var j = 0; j < 4; j++) n.push(1 + Math.floor(Math.random() * 49));
      lk.textContent = "Szczęśliwe liczby: " + n.join(" · ");
      lk.classList.add("on");                        await wait(600);
      ck.classList.remove("brk"); ck.classList.add("gone");
      await wait(HOLD_MS);
      slip.classList.remove("out"); slip.classList.add("hide"); await wait(700);
    } finally {
      root.remove();
    }
  })();
})();

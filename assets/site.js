/* holoraze — переключение языка (RU в самой разметке, EN и UZ здесь) и кнопки «Копировать».
   Ничего не отправляет: выбор языка хранится только в браузере (localStorage). */
(function () {
  "use strict";
  var I18N = {
    en: {
      "nav.plugins": "Plugins", "nav.tutorials": "Tutorials",
      "dl.win": "Download for Windows", "dl.mac": "Download for Mac",
      "more": "Details and setup", "version": "Version", "allPlugins": "All plugins",
      "whatH": "What it does", "tutH": "Tutorial", "installH": "Installation", "shaH": "Verify the file", "otherH": "More plugins",
      "copy": "Copy", "copied": "Copied",
      "home.factSafeH": "Your project is safe",
      "home.factSafe": "A plugin either only reads the project or makes a backup before every change.",
      "free": "Free",
      "free.long": "Free, including for commercial work.",
      "dl.hint": "If your browser says “Suspicious download blocked”, open that message and confirm the download. Browsers treat any new program without a paid signature this way. The SHA-256 fingerprint below confirms the file is original.",
      "dl.hintHome": "If your browser says “Suspicious download blocked”, open that message and confirm the download. Browsers treat any new program without a paid signature this way. SHA-256 fingerprints to verify the files are on each plugin’s page.",
      "sha.inZip": "— inside the Windows archive",
      "inst.upd": "Updates: when a new version is out, an “Update to …” button appears at the bottom of the panel. It opens this page: download the new version and install it over the old one.",
      "tut.soonH": "Coming soon",
      "sha.p": "The SHA-256 fingerprint changes if even one byte of the file changes. If the fingerprint of your download doesn’t match this one, the file has been tampered with — don’t install it.",
      "sha.how": "How to check: on Windows, open PowerShell in the file’s folder and run <code>Get-FileHash .\\file-name</code>; on Mac, run <code>shasum -a 256 file-name</code> in Terminal.",
      "foot.license": "© 2026 holoraze. The plugins may not be modified, renamed or resold. The terms of use for each plugin are in its license.",
      "foot.author": "Author: holoraze",
      "foot.official": "Official files are only on this site. If someone offers the plugin for download elsewhere, the file may have been tampered with.",
      "inst.w1": "Unzip the archive, run {p}-Setup and click “Install”. The plugin is added to all three apps at once; no admin rights needed.",
      "inst.w2": "If a blue “Windows protected your PC” window appears, click “More info”, then “Run anyway”. Windows shows this for any program without a paid signature.",
      "inst.w3": "Restart Premiere Pro, After Effects or DaVinci Resolve.",
      "inst.w4": "Open the panel: in Premiere and After Effects, Window → Extensions → {p}; in Resolve, Workspace → Scripts → {p}.",
      "inst.wDel": "To remove: Settings → Apps → {p} → Uninstall.",
      "inst.m1": "Unzip the archive and open the “{p} for Mac” folder.",
      "inst.m2": "Double-click “Install {p}.command”.",
      "inst.m3": "If macOS says “Apple could not verify…”, click “Done” (not “Move to Trash”). Open Terminal, type bash and a space, drag the file into the window and press Enter.",
      "inst.m4": "Restart the app and open the panel the same way as on Windows.",
      "inst.mDel": "To remove: run “Uninstall {p}.command” from the same folder.",

      "home.title": "holoraze — smart birds for your timeline",
      "home.h1": "Smart birds for your timeline",
      "home.lead": "Plugins for Premiere Pro, After Effects and DaVinci Resolve. Each bird takes over one tedious job: sorting footage, finding missing files, checking a video before delivery.",
      "home.tlLabel": "Plugins on a timeline",
      "home.next": "The next plugin goes here",
      "home.factsH": "What every plugin has in common",
      "home.fact2h": "Work offline, no AI", "home.fact2": "They send nothing about you or your project and collect no data. Once a day they go online only to check the latest version number, and you can turn that off.",
      "home.fact3h": "Three apps", "home.fact3": "One installer adds the plugin to Premiere Pro, After Effects and DaVinci Resolve at once. Windows and Mac.",
      "tut.soon": "Short tutorials for every plugin will appear here: how to install, where to start, and tricks for everyday work.",

      "soroka.short": "Order in the project and on disk",
      "soroka.about": "Sorts the project into bins, gathers files on disk into one folder that mirrors the project, relinks missing files and removes duplicates.",
      "soroka.f1": "Sorting by camera, frame orientation and file type",
      "soroka.f2": "Collects files from Downloads, Telegram and other drives into the project folder",
      "soroka.f3": "Relinks Media Offline files, and in Premiere also After Effects comps",
      "soroka.f4": "Duplicates: one file imported several times and copies under other names",
      "soroka.title": "Soroka — project order for Premiere Pro, After Effects and DaVinci Resolve",
      "soroka.lead": "Order in the project and on disk for Premiere Pro, After Effects and DaVinci Resolve. A magpie (soroka in Russian) carries everything useful to its nest and puts it in its place — Soroka does the same with your project.",
      "soroka.req": "Windows 10/11 or macOS 10.14+ (Intel and Apple Silicon). Premiere Pro 2019+, After Effects 2019+, DaVinci Resolve 18.5+ (free and Studio).",
      "soroka.sortH": "Sort",
      "soroka.sort": "Sorts the project into bins: sequences, video, voice-over, SFX, music, graphics, 3D. Video is split by camera (DJI, Sony, GoPro, iPhone) and into horizontal, vertical and square when the project has more than one. “Preview” changes nothing, and “Undo” reverts the last sort.",
      "soroka.collectH": "Collect",
      "soroka.collect": "Lays out files on disk the same way as the bins in the project and points the project to the new locations. Files from Downloads, Telegram and temp folders are collected right away, other drives only if you tick them. You can move files instead of copying, and put everything back to the old paths later.",
      "soroka.relinkH": "Relink",
      "soroka.relink": "If files went missing (Media Offline), pick a folder or a whole drive: Soroka finds them by name and links them back. If one name turns up in several places, the plugin doesn’t guess — it shows you the options. In Premiere it also repairs After Effects comps (Dynamic Link).",
      "soroka.dupsH": "Duplicates",
      "soroka.dups": "Finds files that sit in the project several times and their exact copies under other names (“clip (1).mp4”, the same video downloaded again from Telegram) by comparing content, not names. After you confirm and a backup is made, “Remove duplicates” switches clips to one copy and removes the extras from the project. Files on disk are not touched.",
      "soroka.backup": "Soroka makes a backup before every change: in Premiere and After Effects, a _Soroka_backups folder next to the project; in DaVinci Resolve, a .drp file in Documents/Soroka_backups.",
      "tut.one": "A tutorial will appear here: installation, the first sort and collecting files.",

      "galka.short": "A check before delivery",
      "galka.about": "Before delivery it scans the timeline and shows what the client usually finds after delivery. Click a line and the playhead jumps to the problem.",
      "galka.f1": "Black gaps of 1–5 frames, flash frames, audio tails, forgotten clips",
      "galka.f2": "Missing files, watermarked stock previews, TODO and “fix” markers",
      "galka.f3": "Checks against the target: Reels and Shorts, YouTube, a 15, 20 or 30-second TV spot",
      "galka.title": "Galka — a check before delivery for Premiere Pro, After Effects and DaVinci Resolve",
      "galka.lead": "A check before delivery for Premiere Pro, After Effects and DaVinci Resolve. One button, and Galka shows what the client usually finds after delivery.",
      "galka.req": "Windows 10/11 or macOS 10.14+. Premiere Pro 2019+, After Effects 2019+, DaVinci Resolve 18+.",
      "galka.howH": "How it works",
      "galka.how1": "Open a sequence, comp or timeline. If you know where it’s going, pick the target.",
      "galka.how2": "Click “Check”. Red means errors that will break the delivery, yellow means things worth a look.",
      "galka.how3": "Clicking a line puts the playhead on the problem. If something is intentional, click “This is fine” — Galka remembers it for the project.",
      "galka.how4": "“Save report” writes a text file: a short summary for the client and a full list for the team.",
      "galka.readonly": "Galka only reads the project and never changes it.",
      "galka.checksH": "What it checks",
      "galka.c1": "Missing files, including inside nested sequences, and proxies without the original",
      "galka.c2": "Black gaps of 1–5 frames where nothing is in the final picture",
      "galka.c3": "Black at the start shorter than a second",
      "galka.c4": "Hidden video tracks and muted audio tracks that hold clips",
      "galka.c5": "A disabled clip with nothing underneath",
      "galka.c6": "Sequence In and Out points that cut the export short",
      "galka.c7": "Flash frames: a 1–2 frame sliver of the same clip next to it",
      "galka.c8": "Watermarked stock previews, low-resolution stock and YouTube rips",
      "galka.c9": "Markers with words like TODO, fix, replace, ???",
      "galka.c10": "Audio tails: sound running 1–12 frames past the picture",
      "galka.c11": "Forgotten clips far after the end of the edit",
      "galka.c12": "In After Effects: a forgotten Solo, broken or disabled expressions, a work area that cuts the render short",
      "galka.c13": "Target: frame size, aspect ratio, frame rate and duration (frame-accurate for TV)",
      "galka.not": "Galka doesn’t check loudness, spelling in titles, or anything burned into the video itself — that still needs your eyes.",
      "tut.galka": "A tutorial will appear here: installation, the first check and a report for the client."
    },
    uz: {
      "nav.plugins": "Plaginlar", "nav.tutorials": "Video darslar",
      "dl.win": "Windows uchun yuklab olish", "dl.mac": "Mac uchun yuklab olish",
      "more": "Batafsil va o‘rnatish", "version": "Versiya", "allPlugins": "Barcha plaginlar",
      "whatH": "Nimalar qila oladi", "tutH": "Video dars", "installH": "O‘rnatish", "shaH": "Faylni tekshirish", "otherH": "Boshqa plaginlar",
      "copy": "Nusxalash", "copied": "Nusxalandi",
      "home.factSafeH": "Loyiha xavfsiz",
      "home.factSafe": "Plagin loyihani yo faqat o‘qiydi, yo har bir o‘zgarishdan oldin zaxira nusxa oladi.",
      "free": "Bepul",
      "free.long": "Bepul, jumladan tijorat ishlari uchun ham.",
      "dl.hint": "Agar brauzer «Shubhali yuklab olish bloklandi» deb yozsa, shu xabarni oching va yuklab olishni tasdiqlang. Brauzerlar pullik imzosiz har qanday yangi dasturni shunday kutib oladi. Fayl asl ekanini quyidagi SHA-256 izi tasdiqlaydi.",
      "dl.hintHome": "Agar brauzer «Shubhali yuklab olish bloklandi» deb yozsa, shu xabarni oching va yuklab olishni tasdiqlang. Brauzerlar pullik imzosiz har qanday yangi dasturni shunday kutib oladi. Fayllarni tekshirish uchun SHA-256 izlari — har bir plagin sahifasida.",
      "sha.inZip": "— Windows arxivi ichida",
      "inst.upd": "Yangilanishlar: yangi versiya chiqqanda panel pastida «… versiyasiga yangilash» tugmasi paydo bo‘ladi. U shu sahifani ochadi: yangi versiyani yuklab oling va eskisining ustidan o‘rnating.",
      "tut.soonH": "Tez orada",
      "sha.p": "Faylning birorta bayti o‘zgarsa ham, SHA-256 izi o‘zgaradi. Yuklab olingan faylning izi shu iz bilan mos kelmasa, fayl almashtirilgan — uni o‘rnatmang.",
      "sha.how": "Qanday tekshirish: Windows’da fayl turgan papkada PowerShell’ni oching va <code>Get-FileHash .\\fayl-nomi</code> buyrug‘ini bajaring, Mac’da Terminal’da <code>shasum -a 256 fayl-nomi</code> buyrug‘ini bajaring.",
      "foot.license": "© 2026 holoraze. Plaginlarni o‘zgartirish, nomini almashtirish va qayta sotish mumkin emas. Har bir plaginning foydalanish shartlari — uning litsenziyasida.",
      "foot.author": "Muallif: holoraze",
      "foot.official": "Rasmiy fayllar faqat shu saytda. Plaginni boshqa joydan yuklab olishni taklif qilishsa, fayl almashtirilgan bo‘lishi mumkin.",
      "inst.w1": "Arxivni oching, {p}-Setup’ni ishga tushiring va «O‘rnatish» tugmasini bosing. Plagin birdaniga uchala dasturga o‘rnatiladi, administrator huquqlari kerak emas.",
      "inst.w2": "«Windows kompyuteringizni himoya qildi» degan ko‘k oyna chiqsa, «Batafsil», keyin «Baribir ishga tushirish» tugmasini bosing. Windows pullik imzosiz har qanday dasturda shunday oyna chiqaradi.",
      "inst.w3": "Premiere Pro, After Effects yoki DaVinci Resolve’ni qayta ishga tushiring.",
      "inst.w4": "Panelni oching: Premiere va After Effects’da — Window → Extensions → {p}, Resolve’da — Workspace → Scripts → {p}.",
      "inst.wDel": "O‘chirish: Sozlamalar → Ilovalar → {p} → O‘chirish.",
      "inst.m1": "Arxivni oching va «{p} for Mac» papkasiga kiring.",
      "inst.m2": "«Install {p}.command» faylini ikki marta bosing.",
      "inst.m3": "macOS «Apple tekshira olmadi…» deb yozsa, «Tayyor» tugmasini bosing («Savatga» emas). Terminal’ni oching, bash va bo‘sh joy yozing, faylni oynaga sudrab olib keling va Enter’ni bosing.",
      "inst.m4": "Dasturni qayta ishga tushiring va panelni Windows’dagidek oching.",
      "inst.mDel": "O‘chirish: shu papkadagi «Uninstall {p}.command» faylini ishga tushiring.",

      "home.title": "holoraze — taymlayningiz uchun aqlli qushlar",
      "home.h1": "Taymlayningiz uchun aqlli qushlar",
      "home.lead": "Premiere Pro, After Effects va DaVinci Resolve uchun plaginlar. Har bir qush bitta zerikarli vazifani o‘z zimmasiga oladi: manba fayllarni saralash, yo‘qolgan fayllarni topish, rolikni topshirishdan oldin tekshirish.",
      "home.tlLabel": "Taymlayndagi plaginlar",
      "home.next": "Bu yerda keyingi plagin bo‘ladi",
      "home.factsH": "Barcha plaginlarning umumiy jihatlari",
      "home.fact2h": "Internetsiz va SI’siz ishlaydi", "home.fact2": "Siz va loyihangiz haqida hech narsa yubormaydi va ma’lumot yig‘maydi. Kuniga bir marta faqat yangi versiya raqamini bilish uchun internetga kiradi — buni o‘chirib qo‘yish mumkin.",
      "home.fact3h": "Uchta dastur", "home.fact3": "Bitta o‘rnatuvchi plaginni birdaniga Premiere Pro, After Effects va DaVinci Resolve’ga o‘rnatadi. Windows va Mac.",
      "tut.soon": "Bu yerda har bir plagin bo‘yicha qisqa darslar paydo bo‘ladi: qanday o‘rnatish, nimadan boshlash va kundalik ish uchun usullar.",

      "soroka.short": "Loyihada va diskda tartib",
      "soroka.about": "Loyihani papkalarga saralaydi, diskdagi fayllarni loyiha tuzilishi bo‘yicha bitta papkaga yig‘adi, yo‘qolgan fayllarni qayta ulaydi va dublikatlarni tozalaydi.",
      "soroka.f1": "Kameralar, kadr yo‘nalishi va fayl turlari bo‘yicha saralash",
      "soroka.f2": "Yuklanmalar, Telegram va boshqa disklardagi fayllarni loyiha papkasiga yig‘ish",
      "soroka.f3": "Media Offline fayllarni, Premiere’da esa After Effects kompozitsiyalarini ham qayta ulash",
      "soroka.f4": "Dublikatlar: bir necha marta import qilingan fayl va boshqa nomdagi nusxalar",
      "soroka.title": "Soroka — Premiere Pro, After Effects va DaVinci Resolve uchun loyihada tartib",
      "soroka.lead": "Premiere Pro, After Effects va DaVinci Resolve uchun loyihada va diskda tartib. Zag‘izg‘on (ruschada «soroka») kerakli narsalarni iniga tashib, joy-joyiga qo‘yadi — Soroka ham loyihangiz bilan shunday qiladi.",
      "soroka.req": "Windows 10/11 yoki macOS 10.14+ (Intel va Apple Silicon). Premiere Pro 2019+, After Effects 2019+, DaVinci Resolve 18.5+ (bepul va Studio).",
      "soroka.sortH": "Saralash",
      "soroka.sort": "Loyihani papkalarga ajratadi: sekvensiyalar, video, ovoz (VO), SFX, musiqa, grafika, 3D. Video kameralar bo‘yicha (DJI, Sony, GoPro, iPhone) hamda gorizontal, vertikal va kvadratga bo‘linadi — loyihada har xillari bo‘lsa. «Ko‘rish» hech narsani o‘zgartirmaydi, «Qaytarish» oxirgi saralashni bekor qiladi.",
      "soroka.collectH": "Yig‘ish",
      "soroka.collect": "Diskdagi fayllarni xuddi loyihadagi papkalar kabi joylashtiradi va loyihani yangi joylarga ulaydi. Yuklanmalar, Telegram va vaqtinchalik papkalardagi fayllar darhol yig‘iladi, boshqa disklar — siz belgilasangiz. Nusxalash o‘rniga ko‘chirish mumkin, keyin esa hammasini eski joyiga qaytarsa bo‘ladi.",
      "soroka.relinkH": "Qayta ulash",
      "soroka.relink": "Fayllar yo‘qolsa (Media Offline), papka yoki butun diskni tanlang: Soroka ularni nomi bo‘yicha topib, qayta ulaydi. Bitta nom bir necha joyda topilsa, plagin taxmin qilmaydi — variantlarni ko‘rsatadi. Premiere’da After Effects kompozitsiyalari (Dynamic Link) ham tuzatiladi.",
      "soroka.dupsH": "Dublikatlar",
      "soroka.dups": "Loyihada bir necha marta turgan fayllarni va ularning boshqa nomdagi aniq nusxalarini topadi («klip (1).mp4», Telegram’dan qayta yuklangan o‘sha video): nomlarini emas, ichini solishtiradi. «Dublikatlarni tozalash» tasdiqlash va zaxira nusxadan keyin kliplarni bitta nusxaga o‘tkazadi va ortiqchasini loyihadan olib tashlaydi. Diskdagi fayllarga tegilmaydi.",
      "soroka.backup": "Har bir o‘zgarishdan oldin Soroka zaxira nusxa oladi: Premiere va After Effects’da — loyiha yonidagi _Soroka_backups papkasi, DaVinci Resolve’da — «Hujjatlar/Soroka_backups» ichidagi .drp fayl.",
      "tut.one": "Bu yerda video dars paydo bo‘ladi: o‘rnatish, birinchi saralash va fayllarni yig‘ish.",

      "galka.short": "Topshirishdan oldin tekshiruv",
      "galka.about": "Topshirishdan oldin taymlaynni ko‘rib chiqadi va odatda mijoz topshirilgandan keyin topadigan narsalarni ko‘rsatadi. Qatorni bosing — pleyhed xato joyida turadi.",
      "galka.f1": "1–5 kadrlik qora bo‘shliqlar, chaqnashlar, ovoz dumlari, unutilgan kliplar",
      "galka.f2": "Yo‘qolgan fayllar, suv belgisi bor stok prevyulari, TODO va «tuzatish» markerlari",
      "galka.f3": "Platformaga solishtirish: Reels va Shorts, YouTube, 15, 20 yoki 30 soniyalik TV-rolik",
      "galka.title": "Galka — Premiere Pro, After Effects va DaVinci Resolve uchun topshirishdan oldin tekshiruv",
      "galka.lead": "Premiere Pro, After Effects va DaVinci Resolve uchun topshirishdan oldin tekshiruv. Bitta tugma — va Galka odatda mijoz topshirilgandan keyin topadigan narsalarni ko‘rsatadi.",
      "galka.req": "Windows 10/11 yoki macOS 10.14+. Premiere Pro 2019+, After Effects 2019+, DaVinci Resolve 18+.",
      "galka.howH": "Qanday ishlaydi",
      "galka.how1": "Sekvensiya, kompozitsiya yoki taymlaynni oching. Qayerga topshirishni bilsangiz, platformani tanlang.",
      "galka.how2": "«Tekshirish» tugmasini bosing. Qizil — topshirishni buzadigan xatolar, sariq — ko‘z tashlab qo‘yish kerak bo‘lgan joylar.",
      "galka.how3": "Qatorni bossangiz, pleyhed xato joyiga o‘tadi. Biror narsa ataylab qilingan bo‘lsa, «Bu normal» tugmasini bosing — Galka buni loyiha uchun eslab qoladi.",
      "galka.how4": "«Hisobotni saqlash» matnli fayl yozadi: mijoz uchun qisqa ma’lumot va jamoa uchun to‘liq ro‘yxat.",
      "galka.readonly": "Galka loyihani faqat o‘qiydi va unda hech narsani o‘zgartirmaydi.",
      "galka.checksH": "Nimalarni tekshiradi",
      "galka.c1": "Yo‘qolgan fayllar, jumladan ichki sekvensiyalarda, va asl faylsiz proksilar",
      "galka.c2": "Yakuniy tasvirda hech narsa yo‘q joydagi 1–5 kadrlik qora bo‘shliqlar",
      "galka.c3": "Boshida bir soniyadan qisqa qora kadr",
      "galka.c4": "Ichida kliplar bor yashirin video yo‘laklar va o‘chirilgan audio yo‘laklar",
      "galka.c5": "Ostida hech narsa yo‘q o‘chirilgan klip",
      "galka.c6": "Eksportni qirqib qo‘yadigan sekvensiya In va Out nuqtalari",
      "galka.c7": "Chaqnashlar — yonidagi klipning 1–2 kadrlik bo‘lagi",
      "galka.c8": "Suv belgisi bor stok prevyulari, kichik stoklar va YouTube’dan olingan riplar",
      "galka.c9": "TODO, tuzatish, almashtirish, ??? so‘zlari bor markerlar",
      "galka.c10": "Ovoz dumi: ovoz tasvirdan 1–12 kadr uzunroq davom etadi",
      "galka.c11": "Montaj tugaganidan ancha keyin qolib ketgan kliplar",
      "galka.c12": "After Effects’da: unutilgan Solo, xato yoki o‘chirilgan ifodalar (expressions), renderni qirqadigan ish maydoni",
      "galka.c13": "Platforma: kadr o‘lchami, tomonlar nisbati, kadr chastotasi va davomiylik (TV uchun — kadrigacha aniq)",
      "galka.not": "Galka ovoz balandligini, titrlardagi imloni va videoning o‘ziga singdirilgan narsalarni tekshirmaydi — bularni hamon ko‘z bilan ko‘rish kerak.",
      "tut.galka": "Bu yerda video dars paydo bo‘ladi: o‘rnatish, birinchi tekshiruv va mijoz uchun hisobot."
    }
  };

  var LANGS = ["ru", "en", "uz"];
  var KEY = "holoraze.lang";
  var RU = {};
  var nodes = document.querySelectorAll("[data-i18n]");
  var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
  var plugin = document.body.getAttribute("data-p") || "";
  var i;

  // русский текст берём из самой разметки — его не нужно дублировать здесь
  for (i = 0; i < nodes.length; i++) RU[nodes[i].getAttribute("data-i18n")] = nodes[i].innerHTML;
  for (i = 0; i < ariaNodes.length; i++) RU["aria:" + ariaNodes[i].getAttribute("data-i18n-aria")] = ariaNodes[i].getAttribute("aria-label");
  RU.copy = "Копировать"; RU.copied = "Скопировано";

  function text(lang, key) {
    var s = lang === "ru" ? RU[key] : I18N[lang] && I18N[lang][key];
    if (s == null) s = RU[key];
    return s == null ? null : String(s).replace(/\{p\}/g, plugin);
  }

  function detect() {
    try { var saved = localStorage.getItem(KEY); if (LANGS.indexOf(saved) >= 0) return saved; } catch (e) {}
    var list = navigator.languages || [navigator.language || ""];
    for (var j = 0; j < list.length; j++) {
      var l = String(list[j]).toLowerCase();
      if (l.indexOf("uz") === 0) return "uz";
      if (/^(ru|be|uk|kk|ky|tg)/.test(l)) return "ru";
      if (l.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function size(bytes, lang) {
    var kb = Math.max(1, Math.round(bytes / 1024));
    return kb >= 1024 ? (kb / 1024).toFixed(1).replace(".", lang === "en" ? "." : ",") + (lang === "ru" ? " МБ" : " MB")
                      : kb + (lang === "ru" ? " КБ" : " KB");
  }

  function apply(lang) {
    var k, s;
    for (i = 0; i < nodes.length; i++) {
      k = nodes[i].getAttribute("data-i18n"); s = text(lang, k);
      if (s == null) continue;
      if (nodes[i].tagName === "TITLE") document.title = s; else nodes[i].innerHTML = s;
    }
    for (i = 0; i < ariaNodes.length; i++) {
      k = ariaNodes[i].getAttribute("data-i18n-aria");
      s = lang === "ru" ? RU["aria:" + k] : text(lang, k);
      if (s != null) ariaNodes[i].setAttribute("aria-label", s);
    }
    var sizes = document.querySelectorAll("[data-bytes]");
    for (i = 0; i < sizes.length; i++) sizes[i].textContent = size(+sizes[i].getAttribute("data-bytes"), lang);
    var btns = document.querySelectorAll(".lang button");
    for (i = 0; i < btns.length; i++) btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-lang") === lang ? "true" : "false");
    document.documentElement.lang = lang;
    current = lang;
  }

  var current = "ru";
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest(".lang button");
    if (b) {
      var lang = b.getAttribute("data-lang");
      try { localStorage.setItem(KEY, lang); } catch (e) {}
      apply(lang);
      return;
    }
    var c = ev.target.closest && ev.target.closest("[data-copy]");
    if (c) {
      var src = document.getElementById(c.getAttribute("data-copy"));
      if (!src || !navigator.clipboard) return;
      navigator.clipboard.writeText(src.textContent.trim()).then(function () {
        c.textContent = text(current, "copied");
        setTimeout(function () { c.textContent = text(current, "copy"); }, 1600);
      });
    }
  });

  apply(detect());
})();

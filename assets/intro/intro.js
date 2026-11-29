(() => {
  const fa = {
    navSearch:"پیدا کردن فیلم",navVideo:"افزودن فیلم",navEvidence:"بررسی نتیجه",open:"ورود به سین‌سین",
    heroLead:"یه صحنه بگو،",heroSecond:"با هم فیلمش رو پیدا کنیم.",
    heroCaption:"با توصیف یک صحنه، فیلم یا سریال مرتبط را پیدا کنید.",
    example:"مشاهدهٔ نمونهٔ جست‌وجو",chapterOne:"پیدا کردن فیلم",
    memoryTitle:"جست‌وجوی فیلم از روی صحنه",
    memoryBody:"دیالوگ، حرکت شخصیت یا مکان صحنه را توصیف کنید. سین‌سین مفهوم توصیف شما را با داستان‌ها و صحنه‌های مجموعه مقایسه می‌کند.",
    memoryDetail:"لازم نیست نام فیلم یا عین دیالوگ را بدانید. همان چیزی را که به یاد دارید، به فارسی یا انگلیسی بنویسید. اگر چند فیلم شبیه هم بودند، جزئیات مشخص‌تری به توصیف اضافه کنید.",
    query:"مردی برای پیدا کردن قاتل همسرش سرنخ‌ها را روی بدنش خالکوبی می‌کند و از آدم‌ها عکس فوری می‌گیرد.",
    story:"تطبیق با داستان",try:"امتحان این جست‌وجو",
    exampleDetail:"در این نمونه، خالکوبی‌ها و عکس‌های فوری سرنخ‌هایی هستند که به فیلم Memento اشاره می‌کنند.",
    chapterTwo:"افزودن فیلم",videoTitle:"فیلم را به مجموعهٔ خود اضافه کنید",
    videoBody:"در استودیوی محلی، فایل فیلم و در صورت وجود زیرنویس آن را انتخاب کنید. کرالر همین فایل را می‌خواند؛ فیلمی از اینترنت دانلود نمی‌کند.",
    videoResult:"استودیو فیلم را به قطعه‌های زمان‌دار تقسیم و آن‌ها را به نمایهٔ جست‌وجو اضافه می‌کند. سایت عمومی می‌تواند نمونه‌های آماده را نشان دهد، اما فایل تازه را پردازش نمی‌کند.",
    videoResultLocal:"استودیو فیلم را به قطعه‌های زمان‌دار تقسیم و آن‌ها را به نمایهٔ جست‌وجو اضافه می‌کند. بعد از پایان پردازش، لحظه‌ای از فیلم را توصیف کنید تا قطعهٔ مرتبط را پیدا کنید و ببینید.",
    import:"فایل فیلم را انتخاب کنید",segment:"سین‌سین فیلم را بررسی می‌کند",index:"فیلم را در جست‌وجو پیدا کنید",
    importDetail:"برای افزودن چند فیلم، می‌توانید مسیر پوشه را در استودیو وارد کنید. زیرنویس اختیاری است و به پیدا کردن دیالوگ‌ها کمک می‌کند.",
    segmentDetail:"سین‌سین شروع و پایان صحنه‌ها را پیدا می‌کند و اطلاعاتی مثل تصاویر مهم و دیالوگ‌های در دسترس را ثبت می‌کند.",
    indexDetail:"وقتی استودیو تأیید کرد که فیلم اضافه شده، وارد بخش جست‌وجو شوید و صحنه‌ای از آن را توصیف کنید.",
    crawlerSample:"آزمون کرالر: کلید آخرین ایستگاه",
    crawlerInput:"فیلم آزمایشی ۲۷ ثانیه‌ای و زیرنویس روایتش به استودیوی محلی داده شدند. عنوان پیش از آزمون در مجموعه نبود. استودیو شش قطعهٔ زمان‌دار ثبت کرد و یک عنوان به مجموعه افزود.",
    crawlerOutcome:"در ۱۱ مورد از ۱۲ توصیف بازنویسی‌شده، فیلم اول شد و قطعهٔ مرتبط هم پیدا شد. این آزمون، ورود فیلم و جست‌وجو با کمک زیرنویس را می‌سنجد، نه تشخیص صحنه فقط از روی تصویر. مرور ۵۸ ثانیه‌ای همراه گزارش تحویل شده است.",
    chapterThree:"بررسی نتیجه",evidenceTitle:"چرا این اثر پیشنهاد شد؟",
    evidenceBody:"هر نتیجه فقط نام یک فیلم یا سریال نیست. آن را باز کنید تا ببینید کدام جزئیات داستان یا کدام لحظهٔ ویدیو با توصیف شما ارتباط دارد.",
    evidenceDetail:"خلاصهٔ داستان به شما کمک می‌کند اثر را بشناسید. اگر نتیجه زمان صحنه را هم داشته باشد، می‌توانید همان لحظه را در ویدیو ببینید.",
    storyDetail:"اگر خلاصهٔ فیلم یا قسمت سریال موجود باشد، سین‌سین بخشی را نشان می‌دهد که بیشترین ارتباط را با توصیف شما دارد. با خواندن آن می‌توانید ببینید آیا همان اثری است که به یاد دارید یا نه.",
    storyExample:"مثلاً در جست‌وجوی Memento، خالکوبی‌ها و عکس‌های فوری از خلاصهٔ داستان آمده‌اند. این سرنخ‌ها به شناسایی فیلم کمک می‌کنند، اما زمان صحنه را نشان نمی‌دهند.",
    scene:"صحنهٔ زمان‌دار",sceneDetail:"وقتی ویدیویی را در استودیو اضافه می‌کنید، سین‌سین زمان شروع و پایان بخش‌های آن را ثبت می‌کند. اگر بخشی با توصیف شما مطابقت داشته باشد، نتیجه می‌تواند بازهٔ زمانی آن را نشان دهد و ویدیو را از همان نقطه باز کند.",
    timedExample:"برای نمونه، صحنه‌ای از فیلمی که اضافه کرده‌اید توصیف کنید. اگر صحنه پیدا شود، لازم نیست برای دیدنش کل فیلم را جلو و عقب کنید.",
    recordedExample:"آزمون جداگانه: جست‌وجوی صحنه فقط از روی تصویر",
    recordedResult:"این کلیپ هشت‌ثانیه‌ای صدا و زیرنویس ندارد. تصویر میانی هر دو قطعه گل است و برای جداکردن آن‌ها کافی نبود. با مقایسهٔ چند تصویر به‌ترتیب زمان، تغییر از گل به ساختمان در قطعهٔ دوم پیدا شد؛ شروع آن ثانیهٔ ۴ است.",
    flower:"گل",tower:"برج",credits:"منابع تصاویر",
    endTitle:"کدام صحنه را به خاطر دارید؟",endBody:"از یک صحنه، بخشی از یک دیالوگ یا هر جزئیاتی که در خاطرتان مانده شروع کنید.",
    startSearch:"شروع جست‌وجو",openVideos:"افزودن فیلم در استودیو",openVideoOptions:"دیدن گزینه‌های اتصال به استودیو",
  };
  const en = Object.fromEntries([...document.querySelectorAll("[data-copy]")].map(el => [el.dataset.copy,el.textContent]));
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
  const gate = document.getElementById("languageGate"), journey = document.getElementById("journey");
  const change = document.getElementById("switchLanguage");
  const workspace = document.getElementById("headerEnter").href;
  const params = new URLSearchParams(location.search);
  const returnView = params.get("return");
  const needsChoice = document.documentElement.hasAttribute("data-choose-language") || params.has("choose");
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let language = "en";

  function pick(lang, {reset = false} = {}) {
    language = lang;
    save("cinescene-language", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.title = lang === "fa" ? "سین‌سین" : "CineScene";
    const copy = lang === "fa" ? fa : en;
    document.querySelectorAll("[data-copy]").forEach(node => { node.textContent = copy[node.dataset.copy]; });
    change.querySelector("span").textContent = lang === "fa" ? "English" : "فارسی";
    change.querySelector("span").lang = lang === "fa" ? "en" : "fa";
    change.setAttribute("aria-label", lang === "fa" ? "Switch to English" : "تغییر زبان به فارسی");
    document.getElementById("chapterNav").hidden = false;
    document.getElementById("chapterNav").setAttribute("aria-label", lang === "fa" ? "فصل‌های معرفی" : "Introduction chapters");
    document.getElementById("chapterReel").setAttribute("aria-label", lang === "fa" ? "پیش‌نمایش فصل‌ها" : "Chapter previews");
    const example = new URL(workspace);
    example.searchParams.set("draft", copy.query);
    document.getElementById("tryExample").href = example;
    gate.hidden = true;
    journey.hidden = false;
    document.documentElement.classList.add("journey-open");
    change.hidden = false;
    if (reset) {
      const chapter = document.getElementById(location.hash.slice(1));
      if (chapter?.matches(".chapter, .evidence-stop")) {
        chapter.scrollIntoView({behavior:"instant"});
        chapter.querySelector("h2, h3")?.focus({preventScroll:true});
      } else {
        window.scrollTo({top:0,behavior:"instant"});
        document.getElementById("mainTitle").focus({preventScroll:true});
      }
    }
    updateScroll();
  }

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => {
      if (params.has("choose") && ["discover","ingest","scenes","library","system"].includes(returnView)) {
        save("cinescene-language", button.dataset.language);
        const destination = new URL(workspace);
        destination.hash = returnView;
        location.replace(destination);
      } else {
        pick(button.dataset.language, {reset:true});
      }
    });
    button.disabled = false;
  });
  change.addEventListener("click", () => pick(language === "fa" ? "en" : "fa"));
  if (motion) document.documentElement.classList.add("motion-ready");
  let waiting = false;
  const links = [...document.querySelectorAll("#chapterNav a")];
  const reelLinks = [...document.querySelectorAll("#chapterReel a")];
  const chapterLinks = [...links, ...reelLinks];
  chapterLinks.forEach(link => link.addEventListener("click", event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const chapter = document.getElementById(link.hash.slice(1));
    if (!chapter) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    chapter.querySelector("h2")?.focus({preventScroll:true});
    chapter.scrollIntoView({behavior:motion ? "smooth" : "instant"});
  }));
  const hero = document.querySelector(".cinema-hero");
  const scenes = [...document.querySelectorAll("#journey .reveal, .chapter-splice")];
  const cues = [...document.querySelectorAll("[data-scroll-cue]")];
  const cueDelays = cues.map(node => node.closest(".process-rail") ? [...node.parentElement.children].indexOf(node) * .07 : 0);
  const clamp = value => Math.min(1, Math.max(0,value));
  const ease = value => value * value * (3 - 2 * value);
  function updateScroll() {
    if (journey.hidden) return;
    const distance = document.documentElement.scrollHeight - innerHeight;
    const progress = clamp(window.scrollY / Math.max(1, distance));
    const active = progress >= .999 ? links.at(-1) : links.findLast(link => document.getElementById(link.hash.slice(1)).getBoundingClientRect().top <= innerHeight * .45);
    document.documentElement.style.setProperty("--read", progress);
    if (motion) {
      const boxes = scenes.map(node => node.getBoundingClientRect());
      const cueTops = cues.map(node => node.getBoundingClientRect().top);
      const travel = clamp(window.scrollY / Math.max(1, hero.offsetHeight));
      hero.style.setProperty("--travel", travel.toFixed(3));
      hero.style.setProperty("--dim", (.24 * ease(travel)).toFixed(3));
      scenes.forEach((scene, i) => {
        const box = boxes[i];
        const arrival = clamp((innerHeight * .99 - box.top) / (innerHeight * .52));
        scene.style.setProperty("--arrival", ease(arrival).toFixed(3));
        scene.style.setProperty("--drift", (clamp((innerHeight - box.top) / (innerHeight + box.height)) - .5).toFixed(3));
        scene.style.setProperty("--light", (Math.sin(ease(arrival) * Math.PI) * .34).toFixed(3));
      });
      cues.forEach((node, i) => {
        const progress = clamp((innerHeight * (.96 - cueDelays[i]) - cueTops[i]) / (innerHeight * .30));
        node.style.setProperty("--cue", ease(progress).toFixed(3));
      });
    }
    chapterLinks.forEach(link => {
      if (link.hash === active?.hash) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(() => { updateScroll(); waiting = false; }); } },{passive:true});
  window.addEventListener("resize", updateScroll);
  const savedLanguage = read("cinescene-language");
  if (!needsChoice && ["en","fa"].includes(savedLanguage)) {
    pick(savedLanguage);
    const chapter = document.getElementById(location.hash.slice(1));
    if (chapter?.matches(".chapter, .evidence-stop")) requestAnimationFrame(() => chapter.scrollIntoView({behavior:"instant"}));
  }
  window.lucide?.createIcons();
})();

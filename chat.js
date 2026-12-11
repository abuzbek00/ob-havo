/* ===================== OB-HAVO CHAT YORDAMCHISI ===================== */
/* app.js dan foydalanadi (PLACES, REGIONS, state, T, wmo, fetchWeather, fetchMulti, selectPlace ...) */
(function () {
  const box = $("chatbox"), msgs = $("cmsgs"), inp = $("cin"), fab = $("cfab"), sug = $("csug");
  const tt = x => T(x) + "°";
  const RAIN = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99]);
  const SNOW = new Set([71, 73, 75, 77, 85, 86]);
  const SUGGEST = ["Bugun nima kiyaman?", "Soyabon kerakmi?", "Ertaga ob-havo qanday?", "Eng issiq viloyat qaysi?",
    "Samarqandda ob-havo", "Hafta prognozi", "Sayr qilsa bo'ladimi?", "Havo sifati qanday?", "Ogohlantirishlar bormi?",
    "Kir quritsam bo'ladimi?", "Oy fazasi", "UV indeks nima?", "Tuman nima?", "Do'l nima?", "Shudring nima?", "Issiq urishi nima?"];

  /* ---------- Bilimlar bazasi ---------- */
  const KB = [
    { re: /\btuman\b|tumanak|dimlik/, a: "🌫️ <b>Tuman</b> — havodagi suv bug'i yer yuzasiga yaqin sovib, mayda tomchilarga aylanganda hosil bo'ladi. Ko'rish masofasi 1 km dan kam bo'lsa tuman, 1–10 km bo'lsa yengil tuman (dimlik) deyiladi. Odatda sokin, nam va sovuq tunlarda, tongda paydo bo'ladi. Haydovchilar uchun xavfli: past tezlik va yaqin chiroqlarni yoqing." },
    { re: /\bdol\b|dol yog/, a: "🧊 <b>Do'l</b> — kuchli momaqaldiroq bulutlarida yuqoriga ko'tariluvchi oqimlar muz zarralarini baland ko'tarib, ular qatlam-qatlam o'sib og'irlashganda yog'adi. Ekinlar, mashina va tomlarga zarar yetkazadi. Do'l paytida uyda yoki yopiq joyda turing." },
    { re: /momaqaldiroq|chaqmoq|yashin/, a: "⛈️ <b>Momaqaldiroq</b> — bulutlarda elektr zaryadlari to'planib, chaqmoq bilan bo'shalganda paydo bo'ladi. Chaqmoq havoni keskin qizdirib, gumburlash hosil qiladi. Chaqmoq va gumburlash orasidagi soniyalarni 3 ga bo'lsangiz, taxminan necha km uzoqda ekanini bilasiz. Bo'ronda ochiq maydonda, suvda va yolg'iz daraxt ostida turmang." },
    { re: /qirov|ayoz|muzlash/, a: "❄️ <b>Qirov</b> — nam havo 0°C dan sovuq sirtlarga tegib, muz kristallari ko'rinishida qoplanishi. Ayoz esa havo harorati 0°C dan pastga tushishi. Bahor va kuzdagi qirov bog' va ekinlarga zarar yetkazadi." },
    { re: /\buv\b|ultrabinafsha/, a: "☀️ <b>UV indeks</b> — quyoshning ultrabinafsha nurlari kuchini ko'rsatadi: 0–2 past, 3–5 o'rtacha, 6–7 yuqori, 8–10 juda yuqori, 11+ xavfli. 3 dan yuqori bo'lsa quyoshdan saqlovchi krem, ko'zoynak va bosh kiyim tavsiya etiladi. Eng kuchli payt — soat 11 dan 16 gacha." },
    { re: /atmosfera bosim|bosim nima|bosim nimani|simob/, a: "🧭 <b>Atmosfera bosimi</b> — havo ustunining yer yuzasiga bosimi. Dengiz sathida me'yor ≈ 760 mm sim. ust. (1013 gPa). Bosim tushsa odatda bulut va yog'in, ko'tarilsa ochiq havo kelishi mumkin. Ba'zi odamlar (meteosezgirlar) bosim o'zgarishini bosh og'rig'i yoki holsizlik bilan sezadi." },
    { re: /namlik nima|namlik degani|nisbiy namlik/, a: "💧 <b>Nisbiy namlik</b> — havodagi suv bug'i miqdorining shu haroratda sig'ishi mumkin bo'lgan eng ko'p miqdorga nisbati (%). 30–60% qulay hisoblanadi. 30% dan past bo'lsa havo quruq (teri va burun qurishi), 70% dan yuqori bo'lsa dim; issiqda namlik ko'proq bezovta qiladi." },
    { re: /bofort|beaufort|shamol (kuchi|shkala|turlari|tezligi)/, a: "🌬️ <b>Shamol kuchi (taxminan)</b>: 0–5 km/s — sokin; 6–19 — yengil, barglar qimirlaydi; 20–38 — o'rtacha, chang ko'tariladi; 39–61 — kuchli, daraxt shoxlari tebranadi; 62–88 — juda kuchli, yurish qiyin; 89+ — bo'ron. Shamol harorat sezgisini ham pasaytiradi (shamol sovug'i)." },
    { re: /sezilgan|sezilishi|his qil/, a: "🌡️ <b>Sezilgan harorat</b> — shamol va namlikni hisobga olgan holda tana his qiladigan harorat. Sovuqda shamol uni pasaytiradi, issiqda yuqori namlik esa uni oshiradi. Shuning uchun kiyimni termometr emas, sezilgan haroratga qarab tanlang." },
    { re: /iqlim.*(farq|ob.?havo)|(ob.?havo).*(iqlim)/, a: "🌍 <b>Ob-havo va iqlim farqi:</b> ob-havo — ma'lum joyda hozirgi yoki yaqin kunlardagi holat (harorat, yog'in, shamol). Iqlim — shu joyning o'nlab yillar davomidagi o'rtacha ob-havo qonuniyati." },
    { re: /ozbekiston.*iqlim|iqlim.*ozbekiston/, a: "🇺🇿 O'zbekiston iqlimi keskin kontinental: yozi issiq va quruq, qishi nisbatan sovuq, yog'in asosan qish va bahorda yog'adi. Janubiy hududlar (Surxondaryo, Qashqadaryo) issiqroq, shimol (Qoraqalpog'iston, Xorazm) qishda sovuqroq va quruqroq. Tog'li hududlarda yog'in ko'proq." },
    { re: /yomgir.*(hosil|qanday|nega)|(hosil|nega).*yomgir/, a: "🌧️ Quyosh suvni bug'latadi, bug' yuqorida sovib bulutga aylanadi. Bulutdagi tomchilar qo'shilib og'irlashgach, yomg'ir bo'lib tushadi. Havo yetarlicha sovuq bo'lsa, tomchilar muzlab qor yoki do'l bo'ladi." },
    { re: /\baqi\b|havo sifati (nima|indeks)|pm ?2|pm ?10|chang zarra/, a: "😷 <b>AQI (havo sifati indeksi)</b> havo qanchalik toza ekanini 0 dan 500 gacha ko'rsatadi: 0–50 yaxshi, 51–100 o'rtacha, 101–150 sezgirlar uchun zararli, 151–200 zararli, 201–300 juda zararli, 300+ xavfli. <b>PM2.5</b> va <b>PM10</b> — havodagi mayda chang zarrachalari (diametri 2,5 va 10 mikrondan kichik). PM2.5 o'pkaga chuqur kiradi, shuning uchun eng xavflisi hisoblanadi." },
    { re: /ozon/, a: "🌐 <b>Ozon (O₃)</b> yer yuzasida zararli gaz: issiq, quyoshli kunlarda transport va sanoat chiqindilari quyosh nuri ta'sirida ozonga aylanadi, nafas yo'llarini bezovta qiladi. Atmosferaning yuqori qatlamidagi ozon esa aksincha, ultrabinafsha nurlardan himoya qiladi." },
    { re: /shudring/, a: "💦 <b>Shudring</b> — tunda sirtlar sovib, havodagi suv bug'i ular ustida mayda suv tomchilariga aylanishi. Tiniq, sokin va nam tunlarda ko'proq hosil bo'ladi. Harorat 0°C dan past bo'lsa, o'rniga qirov paydo bo'ladi." },
    { re: /issiq urish|issiqlik urish|quyosh urish|heat ?stroke/, a: "🥵 <b>Issiq urishi</b> — tana haddan tashqari qizib ketishi. Belgilari: bosh aylanishi, kuchli holsizlik, ko'ngil aynishi, tez yurak urishi, teri quruq va qizarishi, hushdan ketish. Birinchi yordam: kishini soya va salqin joyga o'tkazing, kiyimini bo'shating, salqin suv bilan artib, ichishga suv bering va <b>103</b> ga qo'ng'iroq qiling. Bu umumiy ma'lumot, tibbiy maslahat emas." },
    { re: /issiqxona|global isish|iqlim ozgarish/, a: "🌍 <b>Issiqxona effekti</b> — atmosferadagi gazlar (CO₂, metan va boshqalar) yer chiqargan issiqlikni ushlab, sayyorani isitishi. Bu tabiiy jarayon, lekin inson faoliyati tufayli gazlar ko'payib, global isish kuchaymoqda. Natijada issiqlik to'lqinlari, qurg'oqchilik va to'satdan jala ko'payishi mumkin." },
    { re: /bulut (turlari|nima|qanday)|kumulus|sirrus|stratus/, a: "☁️ <b>Asosiy bulut turlari:</b> sirrus — baland, yupqa, mayda tolali (ob-havo o'zgarishi alomati); kumulus — do'ppaygan oq, yaxshi ob-havo bulutlari; stratus — butun osmonni qoplovchi bir xil kulrang parda; kumulonimbus — baland momaqaldiroq bulutlari (jala, do'l, chaqmoq)." },
    { re: /el ?nino|la ?nina/, a: "🌊 <b>El-Nino</b> va <b>La-Nina</b> — Tinch okeanidagi suv haroratining davriy o'zgarishi. El-Nino da suv odatdagidan iliq, La-Nina da sovuq bo'ladi. Bu butun dunyo ob-havosiga ta'sir qiladi, ba'zi joylarda yog'in ko'payadi, boshqalarida qurg'oqchilik bo'ladi." },
    { re: /chaqmoqdan|bo.ronda (nima|qanday)|momaqaldiroqda (nima|qanday)/, a: "⚡ <b>Momaqaldiroqda xavfsizlik:</b> binoga yoki yopiq mashinaga kiring; ochiq maydon, baland daraxt, suv va metall panjaralardan uzoq turing; elektr asboblari va telefonni simli zaryaddan ajrating; chaqmoq to'xtagach kamida 30 daqiqa kuting." },
    { re: /kamalak/, a: "🌈 <b>Kamalak</b> — quyosh nuri yomg'ir tomchilarida sinib va qaytib, ranglarga ajralganda paydo bo'ladi. Uni quyoshga orqa o'girib, havoda yomg'ir tomchilari bor paytda ko'rasiz." },
    { re: /changli bo|chang bo|garmsel/, a: "🌪️ <b>Changli bo'ron</b> — kuchli shamol quruq tuproq va changni ko'targanda paydo bo'ladi. Ko'rinish keskin pasayadi. Bunday paytda derazalarni yoping, ko'zni himoya qiling, astma va allergiyasi borlar tashqariga kam chiqsin." },
    { re: /\bqor\b.*(hosil|nega|qanday)|(hosil|nega).*\bqor\b/, a: "❄️ Bulutdagi suv bug'i 0°C dan past haroratda muz kristallariga aylanadi, ular birikib qor parchalarini hosil qiladi. Yer yuzasiga yaqin havo ham sovuq bo'lsa, qor erimay yog'adi." }
  ];

  /* ---------- Joy topish ---------- */
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function findPlaces(t) {
    const cand = [];
    PLACES.forEach(p => {
      const n = norm(p.name); if (n.length < 3) return;
      if (new RegExp("(^|\\s)" + reEsc(n)).test(t)) cand.push({ p, n, s: n.length * 10 + (p.isCenter ? 1 : 0) });
    });
    REGIONS.forEach(r => {
      const n = norm(r.name);
      if (new RegExp("(^|\\s)" + reEsc(n)).test(t)) cand.push({ p: PLACES.find(x => x.rid === r.id && x.isCenter), n, s: n.length * 10 + 5 });
    });
    /* boshqasining ichida bo'lgan qisqa nomlarni olib tashlash */
    const out = cand.filter(a => !cand.some(b => b !== a && b.n.length > a.n.length && b.n.includes(a.n)));
    const seen = new Set(), res = [];
    out.sort((a, b) => t.indexOf(a.n) - t.indexOf(b.n)).forEach(x => { if (!seen.has(x.p.id)) { seen.add(x.p.id); res.push(x.p); } });
    return res;
  }
  const dataFor = p => (state.place && p.id === state.place.id && state.data) ? Promise.resolve(state.data) : fetchWeather(p);

  /* ---------- Butun dunyo: O'zbekistondan tashqari joylar ---------- */
  const STOP = new Set(("bugun ertaga indin hozir hozirda havo qanday qaysi bormi kerakmi nima nega issiq sovuq iliq quruq shamol yomgir yogin " +
    "namlik bosim harorat prognoz yordam hafta kechqurun ertalab tashqari kunduzi soatlik mashina sayr kiyim kiyaman soyabon bugungi ertangi " +
    "viloyat tuman shahar qayer kunlar").split(" "));
  async function worldFind(t) {
    const cand = [];
    for (const m of t.matchAll(/([a-z]{3,}?)(?:dagi|da|dan|ga|ning)(?=[\s?.,!]|$)/g)) cand.push(m[1]);
    for (const m of t.matchAll(/([a-z]{4,})\s+(?:ob-?havo|harorat|prognoz)/g)) cand.push(m[1]);
    if (/^[a-z]{4,}$/.test(t)) cand.push(t);
    const list = [...new Set(cand)].filter(x => !STOP.has(x)).slice(0, 3);
    for (const stem of list) {
      let rs; try { rs = await geoSearch(stem, 5); } catch (e) { return null; }
      const r = rs.find(x => norm(x.name) === stem) || rs.find(x => stem.length >= 4 && norm(x.name).startsWith(stem));
      if (r) return registerWorld(mkWorld(r));
    }
    return null;
  }

  /* ---------- Javob bloklari ---------- */
  function summary(p, d) {
    const c = d.current, w = wmo(c.weather_code, c.is_day), dl = d.daily;
    return `${w.ic} <b>${p.name}</b> (${p.region}): hozir <b>${tt(c.temperature_2m)}</b>, ${w.txt.toLowerCase()}. ` +
      `Sezilishi ${tt(c.apparent_temperature)}, namlik ${c.relative_humidity_2m}%, shamol ${Math.round(c.wind_speed_10m)} km/s. ` +
      `Bugun ${tt(dl.temperature_2m_min[0])} … ${tt(dl.temperature_2m_max[0])}, yog'in ehtimoli ${dl.precipitation_probability_max[0]}%.`;
  }

  function clothes(p, d) {
    const c = d.current, f = c.apparent_temperature, wind = c.wind_speed_10m, pop = d.daily.precipitation_probability_max[0] || 0;
    let s;
    if (f <= -10) s = "Juda sovuq: qalin kurtka, issiq ichki kiyim, qo'lqop, sharf va qalin shapka 🧥🧤";
    else if (f <= 0) s = "Sovuq: qishki kurtka, sviter, shapka va qo'lqop 🧥";
    else if (f <= 8) s = "Salqin: issiq palto yoki kurtka, ichidan sviter 🧣";
    else if (f <= 15) s = "Salqinroq: yengil kurtka yoki kardigan, uzun shim 🧥";
    else if (f <= 22) s = "Qulay: uzun yengli ko'ylak yoki yengil kofta; kechga yupqa ustki kiyim olib chiqing 👕";
    else if (f <= 29) s = "Iliq: futbolka, yengil shim yoki yubka 👕";
    else if (f <= 35) s = "Issiq: yengil, och rangli paxta kiyim, bosh kiyim va ko'proq suv 🧢💧";
    else s = "Juda issiq: eng yengil kiyim, bosh kiyim, ko'p suv; 12–16 oralig'ida tashqarida kam bo'ling 🥵";
    const ex = [];
    if (pop >= 50 || RAIN.has(c.weather_code)) ex.push("☂️ soyabon yoki yomg'irga chidamli kiyim oling");
    if (SNOW.has(c.weather_code)) ex.push("🥾 suv o'tkazmaydigan, sirpanmaydigan oyoq kiyim kiying");
    if (wind >= 30) ex.push("🌬️ shamol kuchli — shamolga chidamli ustki kiyim");
    const uv = d.daily.uv_index_max[0]; if (uv != null && uv >= 6) ex.push("🕶️ quyoshdan himoya kremi va ko'zoynak");
    return `<b>${p.name}</b>da sezilgan harorat ${tt(f)}. ${s}.` + (ex.length ? "<br>Qo'shimcha: " + ex.join("; ") + "." : "");
  }

  function rainAns(p, d) {
    const dl = d.daily, c = d.current, h = d.hourly, pop = dl.precipitation_probability_max[0] ?? 0, sum = dl.precipitation_sum[0] ?? 0;
    const idx = Math.max(0, h.time.findIndex(x => x.slice(0, 13) === c.time.slice(0, 13)));
    let soon = null;
    for (let i = idx; i < h.time.length && i < idx + 24; i++) {
      if ((h.precipitation_probability[i] || 0) >= 50 || RAIN.has(h.weather_code[i]) || SNOW.has(h.weather_code[i])) { soon = h.time[i].slice(11, 16); break; }
    }
    let s;
    if (RAIN.has(c.weather_code)) s = "Hozir <b>yog'in bor</b> 🌧️ — soyabon kerak.";
    else if (SNOW.has(c.weather_code)) s = "Hozir <b>qor yog'yapti</b> ❄️.";
    else if (pop >= 60) s = "Yog'in ehtimoli yuqori — <b>soyabon oling</b> ☂️.";
    else if (pop >= 30) s = "Yog'in ehtimoli o'rtacha — ehtiyot shart soyabon olsangiz bo'ladi.";
    else s = "Yog'in ehtimoli past — soyabon shart emas ☀️.";
    return `<b>${p.name}</b>: ${s} Bugungi yog'in ehtimoli ${pop}%` + (sum ? `, taxminiy miqdori ${sum} mm` : "") + "." + (soon ? ` Yog'in taxminan soat ${soon} atrofida kutiladi.` : "");
  }

  function dayAns(p, d, i, label) {
    const dl = d.daily; if (dl.time.length <= i) return `Bu kun uchun ma'lumot topilmadi.`;
    const w = wmo(dl.weather_code[i], 1), dt = new Date(dl.time[i]);
    return `${w.ic} <b>${p.name}</b>, ${label} (${DAYS[dt.getDay()]}): ${w.txt.toLowerCase()}. Harorat ${tt(dl.temperature_2m_min[i])} dan ${tt(dl.temperature_2m_max[i])} gacha, yog'in ehtimoli ${dl.precipitation_probability_max[i]}%.`;
  }

  function weekAns(p, d) {
    const dl = d.daily;
    return `<b>${p.name}</b> — kunlik prognoz:<br>` + dl.time.map((t, i) => {
      const w = wmo(dl.weather_code[i], 1), dt = new Date(t);
      return `${i === 0 ? "Bugun" : DAYS[dt.getDay()]}: ${w.ic} ${tt(dl.temperature_2m_min[i])} / ${tt(dl.temperature_2m_max[i])} · 💧${dl.precipitation_probability_max[i]}%`;
    }).join("<br>");
  }

  function periodAns(p, d, t) {
    const h = d.hourly, now = d.current.time;
    let from = 0, to = 24, name = "keyingi soatlarda";
    if (/kechqurun|kechki|kech\b/.test(t)) { from = 18; to = 23; name = "kechqurun"; }
    else if (/ertalab|tong/.test(t)) { from = 5; to = 11; name = "ertalab"; }
    else if (/tunda|\btun\b/.test(t)) { from = 0; to = 5; name = "tunda"; }
    else if (/tushlik|peshin|kunduz/.test(t)) { from = 12; to = 16; name = "kunduzi"; }
    const rows = h.time.map((x, i) => ({ x, i })).filter(r => r.x >= now.slice(0, 13) && (+r.x.slice(11, 13) >= from && +r.x.slice(11, 13) <= to));
    if (!rows.length) return dayAns(p, d, 0, "bugun");
    const ts = rows.map(r => h.temperature_2m[r.i]), pop = Math.max(...rows.map(r => h.precipitation_probability[r.i] || 0));
    const w = wmo(h.weather_code[rows[Math.floor(rows.length / 2)].i], 1);
    return `${w.ic} <b>${p.name}</b>, ${name}: ${tt(Math.min(...ts))} … ${tt(Math.max(...ts))}, ${w.txt.toLowerCase()}, yog'in ehtimoli ${pop}%.`;
  }

  function outdoorAns(p, d) {
    const c = d.current, f = c.apparent_temperature, pop = d.daily.precipitation_probability_max[0] || 0, wind = c.wind_speed_10m;
    const bad = [];
    if (f < 0) bad.push("sovuq"); if (f > 33) bad.push("juda issiq");
    if (pop >= 50 || RAIN.has(c.weather_code)) bad.push("yog'in kutilmoqda");
    if (SNOW.has(c.weather_code)) bad.push("qor yog'moqda");
    if (wind >= 35) bad.push("shamol kuchli");
    if (c.weather_code === 45 || c.weather_code === 48) bad.push("tuman");
    if (c.weather_code >= 95) bad.push("momaqaldiroq xavfi");
    let s;
    if (!bad.length) s = f >= 12 && f <= 27 ? "Ajoyib vaqt, sayr va sport uchun juda qulay! 🌳🏃" : "Chiqsa bo'ladi, faqat mos kiyining 🙂";
    else s = `Ehtiyot bo'ling: ${bad.join(", ")}. Imkon bo'lsa yopiq joyni tanlang yoki vaqtni o'zgartiring.`;
    if (f > 28) s += " Issiqda 11–16 oralig'ida emas, ertalab yoki kechqurun chiqing.";
    return `<b>${p.name}</b>, sezilgan harorat ${tt(f)}. ${s}`;
  }

  function driveAns(p, d) {
    const c = d.current, bad = [];
    if (c.weather_code === 45 || c.weather_code === 48) bad.push("tuman — ko'rinish yomon, tezlikni kamaytiring, tuman chiroqlarini yoqing");
    if ((RAIN.has(c.weather_code)) ) bad.push("yo'l sirpanchiq, masofani oshiring");
    if (SNOW.has(c.weather_code) || c.temperature_2m <= 1 && (d.daily.precipitation_probability_max[0] || 0) >= 30) bad.push("qor yoki muzlash xavfi — qishki shinalar va sekin harakat");
    if (c.wind_speed_10m >= 40) bad.push("kuchli yon shamol");
    if (c.weather_code >= 95) bad.push("momaqaldiroq/do'l xavfi");
    return `<b>${p.name}</b>: ` + (bad.length ? "haydash uchun ehtiyot bo'ling — " + bad.join("; ") + "." : `yo'l sharoiti ob-havo jihatidan yaxshi 🚗 (hozir ${tt(c.temperature_2m)}).`);
  }

  function healthAns(p, d) {
    const c = d.current, tips = ["ko'proq suv iching 💧"];
    if (c.temperature_2m > 30) tips.push("issiqda soyada turing, bosh kiyim kiying, og'ir mehnatni kechroqqa qoldiring");
    if (c.temperature_2m < 3) tips.push("issiq kiyining, ayniqsa bosh, bo'yin va qo'llarni asrang");
    if (c.weather_code === 45 || c.weather_code === 48 || c.wind_speed_10m >= 35) tips.push("allergiya va astma bilan og'rigan bo'lsangiz, changli/shamolli joylardan saqlaning");
    tips.push(`bosim ${Math.round(c.pressure_msl * 0.750062)} mm sim. ust. — meteosezgir bo'lsangiz, bosim keskin o'zgarganda dam oling`);
    return `<b>${p.name}</b>da sog'liq uchun maslahatlar: ${tips.join("; ")}.<br><small>Bu umumiy tavsiya, tibbiy maslahat emas. Ahvolingiz yomonlashsa, shifokorga murojaat qiling.</small>`;
  }

  function dryAns(p, d) {
    const c = d.current, dl = d.daily, pop = dl.precipitation_probability_max[0] || 0, hu = c.relative_humidity_2m;
    let s;
    if (RAIN.has(c.weather_code) || SNOW.has(c.weather_code) || pop >= 50) s = "Kirni tashqarida emas, yopiq joyda quriting 🌧️";
    else if (c.temperature_2m < 3) s = "Sovuqda kir muzlab qolishi mumkin, yopiq joyda quriting";
    else if (hu >= 75) s = "Quriydi, lekin namlik yuqori bo'lgani uchun sekinroq";
    else s = `Kir quritish uchun yaxshi vaqt ☀️ (yog'in past, shamol ${Math.round(c.wind_speed_10m)} km/s)`;
    const pop2 = Math.max(pop, dl.precipitation_probability_max[1] || 0);
    const car = pop2 < 30 ? "Mashinani yuvsangiz bo'ladi, 2 kun yog'in kutilmaydi 🚗" : "Mashina yuvishni kechiktiring, yog'in kutilmoqda";
    return `<b>${p.name}</b>: ${s}.<br>${car}.`;
  }

  function moonAns() {
    const m = window.moonInfo();
    return `${m.ic} Bugun <b>${m.name}</b>, yoritilganlik taxminan ${m.pct}%. Oyning yoshi ~${m.age} kun, to'lin oygacha ~${m.toFull} kun, yangi oygacha ~${m.toNew} kun qoldi.`;
  }

  function warnAns(p, d) {
    const w = window.getWarnings(d);
    if (!w.length) return `✅ <b>${p.name}</b> uchun yaqin kunlarda xavfli ob-havo hodisasi kutilmayapti.<br><small>Rasmiy ogohlantirishlar uchun O'zgidromet ma'lumotlariga qarang.</small>`;
    return `⚠️ <b>${p.name}</b> uchun ogohlantirishlar:<br>` + w.map(x => `${x[0]} <b>${x[1]}</b> — ${x[2]}`).join("<br>") +
      `<br><small>Bu prognoz asosidagi taxmin. Rasmiy ogohlantirishlar uchun O'zgidromet ma'lumotlariga qarang.</small>`;
  }

  async function aqiAns(p) {
    try {
      const a = await window.getAQI(p), v = Math.round(a.us_aqi), lv = window.aqLevel(v);
      return `😷 <b>${p.name}</b>da havo sifati: AQI <b>${v}</b> — <b>${lv[0]}</b>. ${lv[2]}<br>PM2.5: ${Math.round(a.pm2_5 * 10) / 10} µg/m³, PM10: ${Math.round(a.pm10 * 10) / 10} µg/m³.`;
    } catch (e) { return "Havo sifati ma'lumotini hozir olib bo'lmadi. Keyinroq urinib ko'ring."; }
  }

  async function compare(ps) {
    const list = ps.slice(0, 4), ds = await Promise.all(list.map(dataFor));
    const rows = list.map((p, i) => ({ p, c: ds[i].current, dl: ds[i].daily }));
    const warm = rows.reduce((a, b) => b.c.temperature_2m > a.c.temperature_2m ? b : a);
    return "📊 <b>Taqqoslash:</b><br>" + rows.map(r => {
      const w = wmo(r.c.weather_code, r.c.is_day);
      return `${w.ic} <b>${r.p.name}</b>: ${tt(r.c.temperature_2m)}, ${w.txt.toLowerCase()}, namlik ${r.c.relative_humidity_2m}%, shamol ${Math.round(r.c.wind_speed_10m)} km/s`;
    }).join("<br>") + `<br>Eng issiq joy — <b>${warm.p.name}</b>.`;
  }

  async function extreme(t) {
    const centers = PLACES.filter(p => p.isCenter);
    let res = state.ovRes;
    if (!res) { try { res = await fetchMulti(centers); state.ovRes = res; } catch (e) { return "Hozir viloyatlar ma'lumotini olib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring."; } }
    const rows = centers.map((p, i) => ({ p, t: res[i].current.temperature_2m, c: res[i].current.weather_code, d: res[i].current.is_day }));
    const cold = /sovuq/.test(t);
    rows.sort((a, b) => cold ? a.t - b.t : b.t - a.t);
    const top = rows.slice(0, 3);
    return `${cold ? "🥶 Eng sovuq" : "🔥 Eng issiq"} viloyat markazlari (hozir):<br>` +
      top.map((r, i) => `${i + 1}. ${wmo(r.c, r.d).ic} <b>${r.p.region}</b> (${r.p.name}) — ${tt(r.t)}`).join("<br>") +
      `<br><small>Faqat viloyat markazlari taqqoslandi. Tumanlar uchun viloyatni tanlab, ro'yxatga qarang.</small>`;
  }

  const HELP = `Men quyidagilarga javob bera olaman:<br>
  • <b>Ob-havo:</b> "Qo'qonda ob-havo", "Ertaga Termizda", "Hafta prognozi"<br>
  • <b>Maslahat:</b> "Nima kiyaman?", "Soyabon kerakmi?", "Sayr qilsa bo'ladimi?", "Mashinada yursam bo'ladimi?"<br>
  • <b>Tafsilot:</b> shamol, namlik, bosim, UV, quyosh chiqishi va botishi, havo sifati (AQI), oy fazasi<br>
  • <b>Xavfsizlik:</b> "Ogohlantirishlar bormi?", "Kir quritsam bo'ladimi?", "Mashina yuvsam bo'ladimi?"<br>
  • <b>Taqqoslash:</b> "Toshkent va Samarqand", "Eng issiq viloyat"<br>
  • <b>Butun dunyo:</b> "Londonda ob-havo", "Tokioda ertaga"<br>
  • <b>Bilim:</b> "Tuman nima?", "Do'l qanday hosil bo'ladi?", "UV indeks nima?"<br>
  Joy nomini yozmasangiz, hozir tanlangan joy olinadi.`;

  /* ---------- Asosiy mantiq ---------- */
  async function answer(raw) {
    const t = norm(raw), has = re => re.test(t);
    const ps = findPlaces(t);

    if (has(/^(salom|assalom|hayrli|qalaysiz|qalay|hello|hi)\b/) && t.length < 40) return "Salom! 👋 Ob-havo bo'yicha nima bilmoqchisiz? Shahar nomini yozing yoki pastdagi tayyor savollardan birini tanlang.";
    if (has(/(rahmat|raxmat|tashakkur|sagbol)/)) return "Arzimaydi! 😊 Yana savolingiz bo'lsa, so'rang.";
    if (has(/(yordam|nima qila olasan|nimalar qila|imkoniyat|\bhelp\b|nima qilasan)/)) return HELP;
    if (has(/eng (issiq|iliq|sovuq)/)) return extreme(t);
    if (has(/(nima|nimaga|nega|nimaning|tushuntir|degani|farqi|hosil|sababi)/)) {
      const k = KB.find(x => x.re.test(t)); if (k) return k.a;
    }

    if (!ps.length) { const w = await worldFind(t).catch(() => null); if (w) ps.push(w); }
    if (ps.length >= 2 && !has(/ertaga|ertangi|indin|hafta/)) return compare(ps);

    const p = ps[0] || state.place || PLACES.find(x => x.name === "Toshkent");
    const d = await dataFor(p), c = d.current, dl = d.daily;
    let body;

    if (has(/(quritish|quritsam|quriydi|kir yuv|kir yoy|kirni)/)) body = dryAns(p, d);
    else if (has(/(oy fazasi|tolin oy|yangi oy|hilol|oy qanday|oyning)/)) body = moonAns();
    else if (has(/(ogohlantir|favqulodda|xavf bormi|xavfli)/)) body = warnAns(p, d);
    else if (has(/(havo sifati|changlanish|\baqi\b|\bpm ?2|smog|ifloslan|havo toza)/)) body = await aqiAns(p);
    else if (has(/(kiy|kiyim)/)) body = clothes(p, d);
    else if (has(/(soyabon|yomgir|yogin|yogadi|yogar|\bqor\b|jala)/)) body = rainAns(p, d);
    else if (has(/(\buv\b|ultrabinafsha|kuyib|kuyish|quyosh nuri)/)) {
      const uv = dl.uv_index_max[0];
      body = uv == null ? "UV indeks ma'lumoti hozir mavjud emas (joriy manba uni bermaydi). Umuman, 11–16 oralig'ida quyosh eng kuchli bo'ladi." : `☀️ <b>${p.name}</b>da bugungi UV indeks: <b>${Math.round(uv)}</b> — ${uv < 3 ? "past" : uv < 6 ? "o'rtacha" : uv < 8 ? "yuqori, krem va bosh kiyim tavsiya" : "juda yuqori, quyoshda uzoq turmang"}.`;
    }
    else if (has(/(chiqish|botish|tong ot|quyosh (chiq|bot)|quyosh vaqti|kun uzun)/))
      body = `🌅 <b>${p.name}</b>: quyosh <b>${dl.sunrise[0].slice(11, 16)}</b> da chiqadi, <b>${dl.sunset[0].slice(11, 16)}</b> da botadi.`;
    else if (has(/(shamol|boron)/)) {
      const dir = COMPASS[Math.round(c.wind_direction_10m / 45) % 8], v = Math.round(c.wind_speed_10m);
      body = `🌬️ <b>${p.name}</b>da shamol <b>${v} km/s</b>, yo'nalishi: ${dir.toLowerCase()}. ${v < 6 ? "Deyarli sokin." : v < 20 ? "Yengil shamol." : v < 39 ? "O'rtacha shamol." : v < 62 ? "Kuchli shamol — ehtiyot bo'ling." : "Juda kuchli shamol!"}`;
    }
    else if (has(/(namlik|quruq|\bnam\b)/)) {
      const hu = c.relative_humidity_2m;
      body = `💧 <b>${p.name}</b>da namlik <b>${hu}%</b>. ${hu < 30 ? "Havo quruq — ko'proq suv iching." : hu < 60 ? "Qulay darajada." : "Havo nam, dim bo'lishi mumkin."}`;
    }
    else if (has(/bosim/)) body = `🧭 <b>${p.name}</b>da bosim <b>${Math.round(c.pressure_msl * 0.750062)} mm sim. ust.</b> (${Math.round(c.pressure_msl)} gPa).`;
    else if (has(/indin/)) body = dayAns(p, d, 2, "indinga");
    else if (has(/(ertaga|ertangi)/)) body = dayAns(p, d, 1, "ertaga");
    else if (has(/(hafta|7 kun|yetti kun|kunlik|kelgusi kun|prognoz)/)) body = weekAns(p, d);
    else if (has(/(kechqurun|kechki|ertalab|tunda|\btun\b|tushlik|peshin|kunduzi|soatlik)/)) body = periodAns(p, d, t);
    else if (has(/(bosh ?ogr|meteosez|sogliq|kasal|allergi|astma)/)) body = healthAns(p, d);
    else if (has(/(sayr|yugur|sport|piknik|dam olish|tashqarida|yurish|velosiped|baliq|bog)/)) body = outdoorAns(p, d);
    else if (has(/(mashina|haydash|\byol\b|avto|safar|sayohat)/)) body = driveAns(p, d);
    else if (has(/(harorat|necha|gradus|issiq|sovuq|iliq|hozir|bugun|ob ?havo|havo)/)) body = summary(p, d);
    else body = summary(p, d) + "<br><small>Savolingizni aniqroq yozing yoki <b>yordam</b> deb yozib, imkoniyatlarni ko'ring.</small>";

    const open = (!state.place || p.id !== state.place.id) ? `<br><button class="copen" data-id="${p.id}">📍 Asosiy oynada ochish</button>` : "";
    return body + open;
  }

  /* ---------- Interfeys ---------- */
  function add(role, html) {
    const el = document.createElement("div");
    el.className = "cm " + role; el.innerHTML = html;
    msgs.appendChild(el); msgs.scrollTop = msgs.scrollHeight; return el;
  }
  function greet() {
    add("bot", "Salom! 👋 Men <b>ob-havo yordamchisiman</b>. Ob-havo, kiyim, soyabon, sayr, yo'l sharoiti yoki ob-havo tushunchalari haqida so'rang. Masalan: <i>\"Qo'qonda ertaga ob-havo qanday?\"</i>");
  }
  async function send(text) {
    text = (text || "").trim(); if (!text) return;
    add("me", esc(text)); inp.value = "";
    const typing = add("bot typing", "<span></span><span></span><span></span>");
    try {
      const html = await answer(text);
      await new Promise(r => setTimeout(r, 350));
      typing.remove(); add("bot", html);
    } catch (e) {
      console.error(e); typing.remove();
      add("bot", "😕 Ma'lumot olishda xato: " + esc(String(e.message || e)) + ". Internetni tekshirib, qayta urinib ko'ring.");
    }
  }

  sug.innerHTML = SUGGEST.map(s => `<button type="button">${s}</button>`).join("");
  sug.querySelectorAll("button").forEach(b => b.onclick = () => send(b.textContent));
  $("cform").onsubmit = e => { e.preventDefault(); send(inp.value); };
  msgs.addEventListener("click", e => {
    const b = e.target.closest(".copen"); if (!b) return;
    const p = getPlace(b.dataset.id); if (p) selectPlace(p, true);
  });
  fab.onclick = () => {
    box.classList.toggle("open");
    if (box.classList.contains("open")) { if (!msgs.children.length) greet(); setTimeout(() => inp.focus(), 250); }
  };
  $("cclose").onclick = () => box.classList.remove("open");

  /* Ovozli kiritish (brauzer qo'llasa) */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $("cmic");
  if (SR && mic) {
    mic.hidden = false;
    let rec = null;
    mic.onclick = () => {
      if (rec) { rec.stop(); return; }
      rec = new SR(); rec.lang = "uz-UZ"; rec.interimResults = false; rec.maxAlternatives = 1;
      mic.classList.add("rec");
      rec.onresult = e => { const t = e.results[0][0].transcript; inp.value = t; send(t); };
      rec.onerror = () => add("bot", "🎤 Ovozni aniqlab bo'lmadi. Mikrofonga ruxsat bering yoki yozib so'rang.");
      rec.onend = () => { mic.classList.remove("rec"); rec = null; };
      try { rec.start(); } catch (e) { mic.classList.remove("rec"); rec = null; }
    };
  }
})();
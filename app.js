/* ===================== MA'LUMOTLAR ===================== */
/* Har bir viloyatda birinchi element — viloyat markazi. Koordinatalar taxminiy. */
const REGIONS = [
  { id: "qr", name: "Qoraqalpog'iston", d: [
    ["Nukus", 42.46, 59.60], ["Amudaryo", 42.12, 60.05], ["Beruniy", 41.69, 60.75], ["Bo'zatov", 43.30, 59.57],
    ["Ellikqala", 41.90, 60.87], ["Kegeyli", 42.78, 59.61], ["Qanliko'l", 42.55, 59.95], ["Qorao'zak", 43.05, 60.35],
    ["Qo'ng'irot", 43.07, 58.90], ["Moynoq", 43.77, 59.02], ["Shumanay", 42.65, 58.90], ["Taxiatosh", 42.33, 59.61],
    ["Taxtako'pir", 43.05, 60.30], ["To'rtko'l", 41.55, 61.00], ["Xo'jayli", 42.40, 59.45], ["Chimboy", 42.94, 59.78]
  ]},
  { id: "an", name: "Andijon", d: [
    ["Andijon", 40.78, 72.34], ["Asaka", 40.64, 72.24], ["Baliqchi", 40.87, 72.00], ["Bo'z", 40.70, 71.96],
    ["Buloqboshi", 40.62, 72.50], ["Izboskan", 40.88, 72.20], ["Jalaquduq", 40.72, 72.62], ["Xo'jaobod", 40.68, 72.55],
    ["Qo'rg'ontepa", 40.73, 72.77], ["Marhamat", 40.50, 72.32], ["Oltinko'l", 40.81, 72.14], ["Paxtaobod", 40.93, 72.49],
    ["Shahrixon", 40.71, 72.05], ["Ulug'nor", 40.65, 72.30], ["Andijon tumani", 40.77, 72.30], ["Xonobod", 40.80, 73.00]
  ]},
  { id: "bu", name: "Buxoro", d: [
    ["Buxoro", 39.77, 64.42], ["Vobkent", 40.02, 64.52], ["G'ijduvon", 40.10, 64.68], ["Jondor", 39.72, 64.17],
    ["Kogon", 39.72, 64.55], ["Olot", 39.42, 63.80], ["Peshku", 40.00, 64.00], ["Qorako'l", 39.50, 63.85],
    ["Qorovulbozor", 39.50, 64.80], ["Romitan", 39.93, 64.38], ["Shofirkon", 40.12, 64.50], ["Buxoro tumani", 39.85, 64.50]
  ]},
  { id: "fa", name: "Farg'ona", d: [
    ["Farg'ona", 40.38, 71.78], ["Qo'qon", 40.53, 70.94], ["Marg'ilon", 40.47, 71.72], ["Quvasoy", 40.30, 71.98],
    ["Oltiariq", 40.40, 71.47], ["Bag'dod", 40.45, 71.20], ["Beshariq", 40.43, 70.60], ["Buvayda", 40.62, 71.60],
    ["Dang'ara", 40.58, 70.90], ["Furqat", 40.50, 70.80], ["Quva", 40.52, 72.07], ["Rishton", 40.35, 71.28],
    ["So'x", 39.95, 71.13], ["Toshloq", 40.58, 71.80], ["Uchko'prik", 40.50, 71.00], ["Yozyovon", 40.60, 71.80],
    ["O'zbekiston", 40.20, 71.30], ["Farg'ona tumani", 40.30, 71.70]
  ]},
  { id: "ji", name: "Jizzax", d: [
    ["Jizzax", 40.12, 67.84], ["Arnasoy", 40.50, 67.00], ["Baxmal", 39.70, 68.00], ["Do'stlik", 40.52, 68.03],
    ["Forish", 40.40, 66.80], ["G'allaorol", 40.03, 67.60], ["Mirzacho'l", 40.70, 68.30], ["Paxtakor", 40.30, 67.95],
    ["Yangiobod", 40.30, 67.50], ["Zafarobod", 40.40, 67.90], ["Zarbdor", 40.10, 68.20], ["Zomin", 39.96, 68.40],
    ["Sharof Rashidov", 40.10, 67.60]
  ]},
  { id: "xo", name: "Xorazm", d: [
    ["Urganch", 41.55, 60.63], ["Xiva", 41.38, 60.36], ["Bog'ot", 41.40, 60.80], ["Gurlan", 41.85, 60.40],
    ["Qo'shko'pir", 41.53, 60.35], ["Shovot", 41.65, 60.30], ["Xonqa", 41.47, 60.77], ["Xazorasp", 41.32, 61.07],
    ["Yangiariq", 41.38, 60.60], ["Yangibozor", 41.70, 60.60], ["Tuproqqala", 41.20, 60.40], ["Urganch tumani", 41.60, 60.55]
  ]},
  { id: "na", name: "Namangan", d: [
    ["Namangan", 41.00, 71.67], ["Chortoq", 41.07, 71.82], ["Chust", 41.00, 71.23], ["Kosonsoy", 41.25, 71.55],
    ["Mingbuloq", 40.90, 71.40], ["Namangan tumani", 41.00, 71.60], ["Norin", 41.10, 72.00], ["Pop", 40.87, 71.10],
    ["To'raqo'rg'on", 41.00, 71.50], ["Uchqo'rg'on", 41.10, 72.08], ["Uychi", 41.08, 71.92], ["Yangiqo'rg'on", 41.20, 71.70],
    ["Davlatobod", 40.95, 71.55]
  ]},
  { id: "nv", name: "Navoiy", d: [
    ["Navoiy", 40.08, 65.38], ["Zarafshon", 41.57, 64.20], ["Uchquduq", 42.15, 63.55], ["Konimex", 40.30, 65.15],
    ["Qiziltepa", 40.03, 64.85], ["Navbahor", 40.20, 65.20], ["Nurota", 40.56, 65.69], ["Tomdi", 41.70, 64.60],
    ["Xatirchi", 40.20, 65.90], ["Karmana", 40.13, 65.35]
  ]},
  { id: "qa", name: "Qashqadaryo", d: [
    ["Qarshi", 38.86, 65.79], ["Shahrisabz", 39.06, 66.83], ["Kitob", 39.12, 66.88], ["Koson", 39.04, 65.58],
    ["Muborak", 39.25, 65.15], ["G'uzor", 38.62, 66.25], ["Dehqonobod", 38.35, 66.50], ["Chiroqchi", 38.90, 66.50],
    ["Kasbi", 38.90, 65.50], ["Mirishkor", 38.70, 65.20], ["Nishon", 38.60, 65.70], ["Qamashi", 38.80, 66.50],
    ["Yakkabog'", 38.97, 66.80], ["Ko'kdala", 38.90, 65.90], ["Qarshi tumani", 38.80, 65.75]
  ]},
  { id: "sa", name: "Samarqand", d: [
    ["Samarqand", 39.65, 66.96], ["Bulung'ur", 39.76, 67.27], ["Ishtixon", 39.97, 66.49], ["Jomboy", 39.70, 67.09],
    ["Kattaqo'rg'on", 39.90, 66.26], ["Narpay", 39.91, 66.52], ["Nurobod", 39.67, 66.60], ["Oqdaryo", 39.91, 66.82],
    ["Pastdarg'om", 39.53, 66.97], ["Payariq", 39.97, 66.97], ["Paxtachi", 39.70, 66.72], ["Samarqand tumani", 39.73, 66.92],
    ["Toyloq", 39.51, 67.12], ["Urgut", 39.40, 67.25], ["Qo'shrabot", 40.17, 66.60], ["Chelak", 39.92, 66.90]
  ]},
  { id: "si", name: "Sirdaryo", d: [
    ["Guliston", 40.49, 68.78], ["Sirdaryo", 40.84, 68.66], ["Boyovut", 40.20, 68.10], ["Mirzaobod", 40.65, 68.90],
    ["Oqoltin", 40.50, 68.50], ["Sardoba", 40.40, 68.60], ["Sayxunobod", 40.70, 68.30], ["Xovos", 40.30, 68.20],
    ["Shirin", 40.22, 69.12], ["Yangiyer", 40.27, 68.82]
  ]},
  { id: "su", name: "Surxondaryo", d: [
    ["Termiz", 37.22, 67.28], ["Angor", 37.50, 67.00], ["Boysun", 38.20, 67.20], ["Denov", 38.27, 67.90],
    ["Jarqo'rg'on", 37.50, 67.40], ["Qiziriq", 37.70, 67.50], ["Qumqo'rg'on", 37.83, 67.57], ["Muzrabot", 37.70, 67.30],
    ["Oltinsoy", 38.00, 68.00], ["Sariosiyo", 38.40, 67.90], ["Sherobod", 37.67, 67.00], ["Sho'rchi", 38.00, 67.80],
    ["Uzun", 38.20, 67.95], ["Bandixon", 37.90, 67.50]
  ]},
  { id: "tv", name: "Toshkent viloyati", d: [
    ["Nurafshon", 41.04, 69.36], ["Olmaliq", 40.85, 69.60], ["Angren", 41.02, 70.14], ["Chirchiq", 41.47, 69.58],
    ["Bekobod", 40.22, 69.27], ["Bo'stonliq", 41.55, 69.77], ["Bo'ka", 40.81, 69.20], ["Chinoz", 40.94, 68.77],
    ["Qibray", 41.39, 69.46], ["Ohangaron", 40.91, 69.64], ["Oqqo'rg'on", 40.88, 69.04], ["Parkent", 41.29, 69.68],
    ["Piskent", 40.90, 69.35], ["Quyi Chirchiq", 40.99, 69.10], ["O'rta Chirchiq", 41.25, 69.45],
    ["Yuqori Chirchiq", 40.88, 68.88], ["Yangiyo'l", 41.11, 69.05], ["Zangiota", 41.17, 69.15], ["Toshkent tumani", 41.26, 69.15],
    ["Do'stobod", 41.00, 69.30]
  ]},
  { id: "ts", name: "Toshkent shahri", d: [
    ["Toshkent", 41.30, 69.27], ["Bektemir", 41.21, 69.33], ["Chilonzor", 41.28, 69.20], ["Mirobod", 41.29, 69.28],
    ["Mirzo Ulug'bek", 41.34, 69.33], ["Olmazor", 41.35, 69.22], ["Sergeli", 41.22, 69.22], ["Shayxontohur", 41.32, 69.23],
    ["Uchtepa", 41.30, 69.14], ["Yakkasaroy", 41.29, 69.26], ["Yashnobod", 41.30, 69.33], ["Yunusobod", 41.37, 69.29],
    ["Yangihayot", 41.27, 69.12]
  ]}
];

/* ===================== YORDAMCHI ===================== */
const WMO = {
  0:["Ochiq osmon","☀️","🌙","clear"],1:["Asosan ochiq","🌤️","🌙","clear"],2:["Qisman bulutli","⛅","☁️","cloud"],3:["Bulutli","☁️","☁️","cloud"],
  45:["Tuman","🌫️","🌫️","fog"],48:["Qirovli tuman","🌫️","🌫️","fog"],
  51:["Yengil shivalash","🌦️","🌧️","rain"],53:["Shivalash","🌦️","🌧️","rain"],55:["Kuchli shivalash","🌧️","🌧️","rain"],
  56:["Muzlovchi shivalash","🌧️","🌧️","rain"],57:["Muzlovchi shivalash","🌧️","🌧️","rain"],
  61:["Yengil yomg'ir","🌦️","🌧️","rain"],63:["Yomg'ir","🌧️","🌧️","rain"],65:["Kuchli yomg'ir","🌧️","🌧️","rain"],
  66:["Muzlovchi yomg'ir","🌧️","🌧️","rain"],67:["Muzlovchi yomg'ir","🌧️","🌧️","rain"],
  71:["Yengil qor","🌨️","🌨️","snow"],73:["Qor","❄️","❄️","snow"],75:["Kuchli qor","❄️","❄️","snow"],77:["Qor donalari","❄️","❄️","snow"],
  80:["Jala","🌦️","🌧️","rain"],81:["Kuchli jala","🌧️","🌧️","rain"],82:["Juda kuchli jala","⛈️","⛈️","storm"],
  85:["Qor yog'ishi","🌨️","🌨️","snow"],86:["Kuchli qor yog'ishi","❄️","❄️","snow"],
  95:["Momaqaldiroq","⛈️","⛈️","storm"],96:["Momaqaldiroq, do'l","⛈️","⛈️","storm"],99:["Kuchli momaqaldiroq, do'l","⛈️","⛈️","storm"]
};
const wmo = (c, day = 1) => { const w = WMO[c] || WMO[0]; return { txt: w[0], ic: day ? w[1] : w[2], th: w[3] }; };
const DAYS = ["Yakshanba","Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba"];
const MONTHS = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"];
const COMPASS = ["Shimol","Shimoli-sharq","Sharq","Janubi-sharq","Janub","Janubi-g'arb","G'arb","Shimoli-g'arb"];
const $ = id => document.getElementById(id);

/* Qidiruv uchun normalizatsiya: apostrof va belgilarni olib tashlaydi */
const norm = s => s.toLowerCase().replace(/[ʻʼ’‘'`´]/g, "").replace(/\s+/g, " ").trim();

/* Barcha joylar ro'yxati */
const PLACES = [];
REGIONS.forEach(r => r.d.forEach((p, i) => PLACES.push({
  name: p[0], lat: p[1], lon: p[2], region: r.name, rid: r.id, isCenter: i === 0, key: norm(p[0]) + " " + norm(r.name)
})));
PLACES.forEach(p => p.id = p.rid + "|" + p.name);

/* ===================== DUNYO (butun dunyo joylari) ===================== */
/* Qidiruv yoki davlat/viloyat tanlash orqali topilgan joylar. Sevimlilar va oxirgi joy saqlanadi. */
const WORLD = (() => { try { return JSON.parse(localStorage.getItem("wplaces") || "{}"); } catch (e) { return {}; } })();
const getPlace = id => PLACES.find(p => p.id === id) || WORLD[id];
const registerWorld = p => { WORLD[p.id] = p; return p; };
function persistWorld() {
  const keep = {};
  [...state.favs, localStorage.getItem("last")].forEach(id => { if (id && WORLD[id]) keep[id] = WORLD[id]; });
  try { localStorage.setItem("wplaces", JSON.stringify(keep)); } catch (e) {}
}
/* Open-Meteo geokodlash: butun dunyodagi shahar, tuman va qishloqlar (kalit kerak emas) */
async function geoSearch(name, count, cc) {
  const url = "https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(name) +
    "&count=" + (count || 8) + "&language=uz&format=json" + (cc ? "&countryCode=" + cc : "");
  const r = await fetch(url);
  if (!r.ok) throw new Error("Qidiruv API " + r.status);
  return (await r.json()).results || [];
}
function mkWorld(r) {
  const region = [r.admin2, r.admin1, r.country].filter((x, i, arr) => x && arr.indexOf(x) === i).join(", ");
  return { name: r.name, lat: r.latitude, lon: r.longitude, region, rid: "world", isCenter: false, world: true, cc: r.country_code || "",
    id: "w|" + r.name + "|" + r.latitude.toFixed(2) + "," + r.longitude.toFixed(2) };
}
/* Joylashuv O'zbekistondan tashqarida bo'lsa */
async function myWorldPlace(la, lo) {
  let name = "Mening joylashuvim", region = la.toFixed(2) + ", " + lo.toFixed(2);
  try {
    const r = await fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=" + la + "&longitude=" + lo + "&localityLanguage=uz");
    if (r.ok) {
      const j = await r.json();
      name = j.city || j.locality || name;
      region = [j.principalSubdivision, j.countryName].filter(Boolean).join(", ") || region;
    }
  } catch (e) {}
  selectPlace({ name, lat: la, lon: lo, region, rid: "world", isCenter: false, world: true, cc: "", id: "w|me|" + la.toFixed(2) + "," + lo.toFixed(2) }, true);
}

/* ===================== HOLAT ===================== */
const state = {
  place: null,
  region: "ts",
  unit: localStorage.getItem("unit") || "C",
  favs: JSON.parse(localStorage.getItem("favs") || "[]"),
  data: null,
  cache: {}
};
const T = c => state.unit === "C" ? Math.round(c) : Math.round(c * 9 / 5 + 32);

function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("on");
  setTimeout(() => t.classList.remove("on"), 3500);
}
const loading = on => $("loading").classList.toggle("on", on);

/* ===================== API ===================== */
const BASE = "https://api.open-meteo.com/v1/forecast";

/* OpenWeatherMap kaliti (asosiy manba). Bo'sh qoldirsangiz Open-Meteo ishlatiladi. */
const OWM_KEY = "1e962117d2bb59645c6d34fd096d2c5c";
const OWM = "https://api.openweathermap.org/data/2.5";
function owmCode(id) {
  if (id >= 200 && id < 300) return 95;
  if (id >= 300 && id < 400) return 53;
  if (id === 500) return 61; if (id === 501) return 63; if (id >= 502 && id <= 504) return 65;
  if (id === 511) return 66; if (id === 520) return 80; if (id === 521) return 81; if (id === 522 || id === 531) return 82;
  if (id === 600) return 71; if (id === 601) return 73; if (id === 602) return 75; if (id >= 611 && id <= 616) return 73;
  if (id === 620 || id === 621) return 85; if (id === 622) return 86;
  if (id >= 700 && id < 800) return 45;
  if (id === 800) return 0; if (id === 801) return 1; if (id === 802) return 2;
  return 3;
}
/* OpenWeatherMap javobini Open-Meteo formatiga o'giradi */
async function fetchOWM(p) {
  const q = `lat=${p.lat}&lon=${p.lon}&appid=${OWM_KEY}&units=metric`;
  const [ra, rb] = await Promise.all([fetch(`${OWM}/weather?${q}`), fetch(`${OWM}/forecast?${q}`)]);
  if (!ra.ok || !rb.ok) throw new Error("OWM " + ra.status + "/" + rb.status);
  const w = await ra.json(), f = await rb.json();
  const loc = ts => new Date((ts + (w.timezone ?? 18000)) * 1000).toISOString().slice(0, 16);
  const cur = {
    time: loc(w.dt), temperature_2m: w.main.temp, relative_humidity_2m: w.main.humidity,
    apparent_temperature: w.main.feels_like, is_day: (w.dt >= w.sys.sunrise && w.dt <= w.sys.sunset) ? 1 : 0,
    weather_code: owmCode(w.weather[0].id), pressure_msl: w.main.pressure,
    wind_speed_10m: (w.wind.speed || 0) * 3.6, wind_direction_10m: w.wind.deg || 0,
    cloud_cover: (w.clouds && w.clouds.all) || 0, wind_gusts_10m: (w.wind.gust || 0) * 3.6
  };
  const hourly = { time: [cur.time], temperature_2m: [cur.temperature_2m], weather_code: [cur.weather_code], precipitation_probability: [0], is_day: [cur.is_day] };
  f.list.filter(e => e.dt > w.dt).slice(0, 9).forEach(e => {
    hourly.time.push(loc(e.dt)); hourly.temperature_2m.push(e.main.temp); hourly.weather_code.push(owmCode(e.weather[0].id));
    hourly.precipitation_probability.push(Math.round((e.pop || 0) * 100)); hourly.is_day.push(e.weather[0].icon.endsWith("d") ? 1 : 0);
  });
  hourly.precipitation_probability[0] = hourly.precipitation_probability[1] ?? 0;
  const days = {};
  f.list.forEach(e => { const d = loc(e.dt).slice(0, 10); (days[d] = days[d] || []).push(e); });
  const daily = { time: [], weather_code: [], temperature_2m_max: [], temperature_2m_min: [], sunrise: [], sunset: [], uv_index_max: [], precipitation_probability_max: [], precipitation_sum: [] };
  const today = cur.time.slice(0, 10);
  Object.keys(days).sort().filter(d => d >= today).slice(0, 6).forEach((d, i) => {
    const es = days[d], temps = es.map(e => e.main.temp);
    if (i === 0) temps.push(cur.temperature_2m);
    daily.time.push(d); daily.weather_code.push(owmCode(es[Math.floor(es.length / 2)].weather[0].id));
    daily.temperature_2m_max.push(Math.max(...temps)); daily.temperature_2m_min.push(Math.min(...temps));
    daily.sunrise.push(loc(w.sys.sunrise + i * 86400)); daily.sunset.push(loc(w.sys.sunset + i * 86400));
    daily.uv_index_max.push(null);
    daily.precipitation_probability_max.push(Math.round(Math.max(...es.map(e => e.pop || 0)) * 100));
    daily.precipitation_sum.push(Math.round(es.reduce((s, e) => s + ((e.rain && e.rain["3h"]) || 0) + ((e.snow && e.snow["3h"]) || 0), 0) * 10) / 10);
  });
  return { current: cur, hourly, daily };
}

async function fetchWeather(p) {
  const k = p.lat + "," + p.lon;
  const c = state.cache[k];
  if (c && Date.now() - c.t < 10 * 60 * 1000) return c.d;
  let d;
  if (OWM_KEY) {
    try { d = await fetchOWM(p); }
    catch (e) { console.warn("OpenWeatherMap ishlamadi, Open-Meteo ishlatiladi:", e); }
  }
  if (!d) d = await fetchOpenMeteo(p);
  state.cache[k] = { t: Date.now(), d };
  return d;
}

async function fetchOpenMeteo(p) {
  const url = `${BASE}?latitude=${p.lat}&longitude=${p.lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m,cloud_cover,wind_gusts_10m` +
    `&hourly=temperature_2m,weather_code,precipitation_probability,is_day` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max,precipitation_sum` +
    `&timezone=auto&forecast_days=7&wind_speed_unit=kmh`;
  const r = await fetch(url);
  if (!r.ok) throw new Error("API xatosi " + r.status);
  return await r.json();
}

/* Bir nechta joy uchun joriy harorat (bitta so'rovda) */
async function fetchMulti(list) {
  const lat = list.map(p => p.lat).join(","), lon = list.map(p => p.lon).join(",");
  const url = `${BASE}?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&timezone=Asia%2FTashkent`;
  const r = await fetch(url);
  if (!r.ok) throw new Error("API xatosi");
  const d = await r.json();
  return Array.isArray(d) ? d : [d];
}

/* ===================== ASOSIY RENDER ===================== */
async function selectPlace(p, scroll) {
  if (!p) return;
  state.place = p;
  if (p.world) registerWorld(p); else state.region = p.rid;
  localStorage.setItem("last", p.id);
  persistWorld();
  renderChips(); renderDistricts();
  loading(true);
  try {
    state.data = await fetchWeather(p);
    state.ts = Date.now(); stamp();
    renderWeather();
    if (scroll) window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (e) {
    toast("Yuklanmadi: " + (e && e.message ? e.message : e) + " — internet/VPN/bloklagichni tekshiring");
    console.error(e);
  } finally { loading(false); }
  renderFavs();
}

function renderWeather() {
  const d = state.data, c = d.current, p = state.place;
  const w = wmo(c.weather_code, c.is_day);
  const theme = (w.th === "clear") ? (c.is_day ? "clear-day" : "clear-night") : w.th;
  document.body.dataset.theme = theme;
  setFx(w.th, c.is_day);

  const now = new Date(c.time);
  const dateStr = `${DAYS[now.getDay()]}, ${now.getDate()}-${MONTHS[now.getMonth()]}, ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  const isFav = state.favs.includes(p.id);
  const unit = state.unit;

  $("hero").classList.remove("fade"); void $("hero").offsetWidth; $("hero").classList.add("fade");
  $("hero").innerHTML = `
    <div>
      <div class="loc">📍 ${p.region} <button class="fav ${isFav ? "on" : ""}" id="favbtn" title="Sevimlilarga qo'shish">⭐</button></div>
      <h1>${p.name}</h1>
      <div class="date">${dateStr}</div>
      <div class="temp">${T(c.temperature_2m)}<sup>°${unit}</sup></div>
      <div class="cond">${w.txt}</div>
      <div class="date" style="margin-top:6px">Sezilishi: ${T(c.apparent_temperature)}° · Bugun: ${T(d.daily.temperature_2m_min[0])}° / ${T(d.daily.temperature_2m_max[0])}°</div>
    </div>
    <div class="cond-ic">${w.ic}</div>`;
  $("favbtn").onclick = () => toggleFav(p.id);

  const dir = COMPASS[Math.round(c.wind_direction_10m / 45) % 8];
  const uv = d.daily.uv_index_max[0];
  const uvTxt = uv == null ? "" : uv < 3 ? "Past" : uv < 6 ? "O'rtacha" : uv < 8 ? "Yuqori" : uv < 11 ? "Juda yuqori" : "Xavfli";
  const hum = c.relative_humidity_2m;
  $("stats").innerHTML = [
    ["💧 Namlik", hum + "%", hum < 30 ? "Quruq" : hum < 60 ? "Qulay" : "Nam"],
    ["🌬️ Shamol", Math.round(c.wind_speed_10m) + " km/s", dir + (c.wind_gusts_10m ? " · shamol " + Math.round(c.wind_gusts_10m) : "")],
    ["🧭 Bosim", Math.round(c.pressure_msl * 0.750062) + " mm", "simob ustuni"],
    ["☁️ Bulutlilik", c.cloud_cover + "%", ""],
    ["☀️ UV indeks", uv == null ? "—" : Math.round(uv), uvTxt],
    ["🌧️ Yog'in", d.daily.precipitation_probability_max[0] + "%", d.daily.precipitation_sum[0] + " mm"],
    ["🌅 Quyosh chiqishi", d.daily.sunrise[0].slice(11, 16), ""],
    ["🌇 Quyosh botishi", d.daily.sunset[0].slice(11, 16), ""]
  ].map(s => `<div class="stat fade"><div class="l">${s[0]}</div><div class="v">${s[1]}</div><div class="s">${s[2] || "&nbsp;"}</div></div>`).join("");

  /* soatlik */
  const h = d.hourly, start = Math.max(0, h.time.findIndex(t => t.slice(0, 13) === c.time.slice(0, 13)));
  let hh = "";
  for (let i = start; i < start + 24 && i < h.time.length; i++) {
    const ww = wmo(h.weather_code[i], h.is_day[i]);
    hh += `<div class="hr ${i === start ? "now" : ""}"><div class="t">${i === start ? "Hozir" : h.time[i].slice(11, 16)}</div><div class="i">${ww.ic}</div><div class="d">${T(h.temperature_2m[i])}°</div><div class="p">💧${h.precipitation_probability[i] ?? 0}%</div></div>`;
  }
  $("hourly").innerHTML = hh;

  /* kunlik */
  const dl = d.daily;
  const mn = Math.min(...dl.temperature_2m_min), mx = Math.max(...dl.temperature_2m_max), rng = (mx - mn) || 1;
  $("daily").innerHTML = dl.time.map((t, i) => {
    const dt = new Date(t), ww = wmo(dl.weather_code[i], 1);
    const l = (dl.temperature_2m_min[i] - mn) / rng * 100, w2 = (dl.temperature_2m_max[i] - dl.temperature_2m_min[i]) / rng * 100;
    return `<div class="day">
      <div class="n">${i === 0 ? "Bugun" : DAYS[dt.getDay()]}</div>
      <div class="i">${ww.ic}</div>
      <div><div class="c">${ww.txt} · 💧${dl.precipitation_probability_max[i]}%</div>
        <div class="bar"><div style="position:absolute;left:${l}%;width:${Math.max(w2, 6)}%;height:100%;border-radius:6px;background:linear-gradient(90deg,#7dd3fc,#fde68a,#fb923c)"></div></div></div>
      <div class="lo">${T(dl.temperature_2m_min[i])}°</div>
      <div class="hi">${T(dl.temperature_2m_max[i])}°</div>
    </div>`;
  }).join("");

  document.title = `${T(c.temperature_2m)}° ${p.name} — Ob-havo UZ`;
}

/* ===================== VILOYATLAR / TUMANLAR ===================== */
function renderChips() {
  $("chips").innerHTML = REGIONS.map(r =>
    `<button class="chip ${r.id === state.region && !(state.place && state.place.world) ? "active" : ""}" data-id="${r.id}">${r.name}</button>`).join("");
  $("chips").querySelectorAll(".chip").forEach(b => b.onclick = () => {
    state.region = b.dataset.id;
    const first = PLACES.find(p => p.rid === b.dataset.id && p.isCenter);
    selectPlace(first);
  });
  const act = $("chips").querySelector(".active");
  if (act) act.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
}

async function renderDistricts() {
  const reg = REGIONS.find(r => r.id === state.region);
  const list = PLACES.filter(p => p.rid === reg.id);
  $("dtitle").textContent = `${reg.name} · ${list.length} ta hudud`;
  const filt = norm($("dfilter").value || "");
  const draw = temps => {
    $("dlist").innerHTML = list.filter(p => !filt || norm(p.name).includes(filt)).map(p => {
      const t = temps && temps[p.id];
      return `<div class="dl ${state.place && state.place.id === p.id ? "active" : ""}" data-id="${p.id}">
        <span class="a">${p.isCenter ? "🏛️ " : ""}${p.name}</span>
        <span class="b">${t ? `<i>${t.ic}</i>${T(t.t)}°` : ""}</span></div>`;
    }).join("") || `<div class="none">Topilmadi</div>`;
    $("dlist").querySelectorAll(".dl").forEach(el => el.onclick = () => selectPlace(PLACES.find(p => p.id === el.dataset.id), true));
  };
  draw(reg._temps);
  if (!reg._temps || Date.now() - (reg._tt || 0) > REFRESH_MS) {
    reg._tt = Date.now();
    try {
      const res = await fetchMulti(list);
      reg._temps = {};
      list.forEach((p, i) => { const c = res[i].current; reg._temps[p.id] = { t: c.temperature_2m, ic: wmo(c.weather_code, c.is_day).ic }; });
      if (state.region === reg.id) draw(reg._temps);
    } catch (e) { console.warn(e); }
  }
}
$("dfilter").addEventListener("input", () => {
  const reg = REGIONS.find(r => r.id === state.region);
  renderDistricts();
});

async function renderOverview() {
  const centers = PLACES.filter(p => p.isCenter);
  try {
    const res = await fetchMulti(centers);
    $("ov").innerHTML = centers.map((p, i) => {
      const c = res[i].current, w = wmo(c.weather_code, c.is_day);
      return `<div class="ovc" data-id="${p.id}"><div class="nm">${p.region}</div><div class="ic">${w.ic}</div><div class="tp">${T(c.temperature_2m)}°</div></div>`;
    }).join("");
    state.ovRes = res;
    $("ov").querySelectorAll(".ovc").forEach(el => el.onclick = () => selectPlace(PLACES.find(p => p.id === el.dataset.id), true));
  } catch (e) { $("ov").innerHTML = `<div class="none">Yuklab bo'lmadi</div>`; }
}

/* ===================== SEVIMLILAR ===================== */
function toggleFav(id) {
  const i = state.favs.indexOf(id);
  if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id);
  localStorage.setItem("favs", JSON.stringify(state.favs));
  persistWorld();
  renderFavs();
  const b = $("favbtn"); if (b) b.classList.toggle("on", state.favs.includes(id));
}
function renderFavs() {
  const box = $("favs");
  if (!state.favs.length) { box.innerHTML = `<span class="none">Hozircha yo'q. Shahar yonidagi ⭐ ni bosing.</span>`; return; }
  box.innerHTML = state.favs.map(id => {
    const p = getPlace(id); return p ? `<button class="chip" data-id="${id}">${p.name}</button>` : "";
  }).join("");
  box.querySelectorAll(".chip").forEach(b => b.onclick = () => selectPlace(getPlace(b.dataset.id), true));
}

/* ===================== QIDIRUV ===================== */
let active = -1, found = [];
const qEl = $("q"), resEl = $("results");
const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
function highlight(name, q) {
  /* apostrofli nomda ham ajratib ko'rsatish */
  if (!q) return esc(name);
  let n = "", map = [];
  for (let i = 0; i < name.length; i++) { if (!/[ʻʼ’‘'`´]/.test(name[i])) { n += name[i].toLowerCase(); map.push(i); } }
  const idx = n.indexOf(q);
  if (idx < 0) return esc(name);
  const s = map[idx], e = map[idx + q.length - 1] + 1;
  return esc(name.slice(0, s)) + "<mark>" + esc(name.slice(s, e)) + "</mark>" + esc(name.slice(e));
}
let geoTimer, geoSeq = 0, geoBusy = false;
function doSearch() {
  const q = norm(qEl.value);
  clearTimeout(geoTimer);
  if (!q) { geoBusy = false; resEl.classList.remove("open"); return; }
  found = PLACES
    .map(p => { const n = norm(p.name); const sc = n.startsWith(q) ? 0 : n.includes(q) ? 1 : p.key.includes(q) ? 2 : 9; return { p, sc }; })
    .filter(x => x.sc < 9).sort((a, b) => a.sc - b.sc || (b.p.isCenter - a.p.isCenter)).slice(0, 15).map(x => x.p);
  active = found.length ? 0 : -1;
  geoBusy = q.length >= 2;
  drawResults(q);
  if (geoBusy) geoTimer = setTimeout(() => worldSearch(q), 350);
}
async function worldSearch(q) {
  const my = ++geoSeq;
  let rs = [];
  try { rs = await geoSearch(qEl.value.trim(), 8); } catch (e) { rs = []; }
  if (my !== geoSeq || norm(qEl.value) !== q) return;
  geoBusy = false;
  const local = found.filter(p => !p.world);
  const extra = rs.map(mkWorld).filter(w => !(w.cc === "UZ" && local.some(p => norm(p.name) === norm(w.name))));
  found = local.concat(extra).slice(0, 22);
  if (active < 0 && found.length) active = 0;
  drawResults(q);
}
function drawResults(q) {
  resEl.innerHTML = found.length
    ? found.map((p, i) => `<div class="res ${i === active ? "active" : ""}" data-i="${i}"><b>${highlight(p.name, q)}</b><span>${p.world ? "🌍 " : ""}${esc(p.region)}${p.isCenter ? " · markaz" : ""}</span></div>`).join("")
    : `<div class="empty">${geoBusy ? "🌍 Dunyo bo'yicha qidirilmoqda…" : `😕 "${esc(qEl.value)}" topilmadi`}</div>`;
  resEl.classList.add("open");
  resEl.querySelectorAll(".res").forEach(el => {
    el.onmousedown = e => { e.preventDefault(); pick(+el.dataset.i); };
  });
}
function pick(i) {
  const p = found[i]; if (!p) return;
  qEl.value = ""; resEl.classList.remove("open"); qEl.blur();
  selectPlace(p, true);
}
qEl.addEventListener("input", doSearch);
qEl.addEventListener("focus", doSearch);
qEl.addEventListener("blur", () => setTimeout(() => resEl.classList.remove("open"), 120));
qEl.addEventListener("keydown", e => {
  if (!found.length) return;
  if (e.key === "ArrowDown") { active = (active + 1) % found.length; drawResults(norm(qEl.value)); e.preventDefault(); }
  else if (e.key === "ArrowUp") { active = (active - 1 + found.length) % found.length; drawResults(norm(qEl.value)); e.preventDefault(); }
  else if (e.key === "Enter") { pick(active); }
  else if (e.key === "Escape") { qEl.blur(); }
  const a = resEl.querySelector(".active"); if (a) a.scrollIntoView({ block: "nearest" });
});
document.addEventListener("keydown", e => {
  if (e.key === "/" && document.activeElement.tagName !== "INPUT") { e.preventDefault(); qEl.focus(); }
});

/* ===================== TUGMALAR ===================== */
$("unit").textContent = "°" + state.unit;
$("unit").onclick = () => {
  state.unit = state.unit === "C" ? "F" : "C";
  localStorage.setItem("unit", state.unit);
  $("unit").textContent = "°" + state.unit;
  if (state.data) renderWeather();
  renderDistricts(); renderOverview();
};
$("geo").onclick = () => {
  if (!navigator.geolocation) return toast("Brauzer joylashuvni qo'llamaydi");
  loading(true);
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude: la, longitude: lo } = pos.coords;
    let best = null, bd = 1e9;
    PLACES.forEach(p => { const d = (p.lat - la) ** 2 + ((p.lon - lo) * Math.cos(la * Math.PI / 180)) ** 2; if (d < bd) { bd = d; best = p; } });
    loading(false);
    if (Math.sqrt(bd) > 4) { myWorldPlace(la, lo); return; }
    selectPlace(best, true);
  }, () => { loading(false); toast("Joylashuvga ruxsat berilmadi"); }, { timeout: 10000 });
};

/* ===================== FON EFFEKTLARI (yomg'ir, qor, yulduz) ===================== */
const cv = $("fx"), cx = cv.getContext("2d");
let parts = [], mode = "none", raf;
function resize() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener("resize", resize); resize();
function setFx(th, day) {
  mode = th === "rain" || th === "storm" ? "rain" : th === "snow" ? "snow" : (th === "clear" && !day) ? "stars" : "none";
  const n = mode === "rain" ? 140 : mode === "snow" ? 100 : mode === "stars" ? 90 : 0;
  parts = Array.from({ length: n }, () => ({
    x: Math.random() * cv.width, y: Math.random() * cv.height,
    v: mode === "rain" ? 9 + Math.random() * 8 : 0.6 + Math.random() * 1.4,
    r: mode === "snow" ? 1.5 + Math.random() * 3 : mode === "stars" ? Math.random() * 1.8 : 1, p: Math.random() * 6
  }));
  cancelAnimationFrame(raf); loop();
}
function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  if (mode === "none") return;
  cx.fillStyle = "rgba(255,255,255,.8)"; cx.strokeStyle = "rgba(190,220,255,.55)"; cx.lineWidth = 1.2;
  parts.forEach(p => {
    if (mode === "rain") { cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - 2, p.y + 14); cx.stroke(); p.y += p.v; p.x -= 0.6; }
    else if (mode === "snow") { cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); p.y += p.v; p.p += 0.02; p.x += Math.sin(p.p) * 0.6; }
    else { p.p += 0.03; cx.globalAlpha = 0.4 + Math.abs(Math.sin(p.p)) * 0.6; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); cx.globalAlpha = 1; }
    if (p.y > cv.height) { p.y = -10; p.x = Math.random() * cv.width; }
    if (p.x < 0) p.x = cv.width;
  });
  raf = requestAnimationFrame(loop);
}

/* ===================== AVTOMATIK YANGILASH ===================== */
const REFRESH_MS = 10 * 60 * 1000;
function stamp() {
  const e = $("upd"); if (!e) return;
  const d = new Date();
  e.textContent = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}
function refreshAll() {
  if (!state.place) return;
  state.cache = {};
  fetchWeather(state.place).then(d => { state.data = d; state.ts = Date.now(); renderWeather(); stamp(); }).catch(() => {});
  renderDistricts(); renderOverview();
}
setInterval(refreshAll, REFRESH_MS);
document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - (state.ts || 0) > REFRESH_MS) refreshAll(); });

/* ===================== BOSHLASH ===================== */
(function init() {
  const last = localStorage.getItem("last");
  const start = getPlace(last) || PLACES.find(p => p.name === "Toshkent" && p.rid === "ts");
  renderFavs();
  selectPlace(start);
  renderOverview();
})();
/* ===================== DUNYO: DAVLAT → VILOYAT → TUMAN ===================== */
/* app.js dan foydalanadi: $, REGIONS, PLACES, norm, getPlace, geoSearch, mkWorld, selectPlace.
   Davlatlar: restcountries.com, viloyat va tumanlar: countriesnow.space (ikkalasi ham kalitsiz).
   Ro'yxatlar har ochilganda internetdan olinadi, shuning uchun o'zi yangilanib turadi. */
(function () {
  const selC = $("wC"), selS = $("wS"), selD = $("wD"), msg = $("wMsg");
  if (!selC || !selS || !selD) return;

  const ea = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fill = (el, items, first) => {
    el.innerHTML = `<option value="">${ea(first)}</option>` + items.map(x => `<option value="${ea(x.v)}">${ea(x.l)}</option>`).join("");
  };
  const note = t => { msg.textContent = t || ""; };

  async function jget(url, opt) {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 15000);
    try {
      const r = await fetch(url, Object.assign({}, opt, { signal: ac.signal }));
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  }
  const post = (url, body) => jget(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  let countries = [], tok = 0;
  const cur = () => countries.find(c => c.cc === selC.value);

  async function loadCountries() {
    try {
      const c = JSON.parse(localStorage.getItem("wcountries") || "null");
      if (c && Date.now() - c.t < 7 * 864e5 && Array.isArray(c.d) && c.d.length) countries = c.d;
    } catch (e) {}
    if (!countries.length) {
      try {
        const j = await jget("https://restcountries.com/v3.1/all?fields=name,cca2,translations,capital");
        countries = j.map(c => ({
          cc: c.cca2, en: c.name.common,
          uz: (c.translations && c.translations.uzb && c.translations.uzb.common) || c.name.common,
          cap: (c.capital && c.capital[0]) || ""
        })).sort((a, b) => a.uz.localeCompare(b.uz));
        try { localStorage.setItem("wcountries", JSON.stringify({ t: Date.now(), d: countries })); } catch (e) {}
      } catch (e) {
        fill(selC, [], "— Davlat —");
        note("Davlatlar ro'yxati yuklanmadi. Yuqoridagi qidiruvdan foydalaning.");
        return;
      }
    }
    fill(selC, countries.map(c => ({ v: c.cc, l: c.uz })), "— Davlatni tanlang —");
  }

  async function openCapital(c) {
    try {
      const rs = await geoSearch(c.cap || c.en, 5, c.cc);
      if (!rs.length) return note("Joy topilmadi. Yuqoridagi qidiruvdan foydalaning.");
      selectPlace(mkWorld(rs[0]), true);
    } catch (e) { note("Xato: " + e.message); }
  }

  async function geoPlace(name, cc, region) {
    try {
      const rs = await geoSearch(name, 10, cc);
      if (!rs.length) return note(`"${name}" topilmadi. Yuqoridagi qidiruvdan foydalaning.`);
      const rg = norm(region || "").split(" ")[0];
      const r = (rg && rs.find(x => x.admin1 && norm(x.admin1).includes(rg))) || rs[0];
      note("");
      selectPlace(mkWorld(r), true);
    } catch (e) { note("Xato: " + e.message); }
  }

  selC.onchange = async () => {
    const my = ++tok, c = cur();
    note(""); fill(selD, [], "—"); selD.disabled = true;
    if (!c) { fill(selS, [], "—"); selS.disabled = true; return; }
    if (c.cc === "UZ") { /* O'zbekiston: o'zimizdagi to'liq tuman bazasi */
      fill(selS, REGIONS.map(r => ({ v: r.id, l: r.name })), "— Viloyat —"); selS.disabled = false; return;
    }
    fill(selS, [], "Yuklanmoqda…"); selS.disabled = true;
    try {
      const j = await post("https://countriesnow.space/api/v0.1/countries/states", { country: c.en });
      if (my !== tok) return;
      const st = (j.data && j.data.states) || [];
      if (!st.length) throw new Error("bo'sh");
      fill(selS, st.map(s => ({ v: s.name, l: s.name })), "— Viloyat / shtat —"); selS.disabled = false;
    } catch (e) {
      if (my !== tok) return;
      fill(selS, [], "—");
      note("Bu davlat uchun viloyat ro'yxati topilmadi, davlat markazi ko'rsatildi.");
      openCapital(c);
    }
  };

  selS.onchange = async () => {
    const my = ++tok, c = cur();
    note("");
    if (!c || !selS.value) { fill(selD, [], "—"); selD.disabled = true; return; }
    if (c.cc === "UZ") {
      const list = PLACES.filter(p => p.rid === selS.value);
      fill(selD, list.map(p => ({ v: p.id, l: (p.isCenter ? "🏛️ " : "") + p.name })), "— Tuman / shahar —"); selD.disabled = false;
      selectPlace(list.find(p => p.isCenter) || list[0], true);
      return;
    }
    fill(selD, [], "Yuklanmoqda…"); selD.disabled = true;
    try {
      const j = await post("https://countriesnow.space/api/v0.1/countries/state/cities", { country: c.en, state: selS.value });
      if (my !== tok) return;
      const list = (j.data || []).slice().sort((x, y) => x.localeCompare(y));
      if (!list.length) throw new Error("bo'sh");
      fill(selD, list.map(x => ({ v: x, l: x })), "— Tuman / shahar —"); selD.disabled = false;
      geoPlace(selS.value, c.cc, selS.value);
    } catch (e) {
      if (my !== tok) return;
      fill(selD, [], "—");
      note("Tumanlar ro'yxati topilmadi, viloyat markazi ko'rsatildi.");
      geoPlace(selS.value, c.cc, selS.value);
    }
  };

  selD.onchange = () => {
    const c = cur(); if (!c || !selD.value) return;
    if (c.cc === "UZ") return selectPlace(getPlace(selD.value), true);
    geoPlace(selD.value, c.cc, selS.value);
  };

  loadCountries();
})();
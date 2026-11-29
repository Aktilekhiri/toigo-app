// Toigo — "Сияние" (Lumière): a warm ivory-and-gold wedding invitation with background video
// and twinkling lights. Videos: royalty-free clips supplied by the owner (Pexels/Pixabay), in /vid.
// Pure string builders shared by the server page and the constructor preview. Styles: invite.css (.inv.lu).

export const LUMIERE_TPL = {
  id: "lumiere", types: ["uylonuu"], name: { ky: "Сияние", ru: "Сияние" },
  desc: { ky: "Жылуу алтын жарык, жымыңдаган оттор жана видео: невеста, шакектер, салтанат.",
          ru: "Тёплое золотое сияние, мерцающие огоньки и видео: невеста, кольца, церемония." }
};

const LBL = {
  ky: { save: "Үйлөнүү тоюбузга чакырабыз", inv: "Чакыруу", cd: "Тойго чейин", prog: "Программа", place: "Той өтүүчү жер", date: "Күнү", time: "Башталышы",
        dress: "Дресс-код", rsvp: "Келе аласызбы?", photos: "Биздин сүрөттөр", fin: "Сиздерди күтөбүз", contact: "Байланыш" },
  ru: { save: "Приглашаем на нашу свадьбу", inv: "Приглашение", cd: "До свадьбы", prog: "Программа", place: "Место", date: "Дата", time: "Начало",
        dress: "Дресс-код", rsvp: "Вы придёте?", photos: "Наши фото", fin: "С любовью ждём вас", contact: "Связаться" }
};
const lab = (d, k) => d.lang === "both" ? `${LBL.ky[k]}<span class="alt">${LBL.ru[k]}</span>` : (d.lang === "ru" ? LBL.ru : LBL.ky)[k];

// Background clip: the poster shows at once; invite-live.js loads and plays the video only while it is on screen.
const vid = (n, mini, cls = "lu-v") => mini
  ? `<img class="${cls}" src="/img/fu/${n}-s.webp" alt="">`
  : `<video class="${cls}" muted loop playsinline autoplay preload="none" poster="/img/fu/${n}.webp" data-src="/vid/fu-${n}.mp4" aria-hidden="true"></video>`;
// a few soft lights that twinkle over the dark scenes (pure CSS)
const LIGHTS = `<div class="lu-lights" aria-hidden="true">${[[12,18,0],[78,12,1.2],[30,40,2.1],[88,46,.6],[8,64,1.7],[62,30,2.6],[46,8,.3],[70,70,1.4]].map(([x, y, dl]) => `<i style="left:${x}%;top:${y}%;animation-delay:${dl}s"></i>`).join("")}</div>`;
const STAR = '<svg class="lu-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.2 8.8L23 12l-8.8 2.2L12 23l-2.2-8.8L1 12l8.8-2.2z" fill="currentColor"/></svg>';
const DIV = `<div class="lu-div" aria-hidden="true"><i></i>${STAR}<i></i></div>`;

/** h: { esc, names, ey, p, dot, longD, when } from invite-core */
export function lumiereCover(d, h, opts = {}) {
  const { esc, p } = h, mini = !!opts.mini;
  return `<div class="cv lu-sc lu-cv">${vid("cover", mini)}${mini ? "" : LIGHTS}
    <div class="hc lu-hc"><p class="lu-k">${lab(d, "save")}</p>
      <h1 class="nm lu-nm"><span>${esc(d.n1 || "…")}</span>${d.n2 ? `<i>&amp;</i><span>${esc(d.n2)}</span>` : ""}</h1>
      ${p ? `<p class="lu-date">${p.dd} · ${p.mm} · ${p.y}</p>` : ""}</div>
    ${mini ? "" : '<span class="cue lu-cue" aria-hidden="true"></span>'}</div>`;
}

/** x: everything renderInvitation already worked out */
export function renderLumiere(d, opts, x) {
  const { T, h, esc, pr, ts, q, phone, waNum, guest, dear, photoUrl, head, rsvpInner, seat } = x;
  const P = (d.photos || []).map(photoUrl);
  const k = key => `<p class="lu-k">${lab(d, key)}</p>`;
  return `${head}
  ${lumiereCover(d, h, { photoUrl })}
  <section class="lu-sec"><div class="lu-card">${k("inv")}
    ${guest ? `<p class="to">${dear ? `<span>${dear}</span>` : ""}<b>${esc(guest.name)}${d.lang === "ru" ? "," : "!"}</b></p>` : ""}
    <h2 class="lu-h">${T.TT(d.type, "inv")}</h2>${DIV}${d.msg ? `<p class="msg">${esc(d.msg)}</p>` : ""}
    ${d.hosts ? `<div class="hosts">${T.P("hosts")}<b>${esc(d.hosts)}</b></div>` : ""}</div></section>
  ${P.length ? `<section class="lu-sec">${k("photos")}<div class="gal lu-gal">${P.map(s => `<img src="${esc(s)}" alt="" loading="lazy" decoding="async" data-act="zoom">`).join("")}</div></section>` : ""}
  ${ts ? `<section class="lu-sec lu-cds">${k("cd")}<div class="lu-arch">${vid("rings", false, "lu-av")}</div>
    <div class="cd" data-ts="${ts}" data-past="${esc(T.P("past"))}"><div><b data-u="d">0</b><span>${T.P("d")}</span></div><div><b data-u="h">0</b><span>${T.P("h")}</span></div><div><b data-u="m">0</b><span>${T.P("m")}</span></div><div><b data-u="s">0</b><span>${T.P("s")}</span></div></div></section>` : ""}
  ${pr.length ? `<section class="lu-sec">${k("prog")}<ol class="lu-tl">${pr.map(i => `<li><time>${esc(i.t)}</time><span>${esc(i.x)}</span></li>`).join("")}</ol></section>` : ""}
  ${(d.venue || d.addr || d.date) ? `<section class="lu-sec"><div class="lu-card">${k("place")}
    ${d.venue ? `<h3 class="vn">${esc(d.venue)}</h3>` : ""}${d.addr ? `<p class="ad">${esc(d.addr)}</p>` : ""}${seat}
    <dl class="lu-dl">${d.date ? `<div><dt>${lab(d, "date")}</dt><dd>${h.longD}</dd></div>` : ""}${d.time ? `<div><dt>${lab(d, "time")}</dt><dd>${esc(d.time)}</dd></div>` : ""}</dl>
    ${q ? `<div class="row2"><a class="ib f" href="https://2gis.kg/search/${q}" target="_blank" rel="noopener">2GIS</a><a class="ib" href="https://www.google.com/maps/search/?api=1&amp;query=${q}" target="_blank" rel="noopener">Google Maps</a></div>` : ""}
    ${d.dress ? `${DIV}<p class="lu-dress"><span>${lab(d, "dress")}</span>${esc(d.dress)}</p>` : ""}</div></section>` : ""}
  <section class="lu-sec"><div class="lu-card">${k("rsvp")}${d.dl ? `<div class="sub">${T.deadline(d.dl)}</div>` : ""}${rsvpInner}
    ${phone ? `<div class="row2 lu-ct"><a class="ib" href="https://wa.me/${waNum}" target="_blank" rel="noopener">WhatsApp</a><a class="ib" href="tel:${esc(phone)}">${T.P("call")}</a></div>` : ""}</div></section>
  <section class="lu-sc lu-fin">${vid("final", false)}${LIGHTS}
    <div class="lu-fin-t"><p class="lu-k">${lab(d, "fin")}</p><div class="nm lu-nm">${h.names}</div>${h.dot ? `<p class="lu-date">${h.dot}</p>` : ""}</div></section>
  <footer class="ft"><a href="/" target="_blank" rel="noopener">${T.P("made")}</a></footer></div>`;
}

// Toigo — "Futuristic": a wedding invitation on a dark screen with background video, glass panels
// and iridescent type. Videos: royalty-free clips supplied by the owner (Pexels/Pixabay), in /vid.
// Pure string builders shared by the server page and the constructor preview. Styles: invite.css (.inv.fu).

export const FUTURE_TPL = {
  id: "future", types: ["uylonuu"], name: { ky: "Futuristic", ru: "Futuristic" },
  desc: { ky: "Кара фон, видео, айнек панелдер жана жалтылдаган тамгалар. Заманбап жубайлар үчүн.",
          ru: "Тёмный экран, видео на фоне, стеклянные панели и переливающиеся буквы. Для современной пары." }
};

const LBL = {
  ky: { save: "Save the date", inv: "Чакыруу", cd: "Тойго чейин", prog: "Программа", place: "Той өтүүчү жер", date: "Күнү", time: "Башталышы",
        dress: "Дресс-код", rsvp: "Келе аласызбы?", photos: "Биздин сүрөттөр", fin: "Келечегибизде жолукканча", contact: "Байланыш" },
  ru: { save: "Save the date", inv: "Приглашение", cd: "До свадьбы", prog: "Программа", place: "Место", date: "Дата", time: "Начало",
        dress: "Дресс-код", rsvp: "Вы придёте?", photos: "Наши фото", fin: "До встречи в нашем будущем", contact: "Связаться" }
};
const lab = (d, k) => d.lang === "both" ? `${LBL.ky[k]}<span class="alt">${LBL.ru[k]}</span>` : (d.lang === "ru" ? LBL.ru : LBL.ky)[k];

// Background clip: the poster shows at once; invite-live.js loads and plays the video only while it is on screen.
const vid = (n, mini, cls = "fu-v") => mini
  ? `<img class="${cls}" src="/img/fu/${n}-s.webp" alt="">`
  : `<video class="${cls}" muted loop playsinline autoplay preload="none" poster="/img/fu/${n}.webp" data-src="/vid/fu-${n}.mp4" aria-hidden="true"></video>`;
const HUD = '<i class="fu-c tl"></i><i class="fu-c tr"></i><i class="fu-c bl"></i><i class="fu-c br"></i>';

/** h: { esc, names, ey, p, dot, longD, when } from invite-core */
export function futureCover(d, h, opts = {}) {
  const { esc, p } = h, mini = !!opts.mini;
  const pair = !!d.n2;
  return `<div class="cv fu-sc fu-cv">${vid("cover", mini)}<div class="fu-hud" aria-hidden="true">${HUD}</div>
    <div class="hc fu-hc"><p class="fu-k">${lab(d, "save")}</p>
      <h1 class="nm fu-nm"><span>${esc(d.n1 || "…")}</span>${pair ? `<i>+</i><span>${esc(d.n2)}</span>` : ""}</h1>
      ${p ? `<p class="fu-code">${p.dd}.${p.mm}.${p.y}${d.time ? ` <b>//</b> ${esc(d.time)}` : ""}</p>` : ""}</div>
    ${mini ? "" : '<span class="cue fu-cue" aria-hidden="true"></span>'}</div>`;
}

/** x: everything renderInvitation already worked out */
export function renderFuture(d, opts, x) {
  const { T, h, esc, pr, ts, q, phone, waNum, guest, dear, photoUrl, head, rsvpInner, seat } = x;
  const P = (d.photos || []).map(photoUrl);
  let n = 0; const k = key => `<p class="fu-k"><b>${String(++n).padStart(2, "0")}</b> / ${lab(d, key)}</p>`;
  return `${head}
  ${futureCover(d, h, { photoUrl })}
  <section class="fu-sec"><div class="fu-glass">${k("inv")}
    ${guest ? `<p class="to">${dear ? `<span>${dear}</span>` : ""}<b>${esc(guest.name)}${d.lang === "ru" ? "," : "!"}</b></p>` : ""}
    <h2 class="fu-h">${T.TT(d.type, "inv")}</h2>${d.msg ? `<p class="msg">${esc(d.msg)}</p>` : ""}
    ${d.hosts ? `<div class="hosts">${T.P("hosts")}<b>${esc(d.hosts)}</b></div>` : ""}</div></section>
  ${P.length ? `<section class="fu-sec">${k("photos")}<div class="gal fu-gal">${P.map(s => `<img src="${esc(s)}" alt="" loading="lazy" decoding="async" data-act="zoom">`).join("")}</div></section>` : ""}
  ${ts ? `<section class="fu-sec fu-cds">${k("cd")}<div class="fu-screen">${vid("rings", false, "fu-sv")}${HUD}</div>
    <div class="cd" data-ts="${ts}" data-past="${esc(T.P("past"))}"><div><b data-u="d">0</b><span>${T.P("d")}</span></div><div><b data-u="h">0</b><span>${T.P("h")}</span></div><div><b data-u="m">0</b><span>${T.P("m")}</span></div><div><b data-u="s">0</b><span>${T.P("s")}</span></div></div></section>` : ""}
  ${pr.length ? `<section class="fu-sec">${k("prog")}<ol class="fu-tl">${pr.map(i => `<li><time>${esc(i.t)}</time><span>${esc(i.x)}</span></li>`).join("")}</ol></section>` : ""}
  ${(d.venue || d.addr || d.date) ? `<section class="fu-sec"><div class="fu-glass">${k("place")}
    <dl class="fu-dl">${d.date ? `<div><dt>${lab(d, "date")}</dt><dd>${h.longD}</dd></div>` : ""}${d.time ? `<div><dt>${lab(d, "time")}</dt><dd>${esc(d.time)}</dd></div>` : ""}</dl>
    ${d.venue ? `<h3 class="vn">${esc(d.venue)}</h3>` : ""}${d.addr ? `<p class="ad">${esc(d.addr)}</p>` : ""}${seat}
    ${q ? `<div class="row2"><a class="ib f" href="https://2gis.kg/search/${q}" target="_blank" rel="noopener">2GIS</a><a class="ib" href="https://www.google.com/maps/search/?api=1&amp;query=${q}" target="_blank" rel="noopener">Google Maps</a></div>` : ""}
    ${d.dress ? `<p class="fu-dress"><span>${lab(d, "dress")}</span>${esc(d.dress)}</p>` : ""}</div></section>` : ""}
  <section class="fu-sec"><div class="fu-glass">${k("rsvp")}${d.dl ? `<div class="sub">${T.deadline(d.dl)}</div>` : ""}${rsvpInner}
    ${phone ? `<div class="row2 fu-ct"><a class="ib" href="https://wa.me/${waNum}" target="_blank" rel="noopener">WhatsApp</a><a class="ib" href="tel:${esc(phone)}">${T.P("call")}</a></div>` : ""}</div></section>
  <section class="fu-sc fu-fin">${vid("final", false)}<div class="fu-hud" aria-hidden="true">${HUD}</div>
    <div class="fu-fin-t"><p class="fu-k">${lab(d, "fin")}</p><div class="nm fu-nm">${h.names}</div>${h.dot ? `<p class="fu-code">${h.dot.replace(/ · /g, ".")}</p>` : ""}</div></section>
  <footer class="ft"><a href="/" target="_blank" rel="noopener">${T.P("made")}</a></footer></div>`;
}

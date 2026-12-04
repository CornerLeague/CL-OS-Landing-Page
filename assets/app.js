/* Corner League OS landing page. Generated from the design source; edit there or here. */
(function () {
  "use strict";
  var h = preact.h;
  function L(sc, path) {
    if (path === "true") return true;
    if (path === "false") return false;
    if (path === "null") return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^(['"]).*\1$/.test(path)) return path.slice(1, -1);
    var parts = path.split("."), v = sc[parts[0]];
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function S(v) { return v == null ? "" : String(v); }
  function template(sc) { return h("div",{"class":L(sc,"rootClass")}," "," ",h("header",{"class":"hdr"}," ",h("a",{"class":"official-brand","href":"#top","aria-label":"Corner League OS home"},h("img",{"src":"media/official-logo.webp","alt":"Corner League OS","width":"216","height":"72"}))," ",h("nav",{"class":"navbar","aria-label":"Primary"}," ",h("a",{"class":"navlink on","href":"#top","aria-current":"page"},"Home")," ",h("a",{"class":"navlink","href":"platform.html"},"Platform")," ",h("a",{"class":"navlink","href":"pricing.html"},"Pricing")," ",h("a",{"class":"navlink","href":"https://admin.cornerleague.com/contact-sales"},"Contact Sales")," ",h("a",{"class":"navlink","href":"https://admin.cornerleague.com/sign-in"},"Sign in")," ",h("a",{"class":"btn btn-white nav-cta","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get started"))," ")," ",h("button",{"class":L(sc,"burgerCls"),"type":"button","aria-label":L(sc,"menuLabel"),"aria-expanded":L(sc,"menuOpen"),"aria-controls":"mobile-menu","onClick":L(sc,"toggleMenu")}," ",h("span",{"class":"mb-text","aria-hidden":"true"},h("span",{"class":"mb-t"},"Menu"),h("span",{"class":"mb-t"},"Close")),h("span",{"class":"mb-icon","aria-hidden":"true"},h("svg",{"viewBox":"0 0 16 16","fill":"none"},h("path",{"d":"M7.33 16V0h1.34v16z","fill":"currentColor"}),h("path",{"d":"M16 8.67H0V7.33h16z","fill":"currentColor"}),h("path",{"d":"M6 7.33h1.33V6c0 .74-.6 1.33-1.33 1.33z","fill":"currentColor"}),h("path",{"d":"M10 7.33H8.67V6c0 .74.6 1.33 1.33 1.33z","fill":"currentColor"}),h("path",{"d":"M6 8.67h1.33V10c0-.74-.6-1.33-1.33-1.33z","fill":"currentColor"}),h("path",{"d":"M10 8.67H8.67V10c0-.74.6-1.33 1.33-1.33z","fill":"currentColor"})))," ")," ")," ",h("div",{"class":L(sc,"mnavCls"),"id":"mobile-menu","aria-hidden":L(sc,"menuClosed")}," ",h("div",{"class":"mn-overlay","onClick":L(sc,"closeMenu")})," ",h("nav",{"class":"mn-panel","aria-label":"Mobile"}," ",h("div",{"class":"mn-bg","aria-hidden":"true"},h("div",{"class":"mn-layer l1"}),h("div",{"class":"mn-layer l2"}),h("div",{"class":"mn-layer l3"})," ",h("div",{"class":"mn-shapes","aria-hidden":"true"}," ",h("svg",{"class":"mn-field","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("rect",{"x":"30","y":"30","width":"340","height":"580","rx":"8","stroke":"rgba(199,169,236,.09)","stroke-width":"3"}),h("path",{"d":"M30 320H370","stroke":"rgba(199,169,236,.09)","stroke-width":"3"}),h("circle",{"cx":"200","cy":"320","r":"62","stroke":"rgba(199,169,236,.09)","stroke-width":"3"}),h("circle",{"cx":"200","cy":"320","r":"5","fill":"rgba(199,169,236,.14)"}))," ",h("svg",{"class":"mn-shape s0","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"7","stroke-linejoin":"round","stroke-linecap":"round"},h("path",{"class":"se","style":"--k: 0","d":"M200 300L330 430L200 560L70 430Z","stroke":"rgba(199,169,236,.3)"}),h("path",{"class":"se","style":"--k: 1","d":"M166 560H234V588L200 612L166 588Z","fill":"rgba(242,155,88,.18)","stroke":"rgba(242,155,88,.55)"}),h("path",{"class":"se","style":"--k: 2","d":"M330 410L350 430L330 450L310 430Z","stroke":"rgba(116,56,184,.7)"}),h("path",{"class":"se","style":"--k: 3","d":"M200 280L220 300L200 320L180 300Z","stroke":"rgba(116,56,184,.7)"}),h("path",{"class":"se","style":"--k: 4","d":"M70 410L90 430L70 450L50 430Z","stroke":"rgba(116,56,184,.7)"}),h("circle",{"class":"se","style":"--k: 5","cx":"200","cy":"440","r":"22","stroke":"rgba(58,43,237,.6)"})))," ",h("svg",{"class":"mn-shape s1","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"7","stroke-linecap":"round"}," ",h("rect",{"class":"se","style":"--k: 0","x":"40","y":"330","width":"320","height":"280","rx":"6","stroke":"rgba(199,169,236,.28)"})," ",h("path",{"class":"se","style":"--k: 1","d":"M140 610V450H260V610","stroke":"rgba(242,155,88,.42)"})," ",h("circle",{"class":"se","style":"--k: 2","cx":"200","cy":"450","r":"60","stroke":"rgba(242,155,88,.42)"})," ",h("path",{"class":"se","style":"--k: 3","d":"M66 610V520A134 134 0 0 1 334 520V610","stroke":"rgba(116,56,184,.6)"})," ",h("circle",{"class":"se","style":"--k: 4","cx":"200","cy":"582","r":"14","stroke":"rgba(199,169,236,.5)"})))," ",h("svg",{"class":"mn-shape s2","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"7","stroke-linecap":"round"}," ",h("circle",{"class":"se","style":"--k: 0","cx":"90","cy":"430","r":"24","stroke":"rgba(242,155,88,.5)"})," ",h("circle",{"class":"se","style":"--k: 1","cx":"170","cy":"540","r":"24","stroke":"rgba(242,155,88,.5)"})," ",h("path",{"class":"se","style":"--k: 2","d":"M268 386l40 40m0-40l-40 40M300 516l40 40m0-40l-40 40","stroke":"rgba(199,169,236,.55)"})," ",h("path",{"class":"se","style":"--k: 3","d":"M110 404C160 330 250 330 296 300","stroke":"rgba(116,56,184,.7)","stroke-dasharray":"4 18"})," ",h("path",{"class":"se","style":"--k: 4","d":"M286 288l22 8-10 22","stroke":"rgba(116,56,184,.7)"})," ",h("path",{"class":"se","style":"--k: 5","d":"M190 520C240 470 250 420 300 410","stroke":"rgba(58,43,237,.6)","stroke-dasharray":"4 18"})))," ",h("svg",{"class":"mn-shape s3","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"10"}," ",h("rect",{"class":"se","style":"--k: 0","x":"30","y":"300","width":"340","height":"320","rx":"160","stroke":"rgba(58,43,237,.42)"})," ",h("rect",{"class":"se","style":"--k: 1","x":"62","y":"332","width":"276","height":"256","rx":"128","stroke":"rgba(116,56,184,.45)"})," ",h("rect",{"class":"se","style":"--k: 2","x":"94","y":"364","width":"212","height":"192","rx":"96","stroke":"rgba(199,169,236,.32)"})," ",h("path",{"class":"se","style":"--k: 3","d":"M200 300V364","stroke":"rgba(242,155,88,.6)","stroke-dasharray":"6 8"})))," ",h("svg",{"class":"mn-shape s4","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"7","stroke-linecap":"round"}," ",h("circle",{"class":"se","style":"--k: 0","cx":"240","cy":"470","r":"130","fill":"rgba(242,155,88,.1)","stroke":"rgba(242,155,88,.45)"})," ",h("path",{"class":"se","style":"--k: 1","d":"M240 340V600M110 470H370","stroke":"rgba(242,155,88,.4)"})," ",h("path",{"class":"se","style":"--k: 2","d":"M150 376C196 420 196 520 150 564M330 376C284 420 284 520 330 564","stroke":"rgba(242,155,88,.4)"})," ",h("circle",{"class":"se","style":"--k: 3","cx":"82","cy":"330","r":"16","fill":"rgba(199,169,236,.35)"})," ",h("circle",{"class":"se","style":"--k: 4","cx":"60","cy":"400","r":"9","fill":"rgba(116,56,184,.6)"})))," ")," ")," ",h("div",{"class":"mn-content"}," ",h("p",{"class":"mn-kicker","style":"--f: 0"},"Menu")," ",h("ul",{"class":"mn-list"}," ",h("li",{"class":"mn-item","style":"--i: 0"},h("a",{"class":"mn-link","href":"#top","onClick":L(sc,"closeMenu")},h("span",{"class":"mn-num"},"01"),h("span",{"class":"mn-text"},"Home"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ",h("li",{"class":"mn-item","style":"--i: 1"},h("a",{"class":"mn-link","href":"platform.html"},h("span",{"class":"mn-num"},"02"),h("span",{"class":"mn-text"},"Platform"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ",h("li",{"class":"mn-item","style":"--i: 2"},h("a",{"class":"mn-link","href":"pricing.html"},h("span",{"class":"mn-num"},"03"),h("span",{"class":"mn-text"},"Pricing"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ",h("li",{"class":"mn-item","style":"--i: 3"},h("a",{"class":"mn-link","href":"https://admin.cornerleague.com/contact-sales"},h("span",{"class":"mn-num"},"04"),h("span",{"class":"mn-text"},"Contact Sales"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ",h("li",{"class":"mn-item","style":"--i: 4"},h("a",{"class":"mn-link","href":"https://admin.cornerleague.com/sign-in"},h("span",{"class":"mn-num"},"05"),h("span",{"class":"mn-text"},"Sign in"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ")," ",h("div",{"class":"mn-foot"}," ",h("a",{"class":"btn btn-red","style":"--f: 1","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Create your league"))," ",h("p",{"class":"mn-tag","style":"--f: 2"},"The work behind the sport.")," ")," ")," ")," ")," "," ",h("section",{"id":"top","class":"hero"}," ",h("div",{"class":"hero-l","style":"position: relative"}," ",h("div",{}," ",h("p",{"class":"eyebrow hero-eb"},h("span",{"class":"mask"},h("span",{"class":"ln gt"},"League management software")))," ",h("h1",{"class":"h-hero"},h("span",{"class":"mask"},h("span",{"class":"ln","style":"animation-delay: 0.1s"},"Run your ",h("em",{"class":"hl"},"whole"))),h("span",{"class":"mask"},h("span",{"class":"ln","style":"animation-delay: 0.22s"},"league from")),h("span",{"class":"mask"},h("span",{"class":"ln","style":"animation-delay: 0.34s"},"one place.")))," ",h("p",{"class":"lead"},"Registration, payments, schedules, scores and stats, updates, live drafts; built for organizers who run adult or youth leagues. Replace the multiple websites, the group chats, and the payment apps.")," ",h("div",{"class":"cta-row"}," ",h("a",{"class":"btn btn-red","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started"))," ")," ")," ",h("div",{"class":"live-play live-play-hero","aria-hidden":"true"},h("svg",{"viewBox":"0 0 250 160","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","focusable":"false"},h("defs",{},h("mask",{"id":"lp-mask-0","maskunits":"userSpaceOnUse","x":"-30","y":"-30","width":"310","height":"220"},h("path",{"class":"lp-draw","stroke":"#ffffff","stroke-width":"14","pathlength":"1","d":"M24 118C80 22 132 150 208 46"}))),h("path",{"stroke-dasharray":"4 7","mask":"url(#lp-mask-0)","d":"M24 118C80 22 132 150 208 46"}),h("g",{"transform":"translate(208 46) rotate(-56)"},h("path",{"class":"lp-arrow","d":"M-10 -5L0 0L-10 5"})),h("circle",{"class":"lp-mark","style":"animation-delay:0s","cx":"24","cy":"118","r":"9"}),h("path",{"class":"lp-mark","style":"animation-delay:0.4s","d":"M85 29l14 14M99 29l-14 14"}),h("path",{"class":"lp-mark","style":"animation-delay:0.8s","d":"M153 121l14 14M167 121l-14 14"}),h("circle",{"class":"lp-mark","style":"animation-delay:1.2s","cx":"226","cy":"22","r":"9"})))," ")," ",h("div",{"class":"hero-r"}," ",(L(sc,"desktopHero") ? [" ",h("video",{"class":"hero-vid","src":"media/hero-desktop.mp4","poster":"media/hero-desktop-poster.jpg","preload":"auto","ref":L(sc,"videoRef"),"aria-label":"A montage of basketball, rugby, soccer, hockey, volleyball and baseball, with a coach drawing up a play."})," "] : null)," ",(L(sc,"stackHero") ? [" ",h("video",{"class":"hero-vid","src":"media/hero-mobile.mp4","poster":"media/hero-mobile-poster.jpg","preload":"auto","ref":L(sc,"videoRef"),"aria-label":"A montage of soccer, hockey, basketball, volleyball, rugby and track athletes in action."})," "] : null)," ")," ")," ",(L(sc,"showTicker") ? [" "] : null)," "," ",h("section",{"class":"wrap","style":"padding-top: clamp(56px, 5vw, 88px)"}," ",h("div",{"class":"center"}," ",h("p",{"class":"eyebrow"},"THE OLD WAY OF DOING THINGS")," ",h("h2",{"class":"h1","style":"max-width: 12em"},"Stop running your league in six different places")," ",h("span",{"class":"speed","aria-hidden":"true"})," ",h("p",{"class":"body","style":"max-width: 44em; margin-top: 30px; font-size: clamp(17px, 1.3vw, 20px)"},"Registration in a form builder. Fees in a payment gateway. The schedule in a spreadsheet. The draft on a whiteboard. Scores/Stats in a group chat. Every week ends with a night spent reconciling what should have been one system.")," ",h("div",{"class":"pb","ref":L(sc,"pbRef")}," ",h("div",{"class":"pb-bar"}," ",h("div",{"class":"pb-toggle","role":"group","aria-label":"Before and after"}," ",h("button",{"class":L(sc,"pb.offCls"),"type":"button","aria-pressed":L(sc,"pb.none"),"onClick":L(sc,"pb.scatter")},h("span",{},"Six places"))," ",h("button",{"class":L(sc,"pb.onCls"),"type":"button","aria-pressed":L(sc,"pb.all"),"onClick":L(sc,"pb.merge")},h("span",{},"One place"))," ")," ",h("span",{"class":"pb-hint"},"Tap a card to move it in.")," ")," ",h("div",{"class":L(sc,"pb.stageCls")}," ",h("div",{"class":"pb-ghost","aria-hidden":"true"},h("span",{"class":"pb-num"},S(L(sc,"pb.num"))),h("span",{"class":"pb-lab"},S(L(sc,"pb.label"))))," ",h("span",{"class":"pb-note","aria-hidden":"true"},S(L(sc,"pb.note")))," ",h("svg",{"class":"pb-deco d1","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M12 12l.9 1.9 2.1.3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 14.200l2.100-.3z"})),h("svg",{"class":"pb-deco d2","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M7 4h10v5a5 5 0 0 1-10 0z"}),h("path",{"d":"M7 6H4.5a2.8 2.8 0 0 0 2.9 4M17 6h2.5a2.8 2.8 0 0 1-2.9 4M12 14v4M9.5 18h5M8 21h8"})),h("svg",{"class":"pb-deco d3","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M12 12l.9 1.9 2.1.3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 14.200l2.100-.3z"}))," ",h("svg",{"class":"pb-scribble","viewBox":"0 0 120 70","aria-hidden":"true"},h("path",{"d":"M4 52C30 60 62 50 86 28c8-7 14-13 22-18"}),h("path",{"d":"M90 8l19 1-5 19"}))," ",h("div",{"class":"pb-panel slant-r","aria-hidden":"true"},h("span",{"style":"display: flex; align-items: center; gap: 10px"},h("span",{"class":"logo-word"},"Corner League"),h("span",{"class":"logo-os"},"OS")),h("span",{"class":"mark-sub","style":"display: block; margin-top: 10px"},"One login. One season."),h("span",{"class":"pb-trophy"},h("svg",{"class":"pb-cup","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M7 4h10v5a5 5 0 0 1-10 0z"}),h("path",{"d":"M7 6H4.5a2.8 2.8 0 0 0 2.9 4M17 6h2.5a2.8 2.8 0 0 1-2.9 4M12 14v4M9.5 18h5M8 21h8"})),h("span",{"class":"pb-spark k1"}),h("span",{"class":"pb-spark k2"}),h("span",{"class":"pb-spark k3"})),h("div",{"class":"pb-slot","style":"--i: 0"}),h("div",{"class":"pb-slot","style":"--i: 1"}),h("div",{"class":"pb-slot","style":"--i: 2"}),h("div",{"class":"pb-slot","style":"--i: 3"}),h("div",{"class":"pb-slot","style":"--i: 4"}),h("div",{"class":"pb-slot","style":"--i: 5"}))," ",h("button",{"class":L(sc,"pb.c0"),"type":"button","aria-pressed":L(sc,"pb.i0"),"onClick":L(sc,"pb.t0")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Registration"),h("span",{"class":"pc-tool"},"Form builder"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c1"),"type":"button","aria-pressed":L(sc,"pb.i1"),"onClick":L(sc,"pb.t1")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Fees"),h("span",{"class":"pc-tool"},"Cash app"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c2"),"type":"button","aria-pressed":L(sc,"pb.i2"),"onClick":L(sc,"pb.t2")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Schedule"),h("span",{"class":"pc-tool"},"Spreadsheet"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c3"),"type":"button","aria-pressed":L(sc,"pb.i3"),"onClick":L(sc,"pb.t3")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Draft"),h("span",{"class":"pc-tool"},"Whiteboard"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c4"),"type":"button","aria-pressed":L(sc,"pb.i4"),"onClick":L(sc,"pb.t4")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Scores/Stats"),h("span",{"class":"pc-tool"},"Group chat"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c5"),"type":"button","aria-pressed":L(sc,"pb.i5"),"onClick":L(sc,"pb.t5")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Updates"),h("span",{"class":"pc-tool"},"Email threads"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ")," ")," ",h("p",{"class":"closeline"},"Corner League OS puts the whole season in one place, so the work behind the sport makes the league operate like the pros")," ")," ")," "," ",h("section",{"id":"how","class":"wrap sec"}," ",h("div",{"class":"how"}," ",h("div",{}," ",h("p",{"class":"eyebrow"},"One connected season")," ",h("h2",{"class":"h1"},"Operate your league like the Pros")," ",h("span",{"class":"speed","aria-hidden":"true"})," ")," ",h("ol",{"class":"steps"}," ",h("li",{"class":"step slant sp sp-ink"},h("div",{"class":"sp-ht","aria-hidden":"true"}),h("svg",{"class":"sp-art","viewBox":"0 0 140 96","aria-hidden":"true"},h("rect",{"class":"ln","x":"2","y":"2","width":"136","height":"92"}),h("path",{"class":"ln","d":"M70 2v92M2 30h18v36H2M138 30h-18v36h18"}),h("circle",{"class":"ac","cx":"70","cy":"48","r":"17"}),h("circle",{"class":"fd","cx":"70","cy":"48","r":"3.5"})),h("span",{"class":"sp-k"},h("span",{"class":"sp-n"},"01"),h("span",{"class":"sp-lab"},"Set up")),h("p",{"class":"h3 sp-txt"},"Setting up your league, seasons, and divisions has never been easier."))," ",h("li",{"class":"step slant sp sp-tan"},h("div",{"class":"sp-ht","aria-hidden":"true"}),h("svg",{"class":"sp-art","viewBox":"0 0 140 96","aria-hidden":"true"},h("path",{"class":"ln","d":"M12 14l14 14M26 14L12 28M98 62l14 14M112 62L98 76"}),h("circle",{"class":"ln","cx":"62","cy":"22","r":"8"}),h("circle",{"class":"ln","cx":"24","cy":"70","r":"8"}),h("path",{"class":"ac","d":"M34 66C58 60 60 40 86 36c14-2 26 4 36-10"}),h("path",{"class":"ac","d":"M110 22l13 3-4 13"})),h("span",{"class":"sp-k"},h("span",{"class":"sp-n"},"02"),h("span",{"class":"sp-lab"},"Sign up")),h("p",{"class":"h3 sp-txt"},"Handle registration, fees, waivers, accounting all with a few simple clicks."))," ",h("li",{"class":"step slant sp sp-grad"},h("div",{"class":"sp-ht","aria-hidden":"true"}),h("svg",{"class":"sp-art","viewBox":"0 0 140 96","aria-hidden":"true"},h("path",{"class":"ln","d":"M2 10h34v24H2M2 62h34v24H2M36 22h34v52H36"}),h("path",{"class":"ac","d":"M70 48h34"}),h("rect",{"class":"ac","x":"104","y":"34","width":"32","height":"28"})),h("span",{"class":"sp-k"},h("span",{"class":"sp-n"},"03"),h("span",{"class":"sp-lab"},"Game day")),h("p",{"class":"h3 sp-txt"},"Host draft rooms for team building, easily setup schedules and brackets, record scores and stats, assign officials all from one hub."))," ",h("li",{"class":"step slant sp sp-ink"},h("div",{"class":"sp-ht","aria-hidden":"true"}),h("svg",{"class":"sp-art","viewBox":"0 0 140 96","aria-hidden":"true"},h("path",{"class":"ln","d":"M58 60a26 26 0 0 1 0-36M82 24a26 26 0 0 1 0 36M44 74a46 46 0 0 1 0-64M96 10a46 46 0 0 1 0 64"}),h("circle",{"class":"fd","cx":"70","cy":"42","r":"7"}),h("path",{"class":"ac","d":"M70 50v40M52 90h36"})),h("span",{"class":"sp-k"},h("span",{"class":"sp-n"},"04"),h("span",{"class":"sp-lab"},"Go live")),h("p",{"class":"h3 sp-txt"},"Publish content, media, league updates and results, sms/email notifications; all-in-one connected experience for everyone involved."))," ")," ")," ")," "," ",h("section",{"id":"platform","class":"sec"}," ",h("div",{"class":"ft","ref":L(sc,"ft.root")}," ",h("span",{"class":"ft-glow g1","aria-hidden":"true"})," ",h("span",{"class":"ft-glow g2","aria-hidden":"true"})," ",h("span",{"class":"ft-ht","aria-hidden":"true"})," ",h("div",{"class":"ft-ghosts","aria-hidden":"true"})," ",h("div",{"class":"wrap"}," ",h("p",{"class":"eyebrow fz-eb"},"From first signup to final buzzer")," ",h("h2",{"class":"h1","style":"color: #FFFFFF; max-width: 14em"},"Every part of your season. One place to run it.")," ",h("span",{"class":"speed","aria-hidden":"true"})," ",h("div",{"class":"fx-grid"}," ",h("article",{"class":"fx"}," ",h("div",{"class":"fx-screen"}," ",h("video",{"class":"fx-vid","src":"media/feature-competition.mp4","poster":"media/feature-competition-poster.jpg","preload":"auto","ref":L(sc,"ft.v0"),"aria-label":"Competition Management demo"})," ",h("span",{"class":"ft-sheen","aria-hidden":"true","style":"animation-delay: -0.0s"})," ")," ",h("div",{"class":"fx-text"}," ",h("div",{},h("h3",{"class":"ft-title"},"Competition Management"),h("p",{"class":"ft-tags"},"Leagues \u00b7 Seasons \u00b7 Divisions \u00b7 Teams \u00b7 Brackets"),h("p",{"class":"ft-desc"},"Build and manage your entire competition in one place. From setting up leagues and seasons to organizing teams and brackets, we've made running your league easier than ever."))," ")," ")," ",h("article",{"class":"fx"}," ",h("div",{"class":"fx-screen"}," ",h("video",{"class":"fx-vid","src":"media/feature-registration.mp4","poster":"media/feature-registration-poster.jpg","preload":"auto","ref":L(sc,"ft.v1"),"aria-label":"Registration & Payments demo"})," ",h("span",{"class":"ft-sheen","aria-hidden":"true","style":"animation-delay: -1.7s"})," ")," ",h("div",{"class":"fx-text"}," ",h("div",{},h("h3",{"class":"ft-title"},"Registration & Payments"),h("p",{"class":"ft-tags"},"Registration \u00b7 Waivers \u00b7 Payments \u00b7 Documents"),h("p",{"class":"ft-desc"},"Simplify registration for everyone. Collect payments, manage player sign-ups, and organize waivers and documents, all in one seamless experience."))," ")," ")," ",h("article",{"class":"fx"}," ",h("div",{"class":"fx-screen"}," ",h("video",{"class":"fx-vid","src":"media/feature-scores-stats.mp4","poster":"media/feature-scores-stats-poster.jpg","preload":"auto","ref":L(sc,"ft.v2"),"aria-label":"Scores, Stats & Player Profiles demo"})," ",h("span",{"class":"ft-sheen","aria-hidden":"true","style":"animation-delay: -3.4s"})," ")," ",h("div",{"class":"fx-text"}," ",h("div",{},h("h3",{"class":"ft-title"},"Scores, Stats & Player Profiles"),h("p",{"class":"ft-tags"},"Live Scores \u00b7 Stats \u00b7 Player Profiles \u00b7 Standings \u00b7 Awards"),h("p",{"class":"ft-desc"},"Bring your league to life with live scores, player stats, standings, and awards. Give athletes recognition and fans more reasons to follow every game."))," ")," ")," ",h("article",{"class":"fx"}," ",h("div",{"class":"fx-screen"}," ",h("video",{"class":"fx-vid","src":"media/feature-business-tools.mp4","poster":"media/feature-business-tools-poster.jpg","preload":"auto","ref":L(sc,"ft.v3"),"aria-label":"Business & Communication Tools demo"})," ",h("span",{"class":"ft-sheen","aria-hidden":"true","style":"animation-delay: -5.1s"})," ")," ",h("div",{"class":"fx-text"}," ",h("div",{},h("h3",{"class":"ft-title"},"Business & Communication Tools"),h("p",{"class":"ft-tags"},"Dashboard \u00b7 SMS \u00b7 Email \u00b7 Website Management"),h("p",{"class":"ft-desc"},"Everything you need to run and grow your organization. Track revenue, communicate with your community, and manage your website, all from one connected platform."))," ")," ")," ")," ",h("div",{"class":"fx-more"},h("a",{"class":"btn btn-white","href":"platform.html"},h("span",{},"See More ",h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))))," ")," ")," ")," "," ",h("section",{"id":"sports","class":"sports-showcase","aria-labelledby":"sports-title"}," ",h("div",{"class":"wrap"}," ",h("h2",{"class":"h1","id":"sports-title"},"Find your sport.")," ",h("ul",{"class":"sport-grid"}," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Basketball")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Football (American)")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Flag Football ",h("span",{"class":"nw"},"(7-on-7)"))," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Baseball")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Softball")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Soccer")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Volleyball")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Hockey")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Golf")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Tennis")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Pickleball")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Jet Ski")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Motocross")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Boat Racing")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Track & Running")," ",h("li",{},h("span",{"class":"sport-sl","aria-hidden":"true"},"/"),"Marathon")," ")," ",h("div",{"class":"sport-foot"}," ",h("p",{"class":"sport-note"},"Competition tools and workflows vary by sport.")," ",h("a",{"class":"btn btn-red","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started ",h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ")," ")," ")," "," ",h("section",{"id":"pricing","class":"sec"}," ",h("div",{"class":"fz"}," ",h("div",{"class":"wrap fz-inner"}," ",h("div",{"class":"fz-copy"}," ",h("p",{"class":"eyebrow fz-eb"},"Pricing")," ",h("h2",{"class":"fz-h"},h("em",{"class":"hl"},"Free")," to start.")," ",h("p",{"class":"fz-sub"},"Create your league, run the season, and grow the brand from one centralized hub.")," ",h("div",{"class":"fz-ctas"},h("a",{"class":"btn btn-red fz-cta","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started ",h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))),h("a",{"class":"btn btn-white fz-cta","href":"pricing.html"},h("span",{},"See Pricing")))," ")," ",h("div",{"class":"jb","role":"region","aria-label":"Live scoreboard: sample league games"}," ",h("div",{"class":"jb-face"}," ",h("div",{"class":"jb-stage"}," ",(L(sc,"sbBoards")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["b"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("div",{"class":L(sc,"b.cls"),"aria-hidden":L(sc,"b.hidden")}," ",h("div",{"class":"jb-row"},h("span",{"class":"jb-lab"},S(L(sc,"b.sport"))),h("span",{"class":"jb-live"},h("span",{"class":"dot"}),"Live"))," ",h("div",{"class":"jb-league"},S(L(sc,"b.league")))," ",h("div",{"class":"jb-team"},h("span",{"class":"jb-tn"},S(L(sc,"b.home"))),h("span",{"class":L(sc,"b.hCls")},S(L(sc,"b.hs"))))," ",h("div",{"class":"jb-team"},h("span",{"class":"jb-tn"},S(L(sc,"b.away"))),h("span",{"class":L(sc,"b.aCls")},S(L(sc,"b.as"))))," ",h("div",{"class":"jb-row jb-foot"},h("span",{},S(L(sc,"b.period"))),h("span",{"class":"jb-clock"},S(L(sc,"b.clock"))))," ")," "];})(sc2);})," ")," ",h("div",{"class":"jb-dots"}," ",(L(sc,"sbDots")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["d"]=__it;sc2.$index=__i;return (function(sc){return [h("button",{"class":L(sc,"d.cls"),"type":"button","aria-label":L(sc,"d.label"),"aria-pressed":L(sc,"d.on"),"onClick":L(sc,"d.go")})];})(sc2);})," ")," ")," ")," ")," ")," ")," "," ",h("section",{"class":"wrap sec"}," ",h("div",{"class":"faq"}," ",h("div",{"class":"faq-card"}," ",h("div",{}," ",h("p",{"class":"eyebrow"},"Before you start")," ",h("h2",{"class":"h1"},"Questions organizers ask.")," ",h("span",{"class":"speed","aria-hidden":"true"})," ")," ")," ",h("div",{}," ",h("div",{"class":L(sc,"faq.c0")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o0"),"onClick":L(sc,"faq.t0")},h("span",{"class":"jersey"},"01"),h("span",{"class":"h3"},"What sports do you support?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o0") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[List the sports Corner League OS supports, for example basketball, soccer, baseball, flag football and volleyball.]"))] : null))," ",h("div",{"class":L(sc,"faq.c1")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o1"),"onClick":L(sc,"faq.t1")},h("span",{"class":"jersey"},"02"),h("span",{"class":"h3"},"Can I bring in my existing roster and schedule without having to manually input it?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o1") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[Yes or no, and how: for example, upload a spreadsheet or CSV of players and games.]"))] : null))," ",h("div",{"class":L(sc,"faq.c2")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o2"),"onClick":L(sc,"faq.t2")},h("span",{"class":"jersey"},"03"),h("span",{"class":"h3"},"Do I need to setup payments if my league is free or if I use another platform?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o2") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[Confirm whether payments are optional, for example: No. Payments are optional, so free leagues and leagues that collect fees elsewhere can skip that step.]"))] : null))," ",h("div",{"class":L(sc,"faq.c3")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o3"),"onClick":L(sc,"faq.t3")},h("span",{"class":"jersey"},"04"),h("span",{"class":"h3"},"Can my coaches, officials, and staff have their own account under my league?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o3") ? [h("p",{"class":"qa body"},"Yes. They accept your invitation and sign in with their own account. Their access is tied to your league and the seasons you assign, and they never create an organization of their own.")] : null))," ",h("div",{"class":L(sc,"faq.c4")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o4"),"onClick":L(sc,"faq.t4")},h("span",{"class":"jersey"},"05"),h("span",{"class":"h3"},"Do you have a mobile app?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o4") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[Yes or no. If no app yet, say how it works on a phone, for example in the mobile browser.]"))] : null))," ",h("div",{"class":L(sc,"faq.c5")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o5"),"onClick":L(sc,"faq.t5")},h("span",{"class":"jersey"},"06"),h("span",{"class":"h3"},"Can I connect our social media channels?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o5") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[Yes or no, and which channels.]"))] : null))," ")," ")," ")," "," ",h("section",{"class":"wrap sec"}," ",h("div",{"class":"final"}," ",h("div",{"class":"live-play live-play-closing-left","aria-hidden":"true"},h("svg",{"viewBox":"0 0 250 160","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","focusable":"false"},h("defs",{},h("mask",{"id":"lp-mask-1","maskunits":"userSpaceOnUse","x":"-30","y":"-30","width":"310","height":"220"},h("path",{"class":"lp-draw","stroke":"#ffffff","stroke-width":"14","pathlength":"1","d":"M30 40C70 140 150 20 214 110"}))),h("path",{"stroke-dasharray":"4 7","mask":"url(#lp-mask-1)","d":"M30 40C70 140 150 20 214 110"}),h("g",{"transform":"translate(214 110) rotate(50)"},h("path",{"class":"lp-arrow","d":"M-10 -5L0 0L-10 5"})),h("circle",{"class":"lp-mark","style":"animation-delay:0s","cx":"30","cy":"40","r":"9"}),h("circle",{"class":"lp-mark","style":"animation-delay:0.5s","cx":"110","cy":"130","r":"9"}),h("path",{"class":"lp-mark","style":"animation-delay:1s","d":"M163 23l14 14M177 23l-14 14"})))," ",h("div",{"class":"live-play live-play-closing-right","aria-hidden":"true"},h("svg",{"viewBox":"0 0 250 160","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","focusable":"false"},h("defs",{},h("mask",{"id":"lp-mask-2","maskunits":"userSpaceOnUse","x":"-30","y":"-30","width":"310","height":"220"},h("path",{"class":"lp-draw","stroke":"#ffffff","stroke-width":"14","pathlength":"1","d":"M220 30C170 120 90 10 34 120"}))),h("path",{"stroke-dasharray":"4 7","mask":"url(#lp-mask-2)","d":"M220 30C170 120 90 10 34 120"}),h("g",{"transform":"translate(34 120) rotate(120)"},h("path",{"class":"lp-arrow","d":"M-10 -5L0 0L-10 5"})),h("path",{"class":"lp-mark","style":"animation-delay:0s","d":"M213 23l14 14M227 23l-14 14"}),h("circle",{"class":"lp-mark","style":"animation-delay:0.5s","cx":"120","cy":"140","r":"9"}),h("circle",{"class":"lp-mark","style":"animation-delay:1s","cx":"60","cy":"30","r":"9"})))," ",h("p",{"class":"eyebrow"},"IT STARTS HERE")," ",h("h2",{"class":"final-h"},"Your next season,",h("br",{}),"ran like a Pro")," ",h("div",{"style":"margin-top: 40px"},h("a",{"class":"btn btn-red","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started")))," ",h("a",{"class":"slink","href":"https://admin.cornerleague.com/sign-in"},"Already part of a league? Sign in \u2192")," ")," ")," ",h("footer",{"class":"ftr official-footer"}," ",h("div",{"class":"wrap"}," ",h("div",{"class":"footer-top"}," ",h("a",{"class":"official-brand","href":"#top","aria-label":"Corner League OS, back to top"},h("img",{"src":"media/official-logo.webp","alt":"Corner League OS","width":"216","height":"72"}))," ",h("nav",{"class":"flinks","aria-label":"Footer"}," ",h("a",{"href":"#top"},"Home")," ",h("a",{"href":"platform.html"},"Platform")," ",h("a",{"href":"#how"},"How it works")," ",h("a",{"href":"pricing.html"},"Pricing")," ",h("a",{"href":"https://admin.cornerleague.com/contact-sales"},"Contact sales")," ",h("a",{"href":"https://admin.cornerleague.com/sign-in"},"Sign in")," ",h("a",{"href":"https://www.cornerleague.com"},"Visit cornerleague.com")," ")," ")," ",h("div",{"class":"footer-bottom"}," ",h("span",{"class":"fb-tag"},"The work behind the sport.")," ",h("span",{"class":"fb-line"},"Corner League OS \u00b7 Built for the people behind every season.")," ",h("button",{"class":"fb-motion","type":"button","aria-pressed":L(sc,"motionOff"),"onClick":L(sc,"toggleMotion")},S(L(sc,"motionLabel")))," ")," ")," ")," "); }
  class DCLogic extends preact.Component {
    render() { return template(this.renderVals()); }
  }
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const reduceMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.state = { tab: 'draft', picks: [], clock: 45, menuOpen: false, faqOpen: 0, rosterTeam: 0, confirmed: {}, videoPaused: !!reduceMotion, pbIn: [false, false, false, false, false, false], pbSeen: false, motionOff: false, ftIdx: 0, sbIdx: 0, sbSec: 0, sb: this.sbInit(), wideHero: typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(min-width: 1440px)').matches : true, stackHero: typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(max-width: 991px)').matches : false };
    this.ftV = []; this.ftF = [];
    this.ftVR = [0, 1, 2, 3].map((i) => (el) => this.ftAttachV(i, el));
    this.ftRootR = (el) => this.ftAttachRoot(el);
    this.videoRef = (el) => {
      if (!el || el === this.vid) return;
      this.vid = el;
      this.keepPlaying(el);
    };

  }
  teams() {
    return [
      { name: 'Raptors', coach: 'Coach D. Ellis', need: 'PG' },
      { name: 'Comets', coach: 'Coach R. Ito', need: 'C' },
      { name: 'Ironworks', coach: 'Coach M. Ruiz', need: 'SF' },
      { name: 'Night Owls', coach: 'Coach T. Banks', need: 'SG' }
    ];
  }
  players() {
    return [
      { id: 'p1', name: 'Dre Lawson', pos: 'PG', ppg: '18.4' },
      { id: 'p2', name: 'Marcus Hale', pos: 'C', ppg: '16.9' },
      { id: 'p3', name: 'Tomás Rivera', pos: 'SF', ppg: '15.7' },
      { id: 'p4', name: 'Jalen Brooks', pos: 'SG', ppg: '15.1' },
      { id: 'p5', name: 'Kofi Mensah', pos: 'PF', ppg: '14.6' },
      { id: 'p6', name: 'Evan Cho', pos: 'PG', ppg: '13.8' },
      { id: 'p7', name: 'Sam Okafor', pos: 'C', ppg: '13.2' },
      { id: 'p8', name: 'Luis Ortega', pos: 'SG', ppg: '12.5' },
      { id: 'p9', name: 'Nate Pruitt', pos: 'SF', ppg: '11.9' },
      { id: 'p10', name: 'Ray Delgado', pos: 'PF', ppg: '11.4' },
      { id: 'p11', name: 'Theo Grant', pos: 'PG', ppg: '10.8' },
      { id: 'p12', name: 'Ari Walsh', pos: 'SF', ppg: '10.2' },
      { id: 'p13', name: 'Malik Reyes', pos: 'PF', ppg: '9.9' },
      { id: 'p14', name: 'Owen Park', pos: 'SG', ppg: '9.4' },
      { id: 'p15', name: 'Cal Bennett', pos: 'C', ppg: '8.8' },
      { id: 'p16', name: 'Jonah Fisk', pos: 'PG', ppg: '8.1' }
    ];
  }
  teamFor(n) {
    const r = Math.floor(n / 4), i = n % 4;
    return r % 2 === 0 ? i : 3 - i;
  }
  pbRun(target) {
    (this.pbTimers || []).forEach((t) => clearTimeout(t));
    this.pbTimers = [];
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { this.setState({ pbIn: [0, 1, 2, 3, 4, 5].map(() => target) }); return; }
    let step = 0;
    this.state.pbIn.forEach((v, i) => {
      if (v === target) return;
      this.pbTimers.push(setTimeout(() => {
        const next = this.state.pbIn.slice();
        next[i] = target;
        this.setState({ pbIn: next });
      }, step * 190));
      step += 1;
    });
  }
  sbInit() {
    return [
      { sport: 'Basketball', league: 'Westside Rec Basketball', home: 'Harbor Hawks', away: 'Eastview Comets', h: 48, a: 45, period: '3rd Quarter', t: 252, dir: -1, rate: 0.3, inc: [2, 2, 3, 1] },
      { sport: 'Soccer', league: 'Metro Youth Soccer · U14', home: 'River City FC', away: 'Northgate United', h: 2, a: 1, period: '2nd Half', t: 4020, dir: 1, rate: 0.03, inc: [1] },
      { sport: 'Baseball', league: 'Sunday Slow-Pitch League', home: 'Bombers', away: 'Riverdogs', h: 5, a: 4, period: 'Top 6th', clockTxt: '1 Out · 2 On', dir: 0, rate: 0.06, inc: [1, 1, 2] },
      { sport: 'Flag Football', league: 'Friday Night Flag', home: 'Blitz', away: 'Gridlock', h: 21, a: 14, period: '2nd Quarter', t: 400, dir: -1, rate: 0.05, inc: [6, 7, 7] },
      { sport: 'Volleyball', league: 'Coastal Co-ed Volleyball', home: 'Spikers', away: 'Net Gains', h: 18, a: 16, period: 'Set 3', clockTxt: 'Sets 1–1', dir: 0, rate: 0.45, inc: [1] },
      { sport: 'Hockey', league: 'Lakeside Adult Hockey', home: 'Ice Kings', away: 'Puck Dynasty', h: 3, a: 2, period: '3rd Period', t: 558, dir: -1, rate: 0.03, inc: [1] }
    ];
  }
  sbTick() {
    const s = this.state;
    if (!s.sb) return;
    const i = s.sbIdx;
    const sb = s.sb.map((b) => Object.assign({}, b, { hb: false, ab: false }));
    const b = sb[i];
    if (b.dir === -1) b.t = b.t > 1 ? b.t - 1 : (b.dir === -1 ? 720 : 0);
    else if (b.dir === 1) b.t += 1;
    if (Math.random() < b.rate) {
      const pts = b.inc[Math.floor(Math.random() * b.inc.length)];
      if (Math.random() < 0.5) { b.h += pts; b.hb = true; } else { b.a += pts; b.ab = true; }
    }
    let sec = s.sbSec + 1;
    let idx = i;
    if (sec >= 6) { sec = 0; idx = (i + 1) % sb.length; }
    this.setState({ sb: sb, sbSec: sec, sbIdx: idx });
  }
  // every video: muted, looping, always playing; restarts itself if the browser pauses it
  keepPlaying(el) {
    if (!el) return;
    this.allVids = (this.allVids || []).filter((v) => v && v.isConnected !== false && v !== el).concat([el]);
    el.muted = true; el.defaultMuted = true; el.loop = true; el.playsInline = true; el.autoplay = true; el.controls = false;
    el.setAttribute('muted', ''); el.setAttribute('playsinline', ''); el.setAttribute('loop', ''); el.setAttribute('autoplay', '');
    if (!el.__keep) {
      el.__keep = true;
      const go = () => { if (el.paused) { const p = el.play(); if (p && p.catch) p.catch(() => {}); } };
      el.addEventListener('pause', () => { setTimeout(go, 120); });
      el.addEventListener('ended', () => { el.currentTime = 0; go(); });
      el.addEventListener('canplay', go);
      el.addEventListener('stalled', () => { setTimeout(go, 600); });
    }
    const p = el.play(); if (p && p.catch) p.catch(() => {});
  }
  playAll() {
    (this.allVids || []).forEach((el) => { if (el && el.paused) { const p = el.play(); if (p && p.catch) p.catch(() => {}); } });
  }
  ftReduce() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  ftAttachV(i, el) {
    if (!el || this.ftV[i] === el) return;
    this.ftV[i] = el;
    this.keepPlaying(el);
  }
  ftAttachRoot(el) {
    if (!el || el === this.ftEl) return;
    this.ftEl = el;
    if (typeof IntersectionObserver === 'undefined') { this.ftVisible = true; this.ftSync(); return; }
    this.ftObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { this.ftVisible = e.isIntersecting; this.ftSync(); });
    }, { threshold: 0.1 });
    this.ftObs.observe(el);
  }
  ftSync() {
    this.playAll();
  }
  pbTick() {
    if (!this.pbAutoRan || !this.pbNextAt || Date.now() < this.pbNextAt) return;
    const count = this.state.pbIn.filter(Boolean).length;
    const target = count < 6;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { if (target) this.pbRun(true); this.pbNextAt = 0; return; }
    this.pbRun(target);
    this.pbNextAt = Date.now() + (target ? 6500 : 3600);
  }
  pbAttach(el) {
    if (!el || el === this.pbEl) return;
    this.pbEl = el;
    if (typeof IntersectionObserver === 'undefined') { this.setState({ pbSeen: true }); return; }
    this.pbObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting || this.pbAutoRan) return;
        this.pbAutoRan = true;
        this.setState({ pbSeen: true });
        this.pbNextAt = Date.now() + 1500;
      });
    }, { threshold: 0.45 });
    this.pbObs.observe(el);
  }
  setMenu(open) {
    this.setState({ menuOpen: open });
    try { document.documentElement.style.overflow = open ? 'hidden' : ''; } catch (e) {}
  }
  rvSetup() {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.querySelector('.cl');
    if (!root) return;
    const kids = Array.prototype.slice.call(root.children);
    const secs = kids.filter((el) => (el.tagName === 'SECTION' || el.tagName === 'FOOTER') && el.id !== 'top' && el.id !== 'sports' && !el.classList.contains('cs'));
    const vh = window.innerHeight || 800;
    const plain = (el) => {
      const cs = window.getComputedStyle(el);
      return (cs.position === 'static' || cs.position === 'relative') && cs.transform === 'none' && cs.opacity === '1' && (cs.animationName === 'none' || !cs.animationName) && cs.display !== 'none';
    };
    this.rvGroups = [];
    secs.forEach((sec) => {
      // Already on screen when the page opens: leave it alone, no flash.
      if (sec.getBoundingClientRect().top < vh * 0.9) return;
      let parts = Array.prototype.slice.call(sec.children).filter(plain);
      if (parts.length < 2 || parts.length > 5) parts = [sec];
      parts.forEach((p, i) => { p.setAttribute('data-rv', '0'); p.style.transitionDelay = parts.length > 1 ? (i * 0.14).toFixed(2) + 's' : ''; });
      sec.__rv = parts;
      this.rvGroups.push(sec);
    });
    if (!this.rvGroups.length) return;
    const reveal = (sec) => {
      if (sec.__rvDone) return;
      sec.__rvDone = true;
      if (this.rvObs) this.rvObs.unobserve(sec);
      (sec.__rv || []).forEach((p, i) => {
        p.setAttribute('data-rv', '1');
        setTimeout(() => { p.removeAttribute('data-rv'); p.style.transitionDelay = ''; }, 1700 + i * 140);
      });
    };
    this.rvObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) reveal(en.target); });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    this.rvGroups.forEach((sec) => this.rvObs.observe(sec));
    // The last section can sit inside the bottom margin at the very end of the page; reveal it there.
    this.rvEnd = () => {
      const de = document.documentElement;
      if (window.innerHeight + (window.scrollY || de.scrollTop || 0) >= de.scrollHeight - 8) this.rvGroups.forEach((sec) => { if (sec.getBoundingClientRect().top < window.innerHeight) reveal(sec); });
    };
    window.addEventListener('scroll', this.rvEnd, { passive: true });
  }
  componentDidMount() {
    this.rvSetup();
    this.onHdrScroll = () => { const y = window.scrollY || document.documentElement.scrollTop || 0; const on = y > 40; if (on !== !!this.state.scrolled) this.setState({ scrolled: on }); };
    window.addEventListener('scroll', this.onHdrScroll, { passive: true });
    this.onHdrScroll();
    this.onMenuKey = (e) => { if (e.key === 'Escape' && this.state.menuOpen) this.setMenu(false); };
    window.addEventListener('keydown', this.onMenuKey);
    this.timer = setInterval(() => { this.tick(); this.playAll(); }, 1000);
    this.onWake = () => this.playAll();
    ['visibilitychange', 'pointerdown', 'touchstart', 'keydown', 'scroll'].forEach((ev) => document.addEventListener(ev, this.onWake, { passive: true }));
    if (window.matchMedia) {
      this.wideMq = window.matchMedia('(min-width: 1440px)');
      this.onWide = (e) => this.setState({ wideHero: e.matches });
      if (this.wideMq.addEventListener) this.wideMq.addEventListener('change', this.onWide);
      else if (this.wideMq.addListener) this.wideMq.addListener(this.onWide);
      if (this.wideMq.matches !== this.state.wideHero) this.setState({ wideHero: this.wideMq.matches });
      this.stackMq = window.matchMedia('(max-width: 991px)');
      this.onStack = (e) => this.setState({ stackHero: e.matches });
      if (this.stackMq.addEventListener) this.stackMq.addEventListener('change', this.onStack);
      else if (this.stackMq.addListener) this.stackMq.addListener(this.onStack);
      if (this.stackMq.matches !== this.state.stackHero) this.setState({ stackHero: this.stackMq.matches });
    }
  }
  componentWillUnmount() {
    if (this.rvObs) this.rvObs.disconnect();
    if (this.rvEnd) window.removeEventListener('scroll', this.rvEnd);
    if (this.onHdrScroll) window.removeEventListener('scroll', this.onHdrScroll);
    if (this.onMenuKey) window.removeEventListener('keydown', this.onMenuKey);
    if (this.onWake) ['visibilitychange', 'pointerdown', 'touchstart', 'keydown', 'scroll'].forEach((ev) => document.removeEventListener(ev, this.onWake));
    if (this.ftObs) this.ftObs.disconnect();
    (this.pbTimers || []).forEach((t) => clearTimeout(t));
    if (this.pbObs) this.pbObs.disconnect();
    clearInterval(this.timer);
    if (this.wideMq) {
      if (this.wideMq.removeEventListener) this.wideMq.removeEventListener('change', this.onWide);
      else if (this.wideMq.removeListener) this.wideMq.removeListener(this.onWide);
    }
    if (this.stackMq) {
      if (this.stackMq.removeEventListener) this.stackMq.removeEventListener('change', this.onStack);
      else if (this.stackMq.removeListener) this.stackMq.removeListener(this.onStack);
    }
  }
  tick() {
    this.pbTick();
    this.sbTick();
    const s = this.state;
    if (s.picks.length >= 12) return;
    if (s.clock <= 1) { this.autoPick(); return; }
    this.setState({ clock: s.clock - 1 });
  }
  availableFor(picks) {
    const taken = {};
    picks.forEach((p) => { taken[p.pid] = true; });
    return this.players().filter((p) => !taken[p.id]);
  }
  draft(pid) {
    const s = this.state;
    if (s.picks.length >= 12) return;
    if (s.picks.some((p) => p.pid === pid)) return;
    const t = this.teamFor(s.picks.length);
    this.setState({ picks: s.picks.concat([{ pid: pid, t: t }]), clock: 45 });
  }
  autoPick() {
    const s = this.state;
    const need = this.teams()[this.teamFor(s.picks.length)].need;
    const av = this.availableFor(s.picks);
    if (!av.length) return;
    const pick = av.find((p) => p.pos === need) || av[0];
    this.draft(pick.id);
  }
  renderVals() {
    const s = this.state;
    const teams = this.teams();
    const players = this.players();
    const byId = {};
    players.forEach((p) => { byId[p.id] = p; });
    const pad = (v) => (v < 10 ? '0' : '') + v;
    const initials = (name) => name.split(' ').map((w) => w[0]).join('');
    const n = s.picks.length;
    const done = n >= 12;
    const round = done ? 3 : Math.floor(n / 4) + 1;
    const pickInRound = done ? 4 : (n % 4) + 1;
    const cur = teams[this.teamFor(Math.min(n, 11))];
    const clockText = done ? '00:00' : '00:' + pad(s.clock);

    const available = this.availableFor(s.picks).map((p) => ({
      id: p.id, name: p.name, pos: p.pos, ppg: p.ppg,
      meta: p.pos + ' · ' + p.ppg + ' PPG last season',
      mono: initials(p.name),
      label: 'Draft ' + p.name,
      draft: () => this.draft(p.id)
    }));

    const boardRows = [];
    for (let r = 0; r < 3; r++) {
      const cells = [];
      for (let t = 0; t < 4; t++) {
        const slot = r % 2 === 0 ? t : 3 - t;
        const idx = r * 4 + slot;
        const pk = s.picks[idx];
        let cls = 'cell', name = '—', sub = '';
        if (pk) { const pl = byId[pk.pid]; cls = 'cell filled'; name = pl.name; sub = pl.pos; }
        else if (idx === n && !done) { cls = 'cell now'; name = 'On the clock'; sub = clockText; }
        cells.push({ cls: cls, code: (r + 1) + '.' + pad(slot + 1), name: name, sub: sub });
      }
      boardRows.push({ label: 'R' + (r + 1), cells: cells });
    }

    let lastPick = 'No picks yet. Draft a player to start the board.';
    if (n > 0) {
      const lp = s.picks[n - 1];
      const pl = byId[lp.pid];
      lastPick = teams[lp.t].name + ' took ' + pl.name + ', ' + pl.pos + '.';
    }
    const upNext = [];
    for (let k = 1; k <= 3; k++) {
      const idx = n + k;
      if (idx < 12) upNext.push({ code: (Math.floor(idx / 4) + 1) + '.' + pad((idx % 4) + 1), team: teams[this.teamFor(idx)].name });
    }

    const tabDefs = [['draft', 'Live draft'], ['schedule', 'Season schedule'], ['roster', 'Team roster'], ['officials', 'Officials']];
    const tabs = tabDefs.map((d) => ({
      label: d[1], selected: s.tab === d[0], cls: s.tab === d[0] ? 'tab on' : 'tab',
      select: () => this.setState({ tab: d[0] })
    }));

    const rt = s.rosterTeam;
    const rosterPills = teams.map((t, i) => ({ name: t.name, on: i === rt, cls: i === rt ? 'pill on' : 'pill', select: () => this.setState({ rosterTeam: i }) }));
    const teamPicks = [];
    s.picks.forEach((p, idx) => { if (p.t === rt) teamPicks.push({ p: p, idx: idx }); });
    const rosterSlots = [];
    for (let r = 0; r < 3; r++) {
      const tp = teamPicks[r];
      if (tp) {
        const pl = byId[tp.p.pid];
        rosterSlots.push({ cls: 'rslot', name: pl.name, meta: pl.pos + ' · ' + pl.ppg + ' PPG', code: 'R' + (Math.floor(tp.idx / 4) + 1) });
      } else {
        rosterSlots.push({ cls: 'rslot open', name: 'Open slot', meta: 'Fills in round ' + (r + 1), code: 'R' + (r + 1) });
      }
    }

    const schedule = [
      { day: 'Sat 9:00 AM', court: 'Court 1', matchup: 'Raptors vs Comets', status: 'Final', crew: 'J. Moreno, K. Patel', score: '54–49' },
      { day: 'Sat 10:30 AM', court: 'Court 2', matchup: 'Ironworks vs Night Owls', status: 'Live · Q3', crew: 'A. Brandt, L. Osei', score: '38–41' },
      { day: 'Sun 1:00 PM', court: 'Court 1', matchup: 'Comets vs Ironworks', status: 'Scheduled', crew: 'J. Moreno, L. Osei', score: '—' },
      { day: 'Sun 2:30 PM', court: 'Court 2', matchup: 'Night Owls vs Raptors', status: 'Scheduled', crew: 'K. Patel, A. Brandt', score: '—' }
    ];
    const offDefs = [
      { id: 'g3', game: 'Comets vs Ironworks', when: 'Sun 1:00 PM · Court 1', crew: 'Crew: J. Moreno (R), L. Osei (U1)' },
      { id: 'g4', game: 'Night Owls vs Raptors', when: 'Sun 2:30 PM · Court 2', crew: 'Crew: K. Patel (R), A. Brandt (U1)' },
      { id: 'g5', game: 'Raptors vs Ironworks', when: 'Sat 9:00 AM · Court 1', crew: 'Crew: L. Osei (R), J. Moreno (U1)' }
    ];
    const officials = offDefs.map((o) => ({
      game: o.game, when: o.when, crew: o.crew,
      confirmed: !!s.confirmed[o.id], pending: !s.confirmed[o.id],
      confirm: () => { const c = Object.assign({}, this.state.confirmed); c[o.id] = true; this.setState({ confirmed: c }); }
    }));

    const faq = {};
    for (let i = 0; i < 6; i++) {
      const open = s.faqOpen === i;
      faq['o' + i] = open;
      faq['c' + i] = open ? 'qrow slant-l open' : 'qrow slant-l';
      faq['t' + i] = () => this.setState({ faqOpen: this.state.faqOpen === i ? -1 : i });
    }

    const words = ['Registration', 'Payments', 'Live drafts', 'Schedules', 'Officials', 'Scores', 'Stats', 'Email/SMS Updates', 'Media/Content', 'Documents'];
    const theme = this.props.theme ?? 'Light';
    const hl = this.props.highlightPlaceholders ?? true;
    let rootClass = 'cl';
    if (theme === 'Stadium dark') rootClass += ' dark';
    if (hl) rootClass += ' show-tbd';
    if (s.motionOff) rootClass += ' still';
    if (s.menuOpen) rootClass += ' menu-open';
    if (s.scrolled) rootClass += ' scrolled';

    return {
      rootClass: rootClass,
      ft: { root: this.ftRootR, v0: this.ftVR[0], v1: this.ftVR[1], v2: this.ftVR[2], v3: this.ftVR[3] },
      sbBoards: (s.sb || []).map((b, idx) => {
        const pad2 = (v) => (v < 10 ? '0' : '') + v;
        let clock = b.clockTxt || '';
        if (b.dir === -1) clock = Math.floor(b.t / 60) + ':' + pad2(b.t % 60);
        if (b.dir === 1) clock = Math.floor(b.t / 60) + "'";
        return {
          cls: 'jb-board' + (idx === s.sbIdx ? ' on' : ''),
          hidden: idx !== s.sbIdx,
          sport: b.sport, league: b.league, home: b.home, away: b.away,
          hs: String(b.h), as: String(b.a),
          hCls: 'jb-sc' + (b.h >= b.a ? ' lead' : '') + (b.hb ? ' bump' : ''),
          aCls: 'jb-sc' + (b.a >= b.h ? ' lead' : '') + (b.ab ? ' bump' : ''),
          period: b.period, clock: clock
        };
      }),
      sbDots: (s.sb || []).map((b, idx) => ({
        cls: 'jb-dot' + (idx === s.sbIdx ? ' on' : ''),
        on: idx === s.sbIdx,
        label: 'Show ' + b.sport + ' scoreboard',
        go: () => this.setState({ sbIdx: idx, sbSec: -6 })
      })),
      pbRef: this.pbRefFn || (this.pbRefFn = (el) => this.pbAttach(el)),
      pb: (() => {
        const ins = s.pbIn || [];
        const count = ins.filter(Boolean).length;
        const left = 6 - count;
        const o = {
          all: count === 6, none: count === 0,
          stageCls: 'pb-stage' + (s.pbSeen ? ' seen' : '') + (count === 6 ? ' all' : ''),
          offCls: 'pb-seg' + (count === 6 ? '' : ' on'),
          onCls: 'pb-seg' + (count === 6 ? ' on' : ''),
          num: left === 0 ? '1' : String(left),
          label: left <= 1 ? 'place' : 'places',
          note: left === 0 ? '1 login' : left + (left === 1 ? ' login' : ' logins'),
          scatter: () => { this.pbNextAt = Date.now() + 9000; this.pbRun(false); },
          merge: () => { this.pbNextAt = Date.now() + 9000; this.pbRun(true); }
        };
        for (let i = 0; i < 6; i++) {
          o['i' + i] = !!ins[i];
          o['c' + i] = 'pc c' + (i + 1) + (ins[i] ? ' in' : '');
          o['t' + i] = () => {
            this.pbNextAt = Date.now() + 9000;
            (this.pbTimers || []).forEach((t) => clearTimeout(t));
            const next = this.state.pbIn.slice();
            next[i] = !next[i];
            this.setState({ pbIn: next, pbSeen: true });
          };
        }
        return o;
      })(),
      videoRef: this.videoRef,
      wideHero: !!s.wideHero,
      desktopHero: !s.stackHero,
      stackHero: !!s.stackHero,

      showTicker: this.props.showTicker ?? true,
      ticker: words.map((w) => ({ w: w })),
      motionOff: !!s.motionOff,
      motionLabel: s.motionOff ? 'Play decorative motion' : 'Pause decorative motion',
      toggleMotion: () => this.setState({ motionOff: !this.state.motionOff }),
      menuOpen: s.menuOpen,
      mnavCls: s.menuOpen ? 'mn open' : 'mn',
      burgerCls: s.menuOpen ? 'burger open' : 'burger',
      menuClosed: !s.menuOpen,
      menuLabel: s.menuOpen ? 'Close menu' : 'Open menu',
      toggleMenu: () => this.setMenu(!this.state.menuOpen),
      closeMenu: () => this.setMenu(false),
      done: done,
      hasPlayers: !done,
      canDraft: !done,
      heroTeam: done ? 'Draft done' : cur.name,
      heroSub: done ? 'All 12 picks are in' : 'On the clock · Round ' + round + ' · Pick ' + pickInRound + ' of 4',
      heroPlayers: available.slice(0, 3),
      clockText: clockText,
      lastPick: lastPick,
      upNext: upNext,
      tabs: tabs,
      isDraft: s.tab === 'draft',
      isSchedule: s.tab === 'schedule',
      isRoster: s.tab === 'roster',
      isOfficials: s.tab === 'officials',
      draftHeading: done ? 'Draft complete.' : 'Round ' + round + ' is on the clock.',
      draftHint: done ? 'Every roster is set. Reset the preview to run it again.' : 'Pick a player to see the board update.',
      statusTeam: done ? 'Draft complete' : cur.name + ' are on the clock',
      statusRound: 'Round ' + round,
      statusPick: 'Pick ' + pickInRound + ' of 4',
      available: available,
      teams: teams,
      boardRows: boardRows,
      schedule: schedule,
      rosterTitle: teams[rt].name,
      rosterCoach: teams[rt].coach,
      rosterPills: rosterPills,
      rosterSlots: rosterSlots,
      officials: officials,
      faq: faq,
      reset: () => this.setState({ picks: [], clock: 45, confirmed: {}, rosterTeam: 0, tab: 'draft' })
    };
  }
}
  preact.render(h(Component, {"theme": "Light", "highlightPlaceholders": true, "showTicker": true}), document.getElementById("app"));
})();

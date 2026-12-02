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
  function template(sc) { return h("div",{"class":L(sc,"rootClass")}," "," ",h("header",{"class":"hdr"}," ",h("a",{"class":"official-brand","href":"#top","aria-label":"Corner League OS home"},h("img",{"src":"media/official-logo.webp","alt":"Corner League OS","width":"216","height":"72"}))," ",h("nav",{"class":"navbar","aria-label":"Primary"}," ",h("a",{"class":"navlink","href":"platform.html"},"Platform")," ",h("a",{"class":"navlink","href":"#pricing"},"Pricing")," ",h("a",{"class":"navlink","href":"https://admin.cornerleague.com/contact-sales"},"Contact Sales")," ",h("a",{"class":"navlink","href":"https://admin.cornerleague.com/sign-in"},"Sign in")," ",h("a",{"class":"btn btn-white nav-cta","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get started"))," ")," ",h("button",{"class":L(sc,"burgerCls"),"type":"button","aria-label":L(sc,"menuLabel"),"aria-expanded":L(sc,"menuOpen"),"aria-controls":"mobile-menu","onClick":L(sc,"toggleMenu")}," ",h("span",{"class":"bg-lines","aria-hidden":"true"},h("i",{}),h("i",{}),h("i",{}))," ")," ")," ",h("nav",{"class":L(sc,"mnavCls"),"id":"mobile-menu","aria-label":"Mobile","aria-hidden":L(sc,"menuClosed")}," ",h("a",{"class":"ml","style":"--i: 0","href":"platform.html"},"Platform")," ",h("a",{"class":"ml","style":"--i: 1","href":"#pricing","onClick":L(sc,"closeMenu")},"Pricing")," ",h("a",{"class":"ml","style":"--i: 2","href":"https://admin.cornerleague.com/contact-sales"},"Contact Sales")," ",h("a",{"class":"ml","style":"--i: 3","href":"https://admin.cornerleague.com/sign-in"},"Sign in")," ",h("a",{"class":"btn btn-red","style":"--i: 4","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Create your league"))," ")," "," ",h("section",{"id":"top","class":"hero"}," ",h("div",{"class":"hero-l","style":"position: relative"}," ",h("div",{}," ",h("p",{"class":"eyebrow hero-eb"},h("span",{"class":"mask"},h("span",{"class":"ln gt"},"League management software")))," ",h("h1",{"class":"h-hero"},h("span",{"class":"mask"},h("span",{"class":"ln","style":"animation-delay: 0.1s"},"Run your ",h("em",{"class":"hl"},"whole"))),h("span",{"class":"mask"},h("span",{"class":"ln","style":"animation-delay: 0.22s"},"league from")),h("span",{"class":"mask"},h("span",{"class":"ln","style":"animation-delay: 0.34s"},"one place.")))," ",h("p",{"class":"lead"},"Registration, payments, schedules, scores and stats, updates, live drafts; built for organizers who run adult or youth leagues. Replace the multiple websites, the group chats, and the payment apps.")," ",h("div",{"class":"cta-row"}," ",h("a",{"class":"btn btn-red","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started"))," ")," ")," ",h("div",{"class":"live-play live-play-hero","aria-hidden":"true"},h("svg",{"viewBox":"0 0 250 160","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","focusable":"false"},h("defs",{},h("mask",{"id":"lp-mask-0","maskunits":"userSpaceOnUse","x":"-30","y":"-30","width":"310","height":"220"},h("path",{"class":"lp-draw","stroke":"#ffffff","stroke-width":"14","pathlength":"1","d":"M24 118C80 22 132 150 208 46"}))),h("path",{"stroke-dasharray":"4 7","mask":"url(#lp-mask-0)","d":"M24 118C80 22 132 150 208 46"}),h("g",{"transform":"translate(208 46) rotate(-56)"},h("path",{"class":"lp-arrow","d":"M-10 -5L0 0L-10 5"})),h("circle",{"class":"lp-mark","style":"animation-delay:0s","cx":"24","cy":"118","r":"9"}),h("path",{"class":"lp-mark","style":"animation-delay:0.4s","d":"M85 29l14 14M99 29l-14 14"}),h("path",{"class":"lp-mark","style":"animation-delay:0.8s","d":"M153 121l14 14M167 121l-14 14"}),h("circle",{"class":"lp-mark","style":"animation-delay:1.2s","cx":"226","cy":"22","r":"9"})))," ")," ",h("div",{"class":"hero-r"}," ",(L(sc,"desktopHero") ? [" ",h("video",{"class":"hero-vid","src":"media/hero-desktop.mp4","poster":"media/hero-desktop-poster.jpg","preload":"auto","ref":L(sc,"videoRef"),"aria-label":"A montage of basketball, rugby, soccer, hockey, volleyball and baseball, with a coach drawing up a play."})," "] : null)," ",(L(sc,"stackHero") ? [" ",h("video",{"class":"hero-vid","src":"media/hero-mobile.mp4","poster":"media/hero-mobile-poster.jpg","preload":"auto","ref":L(sc,"videoRef"),"aria-label":"A montage of soccer, hockey, basketball, volleyball, rugby and track athletes in action."})," "] : null)," ")," ")," ",(L(sc,"showTicker") ? [" "] : null)," "," ",h("section",{"class":"wrap","style":"padding-top: clamp(56px, 5vw, 88px)"}," ",h("div",{"class":"center"}," ",h("p",{"class":"eyebrow"},"THE OLD WAY OF DOING THINGS")," ",h("h2",{"class":"h1","style":"max-width: 12em"},"Stop running your league in six different places")," ",h("span",{"class":"speed","aria-hidden":"true"})," ",h("p",{"class":"body","style":"max-width: 44em; margin-top: 30px; font-size: clamp(17px, 1.3vw, 20px)"},"Registration in a form builder. Fees in a payment gateway. The schedule in a spreadsheet. The draft on a whiteboard. Scores/Stats in a group chat. Every week ends with a night spent reconciling what should have been one system.")," ",h("div",{"class":"pb","ref":L(sc,"pbRef")}," ",h("div",{"class":"pb-bar"}," ",h("div",{"class":"pb-toggle","role":"group","aria-label":"Before and after"}," ",h("button",{"class":L(sc,"pb.offCls"),"type":"button","aria-pressed":L(sc,"pb.none"),"onClick":L(sc,"pb.scatter")},h("span",{},"Six places"))," ",h("button",{"class":L(sc,"pb.onCls"),"type":"button","aria-pressed":L(sc,"pb.all"),"onClick":L(sc,"pb.merge")},h("span",{},"One place"))," ")," ",h("span",{"class":"pb-hint"},"Tap a card to move it in.")," ")," ",h("div",{"class":L(sc,"pb.stageCls")}," ",h("div",{"class":"pb-ghost","aria-hidden":"true"},h("span",{"class":"pb-num"},S(L(sc,"pb.num"))),h("span",{"class":"pb-lab"},S(L(sc,"pb.label"))))," ",h("span",{"class":"pb-note","aria-hidden":"true"},S(L(sc,"pb.note")))," ",h("svg",{"class":"pb-deco d1","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M12 12l.9 1.9 2.1.3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 14.200l2.100-.3z"})),h("svg",{"class":"pb-deco d2","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M7 4h10v5a5 5 0 0 1-10 0z"}),h("path",{"d":"M7 6H4.5a2.8 2.8 0 0 0 2.9 4M17 6h2.5a2.8 2.8 0 0 1-2.9 4M12 14v4M9.5 18h5M8 21h8"})),h("svg",{"class":"pb-deco d3","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M12 12l.9 1.9 2.1.3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2L9 14.200l2.100-.3z"}))," ",h("svg",{"class":"pb-scribble","viewBox":"0 0 120 70","aria-hidden":"true"},h("path",{"d":"M4 52C30 60 62 50 86 28c8-7 14-13 22-18"}),h("path",{"d":"M90 8l19 1-5 19"}))," ",h("div",{"class":"pb-panel slant-r","aria-hidden":"true"},h("span",{"style":"display: flex; align-items: center; gap: 10px"},h("span",{"class":"logo-word"},"Corner League"),h("span",{"class":"logo-os"},"OS")),h("span",{"class":"mark-sub","style":"display: block; margin-top: 10px"},"One login. One season."),h("span",{"class":"pb-trophy"},h("svg",{"class":"pb-cup","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"1.6","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M7 4h10v5a5 5 0 0 1-10 0z"}),h("path",{"d":"M7 6H4.5a2.8 2.8 0 0 0 2.9 4M17 6h2.5a2.8 2.8 0 0 1-2.9 4M12 14v4M9.5 18h5M8 21h8"})),h("span",{"class":"pb-spark k1"}),h("span",{"class":"pb-spark k2"}),h("span",{"class":"pb-spark k3"})),h("div",{"class":"pb-slot","style":"--i: 0"}),h("div",{"class":"pb-slot","style":"--i: 1"}),h("div",{"class":"pb-slot","style":"--i: 2"}),h("div",{"class":"pb-slot","style":"--i: 3"}),h("div",{"class":"pb-slot","style":"--i: 4"}),h("div",{"class":"pb-slot","style":"--i: 5"}))," ",h("button",{"class":L(sc,"pb.c0"),"type":"button","aria-pressed":L(sc,"pb.i0"),"onClick":L(sc,"pb.t0")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Registration"),h("span",{"class":"pc-tool"},"Form builder"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c1"),"type":"button","aria-pressed":L(sc,"pb.i1"),"onClick":L(sc,"pb.t1")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Fees"),h("span",{"class":"pc-tool"},"Cash app"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c2"),"type":"button","aria-pressed":L(sc,"pb.i2"),"onClick":L(sc,"pb.t2")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Schedule"),h("span",{"class":"pc-tool"},"Spreadsheet"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c3"),"type":"button","aria-pressed":L(sc,"pb.i3"),"onClick":L(sc,"pb.t3")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Draft"),h("span",{"class":"pc-tool"},"Whiteboard"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c4"),"type":"button","aria-pressed":L(sc,"pb.i4"),"onClick":L(sc,"pb.t4")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Scores/Stats"),h("span",{"class":"pc-tool"},"Group chat"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ",h("button",{"class":L(sc,"pb.c5"),"type":"button","aria-pressed":L(sc,"pb.i5"),"onClick":L(sc,"pb.t5")},h("span",{"class":"pb-float"},h("span",{"class":"pc-job"},"Updates"),h("span",{"class":"pc-tool"},"Email threads"),h("svg",{"class":"pc-check","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},h("path",{"d":"M8 2l4 6 4-6"}),h("circle",{"cx":"12","cy":"15","r":"6.5"}),h("path",{"d":"M9.5 15l1.8 1.8 3.4-3.6"}))))," ")," ")," ",h("p",{"class":"closeline"},"Corner League OS puts the whole season in one place, so the work behind the sport makes the league operate like the pros")," ")," ")," "," ",h("section",{"id":"how","class":"wrap sec"}," ",h("div",{"class":"how"}," ",h("div",{}," ",h("p",{"class":"eyebrow"},"One connected season")," ",h("h2",{"class":"h1"},"Operate your league like the Pros")," ",h("span",{"class":"speed","aria-hidden":"true"})," ")," ",h("ol",{"class":"steps"}," ",h("li",{"class":"step slant sp sp-ink"},h("div",{"class":"sp-ht","aria-hidden":"true"}),h("svg",{"class":"sp-art","viewBox":"0 0 140 96","aria-hidden":"true"},h("rect",{"class":"ln","x":"2","y":"2","width":"136","height":"92"}),h("path",{"class":"ln","d":"M70 2v92M2 30h18v36H2M138 30h-18v36h18"}),h("circle",{"class":"ac","cx":"70","cy":"48","r":"17"}),h("circle",{"class":"fd","cx":"70","cy":"48","r":"3.5"})),h("span",{"class":"sp-k"},h("span",{"class":"sp-n"},"01"),h("span",{"class":"sp-lab"},"Set up")),h("p",{"class":"h3 sp-txt"},"Setting up your league, seasons, and divisions has never been easier."))," ",h("li",{"class":"step slant sp sp-tan"},h("div",{"class":"sp-ht","aria-hidden":"true"}),h("svg",{"class":"sp-art","viewBox":"0 0 140 96","aria-hidden":"true"},h("path",{"class":"ln","d":"M12 14l14 14M26 14L12 28M98 62l14 14M112 62L98 76"}),h("circle",{"class":"ln","cx":"62","cy":"22","r":"8"}),h("circle",{"class":"ln","cx":"24","cy":"70","r":"8"}),h("path",{"class":"ac","d":"M34 66C58 60 60 40 86 36c14-2 26 4 36-10"}),h("path",{"class":"ac","d":"M110 22l13 3-4 13"})),h("span",{"class":"sp-k"},h("span",{"class":"sp-n"},"02"),h("span",{"class":"sp-lab"},"Sign up")),h("p",{"class":"h3 sp-txt"},"Handle registration, fees, waivers, accounting all with a few simple clicks."))," ",h("li",{"class":"step slant sp sp-grad"},h("div",{"class":"sp-ht","aria-hidden":"true"}),h("svg",{"class":"sp-art","viewBox":"0 0 140 96","aria-hidden":"true"},h("path",{"class":"ln","d":"M2 10h34v24H2M2 62h34v24H2M36 22h34v52H36"}),h("path",{"class":"ac","d":"M70 48h34"}),h("rect",{"class":"ac","x":"104","y":"34","width":"32","height":"28"})),h("span",{"class":"sp-k"},h("span",{"class":"sp-n"},"03"),h("span",{"class":"sp-lab"},"Game day")),h("p",{"class":"h3 sp-txt"},"Host draft rooms for team building, easily setup schedules and brackets, record scores and stats, assign officials all from one hub."))," ",h("li",{"class":"step slant sp sp-ink"},h("div",{"class":"sp-ht","aria-hidden":"true"}),h("svg",{"class":"sp-art","viewBox":"0 0 140 96","aria-hidden":"true"},h("path",{"class":"ln","d":"M58 60a26 26 0 0 1 0-36M82 24a26 26 0 0 1 0 36M44 74a46 46 0 0 1 0-64M96 10a46 46 0 0 1 0 64"}),h("circle",{"class":"fd","cx":"70","cy":"42","r":"7"}),h("path",{"class":"ac","d":"M70 50v40M52 90h36"})),h("span",{"class":"sp-k"},h("span",{"class":"sp-n"},"04"),h("span",{"class":"sp-lab"},"Go live")),h("p",{"class":"h3 sp-txt"},"Publish content, media, league updates and results, sms/email notifications; all-in-one connected experience for everyone involved."))," ")," ")," ")," "," ",h("section",{"id":"platform","class":"sec"}," ",h("div",{"class":"ft","ref":L(sc,"ft.root")}," ",h("span",{"class":"ft-glow g1","aria-hidden":"true"})," ",h("span",{"class":"ft-glow g2","aria-hidden":"true"})," ",h("span",{"class":"ft-ht","aria-hidden":"true"})," ",h("div",{"class":"ft-ghosts","aria-hidden":"true"})," ",h("div",{"class":"wrap"}," ",h("p",{"class":"eyebrow fz-eb"},"From first signup to final buzzer")," ",h("h2",{"class":"h1","style":"color: #FFFFFF; max-width: 14em"},"Every part of your season. One place to run it.")," ",h("span",{"class":"speed","aria-hidden":"true"})," ",h("div",{"class":"fx-grid"}," ",h("article",{"class":"fx"}," ",h("div",{"class":"fx-screen"}," ",h("video",{"class":"fx-vid","src":"media/feature-competition.mp4","poster":"media/feature-competition-poster.jpg","preload":"auto","ref":L(sc,"ft.v0"),"aria-label":"Competition Management demo"})," ",h("span",{"class":"ft-sheen","aria-hidden":"true","style":"animation-delay: -0.0s"})," ")," ",h("div",{"class":"fx-text"}," ",h("div",{},h("h3",{"class":"ft-title"},"Competition Management"),h("p",{"class":"ft-tags"},"Leagues \u00b7 Seasons \u00b7 Divisions \u00b7 Teams \u00b7 Brackets"),h("p",{"class":"ft-desc"},"Build and manage your entire competition in one place. From setting up leagues and seasons to organizing teams and brackets, we've made running your league easier than ever."))," ")," ")," ",h("article",{"class":"fx"}," ",h("div",{"class":"fx-screen"}," ",h("video",{"class":"fx-vid","src":"media/feature-registration.mp4","poster":"media/feature-registration-poster.jpg","preload":"auto","ref":L(sc,"ft.v1"),"aria-label":"Registration & Payments demo"})," ",h("span",{"class":"ft-sheen","aria-hidden":"true","style":"animation-delay: -1.7s"})," ")," ",h("div",{"class":"fx-text"}," ",h("div",{},h("h3",{"class":"ft-title"},"Registration & Payments"),h("p",{"class":"ft-tags"},"Registration \u00b7 Waivers \u00b7 Payments \u00b7 Documents"),h("p",{"class":"ft-desc"},"Simplify registration for everyone. Collect payments, manage player sign-ups, and organize waivers and documents, all in one seamless experience."))," ")," ")," ",h("article",{"class":"fx"}," ",h("div",{"class":"fx-screen"}," ",h("video",{"class":"fx-vid","src":"media/feature-scores-stats.mp4","poster":"media/feature-scores-stats-poster.jpg","preload":"auto","ref":L(sc,"ft.v2"),"aria-label":"Scores, Stats & Player Profiles demo"})," ",h("span",{"class":"ft-sheen","aria-hidden":"true","style":"animation-delay: -3.4s"})," ")," ",h("div",{"class":"fx-text"}," ",h("div",{},h("h3",{"class":"ft-title"},"Scores, Stats & Player Profiles"),h("p",{"class":"ft-tags"},"Live Scores \u00b7 Stats \u00b7 Player Profiles \u00b7 Standings \u00b7 Awards"),h("p",{"class":"ft-desc"},"Bring your league to life with live scores, player stats, standings, and awards. Give athletes recognition and fans more reasons to follow every game."))," ")," ")," ",h("article",{"class":"fx"}," ",h("div",{"class":"fx-screen"}," ",h("video",{"class":"fx-vid","src":"media/feature-business-tools.mp4","poster":"media/feature-business-tools-poster.jpg","preload":"auto","ref":L(sc,"ft.v3"),"aria-label":"Business & Communication Tools demo"})," ",h("span",{"class":"ft-sheen","aria-hidden":"true","style":"animation-delay: -5.1s"})," ")," ",h("div",{"class":"fx-text"}," ",h("div",{},h("h3",{"class":"ft-title"},"Business & Communication Tools"),h("p",{"class":"ft-tags"},"Dashboard \u00b7 SMS \u00b7 Email \u00b7 Website Management"),h("p",{"class":"ft-desc"},"Everything you need to run and grow your organization. Track revenue, communicate with your community, and manage your website, all from one connected platform."))," ")," ")," ")," ")," ")," ")," "," ",h("section",{"id":"sports","class":"sports-showcase","aria-labelledby":"sports-title"}," ",h("div",{"class":"wrap sg-head"}," ",h("h2",{"class":"h1","id":"sports-title"},"Find your sport.")," ",h("p",{"class":"sg-sub"},"Drag to explore. Tap a sport to see how it runs on Corner League OS.")," ",h("ul",{"class":"sg-sr"},h("li",{},"Basketball"),h("li",{},"Football (American)"),h("li",{},"Flag Football (7-on-7)"),h("li",{},"Baseball"),h("li",{},"Softball"),h("li",{},"Soccer"),h("li",{},"Volleyball"),h("li",{},"Hockey"),h("li",{},"Golf"),h("li",{},"Tennis"),h("li",{},"Pickleball"),h("li",{},"Jet Ski"),h("li",{},"Motocross"),h("li",{},"Boat Racing"),h("li",{},"Track & Running"),h("li",{},"Marathon"))," ")," ",h("div",{"class":"sg-stage","ref":L(sc,"sgRef"),"aria-hidden":"true"})," ",h("div",{"class":"wrap"}," ",h("div",{"class":"sport-foot"}," ",h("p",{"class":"sport-note"},"Competition tools and workflows vary by sport.")," ",h("a",{"class":"btn btn-red","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started ",h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"}))))," ")," ")," ")," "," ",h("section",{"id":"pricing","class":"sec"}," ",h("div",{"class":"fz"}," ",h("div",{"class":"wrap fz-inner"}," ",h("div",{"class":"fz-copy"}," ",h("p",{"class":"eyebrow fz-eb"},"Pricing")," ",h("h2",{"class":"fz-h"},h("em",{"class":"hl"},"Free")," to start.")," ",h("p",{"class":"fz-sub"},"Create your league, run the season, and grow the brand from one centralized hub.")," ",h("div",{"class":"fz-ctas"},h("a",{"class":"btn btn-red fz-cta","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started ",h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})))),h("a",{"class":"btn btn-white fz-cta","href":"https://admin.cornerleague.com/pricing"},h("span",{},"See Pricing")))," ")," ",h("div",{"class":"jb","role":"region","aria-label":"Live scoreboard: sample league games"}," ",h("div",{"class":"jb-face"}," ",h("div",{"class":"jb-stage"}," ",(L(sc,"sbBoards")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["b"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("div",{"class":L(sc,"b.cls"),"aria-hidden":L(sc,"b.hidden")}," ",h("div",{"class":"jb-row"},h("span",{"class":"jb-lab"},S(L(sc,"b.sport"))),h("span",{"class":"jb-live"},h("span",{"class":"dot"}),"Live"))," ",h("div",{"class":"jb-league"},S(L(sc,"b.league")))," ",h("div",{"class":"jb-team"},h("span",{"class":"jb-tn"},S(L(sc,"b.home"))),h("span",{"class":L(sc,"b.hCls")},S(L(sc,"b.hs"))))," ",h("div",{"class":"jb-team"},h("span",{"class":"jb-tn"},S(L(sc,"b.away"))),h("span",{"class":L(sc,"b.aCls")},S(L(sc,"b.as"))))," ",h("div",{"class":"jb-row jb-foot"},h("span",{},S(L(sc,"b.period"))),h("span",{"class":"jb-clock"},S(L(sc,"b.clock"))))," ")," "];})(sc2);})," ")," ",h("div",{"class":"jb-dots"}," ",(L(sc,"sbDots")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["d"]=__it;sc2.$index=__i;return (function(sc){return [h("button",{"class":L(sc,"d.cls"),"type":"button","aria-label":L(sc,"d.label"),"aria-pressed":L(sc,"d.on"),"onClick":L(sc,"d.go")})];})(sc2);})," ")," ")," ")," ")," ")," ")," "," ",h("section",{"class":"wrap sec"}," ",h("div",{"class":"faq"}," ",h("div",{"class":"faq-card"}," ",h("div",{}," ",h("p",{"class":"eyebrow"},"Before you start")," ",h("h2",{"class":"h1"},"Questions organizers ask.")," ",h("span",{"class":"speed","aria-hidden":"true"})," ")," ")," ",h("div",{}," ",h("div",{"class":L(sc,"faq.c0")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o0"),"onClick":L(sc,"faq.t0")},h("span",{"class":"jersey"},"01"),h("span",{"class":"h3"},"What sports do you support?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o0") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[List the sports Corner League OS supports, for example basketball, soccer, baseball, flag football and volleyball.]"))] : null))," ",h("div",{"class":L(sc,"faq.c1")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o1"),"onClick":L(sc,"faq.t1")},h("span",{"class":"jersey"},"02"),h("span",{"class":"h3"},"Can I bring in my existing roster and schedule without having to manually input it?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o1") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[Yes or no, and how: for example, upload a spreadsheet or CSV of players and games.]"))] : null))," ",h("div",{"class":L(sc,"faq.c2")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o2"),"onClick":L(sc,"faq.t2")},h("span",{"class":"jersey"},"03"),h("span",{"class":"h3"},"Do I need to setup payments if my league is free or if I use another platform?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o2") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[Confirm whether payments are optional, for example: No. Payments are optional, so free leagues and leagues that collect fees elsewhere can skip that step.]"))] : null))," ",h("div",{"class":L(sc,"faq.c3")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o3"),"onClick":L(sc,"faq.t3")},h("span",{"class":"jersey"},"04"),h("span",{"class":"h3"},"Can my coaches, officials, and staff have their own account under my league?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o3") ? [h("p",{"class":"qa body"},"Yes. They accept your invitation and sign in with their own account. Their access is tied to your league and the seasons you assign, and they never create an organization of their own.")] : null))," ",h("div",{"class":L(sc,"faq.c4")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o4"),"onClick":L(sc,"faq.t4")},h("span",{"class":"jersey"},"05"),h("span",{"class":"h3"},"Do you have a mobile app?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o4") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[Yes or no. If no app yet, say how it works on a phone, for example in the mobile browser.]"))] : null))," ",h("div",{"class":L(sc,"faq.c5")},h("button",{"class":"qbtn","type":"button","aria-expanded":L(sc,"faq.o5"),"onClick":L(sc,"faq.t5")},h("span",{"class":"jersey"},"06"),h("span",{"class":"h3"},"Can I connect our social media channels?"),h("span",{"class":"plus","aria-hidden":"true"},h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2"},h("path",{"d":"M12 5v14M5 12h14"})))),(L(sc,"faq.o5") ? [h("p",{"class":"qa body"},h("span",{"class":"tbd"},"[Yes or no, and which channels.]"))] : null))," ")," ")," ")," "," ",h("section",{"class":"wrap sec"}," ",h("div",{"class":"final"}," ",h("div",{"class":"live-play live-play-closing-left","aria-hidden":"true"},h("svg",{"viewBox":"0 0 250 160","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","focusable":"false"},h("defs",{},h("mask",{"id":"lp-mask-1","maskunits":"userSpaceOnUse","x":"-30","y":"-30","width":"310","height":"220"},h("path",{"class":"lp-draw","stroke":"#ffffff","stroke-width":"14","pathlength":"1","d":"M30 40C70 140 150 20 214 110"}))),h("path",{"stroke-dasharray":"4 7","mask":"url(#lp-mask-1)","d":"M30 40C70 140 150 20 214 110"}),h("g",{"transform":"translate(214 110) rotate(50)"},h("path",{"class":"lp-arrow","d":"M-10 -5L0 0L-10 5"})),h("circle",{"class":"lp-mark","style":"animation-delay:0s","cx":"30","cy":"40","r":"9"}),h("circle",{"class":"lp-mark","style":"animation-delay:0.5s","cx":"110","cy":"130","r":"9"}),h("path",{"class":"lp-mark","style":"animation-delay:1s","d":"M163 23l14 14M177 23l-14 14"})))," ",h("div",{"class":"live-play live-play-closing-right","aria-hidden":"true"},h("svg",{"viewBox":"0 0 250 160","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","focusable":"false"},h("defs",{},h("mask",{"id":"lp-mask-2","maskunits":"userSpaceOnUse","x":"-30","y":"-30","width":"310","height":"220"},h("path",{"class":"lp-draw","stroke":"#ffffff","stroke-width":"14","pathlength":"1","d":"M220 30C170 120 90 10 34 120"}))),h("path",{"stroke-dasharray":"4 7","mask":"url(#lp-mask-2)","d":"M220 30C170 120 90 10 34 120"}),h("g",{"transform":"translate(34 120) rotate(120)"},h("path",{"class":"lp-arrow","d":"M-10 -5L0 0L-10 5"})),h("path",{"class":"lp-mark","style":"animation-delay:0s","d":"M213 23l14 14M227 23l-14 14"}),h("circle",{"class":"lp-mark","style":"animation-delay:0.5s","cx":"120","cy":"140","r":"9"}),h("circle",{"class":"lp-mark","style":"animation-delay:1s","cx":"60","cy":"30","r":"9"})))," ",h("p",{"class":"eyebrow"},"IT STARTS HERE")," ",h("h2",{"class":"final-h"},"Your next season,",h("br",{}),"ran like a Pro")," ",h("div",{"style":"margin-top: 40px"},h("a",{"class":"btn btn-red","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started")))," ",h("a",{"class":"slink","href":"https://admin.cornerleague.com/sign-in"},"Already part of a league? Sign in \u2192")," ")," ")," ",h("footer",{"class":"ftr official-footer"}," ",h("div",{"class":"wrap"}," ",h("div",{"class":"footer-top"}," ",h("a",{"class":"official-brand","href":"#top","aria-label":"Corner League OS, back to top"},h("img",{"src":"media/official-logo.webp","alt":"Corner League OS","width":"216","height":"72"}))," ",h("nav",{"class":"flinks","aria-label":"Footer"}," ",h("a",{"href":"#top"},"Home")," ",h("a",{"href":"platform.html"},"Platform")," ",h("a",{"href":"#how"},"How it works")," ",h("a",{"href":"#pricing"},"Pricing")," ",h("a",{"href":"https://admin.cornerleague.com/contact-sales"},"Contact sales")," ",h("a",{"href":"https://admin.cornerleague.com/sign-in"},"Sign in")," ",h("a",{"href":"https://www.cornerleague.com"},"Visit cornerleague.com")," ")," ")," ",h("div",{"class":"footer-bottom"}," ",h("span",{"class":"fb-tag"},"The work behind the sport.")," ",h("span",{"class":"fb-line"},"Corner League OS \u00b7 Built for the people behind every season.")," ",h("button",{"class":"fb-motion","type":"button","aria-pressed":L(sc,"motionOff"),"onClick":L(sc,"toggleMotion")},S(L(sc,"motionLabel")))," ")," ")," ")," "); }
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
  // ---- Find your sport: infinite drag/throw gallery with spotlight, arc tilt and focus mode ----
  sgData() {
    return [
      { name: "Basketball", kind: "Team sport", src: "media/sports/sport-basketball.svg", desc: "Divisions, brackets and live scores, from rec nights to travel ball." },
      { name: "Football (American)", kind: "Team sport", src: "media/sports/sport-football.svg", desc: "Rosters, schedules and game-day scoring for full-contact leagues." },
      { name: "Flag Football (7-on-7)", kind: "Team sport", src: "media/sports/sport-flag-football.svg", desc: "Fast 7-on-7 seasons with drafts, standings and weekly results." },
      { name: "Baseball", kind: "Team sport", src: "media/sports/sport-baseball.svg", desc: "Scores, stats and standings for every division, inning by inning." },
      { name: "Softball", kind: "Team sport", src: "media/sports/sport-softball.svg", desc: "Slow-pitch to fastpitch: registration, schedules and season stats." },
      { name: "Soccer", kind: "Team sport", src: "media/sports/sport-soccer.svg", desc: "Age groups, fields and match results, all in one place." },
      { name: "Volleyball", kind: "Team sport", src: "media/sports/sport-volleyball.svg", desc: "Set-by-set scores, pools and playoff brackets." },
      { name: "Hockey", kind: "Team sport", src: "media/sports/sport-hockey.svg", desc: "Rink schedules, rosters and live scores for adult and youth leagues." },
      { name: "Golf", kind: "Individual", src: "media/sports/sport-golf.svg", desc: "Events, flights and leaderboards for club seasons and invitationals." },
      { name: "Tennis", kind: "Individual", src: "media/sports/sport-tennis.svg", desc: "Ladders, draws and match results for clubs and leagues." },
      { name: "Pickleball", kind: "Individual", src: "media/sports/sport-pickleball.svg", desc: "Open play to tournaments: sign-ups, brackets and results." },
      { name: "Jet Ski", kind: "Racing", src: "media/sports/sport-jet-ski.svg", desc: "Race-day entries, heats and results for every class." },
      { name: "Motocross", kind: "Racing", src: "media/sports/sport-motocross.svg", desc: "Rider registration, motos and results across the series." },
      { name: "Boat Racing", kind: "Racing", src: "media/sports/sport-boat-racing.svg", desc: "Entries, heats and standings from the first buoy to the final." },
      { name: "Track & Running", kind: "Endurance", src: "media/sports/sport-track-running.svg", desc: "Meets, events and results, from heats to finals." },
      { name: "Marathon", kind: "Endurance", src: "media/sports/sport-marathon.svg", desc: "Race registration, waivers and finisher results in one hub." }
    ];
  }
  sgAttach(el) {
    if (!el || el === this.sgEl) return;
    if (this.sgStop) this.sgStop();
    this.sgEl = el;
    this.sgStop = this.sgMount(el);
  }
  sgMount(stage) {
    const self = this;
    const items = this.sgData();
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const C = { arcAmount: 0.45, arcMax: 24, edgeFade: 0.12, pa: 0.08, paEase: 0.12, friction: 0.92, minSpeed: 80, maxSpeed: 2500, zoom: 0.72, dragTh: 4, pressDelay: 140, drift: 16 };
    const mk = (tag, cls, parent) => { const n = document.createElement(tag); if (cls) n.className = cls; if (parent) parent.appendChild(n); return n; };
    stage.textContent = '';
    const grid = mk('div', 'sg-grid', stage);
    mk('div', 'sg-dim', stage);
    const spot = mk('div', 'sg-spot', stage);
    mk('div', 'sg-vig', stage);
    const hint = mk('div', 'sg-hint', stage); hint.textContent = 'Drag to explore · Tap a sport';
    const fDim = mk('div', 'sg-fdim', stage);
    const fCard = mk('div', 'sg-focus', stage);
    const fImg = mk('img', '', fCard); fImg.alt = ''; fImg.draggable = false;
    const cap = mk('div', 'sg-cap', fCard);
    const capHead = mk('div', 'sg-cap-head', cap);
    const fTitle = mk('span', 'sg-cap-title', capHead);
    const fKind = mk('span', 'sg-cap-kind', capHead);
    const capDesc = mk('div', 'sg-cap-desc', cap);
    const fDesc = mk('span', '', capDesc);
    const caret = mk('span', 'sg-caret', capDesc); caret.hidden = true;

    // every 4x4 block holds all 16 sports, and cells are sized so 4 rows always fit
    const sizeFor = (w, h) => Math.max(84, Math.min(210, Math.floor((h - 24) / 4), Math.floor((w - 16) / 4)));
    let vw = stage.clientWidth || 1200, vh = stage.clientHeight || 640;
    let base = sizeFor(vw, vh), size = base, tSize = base;
    let off = { x: vw / 2 - 2 * size, y: vh / 2 - 2 * size }, tOff = { x: off.x, y: off.y };
    const snapY = (y) => { const o = vh / 2 - 2 * size; return o + Math.round((y - o) / size) * size; };
    const snapX = (x) => { const o = vw / 2 - 2 * size; return o + Math.round((x - o) / size) * size; };
    const narrow = () => vw < 640;
    let iner = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, mOff = { x: 0, y: 0 }, tmOff = { x: 0, y: 0 };
    let pressing = false, dragging = false, inerOn = false, hovering = false, focusOn = false;
    let press = { x: 0, y: 0 }, start = { x: 0, y: 0 }, last = { x: 0, y: 0, t: 0 }, pressTimer = 0;
    let raf = 0, lastT = performance.now(), visible = true, alive = true;
    const cells = {};
    const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const setSpot = (x, y) => { spot.style.setProperty('--mx', x + 'px'); spot.style.setProperty('--my', y + 'px'); };
    setSpot(vw / 2, vh / 2);

    const cellFor = (gx, gy) => {
      const key = gx + ':' + gy;
      let c = cells[key];
      if (!c) {
        const el = mk('div', 'sg-cell', grid);
        const th = mk('div', 'sg-thumb', el);
        const img = mk('img', '', th); img.alt = ''; img.draggable = false; img.decoding = 'async';
        const meta = mk('div', 'sg-meta', el);
        const nm = mk('span', 'sg-name', meta);
        const kd = mk('span', 'sg-kind', meta);
        const idx = (((gx % 4) + 4) % 4) + 4 * (((gy % 4) + 4) % 4);
        img.src = items[idx].src; nm.textContent = items[idx].name; kd.textContent = items[idx].kind;
        el.dataset.i = String(idx);
        c = cells[key] = { el: el, w: 0 };
      }
      return c;
    };
    const render = () => {
      const ox = off.x + mOff.x + iner.x, oy = off.y + mOff.y + iner.y;
      const sx = Math.floor(-ox / size) - 1, sy = Math.floor(-oy / size) - 1;
      const cols = Math.ceil(vw / size) + 3, rows = Math.ceil(vh / size) + 3;
      const maxA = (C.arcMax * Math.PI / 180) * C.arcAmount;
      const radius = vw / (2 * Math.sin(Math.max(0.001, maxA)));
      const live = {};
      for (let y = sy; y < sy + rows; y++) {
        for (let x = sx; x < sx + cols; x++) {
          const c = cellFor(x, y);
          live[x + ':' + y] = 1;
          const L = x * size + ox, T = y * size + oy;
          const dx = (L + size / 2 - vw / 2) / (vw / 2);
          const ang = Math.max(-1.4, Math.min(1.4, dx)) * maxA;
          const z = -radius * (Math.cos(ang) - 1);
          const ef = Math.min(1, Math.abs(dx));
          if (c.w !== size) { c.el.style.width = size + 'px'; c.el.style.height = size + 'px'; c.w = size; }
          c.el.style.transform = 'translate3d(' + L.toFixed(1) + 'px,' + T.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateY(' + (-ang * 180 / Math.PI).toFixed(2) + 'deg) scale(' + (1 - C.edgeFade * ef * ef).toFixed(3) + ')';
          c.el.style.opacity = (1 - 0.3 * ef * C.arcAmount).toFixed(3);
        }
      }
      for (const k in cells) { if (!live[k]) { cells[k].el.remove(); delete cells[k]; } }
    };
    const tick = () => {
      raf = 0;
      if (!alive) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      size += (tSize - size) * 0.15; if (Math.abs(size - tSize) < 0.05) size = tSize;
      if (!reduce && !narrow() && !pressing && !hovering && !focusOn && !inerOn && !(self.state && self.state.motionOff)) tOff.x -= C.drift * dt;
      if (!pressing && !inerOn) { tOff.y = snapY(tOff.y); if (narrow()) tOff.x = snapX(tOff.x); }
      if (!dragging) {
        off.x += (tOff.x - off.x) * 0.15; off.y += (tOff.y - off.y) * 0.15;
        if (Math.abs(off.x - tOff.x) < 0.1) off.x = tOff.x;
        if (Math.abs(off.y - tOff.y) < 0.1) off.y = tOff.y;
      }
      if (inerOn) {
        const f = Math.pow(C.friction, dt * 60);
        vel.x *= f; vel.y *= f;
        iner.x += vel.x * dt; iner.y += vel.y * dt;
        if (Math.hypot(vel.x, vel.y) < 2) commit();
      }
      const pa = !reduce && !dragging && !pressing && !focusOn;
      mOff.x += ((pa ? tmOff.x : 0) - mOff.x) * C.paEase;
      mOff.y += ((pa ? tmOff.y : 0) - mOff.y) * C.paEase;
      render();
      if (visible) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf && alive && visible) { lastT = performance.now(); raf = requestAnimationFrame(tick); } };
    function commit() {
      off = { x: off.x + iner.x, y: off.y + iner.y };
      tOff = { x: off.x, y: off.y };
      iner = { x: 0, y: 0 }; inerOn = false;
    }
    const pinned = (prev, next, pivot, o) => ({ x: pivot.x - ((pivot.x - o.x) / prev) * next, y: pivot.y - ((pivot.y - o.y) / prev) * next });

    const onDown = (e) => {
      if (focusOn) return;
      if (inerOn || iner.x || iner.y) commit();
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      pressing = true; dragging = false;
      stage.classList.add('used');
      last = { x: e.clientX, y: e.clientY, t: performance.now() };
      vel = { x: 0, y: 0 };
      press = { x: e.clientX, y: e.clientY };
      start = { x: off.x, y: off.y };
      clearTimeout(pressTimer);
      if (!reduce) pressTimer = setTimeout(() => {
        if (!dragging && pressing) {
          const ns = base * C.zoom;
          tOff = pinned(size, ns, { x: vw / 2, y: vh / 2 }, off);
          tSize = ns;
        }
      }, C.pressDelay);
      kick();
    };
    const onMove = (e) => {
      const p = local(e);
      setSpot(p.x, p.y);
      if (pressing) {
        const now = performance.now();
        const dts = Math.max(0.001, (now - last.t) / 1000);
        const vx = Math.max(-C.maxSpeed, Math.min(C.maxSpeed, (e.clientX - last.x) / dts));
        const vy = Math.max(-C.maxSpeed, Math.min(C.maxSpeed, (e.clientY - last.y) / dts));
        vel.x = vx * 0.6 + vel.x * 0.4; vel.y = vy * 0.6 + vel.y * 0.4;
        last = { x: e.clientX, y: e.clientY, t: now };
        const dx = e.clientX - press.x, dy = e.clientY - press.y;
        if (!dragging && Math.hypot(dx, dy) > C.dragTh) { dragging = true; stage.classList.add('dragging'); start = { x: off.x, y: off.y }; press = { x: e.clientX, y: e.clientY }; }
        if (dragging) { off.x = start.x + (e.clientX - press.x); off.y = start.y + (e.clientY - press.y); tOff = { x: off.x, y: off.y }; }
      } else if (!focusOn) {
        tmOff.x = (vw / 2 - p.x) * C.pa; tmOff.y = (vh / 2 - p.y) * C.pa;
      }
      if (focusOn) {
        const r = fCard.getBoundingClientRect();
        const ddx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const ddy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        tilt.ty = Math.max(-1.4, Math.min(1.4, ddx)) * 9;
        tilt.tx = -Math.max(-1.4, Math.min(1.4, ddy)) * 9;
      }
    };
    const onUp = (e) => {
      if (!pressing) { if (focusOn && e.type === 'pointerup') closeFocus(); return; }
      const was = dragging;
      pressing = false; clearTimeout(pressTimer);
      if (!reduce && Math.hypot(vel.x, vel.y) >= C.minSpeed) inerOn = true; else { inerOn = false; iner = { x: 0, y: 0 }; }
      dragging = false; stage.classList.remove('dragging');
      tOff = pinned(size, base, { x: vw / 2, y: vh / 2 }, { x: off.x + iner.x, y: off.y + iner.y });
      tOff = { x: tOff.x - iner.x, y: tOff.y - iner.y };
      tSize = base;
      if (!was && e.type === 'pointerup') {
        let cell = null;
        const hits = document.elementsFromPoint ? document.elementsFromPoint(e.clientX, e.clientY) : [];
        for (let k = 0; k < hits.length && !cell; k++) { const c = hits[k].closest ? hits[k].closest('.sg-cell') : null; if (c && stage.contains(c)) cell = c; }
        if (!cell) {
          let best = Infinity;
          for (const key in cells) {
            const r = cells[key].el.getBoundingClientRect();
            if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
              const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
              if (d < best) { best = d; cell = cells[key].el; }
            }
          }
        }
        if (cell) openFocus(cell);
      }
      kick();
    };
    const onEnter = () => { hovering = true; };
    const onLeave = () => { hovering = false; tmOff = { x: 0, y: 0 }; };

    // focus mode
    let typeT = 0, focusCell = null;
    const tilt = { rx: 0, ry: 0, tx: 0, ty: 0 };
    const stopType = () => { clearTimeout(typeT); typeT = 0; caret.hidden = true; };
    const typewriter = (it) => {
      stopType();
      fTitle.textContent = ''; fKind.textContent = ''; fDesc.textContent = '';
      caret.hidden = false;
      const parts = [{ el: fTitle, text: it.name, sp: 45 }, { el: fKind, text: it.kind, sp: 35 }, { el: fDesc, text: it.desc, sp: 18 }];
      let pi = 0, ci = 0;
      const step = () => {
        if (pi >= parts.length) { typeT = setTimeout(() => { caret.hidden = true; }, 600); return; }
        const p = parts[pi];
        if (ci < p.text.length) { p.el.textContent += p.text[ci++]; typeT = setTimeout(step, p.sp + Math.random() * 18); }
        else { pi++; ci = 0; typeT = setTimeout(step, 140); }
      };
      if (reduce) { fTitle.textContent = it.name; fKind.textContent = it.kind; fDesc.textContent = it.desc; caret.hidden = true; return; }
      step();
    };
    const tiltTick = () => {
      if (!focusOn || !alive) return;
      tilt.rx += (tilt.tx - tilt.rx) * 0.14; tilt.ry += (tilt.ty - tilt.ry) * 0.14;
      fCard.style.transform = 'translate(-50%,-50%) rotateX(' + tilt.rx.toFixed(2) + 'deg) rotateY(' + tilt.ry.toFixed(2) + 'deg)';
      requestAnimationFrame(tiltTick);
    };
    const openFocus = (cell) => {
      const it = items[Number(cell.dataset.i) || 0];
      const sr = stage.getBoundingClientRect(), r = cell.getBoundingClientRect();
      const w = Math.min(size * 1.7, vw * 0.72, (vh - 48) / 1.22), h = w * 1.22;
      fImg.src = it.src;
      fTitle.textContent = ''; fKind.textContent = ''; fDesc.textContent = '';
      fCard.style.transition = 'none';
      fCard.style.width = w + 'px'; fCard.style.height = h + 'px';
      fCard.style.left = (r.left - sr.left + r.width / 2) + 'px';
      fCard.style.top = (r.top - sr.top + r.height / 2) + 'px';
      fCard.style.transform = 'translate(-50%,-50%) scale(' + (r.width / w).toFixed(3) + ')';
      fCard.style.opacity = '0';
      void fCard.offsetHeight;
      fCard.style.transition = 'left .55s cubic-bezier(.22,1,.36,1), top .55s cubic-bezier(.22,1,.36,1), transform .6s cubic-bezier(.34,1.25,.64,1), opacity .3s ease';
      fCard.style.opacity = '1';
      fCard.style.left = (vw / 2) + 'px'; fCard.style.top = (vh / 2) + 'px';
      fCard.style.transform = 'translate(-50%,-50%) scale(1)';
      fDim.classList.add('on'); fCard.classList.add('on'); stage.classList.add('focused');
      focusOn = true; focusCell = cell;
      tilt.rx = tilt.ry = tilt.tx = tilt.ty = 0;
      setTimeout(() => { if (focusOn) { fCard.style.transition = 'opacity .3s ease'; if (!reduce) requestAnimationFrame(tiltTick); typewriter(it); } }, 600);
    };
    function closeFocus() {
      if (!focusOn) return;
      stopType();
      const sr = stage.getBoundingClientRect();
      const w = parseFloat(fCard.style.width) || 1;
      let L = vw / 2, T = vh / 2, sc = 0.3;
      if (focusCell && focusCell.isConnected) {
        const r = focusCell.getBoundingClientRect();
        L = r.left - sr.left + r.width / 2; T = r.top - sr.top + r.height / 2; sc = r.width / w;
      }
      focusOn = false;
      fCard.style.transition = 'left .5s cubic-bezier(.22,1,.36,1), top .5s cubic-bezier(.22,1,.36,1), transform .5s cubic-bezier(.22,1,.36,1), opacity .35s ease';
      fCard.style.left = L + 'px'; fCard.style.top = T + 'px';
      fCard.style.transform = 'translate(-50%,-50%) scale(' + sc.toFixed(3) + ')';
      fCard.style.opacity = '0';
      fDim.classList.remove('on'); stage.classList.remove('focused');
      setTimeout(() => fCard.classList.remove('on'), 450);
      focusCell = null;
      kick();
    }
    const onKey = (e) => { if (e.key === 'Escape') closeFocus(); };
    fDim.addEventListener('click', closeFocus);

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    stage.addEventListener('pointerenter', onEnter);
    stage.addEventListener('pointerleave', onLeave);
    window.addEventListener('keydown', onKey);
    let ro = null, io = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        vw = stage.clientWidth || vw; vh = stage.clientHeight || vh;
        const nb = sizeFor(vw, vh);
        if (nb !== base) { tOff = pinned(size, nb, { x: vw / 2, y: vh / 2 }, off); base = nb; if (!pressing) tSize = nb; }
        kick();
      });
      ro.observe(stage);
    }
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver((en) => { en.forEach((x) => { visible = x.isIntersecting; if (visible) kick(); }); }, { rootMargin: '120px' });
      io.observe(stage);
    }
    kick();
    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      stopType(); clearTimeout(pressTimer);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('pointerenter', onEnter);
      stage.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('keydown', onKey);
      stage.textContent = '';
    };
  }
  componentDidMount() {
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
    if (this.sgStop) { this.sgStop(); this.sgStop = null; this.sgEl = null; }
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
      sgRef: this.sgRefFn || (this.sgRefFn = (el) => this.sgAttach(el)),
      menuOpen: s.menuOpen,
      mnavCls: s.menuOpen ? 'mnav open' : 'mnav',
      burgerCls: s.menuOpen ? 'burger open' : 'burger',
      menuClosed: !s.menuOpen,
      menuLabel: s.menuOpen ? 'Close menu' : 'Open menu',
      toggleMenu: () => this.setState({ menuOpen: !this.state.menuOpen }),
      closeMenu: () => this.setState({ menuOpen: false }),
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

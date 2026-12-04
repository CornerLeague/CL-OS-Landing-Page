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
  function template(sc) { return h("div",{"class":L(sc,"rootClass")}," "," ",h("header",{"class":"hdr"}," ",h("a",{"class":"official-brand","href":"index.html","aria-label":"Corner League OS home"},h("img",{"src":"media/official-logo-light.webp","alt":"Corner League OS","width":"216","height":"72"}))," ",h("nav",{"class":"navbar","aria-label":"Primary"}," ",h("a",{"class":"navlink","href":"index.html"},"Home")," ",h("a",{"class":"navlink on","href":"#top","aria-current":"page"},"Platform")," ",h("a",{"class":"navlink","href":"pricing.html"},"Pricing")," ",h("a",{"class":"navlink","href":"https://admin.cornerleague.com/contact-sales"},"Contact Sales")," ",h("a",{"class":"navlink","href":"https://admin.cornerleague.com/sign-in"},"Sign in")," ",h("a",{"class":"btn btn-white nav-cta","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get started"))," ")," ",h("button",{"class":L(sc,"burgerCls"),"type":"button","aria-label":L(sc,"menuLabel"),"aria-expanded":L(sc,"menuOpen"),"aria-controls":"mobile-menu","onClick":L(sc,"toggleMenu")}," ",h("span",{"class":"mb-text","aria-hidden":"true"},h("span",{"class":"mb-t"},"Menu"),h("span",{"class":"mb-t"},"Close")),h("span",{"class":"mb-icon","aria-hidden":"true"},h("svg",{"viewBox":"0 0 16 16","fill":"none"},h("path",{"d":"M7.33 16V0h1.34v16z","fill":"currentColor"}),h("path",{"d":"M16 8.67H0V7.33h16z","fill":"currentColor"}),h("path",{"d":"M6 7.33h1.33V6c0 .74-.6 1.33-1.33 1.33z","fill":"currentColor"}),h("path",{"d":"M10 7.33H8.67V6c0 .74.6 1.33 1.33 1.33z","fill":"currentColor"}),h("path",{"d":"M6 8.67h1.33V10c0-.74-.6-1.33-1.33-1.33z","fill":"currentColor"}),h("path",{"d":"M10 8.67H8.67V10c0-.74.6-1.33 1.33-1.33z","fill":"currentColor"})))," ")," ")," ",h("div",{"class":L(sc,"mnavCls"),"id":"mobile-menu","aria-hidden":L(sc,"menuClosed")}," ",h("div",{"class":"mn-overlay","onClick":L(sc,"closeMenu")})," ",h("nav",{"class":"mn-panel","aria-label":"Mobile"}," ",h("div",{"class":"mn-bg","aria-hidden":"true"},h("div",{"class":"mn-layer l1"}),h("div",{"class":"mn-layer l2"}),h("div",{"class":"mn-layer l3"})," ",h("div",{"class":"mn-shapes","aria-hidden":"true"}," ",h("svg",{"class":"mn-field","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("rect",{"x":"30","y":"30","width":"340","height":"580","rx":"8","stroke":"rgba(199,169,236,.09)","stroke-width":"3"}),h("path",{"d":"M30 320H370","stroke":"rgba(199,169,236,.09)","stroke-width":"3"}),h("circle",{"cx":"200","cy":"320","r":"62","stroke":"rgba(199,169,236,.09)","stroke-width":"3"}),h("circle",{"cx":"200","cy":"320","r":"5","fill":"rgba(199,169,236,.14)"}))," ",h("svg",{"class":"mn-shape s0","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"7","stroke-linejoin":"round","stroke-linecap":"round"},h("path",{"class":"se","style":"--k: 0","d":"M200 300L330 430L200 560L70 430Z","stroke":"rgba(199,169,236,.3)"}),h("path",{"class":"se","style":"--k: 1","d":"M166 560H234V588L200 612L166 588Z","fill":"rgba(242,155,88,.18)","stroke":"rgba(242,155,88,.55)"}),h("path",{"class":"se","style":"--k: 2","d":"M330 410L350 430L330 450L310 430Z","stroke":"rgba(116,56,184,.7)"}),h("path",{"class":"se","style":"--k: 3","d":"M200 280L220 300L200 320L180 300Z","stroke":"rgba(116,56,184,.7)"}),h("path",{"class":"se","style":"--k: 4","d":"M70 410L90 430L70 450L50 430Z","stroke":"rgba(116,56,184,.7)"}),h("circle",{"class":"se","style":"--k: 5","cx":"200","cy":"440","r":"22","stroke":"rgba(58,43,237,.6)"})))," ",h("svg",{"class":"mn-shape s1","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"7","stroke-linecap":"round"}," ",h("rect",{"class":"se","style":"--k: 0","x":"40","y":"330","width":"320","height":"280","rx":"6","stroke":"rgba(199,169,236,.28)"})," ",h("path",{"class":"se","style":"--k: 1","d":"M140 610V450H260V610","stroke":"rgba(242,155,88,.42)"})," ",h("circle",{"class":"se","style":"--k: 2","cx":"200","cy":"450","r":"60","stroke":"rgba(242,155,88,.42)"})," ",h("path",{"class":"se","style":"--k: 3","d":"M66 610V520A134 134 0 0 1 334 520V610","stroke":"rgba(116,56,184,.6)"})," ",h("circle",{"class":"se","style":"--k: 4","cx":"200","cy":"582","r":"14","stroke":"rgba(199,169,236,.5)"})))," ",h("svg",{"class":"mn-shape s2","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"7","stroke-linecap":"round"}," ",h("circle",{"class":"se","style":"--k: 0","cx":"90","cy":"430","r":"24","stroke":"rgba(242,155,88,.5)"})," ",h("circle",{"class":"se","style":"--k: 1","cx":"170","cy":"540","r":"24","stroke":"rgba(242,155,88,.5)"})," ",h("path",{"class":"se","style":"--k: 2","d":"M268 386l40 40m0-40l-40 40M300 516l40 40m0-40l-40 40","stroke":"rgba(199,169,236,.55)"})," ",h("path",{"class":"se","style":"--k: 3","d":"M110 404C160 330 250 330 296 300","stroke":"rgba(116,56,184,.7)","stroke-dasharray":"4 18"})," ",h("path",{"class":"se","style":"--k: 4","d":"M286 288l22 8-10 22","stroke":"rgba(116,56,184,.7)"})," ",h("path",{"class":"se","style":"--k: 5","d":"M190 520C240 470 250 420 300 410","stroke":"rgba(58,43,237,.6)","stroke-dasharray":"4 18"})))," ",h("svg",{"class":"mn-shape s3","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"10"}," ",h("rect",{"class":"se","style":"--k: 0","x":"30","y":"300","width":"340","height":"320","rx":"160","stroke":"rgba(58,43,237,.42)"})," ",h("rect",{"class":"se","style":"--k: 1","x":"62","y":"332","width":"276","height":"256","rx":"128","stroke":"rgba(116,56,184,.45)"})," ",h("rect",{"class":"se","style":"--k: 2","x":"94","y":"364","width":"212","height":"192","rx":"96","stroke":"rgba(199,169,236,.32)"})," ",h("path",{"class":"se","style":"--k: 3","d":"M200 300V364","stroke":"rgba(242,155,88,.6)","stroke-dasharray":"6 8"})))," ",h("svg",{"class":"mn-shape s4","viewBox":"0 0 400 640","preserveAspectRatio":"xMidYMid slice","fill":"none"},h("g",{"stroke-width":"7","stroke-linecap":"round"}," ",h("circle",{"class":"se","style":"--k: 0","cx":"240","cy":"470","r":"130","fill":"rgba(242,155,88,.1)","stroke":"rgba(242,155,88,.45)"})," ",h("path",{"class":"se","style":"--k: 1","d":"M240 340V600M110 470H370","stroke":"rgba(242,155,88,.4)"})," ",h("path",{"class":"se","style":"--k: 2","d":"M150 376C196 420 196 520 150 564M330 376C284 420 284 520 330 564","stroke":"rgba(242,155,88,.4)"})," ",h("circle",{"class":"se","style":"--k: 3","cx":"82","cy":"330","r":"16","fill":"rgba(199,169,236,.35)"})," ",h("circle",{"class":"se","style":"--k: 4","cx":"60","cy":"400","r":"9","fill":"rgba(116,56,184,.6)"})))," ")," ")," ",h("div",{"class":"mn-content"}," ",h("p",{"class":"mn-kicker","style":"--f: 0"},"Menu")," ",h("ul",{"class":"mn-list"}," ",h("li",{"class":"mn-item","style":"--i: 0"},h("a",{"class":"mn-link","href":"index.html"},h("span",{"class":"mn-num"},"01"),h("span",{"class":"mn-text"},"Home"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ",h("li",{"class":"mn-item","style":"--i: 1"},h("a",{"class":"mn-link","href":"#top","onClick":L(sc,"closeMenu")},h("span",{"class":"mn-num"},"02"),h("span",{"class":"mn-text"},"Platform"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ",h("li",{"class":"mn-item","style":"--i: 2"},h("a",{"class":"mn-link","href":"pricing.html"},h("span",{"class":"mn-num"},"03"),h("span",{"class":"mn-text"},"Pricing"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ",h("li",{"class":"mn-item","style":"--i: 3"},h("a",{"class":"mn-link","href":"https://admin.cornerleague.com/contact-sales"},h("span",{"class":"mn-num"},"04"),h("span",{"class":"mn-text"},"Contact Sales"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ",h("li",{"class":"mn-item","style":"--i: 4"},h("a",{"class":"mn-link","href":"https://admin.cornerleague.com/sign-in"},h("span",{"class":"mn-num"},"05"),h("span",{"class":"mn-text"},"Sign in"),h("svg",{"class":"mn-arrow","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M5 12h14M13 6l6 6-6 6"})),h("span",{"class":"mn-hover","aria-hidden":"true"})))," ")," ",h("div",{"class":"mn-foot"}," ",h("a",{"class":"btn btn-red","style":"--f: 1","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Create your league"))," ",h("p",{"class":"mn-tag","style":"--f: 2"},"The work behind the sport.")," ")," ")," ")," ")," "," ",h("section",{"id":"top","class":"cs","ref":L(sc,"csRef"),"aria-labelledby":"cs-title"}," ",h("div",{"class":"cs-stage ww","aria-hidden":"true"}," ",h("div",{"class":"cs-glow"})," ",h("div",{"class":"ww-wheel"}," ",h("div",{"class":"ww-card"},h("span",{"class":"ww-face"},h("img",{"src":"media/suite-org.webp","alt":"","draggable":"false"}),h("span",{"class":"ww-num"},"01")))," ",h("div",{"class":"ww-card"},h("span",{"class":"ww-face"},h("img",{"src":"media/suite-comp.webp","alt":"","draggable":"false"}),h("span",{"class":"ww-num"},"02")))," ",h("div",{"class":"ww-card"},h("span",{"class":"ww-face"},h("img",{"src":"media/suite-reg.webp","alt":"","draggable":"false"}),h("span",{"class":"ww-num"},"03")))," ",h("div",{"class":"ww-card"},h("span",{"class":"ww-face"},h("img",{"src":"media/suite-rev.webp","alt":"","draggable":"false"}),h("span",{"class":"ww-num"},"04")))," ",h("div",{"class":"ww-card"},h("span",{"class":"ww-face"},h("img",{"src":"media/suite-stats.webp","alt":"","draggable":"false"}),h("span",{"class":"ww-num"},"05")))," ",h("div",{"class":"ww-card"},h("span",{"class":"ww-face"},h("img",{"src":"media/suite-growth.webp","alt":"","draggable":"false"}),h("span",{"class":"ww-num"},"06")))," ",h("div",{"class":"ww-card"},h("span",{"class":"ww-face"},h("img",{"src":"media/suite-msg.webp","alt":"","draggable":"false"}),h("span",{"class":"ww-num"},"07")))," ",h("div",{"class":"ww-card"},h("span",{"class":"ww-face"},h("img",{"src":"media/suite-pub.webp","alt":"","draggable":"false"}),h("span",{"class":"ww-num"},"08")))," ")," ",h("div",{"class":"ww-label"},"Your full",h("br",{}),"league suite")," ",h("div",{"class":"ww-txt"}," ",h("div",{"class":"ww-tx"},h("span",{"class":"ww-tn"},"01 / 08"),h("p",{"class":"ww-tt"},"Manage Your Organization in One Place"),h("p",{"class":"ww-td"},"Run your operations, events and vendors from one system."),h("p",{"class":"ww-tg"},"Organization Management \u00b7 Event Management \u00b7 Vendor Management"))," ",h("div",{"class":"ww-tx"},h("span",{"class":"ww-tn"},"02 / 08"),h("p",{"class":"ww-tt"},"Build Leagues, Tournaments and Drafts"),h("p",{"class":"ww-td"},"Set up any competition for your sport and run your player draft."),h("p",{"class":"ww-tg"},"Competition Management \u00b7 Player Draft"))," ",h("div",{"class":"ww-tx"},h("span",{"class":"ww-tn"},"03 / 08"),h("p",{"class":"ww-tt"},"Register Players and Teams Online"),h("p",{"class":"ww-td"},"Enroll athletes and teams, and keep track of everyone involved."),h("p",{"class":"ww-tg"},"Registration \u00b7 CRM"))," ",h("div",{"class":"ww-tx"},h("span",{"class":"ww-tn"},"04 / 08"),h("p",{"class":"ww-tt"},"Track Your Revenue and Sponsors"),h("p",{"class":"ww-td"},"See your finances and manage every sponsorship."),h("p",{"class":"ww-tg"},"Financial Management \u00b7 Sponsorship Management"))," ",h("div",{"class":"ww-tx"},h("span",{"class":"ww-tn"},"05 / 08"),h("p",{"class":"ww-tt"},"Track Player Stats and Performance"),h("p",{"class":"ww-td"},"Record player stats and see how every athlete performs."),h("p",{"class":"ww-tg"},"Player Stats \u00b7 Sports Analytics"))," ",h("div",{"class":"ww-tx"},h("span",{"class":"ww-tn"},"06 / 08"),h("p",{"class":"ww-tt"},"Track Your League\u2019s Growth"),h("p",{"class":"ww-td"},"See how your organization is performing and growing."),h("p",{"class":"ww-tg"},"Business Analytics"))," ",h("div",{"class":"ww-tx"},h("span",{"class":"ww-tn"},"07 / 08"),h("p",{"class":"ww-tt"},"Message Your League by Text and Email"),h("p",{"class":"ww-td"},"Send league updates and custom SMS and email messages."),h("p",{"class":"ww-tg"},"League Updates \u00b7 Custom SMS & Email"))," ",h("div",{"class":"ww-tx"},h("span",{"class":"ww-tn"},"08 / 08"),h("p",{"class":"ww-tt"},"Publish Your League to Fans"),h("p",{"class":"ww-td"},"Brand your league, create athlete profiles, and share content across social media and the web."),h("p",{"class":"ww-tg"},"Media & Publishing \u00b7 Brand Customization \u00b7 Athlete Profiles \u00b7 Corner League Integration"))," ")," ",h("ol",{"class":"ww-idx"}," ",h("li",{},h("button",{"type":"button","class":"ww-ib","data-i":"0","tabindex":"-1"},"Manage Your Organization in One Place"))," ",h("li",{},h("button",{"type":"button","class":"ww-ib","data-i":"1","tabindex":"-1"},"Build Leagues, Tournaments and Drafts"))," ",h("li",{},h("button",{"type":"button","class":"ww-ib","data-i":"2","tabindex":"-1"},"Register Players and Teams Online"))," ",h("li",{},h("button",{"type":"button","class":"ww-ib","data-i":"3","tabindex":"-1"},"Track Your Revenue and Sponsors"))," ",h("li",{},h("button",{"type":"button","class":"ww-ib","data-i":"4","tabindex":"-1"},"Track Player Stats and Performance"))," ",h("li",{},h("button",{"type":"button","class":"ww-ib","data-i":"5","tabindex":"-1"},"Track Your League\u2019s Growth"))," ",h("li",{},h("button",{"type":"button","class":"ww-ib","data-i":"6","tabindex":"-1"},"Message Your League by Text and Email"))," ",h("li",{},h("button",{"type":"button","class":"ww-ib","data-i":"7","tabindex":"-1"},"Publish Your League to Fans"))," ")," ",h("div",{"class":"ww-hint"},"Scroll to learn more")," ")," ",h("div",{"class":"cs-list"}," ",h("h1",{"class":"h1 cs-h","id":"cs-title"},"Your full league suite.")," ",h("div",{"class":"cs-grid"}," ",h("article",{"class":"cs-card"},h("div",{"class":"cs-img"},h("img",{"src":"media/suite-org.webp","alt":"A lacrosse team and coach celebrating together on the field","loading":"lazy"})),h("h3",{"class":"cs-ct"},"Manage Your Organization in One Place"),h("p",{"class":"cs-cd"},"Run your operations, events and vendors from one system."),h("p",{"class":"cs-cg"},"Organization Management \u00b7 Event Management \u00b7 Vendor Management"))," ",h("article",{"class":"cs-card"},h("div",{"class":"cs-img"},h("img",{"src":"media/suite-comp.webp","alt":"Youth soccer players chasing the ball during a match","loading":"lazy"})),h("h3",{"class":"cs-ct"},"Build Leagues, Tournaments and Drafts"),h("p",{"class":"cs-cd"},"Set up any competition for your sport and run your player draft."),h("p",{"class":"cs-cg"},"Competition Management \u00b7 Player Draft"))," ",h("article",{"class":"cs-card"},h("div",{"class":"cs-img"},h("img",{"src":"media/suite-reg.webp","alt":"A women's soccer team in a pregame huddle","loading":"lazy"})),h("h3",{"class":"cs-ct"},"Register Players and Teams Online"),h("p",{"class":"cs-cd"},"Enroll athletes and teams, and keep track of everyone involved."),h("p",{"class":"cs-cg"},"Registration \u00b7 CRM"))," ",h("article",{"class":"cs-card"},h("div",{"class":"cs-img"},h("img",{"src":"media/suite-rev.webp","alt":"A youth hockey game on an outdoor rink with sponsor boards and fans","loading":"lazy"})),h("h3",{"class":"cs-ct"},"Track Your Revenue and Sponsors"),h("p",{"class":"cs-cd"},"See your finances and manage every sponsorship."),h("p",{"class":"cs-cg"},"Financial Management \u00b7 Sponsorship Management"))," ",h("article",{"class":"cs-card"},h("div",{"class":"cs-img"},h("img",{"src":"media/suite-stats.webp","alt":"A football player diving forward with the ball","loading":"lazy"})),h("h3",{"class":"cs-ct"},"Track Player Stats and Performance"),h("p",{"class":"cs-cd"},"Record player stats and see how every athlete performs."),h("p",{"class":"cs-cg"},"Player Stats \u00b7 Sports Analytics"))," ",h("article",{"class":"cs-card"},h("div",{"class":"cs-img"},h("img",{"src":"media/suite-growth.webp","alt":"A youth baseball batter swinging in front of a crowd of families","loading":"lazy"})),h("h3",{"class":"cs-ct"},"Track Your League\u2019s Growth"),h("p",{"class":"cs-cd"},"See how your organization is performing and growing."),h("p",{"class":"cs-cg"},"Business Analytics"))," ",h("article",{"class":"cs-card"},h("div",{"class":"cs-img"},h("img",{"src":"media/suite-msg.webp","alt":"An indoor volleyball spike at the net","loading":"lazy"})),h("h3",{"class":"cs-ct"},"Message Your League by Text and Email"),h("p",{"class":"cs-cd"},"Send league updates and custom SMS and email messages."),h("p",{"class":"cs-cg"},"League Updates \u00b7 Custom SMS & Email"))," ",h("article",{"class":"cs-card"},h("div",{"class":"cs-img"},h("img",{"src":"media/suite-pub.webp","alt":"A basketball player driving to the hoop in front of a packed gym","loading":"lazy"})),h("h3",{"class":"cs-ct"},"Publish Your League to Fans"),h("p",{"class":"cs-cd"},"Brand your league, create athlete profiles, and share content across social media and the web."),h("p",{"class":"cs-cg"},"Media & Publishing \u00b7 Brand Customization \u00b7 Athlete Profiles \u00b7 Corner League Integration"))," ")," ")," ")," "," ",h("section",{"id":"preview","class":"wrap sec"}," ",h("div",{"class":"sec-head"}," ",h("div",{}," ",h("p",{"class":"eyebrow"},"BUILD LEGIT TEAMS")," ",h("h2",{"class":"h1"},"Player Draft & Team Building")," ",h("p",{"style":"margin: 16px 0 0; font: italic 600 clamp(15px, 1.2vw, 19px)/1.4 var(--display); text-transform: uppercase; letter-spacing: .06em; color: var(--focus)"},"Player Draft \u00b7 Team Selection \u00b7 Rosters \u00b7 Draft Management")," ",h("span",{"class":"speed","aria-hidden":"true"})," ")," ",h("p",{"class":"body","style":"font-size: clamp(16px, 1.25vw, 19px)"},"Make building teams fun, fair, and effortless. Draft players, create balanced teams, and take the guesswork out of roster selection with a seamless drafting experience built for your league.")," ")," ",h("div",{"class":"app"}," ",h("div",{"class":"app-top"}," ",h("span",{"class":"app-title"},"City Basketball / Winter Season")," ",h("div",{"class":"tabs","role":"tablist","aria-label":"Preview views"}," ",(L(sc,"tabs")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["t"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("button",{"class":L(sc,"t.cls"),"type":"button","role":"tab","aria-selected":L(sc,"t.selected"),"onClick":L(sc,"t.select")},S(L(sc,"t.label")))," "];})(sc2);})," ")," ",h("button",{"class":"linkbtn","type":"button","onClick":L(sc,"reset")},"Reset preview")," ")," ",h("div",{"class":"app-body","role":"tabpanel"}," ",(L(sc,"isDraft") ? [" ",h("h3",{"class":"h2"},S(L(sc,"draftHeading")))," ",h("p",{"class":"body","style":"margin-top: 8px"},S(L(sc,"draftHint")))," ",h("div",{"class":"status","aria-live":"polite"}," ",h("span",{"class":"badge red"},h("span",{},h("span",{"class":"dot"}),"Live"))," ",h("span",{"class":"st-team"},S(L(sc,"statusTeam")))," ",h("span",{"class":"st-sep","aria-hidden":"true"},"\u00b7"),h("span",{},S(L(sc,"statusRound")))," ",h("span",{"class":"st-sep","aria-hidden":"true"},"\u00b7"),h("span",{},S(L(sc,"statusPick")))," ",h("span",{"class":"st-sep","aria-hidden":"true"},"\u00b7"),h("span",{"class":"st-clock"},S(L(sc,"clockText")))," ")," ",h("div",{"class":"draft-grid"}," ",h("div",{}," ",h("p",{"class":"col-label"},"Available players")," ",h("div",{"class":"plist"}," ",(L(sc,"available")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["p"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("div",{"class":"prow"}," ",h("span",{"class":"pmono","aria-hidden":"true"},S(L(sc,"p.mono")))," ",h("div",{},h("div",{"class":"pname"},S(L(sc,"p.name"))),h("div",{"class":"pmeta"},S(L(sc,"p.meta"))))," ",(L(sc,"canDraft") ? [h("button",{"class":"btn btn-ink btn-sm","type":"button","aria-label":L(sc,"p.label"),"onClick":L(sc,"p.draft")},h("span",{},"Draft player +"))] : null)," ")," "];})(sc2);})," ")," ")," ",h("div",{}," ",h("p",{"class":"col-label"},"Draft board \u00b7 snake order")," ",h("div",{"class":"board-wrap"}," ",h("div",{"class":"board"}," ",h("span",{})," ",(L(sc,"teams")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["t"]=__it;sc2.$index=__i;return (function(sc){return [h("span",{"class":"bhead"},S(L(sc,"t.name")))];})(sc2);})," ",(L(sc,"boardRows")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["row"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("span",{"class":"rlabel"},S(L(sc,"row.label")))," ",(L(sc,"row.cells")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["c"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("div",{"class":L(sc,"c.cls")},h("span",{"class":"cell-code"},S(L(sc,"c.code"))),h("div",{},h("div",{"class":"cell-name"},S(L(sc,"c.name"))),h("div",{"class":"cell-sub"},S(L(sc,"c.sub")))))," "];})(sc2);})," "];})(sc2);})," ")," ")," ")," ")," "] : null)," ",(L(sc,"isSchedule") ? [" ",h("h3",{"class":"h2"},"Week 1")," ",h("p",{"class":"body","style":"margin-top: 8px"},"Officials are assigned and scores post the moment they're saved.")," ",h("div",{"style":"margin-top: 18px"}," ",(L(sc,"schedule")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["g"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("div",{"class":"srow"}," ",h("div",{},h("div",{"class":"when"},S(L(sc,"g.day"))),h("div",{"class":"pmeta"},S(L(sc,"g.court"))))," ",h("div",{},h("div",{"class":"pname"},S(L(sc,"g.matchup"))),h("div",{"class":"pmeta"},S(L(sc,"g.status"))))," ",h("div",{"class":"pmeta officials-col"},S(L(sc,"g.crew")))," ",h("div",{"class":"score"},S(L(sc,"g.score")))," ")," "];})(sc2);})," ")," "] : null)," ",(L(sc,"isRoster") ? [" ",h("h3",{"class":"h2"},S(L(sc,"rosterTitle")))," ",h("p",{"class":"body","style":"margin-top: 8px"},S(L(sc,"rosterCoach"))+" \u00b7 Rosters fill as the draft runs.")," ",h("div",{"class":"pills"}," ",(L(sc,"rosterPills")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["t"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("button",{"class":L(sc,"t.cls"),"type":"button","aria-pressed":L(sc,"t.on"),"onClick":L(sc,"t.select")},S(L(sc,"t.name")))," "];})(sc2);})," ")," ",h("div",{"class":"roster"}," ",(L(sc,"rosterSlots")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["r"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("div",{"class":L(sc,"r.cls")},h("div",{},h("div",{"class":"pname"},S(L(sc,"r.name"))),h("div",{"class":"pmeta"},S(L(sc,"r.meta")))),h("span",{"class":"cell-code"},S(L(sc,"r.code"))))," "];})(sc2);})," ")," "] : null)," ",(L(sc,"isOfficials") ? [" ",h("h3",{"class":"h2"},"Your assigned games")," ",h("p",{"class":"body","style":"margin-top: 8px"},"Confirm availability and see the crew you're working with.")," ",h("div",{"style":"margin-top: 18px"}," ",(L(sc,"officials")||[]).map(function(__it,__i){var sc2=Object.create(sc);sc2["o"]=__it;sc2.$index=__i;return (function(sc){return [" ",h("div",{"class":"orow"}," ",h("div",{},h("div",{"class":"pname"},S(L(sc,"o.game"))),h("div",{"class":"pmeta"},S(L(sc,"o.when"))))," ",h("div",{"class":"pmeta"},S(L(sc,"o.crew")))," ",h("div",{}," ",(L(sc,"o.confirmed") ? [h("span",{"class":"ok"},h("span",{"class":"ok-dot","aria-hidden":"true"}),"Confirmed")] : null)," ",(L(sc,"o.pending") ? [h("button",{"class":"btn btn-ink btn-sm","type":"button","onClick":L(sc,"o.confirm")},h("span",{},"Confirm availability"))] : null)," ")," ")," "];})(sc2);})," ")," "] : null)," ")," ")," ",h("p",{"class":"foot"},"Illustrative UI. Fictional teams and players. Nothing here leaves this page.")," ")," "," ",h("section",{"id":"ticket-design-studio","class":"ticket-showcase","aria-labelledby":"ticket-showcase-title"}," ",h("div",{"class":"wrap ticket-showcase-layout"}," ",h("div",{"class":"ticket-showcase-copy"}," ",h("h2",{"class":"h1","id":"ticket-showcase-title"},"Make the ticket part of game day.")," ",h("p",{"class":"body"},"Give fans a pass that looks like your league, from the moment they reserve it to the moment they arrive at the gate.")," ",h("dl",{"class":"ticket-feature-list"}," ",h("dt",{},"Design it in your colors"),h("dd",{},"Start with a layout or make it your own. Add your logo, artwork, and sponsor placement. Adjust colors, texture, and section opacity in a live preview.")," ",h("dt",{},"Design once. Use it all season."),h("dd",{},"Save an organization template and reuse it across games and events. Matchups, dates, venues, and guest names fill in from the actual ticket.")," ",h("dt",{},"Ready for the gate"),h("dd",{},"Fans can open, download, or print their branded pass. The QR stays readable and gate validation is built in.")," ")," ",h("a",{"class":"btn btn-red","href":"https://admin.cornerleague.com/contact-sales"},h("span",{},"Talk to us about admissions"))," ")," ",h("div",{"class":"ticket-showcase-gallery"}," ",h("div",{"class":"tw","ref":L(sc,"twRef"),"tabindex":"0","role":"region","aria-roledescription":"carousel","aria-label":"Sample branded tickets. Use the arrow keys to turn."}," ",h("canvas",{"class":"tw-cv","aria-hidden":"true"})," ",h("div",{"class":"tw-src","aria-hidden":"true"}," ",h("div",{"class":"ticket-sample ticket-sample-courtside"},h("div",{"class":"ticket-sample-brand"},"Crown Town Basketball"),h("div",{"class":"ticket-sample-title"},h("span",{},"Courtside"),h("strong",{},"Mavericks vs. Raptors")),h("div",{"class":"ticket-sample-details"},"GENERAL ADMISSION",h("br",{}),"JAN 02 \u00b7 9:00 AM",h("br",{}),"Demo Arena"),h("div",{"class":"ticket-sample-guest"},"GUEST / SAMPLE FAN"),h("div",{"class":"ticket-sample-entry"},h("svg",{"class":"ticket-sample-qr","viewBox":"-2 -2 33 33","aria-hidden":"true","focusable":"false"},h("path",{"d":"M0 0h7v1h-7zM11 0h1v1h-1zM14 0h3v1h-3zM20 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h3v1h-3zM15 1h1v1h-1zM17 1h2v1h-2zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM10 2h1v1h-1zM13 2h1v1h-1zM18 2h1v1h-1zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h3v1h-3zM17 3h1v1h-1zM20 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h2v1h-2zM11 4h1v1h-1zM15 4h1v1h-1zM18 4h3v1h-3zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM12 5h1v1h-1zM14 5h1v1h-1zM16 5h3v1h-3zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h2v1h-2zM11 7h2v1h-2zM15 7h1v1h-1zM18 7h1v1h-1zM20 7h1v1h-1zM1 8h1v1h-1zM3 8h4v1h-4zM8 8h1v1h-1zM11 8h1v1h-1zM15 8h2v1h-2zM18 8h1v1h-1zM20 8h3v1h-3zM24 8h2v1h-2zM27 8h1v1h-1zM4 9h2v1h-2zM8 9h1v1h-1zM11 9h3v1h-3zM16 9h1v1h-1zM18 9h1v1h-1zM20 9h1v1h-1zM22 9h3v1h-3zM28 9h1v1h-1zM2 10h1v1h-1zM4 10h1v1h-1zM6 10h2v1h-2zM11 10h1v1h-1zM13 10h1v1h-1zM16 10h1v1h-1zM19 10h1v1h-1zM21 10h5v1h-5zM0 11h3v1h-3zM4 11h1v1h-1zM7 11h2v1h-2zM10 11h1v1h-1zM12 11h1v1h-1zM15 11h1v1h-1zM17 11h1v1h-1zM19 11h2v1h-2zM23 11h3v1h-3zM27 11h1v1h-1zM2 12h1v1h-1zM5 12h7v1h-7zM15 12h4v1h-4zM20 12h2v1h-2zM23 12h6v1h-6zM0 13h2v1h-2zM4 13h2v1h-2zM7 13h1v1h-1zM10 13h1v1h-1zM16 13h3v1h-3zM23 13h3v1h-3zM28 13h1v1h-1zM0 14h1v1h-1zM2 14h1v1h-1zM6 14h2v1h-2zM12 14h1v1h-1zM15 14h1v1h-1zM17 14h1v1h-1zM19 14h1v1h-1zM22 14h2v1h-2zM27 14h2v1h-2zM1 15h1v1h-1zM4 15h1v1h-1zM7 15h1v1h-1zM10 15h1v1h-1zM15 15h8v1h-8zM24 15h1v1h-1zM27 15h2v1h-2zM0 16h1v1h-1zM2 16h1v1h-1zM5 16h2v1h-2zM9 16h3v1h-3zM13 16h5v1h-5zM19 16h1v1h-1zM0 17h1v1h-1zM3 17h3v1h-3zM8 17h4v1h-4zM16 17h4v1h-4zM23 17h3v1h-3zM0 18h2v1h-2zM3 18h1v1h-1zM6 18h6v1h-6zM13 18h1v1h-1zM15 18h1v1h-1zM18 18h2v1h-2zM21 18h2v1h-2zM25 18h1v1h-1zM27 18h2v1h-2zM0 19h2v1h-2zM5 19h1v1h-1zM7 19h1v1h-1zM9 19h2v1h-2zM13 19h2v1h-2zM17 19h1v1h-1zM19 19h2v1h-2zM23 19h1v1h-1zM25 19h2v1h-2zM0 20h3v1h-3zM6 20h3v1h-3zM11 20h3v1h-3zM15 20h1v1h-1zM17 20h2v1h-2zM20 20h6v1h-6zM28 20h1v1h-1zM8 21h1v1h-1zM13 21h2v1h-2zM16 21h1v1h-1zM20 21h1v1h-1zM24 21h2v1h-2zM27 21h2v1h-2zM0 22h7v1h-7zM9 22h2v1h-2zM12 22h1v1h-1zM17 22h2v1h-2zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM26 22h1v1h-1zM28 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h2v1h-2zM11 23h2v1h-2zM15 23h1v1h-1zM17 23h1v1h-1zM19 23h2v1h-2zM24 23h1v1h-1zM26 23h1v1h-1zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h2v1h-2zM12 24h1v1h-1zM16 24h3v1h-3zM20 24h6v1h-6zM28 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h2v1h-2zM13 25h2v1h-2zM16 25h1v1h-1zM20 25h2v1h-2zM23 25h1v1h-1zM25 25h1v1h-1zM27 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM10 26h4v1h-4zM16 26h1v1h-1zM18 26h1v1h-1zM20 26h1v1h-1zM22 26h7v1h-7zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h3v1h-3zM12 27h1v1h-1zM15 27h1v1h-1zM19 27h1v1h-1zM24 27h3v1h-3zM0 28h7v1h-7zM9 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM16 28h3v1h-3zM24 28h1v1h-1zM26 28h2v1h-2z"})),"SAMPLE \u00b7 NOT VALID FOR ENTRY"))," ",h("div",{"class":"ticket-sample ticket-sample-clubhouse"},h("div",{"class":"ticket-sample-brand"},"Greenway Golf Club"),h("div",{"class":"ticket-sample-title"},h("span",{},"Clubhouse"),h("strong",{},"Spring Invitational")),h("div",{"class":"ticket-sample-details"},"GENERAL ADMISSION",h("br",{}),"APR 18 \u00b7 8:00 AM",h("br",{}),"Greenway Golf Course"),h("div",{"class":"ticket-sample-guest"},"GUEST / SAMPLE FAN"),h("div",{"class":"ticket-sample-entry"},h("svg",{"class":"ticket-sample-qr","viewBox":"-2 -2 33 33","aria-hidden":"true","focusable":"false"},h("path",{"d":"M0 0h7v1h-7zM8 0h1v1h-1zM10 0h1v1h-1zM14 0h2v1h-2zM19 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM13 1h2v1h-2zM17 1h4v1h-4zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM12 2h1v1h-1zM18 2h3v1h-3zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h3v1h-3zM17 3h1v1h-1zM20 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM13 4h3v1h-3zM18 4h2v1h-2zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM10 5h3v1h-3zM14 5h1v1h-1zM18 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM9 7h1v1h-1zM11 7h2v1h-2zM14 7h2v1h-2zM18 7h2v1h-2zM1 8h1v1h-1zM6 8h3v1h-3zM10 8h2v1h-2zM13 8h3v1h-3zM18 8h2v1h-2zM21 8h1v1h-1zM27 8h2v1h-2zM2 9h1v1h-1zM4 9h1v1h-1zM7 9h1v1h-1zM10 9h1v1h-1zM12 9h3v1h-3zM16 9h1v1h-1zM18 9h4v1h-4zM24 9h1v1h-1zM28 9h1v1h-1zM2 10h1v1h-1zM4 10h4v1h-4zM11 10h1v1h-1zM13 10h3v1h-3zM17 10h1v1h-1zM19 10h4v1h-4zM24 10h3v1h-3zM0 11h4v1h-4zM5 11h1v1h-1zM7 11h2v1h-2zM12 11h1v1h-1zM20 11h1v1h-1zM22 11h1v1h-1zM24 11h2v1h-2zM27 11h2v1h-2zM5 12h2v1h-2zM8 12h4v1h-4zM16 12h6v1h-6zM23 12h6v1h-6zM0 13h1v1h-1zM2 13h1v1h-1zM4 13h2v1h-2zM8 13h3v1h-3zM13 13h2v1h-2zM16 13h5v1h-5zM23 13h2v1h-2zM26 13h1v1h-1zM28 13h1v1h-1zM0 14h3v1h-3zM4 14h1v1h-1zM6 14h1v1h-1zM12 14h2v1h-2zM15 14h3v1h-3zM22 14h2v1h-2zM25 14h1v1h-1zM27 14h1v1h-1zM0 15h1v1h-1zM4 15h2v1h-2zM7 15h1v1h-1zM9 15h2v1h-2zM14 15h7v1h-7zM22 15h1v1h-1zM24 15h1v1h-1zM27 15h2v1h-2zM0 16h1v1h-1zM3 16h4v1h-4zM12 16h5v1h-5zM19 16h2v1h-2zM22 16h2v1h-2zM26 16h1v1h-1zM0 17h1v1h-1zM2 17h1v1h-1zM5 17h1v1h-1zM8 17h4v1h-4zM18 17h1v1h-1zM21 17h2v1h-2zM24 17h2v1h-2zM28 17h1v1h-1zM0 18h2v1h-2zM6 18h2v1h-2zM9 18h2v1h-2zM13 18h1v1h-1zM15 18h1v1h-1zM18 18h2v1h-2zM21 18h2v1h-2zM25 18h1v1h-1zM27 18h2v1h-2zM0 19h1v1h-1zM2 19h2v1h-2zM5 19h1v1h-1zM7 19h1v1h-1zM9 19h3v1h-3zM17 19h1v1h-1zM23 19h1v1h-1zM0 20h1v1h-1zM2 20h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM15 20h4v1h-4zM20 20h5v1h-5zM8 21h1v1h-1zM14 21h1v1h-1zM16 21h1v1h-1zM20 21h1v1h-1zM24 21h2v1h-2zM27 21h2v1h-2zM0 22h7v1h-7zM8 22h2v1h-2zM11 22h4v1h-4zM18 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM28 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM10 23h1v1h-1zM12 23h1v1h-1zM14 23h3v1h-3zM19 23h2v1h-2zM24 23h1v1h-1zM26 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM12 24h1v1h-1zM14 24h1v1h-1zM16 24h3v1h-3zM20 24h6v1h-6zM28 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM9 25h1v1h-1zM14 25h1v1h-1zM16 25h1v1h-1zM19 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM26 25h2v1h-2zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM11 26h2v1h-2zM18 26h3v1h-3zM23 26h2v1h-2zM26 26h2v1h-2zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h5v1h-5zM15 27h1v1h-1zM20 27h3v1h-3zM24 27h3v1h-3zM0 28h7v1h-7zM9 28h1v1h-1zM11 28h2v1h-2zM16 28h1v1h-1zM18 28h1v1h-1zM21 28h1v1h-1zM23 28h2v1h-2zM27 28h1v1h-1z"})),"SAMPLE \u00b7 NOT VALID FOR ENTRY"))," ",h("div",{"class":"ticket-sample ticket-sample-matchpoint"},h("div",{"class":"ticket-sample-brand"},"Riverside Tennis"),h("div",{"class":"ticket-sample-title"},h("span",{},"Match Point"),h("strong",{},"Riverside Open")),h("div",{"class":"ticket-sample-details"},"GENERAL ADMISSION",h("br",{}),"JUN 12 \u00b7 10:00 AM",h("br",{}),"Riverside Tennis Center"),h("div",{"class":"ticket-sample-guest"},"GUEST / SAMPLE FAN"),h("div",{"class":"ticket-sample-entry"},h("svg",{"class":"ticket-sample-qr","viewBox":"-2 -2 33 33","aria-hidden":"true","focusable":"false"},h("path",{"d":"M0 0h7v1h-7zM12 0h1v1h-1zM15 0h1v1h-1zM17 0h2v1h-2zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h2v1h-2zM16 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM12 2h4v1h-4zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM11 3h1v1h-1zM13 3h1v1h-1zM17 3h1v1h-1zM19 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h2v1h-2zM19 4h2v1h-2zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM12 5h2v1h-2zM17 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM9 7h2v1h-2zM13 7h1v1h-1zM16 7h1v1h-1zM18 7h3v1h-3zM1 8h3v1h-3zM5 8h2v1h-2zM10 8h1v1h-1zM12 8h2v1h-2zM15 8h1v1h-1zM17 8h1v1h-1zM20 8h1v1h-1zM26 8h2v1h-2zM0 9h6v1h-6zM7 9h1v1h-1zM11 9h1v1h-1zM18 9h1v1h-1zM20 9h1v1h-1zM24 9h1v1h-1zM26 9h2v1h-2zM0 10h1v1h-1zM5 10h3v1h-3zM9 10h2v1h-2zM12 10h2v1h-2zM15 10h1v1h-1zM18 10h1v1h-1zM22 10h1v1h-1zM25 10h1v1h-1zM27 10h1v1h-1zM3 11h1v1h-1zM10 11h1v1h-1zM13 11h2v1h-2zM16 11h1v1h-1zM18 11h1v1h-1zM20 11h1v1h-1zM23 11h1v1h-1zM27 11h1v1h-1zM2 12h1v1h-1zM6 12h2v1h-2zM12 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM18 12h2v1h-2zM21 12h2v1h-2zM24 12h1v1h-1zM27 12h1v1h-1zM2 13h1v1h-1zM7 13h2v1h-2zM11 13h2v1h-2zM14 13h1v1h-1zM16 13h2v1h-2zM19 13h1v1h-1zM28 13h1v1h-1zM1 14h1v1h-1zM4 14h5v1h-5zM13 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM23 14h2v1h-2zM28 14h1v1h-1zM0 15h1v1h-1zM2 15h2v1h-2zM5 15h1v1h-1zM7 15h4v1h-4zM12 15h1v1h-1zM14 15h1v1h-1zM18 15h2v1h-2zM24 15h1v1h-1zM26 15h1v1h-1zM4 16h3v1h-3zM9 16h5v1h-5zM15 16h1v1h-1zM17 16h1v1h-1zM19 16h1v1h-1zM21 16h2v1h-2zM24 16h1v1h-1zM27 16h1v1h-1zM1 17h1v1h-1zM3 17h1v1h-1zM7 17h1v1h-1zM10 17h3v1h-3zM19 17h1v1h-1zM21 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM6 18h3v1h-3zM13 18h2v1h-2zM17 18h2v1h-2zM20 18h2v1h-2zM23 18h1v1h-1zM26 18h3v1h-3zM2 19h1v1h-1zM4 19h1v1h-1zM9 19h2v1h-2zM15 19h2v1h-2zM18 19h3v1h-3zM24 19h1v1h-1zM26 19h1v1h-1zM1 20h2v1h-2zM4 20h4v1h-4zM9 20h2v1h-2zM12 20h4v1h-4zM17 20h1v1h-1zM20 20h6v1h-6zM27 20h2v1h-2zM8 21h2v1h-2zM12 21h4v1h-4zM17 21h1v1h-1zM20 21h1v1h-1zM24 21h3v1h-3zM0 22h7v1h-7zM11 22h1v1h-1zM14 22h2v1h-2zM18 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM26 22h3v1h-3zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h3v1h-3zM12 23h1v1h-1zM15 23h1v1h-1zM17 23h1v1h-1zM20 23h1v1h-1zM24 23h3v1h-3zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM9 24h2v1h-2zM13 24h1v1h-1zM16 24h1v1h-1zM19 24h6v1h-6zM26 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h1v1h-1zM17 25h1v1h-1zM19 25h3v1h-3zM24 25h1v1h-1zM27 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM11 26h1v1h-1zM14 26h1v1h-1zM20 26h4v1h-4zM25 26h2v1h-2zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h3v1h-3zM13 27h3v1h-3zM19 27h1v1h-1zM24 27h2v1h-2zM27 27h2v1h-2zM0 28h7v1h-7zM9 28h3v1h-3zM13 28h2v1h-2zM16 28h2v1h-2zM19 28h2v1h-2zM26 28h1v1h-1z"})),"SAMPLE \u00b7 NOT VALID FOR ENTRY"))," ")," ")," ",h("div",{"class":"tw-cap"},h("span",{"class":"tw-name","aria-live":"polite"},"Courtside"),h("span",{"class":"tw-dots"},h("button",{"type":"button","class":"tw-dot on","data-t":"0","aria-label":"Show the Courtside ticket"}),h("button",{"type":"button","class":"tw-dot","data-t":"1","aria-label":"Show the Clubhouse ticket"}),h("button",{"type":"button","class":"tw-dot","data-t":"2","aria-label":"Show the Match Point ticket"})))," ")," ")," ")," "," ",h("section",{"id":"media","class":"wrap sec"}," ",h("div",{"class":"md"}," ",h("div",{"class":"md-copy"}," ",h("h2",{"class":"h1"},"Media & Exposure")," ",h("p",{"class":"md-tags"},"Custom Branding \u00b7 Media Network \u00b7 Content \u00b7 Social Media \u00b7 SEO \u00b7 Sponsorships")," ",h("span",{"class":"speed","aria-hidden":"true"})," ",h("p",{"class":"body md-desc"},"Build your league\u2019s identity and take it beyond the game. Personalize your presence with your own branding and tap into Corner League\u2019s connected media ecosystem of websites, articles, social media, and search engines to reach more fans, engage families, grow your audience, and attract sponsorship opportunities.")," ",h("div",{},h("a",{"class":"btn btn-ink","href":"https://www.cornerleague.com","target":"_blank","rel":"noopener"},h("span",{},"Visit cornerleague.com ",h("svg",{"class":"ico","viewBox":"0 0 24 24","fill":"none","stroke":"currentColor","stroke-width":"2.2","aria-hidden":"true"},h("path",{"d":"M7 17L17 7M9 7h8v8"})))))," ")," ",h("div",{"class":"md-stage"}," ",h("span",{"class":"md-glow","aria-hidden":"true"})," ",h("div",{"class":"md-browser"}," ",h("div",{"class":"md-bar","aria-hidden":"true"},h("span",{"class":"md-dots"},h("i",{}),h("i",{}),h("i",{})),h("span",{"class":"md-url"},"cornerleague.com"))," ",h("div",{"class":"md-view"},h("img",{"class":"md-scroll","src":"media/media-article.jpg","alt":"Sample league story on the Corner League media site: Harbor City Tides rally to reach the SVL Final","width":"1280","height":"1760"}))," ")," ",h("figure",{"class":"md-cover c1"},h("img",{"src":"media/media-cover-spike.jpg","alt":"Sample magazine cover: SPIKE, the volleyball issue","width":"840","height":"1100"}))," ",h("figure",{"class":"md-cover c2"},h("img",{"src":"media/media-cover-hardwood.jpg","alt":"Sample magazine cover: HARDWOOD, the basketball issue","width":"840","height":"1100"}))," ",h("span",{"class":"md-chip k1 badge","aria-hidden":"true"},h("span",{},"Articles"))," ",h("span",{"class":"md-chip k2 badge red","aria-hidden":"true"},h("span",{},"Social"))," ",h("span",{"class":"md-chip k3 badge","aria-hidden":"true"},h("span",{},"Search"))," ")," ")," ")," "," ",h("section",{"class":"wrap sec"}," ",h("div",{"class":"final"}," ",h("div",{"class":"live-play live-play-closing-left","aria-hidden":"true"},h("svg",{"viewBox":"0 0 250 160","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","focusable":"false"},h("defs",{},h("mask",{"id":"lp-mask-1","maskunits":"userSpaceOnUse","x":"-30","y":"-30","width":"310","height":"220"},h("path",{"class":"lp-draw","stroke":"#ffffff","stroke-width":"14","pathlength":"1","d":"M30 40C70 140 150 20 214 110"}))),h("path",{"stroke-dasharray":"4 7","mask":"url(#lp-mask-1)","d":"M30 40C70 140 150 20 214 110"}),h("g",{"transform":"translate(214 110) rotate(50)"},h("path",{"class":"lp-arrow","d":"M-10 -5L0 0L-10 5"})),h("circle",{"class":"lp-mark","style":"animation-delay:0s","cx":"30","cy":"40","r":"9"}),h("circle",{"class":"lp-mark","style":"animation-delay:0.5s","cx":"110","cy":"130","r":"9"}),h("path",{"class":"lp-mark","style":"animation-delay:1s","d":"M163 23l14 14M177 23l-14 14"})))," ",h("div",{"class":"live-play live-play-closing-right","aria-hidden":"true"},h("svg",{"viewBox":"0 0 250 160","fill":"none","stroke":"currentColor","stroke-width":"2.6","stroke-linecap":"round","stroke-linejoin":"round","focusable":"false"},h("defs",{},h("mask",{"id":"lp-mask-2","maskunits":"userSpaceOnUse","x":"-30","y":"-30","width":"310","height":"220"},h("path",{"class":"lp-draw","stroke":"#ffffff","stroke-width":"14","pathlength":"1","d":"M220 30C170 120 90 10 34 120"}))),h("path",{"stroke-dasharray":"4 7","mask":"url(#lp-mask-2)","d":"M220 30C170 120 90 10 34 120"}),h("g",{"transform":"translate(34 120) rotate(120)"},h("path",{"class":"lp-arrow","d":"M-10 -5L0 0L-10 5"})),h("path",{"class":"lp-mark","style":"animation-delay:0s","d":"M213 23l14 14M227 23l-14 14"}),h("circle",{"class":"lp-mark","style":"animation-delay:0.5s","cx":"120","cy":"140","r":"9"}),h("circle",{"class":"lp-mark","style":"animation-delay:1s","cx":"60","cy":"30","r":"9"})))," ",h("p",{"class":"eyebrow"},"IT STARTS HERE")," ",h("h2",{"class":"final-h"},"Your next season,",h("br",{}),"ran like a Pro")," ",h("div",{"style":"margin-top: 40px"},h("a",{"class":"btn btn-red","href":"https://admin.cornerleague.com/create-organization"},h("span",{},"Get Started")))," ",h("a",{"class":"slink","href":"https://admin.cornerleague.com/sign-in"},"Already part of a league? Sign in \u2192")," ")," ")," ",h("footer",{"class":"ftr official-footer"}," ",h("div",{"class":"wrap"}," ",h("div",{"class":"footer-top"}," ",h("a",{"class":"official-brand","href":"index.html","aria-label":"Corner League OS home"},h("img",{"src":"media/official-logo-light.webp","alt":"Corner League OS","width":"216","height":"72"}))," ",h("nav",{"class":"flinks","aria-label":"Footer"}," ",h("a",{"href":"index.html"},"Home")," ",h("a",{"href":"#top"},"Platform")," ",h("a",{"href":"index.html#how"},"How it works")," ",h("a",{"href":"pricing.html"},"Pricing")," ",h("a",{"href":"https://admin.cornerleague.com/contact-sales"},"Contact sales")," ",h("a",{"href":"https://admin.cornerleague.com/sign-in"},"Sign in")," ",h("a",{"href":"https://www.cornerleague.com"},"Visit cornerleague.com")," ")," ")," ",h("div",{"class":"footer-bottom"}," ",h("span",{"class":"fb-tag"},"The work behind the sport.")," ",h("span",{"class":"fb-line"},"Corner League OS \u00b7 Built for the people behind every season.")," ",h("button",{"class":"fb-motion","type":"button","aria-pressed":L(sc,"motionOff"),"onClick":L(sc,"toggleMotion")},S(L(sc,"motionLabel")))," ")," ")," ")," "); }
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
    this.csRef = (el) => this.csAttach(el);
    this.twRef = (el) => this.twAttach(el);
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
  twStop() {
    const T = this.tw;
    if (!T) return;
    T.dead = true;
    if (T.raf) cancelAnimationFrame(T.raf);
    if (T.ro) T.ro.disconnect();
    if (T.io) T.io.disconnect();
    if (T.offs) T.offs.forEach((f) => f());
    this.tw = null;
  }
  twAttach(el) {
    if (this.tw && this.tw.el === el) return;
    this.twStop();
    if (!el || typeof window === 'undefined') return;
    // Warp Carousel: ring geometry, spin curve and lens shader follow the reference; the cards are the three sample tickets.
    const CW = 256, CR = 10, FOCAL = 734.103;
    const G = { qA: 0.46401, XLA: 165.774, zA: 35.354, psiA: 1.44638, a1: 1.31454, a2: 1.10948, qB: 0.74999, XB: 204.525, ZB: 355.405, bB: 0.69311, bE: 0.04614, vC: 203.134, aC: 229.260, kB: 0.01087, bP: 0.99129, qPR: 1.01828, bPL: 1.00920, qPL: 1.07139 };
    const poseAt = (q0) => {
      let q = q0;
      if (Math.abs(q) < 1) q -= G.kB * Math.pow(Math.sin(Math.PI * q), 2);
      const s = q < 0 ? -1 : 1, a = Math.abs(q), half = CW / 2;
      if (a <= G.qA) {
        const t = a / G.qA;
        const xl = -half + (G.XLA + half) * Math.pow(t, G.a1);
        const zl = G.zA * Math.pow(t, 4);
        const psi = G.psiA * Math.pow(t, G.a2);
        return [s * (xl + half * Math.cos(psi)), zl + half * Math.sin(psi), s * psi];
      }
      const dXL = ((G.XLA + half) * G.a1) / G.qA, dZL = (G.zA * 4) / G.qA, dps = (G.psiA * G.a2) / G.qA;
      let Hx, Hz;
      if (a <= G.qB) {
        const L = G.qB - G.qA, t = (a - G.qA) / L;
        const hx = G.XLA + CW * Math.cos(G.psiA), hz = G.zA + CW * Math.sin(G.psiA);
        const dhx = dXL - CW * Math.sin(G.psiA) * dps, dhz = dZL + CW * Math.cos(G.psiA) * dps;
        const h00 = 2 * t * t * t - 3 * t * t + 1, h10 = t * t * t - 2 * t * t + t, h01 = -2 * t * t * t + 3 * t * t, h11 = t * t * t - t * t;
        Hx = h00 * hx + h10 * L * dhx * G.bB + h01 * G.XB + h11 * L * G.vC * G.bE;
        Hz = h00 * hz + h10 * L * dhz * G.bB + h01 * G.ZB;
      } else {
        const d = a - G.qB;
        Hx = G.XB + G.vC * d + G.aC * d * d;
        Hz = G.ZB;
      }
      const qP = s < 0 ? G.qPL : G.qPR, bP = s < 0 ? G.bPL : G.bP, LP = qP - G.qA;
      const tp = Math.min(1, (a - G.qA) / LP);
      const psi = (2 * tp * tp * tp - 3 * tp * tp + 1) * G.psiA + (tp * tp * tp - 2 * tp * tp + tp) * LP * dps * bP + (-2 * tp * tp * tp + 3 * tp * tp) * Math.PI;
      return [s * (Hx - half * Math.cos(psi)), Hz - half * Math.sin(psi), s * psi];
    };
    const TK = [0, 3, 6, 8, 10, 11, 12, 13, 14, 16, 18, 21, 25, 30, 36, 45, 55, 70, 88, 110];
    const TB = [0, 0.02175, 0.12069, 0.22549, 0.35493, 0.43254, 0.51436, 0.5952, 0.6751, 0.83199, 0.9709, 1.12669, 1.27958, 1.40975, 1.53561, 1.68385, 1.79183, 1.89191, 1.95233, 2];
    const DRIFT = 0.06511, REST_PHASE = 81.828, STEP_FRAMES = 110;
    const SL = (() => {
      const n = TK.length, h = TK.slice(1).map((x, i) => x - TK[i]), dl = h.map((hi, i) => (TB[i + 1] - TB[i]) / hi), d = new Array(n).fill(0);
      for (let k = 1; k < n - 1; k++) {
        if (dl[k - 1] * dl[k] <= 0) d[k] = 0;
        else { const w1 = 2 * h[k] + h[k - 1], w2 = h[k] + 2 * h[k - 1]; d[k] = (w1 + w2) / (w1 / dl[k - 1] + w2 / dl[k]); }
      }
      const v = (dl[0] + dl[n - 2]) / 2; d[0] = v; d[n - 1] = v;
      return d;
    })();
    const spin = (f) => {
      if (f <= 0) return 0;
      if (f >= STEP_FRAMES) return 1;
      let i = 0;
      while (i < TK.length - 2 && f > TK[i + 1]) i++;
      const h = TK[i + 1] - TK[i], t = (f - TK[i]) / h;
      const h00 = 2 * t * t * t - 3 * t * t + 1, h10 = t * t * t - 2 * t * t + t, h01 = -2 * t * t * t + 3 * t * t, h11 = t * t * t - t * t;
      return (h00 * TB[i] + h10 * h * SL[i] + h01 * TB[i + 1] + h11 * h * SL[i + 1]) / 2;
    };
    const spinN = (f, n) => {
      if (n <= STEP_FRAMES + 0.5) return spin((f * STEP_FRAMES) / Math.max(1, n));
      if (f <= 80) return spin(f);
      return spin(80 + ((f - 80) * (STEP_FRAMES - 80)) / (n - 80));
    };
    const LEAD = (STEP_FRAMES - REST_PHASE) / 30;
    const glowShape = (pose) => {
      const px = pose[0], pz = pose[1], ps = pose[2], c = Math.cos(ps), sn = Math.sin(ps);
      if (c <= 0.02) return [0, 1, 0];
      const A = px, B = FOCAL + pz, tNear = B - 0.5 * CW * Math.abs(sn);
      let m = 0, mx = 0, mxx = 0;
      for (let u = -360; u <= 360; u += 3) {
        const hh = Math.exp(-Math.pow(Math.abs(u - 9) / 138, 4));
        if (hh < 0.003) continue;
        const k = u / 1.8 / FOCAL, den = sn * k - c;
        if (Math.abs(den) < 1e-4) continue;
        const sv = (A - B * k) / den, t = B + sv * sn;
        if (t < 4 || k * t * sn - t * c >= 0) continue;
        const dsdk = (B * c - A * sn) / (den * den);
        const soft = Math.min(Math.abs(dsdk / FOCAL) * 2.2, 40) + 0.5;
        const cov = Math.max(0, Math.min(1, (CW * 0.5 - Math.abs(sv)) / soft + 0.5));
        if (cov <= 0) continue;
        const near = Math.min(1, FOCAL / t), rel = Math.exp(-Math.pow(Math.max(t - tNear, 0) / 36, 1.5));
        const w = cov * near * near * rel * c * hh;
        m += w; mx += w * u; mxx += w * u * u;
      }
      if (m < 0.5) return [0, 1, 0];
      const mu = mx / m, sd = Math.sqrt(Math.max(1, mxx / m - mu * mu)), r = Math.max(6, sd / 0.581);
      return [mu, r, (m * 3) / (1.813 * r)];
    };
    const mod = (a, n) => ((a % n) + n) % n;
    const canvas = el.querySelector('.tw-cv');
    const srcs = Array.prototype.slice.call(el.querySelectorAll('.tw-src .ticket-sample'));
    const root = el.parentNode;
    const nameEl = root ? root.querySelector('.tw-name') : null;
    const dotEls = root ? Array.prototype.slice.call(root.querySelectorAll('.tw-dot')) : [];
    const REAL = srcs.length || 3, N = REAL * 2;
    const NAMES = ['Courtside', 'Clubhouse', 'Match Point'];
    const GLOWC = [[227, 180, 84], [216, 198, 152], [121, 169, 255]];
    const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const GAP = 3.6667, STEPN = 2;
    const T = { el: el, dead: false, raf: 0, offs: [], P: 0, from: 0, to: 0, t0: 0, n: STEP_FRAMES, v: 0, mode: 'rest', nextAuto: Infinity, visible: true, hiddenAt: 0, dragX: 0, dragP: 0, downX: 0, moved: false, lastT: 0, unitCss: 1, CH: 406, shown: -1 };
    this.tw = T;

    // ---- paint each ticket into a canvas, reading layout and styles from the hidden ticket at 256 px wide ----
    const cssGradient = (ctx, w, h, deg, stops) => {
      const r = (deg * Math.PI) / 180, dx = Math.sin(r), dy = -Math.cos(r);
      const L = Math.abs(w * dx) + Math.abs(h * dy);
      const g = ctx.createLinearGradient(w / 2 - (dx * L) / 2, h / 2 - (dy * L) / 2, w / 2 + (dx * L) / 2, h / 2 + (dy * L) / 2);
      stops.forEach((st) => g.addColorStop(st[0], st[1]));
      return g;
    };
    const paintTicket = (tk, cv, k) => {
      const ctx = cv.getContext('2d');
      const sc = cv.width / CW;
      const box = tk.getBoundingClientRect();
      const H = T.CH;
      const cs = window.getComputedStyle(tk);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.setTransform(sc, 0, 0, sc, 0, 0);
      ctx.save();
      ctx.beginPath();
      const W = CW;
      [[0.07 * W, 0], [0.93 * W, 0], [W, 0.04 * H], [W, 0.96 * H], [0.93 * W, H], [0.07 * W, H], [0, 0.96 * H], [0, 0.04 * H]].forEach((p, i) => { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = cs.backgroundColor;
      ctx.fillRect(0, 0, W, H);
      const rel = (e) => { const r = e.getBoundingClientRect(); return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height }; };
      // title panel texture
      const title = tk.querySelector('.ticket-sample-title');
      if (title) {
        const r = rel(title);
        ctx.save();
        ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
        ctx.translate(r.x, r.y);
        if (k === 0) {
          const a = (136 * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a), Lg = Math.abs(r.w * dx) + Math.abs(r.h * dy);
          ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 2;
          for (let p = 20; p < Lg; p += 21) {
            const cx = r.w / 2 + dx * (p - Lg / 2), cy = r.h / 2 + dy * (p - Lg / 2);
            ctx.beginPath(); ctx.moveTo(cx - dy * 400, cy + dx * 400); ctx.lineTo(cx + dy * 400, cy - dx * 400); ctx.stroke();
          }
        } else if (k === 1) {
          ctx.strokeStyle = 'rgba(255,255,255,.133)'; ctx.lineWidth = 1;
          for (let rr = 14.5; rr < 400; rr += 15) { ctx.beginPath(); ctx.arc(r.w / 2, r.h, rr, 0, Math.PI * 2); ctx.stroke(); }
        } else {
          const c1 = 'rgba(139,185,255,.333)', c2 = 'rgba(139,185,255,.2)', z = 'rgba(139,185,255,0)';
          ctx.fillStyle = cssGradient(ctx, r.w, r.h, 153, [[0, z], [0.48, z], [0.49, c1], [0.53, c1], [0.54, z], [0.59, z], [0.6, c2], [1, c2]]);
          ctx.fillRect(0, 0, r.w, r.h);
        }
        ctx.restore();
      }
      const guest = tk.querySelector('.ticket-sample-guest');
      if (guest) { const r = rel(guest); ctx.fillStyle = window.getComputedStyle(guest).backgroundColor; ctx.fillRect(r.x, r.y, r.w, r.h); }
      const bw = parseFloat(cs.borderTopWidth) || 4;
      ctx.fillStyle = cs.borderTopColor; ctx.fillRect(0, 0, W, bw); ctx.fillRect(0, H - bw, W, bw);
      // QR code
      const qr = tk.querySelector('.ticket-sample-qr');
      if (qr) {
        const r = rel(qr);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(r.x, r.y, r.w, r.h, 4); else ctx.rect(r.x, r.y, r.w, r.h);
        ctx.fill();
        const path = qr.querySelector('path');
        if (path && window.Path2D) {
          const q = r.w / 33;
          ctx.save(); ctx.translate(r.x + 2 * q, r.y + 2 * q); ctx.scale(q, q);
          ctx.fillStyle = '#101113'; ctx.fill(new Path2D(path.getAttribute('d')));
          ctx.restore();
        }
      }
      // text, line by line where the ticket lays it out
      const walker = document.createTreeWalker(tk, NodeFilter.SHOW_TEXT, null);
      const range = document.createRange();
      let node;
      while ((node = walker.nextNode())) {
        const raw = node.nodeValue;
        if (!raw || !raw.trim()) continue;
        const pe = node.parentNode;
        const st = window.getComputedStyle(pe);
        range.selectNodeContents(node);
        const rects = Array.prototype.slice.call(range.getClientRects()).filter((q) => q.width > 0.5);
        if (!rects.length) continue;
        let text = raw.replace(/\s+/g, ' ').trim();
        if (st.textTransform === 'uppercase') text = text.toUpperCase();
        ctx.font = st.fontStyle + ' ' + st.fontWeight + ' ' + st.fontSize + ' ' + st.fontFamily;
        const ls = st.letterSpacing === 'normal' ? 0 : parseFloat(st.letterSpacing) || 0;
        if ('letterSpacing' in ctx) ctx.letterSpacing = ls + 'px';
        ctx.fillStyle = st.color;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        let lines = [text];
        if (rects.length > 1) {
          const words = text.split(' '); lines = []; let cur = '';
          const maxW = rects.reduce((m, q) => Math.max(m, q.width), 0) + 2;
          words.forEach((wd) => { const tryL = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tryL).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = tryL; });
          if (cur) lines.push(cur);
        }
        lines.forEach((ln, i) => {
          const q = rects[Math.min(i, rects.length - 1)];
          ctx.fillText(ln, q.left - box.left + q.width / 2 + ls / 2, q.top - box.top + q.height / 2 + 0.5);
        });
      }
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      ctx.restore();
      // the punched notches
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath(); ctx.arc(W / 2, 0, 9, 0, Math.PI * 2); ctx.arc(W / 2, H, 9, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    };

    // ---- WebGL renderer (premultiplied, transparent stage so the page shows through) ----
    const VERT = '#version 300 es\nin vec2 aPos;\nvoid main(){ gl_Position = vec4(aPos, 0.0, 1.0); }';
    const FRAG = `#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec2 uRes;
uniform float uUnit;
uniform float uCH;
uniform vec4 uPose[4];
uniform vec3 uGlowCol[4];
uniform vec3 uGlowShape[4];
uniform float uWarp;
out vec4 outColor;
const float F = 734.10;
const float CW = 256.0;
const float CR = 10.0;
float lensH(float a){
  if (a <= 232.0) return a;
  float k[9] = float[9](232.0, 238.0, 245.0, 253.0, 262.0, 275.0, 295.0, 325.0, 360.0);
  float d[9] = float[9](1.1759, 1.0671, 1.0156, 1.0965, 0.6487, 0.2700, -0.1991, -0.4782, -0.0318);
  float s = 232.0;
  for (int i = 0; i < 8; i++){
    if (a <= k[i]) break;
    float x = min(a, k[i+1]);
    float t = (x - k[i]) / (k[i+1] - k[i]);
    s += (x - k[i]) * mix(1.0, mix(d[i], d[i+1], t * 0.5), uWarp);
  }
  if (a > 360.0) s += (a - 360.0) * mix(1.0, d[8], uWarp);
  return s;
}
float lensS(float a){
  float t = clamp((a - 262.0) / 93.0, 0.0, 2.0);
  return 1.0 + uWarp * (0.42 * pow(t, 1.5) + 0.045 * smoothstep(320.0, 360.0, a));
}
float sdRound(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}
vec4 shadeCard(vec4 pose, vec2 ps, float fx, float fy, out float depth){
  depth = 1e9;
  if (pose.w < 0.0) return vec4(0.0);
  float k = ps.x / F;
  float c = cos(pose.z), sn = sin(pose.z);
  float den = sn * k - c;
  if (abs(den) < 1e-5) return vec4(0.0);
  float A = pose.x, B = F + pose.y;
  float s = (A - B * k) / den;
  float t = B + s * sn;
  if (t < 4.0) return vec4(0.0);
  float y = t * ps.y / F;
  float dsdk = (B * c - A * sn) / (den * den);
  float fs = min(abs(dsdk / F) * fx, 48.0);
  float fyc = min(t / F * fy, 48.0);
  vec2 p = vec2(s, y);
  float d = sdRound(p, vec2(CW, uCH) * 0.5, CR);
  vec2 q = abs(p) - vec2(CW, uCH) * 0.5 + CR;
  vec2 n = q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  if (q.x > 0.0 && q.y > 0.0) n = normalize(q);
  float fp = length(vec2(fs * n.x, fyc * n.y)) + 1e-4;
  if (d > fp) return vec4(0.0);
  float cov = clamp(0.5 - d / fp, 0.0, 1.0);
  if (cov <= 0.0) return vec4(0.0);
  vec2 uv = vec2(s / CW + 0.5, 0.5 - y / uCH);
  vec4 tex = textureGrad(uTex, vec3(uv, pose.w), vec2(fs / CW, 0.0), vec2(0.0, fyc / uCH));
  if (tex.a > 0.02) depth = t;
  return tex * cov;
}
vec4 scene(vec2 ps, float fx, float fy){
  vec4 col[4];
  float dep[4];
  for (int i = 0; i < 4; i++) col[i] = shadeCard(uPose[i], ps, fx, fy, dep[i]);
  for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
      if (j < 3 - i && dep[j] > dep[j+1]) {
        float td = dep[j]; dep[j] = dep[j+1]; dep[j+1] = td;
        vec4 tc = col[j]; col[j] = col[j+1]; col[j+1] = tc;
      }
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 4; i++) acc += (1.0 - acc.a) * col[i];
  return acc;
}
vec4 glowAt(vec2 pu, float halfH){
  vec4 sum = vec4(0.0);
  float gH = min(halfH, uCH * 0.5 + 128.0);
  float dy = min(abs((gH - 11.0) - pu.y), abs(pu.y + (gH - 12.0)));
  if (dy > 40.0) return sum;
  for (int i = 0; i < 4; i++){
    vec3 sh = uGlowShape[i];
    if (sh.z <= 0.0) continue;
    float E = exp(-pow(abs(pu.x - sh.x) / sh.y, 4.0));
    if (E < 0.002) continue;
    float v = exp(-pow(dy / (18.5 * (0.45 + 0.55 * sqrt(E))), 3.0));
    float w = sh.z * E * v;
    sum += vec4(uGlowCol[i] * w, w);
  }
  return sum;
}
vec4 stageBg(vec2 pu, float halfH){
  vec4 g = glowAt(pu, halfH);
  if (g.a <= 0.0) return vec4(0.0);
  float I = clamp(g.a, 0.0, 1.0) * 0.85;
  return vec4(g.rgb / g.a * I, I);
}
vec4 render(vec2 pu, float halfH){
  float au = min(abs(pu.x), 360.0);
  float px = 1.0 / uUnit;
  vec4 bg = stageBg(pu, halfH);
  if (au < 236.0 || uWarp <= 0.0) {
    vec4 c = scene(pu, px, px);
    return c + (1.0 - c.a) * bg;
  }
  float e = 0.064 * uWarp * smoothstep(275.0, 360.0, au);
  float S0 = lensS(au);
  float sg = pu.x < 0.0 ? -1.0 : 1.0;
  float blur = 1.0 + 30.0 * pow(smoothstep(240.0, 340.0, au), 1.5) * uWarp;
  float fyb = 1.0 + 15.0 * smoothstep(280.0, 352.0, au) * uWarp;
  float gain = 1.0 + 0.17 * smoothstep(285.0, 350.0, au) * uWarp;
  vec3 acc; float al = 0.0;
  for (int ch = 0; ch < 3; ch++){
    float off = uWarp * (ch == 0 ? -20.92 : (ch == 1 ? 0.0 : 11.91));
    float h = lensH(au) + off * smoothstep(289.8, 344.9, au);
    float h0 = lensH(au - 0.5) + off * smoothstep(289.8, 344.9, au - 0.5);
    float h1 = lensH(au + 0.5) + off * smoothstep(289.8, 344.9, au + 0.5);
    float fx = px * max(abs(h1 - h0), 0.02) * blur;
    float S = S0 * (ch == 0 ? 1.0 + e : (ch == 1 ? 1.0 : 1.0 - e));
    vec4 c = scene(vec2(sg * h, pu.y / S), fx, px / S * fyb);
    c.rgb = min(c.rgb * gain, vec3(c.a));
    vec4 v = c + (1.0 - c.a) * bg;
    acc[ch] = v[ch];
    al = max(al, v.a);
  }
  return vec4(min(acc, vec3(al)), al);
}
void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 pu = (fc - 0.5 * uRes) / uUnit;
  float halfH = 0.5 * uRes.y / uUnit;
  outColor = render(pu, halfH);
}`;
    const createGL = () => {
      let gl = null;
      try { gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: false }); } catch (x) { gl = null; }
      if (!gl) return null;
      const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; } return o; };
      const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.bindAttribLocation(prog, 0, 'aPos'); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return null; }
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const tex = gl.createTexture();
      const loc = {};
      ['uTex', 'uRes', 'uUnit', 'uCH', 'uPose', 'uGlowCol', 'uGlowShape', 'uWarp'].forEach((n) => { loc[n] = gl.getUniformLocation(prog, n); });
      return { gl: gl, prog: prog, tex: tex, loc: loc, aniso: gl.getExtension('EXT_texture_filter_anisotropic') };
    };
    let gls = createGL();
    const ctx2d = gls ? null : canvas.getContext('2d');
    let cardCanvases = [];
    let texW = 0;
    const upload = () => {
      if (!gls || !cardCanvases.length) return;
      const gl = gls.gl, w = cardCanvases[0].width, h = cardCanvases[0].height;
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, gls.tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, w, h, cardCanvases.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      cardCanvases.forEach((cv, i) => { gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, cv); });
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (gls.aniso) gl.texParameterf(gl.TEXTURE_2D_ARRAY, gls.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    };
    const paintAll = (w) => {
      const CH = T.CH;
      cardCanvases = srcs.map((tk, k) => {
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = Math.round((w * CH) / CW);
        paintTicket(tk, cv, k);
        return cv;
      });
      texW = w;
      upload();
    };
    let W = 0, H = 0, unit = 1;
    const resize = (force) => {
      const cw = el.clientWidth || 600;
      // phones crop the outer flare a little so the ticket reads larger
      const SW = cw < 640 ? 600 : 720;
      const CH = Math.max.apply(null, srcs.map((t) => t.offsetHeight || 0).concat([300]));
      const chChanged = Math.abs(CH - T.CH) > 0.5;
      T.CH = CH;
      T.unitCss = cw / SW;
      const hCss = Math.round((CH + 190) * T.unitCss);
      el.style.height = hCss + 'px';
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(2, Math.round(cw * dpr)); H = Math.max(2, Math.round(hCss * dpr));
      if (canvas.width !== W) canvas.width = W;
      if (canvas.height !== H) canvas.height = H;
      unit = W / SW;
      const want = Math.min(1024, Math.max(256, Math.round(CW * unit * 1.25)));
      if (want !== texW || chChanged || force) paintAll(want);
    };
    const poseSet = (P) => {
      const ids = [];
      for (let c = 0; c < N; c++) ids.push({ c: c, q: mod(c - P + N / 2, N) - N / 2 });
      ids.sort((a, b) => Math.abs(a.q) - Math.abs(b.q));
      return ids.slice(0, 4).map((it) => (Math.abs(it.q) > 2.05 ? { pose: [0, 0, 0], layer: -1 } : { pose: poseAt(it.q), layer: it.c % REAL }));
    };
    const poseArr = new Float32Array(16), glowArr = new Float32Array(12), shapeArr = new Float32Array(12);
    const drawFallback = (set) => {
      const ctx = ctx2d;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const proj = (X, Zb, Y) => { const D = FOCAL + Zb; return [W / 2 + ((X * FOCAL) / D) * unit, H / 2 - ((Y * FOCAL) / D) * unit]; };
      const items = set.filter((p) => p.layer >= 0).sort((a, b) => b.pose[1] - a.pose[1]);
      const strips = 32, eps = 1.5 / Math.max(unit, 0.25), half = CW / 2, CH = T.CH;
      items.forEach((it) => {
        const cx = it.pose[0], zb = it.pose[1], psi = it.pose[2];
        const cv = cardCanvases[it.layer];
        if (!cv) return;
        const tpu = cv.width / CW, csn = Math.cos(psi), sn = Math.sin(psi);
        const at = (sv, y) => proj(cx + sv * csn, zb + sv * sn, y);
        for (let i = 0; i < strips; i++) {
          const s0 = -half + (CW * i) / strips - (i > 0 ? eps : 0);
          const s1 = -half + (CW * (i + 1)) / strips + (i < strips - 1 ? eps : 0);
          if (FOCAL + zb + s0 * sn < 10 || FOCAL + zb + s1 * sn < 10) continue;
          const tl = at(s0, CH / 2), tr = at(s1, CH / 2), bl = at(s0, -CH / 2), br = at(s1, -CH / 2);
          ctx.save();
          ctx.beginPath(); ctx.moveTo(tl[0], tl[1]); ctx.lineTo(tr[0], tr[1]); ctx.lineTo(br[0], br[1]); ctx.lineTo(bl[0], bl[1]); ctx.closePath(); ctx.clip();
          const sm = (s0 + s1) / 2, mt = at(sm, CH / 2), mb = at(sm, -CH / 2), sw = (s1 - s0) * tpu;
          const a = (tr[0] - tl[0]) / sw, b = (tr[1] - tl[1]) / sw, c = ((mb[0] - mt[0]) / cv.height) * 1.025, d = ((mb[1] - mt[1]) / cv.height) * 1.025;
          const smx = (sm + half) * tpu;
          ctx.setTransform(a, b, c, d, (mt[0] + mb[0]) / 2 - a * smx - c * (cv.height / 2), (mt[1] + mb[1]) / 2 - b * smx - d * (cv.height / 2));
          const x0 = Math.max(0, (s0 + half) * tpu - 1), x1 = Math.min(cv.width, (s0 + half) * tpu + sw + 1);
          ctx.drawImage(cv, x0, 0, x1 - x0, cv.height, x0, 0, x1 - x0, cv.height);
          ctx.restore();
        }
      });
    };
    const draw = () => {
      if (T.dead) return;
      const set = poseSet(T.P);
      if (gls) {
        const gl = gls.gl;
        gl.viewport(0, 0, W, H);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(gls.prog);
        set.forEach((st, j) => {
          poseArr[j * 4] = st.pose[0]; poseArr[j * 4 + 1] = st.pose[1]; poseArr[j * 4 + 2] = st.pose[2]; poseArr[j * 4 + 3] = st.layer;
          const gc = st.layer >= 0 ? GLOWC[st.layer] : [255, 255, 255];
          glowArr[j * 3] = gc[0] / 255; glowArr[j * 3 + 1] = gc[1] / 255; glowArr[j * 3 + 2] = gc[2] / 255;
          const gs = st.layer >= 0 ? glowShape(st.pose) : [0, 1, 0];
          shapeArr[j * 3] = gs[0]; shapeArr[j * 3 + 1] = gs[1]; shapeArr[j * 3 + 2] = gs[2];
        });
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, gls.tex);
        gl.uniform1i(gls.loc.uTex, 0);
        gl.uniform2f(gls.loc.uRes, W, H);
        gl.uniform1f(gls.loc.uUnit, unit);
        gl.uniform1f(gls.loc.uCH, T.CH);
        gl.uniform4fv(gls.loc.uPose, poseArr);
        gl.uniform3fv(gls.loc.uGlowCol, glowArr);
        gl.uniform3fv(gls.loc.uGlowShape, shapeArr);
        gl.uniform1f(gls.loc.uWarp, 1);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else if (ctx2d) drawFallback(set);
      const front = mod(Math.round(T.P - DRIFT), N) % REAL;
      if (front !== T.shown) {
        T.shown = front;
        if (nameEl) nameEl.textContent = NAMES[front];
        dotEls.forEach((d, i) => { if (i === front) d.classList.add('on'); else d.classList.remove('on'); });
      }
    };
    const now = () => performance.now() / 1000;
    const go = (delta, fromAuto) => {
      const t = now();
      if (reduced) { T.P = Math.round(T.P - DRIFT) + delta; T.mode = 'rest'; draw(); return; }
      T.from = T.P; T.to = Math.round(T.P - DRIFT) + delta + DRIFT; T.t0 = t;
      T.n = fromAuto ? GAP * 30 : STEP_FRAMES;
      T.mode = 'spin';
      if (!fromAuto) T.nextAuto = t + GAP;
      kick();
    };
    const step = () => {
      const t = now();
      if (T.mode === 'spin') {
        const f = (t - T.t0) * 30;
        T.P = T.from + (T.to - T.from) * spinN(f, T.n);
        if (f >= T.n) T.mode = 'rest';
      } else if (T.mode === 'spring') {
        const dt = Math.min(0.034, Math.max(0, t - T.lastT));
        T.lastT = t;
        for (let i = 0; i < 4; i++) { const acc = -60 * (T.P - T.to) - 13 * T.v; T.v += (acc * dt) / 4; T.P += (T.v * dt) / 4; }
        if (Math.abs(T.P - T.to) < 4e-4 && Math.abs(T.v) < 3e-3) { T.P = T.to; T.v = 0; T.mode = 'rest'; }
      }
    };
    const loop = () => {
      T.raf = 0;
      if (T.dead || !T.visible) return;
      const t = now();
      if (!reduced && T.mode !== 'drag' && T.mode !== 'spring' && t >= T.nextAuto) { T.nextAuto = Math.max(T.nextAuto + GAP, t + GAP * 0.5); go(STEPN, true); }
      step();
      draw();
      if (!reduced || T.mode !== 'rest') T.raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!T.raf && !T.dead && T.visible) T.raf = requestAnimationFrame(loop); };
    const t0 = now();
    if (!reduced) {
      T.from = -STEPN + DRIFT; T.to = DRIFT; T.t0 = t0 - REST_PHASE / 30; T.n = STEP_FRAMES; T.mode = 'spin';
      T.P = T.from + (T.to - T.from) * spin(REST_PHASE);
      T.nextAuto = t0 + LEAD;
    } else T.P = DRIFT;
    resize(true); draw();
    if (window.ResizeObserver) {
      T.ro = new ResizeObserver(() => { resize(false); draw(); });
      T.ro.observe(el);
      if (srcs[0]) T.ro.observe(srcs[0]);
    }
    const setVisible = (vis) => {
      const t = now();
      if (vis === T.visible) return;
      if (!vis) T.hiddenAt = t;
      else { const dt = t - T.hiddenAt; T.t0 += dt; T.nextAuto += dt; T.lastT = t; }
      T.visible = vis;
      if (vis) kick();
    };
    let inView = true;
    if (window.IntersectionObserver) {
      T.io = new IntersectionObserver((ents) => { inView = ents.some((e) => e.isIntersecting); setVisible(inView && document.visibilityState === 'visible'); });
      T.io.observe(el);
    }
    const onVis = () => setVisible(inView && document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    T.offs.push(() => document.removeEventListener('visibilitychange', onVis));
    const onLost = (e) => { e.preventDefault(); };
    const onRestored = () => { gls = createGL(); texW = 0; resize(true); kick(); };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    T.offs.push(() => { canvas.removeEventListener('webglcontextlost', onLost); canvas.removeEventListener('webglcontextrestored', onRestored); });
    const down = (e) => {
      if (e.button > 0) return;
      if (el.setPointerCapture) { try { el.setPointerCapture(e.pointerId); } catch (x) {} }
      T.mode = 'drag'; T.dragX = e.clientX; T.downX = e.clientX; T.dragP = T.P; T.v = 0; T.moved = false; T.lastT = now();
      kick();
    };
    const move = (e) => {
      if (T.mode !== 'drag') return;
      const t = now();
      const P = T.dragP - (e.clientX - T.dragX) / (T.unitCss * 300);
      const dt = Math.max(1 / 240, t - T.lastT);
      T.v = 0.6 * T.v + 0.4 * ((P - T.P) / dt);
      T.P = P; T.lastT = t;
      if (Math.abs(e.clientX - T.downX) > 5) T.moved = true;
      draw();
    };
    const up = (e) => {
      if (T.mode !== 'drag') return;
      const t = now();
      T.nextAuto = t + GAP;
      if (!T.moved) {
        T.mode = 'rest';
        const r = el.getBoundingClientRect();
        const ux = (e.clientX - r.left - r.width / 2) / T.unitCss;
        if (ux > 168) go(1, false); else if (ux < -168) go(-1, false);
        return;
      }
      if (t - T.lastT > 0.08) T.v = 0;
      T.to = Math.round(T.P + T.v * 0.16);
      if (reduced) { T.P = T.to; T.mode = 'rest'; draw(); return; }
      T.mode = 'spring'; T.lastT = t;
      kick();
    };
    const key = (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      go(e.key === 'ArrowRight' ? 1 : -1, false);
    };
    const dotClick = (e) => {
      const d = e.target && e.target.closest ? e.target.closest('.tw-dot') : null;
      if (!d) return;
      const want = +d.getAttribute('data-t');
      const cur = mod(Math.round(T.P - DRIFT), N) % REAL;
      let delta = want - cur;
      if (delta > 1) delta -= REAL;
      if (delta < -1) delta += REAL;
      if (delta) go(delta, false);
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', key);
    if (root) root.addEventListener('click', dotClick);
    T.offs.push(() => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('keydown', key); if (root) root.removeEventListener('click', dotClick); });
    const fonts = document.fonts;
    if (fonts) {
      const refit = () => { if (!T.dead) { resize(true); draw(); } };
      if (fonts.addEventListener) { fonts.addEventListener('loadingdone', refit); T.offs.push(() => fonts.removeEventListener('loadingdone', refit)); }
      if (fonts.ready && fonts.ready.then) fonts.ready.then(refit);
    }
    T.offs.push(() => { if (gls) { try { gls.gl.deleteTexture(gls.tex); gls.gl.deleteProgram(gls.prog); } catch (x) {} } });
    kick();
  }
  csAttach(el) {
    this.CS_HOLD = 0.42; this.CS_END = 0.6;
    if (el === this.csEl) return;
    this.csStop();
    this.csEl = el;
    if (!el || typeof window === 'undefined') return;
    this.csGrab();
    this.csCur = 0; this.csTarget = 0; this.csActive = -1; this.csGeo = null;
    this.csOnScroll = () => { this.csGuard(); this.csMeasure(); this.csKick(); };
    this.csOnWheel = (e) => this.csWheel_(e);
    this.csOnTS = (e) => this.csTouchStart(e);
    this.csOnTM = (e) => this.csTouchMove(e);
    this.csOnTE = (e) => this.csTouchEnd(e);
    this.csOnKey = (e) => this.csKey(e);
    this.csOnResize = () => { this.csGeo = null; this.csRC = null; this.csSetMode(); };
    this.csOnClick = (e) => {
      const b = e.target && e.target.closest ? e.target.closest('.ww-ib') : null;
      if (!b) return;
      const i = +b.getAttribute('data-i');
      if (this.csMode === 'roll') this.csGoto(i + 1, 'click');
      else { this.csTarget = i + 1; this.csKick(); }
    };
    window.addEventListener('scroll', this.csOnScroll, { passive: true });
    window.addEventListener('resize', this.csOnResize);
    window.addEventListener('wheel', this.csOnWheel, { passive: false });
    window.addEventListener('touchstart', this.csOnTS, { passive: true });
    window.addEventListener('touchmove', this.csOnTM, { passive: false });
    window.addEventListener('touchend', this.csOnTE, { passive: true });
    window.addEventListener('touchcancel', this.csOnTE, { passive: true });
    window.addEventListener('keydown', this.csOnKey);
    el.addEventListener('click', this.csOnClick);
    this.csSetMode();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (this.csEl === el) { this.csGeo = null; this.csRC = null; this.csRender(this.csCur); } });
  }
  // ---- one feature per gesture ----
  // While the wheel is pinned, a swipe, wheel flick or arrow key turns it exactly one feature,
  // however hard it is. The page jumps to that feature's resting point (the stage is pinned, so
  // nothing visible jumps) and the wheel eases round on its own clock. Everything else the
  // gesture sends (trackpad and touch momentum) is swallowed until the gesture ends.
  csRange() {
    const vh = window.innerHeight;
    if (!this.csRC || this.csRC.vh !== vh) {
      const top = this.csEl.getBoundingClientRect().top + window.scrollY;
      const span = Math.max(1, this.csEl.offsetHeight - vh);
      this.csRC = { start: top, end: top + span, span: span, vh: vh };
    }
    return this.csRC;
  }
  csRestY(k) {
    const K = this.csCards.length, r = this.csRange();
    const x = k <= 0 ? 0 : (k >= K ? K + this.CS_END - 0.06 : k + this.CS_HOLD * 0.5);
    return Math.round(r.start + (x / (K + this.CS_END)) * r.span);
  }
  csNow() { return this.csTween ? this.csTween.to : this.csTarget; }
  csNext(dir) {
    const K = this.csCards.length, c = this.csNow();
    const n = dir > 0 ? Math.floor(c + 1e-6) + 1 : Math.ceil(c - 1e-6) - 1;
    return Math.max(0, Math.min(K, n));
  }
  csJump(y) {
    try { window.scrollTo({ top: y, behavior: 'instant' }); } catch (x) { window.scrollTo(0, y); }
  }
  csGoto(k, src) {
    if (!this.csEl || this.csMode !== 'roll') return;
    const K = this.csCards.length;
    k = Math.max(0, Math.min(K, k));
    const goal = this.csTween ? this.csTween.to : this.csTarget;
    if (Math.abs(goal - k) < 1e-3 && (this.csTween || Math.abs(this.csCur - k) < 1e-3)) return;
    const from = this.csCur;
    const big = (Math.min(from, k) < 1);
    const touch = src === 'touch';
    this.csTween = { from: from, to: k, t0: performance.now(), dur: touch ? (big ? 1100 : 860) : (big ? 900 : 640), ease: touch ? 'inout' : 'out' };
    this.csJump(this.csRestY(k));
    this.csMeasure();
    this.csTarget = k;
    this.csKick();
  }
  csScrollTo(y, dur) {
    const y0 = window.scrollY, t0 = performance.now();
    if (this.csSTRaf) cancelAnimationFrame(this.csSTRaf);
    this.csScrollTw = { to: y };
    const st = (now) => {
      const q = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - q, 3);
      this.csJump(Math.round(y0 + (y - y0) * e));
      if (q < 1 && this.csScrollTw) this.csSTRaf = requestAnimationFrame(st);
      else { this.csScrollTw = null; this.csSTRaf = 0; }
    };
    this.csSTRaf = requestAnimationFrame(st);
  }
  csBusy() {
    const tw = this.csTween;
    return !!(this.csScrollTw || (tw && performance.now() - tw.t0 < tw.dur));
  }
  csWheel_(e) {
    if (!this.csEl || this.csMode !== 'roll' || e.ctrlKey || e.defaultPrevented) return;
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
    if (Math.abs(e.deltaX) > Math.abs(dy) || !dy) return;
    const now = performance.now(), ad = Math.abs(dy), dir = dy > 0 ? 1 : -1;
    const gap = now - (this.csLastWheel || 0);
    this.csLastWheel = now;
    const H = this.csWH || (this.csWH = []);
    // a pause in the event stream, or a change of direction, starts a new gesture
    if (gap > 140 || (this.csLocked && dir !== this.csGDir && ad > 6)) { this.csLocked = false; this.csDriving = false; this.csAcc = 0; this.csAcc2 = 0; H.length = 0; this.csPeak = 0; }
    // trackpad momentum: the last few deltas keep shrinking. A sharp jump on top of it is a fresh push.
    let le = 0, lt = 0;
    for (let i = Math.max(1, H.length - 4); i < H.length; i++) { if (H[i] <= H[i - 1]) le++; if (H[i] < H[i - 1]) lt++; }
    const recent = H.length ? Math.max.apply(null, H.slice(-3)) : 0;
    // (its tail flattens out at a fraction of the push that started it, so a low plateau counts as coasting too)
    const peak = this.csPeak || 0;
    const coasting = ad < 3 || (H.length >= 4 && le >= 3 && ad <= H[H.length - 1] && (lt >= 2 || ad < peak * 0.35));
    const spike = H.length >= 3 && ad > recent * 1.5 + 6;
    H.push(ad); if (H.length > 10) H.shift();
    if (spike) this.csPeak = ad; else if (ad > (this.csPeak || 0)) this.csPeak = ad;
    const r = this.csRange(), y = window.scrollY, K = this.csCards.length;
    // The browser has already decided this gesture scrolls natively (it began outside the wheel);
    // it can't be held back here, so the scroll guard keeps it from carrying into the wheel.
    if (!e.cancelable) { this.csNativeAt = now; return; }
    if (this.csScrollTw) { e.preventDefault(); return; }
    // A gesture that began on the wheel and carried on past it: keep scrolling the page for it.
    if (this.csDriving) { e.preventDefault(); this.csDrive(dy); return; }
    const inside = y >= r.start - 2 && y <= r.end + 2;
    if (!inside) {
      const fromBelow = dy < 0 && y > r.end && y + dy < r.end + 2;
      const fromAbove = dy > 0 && y < r.start && y + dy > r.start - 2;
      if (!fromBelow && !fromAbove) return;
      e.preventDefault();
      if (this.csLocked) return;
      this.csLocked = true; this.csGDir = dir; this.csLastStepAt = now;
      this.csScrollTo(this.csRestY(fromBelow ? K : 0), 480);
      return;
    }
    const cur = this.csNow();
    const atEdge = (dir > 0 && cur >= K - 1e-3) || (dir < 0 && cur <= 1e-3);
    const since = now - (this.csLastStepAt || -1e9);
    if (atEdge) {
      // At the first or last feature: hold back only the tail of the swipe that just landed here, then
      // scroll the page on ourselves. Some browsers won't restart native scrolling partway through a
      // gesture they've seen held back (that's what made a click necessary), so we never hand it back mid-gesture.
      e.preventDefault();
      if (this.csLocked && !spike && (since < 650 || (coasting && since < 1500))) return;
      this.csLocked = false; this.csAcc = 0; this.csAcc2 = 0;
      this.csDriving = true; this.csDrive(dy);
      return;
    }
    e.preventDefault();
    const go = () => {
      this.csLocked = true; this.csGDir = dir; this.csLastStepAt = now; this.csAcc = 0; this.csAcc2 = 0;
      this.csGoto(this.csNext(dir), 'wheel');
    };
    if (!this.csLocked) {
      this.csAcc = (this.csAcc || 0) + dy;
      if (Math.abs(this.csAcc) >= 12) go();
      return;
    }
    // inside a gesture that already turned the wheel
    if (spike && since > 200) { go(); return; }
    if (coasting) { this.csAcc2 = 0; return; }
    // someone still scrolling on purpose (a mouse wheel spun, a long trackpad drag): keep turning, one feature at a time
    this.csAcc2 = (this.csAcc2 || 0) + dy;
    if (since > 480 && Math.abs(this.csAcc2) >= 60) go();
  }
  csTouchStart(e) {
    if (!this.csEl || this.csMode !== 'roll' || e.touches.length !== 1) { this.csT = null; return; }
    const t = e.touches[0];
    this.csT = { x: t.clientX, y: t.clientY, cap: null };
  }
  csTouchMove(e) {
    const T = this.csT;
    if (!T) return;
    if (e.touches.length !== 1) { this.csT = null; return; }
    const t = e.touches[0], dy = T.y - t.clientY, dx = T.x - t.clientX;
    if (T.cap === null) {
      if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
      if (Math.abs(dx) > Math.abs(dy)) { T.cap = false; return; }
      const r = this.csRange(), y = window.scrollY, K = this.csCards.length, cur = this.csNow(), dir = dy > 0 ? 1 : -1;
      const inside = y >= r.start - 2 && y <= r.end + 2;
      // At the first or last feature the next swipe scrolls the page. Only a swipe in the first moment of the
      // turn that landed there is still held (re-turning to the same feature must never keep the page pinned).
      const tw = this.csTween, landing = !!(tw && performance.now() - tw.t0 < 250);
      const atEdge = !landing && ((dir > 0 && cur >= K - 1e-3) || (dir < 0 && cur <= 1e-3));
      T.cap = inside && !atEdge;
    }
    if (T.cap && e.cancelable) e.preventDefault();
  }
  csTouchEnd(e) {
    const T = this.csT;
    this.csT = null;
    this.csLastTouchEnd = performance.now();
    if (!T || !T.cap) return;
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    const dy = T.y - t.clientY;
    if (Math.abs(dy) < 36) return;
    this.csGoto(this.csNext(dy > 0 ? 1 : -1), 'touch');
  }
  csDrive(dy) {
    const de = document.documentElement;
    const max = Math.max(0, de.scrollHeight - window.innerHeight);
    const base = this.csDriveTo == null ? window.scrollY : this.csDriveTo;
    this.csDriveTo = Math.max(0, Math.min(max, base + dy));
    if (this.csDriveRaf) return;
    let last = performance.now();
    this.csDriveAt = window.scrollY;
    const st = (now) => {
      this.csDriveRaf = 0;
      if (this.csDriveTo == null) return;
      const y = window.scrollY;
      // something else moved the page (a link, a click, the scrollbar): let go
      if (Math.abs(y - this.csDriveAt) > 3) { this.csDriveTo = null; return; }
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
      const d = this.csDriveTo - y;
      if (Math.abs(d) < 2) { this.csJump(Math.round(this.csDriveTo)); this.csDriveTo = null; return; }
      const step = d * (1 - Math.exp(-dt * 20));
      const ny = Math.round(y + (Math.abs(step) < 1 ? Math.sign(d) : step));
      this.csJump(ny);
      this.csDriveAt = window.scrollY;
      this.csDriveRaf = requestAnimationFrame(st);
    };
    this.csDriveRaf = requestAnimationFrame(st);
  }
  csGuard() {
    // a touch fling that started outside can carry the page into the pinned stretch; stop it at the edge
    if (!this.csEl || this.csMode !== 'roll' || this.csT || this.csScrollTw) { this.csPrevY = window.scrollY; return; }
    const now = performance.now(), y = window.scrollY, py = this.csPrevY == null ? y : this.csPrevY;
    this.csPrevY = y;
    const nativeWheel = this.csNativeAt && now - this.csNativeAt < 160;
    if (this.csHoldUntil && now < this.csHoldUntil) {
      if (nativeWheel) this.csHoldUntil = Math.max(this.csHoldUntil, now + 200);
      if (Math.abs(y - this.csHoldY) > 2) { this.csJump(this.csHoldY); this.csPrevY = this.csHoldY; }
      return;
    }
    if (this.csDriveTo != null) return;
    if (!nativeWheel && (!this.csLastTouchEnd || now - this.csLastTouchEnd > 1600)) return;
    const r = this.csRange();
    let k = -1;
    if (py > r.end + 2 && y <= r.end + 2) k = this.csCards.length;
    else if (py < r.start - 2 && y >= r.start - 2) k = 0;
    if (k < 0) return;
    this.csHoldY = this.csRestY(k); this.csHoldUntil = now + 650;
    this.csJump(this.csHoldY); this.csPrevY = this.csHoldY;
  }
  csKey(e) {
    if (!this.csEl || this.csMode !== 'roll' || e.altKey || e.ctrlKey || e.metaKey) return;
    const tg = e.target, tag = tg && tg.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (tg && tg.isContentEditable)) return;
    let dir = 0;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) dir = 1;
    else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) dir = -1;
    if (!dir) return;
    const r = this.csRange(), y = window.scrollY, K = this.csCards.length, cur = this.csNow();
    if (y < r.start - 2 || y > r.end + 2) return;
    if ((dir > 0 && cur >= K - 1e-3) || (dir < 0 && cur <= 1e-3)) return;
    e.preventDefault();
    if (e.repeat && this.csBusy()) return;
    this.csGoto(this.csNext(dir), 'key');
  }
  csStop() {
    if (this.csOnScroll) window.removeEventListener('scroll', this.csOnScroll);
    if (this.csOnResize) window.removeEventListener('resize', this.csOnResize);
    if (this.csOnWheel) window.removeEventListener('wheel', this.csOnWheel);
    if (this.csOnTS) { window.removeEventListener('touchstart', this.csOnTS); window.removeEventListener('touchmove', this.csOnTM); window.removeEventListener('touchend', this.csOnTE); window.removeEventListener('touchcancel', this.csOnTE); }
    if (this.csOnKey) window.removeEventListener('keydown', this.csOnKey);
    if (this.csSTRaf) cancelAnimationFrame(this.csSTRaf);
    if (this.csDriveRaf) cancelAnimationFrame(this.csDriveRaf);
    this.csDriveRaf = 0; this.csDriveTo = null; this.csDriving = false;
    this.csTween = null; this.csScrollTw = null; this.csLocked = false; this.csRC = null;
    if (typeof document !== 'undefined') document.documentElement.classList.remove('cs-pinned'); this.csPinned = false;
    if (this.csOnClick && this.csEl) this.csEl.removeEventListener('click', this.csOnClick);
    if (this.csRaf) cancelAnimationFrame(this.csRaf);
    clearInterval(this.csAuto); clearTimeout(this.csSettle);
    this.csRaf = 0; this.csAuto = 0; this.csOnScroll = null; this.csOnResize = null; this.csOnClick = null;
  }
  csSetMode() {
    const el = this.csEl;
    if (!el) return;
    const w = window.innerWidth, h = window.innerHeight;
    const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // A real browser window scrolls the page; the design canvas sizes the frame to the page, so nothing scrolls there.
    const de = document.documentElement;
    const canScroll = (de.scrollHeight - window.innerHeight) > 240;
    let mode;
    if (rm) mode = 'grid';
    else if (this.csMode === 'roll') mode = (de.scrollHeight - window.innerHeight) > 40 ? 'roll' : 'still';
    else mode = canScroll ? 'roll' : 'still';
    const changed = mode !== this.csMode;
    this.csMode = mode;
    el.setAttribute('data-mode', mode);
    if (changed) {
      clearInterval(this.csAuto); this.csAuto = 0;
      this.csTarget = 0; this.csCur = 0;
      if (mode === 'still') {
        const N = this.csCards.length;
        this.csAuto = setInterval(() => { const t = Math.round(this.csTarget) + 1; this.csTarget = t > N ? 0 : t; this.csKick(); }, 2600);
      }
    }
    this.csGeo = null;
    this.csMeasure();
    this.csKick(true);
  }
  csMeasure() {
    if (this.csMode !== 'roll' || !this.csEl) return;
    const rc = this.csRange();
    const y = window.scrollY;
    const p = Math.min(1, Math.max(0, (y - rc.start) / rc.span));
    // desktop: drop the header's live blur while the wheel is pinned (it re-blurs the moving scene every frame)
    const pinned = y >= rc.start - 2 && y <= rc.end + 2;
    if (pinned !== this.csPinned) { this.csPinned = pinned; document.documentElement.classList.toggle('cs-pinned', pinned); }
    // Sticky steps: the scroll is split into one stretch per turn. For the first part of each
    // stretch the wheel holds still on the current feature, then it eases round to the next one.
    // The wheel position is a pure function of scroll, so it never runs ahead or snaps back.
    const K = this.csCards.length, HOLD = this.CS_HOLD;
    const x = p * (K + this.CS_END);
    const seg = Math.floor(x);
    if (seg >= K) { this.csTarget = K; return; }
    const e = Math.min(1, Math.max(0, (x - seg - HOLD) / (1 - HOLD)));
    this.csTarget = seg + e * e * (3 - 2 * e);
  }
  csKick(force) {
    if (this.csMode === 'grid') return;
    if (force) this.csRender(this.csCur);
    if (this.csRaf) return;
    let last = performance.now();
    const step = (now) => {
      this.csRaf = 0;
      const dt = Math.min(0.05, Math.max(0.001, ((now || performance.now()) - last) / 1000));
      last = now || performance.now();
      const tw = this.csTween;
      if (tw && Math.abs(this.csTarget - tw.to) > 1e-3) this.csTween = null;
      else if (tw) {
        const t = (now || performance.now()) - tw.t0;
        const q = Math.min(1, Math.max(0, t / tw.dur));
        const e = tw.ease === 'out' ? 1 - Math.pow(1 - q, 3) : (q < 0.5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2);
        this.csCur = tw.from + (tw.to - tw.from) * e;
        if (q >= 1) { this.csCur = tw.to; this.csTween = null; }
        this.csRender(this.csCur);
        if (this.csTween || this.csCur !== this.csTarget) this.csRaf = requestAnimationFrame(step);
        return;
      }
      const d = this.csTarget - this.csCur;
      // frame-rate independent glide; never more than one feature behind the scroll
      const k = 1 - Math.exp(-dt * (this.csMode === 'roll' ? 7 : 7.5));
      if (Math.abs(d) < 0.0005) this.csCur = this.csTarget;
      else { this.csCur += d * k; if (Math.abs(this.csTarget - this.csCur) > 1) this.csCur = this.csTarget - Math.sign(d); }
      this.csRender(this.csCur);
      if (this.csCur !== this.csTarget) this.csRaf = requestAnimationFrame(step);
    };
    this.csRaf = requestAnimationFrame(step);
  }
  csGeometry() {
    const st = this.csStage;
    const W = st.clientWidth, H = st.clientHeight, N = this.csCards.length;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    // Portrait phones and tablets stack the wheel over the copy; everything wider sets them side by side.
    const stack = W < 1026 && H > W * 0.9;
    const L = Math.max(stack ? 16 : 24, (W - 1600) / 2 + 24);
    const C = W - 2 * L;
    let cardW, ringR, rx, ry, dx, dy;
    if (stack) {
      cardW = Math.min(W * 0.66, H * 0.29 * 1.45, 560);
      const cardH0 = cardW / 1.45;
      ringR = Math.min(cardH0 * 1.0, W * 0.35);
      rx = W / 2; ry = H * 0.47; dx = W / 2; dy = H * 0.34;
    } else {
      cardW = Math.min(H * 0.34 * 1.45, C * (W < 1026 ? 0.34 : 0.31));
      ringR = Math.min(cardW / 1.45, H * 0.33);
      rx = W / 2; ry = H * 0.53; dx = L + C * (W < 1026 ? 0.66 : 0.6); dy = H * 0.53;
    }
    const cardH = cardW / 1.45;
    const g = {
      W: W, H: H, N: N, stack: stack, rx: rx, ry: ry, dx: dx, dy: dy, cardW: cardW, cardH: cardH, ringR: ringR,
      drumR: cardH * 2.22, bow: cardH * (stack ? 1.2 : 1.82), depth: cardH * 2.7,
      ringScale: clamp((((2 * Math.PI * ringR) / N) * 0.82) / cardW, 0.16, 1)
    };
    this.csEl.setAttribute('data-layout', stack ? 'stack' : 'wide');
    st.style.perspective = g.depth.toFixed(1) + 'px';
    if (this.csWheel) { this.csWheel.style.left = rx.toFixed(1) + 'px'; this.csWheel.style.top = ry.toFixed(1) + 'px'; }
    if (this.csLabel) { this.csLabel.style.left = rx.toFixed(1) + 'px'; this.csLabel.style.top = ry.toFixed(1) + 'px'; }
    if (this.csHint) this.csHint.style.left = rx.toFixed(1) + 'px';
    this.csCards.forEach((c) => { c.style.width = cardW.toFixed(1) + 'px'; c.style.height = cardH.toFixed(1) + 'px'; c.style.marginLeft = (-cardW / 2).toFixed(1) + 'px'; c.style.marginTop = (-cardH / 2).toFixed(1) + 'px'; });
    const innerR = ringR - (cardH * g.ringScale) / 2;
    // As large as fits: the widest line must clear the cards at the ring's left and right.
    let lab = clamp(Math.min(cardH * 0.24, innerR * 0.42), 28, 84);
    this.csEl.style.setProperty('--lab', lab.toFixed(1) + 'px');
    if (this.csLabel && this.csLabel.offsetWidth) {
      const room = 2 * (ringR - (cardH * g.ringScale) / 2) - 36;
      const wNow = this.csLabel.offsetWidth;
      if (wNow > room) { lab = Math.max(22, (lab * room) / wNow); this.csEl.style.setProperty('--lab', lab.toFixed(1) + 'px'); }
    }
    this.csEl.style.setProperty('--txw', Math.max(260, dx - cardW / 2 - L - (W < 1026 ? 28 : 48)).toFixed(0) + 'px');
    this.csGeo = g;
    return g;
  }
  csGrab() {
    const el = this.csEl;
    this.csStage = el.querySelector('.cs-stage');
    this.csWheel = el.querySelector('.ww-wheel');
    this.csCards = Array.prototype.slice.call(el.querySelectorAll('.ww-card'));
    this.csFaces = this.csCards.map((c) => c.firstElementChild);
    this.csTx = Array.prototype.slice.call(el.querySelectorAll('.ww-tx'));
    this.csIb = Array.prototype.slice.call(el.querySelectorAll('.ww-ib'));
    this.csLabel = el.querySelector('.ww-label');
    this.csIdx = el.querySelector('.ww-idx');
    this.csHint = el.querySelector('.ww-hint');
    this.csGeo = null; this.csActive = -1;
  }
  csRender(t) {
    // The page can swap in fresh copies of the wheel's parts (a text edit, say); pick them up and re-place them.
    if (this.csEl && ((this.csLabel && !this.csLabel.isConnected) || (this.csCards && this.csCards[0] && !this.csCards[0].isConnected))) this.csGrab();
    const st = this.csStage;
    if (!st || this.csMode === 'grid') return;
    const g = this.csGeo || this.csGeometry();
    if (!g.N) return;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const lerp = (a, b, k) => a + (b - a) * k;
    const rad = (d) => (d * Math.PI) / 180;
    const m = clamp(t, 0, 1);
    const ease = m * m * (3 - 2 * m);
    const pos = Math.max(0, t - 1);
    const ox = ease * (g.dx - g.rx), oy = ease * (g.dy - g.ry);
    this.csEl.style.setProperty('--e', ease.toFixed(3));
    st.style.perspectiveOrigin = (g.rx + ox).toFixed(1) + 'px ' + (g.ry + oy).toFixed(1) + 'px';
    if (this.csWheel) this.csWheel.style.transform = 'translate3d(' + ox.toFixed(2) + 'px,' + oy.toFixed(2) + 'px,' + (-ease * g.drumR).toFixed(2) + 'px)';
    const STEP = 40;
    for (let i = 0; i < g.N; i++) {
      const d = i - pos;
      const drumDeg = d * STEP;
      const ringDeg = (i - pos) * (360 / g.N);
      const bowX = -g.bow * (1 - Math.cos(rad(drumDeg)));
      const c = this.csCards[i];
      c.style.transform = 'translateX(' + (ease * bowX).toFixed(2) + 'px) rotateZ(' + ((1 - ease) * ringDeg).toFixed(3) + 'deg) translateY(' + (-(1 - ease) * g.ringR).toFixed(2) + 'px) rotateX(' + (ease * drumDeg).toFixed(3) + 'deg) translateZ(' + (ease * g.drumR).toFixed(2) + 'px)';
      const co = lerp(1, clamp((2.0 - Math.abs(d)) / 0.45, 0, 1), ease);
      c.style.opacity = co.toFixed(3);
      c.style.visibility = co < 0.005 ? 'hidden' : 'visible';
      c.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
      const f = this.csFaces[i];
      if (f) f.style.transform = 'scale(' + lerp(g.ringScale, 1, ease).toFixed(4) + ')';
    }
    if (this.csLabel) { this.csLabel.style.opacity = (1 - ease).toFixed(3); this.csLabel.style.transform = 'translate(-50%,-50%) scale(' + lerp(1, 0.9, ease).toFixed(4) + ')'; }
    if (this.csIdx) this.csIdx.style.opacity = ease.toFixed(3);
    if (this.csHint) this.csHint.style.opacity = (1 - ease).toFixed(3);
    for (let i = 0; i < this.csTx.length; i++) {
      const dd = pos - i;
      const o = ease * clamp(1 - Math.abs(dd) * 1.8, 0, 1);
      const x = this.csTx[i];
      x.style.opacity = o.toFixed(3);
      x.style.transform = g.stack ? 'translateY(' + (-dd * 30).toFixed(1) + 'px)' : 'translateY(calc(-50% + ' + (-dd * 46).toFixed(1) + 'px))';
    }
    const act = m < 0.5 ? -1 : clamp(Math.round(pos), 0, g.N - 1);
    if (act !== this.csActive) {
      this.csActive = act;
      this.csIb.forEach((b, i) => { if (i === act) b.classList.add('on'); else b.classList.remove('on'); });
    }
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
    this.csStop();
    this.twStop();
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
    let rootClass = 'cl dark';
    if (theme === 'Stadium dark') rootClass += ' dark';
    if (hl) rootClass += ' show-tbd';
    if (s.motionOff) rootClass += ' still';
    if (s.menuOpen) rootClass += ' menu-open';
    if (s.scrolled) rootClass += ' scrolled';

    return {
      rootClass: rootClass,
      csRef: this.csRef,
      twRef: this.twRef,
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
      available: available.slice(0, 7),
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

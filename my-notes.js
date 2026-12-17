/* My Notes – Outlook add-in. Includes lz-string 1.5.0 (c) 2013 Pieroxy, MIT license. */
var LZString=function(){var r=String.fromCharCode,o="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",e={};function t(r,o){if(!e[r]){e[r]={};for(var n=0;n<r.length;n++)e[r][r.charAt(n)]=n}return e[r][o]}var i={compressToBase64:function(r){if(null==r)return"";var n=i._compress(r,6,function(r){return o.charAt(r)});switch(n.length%4){default:case 0:return n;case 1:return n+"===";case 2:return n+"==";case 3:return n+"="}},decompressFromBase64:function(r){return null==r?"":""==r?null:i._decompress(r.length,32,function(n){return t(o,r.charAt(n))})},compressToUTF16:function(o){return null==o?"":i._compress(o,15,function(o){return r(o+32)})+" "},decompressFromUTF16:function(r){return null==r?"":""==r?null:i._decompress(r.length,16384,function(o){return r.charCodeAt(o)-32})},compressToUint8Array:function(r){for(var o=i.compress(r),n=new Uint8Array(2*o.length),e=0,t=o.length;e<t;e++){var s=o.charCodeAt(e);n[2*e]=s>>>8,n[2*e+1]=s%256}return n},decompressFromUint8Array:function(o){if(null==o)return i.decompress(o);for(var n=new Array(o.length/2),e=0,t=n.length;e<t;e++)n[e]=256*o[2*e]+o[2*e+1];var s=[];return n.forEach(function(o){s.push(r(o))}),i.decompress(s.join(""))},compressToEncodedURIComponent:function(r){return null==r?"":i._compress(r,6,function(r){return n.charAt(r)})},decompressFromEncodedURIComponent:function(r){return null==r?"":""==r?null:(r=r.replace(/ /g,"+"),i._decompress(r.length,32,function(o){return t(n,r.charAt(o))}))},compress:function(o){return i._compress(o,16,function(o){return r(o)})},_compress:function(r,o,n){if(null==r)return"";var e,t,i,s={},u={},a="",p="",c="",l=2,f=3,h=2,d=[],m=0,v=0;for(i=0;i<r.length;i+=1)if(a=r.charAt(i),Object.prototype.hasOwnProperty.call(s,a)||(s[a]=f++,u[a]=!0),p=c+a,Object.prototype.hasOwnProperty.call(s,p))c=p;else{if(Object.prototype.hasOwnProperty.call(u,c)){if(c.charCodeAt(0)<256){for(e=0;e<h;e++)m<<=1,v==o-1?(v=0,d.push(n(m)),m=0):v++;for(t=c.charCodeAt(0),e=0;e<8;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}else{for(t=1,e=0;e<h;e++)m=m<<1|t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t=0;for(t=c.charCodeAt(0),e=0;e<16;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}0==--l&&(l=Math.pow(2,h),h++),delete u[c]}else for(t=s[c],e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;0==--l&&(l=Math.pow(2,h),h++),s[p]=f++,c=String(a)}if(""!==c){if(Object.prototype.hasOwnProperty.call(u,c)){if(c.charCodeAt(0)<256){for(e=0;e<h;e++)m<<=1,v==o-1?(v=0,d.push(n(m)),m=0):v++;for(t=c.charCodeAt(0),e=0;e<8;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}else{for(t=1,e=0;e<h;e++)m=m<<1|t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t=0;for(t=c.charCodeAt(0),e=0;e<16;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}0==--l&&(l=Math.pow(2,h),h++),delete u[c]}else for(t=s[c],e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;0==--l&&(l=Math.pow(2,h),h++)}for(t=2,e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;for(;;){if(m<<=1,v==o-1){d.push(n(m));break}v++}return d.join("")},decompress:function(r){return null==r?"":""==r?null:i._decompress(r.length,32768,function(o){return r.charCodeAt(o)})},_decompress:function(o,n,e){var t,i,s,u,a,p,c,l=[],f=4,h=4,d=3,m="",v=[],g={val:e(0),position:n,index:1};for(t=0;t<3;t+=1)l[t]=t;for(s=0,a=Math.pow(2,2),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;switch(s){case 0:for(s=0,a=Math.pow(2,8),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;c=r(s);break;case 1:for(s=0,a=Math.pow(2,16),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;c=r(s);break;case 2:return""}for(l[3]=c,i=c,v.push(c);;){if(g.index>o)return"";for(s=0,a=Math.pow(2,d),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;switch(c=s){case 0:for(s=0,a=Math.pow(2,8),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;l[h++]=r(s),c=h-1,f--;break;case 1:for(s=0,a=Math.pow(2,16),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;l[h++]=r(s),c=h-1,f--;break;case 2:return v.join("")}if(0==f&&(f=Math.pow(2,d),d++),l[c])m=l[c];else{if(c!==h)return null;m=i+i.charAt(0)}v.push(m),l[h++]=i+m.charAt(0),i=m,0==--f&&(f=Math.pow(2,d),d++)}}};return i}();"function"==typeof define&&define.amd?define(function(){return LZString}):"undefined"!=typeof module&&null!=module?module.exports=LZString:"undefined"!=typeof angular&&null!=angular&&angular.module("LZString",[]).factory("LZString",function(){return LZString});
/* My Notes 2.0 – Outlook add-in
 * Notes live on each email (custom properties, ~2,500 characters per email).
 * A compressed overview in roamingSettings powers All notes, Labels, Summary and Excel.
 */
(function () {
  "use strict";

  // ===================================================================
  // Configuration
  // ===================================================================
  const VERSION = "4.5.0";
  const cdfLink = window.CdfLink;
  let cdfStatus = null, cdfPubTimer = 0;
  const PROP_KEY = "mailNotes";          // custom property on the item
  const LBL_KEY = "mailLabels";          // labels on the email itself (no note needed)
  const DKEY_PROP = "mailNotesKey";      // key of a draft, so its notes can be reattached to the sent copy
  const DRAFTS_KEY = "myNotesDrafts";    // roaming: notes written while composing, waiting for the sent copy
  const HDR = "X-MyNotes-Key";           // hidden header that travels with the sent email
  const CP_LIMIT = 2400;                 // Outlook limit: 2,500 characters per add-in per item (measured in bytes to be safe)
  const IDX_KEY = "myNotesIdx2";         // compressed overview (roaming)
  const OLD_IDX_KEY = "mailNotesIndex";  // overview of versions 1.x
  const PREFS_KEY = "mailNotesSummary";
  const TAGS_KEY = "myNotesTags";
  const TPL_KEY = "myNotesTemplates";
  const PEND_KEY = "myNotesPending";     // changes for emails that are not open (e.g. "mark done")
  const DISM_KEY = "myNotesDismissed";   // dismissed "reply received" hints
  const BANNER_KEY = "myNotesDue";
  const DISMQ_KEY = "myNotesReqHidden";  // roaming: requests you chose not to track, per email
  const IDX_BUDGET = 24000;              // bytes for the overview (roaming total is 32KB)
  const NOTE_TEXT_MAX = 300;             // note text kept in the overview
  const BODY_MAX = 30000;                // new-message body limit is ~32KB
  const TAG_PREFIX = "🏷 ";
  const TAG_MAX = 40;
  const WEEKEND = [5, 6];                // Friday, Saturday (Israeli work week)
  const DAY = 864e5;
  const BACKUP_SUBJECT = "My Notes backup";

  // Status = note color = Outlook category in the message list
  const STATUS = [
    { hex: "#e0b94a", name: "📝 Note",           short: "Note",     preset: "Preset3",  tip: "Something to do or follow" },
    { hex: "#d9534f", name: "🔴 Urgent",         short: "Urgent",   preset: "Preset0",  tip: "Needs attention first" },
    { hex: "#4a9be0", name: "🔵 To Review",      short: "Review",   preset: "Preset7",  tip: "Check a document or an answer" },
    { hex: "#a066d3", name: "🟣 Awaiting Reply", short: "Waiting",  preset: "Preset8",  tip: "Waiting for someone to answer" },
    { hex: "#5cb85c", name: "🟢 Done",           short: "Done",     preset: "Preset4",  tip: "Finished" },
    { hex: "#8a94a0", name: "ℹ️ Info",           short: "Info",     preset: "Preset12", tip: "Just information, no action needed" },
  ];
  const NOTE_HEX = STATUS[0].hex, URGENT_HEX = STATUS[1].hex, REVIEW_HEX = STATUS[2].hex;
  const WAIT_HEX = STATUS[3].hex, DONE_HEX = STATUS[4].hex, INFO_HEX = STATUS[5].hex;
  // Stages a label (e.g. a CDF) can be in
  const STAGES = [
    { id: "open", name: "Open", short: "Open", color: "#e0b94a" }, { id: "supplier", name: "With supplier", short: "Supplier", color: "#a066d3" },
    { id: "stress", name: "With Stress", short: "Stress", color: "#4a9be0" }, { id: "der", name: "DER review", short: "DER", color: "#d9822b" },
    { id: "closed", name: "Closed", short: "Closed", color: "#5cb85c" },
  ];
  const FOLLOW = { name: "⏰ Follow-up", preset: "Preset1" };
  const HASNOTES = { name: "📓 Notes", preset: "Preset13" };   // on every email that has notes (optional)
  const ALL_CATS = STATUS.concat([FOLLOW, HASNOTES]);
  const LEGACY = { "#e07a4a": URGENT_HEX };
  const OLD_NAMES = ["📝 הערה", "🔴 דחוף", "🔵 לבדיקה", "🟣 ממתין לתשובה", "🟢 טופל"];
  const statusOf = (hex) => STATUS.find((s) => s.hex === (LEGACY[hex] || hex)) || STATUS[0];
  const statusIdx = (hex) => STATUS.indexOf(statusOf(hex));
  const isDone = (n) => statusOf(n.color).hex === DONE_HEX;
  const isInfo = (n) => statusOf(n.color).hex === INFO_HEX;
  const isWait = (n) => statusOf(n.color).hex === WAIT_HEX;
  const isOpen = (n) => !isDone(n) && !isInfo(n);
  // Whose move is it? "mine" = I owe an answer/action, "theirs" = I'm waiting for them
  const court = (n) => (isDone(n) || isInfo(n) ? null : isWait(n) ? "theirs" : "mine");
  const TAG_PALETTE = [
    ["Preset5", "#2a9d8f"], ["Preset9", "#b5306a"], ["Preset10", "#5b7fa6"], ["Preset6", "#8a8f2e"],
    ["Preset16", "#c8641c"], ["Preset19", "#2e7d32"], ["Preset22", "#2f4f9e"], ["Preset23", "#6b3fa0"],
    ["Preset20", "#1f6f6a"], ["Preset24", "#8e2453"],
  ];
  const DEFAULT_TEMPLATES = [
    { id: "t1", text: "Sent to Stress for review", color: REVIEW_HEX, days: 5, tags: [] },
    { id: "t2", text: "Waiting for {from}", color: WAIT_HEX, days: 3, tags: [] },
    { id: "t3", text: "Needs DER approval", color: URGENT_HEX, days: 2, tags: [] },
    { id: "t4", text: "Check drawing / CDF update", color: NOTE_HEX, days: null, tags: [] },
  ];
  const EXCEL_COLS = [
    ["ref", "Document no."], ["labels", "Labels"], ["stage", "Stage"], ["subject", "Subject"], ["from", "From"], ["received", "Email date"],
    ["status", "Category"], ["note", "Note"], ["file", "Attachment"], ["created", "Created"], ["updated", "Updated"],
    ["due", "Due"], ["state", "Status"], ["wait", "Waiting (workdays)"], ["age", "Age (days)"], ["doneOn", "Done on"], ["link", "Link"],
  ];
  const EXCEL_DEFAULT_OFF = ["created", "stage", "wait", "age", "doneOn", "from", "received"];

  // ===================================================================
  // State
  // ===================================================================
  let ctx = null;          // {item, compose, meeting, conv, attachments}
  let props = null;        // CustomProperties of the current item
  let notes = [];          // [{id, text, color, due, tags, att, prev, created, updated, doneAt, hist}]
  let emailTags = [];      // labels on the email itself
  let lblAt = 0;           // when the email labels last changed
  let subject = "";
  let composeId = null;
  let editingId = null;
  let color = NOTE_HEX;
  let draftTags = [];
  let showDone = false;
  let threadOpen = true;
  let replyCands = [];
  let backupFound = null;
  let openTagName = null;
  let tab = "item";
  let draftKey = null;     // key of the open draft (compose mode)
  let person = null;       // {name, first} – sender (read) or first recipient (compose)
  let requests = [];       // sentences in the email body that look like requests
  let lblOff = [];         // labels the user removed from this email (auto-label skips them)
  const openHist = new Set();

  // In the pop-out window there is no mailbox: storage and "open email" go through the pane that opened it.
  const POPOUT = /[?&]popout=1/.test(location.search);
  const MB = () => (POPOUT ? popMailbox : Office.context.mailbox);
  const RS = () => (POPOUT ? popStore : Office.context.roamingSettings);
  const ROAM_KEYS = ["myNotesIdx2", "mailNotesSummary", "myNotesTags", "myNotesTemplates", "myNotesPending", "myNotesDismissed",
    "myNotesDue", "myNotesReqHidden", "myNotesDrafts"];
  let popSnap = {}, popCur = null;
  // Pop-out → Outlook pane: Office messaging, and localStorage as a second road (any open My Notes pane picks it up)
  const popSent = {};
  const toParent = (o) => {
    o.mid = o.mid || Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    const raw = JSON.stringify(o);
    let sent = false;
    try { Office.context.ui.messageParent(raw); sent = true; } catch (e) { /* not available */ }
    const viaLS = () => { delete popSent[o.mid]; try { window.localStorage.setItem("myNotesPopCmd", JSON.stringify(Object.assign({ at: Date.now() }, o))); } catch (e) { /* blocked */ } };
    // no answer from the pane that opened this window (it may have reloaded): any open My Notes pane takes it from localStorage
    if (o.t !== "ready") { if (sent) popSent[o.mid] = setTimeout(viaLS, 1200); else viaLS(); }
    return o.mid;
  };
  const popWaits = {};
  function popOpen(id) {
    const mid = toParent({ t: "open", id });
    toast("Opening in Outlook…");
    popWaits[mid] = setTimeout(() => { delete popWaits[mid]; toast("Outlook didn't open it. Keep the My Notes pane open in Outlook (pin it), then try again"); }, 4000);
  }
  function popAck(m) {
    if (popSent[m.mid]) { clearTimeout(popSent[m.mid]); delete popSent[m.mid]; }
    if (!popWaits[m.mid]) return;
    clearTimeout(popWaits[m.mid]); delete popWaits[m.mid];
    toast(m.ok ? "Opened in Outlook" : "Outlook couldn't open it" + (m.err ? ": " + m.err : ""));
  }
  const popStore = {
    get: (k) => (popSnap[k] === undefined ? undefined : JSON.parse(JSON.stringify(popSnap[k]))),
    set: (k, v) => { popSnap[k] = JSON.parse(JSON.stringify(v)); toParent({ t: "set", k, v }); },
    remove: (k) => { delete popSnap[k]; toParent({ t: "remove", k }); },
    saveAsync: (cb) => { if (cb) cb({ status: "succeeded" }); },
  };
  const popMailbox = {
    item: null,
    get userProfile() { return popSnap.__me || {}; },
    displayMessageForm: (id) => popOpen(id),
    displayNewMessageForm: (o) => toParent({ t: "newmsg", o }),
  };
  const $ = (id) => document.getElementById(id);
  const ok = (r) => r && r.status === Office.AsyncResultStatus.Succeeded;
  const lc = (s) => String(s).toLowerCase();
  const byteLen = (s) => new TextEncoder().encode(s).length;
  const pl = (n, w) => n + " " + w + (n === 1 ? "" : "s");
  const newId = () => (Date.now() % 1e10).toString(36) + Math.random().toString(36).slice(2, 5);

  // ===================================================================
  // Small DOM helpers and icons
  // ===================================================================
  function h(tag, attrs) {
    const e = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === "class") e.className = v;
        else if (k === "text") e.textContent = v;
        else if (k === "html") e.innerHTML = v;
        else if (k === "style") e.style.cssText = v;
        else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? "" : v);
      }
    }
    for (let i = 2; i < arguments.length; i++) {
      [].concat(arguments[i]).forEach((c) => {
        if (c == null || c === false) return;
        e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return e;
  }
  const ICONS = {
    note: '<path d="M3 2.5h7l3 3v8H3z"/><path d="M10 2.5v3h3"/><path d="M5.5 8h5M5.5 10.5h3.5"/>',
    check: '<path d="M3 8.5l3 3 7-7"/>',
    undo: '<path d="M4 5.5h6a3 3 0 010 6H7"/><path d="M6 3.5l-2 2 2 2"/>',
    edit: '<path d="M10.5 2.5l3 3L6 13H3v-3z"/>',
    trash: '<path d="M2.5 4.5h11"/><path d="M6 4.5V3h4v1.5"/><path d="M4 4.5l.7 9h6.6l.7-9"/>',
    cal: '<rect x="2.5" y="3.5" width="11" height="10" rx="1.5"/><path d="M2.5 6.5h11M5.5 2v3M10.5 2v3"/>',
    clock: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/>',
    tag: '<path d="M2.5 2.5h5l6 6-5 5-6-6z"/><circle cx="5.3" cy="5.3" r=".8"/>',
    bolt: '<path d="M9 1.5L3.5 9H8l-1 5.5L12.5 7H8z"/>',
    thread: '<path d="M2.5 3h8v5.5H6L3.5 10.5V8.5h-1z"/><path d="M10.5 5.5h3V11h-1v2l-2.5-2H7"/>',
    reply: '<path d="M6.5 4L3 7.5 6.5 11"/><path d="M3 7.5h6a4 4 0 014 4v1"/>',
    replyAll: '<path d="M8.5 4L5 7.5 8.5 11"/><path d="M5.5 4L2 7.5 5.5 11"/><path d="M5 7.5h4.5a4 4 0 014 4v1"/>',
    mail: '<rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="M2.5 4.5L8 9l5.5-4.5"/>',
    compose: '<path d="M13.5 8.5V13a.5.5 0 01-.5.5H3a.5.5 0 01-.5-.5V3a.5.5 0 01.5-.5h4.5"/><path d="M11 2l3 3-5.5 5.5H5.5v-3z"/>',
    plus: '<path d="M8 3v10M3 8h10"/>',
    chevR: '<path d="M6 3.5L10.5 8 6 12.5"/>',
    chevD: '<path d="M3.5 6L8 10.5 12.5 6"/>',
    back: '<path d="M9.5 3.5L5 8l4.5 4.5"/>',
    copy: '<rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M11 5V3.5a1 1 0 00-1-1H3.5a1 1 0 00-1 1V10a1 1 0 001 1H5"/>',
    chart: '<path d="M2.5 13.5h11"/><path d="M4.5 11V8M8 11V4.5M11.5 11V6.5"/>',
    archive: '<rect x="2" y="3" width="12" height="3" rx="1"/><path d="M3 6v6.5a1 1 0 001 1h8a1 1 0 001-1V6"/><path d="M6.5 9h3"/>',
    clip: '<path d="M12 7.5l-4.6 4.6a2.6 2.6 0 01-3.7-3.7L8.6 3.5a1.7 1.7 0 012.4 2.4L6.3 10.6a.8.8 0 01-1.1-1.1L9.5 5.2"/>',
    history: '<path d="M2.7 8a5.3 5.3 0 101.4-3.6"/><path d="M3.5 2.5v2.5H6"/><path d="M8 5.5V8l2 1.2"/>',
    insert: '<path d="M8 2.5v7M5 6.5l3 3 3-3"/><path d="M3 12.5h10"/>',
    x: '<path d="M4 4l8 8M12 4l-8 8"/>',
    alert: '<path d="M8 2.2l6 10.8H2z"/><path d="M8 6.5v3"/><path d="M8 11.4v.1"/>',
    send: '<path d="M2.5 7.5l11-5-4.5 11-2-4z"/><path d="M7 9.5l6.5-7"/>',
    list: '<path d="M5.5 4h8M5.5 8h8M5.5 12h8"/><path d="M2.5 4h.1M2.5 8h.1M2.5 12h.1"/>',
    search: '<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5l3 3"/>',
    sortAsc: '<path d="M4.5 12.5v-9M2.5 5.5l2-2 2 2"/><path d="M9 4.5h4.5M9 8h3.5M9 11.5h2.5"/>',
    sortDesc: '<path d="M4.5 3.5v9M2.5 10.5l2 2 2-2"/><path d="M9 4.5h2.5M9 8h3.5M9 11.5h4.5"/>',
    bell: '<path d="M4 11V7.5a4 4 0 018 0V11l1 1.5H3z"/><path d="M6.5 14a1.6 1.6 0 003 0"/>',
    quote: '<path d="M3 9.5h3v3.5H3zM3 9.5c0-3 1-4.5 3-5"/><path d="M9.5 9.5h3v3.5h-3zM9.5 9.5c0-3 1-4.5 3-5"/>',
    snooze: '<circle cx="6.5" cy="9.5" r="4.5"/><path d="M6.5 7v2.5l1.6 1.2"/><path d="M10 2.5h3.5L10 6h3.5"/>',
    user: '<circle cx="8" cy="5.5" r="2.8"/><path d="M2.8 13.5a5.2 5.2 0 0110.4 0"/>',
    kbd: '<rect x="2" y="4" width="12" height="8.5" rx="1.5"/><path d="M4.5 7h1M7.5 7h1M10.5 7h1M4.5 9.5h7"/>',
    stage: '<path d="M2.5 3.5h11"/><path d="M2.5 8h7"/><path d="M2.5 12.5h4"/>',
    text: '<path d="M3 4h10M3 7h10M3 10h6"/>',
  };
  function svg(name, size) {
    const s = size || 16;
    return '<svg viewBox="0 0 16 16" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }
  const ic = (name, size) => h("span", { class: "ic", html: svg(name, size) });
  function iconBtn(name, title, onClick, cls) {
    return h("button", { class: "ibtn" + (cls ? " " + cls : ""), title, "aria-label": title, html: svg(name), onclick: onClick });
  }

  // ===================================================================
  // Dates (Israeli work week: Sunday–Thursday)
  // ===================================================================
  const pad = (x) => String(x).padStart(2, "0");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function startOfToday() { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function dueTs(s) { const p = String(s).split("-").map(Number); return new Date(p[0], p[1] - 1, p[2]).getTime(); }
  function addWorkdays(from, n) {
    const d = new Date(from); d.setHours(0, 0, 0, 0);
    while (n > 0) { d.setDate(d.getDate() + 1); if (!WEEKEND.includes(d.getDay())) n--; }
    return d;
  }
  function workdaysBetween(fromTs, toTs) {
    let n = 0; const d = new Date(fromTs); d.setHours(0, 0, 0, 0);
    while (d.getTime() < toTs) { d.setDate(d.getDate() + 1); if (!WEEKEND.includes(d.getDay())) n++; }
    return n;
  }
  function nextSunday() { const d = new Date(startOfToday()); d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7)); return d; }
  function weekStart() { const d = new Date(startOfToday()); d.setDate(d.getDate() - d.getDay()); return d.getTime(); }
  function waitDays(n) { return workdaysBetween(n.since || n.created || n.updated || Date.now(), startOfToday()); }
  function dueState(n) {
    if (!n.due || isDone(n) || isInfo(n)) return null;
    const t = dueTs(n.due), today = startOfToday();
    if (t < today) return "overdue";
    if (t === today) return "today";
    return t < today + 7 * DAY ? "soon" : "later";
  }
  const isLate = (n) => { const s = dueState(n); return s === "overdue" || s === "today"; };
  function fmtShort(ts) {
    const d = new Date(ts), y = new Date().getFullYear();
    return d.getDate() + " " + MONTHS[d.getMonth()] + (d.getFullYear() !== y ? " " + d.getFullYear() : "");
  }
  function fmtDate(ts) { const d = new Date(ts); return fmtShort(ts) + ", " + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function fmtDay(ts) { const d = new Date(ts); return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear(); }
  function fmtXl(ts) { const d = new Date(ts); return fmtDay(ts) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function fmtDueLong(s) { const p = String(s).split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  function dueText(n) {
    const st = dueState(n);
    if (!st) return "";
    if (st === "overdue") return "Overdue " + Math.round((startOfToday() - dueTs(n.due)) / DAY) + "d";
    if (st === "today") return "Due today";
    return "Due " + fmtShort(dueTs(n.due));
  }

  // ===================================================================
  // Per-email storage (compact + compressed, under the 2,500-char limit)
  // ===================================================================
  const t36 = (ms) => Math.round((ms || 0) / 1000).toString(36);
  const f36 = (s) => parseInt(s, 36) * 1000;
  function toCompact(n) {
    const o = { i: n.id, t: n.text, c: statusIdx(n.color), cr: t36(n.created) };
    if (n.due) o.d = n.due;
    if (n.tags && n.tags.length) o.g = n.tags;
    if (n.att) o.a = n.att;
    if (n.prev && isDone(n)) o.p = statusIdx(n.prev);
    if (t36(n.updated) !== o.cr) o.u = t36(n.updated);
    if (n.doneAt) o.dn = t36(n.doneAt);
    if (n.since) o.w = t36(n.since);
    if (n.who) o.wh = n.who;
    if (n.q) o.q = n.q;
    if (n.qs && n.qs.length > 1) o.qs = n.qs;
    if (n.hist && n.hist.length) o.h = n.hist.map((x) => [x.t, t36(x.u)]);
    return o;
  }
  function fromCompact(o) {
    const cr = f36(o.cr || "0");
    return {
      id: o.i || newId(), text: o.t || "", color: (STATUS[o.c] || STATUS[0]).hex,
      due: o.d || "", tags: o.g || [], att: o.a || "",
      prev: o.p != null && STATUS[o.p] ? STATUS[o.p].hex : undefined,
      created: cr, updated: o.u ? f36(o.u) : cr, doneAt: o.dn ? f36(o.dn) : undefined, since: o.w ? f36(o.w) : undefined,
      who: o.wh || "", q: o.q || "", qs: Array.isArray(o.qs) ? o.qs : undefined,
      hist: (o.h || []).map((x) => ({ t: x[0], u: f36(x[1]) })),
    };
  }
  // Size as Outlook may count it: UTF-8 bytes (never less than the character count)
  const cpSize = (v) => byteLen(JSON.stringify({ [PROP_KEY]: v }));
  function encodeNotes(list) {
    const json = JSON.stringify(list.map(toCompact));
    const options = ["v2" + json, "b2" + LZString.compressToBase64(json), "z2" + LZString.compressToUTF16(json)];
    return options.reduce((best, x) => (cpSize(x) < cpSize(best) ? x : best));
  }
  function decodeNotes(raw) {
    if (!raw || typeof raw !== "string") return [];
    try {
      if (raw[0] === "[") { // versions 1.x
        return JSON.parse(raw).map((n) => Object.assign({ tags: [], due: "", hist: [] }, n,
          { color: statusOf(n.color).hex, created: n.created || n.updated || Date.now(), updated: n.updated || n.created || Date.now() }));
      }
      const body = raw.slice(2);
      const json = raw.startsWith("z2") ? LZString.decompressFromUTF16(body)
        : raw.startsWith("b2") ? LZString.decompressFromBase64(body) : body;
      return JSON.parse(json || "[]").map(fromCompact);
    } catch (e) { return []; }
  }
  const lblValue = () => JSON.stringify(lblOff.length ? { t: emailTags, u: lblAt, x: lblOff } : { t: emailTags, u: lblAt });
  const labelsCost = () => (emailTags.length || lblOff.length ? byteLen(JSON.stringify({ [LBL_KEY]: lblValue() })) : 0);
  // Encodes the notes; drops old edit history if needed. null = does not fit.
  function fitNotes(list) {
    const limit = CP_LIMIT - labelsCost();
    let enc = encodeNotes(list);
    if (cpSize(enc) <= limit) return enc;
    const copy = list.map((n) => Object.assign({}, n, { hist: (n.hist || []).slice() }));
    for (;;) {
      const withHist = copy.filter((n) => n.hist.length);
      if (!withHist.length) break;
      withHist.forEach((n) => n.hist.pop());
      enc = encodeNotes(copy);
      if (cpSize(enc) <= limit) {
        list.forEach((n, i) => { n.hist = copy[i].hist; });
        return enc;
      }
    }
    return null;
  }
  const spaceUsed = () => ((notes.length ? cpSize(encodeNotes(notes)) : 0) + labelsCost()) / CP_LIMIT;

  // ===================================================================
  // Roaming storage (overview, labels, templates, settings)
  // ===================================================================
  function rsGet(k) { try { return RS().get(k); } catch (e) { return undefined; } }
  let saveTimer = null;
  function rsSet(k, v) {
    RS().set(k, v);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { try { RS().saveAsync(); } catch (e) { /* ignore */ } }, 0);
    if (!POPOUT && popAlive()) pushPopout();
  }
  function rsRemove(k) { try { RS().remove(k); } catch (e) { /* ignore */ } }

  let idxCache = null, idxBytes = 0;
  function getIndex() {
    if (idxCache) return idxCache;
    const raw = rsGet(IDX_KEY);
    let idx = {};
    if (typeof raw === "string" && raw[0] === "z") {
      try { idx = JSON.parse(LZString.decompressFromUTF16(raw.slice(1)) || "{}"); } catch (e) { idx = {}; }
      idxBytes = byteLen(raw);
    } else {
      const old = rsGet(OLD_IDX_KEY);
      if (old && typeof old === "object") { idx = old; idxCache = idx; setIndex(idx); } // migrate 1.x
    }
    if (!idx || typeof idx !== "object" || Array.isArray(idx)) idx = {};
    let stale = false;
    Object.keys(idx).forEach((k) => { if (!idx[k] || typeof idx[k] !== "object") { delete idx[k]; stale = true; return; } if (!Array.isArray(idx[k].n)) idx[k].n = []; });
    Object.keys(idx).forEach((k) => { if (idx[k].draft && Date.now() - (idx[k].u || 0) > 21 * DAY) { delete idx[k]; stale = true; } });
    idxCache = idx;
    if (stale) setIndex(idx);
    return idx;
  }
  const compressIdx = (idx) => "z" + LZString.compressToUTF16(JSON.stringify(idx));
  // Keeps the overview under its budget: removes done notes (oldest first), then the oldest emails.
  function trimIndex(idx) {
    let z = compressIdx(idx);
    if (byteLen(z) <= IDX_BUDGET) return z;
    const done = [];
    Object.keys(idx).forEach((k) => (idx[k].n || []).forEach((n) => {
      if (statusOf(n.color).hex === DONE_HEX) done.push({ k, id: n.id, t: n.doneAt || n.updated || 0 });
    }));
    done.sort((a, b) => a.t - b.t);
    let i = 0;
    while (i < done.length) {
      for (let j = 0; j < 5 && i < done.length; j++, i++) {
        const d = done[i], v = idx[d.k];
        if (!v) continue;
        v.n = (v.n || []).filter((n) => n.id !== d.id);
        v.c = v.n.length;
        if (!v.n.length && !(v.lb && v.lb.length)) delete idx[d.k];
      }
      z = compressIdx(idx);
      if (byteLen(z) <= IDX_BUDGET) return z;
    }
    const keys = Object.keys(idx).sort((a, b) => (idx[a].u || 0) - (idx[b].u || 0));
    while (keys.length && byteLen(z) > IDX_BUDGET) {
      for (let j = 0; j < 3 && keys.length; j++) delete idx[keys.shift()];
      z = compressIdx(idx);
    }
    return z;
  }
  function setIndex(idx) {
    const z = trimIndex(idx);
    rsSet(IDX_KEY, z);
    if (rsGet(OLD_IDX_KEY) !== undefined && rsGet(OLD_IDX_KEY) !== null) rsRemove(OLD_IDX_KEY);
    idxCache = idx;
    idxBytes = byteLen(z);
    clearTimeout(cdfPubTimer);
    cdfPubTimer = setTimeout(() => safely("cdfNotes", publishCdfNotes), 600);
  }
  function indexUsage() {
    getIndex();
    return Math.min(1, idxBytes / IDX_BUDGET);
  }

  // Normalised notes of an overview entry (also older formats)
  function entryNotes(v, st) {
    if (!v.n) return [{ id: undefined, text: v.p || "", color: NOTE_HEX, updated: v.u, created: v.u, due: "", tags: [], att: "" }];
    st = st || getTagStore();
    return v.n.map((n) => ({
      id: n.id, text: n.text != null ? n.text : n.t || "",
      color: statusOf(n.color || n.c || NOTE_HEX).hex,
      updated: n.updated || n.d || v.u, created: n.created || n.updated || n.d || v.u,
      doneAt: n.doneAt, since: n.since, who: n.who || "", due: n.due || "", tags: normTags(n.tags || [], st), att: n.att || "",
    }));
  }
  function allEntries() {
    const idx = getIndex(), st = getTagStore();
    return Object.keys(idx).map((k) => {
      const labels = normTags(idx[k].lb || [], st);
      const notesN = entryNotes(idx[k], st);
      return { key: k, id: idx[k].id || k, v: idx[k], notes: notesN, labels, tags: unionTags(labels, notesN.flatMap((n) => n.tags)) };
    });
  }

  function currentKey() {
    if (!ctx) return null;
    if (ctx.compose) return composeId ? "draft:" + composeId : null;
    return ctx.item.internetMessageId || ctx.item.itemId;
  }
  function updateIndex() {
    if (!ctx || POPOUT) return; // the pane updates the overview when it saves
    const id = ctx.compose ? composeId : ctx.item.itemId;
    const key = currentKey();
    if (!id || !key) return;
    const idx = getIndex();
    const before = JSON.stringify(idx);
    const mine = new Set(notes.map((n) => n.id).filter(Boolean));
    // remove older entries of the same email (old key, moved email, or the draft it was sent from)
    Object.keys(idx).forEach((k) => {
      if (k === key) return;
      const v = idx[k];
      if (k === id || v.id === id || (v.n || []).some((n) => n.id && mine.has(n.id))) delete idx[k];
    });
    if (notes.length || emailTags.length) {
      const last = notes.slice().sort((a, b) => b.updated - a.updated)[0];
      const e = {
        id, s: (subject || (ctx.meeting ? "(no title)" : "(no subject)")).slice(0, 100),
        f: ctx.compose ? "Me" : ctx.fromName || undefined, r: ctx.compose ? (getIndex()[key] || {}).r || Date.now() : ctx.received || undefined,
        cp: ctx.cp || undefined, ca: ctx.ca || undefined,
        p: last ? last.text.replace(/\s+/g, " ").slice(0, 80) : "", c: notes.length,
        u: Math.max.apply(null, notes.map((n) => n.updated || 0).concat([lblAt || 0])),
        n: notes.map((n) => {
          const o = { id: n.id, text: n.text.slice(0, NOTE_TEXT_MAX), color: statusOf(n.color).hex,
            updated: n.updated, created: n.created };
          if (n.due) o.due = n.due;
          if (n.tags && n.tags.length) o.tags = n.tags;
          if (n.att) o.att = n.att;
          if (n.doneAt) o.doneAt = n.doneAt;
          if (n.since) o.since = n.since;
          if (n.who) o.who = n.who;
          return o;
        }),
      };
      if (emailTags.length) e.lb = emailTags.slice();
      if (ctx.compose) e.draft = 1;
      if (ctx.meeting) e.mt = 1;
      if (ctx.conv) e.cv = ctx.conv;
      idx[key] = e;
    } else {
      delete idx[key];
    }
    if (JSON.stringify(idx) === before) return;
    setIndex(idx);
  }

  // ===================================================================
  // Current item: load, save
  // ===================================================================
  // One failing part of the start-up must never leave the pane empty, so each step runs on its own.
  const startErrors = [];
  function safely(name, fn) {
    try { return fn(); } catch (e) {
      try { console.error("My Notes: " + name + " failed", e); } catch (x) { /* no console */ }
      if (!started) { startErrors.push(name + ": " + ((e && e.message) || e)); showStartProblem(); }
      return undefined;
    }
  }
  let started = false;
  // If something stops My Notes from starting, say so (with the reason) instead of sitting on "Loading…"
  function showStartProblem(waiting) {
    const box = document.getElementById("startBox");
    if (!box) return;
    box.hidden = false;
    document.getElementById("startText").textContent = waiting
      ? "Outlook hasn't started My Notes yet. This usually fixes itself with Reload."
      : "Something went wrong while starting My Notes.";
    document.getElementById("startWhy").textContent = startErrors.slice(-3).join(" · ");
  }
  try { document.getElementById("ver").textContent = "v" + VERSION; } catch (e) { /* page not ready */ }
  window.addEventListener("error", (ev) => { if (!started) { startErrors.push((ev.message || "error") + (ev.lineno ? " @" + ev.lineno : "")); showStartProblem(); } });
  const startWatch = setTimeout(() => { if (!started) showStartProblem(true); }, 10000);
  Office.onReady((info) => {
    clearTimeout(startWatch);
    if (!document.getElementById("notes")) return; // the background page that handles Send has no pane
    if (POPOUT) { safely("popout", startPopout); started = true; return; }
    if (info.host !== Office.HostType.Outlook) return;
    safely("ItemChanged", () => MB().addHandlerAsync(Office.EventType.ItemChanged, loadItem));
    // several Outlook windows can have My Notes open: one of them (the newest alive) answers the pop-out over localStorage
    safely("leader", () => { leaderTick(true); setInterval(() => leaderTick(false), 5000); });
    window.addEventListener("storage", (ev) => {
      if (ev.key !== "myNotesPopCmd" || !ev.newValue || !isLeader()) return;
      safely("popCmd", () => { const m = JSON.parse(ev.newValue); if (Date.now() - (m.at || 0) < 10000) onPopMessage(ev.newValue); });
    });
    safely("drop", wireDrop);
    safely("wireUi", wireUi);
    safely("statusPicker", buildStatusPicker);
    safely("summaryUi", buildSummaryUi);
    safely("rail", wireRail);
    safely("index", getIndex); // migrates the 1.x overview if needed
    safely("loadItem", loadItem);
    setTimeout(() => { started = true; if (!startErrors.length) { const b = $("startBox"); if (b) b.hidden = true; } }, 1500);
    setTimeout(() => safely("cdfLink", wireCdfLink), 0); // optional; must not delay the notes
  });
  // ===================================================================
  // On Send (runs in the background, the pane doesn't have to be open):
  // the email joins the labels its subject names (CDF 938) and the labels of its conversation,
  // gets their 🏷 categories, and shows in the labels' timelines as "Me" until the sent copy is opened.
  // It never stops the email from going out.
  function onMessageSendHandler(event) {
    let finished = false;
    const finish = () => { if (finished) return; finished = true; try { event.completed({ allowEvent: true }); } catch (e) { /* already done */ } };
    const guard = setTimeout(finish, 9000);
    const end = () => { clearTimeout(guard); finish(); };
    try {
      const item = Office.context.mailbox.item;
      const st = getTagStore();
      if (!st.autoLabel || !Office.context.roamingSettings) return end();
      const conv = item.conversationId || "";
      item.subject.getAsync((r) => {
        const subj = ok(r) ? r.value || "" : "";
        item.loadCustomPropertiesAsync((pr) => { try {
          const cp = ok(pr) ? pr.value : null;
          let lb = [], off = [];
          try {
            const x = JSON.parse((cp && cp.get(LBL_KEY)) || "null");
            if (x && Array.isArray(x.t)) lb = x.t.filter((t) => typeof t === "string");
            if (x && Array.isArray(x.x)) off = x.x.filter((t) => typeof t === "string");
          } catch (e) { /* none yet */ }
          const before = lb.length;
          const take = (t) => { if (t && !lb.some((y) => lc(y) === lc(t)) && !off.some((y) => lc(y) === lc(t))) lb.push(t); };
          const names = allTagNames();
          refsOf(subj, parsePrefixes(getPrefs().prefixes)).forEach((ref) => take(names.find((x) => lc(x) === lc(ref))));
          if (conv) allEntries().forEach((e) => { if (e.v.cv === conv && !isLabelEntry(e)) e.tags.forEach(take); });
          if (!lb.length) return end();
          const now = Date.now();
          const steps = [];
          // 1. labels on the email itself
          if (cp && lb.length !== before) { cp.set(LBL_KEY, JSON.stringify({ t: lb, u: now, x: off })); steps.push((next) => cp.saveAsync(() => next())); }
          // 2. 🏷 categories (they travel with the sent copy)
          if (st.cats && item.categories && item.categories.addAsync) {
            const cats = lb.map((t) => TAG_PREFIX + t);
            steps.push((next) => ensureMasterCategories(cats, () => item.categories.addAsync(cats, () => next())));
          }
          // 3. the labels' timelines: a "Me" entry, replaced when the sent copy is opened
          steps.push((next) => {
            const d = getDrafts();
            let key = cp && cp.get(DKEY_PROP);
            const idx = getIndex();
            if (key && d[key]) {
              // the pane was open while writing: update what it already recorded
              d[key].lb = lb.slice(); d[key].s = subj; d[key].at = now;
              if (d[key].ik && idx[d[key].ik]) { idx[d[key].ik].lb = lb.slice(); idx[d[key].ik].s = subj; idx[d[key].ik].u = now; }
            } else {
              key = key || newId();
              const ik = "sent:" + key;
              d[key] = { s: subj, at: now, n: [], lb: lb.slice(), ik };
              idx[ik] = { draft: 1, s: subj, f: "Me", r: now, u: now, cv: conv || undefined, lb: lb.slice(), n: [] };
              if (cp && !cp.get(DKEY_PROP)) cp.set(DKEY_PROP, key);
              try { item.internetHeaders.setAsync({ [HDR]: key }, () => {}); } catch (e) { /* no header support */ }
            }
            Object.keys(d).forEach((k) => { if (now - (d[k].at || 0) > 21 * DAY) delete d[k]; });
            RS().set(DRAFTS_KEY, d);
            setIndex(idx);
            clearTimeout(saveTimer);
            RS().saveAsync(() => next());
          });
          const run = (i) => (i < steps.length ? steps[i](() => run(i + 1)) : end());
          run(0);
        } catch (e) { end(); } });
      });
    } catch (e) { end(); }
  }
  try { if (typeof Office !== "undefined" && Office.actions && Office.actions.associate) Office.actions.associate("onMessageSendHandler", onMessageSendHandler); } catch (e) { /* not in this host */ }

  // ----- pop-out window: the same app, fed by the pane -----
  let popDialog = null, popTimer = 0, popPing = 0;
  // the window only works while this pane is alive: when the pane closes or reloads, close the window with it
  ["pagehide", "beforeunload"].forEach((ev) => window.addEventListener(ev, () => { if (popDialog) { try { popDialog.close(); } catch (e) { /* ignore */ } } }));
  function openPopout() {
    if (popDialog) { toast("The My Notes window is already open"); return; }
    const url = location.href.split("#")[0].split("?")[0] + "?popout=1&v=" + VERSION;
    try {
      Office.context.ui.displayDialogAsync(url, { height: 85, width: 32, displayInIframe: false, promptBeforeOpen: false }, (r) => {
        if (!ok(r)) { toast("Couldn't open a window: " + ((r.error && r.error.message) || "not supported here")); return; }
        popDialog = r.value;
        popDialog.addEventHandler(Office.EventType.DialogMessageReceived, (arg) => safely("popMsg", () => onPopMessage(arg.message)));
        popDialog.addEventHandler(Office.EventType.DialogEventReceived, () => { popDialog = null; unpop(); });
        document.body.classList.add("popped");
        renderPopped();
        clearInterval(popPing);
        popPing = setInterval(() => { if (popDialog) { try { popDialog.messageChild(JSON.stringify({ t: "ping" })); } catch (e) { /* ignore */ } } else clearInterval(popPing); }, 3000);
      });
    } catch (e) { toast("Couldn't open a window here"); }
  }
  function unpop() { document.body.classList.remove("popped"); safely("render", renderAll); refreshBadges(); if (tab === "tag") renderTags(); }
  function renderPopped() {
    const s = $("poppedSubj");
    if (s) s.textContent = ctx ? subject || "(no subject)" : "No email selected";
  }
  function popPayload() {
    const d = {};
    ROAM_KEYS.forEach((k) => { const v = rsGet(k); if (v !== undefined) d[k] = v; });
    d.__me = { emailAddress: (MB().userProfile || {}).emailAddress || "", displayName: (MB().userProfile || {}).displayName || "" };
    let cur = null;
    if (ctx && props) {
      const pv = {};
      [PROP_KEY, LBL_KEY, DKEY_PROP].forEach((k) => { const v = props.get(k); if (v !== undefined && v !== null) pv[k] = v; });
      cur = { key: currentKey(), id: ctx.item.itemId, imid: ctx.item.internetMessageId || "", s: subject, labels: unionTags(emailTags, notes.flatMap((n) => n.tags)),
        compose: ctx.compose, meeting: ctx.meeting, conv: ctx.conv, att: ctx.attachments, received: ctx.received || 0, fromName: ctx.fromName || "",
        cp: ctx.cp || "", ca: ctx.ca || "", composeId, person, requests, pv };
    } else if (ctx) cur = { key: currentKey(), s: subject, labels: [], loading: true };
    return { t: "snap", d, cur };
  }
  function pushPopout() {
    safely("popped", renderPopped);
    if (!popAlive()) return;
    clearTimeout(popTimer);
    popTimer = setTimeout(() => {
      const msg = JSON.stringify(popPayload());
      try { popDialog.messageChild(msg); } catch (e) { /* older Outlook: localStorage below */ }
      safely("popLS", () => { const ls = localStore(); if (ls) ls.setItem("myNotesPop", msg); });
    }, 120);
  }
  const popSeen = new Set();
  const paneId = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  function leaderTick(claim) {
    const ls = localStore();
    if (!ls) return;
    let l = null;
    try { l = JSON.parse(ls.getItem("myNotesLeader") || "null"); } catch (e) { l = null; }
    if (claim || !l || l.id === paneId || Date.now() - (l.at || 0) > 12000) ls.setItem("myNotesLeader", JSON.stringify({ id: paneId, at: Date.now() }));
  }
  function isLeader() {
    try { const l = JSON.parse((localStore() || { getItem: () => null }).getItem("myNotesLeader") || "null"); return !l || l.id === paneId; } catch (e) { return true; }
  }
  function popAlive() {
    if (popDialog) return true;
    try { const ls = localStore(); return !!ls && Date.now() - Number(ls.getItem("myNotesPopAlive") || 0) < 15000; } catch (e) { return false; }
  }
  function ackPop(m, okk, err) {
    const raw = JSON.stringify({ t: "ack", mid: m.mid, ok: okk, err: err || "" });
    if (popDialog) { try { popDialog.messageChild(raw); } catch (e) { /* older Outlook */ } }
    safely("ackLS", () => { const ls = localStore(); if (ls) ls.setItem("myNotesPopAck", raw); });
  }
  function onPopMessage(raw) {
    const m = JSON.parse(raw);
    if (m.mid) {
      if (popSeen.has(m.mid)) return;
      popSeen.add(m.mid);

    }
    if (m.t === "open") { openEmail(m.id, (okk, err) => ackPop(m, okk, err)); return; }
    if (m.t === "props") { ackPop(m, applyPopProps(m), ""); return; }
    if (m.mid && m.t !== "ready") ackPop(m, true);
    if (m.t === "ready") pushPopout();
    else if (m.t === "set") {
      RS().set(m.k, m.v); clearTimeout(saveTimer); saveTimer = setTimeout(() => { try { RS().saveAsync(); } catch (e) { /* ignore */ } }, 0);
      if (m.k === IDX_KEY) idxCache = null;
      if (m.k === PEND_KEY && props && ctx && !ctx.compose && applyPending()) { persist(null); renderAll(); }
      refreshBadges();
      if (tab === "tag") renderTags(); else if (tab === "today") renderToday(); else if (tab === "all") renderIndex();
    } else if (m.t === "remove") { rsRemove(m.k); refreshBadges(); }
    else if (m.t === "newmsg") { try { MB().displayNewMessageForm(m.o); } catch (e) { toast("Couldn't open a new email"); } }
    else if (m.t === "close") { try { popDialog.close(); } catch (e) { /* ignore */ } popDialog = null; unpop(); }
  }
  // the window changed this email's notes or labels: write them to the email here, where Outlook can save them
  function applyPopProps(m) {
    if (!props || !ctx || m.key !== currentKey()) { toast("That email isn't open in Outlook any more – change not saved"); return false; }
    Object.keys(m.vals || {}).forEach((k) => { if (m.vals[k] === null) props.remove(k); else props.set(k, m.vals[k]); });
    notes = decodeNotes(props.get(PROP_KEY));
    try {
      const lb = JSON.parse(props.get(LBL_KEY) || "null");
      emailTags = lb && Array.isArray(lb.t) ? lb.t.filter((x) => typeof x === "string") : [];
      lblOff = lb && Array.isArray(lb.x) ? lb.x.filter((x) => typeof x === "string").slice(-20) : [];
      lblAt = (lb && lb.u) || lblAt;
    } catch (e) { /* ignore */ }
    if (m.vals[DKEY_PROP]) draftKey = m.vals[DKEY_PROP];
    registerTags(unionTags(emailTags, notes.flatMap((n) => n.tags)));
    persist(null);
    renderAll();
    pushPopout();
    return true;
  }
  // in the window: the email open in Outlook, with notes that save through the pane
  let popVals = {}, popDirty = {};
  const popProps = {
    get: (k) => popVals[k],
    set: (k, v) => { popVals[k] = v; popDirty[k] = v; },
    remove: (k) => { delete popVals[k]; popDirty[k] = null; },
    saveAsync: (cb) => {
      const vals = popDirty; popDirty = {};
      if (popCur && Object.keys(vals).length) toParent({ t: "props", key: popCur.key, vals });
      if (cb) cb({ status: "succeeded" });
    },
  };
  function popLoadEmail(cur) {
    if (!cur || cur.loading || !cur.pv) { ctx = null; props = null; notes = []; emailTags = []; renderAll(); return; }
    const sameEmail = ctx && popCur && ctx.__key === cur.key;
    const busy = editingId || ($("input") && $("input").value.trim());
    const fresh = JSON.stringify(cur.pv) !== JSON.stringify(popVals);
    if (sameEmail && (busy || !fresh)) { requests = cur.requests || []; renderRequests(); return; }
    popVals = Object.assign({}, cur.pv); popDirty = {};
    const item = { itemId: cur.id, internetMessageId: cur.imid, subject: cur.s, attachments: [] };
    ctx = { item, meeting: cur.meeting, compose: cur.compose, conv: cur.conv, attachments: cur.att || [], received: cur.received, fromName: cur.fromName, cp: cur.cp, ca: cur.ca, __key: cur.key };
    composeId = cur.composeId || null;
    subject = cur.s || "";
    person = cur.person || null;
    props = popProps;
    notes = decodeNotes(props.get(PROP_KEY));
    draftKey = cur.compose ? props.get(DKEY_PROP) || null : null;
    emailTags = []; lblOff = []; lblAt = 0;
    try {
      const lb = JSON.parse(props.get(LBL_KEY) || "null");
      if (lb && Array.isArray(lb.t)) { emailTags = lb.t.filter((x) => typeof x === "string"); lblAt = lb.u || 0; }
      if (lb && Array.isArray(lb.x)) lblOff = lb.x.filter((x) => typeof x === "string").slice(-20);
    } catch (e) { /* ignore */ }
    requests = cur.requests || [];
    document.body.classList.toggle("is-compose", !!cur.compose && !cur.meeting);
    if (!sameEmail) { editingId = null; resetComposer(); }
    renderAll();
    renderRequests();
  }
  // The pane in Outlook was closed or reloaded: this window can't read or save anything any more.
  let lostT = 0, lostKept = false;
  function popLost() {
    const o = $("popLost");
    if (!o || !o.hidden || lostKept) return;
    o.hidden = false;
    let n = 15;
    $("popLostN").textContent = n;
    clearInterval(lostT);
    lostT = setInterval(() => { n--; $("popLostN").textContent = n; if (n <= 0) { clearInterval(lostT); closeSelf(); } }, 1000);
  }
  function popFound() { lostKept = false; const o = $("popLost"); if (o && !o.hidden) { o.hidden = true; clearInterval(lostT); } }
  function closeSelf() { toParent({ t: "close" }); try { window.close(); } catch (e) { /* not allowed */ } }
  function startPopout() {
    document.body.classList.add("popout");
    document.title = "My Notes";
    safely("wireUi", wireUi);
    safely("statusPicker", buildStatusPicker);
    safely("summaryUi", buildSummaryUi);
    safely("rail", wireRail);
    const beat = () => { try { window.localStorage.setItem("myNotesPopAlive", String(Date.now())); } catch (e) { /* blocked */ } };
    beat(); setInterval(beat, 5000);
    window.addEventListener("beforeunload", () => { try { window.localStorage.removeItem("myNotesPopAlive"); } catch (e) { /* blocked */ } });
    let lastHeard = Date.now();
    setInterval(() => { if (Date.now() - lastHeard > 10000) popLost(); }, 2000);
    const take = (raw) => safely("snap", () => {
      const m = JSON.parse(raw);
      lastHeard = Date.now(); popFound();
      if (m && m.t === "ping") return;
      if (m && m.t === "ack") { popAck(m); return; }
      if (!m || m.t !== "snap") return;
      const first = !Object.keys(popSnap).length;
      popSnap = m.d || {}; idxCache = null; prefsCache = null;
      const was = popCur && popCur.key;
      popCur = m.cur;
      safely("popEmail", () => popLoadEmail(popCur));
      if (first) switchTab("tag");
      if (popCur && popCur.key !== was) followOpenedEmail(popCur.labels, true);
      refreshBadges();
      if (tab === "tag") renderTags(); else if (tab === "today") renderToday(); else if (tab === "all") renderIndex(); else if (tab === "sum") renderSummaryInfo();
    });
    try { Office.context.ui.addHandlerAsync(Office.EventType.DialogParentMessageReceived, (arg) => take(arg.message)); } catch (e) { /* older Outlook */ }
    window.addEventListener("storage", (ev) => { if ((ev.key === "myNotesPop" || ev.key === "myNotesPopAck") && ev.newValue) take(ev.newValue); });
    safely("popLS", () => { const ls = localStore(); const v = ls && ls.getItem("myNotesPop"); if (v) take(v); });
    toParent({ t: "ready" });
    switchTab("tag");
  }

  // localStorage throws in some Outlook windows (blocked storage); treat that as "no storage"
  function localStore() { try { return window.localStorage; } catch (e) { return null; } }

  let loadSeq = 0, loadTimer = 0, emptyChecks = 0, propsSeq = -1, editAfterLoad = null;
  function loadItem() {
    const item = MB().item;
    const seq = ++loadSeq;
    clearTimeout(loadTimer);
    editingId = null; composeId = null; showDone = false; replyCands = []; backupFound = null; requests = [];
    openHist.clear();
    setLoading(false);
    if (!item) {
      ctx = null; notes = []; emailTags = []; props = null; subject = "";
      document.body.classList.remove("is-compose");
      safely("reset", resetComposer); safely("render", renderAll);
      // Opening an email from the pane can briefly leave no item selected; look again before giving up.
      const recheck = () => {
        if (seq !== loadSeq || emptyChecks >= 4) return;
        loadTimer = setTimeout(() => { if (seq !== loadSeq) return; if (MB().item) loadItem(); else recheck(); }, [500, 1200, 2500, 5000][emptyChecks++]);
      };
      recheck();
      return;
    }
    emptyChecks = 0;
    const meeting = item.itemType === "appointment" ||
      (Office.MailboxEnums && Office.MailboxEnums.ItemType && item.itemType === Office.MailboxEnums.ItemType.Appointment);
    ctx = {
      item, meeting,
      compose: !!(item.subject && typeof item.subject.getAsync === "function"),
      conv: item.conversationId || "",
      attachments: Array.isArray(item.attachments)
        ? item.attachments.filter((a) => !a.isInline && a.name).map((a) => a.name) : [],
    };
    document.body.classList.toggle("is-compose", ctx.compose && !meeting);
    subject = ctx.compose ? "" : item.subject || "";
    if (cdfLink && item.body) {
      try {
        item.body.getAsync(Office.CoercionType.Text, (r) => {
          if (ok(r) && ctx && ctx.item === item) { ctx.cdfBody = r.value; renderCdfStatus(); }
        });
      } catch (e) { /* subjects and labels still identify CDFs */ }
    }
    person = null;
    if (ctx.compose) {
      item.subject.getAsync((r) => { subject = ok(r) ? r.value || "" : ""; renderHeader(); renderTagComposer(); });
      watchComposeSubject(item);
      try {
        item.to.getAsync((r) => {
          if (ok(r) && r.value && r.value.length) {
            person = personOf(r.value[0]);
            if (person) { ctx.cp = person.name; ctx.ca = r.value[0].emailAddress || ""; }
            renderTagComposer();
          }
        });
      } catch (e) { /* not a message */ }
    } else if (!meeting) {
      const me = lc((MB().userProfile || {}).emailAddress || "");
      const from = item.from || item.sender;
      if (from && lc(from.emailAddress || "") !== me) person = personOf(from);
      const pf = from ? personOf(from) : null;
      ctx.fromName = from && lc(from.emailAddress || "") === me ? "Me" : pf ? pf.name : "";
      // the other side of the conversation: the sender, or my first recipient when I sent it
      const other = from && lc(from.emailAddress || "") !== me ? from : Array.isArray(item.to) && item.to.length ? item.to[0] : null;
      const po = other ? personOf(other) : null;
      if (po) { ctx.cp = po.name; ctx.ca = other.emailAddress || ""; }
    }
    if (!ctx.compose) { try { ctx.received = item.dateTimeCreated ? new Date(item.dateTimeCreated).getTime() : 0; } catch (e) { ctx.received = 0; } }
    props = null;
    previewFromIndex();
    loadProps(item, seq, 0);
  }
  // Shows what the overview already knows about this email right away, read-only, while Outlook loads the real notes.
  function previewFromIndex() {
    notes = []; emailTags = [];
    safely("preview", () => {
      const key = ctx.compose ? null : ctx.item.internetMessageId || ctx.item.itemId;
      const v = key && getIndex()[key];
      if (v) { notes = entryNotes(v).filter((n) => n.id); emailTags = (v.lb || []).slice(); }
    });
    setLoading(true);
    safely("reset", resetComposer);
    safely("render", renderAll);
  }
  function setLoading(on, failed) {
    document.body.classList.toggle("is-loading", !!on || !!failed); // read-only until the real notes are in
    const box = $("loadBox");
    if (!box) return;
    box.hidden = !on && !failed;
    box.classList.toggle("failed", !!failed);
    $("loadText").textContent = failed ? "Outlook didn't return this email's notes." : "Loading notes…";
    $("loadRetry").hidden = !failed;
  }
  const LOAD_WAIT = (window.__TEST__ && window.__LOADWAIT) || [5000, 6000, 8000];
  function loadProps(item, seq, attempt) {
    let answered = false;
    const retry = (why) => {
      if (seq !== loadSeq || propsSeq === seq) return;
      if (attempt + 1 < LOAD_WAIT.length) loadTimer = setTimeout(() => loadProps(item, seq, attempt + 1), 400 * (attempt + 1));
      else { setLoading(false, true); safely("log", () => console.warn("My Notes: custom properties not loaded", why)); }
    };
    const timer = setTimeout(() => { if (!answered) { answered = true; retry("timeout"); } }, LOAD_WAIT[attempt]);
    try {
      item.loadCustomPropertiesAsync((res) => {
        if (seq !== loadSeq || propsSeq === seq) { clearTimeout(timer); return; } // another email was opened, or already loaded
        if (!ok(res)) { if (answered) return; answered = true; clearTimeout(timer); retry(res.error && res.error.message); return; }
        answered = true; clearTimeout(timer); propsSeq = seq; clearTimeout(loadTimer); // a late answer still counts
        setLoading(false);
        safely("props", () => gotProps(res));
      });
    } catch (e) { answered = true; clearTimeout(timer); retry(e && e.message); }
  }
  function gotProps(res) {
    {
      props = res.value;
      safely("freshId", refreshStoredId);
      notes = decodeNotes(props.get(PROP_KEY));
      draftKey = ctx.compose ? props.get(DKEY_PROP) || null : null;
      emailTags = []; lblAt = 0; lblOff = [];
      try {
        const lb = JSON.parse(props.get(LBL_KEY) || "null");
        if (lb && Array.isArray(lb.t)) { emailTags = lb.t.filter((x) => typeof x === "string"); lblAt = lb.u || 0; }
        if (lb && Array.isArray(lb.x)) lblOff = lb.x.filter((x) => typeof x === "string").slice(-20);
      } catch (e) { /* ignore */ }
      const changed = applyPending() | normaliseNoteTags();
      resetComposer();
      renderAll();
      if (changed && !ctx.compose) persist(null);
      else {
        syncCategory();
        if (!ctx.compose) { updateIndex(); updateBanner(); }
      }
      detectReply();
      detectBackup();
      refreshBadges();
      if (!ctx.compose && !ctx.meeting && !notes.length && !emailTags.length) recoverDraftNotes();
      if (!ctx.compose && !ctx.meeting) { autoLabel(); detectRequests(); }
      if (ctx.compose && !ctx.meeting) { safely("replyLabels", replyLabels); safely("composeLabel", composeSubjectLabels); }
      renderHandover();
      if (!ctx.compose && !ctx.meeting) safely("gcc", learnGccIds);
      if (!ctx.compose) safely("jump", () => { if (!openedFromAddin()) followOpenedEmail(unionTags(emailTags, notes.flatMap((n) => n.tags))); });
      pushPopout();
      safely("editAfterLoad", () => {
        const ls = localStore();
        if (!editAfterLoad && ls) { const x = JSON.parse(ls.getItem("myNotesEdit") || "null"); if (x && Date.now() - x.at < 5 * 60000 && notes.some((n) => n.id === x.id)) editAfterLoad = x.id; }
        if (editAfterLoad && notes.some((n) => n.id === editAfterLoad)) { const id = editAfterLoad; editAfterLoad = null; if (ls) ls.removeItem("myNotesEdit"); editNote(id); }
        editAfterLoad = null;
      });
    }
  }

  // ----- notes written while composing: kept aside until the sent copy is opened -----
  function getDrafts() { const d = rsGet(DRAFTS_KEY); return d && typeof d === "object" ? d : {}; }
  function saveDraftStore() {
    if (!ctx || !ctx.compose || ctx.meeting || !draftKey) return;
    const d = getDrafts();
    Object.keys(d).forEach((k) => { if (Date.now() - (d[k].at || 0) > 21 * DAY) delete d[k]; });
    if (notes.length || emailTags.length) d[draftKey] = { s: subject, at: Date.now(), n: notes.map(toCompact), lb: emailTags.slice(), ik: currentKey() || (d[draftKey] || {}).ik };
    else delete d[draftKey];
    rsSet(DRAFTS_KEY, d);
  }
  function stampDraft() {
    const ih = ctx.item.internetHeaders;
    if (!ih || !ih.setAsync) return;
    try { ih.setAsync({ [HDR]: draftKey }, () => {}); } catch (e) { /* not supported here */ }
  }
  const normSubject = (x) => lc(String(x || "")).replace(/^(\s*(re|fw|fwd|aw|wg|השב|הועבר)\s*:\s*)+/i, "").replace(/\s+/g, " ").trim();
  function recoverDraftNotes() {
    const d = getDrafts();
    const keys = Object.keys(d);
    if (!keys.length) return;
    const attach = (key, how) => {
      const e = d[key];
      notes = (e.n || []).map(fromCompact);
      emailTags = (e.lb || []).slice();
      if (e.ik) { const idx = getIndex(); if (idx[e.ik]) { delete idx[e.ik]; setIndex(idx); } }
      lblAt = Date.now();
      delete d[key];
      rsSet(DRAFTS_KEY, d);
      renderAll();
      persist(how === "header" ? "Notes from your draft were attached" : "Notes from a draft with the same subject were attached");
    };
    const bySubject = () => {
      const created = ctx.item.dateTimeCreated ? new Date(ctx.item.dateTimeCreated).getTime() : Date.now();
      const me = lc((MB().userProfile || {}).emailAddress || "");
      const from = ctx.item.from || ctx.item.sender;
      if (!from || lc(from.emailAddress || "") !== me) return;
      const k = keys.find((x) => normSubject(d[x].s) === normSubject(subject) && Math.abs(created - (d[x].at || 0)) < 3 * DAY);
      if (k) attach(k, "subject");
    };
    const item = ctx.item;
    if (item.getAllInternetHeadersAsync) {
      try {
        item.getAllInternetHeadersAsync((r) => {
          const m = ok(r) && String(r.value || "").match(new RegExp("^" + HDR + ":\\s*(\\S+)", "im"));
          if (m && d[m[1]]) attach(m[1], "header"); else bySubject();
        });
        return;
      } catch (e) { /* fall through */ }
    }
    bySubject();
  }
  function personOf(x) {
    let dn = String((x && x.displayName) || "").replace(/\(.*?\)/g, "").replace(/<.*?>/g, "").trim();
    if (!dn && x && x.emailAddress) dn = String(x.emailAddress).split("@")[0].replace(/[._-]+/g, " ").replace(/\d+/g, "").trim().toUpperCase();
    if (dn.includes(",")) { const p = dn.split(","); dn = (p[1] + " " + p[0]).replace(/\s+/g, " ").trim(); }
    if (dn && dn === dn.toUpperCase() && /[A-Z]/.test(dn)) dn = dn.toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase());
    dn = dn.slice(0, TAG_MAX).trim();
    return dn ? { name: dn, first: dn.split(" ")[0] } : null;
  }

  // Saves the notes; on "no space" the change is rolled back.
  function persist(msg, rollback) {
    if (!props) return false;
    const enc = notes.length ? fitNotes(notes) : "";
    if (enc === null) {
      if (rollback) rollback();
      renderNotes();
      dialog({ title: "No space left on this email", alert: true, ok: "OK",
        text: "Outlook keeps about 2,500 characters of notes per email. Shorten a note or delete done notes, then try again." });
      return false;
    }
    if (notes.length) props.set(PROP_KEY, enc); else props.remove(PROP_KEY);
    if (emailTags.length || lblOff.length) props.set(LBL_KEY, lblValue()); else props.remove(LBL_KEY);
    const stamp = ctx.compose && !ctx.meeting && (notes.length || emailTags.length) && !draftKey;
    if (stamp) { draftKey = newId(); props.set(DKEY_PROP, draftKey); }
    props.saveAsync((res) => {
      if (!ok(res)) { toast("Couldn't save: " + ((res.error && res.error.message) || "unknown error")); return; }
      syncCategory();
      const after = () => { updateIndex(); refreshBadges(); renderThread(); if (tab === "today") renderToday(); };
      if (ctx.compose) { if (stamp) stampDraft(); saveDraftStore(); saveDraft(() => { saveDraftStore(); after(); }); }
      else { after(); updateBanner(); }
      if (msg) toast(msg);
    });
    renderHeader();
    return true;
  }
  function mutate(fn, msg) {
    const snap = JSON.stringify(notes);
    fn();
    const done = persist(msg, () => { notes = JSON.parse(snap); });
    renderNotes();
    return done;
  }
  function saveDraft(done) {
    if (POPOUT) return done();
    const item = ctx.item;
    const finish = () => {
      if (!item.saveAsync) return done();
      item.saveAsync((r) => { if (ok(r) && r.value) composeId = r.value; done(); });
    };
    if (item.subject && item.subject.getAsync) item.subject.getAsync((r) => { if (ok(r)) subject = r.value || ""; finish(); });
    else finish();
  }

  // Changes made from another email (e.g. "mark done" after a reply arrived)
  function applyPending() {
    const pend = rsGet(PEND_KEY) || {};
    let notesChanged = false, pendChanged = false;
    notes.forEach((n) => {
      const p = pend[n.id];
      if (!p) return;
      if (p.due !== undefined && !isDone(n) && n.due !== p.due) { n.due = p.due; n.updated = p.at; notesChanged = true; }
      if (p.color && !isDone(n) && statusOf(n.color).hex !== p.color) {
        n.color = p.color; n.since = p.color === WAIT_HEX ? p.at : undefined; n.updated = p.at; notesChanged = true;
      }
      if (p.done && !isDone(n)) {
        n.prev = statusOf(n.color).hex; n.color = DONE_HEX; n.doneAt = p.at; n.updated = p.at; notesChanged = true;
      }
      if (p.reopen && isDone(n)) {
        n.color = n.prev && n.prev !== DONE_HEX ? n.prev : NOTE_HEX; delete n.prev; delete n.doneAt; n.updated = p.at; notesChanged = true;
      }
      if (p.edit && Date.now() - (p.at || 0) < 15 * 60000) editAfterLoad = n.id;
      delete pend[n.id];
      pendChanged = true;
    });
    Object.keys(pend).forEach((k) => { if (Date.now() - (pend[k].at || 0) > 90 * DAY) { delete pend[k]; pendChanged = true; } });
    if (pendChanged) rsSet(PEND_KEY, pend);
    return notesChanged;
  }

  // ===================================================================
  // Outlook categories and info bar
  // ===================================================================
  function categoriesSupported() {
    if (POPOUT) return false; // the pane syncs categories when it saves
    return ctx && ctx.item.categories && Office.context.requirements.isSetSupported("Mailbox", "1.8");
  }
  function ensureMasterCategories(names, done) {
    const mc = MB().masterCategories;
    if (!mc || !names.length) return done();
    mc.getAsync((r) => {
      if (!ok(r)) return done();
      const existing = new Set((r.value || []).map((c) => c.displayName));
      const missing = names.filter((nm) => !existing.has(nm)).map((nm) => {
        const def = ALL_CATS.find((l) => l.name === nm);
        const preset = def ? def.preset : tagPalette(nm.slice(TAG_PREFIX.length))[0];
        return { displayName: nm, color: Office.MailboxEnums.CategoryColor[preset] };
      });
      if (!missing.length) return done();
      mc.addAsync(missing, () => done());
    });
  }
  // Open notes mark the email; "Done" only when every note is done; labels optional
  function syncCategory() {
    if (!categoriesSupported()) return;
    const item = ctx.item;
    const open = notes.filter((n) => !isDone(n));
    // done notes leave no mark on the email: no "Done" category, and "📓 Notes" only while something is open
    const wanted = [...new Set(open.map((n) => statusOf(n.color).name))];
    if (open.some((n) => n.due)) wanted.push(FOLLOW.name);
    if (getTagStore().cats) unionTags(emailTags, notes.flatMap((n) => n.tags || [])).forEach((t) => wanted.push(TAG_PREFIX + t));
    const ours = new Set(ALL_CATS.map((l) => l.name).concat(OLD_NAMES));
    const isOurs = (n) => ours.has(n) || n.startsWith(TAG_PREFIX);
    if (getTagStore().hasNotes && open.length) wanted.push(HASNOTES.name);
    const my = ++catRun;
    const pass = (attempt) => item.categories.getAsync((r) => {
      if (!ok(r) || my !== catRun || !ctx || ctx.item !== item) return;
      const current = (r.value || []).map((c) => c.displayName).filter(isOurs);
      const toAdd = wanted.filter((n) => !current.includes(n));
      const toRemove = current.filter((n) => !wanted.includes(n));
      if (!toAdd.length && !toRemove.length) return;
      if (attempt > 2) return;
      // one change at a time: Outlook loses one of two overlapping category writes
      const addStep = () => { if (!toAdd.length) return verify(); ensureMasterCategories(toAdd, () => item.categories.addAsync(toAdd, verify)); };
      const verify = () => setTimeout(() => pass(attempt + 1), 1200);
      if (toRemove.length) item.categories.removeAsync(toRemove, addStep); else addStep();
    });
    pass(1);
  }
  let catRun = 0;
  function updateBanner() {
    const item = ctx && ctx.item;
    if (!item || !item.notificationMessages) return;
    const late = notes.filter(isLate);
    try {
      if (!late.length) { item.notificationMessages.removeAsync(BANNER_KEY, () => {}); return; }
      const over = late.filter((n) => dueState(n) === "overdue").length;
      const parts = [];
      if (over) parts.push(over + " overdue");
      if (late.length > over) parts.push((late.length - over) + " due today");
      let msg = "My Notes: " + parts.join(", ") + " – " + late[0].text.replace(/\s+/g, " ");
      if (msg.length > 150) msg = msg.slice(0, 147) + "…";
      item.notificationMessages.replaceAsync(BANNER_KEY, {
        type: Office.MailboxEnums.ItemNotificationMessageType.InformationalMessage,
        message: msg, icon: "Icon.16x16", persistent: false,
      }, () => {});
    } catch (e) { /* not supported here */ }
  }

  // ===================================================================
  // Notes: create, edit, done, delete, history
  // ===================================================================
  function saveNote() {
    const text = $("input").value.trim();
    if (!text) return;
    addTagFromInput();
    const now = Date.now();
    const due = statusOf(color).hex === INFO_HEX ? "" : $("due").value || "";
    const tags = draftTags.slice();
    const att = $("attSel") && !$("attRow").hidden ? $("attSel").value : "";
    registerTags(tags);
    const wasEditing = editingId;
    const saved = mutate(() => {
      if (editingId) {
        const n = notes.find((x) => x.id === editingId);
        if (!n) return;
        if (n.text !== text) n.hist = [{ t: n.text, u: n.updated }].concat(n.hist || []).slice(0, 3);
        const wasDone = isDone(n);
        n.text = text; n.due = due; n.tags = tags; n.att = att; n.updated = now;
        if (statusOf(color).hex !== statusOf(n.color).hex) {
          if (statusOf(color).hex === DONE_HEX && !wasDone) { n.prev = statusOf(n.color).hex; n.doneAt = now; }
          if (statusOf(color).hex !== DONE_HEX) { delete n.prev; delete n.doneAt; }
          n.since = statusOf(color).hex === WAIT_HEX ? now : undefined;
          n.color = color;
        }
      } else {
        const n = { id: newId(), text, color, due, tags, att, created: now, updated: now, hist: [] };
        if (statusOf(color).hex === DONE_HEX) n.doneAt = now;
        if (statusOf(color).hex === WAIT_HEX) n.since = now;
        notes.push(n);
      }
    }, wasEditing ? "Note updated" : "Note added");
    if (saved) { resetComposer(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }
  }
  function editNote(id) {
    const n = notes.find((x) => x.id === id);
    if (!n) return;
    editingId = id;
    $("input").value = n.text;
    $("due").value = n.due || "";
    draftTags = (n.tags || []).slice();
    setColor(n.color);
    renderTagComposer();
    renderAttachments(n.att);
    $("save").textContent = "Save changes";
    $("save").disabled = false;
    $("cancel").hidden = false;
    $("composer").classList.add("editing");
    $("input").focus();
    updateComposerState();
  }
  function toggleDone(id) {
    mutate(() => {
      const n = notes.find((x) => x.id === id);
      if (!n) return;
      if (isDone(n)) { n.color = n.prev && n.prev !== DONE_HEX ? n.prev : NOTE_HEX; delete n.prev; delete n.doneAt; if (isWait(n)) n.since = Date.now(); }
      else { n.prev = statusOf(n.color).hex; n.color = DONE_HEX; n.doneAt = Date.now(); }
      n.updated = Date.now();
    }, notes.find((x) => x.id === id && isDone(x)) ? "Note reopened" : "Marked as done");
  }
  async function deleteNote(id) {
    const yes = await confirmDialog("Delete this note?", "The note will be deleted permanently. This can't be undone.", "Delete");
    if (!yes) return;
    if (editingId === id) resetComposer();
    mutate(() => { notes = notes.filter((x) => x.id !== id); }, "Note deleted");
  }
  async function deleteDone() {
    const done = notes.filter(isDone);
    if (!done.length) return;
    const all = done.length === notes.length;
    const many = (k) => k + " note" + (k > 1 ? "s" : "");
    const yes = all
      ? await confirmDialog("Delete all notes?", "Are you sure you want to delete all " + many(notes.length) +
        " on this email? This can't be undone.", "Delete all")
      : await confirmDialog("Delete done notes?", "Are you sure you want to delete " + many(done.length) +
        " marked as done? Open notes are kept. This can't be undone.", "Delete");
    if (!yes) return;
    showDone = false;
    mutate(() => { notes = notes.filter((n) => !isDone(n)); }, all ? "All notes deleted" : "Done notes deleted");
  }
  function resetComposer() {
    editingId = null;
    $("input").value = "";
    $("due").value = "";
    draftTags = defaultTags();
    setColor(NOTE_HEX);
    renderTagComposer();
    renderAttachments("");
    $("save").textContent = "Add note";
    $("cancel").hidden = true;
    $("composer").classList.remove("editing");
    updateComposerState();
  }
  // Inserts "05/11/2026 - " at the cursor (Alt+D)
  function insertToday() {
    const ta = $("input");
    const d = new Date();
    let ins = pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear() + " - ";
    const start = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
    const end = ta.selectionEnd != null ? ta.selectionEnd : start;
    if (start > 0 && !/\s$/.test(ta.value.slice(0, start))) ins = " " + ins;
    ta.setRangeText(ins, start, end, "end");
    ta.focus();
    updateComposerState();
  }
  function updateComposerState() {
    const has = !!$("input").value.trim();
    $("save").disabled = !has || !ctx;
    $("tplSave").hidden = !has;
    $("composer").classList.toggle("open", has || !!editingId);
    document.querySelectorAll("#dueChips button").forEach((b) => b.setAttribute("aria-pressed", "false"));
  }

  // ----- status picker -----
  function buildStatusPicker() {
    const wrap = $("statusPick");
    STATUS.forEach((s) => {
      wrap.appendChild(h("button", { class: "st", "data-hex": s.hex, title: s.name.replace(/^\S+\s/, "") + " – " + s.tip + " (Alt+" + (STATUS.indexOf(s) + 1) + ")",
        style: "--c:" + s.hex, "aria-pressed": "false", onclick: () => setColor(s.hex) }, h("i", { style: "background:" + s.hex }), h("span", { text: s.short })));
    });
  }
  function setColor(c) {
    color = statusOf(c).hex;
    document.querySelectorAll("#statusPick .st").forEach((b) => b.setAttribute("aria-pressed", b.dataset.hex === color ? "true" : "false"));
    $("dueRow").classList.toggle("off", color === INFO_HEX);
    $("dueRow").title = color === INFO_HEX ? "Info notes have no due date" : "";
  }

  // ----- due date shortcuts -----
  function setDue(kind, btn) {
    let d;
    if (kind === "today") d = new Date(startOfToday());
    else if (kind === "sun") d = nextSunday();
    else d = addWorkdays(startOfToday(), parseInt(kind, 10));
    $("due").value = iso(d);
    document.querySelectorAll("#dueChips button").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
  }

  // ----- attachments -----
  function renderAttachments(selected) {
    const list = ctx ? ctx.attachments : [];
    $("attRow").hidden = !list.length;
    const sel = $("attSel");
    sel.innerHTML = "";
    sel.appendChild(h("option", { value: "", text: "Not about a specific file" }));
    list.forEach((nm) => sel.appendChild(h("option", { value: nm, text: nm })));
    if (selected && !list.includes(selected)) sel.appendChild(h("option", { value: selected, text: selected }));
    sel.value = selected || "";
  }

  // ===================================================================
  // Quick notes (templates)
  // ===================================================================
  function getTemplates() { const t = rsGet(TPL_KEY); return Array.isArray(t) ? t : DEFAULT_TEMPLATES.map((x) => Object.assign({}, x)); }
  function setTemplates(t) { rsSet(TPL_KEY, t); }
  const fillFrom = (text) => String(text).replace(/\{from\}/gi, person ? person.first : "…");
  function applyTemplate(t) {
    if (editingId) resetComposer();
    $("input").value = fillFrom(t.text);
    setColor(t.color);
    $("due").value = t.days != null ? iso(addWorkdays(startOfToday(), t.days)) : "";
    (t.tags || []).forEach((x) => { if (!draftTags.some((y) => lc(y) === lc(x))) draftTags.push(x); });
    renderTagComposer();
    updateComposerState();
    $("input").focus();
    $("input").setSelectionRange(t.text.length, t.text.length);
  }
  function saveAsTemplate() {
    const text = $("input").value.trim();
    if (!text) return;
    addTagFromInput();
    const due = $("due").value;
    const t = { id: newId(), text: text.slice(0, 120), color, tags: draftTags.slice(),
      days: due ? workdaysBetween(startOfToday(), dueTs(due)) : null };
    const list = getTemplates().filter((x) => lc(x.text) !== lc(t.text));
    list.push(t);
    setTemplates(list.slice(-12));
    renderQuick();
    toast("Saved as quick note");
  }
  function renderQuick() {
    const list = getTemplates();
    const row = $("quickRow");
    row.innerHTML = "";
    list.forEach((t) => {
      const st = statusOf(t.color);
      row.appendChild(h("button", { class: "quick", style: "--c:" + st.hex, title: t.text + (t.days != null ? " (due in " + t.days + " workdays)" : ""),
        onclick: () => applyTemplate(t) }, h("bdi", { text: fillFrom(t.text) })));
    });
    $("quickWrap").hidden = !ctx || !list.length;
    requestAnimationFrame(() => row.classList.toggle("fade", row.scrollWidth > row.clientWidth + 2));
    const panel = $("tplList");
    panel.innerHTML = "";
    if (!list.length) panel.appendChild(h("li", { class: "muted small", text: "No quick notes yet." }));
    list.forEach((t) => {
      const st = statusOf(t.color);
      panel.appendChild(h("li", { class: "tpl" },
        h("i", { class: "dot", style: "background:" + st.hex }),
        h("bdi", { class: "tpl-text", text: t.text }),
        h("span", { class: "muted small", text: t.days != null ? "+" + t.days + " wd" : "" }),
        iconBtn("trash", "Delete quick note", () => { setTemplates(getTemplates().filter((x) => x.id !== t.id)); renderQuick(); })));
    });
  }

  // ===================================================================
  // Thread: notes on other emails of the conversation, "reply received"
  // ===================================================================
  function threadEntries() {
    if (!ctx || !ctx.conv) return [];
    const key = currentKey();
    return allEntries().filter((e) => e.notes.length && e.v.cv === ctx.conv && e.key !== key && e.id !== (ctx.item.itemId || ""));
  }
  function detectReply() {
    replyCands = [];
    if (!ctx || ctx.compose || ctx.meeting || !ctx.conv) { renderReply(); return; }
    const me = lc((MB().userProfile || {}).emailAddress || "");
    const from = ctx.item.from || ctx.item.sender;
    if (from && me && lc(from.emailAddress || "") === me) { renderReply(); return; }
    const created = ctx.item.dateTimeCreated ? new Date(ctx.item.dateTimeCreated).getTime() : Date.now();
    const dism = rsGet(DISM_KEY) || [];
    threadEntries().forEach((e) => e.notes.forEach((n) => {
      if (statusOf(n.color).hex === WAIT_HEX && n.id && (n.updated || 0) < created && !dism.includes(n.id)) {
        replyCands.push({ e, n });
      }
    }));
    renderReply();
  }
  function markRemoteDone(c) {
    replyCands = replyCands.filter((x) => x !== c);
    remoteUpdate(c.e, c.n.id, { done: 1 }, "Marked as done");
  }
  // Change a note on any email. The open email is changed directly; others get the change
  // in the overview now and on the email itself the next time it is opened.
  function remoteUpdate(e, noteId, patch, msg) {
    const now = Date.now();
    const apply = (n) => {
      if (patch.due !== undefined) n.due = patch.due;
      if (patch.color && !isDone(n)) { n.color = patch.color; n.since = patch.color === WAIT_HEX ? now : undefined; }
      if (patch.done && !isDone(n)) { n.prev = statusOf(n.color).hex; n.color = DONE_HEX; n.doneAt = now; }
      if (patch.reopen && isDone(n)) { n.color = n.prev && n.prev !== DONE_HEX ? n.prev : NOTE_HEX; delete n.prev; delete n.doneAt; if (isWait(n)) n.since = now; }
      n.updated = now;
    };
    if (isLabelEntry(e)) {
      labelNoteChange(e, noteId, (n) => { apply(n); return n; }, msg);
    } else if (ctx && e.key === currentKey()) {
      mutate(() => { const n = notes.find((x) => x.id === noteId); if (n) apply(n); }, msg);
    } else {
      const idx = getIndex();
      const v = idx[e.key];
      if (v && v.n) { v.n.forEach((n) => { if (n.id === noteId) apply(n); }); v.u = now; setIndex(idx); }
      const pend = rsGet(PEND_KEY) || {};
      pend[noteId] = Object.assign({}, pend[noteId] || {}, patch, { at: now });
      rsSet(PEND_KEY, pend);
      toast(msg);
    }
    renderReply(); renderThread(); refreshBadges();
    if (tab === "today") renderToday();
    if (tab === "all") renderIndex();
    if (tab === "tag") renderTags();
    renderHandover();
  }
  const handOver = (e, n) => remoteUpdate(e, n.id, { color: WAIT_HEX }, "Moved to their court – waiting for a reply");
  const backToMe = (e, n) => remoteUpdate(e, n.id, { color: NOTE_HEX, due: n.due || iso(new Date(startOfToday())) }, "Back in your court");

  // ===================================================================
  // Requests in the email body
  // ===================================================================
  function latestMessage(t) {
    const cuts = [/^\s*From:\s.+$/m, /^\s*-{2,}\s*Original Message\s*-{2,}/mi, /^\s*On .{5,120}wrote:\s*$/m, /^\s*מאת:\s/m,
      /^\s*_{8,}\s*$/m, /^\s*Get Outlook for (Android|iOS)/mi, /^\s*Sent from my /mi, /^\s*De:\s.+$/m, /^\s*Enviado el /mi];
    let end = t.length;
    cuts.forEach((re) => { const m = re.exec(t); if (m && m.index > 0 && m.index < end) end = m.index; });
    return t.slice(0, end);
  }
  const JUNK = /^(hi|hello|hey|dear|good (morning|afternoon)|thanks|thank you|many thanks|best|regards|br|kind regards|best regards|cheers|שלום|היי|תודה)\b|EXTERNAL EMAIL|exercise caution|confidential|disclaimer|this (e-?mail|message) (was|is) (sent|intended)|unsubscribe|^\[?cid:|^https?:\/\//i;
  function requestScore(x) {
    let sc = 0;
    if (/\?/.test(x)) sc += 3;
    if (/\b(please|kindly|pls|plz)\b/i.test(x)) sc += 2;
    if (/\b(could|can|would|will) (you|u)\b/i.test(x)) sc += 2;
    if (/\b(let (us|me) know|we (would )?need|we require|is it possible|need your|waiting for your|awaiting your|appreciate if|grateful if)\b/i.test(x)) sc += 2;
    if (/\b(confirm|provide|send|advise|clarify|check|review|approve|update|share|answer|reply)\b/i.test(x)) sc += 1;
    if (/(בבקשה|אנא |נא ל|אפשר ל|תוכל|תוכלי|תוכלו|נבקש|אבקש|צריך ש|מבקש)/.test(x)) sc += 2;
    return sc;
  }
  const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  function dueHint(x) {
    const t = startOfToday(), d = new Date(t);
    const m = x.match(/\b(?:by|before|until|no later than)\s+(today|tomorrow|eod|eow|end of (?:the )?(?:day|week)|next week|sunday|monday|tuesday|wednesday|thursday|friday|saturday|(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?)/i);
    if (m) {
      const w = lc(m[1]);
      if (w === "today" || w === "eod" || w === "end of day" || w === "end of the day") return iso(d);
      if (w === "tomorrow") return iso(addWorkdays(t, 1));
      if (w === "next week") return iso(nextSunday());
      if (w === "eow" || /end of (the )?week/.test(w)) { const k = (4 - d.getDay() + 7) % 7; d.setDate(d.getDate() + k); return iso(d); }
      const wd = WEEKDAYS.indexOf(w);
      if (wd >= 0) { d.setDate(d.getDate() + ((wd - d.getDay() + 7) % 7)); return iso(d); }
      if (m[2]) {
        const day = parseInt(m[2], 10), mon = parseInt(m[3], 10) - 1;
        let yr = m[4] ? parseInt(m[4], 10) : d.getFullYear();
        if (yr < 100) yr += 2000;
        const dt = new Date(yr, mon, day);
        if (!isNaN(dt) && dt.getMonth() === mon) { if (!m[4] && dt.getTime() < t - 30 * DAY) dt.setFullYear(yr + 1); return iso(dt); }
      }
    }
    if (/\b(asap|as soon as possible|urgent(ly)?|immediately)\b/i.test(x)) return iso(new Date(t));
    return "";
  }
  const isUrgentText = (x) => /\b(asap|as soon as possible|urgent(ly)?|immediately|critical|aog)\b/i.test(x) || /דחוף/.test(x);
  function hashText(x) {
    let hh = 5381;
    const s0 = lc(x).replace(/\s+/g, " ").trim();
    for (let i = 0; i < s0.length; i++) hh = ((hh << 5) + hh + s0.charCodeAt(i)) >>> 0;
    return hh.toString(36);
  }
  function extractRequests(text) {
    const body = latestMessage(String(text || "").replace(/\r/g, ""));
    const out = [];
    body.split(/\n+/).forEach((line) => {
      line.replace(/\s+/g, " ").trim().split(/(?<=[.?!])\s+(?=[A-Z0-9\u0590-\u05FF"(])/).forEach((x) => {
        x = x.trim();
        if (x.length < 15 || x.length > 400 || JUNK.test(x)) return;
        const sc = requestScore(x);
        if (sc < 2) return;
        out.push({ text: x, score: sc, q: hashText(x), due: dueHint(x), urgent: isUrgentText(x) });
      });
    });
    const seen = new Set();
    return out.filter((r) => (seen.has(r.q) ? false : seen.add(r.q))).slice(0, 8);
  }
  const isTracked = (rq) => notes.some((n) => n.q === rq.q || (n.qs && n.qs.includes(rq.q)) || hashText(n.text) === rq.q);
  function hiddenReqs() { const d = rsGet(DISMQ_KEY); return d && typeof d === "object" ? d : {}; }
  function detectRequests() {
    requests = [];
    const item = ctx && ctx.item;
    if (!item || !item.body || !person) { renderRequests(); return; } // only emails from someone else
    const key = currentKey();
    try {
      item.body.getAsync(Office.CoercionType.Text, (r) => {
        if (!ok(r) || !ctx || ctx.item !== item) return;
        const hid = (hiddenReqs()[key] || []);
        requests = extractRequests(r.value).filter((x) => !hid.includes(x.q));
        renderRequests();
      });
    } catch (e) { renderRequests(); }
  }
  function hideRequest(rq) {
    const d = hiddenReqs(), key = currentKey();
    d[key] = (d[key] || []).concat([rq.q]).slice(-30);
    const keys = Object.keys(d);
    if (keys.length > 60) keys.slice(0, keys.length - 60).forEach((k) => delete d[k]);
    rsSet(DISMQ_KEY, d);
    requests = requests.filter((x) => x.q !== rq.q);
    renderRequests();
  }
  // Requests found in the email: a short checklist. Pick what is really a request, then add them to your court in one go.
  let reqOpen = false, reqPick = {}, reqKeyShown = null;
  function renderRequests() {
    if (tab === "tag") safely("hereBar", renderHereBar);
    const box = $("reqBox");
    const pending = requests.filter((r) => !isTracked(r));
    const added = requests.length - pending.length;
    box.hidden = !requests.length;
    if (!requests.length) return;
    const key = currentKey();
    if (reqKeyShown !== key) { reqKeyShown = key; reqOpen = false; reqPick = {}; }
    pending.forEach((r) => { if (reqPick[r.q] === undefined) reqPick[r.q] = true; });
    const who = person ? person.first : "";
    box.classList.toggle("all-done", !pending.length);
    box.classList.toggle("open", reqOpen && pending.length > 0);
    const head = $("reqHead");
    head.innerHTML = "";
    if (!pending.length) {
      head.appendChild(h("span", { class: "req-sum done", html: svg("check", 13) + "<span>" + esc(pl(added, "request") + (who ? " from " + who : "") + " in your court") + "</span>" }));
      $("reqList").innerHTML = ""; $("reqFoot").hidden = true;
      return;
    }
    head.appendChild(h("button", { class: "req-sum", "aria-expanded": reqOpen ? "true" : "false", onclick: () => { reqOpen = !reqOpen; renderRequests(); } },
      h("span", { class: "req-chev", html: svg(reqOpen ? "chevD" : "chevR", 12) }),
      h("span", { class: "req-what", text: pl(pending.length, "request") + (who ? " from " + who : " in this email") }),
      added ? h("span", { class: "req-added", text: added + " added" }) : null,
      pending.some((r) => r.urgent) ? h("span", { class: "due overdue", text: "Urgent" }) : null));
    if (!reqOpen) {
      head.appendChild(h("button", { class: "btn sm primary req-quick", onclick: () => addPicked(pending), text: pending.length === 1 ? "Add to my court" : "Add all" }));
      $("reqList").innerHTML = ""; $("reqFoot").hidden = true;
      return;
    }
    const list = $("reqList");
    list.innerHTML = "";
    pending.forEach((rq) => {
      const id = "rq_" + rq.q;
      list.appendChild(h("li", { class: "req" + (reqPick[rq.q] ? "" : " off") },
        h("input", { type: "checkbox", id, checked: reqPick[rq.q] ? "checked" : null, onchange: (e) => { reqPick[rq.q] = e.target.checked; renderRequests(); } }),
        h("label", { for: id, class: "req-text", dir: "auto", title: rq.text, text: rq.text }),
        h("span", { class: "req-meta" },
          rq.urgent ? h("span", { class: "due overdue", text: "Urgent" }) : null,
          rq.due ? h("span", { class: "due soon", html: svg("clock", 11) + "<span>" + esc(dueTs(rq.due) === startOfToday() ? "Today" : "By " + fmtShort(dueTs(rq.due))) + "</span>" }) : null)));
    });
    const n = pending.filter((r) => reqPick[r.q]).length;
    $("reqFoot").hidden = false;
    $("reqAdd").disabled = !n;
    $("reqAdd").textContent = n ? (n === 1 ? "Add 1 to my court" : "Add " + n + " to my court") : "Pick what to add";
    $("reqOne").hidden = n < 2;
    $("reqIgnore").textContent = n === pending.length ? "Not requests" : "Ignore the rest";
  }
  function addPicked(list, asOne) {
    if (!list.length) return;
    const now = Date.now(), who = person ? person.first : "";
    const urgent = list.some((r) => r.urgent);
    const due = list.map((r) => r.due).filter(Boolean).sort()[0] || "";
    registerTags([]);
    const ok2 = mutate(() => {
      if (asOne) {
        notes.push({ id: newId(), text: list.map((r) => "• " + r.text.slice(0, 200)).join("\n").slice(0, 600), color: urgent ? URGENT_HEX : NOTE_HEX, due, tags: [], att: "",
          who, q: list[0].q, qs: list.map((r) => r.q), created: now, updated: now, hist: [] });
      } else {
        list.forEach((rq, i) => notes.push({ id: newId() + (i ? i : ""), text: rq.text.slice(0, 300), color: rq.urgent ? URGENT_HEX : NOTE_HEX, due: rq.due || "",
          tags: [], att: "", who, q: rq.q, created: now, updated: now, hist: [] }));
      }
    }, (asOne || list.length === 1 ? "Added to your court" : list.length + " added to your court") + (who ? " – asked by " + who : ""));
    if (ok2) { reqOpen = false; renderRequests(); }
  }

  // ===================================================================
  // Auto-label: put an email in a label's dossier when its subject has the document number
  // ===================================================================
  // ...and when an earlier email in the same conversation has a label, replies get it too.
  function autoLabel() {
    const st = getTagStore();
    if (!st.autoLabel || !props) return;
    const add = [], why = [];
    const take = (t, reason) => {
      if (t && !emailTags.some((x) => lc(x) === lc(t)) && !lblOff.some((x) => lc(x) === lc(t)) && !add.some((x) => lc(x) === lc(t))) { add.push(t); why.push(reason); }
    };
    const src = (subject || "") + " " + ctx.attachments.join(" ");
    const names = allTagNames();
    refsOf(src, parsePrefixes((prefsCache || getPrefs()).prefixes)).forEach((r) => take(names.find((x) => lc(x) === lc(r)), "subject"));
    threadLabels().forEach((t) => take(t, "thread"));
    if (!add.length) return;
    changeEmailTags(() => { add.forEach((t) => emailTags.push(t)); },
      "Added to " + add.join(", ") + (why.every((w) => w === "thread") ? " – same thread" : ""));
  }
  // labels already on other emails of this conversation (email labels and note labels)
  function threadLabels() {
    if (!ctx || !ctx.conv) return [];
    const key = currentKey(), out = [];
    allEntries().forEach((e) => { if (e.v.cv === ctx.conv && e.key !== key) e.tags.forEach((t) => { if (!out.some((x) => lc(x) === lc(t))) out.push(t); }); });
    return out;
  }
  // Was this email just opened from a list inside My Notes? Then show the email itself, not its label.
  function openedFromAddin() {
    const ls = localStore();
    if (!ls || !ctx) return false;
    try {
      const x = JSON.parse(ls.getItem("myNotesOpened") || "null");
      if (!x || Date.now() - x.at > 60000) return false;
      const e = getIndex()[currentKey()];
      if (x.id === ctx.item.itemId || (e && e.id === x.id)) { ls.removeItem("myNotesOpened"); return true; }
    } catch (e) { /* ignore */ }
    return false;
  }
  // Opening an email shows its label: one label → that label; several → the one that needs you most, with a switcher; none → the email.
  let hereLabels = [];
  function followOpenedEmail(labels, fromPopout, force) {
    const st = getTagStore();
    hereLabels = (labels || []).slice();
    if (!force && st.jump === false) return;
    if (!force && tab === "tag" && openTagName && labelPinned) { safely("hereBar", renderHereBar); return; } // you're working on a label
    if (editingId || (!fromPopout && $("input") && $("input").value.trim())) return; // don't pull you away from typing
    if (!hereLabels.length) { if (!POPOUT && tab === "tag") switchTab("item"); else if (POPOUT) renderTags(); return; }
    const stats = tagStats().filter((x) => hereLabels.some((l) => lc(l) === lc(x.name)));
    stats.sort((a, b) => b.late - a.late || b.mine - a.mine || b.open - a.open || Math.max(b.u, b.r) - Math.max(a.u, a.r));
    const pick = stats.length ? stats[0].name : hereLabels[0];
    switchTab("tag");
    openTag(pick, true);
  }
  function renderHereBar() {
    const bar = $("hereBar");
    if (!bar) return;
    const cur = POPOUT ? (popCur && popCur.labels) || [] : ctx && !ctx.compose ? unionTags(emailTags, notes.flatMap((n) => n.tags)) : [];
    const show = cur.some((l) => openTagName && lc(l) === lc(openTagName));
    const curSubj = POPOUT ? popCur && popCur.s : ctx && !ctx.compose ? subject : "";
    if (!show && curSubj && labelPinned) {
      // you stayed on your label; say which email is open in Outlook, and where it belongs
      bar.hidden = false; bar.innerHTML = ""; bar.classList.add("other");
      bar.appendChild(h("span", { class: "here-k", text: "Open in Outlook:" }));
      bar.appendChild(h("bdi", { class: "here-subj", text: curSubj }));
      cur.slice(0, 3).forEach((l) => bar.appendChild(h("button", { class: "here-chip", title: "Go to " + l, onclick: () => openTag(l, true) }, tagChip(l))));
      if (!POPOUT && !cur.length) bar.appendChild(h("span", { class: "muted small", text: "no label" }));
      return;
    }
    bar.classList.remove("other");
    bar.hidden = !show;
    if (!show) return;
    bar.innerHTML = "";
    bar.appendChild(h("span", { class: "here-k", text: cur.length > 1 ? "This email is in:" : "This email is in this label" }));
    if (cur.length > 1) cur.forEach((l) => bar.appendChild(h("button", { class: "here-chip" + (lc(l) === lc(openTagName) ? " on" : ""), "aria-pressed": lc(l) === lc(openTagName) ? "true" : "false",
      onclick: () => openTag(l, true) }, tagChip(l))));
    if (!POPOUT) {
      const reqs = (requests || []).filter((r) => !isTracked(r)).length;
      bar.appendChild(h("button", { class: "linkbtn here-notes", onclick: () => switchTab("item"),
        text: reqs ? (reqs === 1 ? "1 request on this email" : reqs + " requests on this email") : notes.length ? "Notes on this email (" + notes.length + ")" : "This email" }));
    }
  }
  // the newest email we know of in an email's conversation (the email itself when it is the newest)
  // can Outlook open this entry? (not a note on a label, not your reply recorded at Send before its sent copy was seen)
  const openable = (e) => !!(e && e.id && !e.v.draft && !isLabelEntry(e));
  function latestInThread(e) {
    if (!e || !e.v.cv || isLabelEntry(e)) return e;
    let best = openable(e) ? e : null;
    allEntries().forEach((x) => { if (x.v.cv === e.v.cv && openable(x) && (!best || (x.v.r || 0) > (best.v.r || 0))) best = x; });
    return best || e;
  }
  // A new email or reply you write: when its subject names a label's number (CDF 938), the email joins that label
  let subjWatch = 0;
  function watchComposeSubject(item) {
    clearInterval(subjWatch);
    let last = null;
    subjWatch = setInterval(() => {
      if (!ctx || ctx.item !== item || !ctx.compose) { clearInterval(subjWatch); return; }
      try {
        item.subject.getAsync((r) => {
          if (!ok(r) || !ctx || ctx.item !== item) return;
          const sj = r.value || "";
          if (sj === last) return;
          last = sj;
          if (sj !== subject) { subject = sj; safely("hdr", renderHeader); }
          if (props) safely("composeLabel", composeSubjectLabels);
        });
      } catch (e) { clearInterval(subjWatch); }
    }, 3000);
  }
  function composeSubjectLabels() {
    const st = getTagStore();
    if (!st.autoLabel || !props || !ctx || !ctx.compose) return;
    const names = allTagNames();
    const add = [];
    refsOf(subject || "", parsePrefixes((prefsCache || getPrefs()).prefixes)).forEach((r) => {
      const t = names.find((x) => lc(x) === lc(r));
      if (t && !emailTags.some((x) => lc(x) === lc(t)) && !lblOff.some((x) => lc(x) === lc(t)) && !add.includes(t)) add.push(t);
    });
    if (add.length) changeEmailTags(() => { add.forEach((t) => emailTags.push(t)); }, "This email is in " + add.join(", "));
  }
  // Writing a reply in a labelled conversation: the reply gets the same labels, so the label follows your answer too.
  function replyLabels() {
    const st = getTagStore();
    if (!st.autoLabel || !props || !ctx.conv) return;
    const add = threadLabels().filter((t) => !emailTags.some((x) => lc(x) === lc(t)) && !lblOff.some((x) => lc(x) === lc(t)));
    if (!add.length) return;
    changeEmailTags(() => { add.forEach((t) => emailTags.push(t)); }, "Your reply is in " + add.join(", "));
  }
  function openEntry(e) {
    if (isLabelEntry(e)) { switchTab("tag"); return openTag((e.v.lb || [e.v.s])[0]); }
    if (openable(e)) return openEmail(e.id);
    // your reply: open the conversation it belongs to (Outlook shows your reply in it)
    const others = allEntries().filter((x) => x.v.cv && x.v.cv === e.v.cv && openable(x)).sort((a, b) => (b.v.r || 0) - (a.v.r || 0));
    if (others.length) return openEmail(others[0].id);
    // a new email you sent, not opened since: its copy is in Sent Items; copy its subject to find it there
    copyPlain('"' + String(e.v.s || "").replace(/"/g, "") + '"');
    toast("Your email is in Sent Items – its subject is copied for Outlook's search");
  }
  function openLatest(e) {
    if (isLabelEntry(e)) return openEntry(e);
    const l = latestInThread(e);
    openEmail(l.id);
    if (l !== e) toast("Opened the latest email in this thread");
  }

  // ===================================================================
  // Writing a reply: hand over the items that are in your court
  // ===================================================================
  function renderHandover() {
    const box = $("handBox");
    if (!ctx || !ctx.compose || ctx.meeting || !ctx.conv) { box.hidden = true; return; }
    const items = [];
    allEntries().forEach((e) => { if (e.v.cv === ctx.conv && e.key !== currentKey()) e.notes.forEach((n) => { if (n.id && court(n) === "mine") items.push({ e, n }); }); });
    box.hidden = !items.length;
    if (!items.length) return;
    $("handTitle").textContent = "Your court in this thread: " + pl(items.length, "item");
    const list = $("handList");
    list.innerHTML = "";
    items.forEach(({ e, n }) => list.appendChild(h("li", { class: "req" },
      h("div", { class: "req-text", dir: "auto", text: n.text }),
      h("div", { class: "req-meta" },
        dueState(n) ? h("span", { class: "due " + dueState(n), text: dueText(n) }) : null,
        h("span", { class: "req-btns" },
          h("button", { class: "linkbtn small", text: "Done", onclick: () => remoteUpdate(e, n.id, { done: 1 }, "Marked as done") }),
          h("button", { class: "btn sm primary", html: svg("send", 12) + "<span>Hand over</span>", title: "I'm answering this – wait for their reply", onclick: () => handOver(e, n) }))))));
    $("handInsert").onclick = () => insertHtml(notesHtml(items.map((x) => x.n)), "Items inserted into the reply");
    $("handAll").onclick = () => items.forEach(({ e, n }) => handOver(e, n));
  }
  function snoozeMenu(anchor, current, onPick) {
    const t = startOfToday();
    const items = [
      ["Today", iso(new Date(t))], ["Next workday", iso(addWorkdays(t, 1))], ["In 3 workdays", iso(addWorkdays(t, 3))],
      ["In 5 workdays", iso(addWorkdays(t, 5))], ["Next Sunday", iso(nextSunday())],
    ];
    popover(anchor, items.map(([label, v]) => ({ label, hint: fmtShort(dueTs(v)), active: v === current, onClick: () => onPick(v) }))
      .concat(current ? [{ label: "Remove due date", danger: true, onClick: () => onPick("") }] : []));
  }
  let popEl = null;
  function closePopover() { if (popEl) { popEl.remove(); popEl = null; document.removeEventListener("mousedown", onPopDown, true); } }
  function onPopDown(e) { if (popEl && !popEl.contains(e.target)) closePopover(); }
  function popover(anchor, items) {
    closePopover();
    const pop = h("div", { class: "pop", role: "menu" });
    items.forEach((it) => pop.appendChild(h("button", { class: "pop-item" + (it.active ? " active" : "") + (it.danger ? " danger" : ""), role: "menuitem",
      onclick: () => { closePopover(); it.onClick(); } }, h("span", { text: it.label }), it.hint ? h("span", { class: "pop-hint", text: it.hint }) : null)));
    document.body.appendChild(pop);
    const r = anchor.getBoundingClientRect();
    const w = pop.offsetWidth, hgt = pop.offsetHeight;
    let left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8);
    let top = r.bottom + 4;
    if (top + hgt > window.innerHeight - 8) top = Math.max(8, r.top - hgt - 4);
    pop.style.left = left + window.scrollX + "px";
    pop.style.top = top + window.scrollY + "px";
    popEl = pop;
    setTimeout(() => document.addEventListener("mousedown", onPopDown, true), 0);
    const first = pop.querySelector("button");
    if (first) first.focus();
  }
  function dismissReply() {
    const dism = (rsGet(DISM_KEY) || []).concat(replyCands.map((c) => c.n.id)).slice(-200);
    rsSet(DISM_KEY, dism);
    replyCands = [];
    renderReply();
  }
  // Outlook opens an email by its id. The id changes when the email is moved to another folder, so when it
  // fails we try the id's other format, and then help you find the email: its subject is copied for Outlook's search.
  function idVariants(id) {
    const out = [id];
    safely("idfmt", () => {
      const mb = MB(), RV = Office.MailboxEnums && Office.MailboxEnums.RestVersion;
      if (!RV) return;
      if (/[+/]/.test(id) && mb.convertToRestId) out.push(mb.convertToRestId(id, RV.v2_0));
      else if (/[-_]/.test(id) && mb.convertToEwsId) out.push(mb.convertToEwsId(id, RV.v2_0));
    });
    return out.filter((x, i) => x && out.indexOf(x) === i);
  }
  // An email moved to another folder gets a new id: whenever it is opened, the overview learns the new one.
  function refreshStoredId() {
    if (!ctx || ctx.compose || POPOUT) return;
    const key = ctx.item.internetMessageId, id = ctx.item.itemId;
    if (!key || !id) return;
    const idx = getIndex();
    if (idx[key] && idx[key].id !== id) { idx[key].id = id; setIndex(idx); }
  }

  // ----- search the whole mailbox through Microsoft Graph (optional; needs an app registration) -----
  let msalApp = null, msalFor = "";
  function loadScript(src) {
    return new Promise((res, rej) => { const sc = document.createElement("script"); sc.src = src; sc.onload = res; sc.onerror = () => rej(new Error("Couldn't load " + src)); document.head.appendChild(sc); });
  }
  async function graphToken(interactive) {
    const cid = (getTagStore().graphId || "").trim();
    if (!cid) throw new Error("not set up");
    if (!window.msal) await loadScript("msal-browser.min.js");
    if (!msalApp || msalFor !== cid) {
      msalApp = await window.msal.createNestablePublicClientApplication({ auth: { clientId: cid, authority: "https://login.microsoftonline.com/common" } });
      msalFor = cid;
    }
    const req = { scopes: ["Mail.Read"] };
    try { return (await msalApp.acquireTokenSilent(req)).accessToken; }
    catch (e) { if (!interactive) throw e; return (await msalApp.acquireTokenPopup(req)).accessToken; }
  }
  async function graphFindId(imid, interactive) {
    const tok = await graphToken(interactive);
    const q = "https://graph.microsoft.com/v1.0/me/messages?$select=id,subject&$top=2&$filter=" + encodeURIComponent("internetMessageId eq '" + String(imid).replace(/'/g, "''") + "'");
    const r = await fetch(q, { headers: { Authorization: "Bearer " + tok } });
    if (!r.ok) throw new Error("Microsoft 365 answered " + r.status);
    const j = await r.json();
    const m = j.value && j.value[0];
    if (!m) return null;
    const RV = Office.MailboxEnums && Office.MailboxEnums.RestVersion;
    return MB().convertToEwsId && RV ? MB().convertToEwsId(m.id, RV.v2_0) : m.id;
  }
  function entryById(id) {
    const idx = getIndex();
    const k = Object.keys(idx).find((x) => idx[x].id === id);
    return k ? { key: k, v: idx[k] } : null;
  }
  function openEmail(id, done) {
    if (!id) { if (done) done(false, "no email to open"); return; }
    if (POPOUT) { popOpen(id); return; }
    safely("openedFlag", () => { const ls = localStore(); if (ls) ls.setItem("myNotesOpened", JSON.stringify({ id, at: Date.now() })); });
    const mb = MB();
    const lost = (why) => {
      const e = entryById(id);
      // same conversation, another email that opens: Outlook shows the whole thread, this email included
      const sib = e && e.v.cv ? allEntries().filter((x) => x.v.cv === e.v.cv && x.key !== e.key && openable(x)).sort((a, b) => (b.v.r || 0) - (a.v.r || 0)) : [];
      if (sib.length && !lost.triedSib) {
        lost.triedSib = true;
        return idVariants(sib[0].id).reduceRight((nxt, sid) => () => mb.displayMessageFormAsync(sid, (r) => (ok(r) ? done && done(true) : nxt())), () => lostFinal(why, e))();
      }
      lostFinal(why, e);
    };
    const lostFinal = (why, e) => {
      const subj = e && e.v.s ? e.v.s : "";
      const manual = () => {
        const q = subj ? '"' + subj.replace(/"/g, "") + '"' : "";
        const msg = (subj
          ? "Outlook didn't open this email. Its subject is copied – paste it in Outlook's search; once you open it, My Notes remembers it and opens it next time."
          : "Outlook didn't open this email.") + (why ? " Outlook said: “" + String(why).slice(0, 160) + "”." : "");
        if (q) copyPlain(q);
        if (done) done(false, subj ? "it was probably moved – its subject is copied, paste it in Outlook's search" : why);
        else dialog({ title: "Email not found", text: msg, ok: "OK", alert: true });
      };
      // with mailbox search set up: find it in any folder by its permanent Internet message id
      if (e && e.key && e.key.charAt(0) === "<" && getTagStore().graphId) {
        if (!done) toast("Looking for the email in all folders…");
        graphFindId(e.key, true).then((nid) => {
          if (!nid) return manual();
          const idx = getIndex(); if (idx[e.key]) { idx[e.key].id = nid; setIndex(idx); }
          mb.displayMessageFormAsync(nid, (r) => (ok(r) ? done && done(true) : manual()));
        }).catch(() => manual());
        return;
      }
      manual();
    };
    if (!mb.displayMessageFormAsync) {
      try { mb.displayMessageForm(id); if (done) done(true); } catch (e) { lost(e && e.message); }
      return;
    }
    const tries = idVariants(id);
    const next = (i, why) => {
      if (i >= tries.length) return lost(why);
      try { mb.displayMessageFormAsync(tries[i], (r) => (ok(r) ? done && done(true) : next(i + 1, r.error && r.error.message))); }
      catch (e) { next(i + 1, e && e.message); }
    };
    next(0);
  }

  // ===================================================================
  // Calendar reminder, reply/insert with notes
  // ===================================================================
  function addToCalendar(n) {
    if (!n.due) return;
    const start = new Date(dueTs(n.due)); start.setHours(9, 0, 0, 0);
    const end = new Date(start.getTime() + 15 * 60000);
    const link = ctx && !ctx.compose ? messageLink(ctx.item.itemId) : "";
    try {
      MB().displayNewAppointmentForm({
        requiredAttendees: [], optionalAttendees: [], location: "", resources: [],
        start, end, subject: "⏰ " + n.text.replace(/\s+/g, " ").slice(0, 90),
        body: n.text + "\n\n" + (ctx.meeting ? "Meeting: " : "Email: ") + subject + (link ? "\n" + link : ""),
      });
    } catch (e) { toast("Calendar isn't available here. Try Outlook on the desktop or the web."); }
  }
  function notesHtml(list) {
    return '<div style="font-family:Segoe UI,Arial,sans-serif;font-size:14px">' +
      list.map((n) => '<p dir="' + dirOf(n.text) + '" style="margin:0 0 6px">• ' + esc(n.text).replace(/\n/g, "<br>") + "</p>").join("") +
      "</div><p></p>";
  }
  function replyWithNotes(all) {
    const open = notes.filter((n) => !isDone(n));
    if (!open.length) return toast("There are no open notes to add");
    const opts = { htmlBody: notesHtml(open) };
    try { all ? ctx.item.displayReplyAllForm(opts) : ctx.item.displayReplyForm(opts); }
    catch (e) { toast("Couldn't open a reply here"); }
  }
  function insertHtml(html, msg) {
    try {
      ctx.item.body.setSelectedDataAsync(html, { coercionType: Office.CoercionType.Html }, (r) => {
        toast(ok(r) ? msg : "Couldn't insert. Click inside the body first.");
      });
    } catch (e) { toast("Couldn't insert here"); }
  }

  // ===================================================================
  // Labels
  // ===================================================================
  function getTagStore() {
    let st = rsGet(TAGS_KEY);
    if (!st || typeof st !== "object" || Array.isArray(st)) st = {};
    ["names", "removed"].forEach((k) => { if (k in st && !Array.isArray(st[k])) delete st[k]; });
    ["renamed", "stages", "gcc"].forEach((k) => { if (k in st && (!st[k] || typeof st[k] !== "object")) delete st[k]; });
    return Object.assign({ names: [], renamed: {}, removed: [], cats: true, hasNotes: true, stages: {}, byStage: false, autoLabel: true, sort: "attention", sortDir: "", rail: true, jump: true }, st || {});
  }
  const stageOf = (name, st) => { const k = Object.keys((st || getTagStore()).stages).find((x) => lc(x) === lc(name)); return k ? STAGES.find((g) => g.id === (st || getTagStore()).stages[k]) || null : null; };
  function setStage(name, id) {
    const st = getTagStore();
    Object.keys(st.stages).forEach((k) => { if (lc(k) === lc(name)) delete st.stages[k]; });
    if (id) st.stages[name] = id;
    saveTagStore(st);
  }
  function saveTagStore(st) { rsSet(TAGS_KEY, st); }
  function cleanTag(s) { return String(s || "").replace(/[,;]/g, " ").replace(/\s+/g, " ").trim().slice(0, TAG_MAX); }
  function resolveTag(name, st) {
    let cur = name;
    for (let i = 0; i < 10; i++) {
      const k = Object.keys(st.renamed).find((x) => lc(x) === lc(cur));
      if (!k) break;
      cur = st.renamed[k];
    }
    if (st.removed.some((r) => lc(r) === lc(cur))) return null;
    return st.names.find((x) => lc(x) === lc(cur)) || cur;
  }
  function normTags(arr, st) {
    const out = [];
    (arr || []).forEach((t) => { const r = resolveTag(t, st); if (r && !out.some((x) => lc(x) === lc(r))) out.push(r); });
    return out;
  }
  function unionTags(a, b) {
    const out = [];
    [].concat(a || [], b || []).forEach((t) => { if (!out.some((x) => lc(x) === lc(t))) out.push(t); });
    return out;
  }
  function normaliseNoteTags() {
    const st = getTagStore();
    let changed = false;
    if (emailTags.length) {
      const t = normTags(emailTags, st);
      if (JSON.stringify(t) !== JSON.stringify(emailTags)) { emailTags = t; changed = true; }
    }
    notes.forEach((n) => {
      if (!n.tags || !n.tags.length) return;
      const t = normTags(n.tags, st);
      if (JSON.stringify(t) !== JSON.stringify(n.tags)) { n.tags = t; changed = true; }
    });
    return changed;
  }
  function registerTags(tags) {
    if (!tags.length) return;
    const st = getTagStore();
    let changed = false;
    tags.forEach((t) => {
      if (!st.names.some((x) => lc(x) === lc(t))) { st.names.push(t); changed = true; }
      Object.keys(st.renamed).forEach((k) => { if (lc(k) === lc(t)) { delete st.renamed[k]; changed = true; } });
      const before = st.removed.length;
      st.removed = st.removed.filter((r) => lc(r) !== lc(t));
      if (st.removed.length !== before) changed = true;
    });
    if (changed) saveTagStore(st);
  }
  function allTagNames() {
    const st = getTagStore();
    const out = normTags(st.names, st);
    allEntries().forEach((e) => e.tags.forEach((t) => { if (!out.some((x) => lc(x) === lc(t))) out.push(t); }));
    notes.forEach((n) => normTags(n.tags || [], st).forEach((t) => { if (!out.some((x) => lc(x) === lc(t))) out.push(t); }));
    normTags(emailTags, st).forEach((t) => { if (!out.some((x) => lc(x) === lc(t))) out.push(t); });
    return out.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }
  function tagPalette(name) {
    let x = 0;
    for (const ch of lc(name)) x = (x * 31 + ch.codePointAt(0)) >>> 0;
    return TAG_PALETTE[x % TAG_PALETTE.length];
  }
  function tagChip(name, onClick, onRemove) {
    const el = h(onClick ? "button" : "span", { class: "tag-chip", style: "--t:" + tagPalette(name)[1],
      title: onClick ? "Show all notes with this label" : null, onclick: onClick || null },
      h("span", { class: "tg", html: svg("tag", 11) }), h("bdi", { text: name }));
    if (onRemove) {
      el.appendChild(h("button", { class: "tag-x", title: "Remove label", "aria-label": "Remove label " + name, text: "×",
        onclick: (e) => { e.stopPropagation(); onRemove(); } }));
    }
    return el;
  }
  function defaultTags() {
    const last = notes.slice().sort((a, b) => b.updated - a.updated)[0];
    return last && last.tags ? last.tags.slice() : [];
  }
  function addTag(raw) {
    const t0 = cleanTag(raw);
    if (!t0) return;
    const t = allTagNames().find((x) => lc(x) === lc(t0)) || t0;
    if (!draftTags.some((x) => lc(x) === lc(t))) draftTags.push(t);
    renderTagComposer();
  }
  function addTagFromInput() { const v = $("tagInput").value; $("tagInput").value = ""; if (v.trim()) addTag(v); }
  function renderTagComposer() {
    const wrap = $("tagChips");
    wrap.innerHTML = "";
    draftTags.forEach((t) => wrap.appendChild(tagChip(t, null, () => { draftTags = draftTags.filter((x) => x !== t); renderTagComposer(); })));
    const dl = $("tagOptions");
    dl.innerHTML = "";
    allTagNames().filter((t) => !draftTags.some((x) => lc(x) === lc(t))).forEach((t) => dl.appendChild(h("option", { value: t })));
    renderEmailTags();
  }

  // ----- labels on the email itself -----
  function renderEmailTags() {
    const row = $("elRow");
    row.hidden = !ctx;
    if (!ctx) return;
    const wrap = $("elChips");
    wrap.innerHTML = "";
    emailTags.forEach((t) => wrap.appendChild(tagChip(t, () => { switchTab("tag"); openTag(t); }, () => removeEmailTag(t))));
    $("elInput").placeholder = emailTags.length ? "Add label" : "Label this " + (ctx.meeting ? "meeting" : "email");
    const dl = $("elOptions");
    dl.innerHTML = "";
    allTagNames().filter((t) => !emailTags.some((x) => lc(x) === lc(t))).forEach((t) => dl.appendChild(h("option", { value: t })));
    // suggestions from document numbers in the subject and file names
    const sug = $("elSuggest");
    sug.innerHTML = "";
    const src = (subject || "") + " " + ctx.attachments.join(" ");
    const live = $("sumPrefixes") && $("sumPrefixes").value.trim();
    const refs = refsOf(src, parsePrefixes(live || (prefsCache || getPrefs()).prefixes)).filter((r) => !emailTags.some((x) => lc(x) === lc(r)));
    refs.slice(0, 4).forEach((r) => sug.appendChild(h("button", { class: "tag-sug", title: "Label this email " + r,
      onclick: () => addEmailTag(r) }, h("span", { html: svg("plus", 10) }), h("bdi", { text: r }))));
    if (person && !emailTags.some((x) => lc(x) === lc(person.name))) {
      sug.appendChild(h("button", { class: "tag-sug person", title: "Label this email with the " + (ctx.compose ? "recipient" : "sender") + "'s name, to see everything open with " + person.first,
        onclick: () => addEmailTag(person.name) }, h("span", { html: svg("user", 10) }), h("bdi", { text: person.name })));
    }
    sug.hidden = !sug.childElementCount;
  }
  function changeEmailTags(fn, msg) {
    if (!props) return;
    const snap = emailTags.slice(), snapAt = lblAt;
    fn();
    lblAt = Date.now();
    persist(msg, () => { emailTags = snap; lblAt = snapAt; });
    renderEmailTags();
    renderTagComposer();
  }
  function addEmailTag(raw) {
    const t0 = cleanTag(raw);
    if (!t0) return;
    const t = allTagNames().find((x) => lc(x) === lc(t0)) || t0;
    if (emailTags.some((x) => lc(x) === lc(t))) return;
    registerTags([t]);
    changeEmailTags(() => { emailTags.push(t); lblOff = lblOff.filter((x) => lc(x) !== lc(t)); }, "Label added");
  }
  function removeEmailTag(t) {
    changeEmailTags(() => {
      emailTags = emailTags.filter((x) => x !== t);
      if (!lblOff.some((x) => lc(x) === lc(t))) lblOff.push(t);
    }, "Label removed");
  }
  function addEmailTagFromInput() { const v = $("elInput").value; $("elInput").value = ""; if (v.trim()) addEmailTag(v); }

  // ----- Labels tab -----
  function tagStats() {
    const map = new Map();
    allTagNames().forEach((t) => map.set(lc(t), { name: t, notes: 0, open: 0, late: 0, overdue: 0, urgent: 0, mine: 0, theirs: 0, done: 0,
      maxWait: 0, nextDue: 0, first: 0, mails: new Set(), u: 0, r: 0 }));
    allEntries().forEach((e) => e.tags.forEach((t) => {
      const s = map.get(lc(t));
      if (!s) return;
      if (!isLabelEntry(e)) s.mails.add(e.key);
      s.u = Math.max(s.u, e.v.u || 0); s.r = Math.max(s.r, e.v.r || 0);
      const start = e.v.r || 0;
      if (start && (!s.first || start < s.first)) s.first = start;
      notesWithTag(e, t).forEach((n) => {
        s.notes++;
        const c0 = n.created || n.updated || 0;
        if (c0 && (!s.first || c0 < s.first)) s.first = c0;
        if (isDone(n)) { s.done++; return; }
        if (isInfo(n)) return;
        s.open++;
        if (court(n) === "mine") s.mine++; else s.theirs++;
        if (isLate(n)) s.late++;
        if (dueState(n) === "overdue") s.overdue++;
        if (statusOf(n.color).hex === URGENT_HEX) s.urgent++;
        if (n.due && (!s.nextDue || dueTs(n.due) < s.nextDue)) s.nextDue = dueTs(n.due);
        if (court(n) === "theirs") s.maxWait = Math.max(s.maxWait, waitDays(n));
      });
    }));
    return [...map.values()];
  }

  // ----- sorting the label list -----
  // val() gives the sort key; null means "nothing to sort by" and always goes to the bottom, in either direction.
  const daysSince = (t) => Math.max(0, Math.round((startOfToday() - new Date(t).setHours(0, 0, 0, 0)) / DAY));
  const stageRank = (s) => (s.stage ? STAGES.findIndex((g) => g.id === s.stage.id) : -1);
  const TAG_SORTS = [
    { id: "attention", name: "Needs attention", dir: "desc", val: (s) => [s.late, s.open, s.act] },
    { id: "name", name: "Name", dir: "asc", val: (s) => s.name },
    { id: "doc", name: "Document number", dir: "asc", val: (s) => s.doc || null },
    { id: "activity", name: "Last activity", dir: "desc", val: (s) => s.act || null },
    { id: "age", name: "Days open", dir: "desc", val: (s) => (s.open && s.first ? daysSince(s.first) : null) },
    { id: "urgency", name: "Urgency", dir: "desc", val: (s) => (s.open ? [s.overdue, s.late, s.urgent, s.nextDue ? -s.nextDue : -9e15] : null) },
    { id: "due", name: "Next due date", dir: "asc", val: (s) => s.nextDue || null },
    { id: "open", name: "Open items", dir: "desc", val: (s) => s.open },
    { id: "mine", name: "My court", dir: "desc", val: (s) => s.mine || null },
    { id: "theirs", name: "Longest wait (their court)", dir: "desc", val: (s) => (s.theirs ? [s.maxWait, s.theirs] : null) },
    { id: "stage", name: "Stage", dir: "asc", val: (s) => (s.stage ? stageRank(s) : null) },
  ];
  const natural = (a, b) => String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
  function cmpVal(a, b) {
    if (Array.isArray(a)) { for (let i = 0; i < a.length; i++) { const c = cmpVal(a[i], b[i]); if (c) return c; } return 0; }
    if (typeof a === "string" || typeof b === "string") return natural(a, b);
    return a - b;
  }
  // "CDF 740.A" (or any label with a number in it) → a key that sorts 9 < 10 < 740
  function docKey(name, pre) {
    const r = refsOf(name, pre)[0];
    if (r) return r;
    const m = /\d[\w.\-/]*/.exec(name);
    return m ? name : "";
  }
  function sortHint(id, s) {
    const today = startOfToday();
    switch (id) {
      case "activity": return s.act ? "Active " + (s.act >= today ? "today" : fmtShort(s.act)) : "";
      case "age": return s.open && s.first ? "Open " + pl(daysSince(s.first), "day") : "";
      case "urgency": return s.overdue ? s.overdue + " overdue" : s.late ? "Due today" : s.urgent ? s.urgent + " urgent" : s.nextDue ? "Due " + fmtShort(s.nextDue) : "";
      case "due": return s.nextDue ? (s.nextDue < today ? "Was due " + fmtShort(s.nextDue) : s.nextDue === today ? "Due today" : "Due " + fmtShort(s.nextDue)) : "";
      case "mine": return s.mine ? s.mine + " in my court" : "";
      case "theirs": return s.theirs ? "Waiting " + (s.maxWait ? s.maxWait + " wd" : "since today") : "";
      case "doc": return s.doc && lc(s.doc) !== lc(s.name) ? s.doc : "";
      case "open": return s.open ? s.open + " open" : "";
      default: return "";
    }
  }
  function sortChoice(st) {
    const def = TAG_SORTS.find((x) => x.id === st.sort) || TAG_SORTS[0];
    return { def, dir: st.sortDir === "asc" || st.sortDir === "desc" ? st.sortDir : def.dir };
  }
  // ----- marks on labels: what you want to answer today, or soon -----
  const MARKS = { today: { icon: "🔥", name: "Answer today", cls: "m-today" }, soon: { icon: "⭐", name: "Answer soon", cls: "m-soon" } };
  function markOf(name, st) { const m = ((st || getTagStore()).marks || {})[lc(name)]; return m && MARKS[m.lvl] ? m : null; }
  function setMark(name, lvl) {
    const st = getTagStore();
    st.marks = Object.assign({}, st.marks || {});
    if (lvl) st.marks[lc(name)] = { name, lvl, at: Date.now() }; else delete st.marks[lc(name)];
    saveTagStore(st);
    refreshBadges();
    if (tab === "tag") renderTags(); if (tab === "today") renderToday();
    toast(lvl ? MARKS[lvl].icon + " " + name + ": " + MARKS[lvl].name.toLowerCase() : "Mark removed from " + name);
  }
  function markItems(name) {
    const m = markOf(name);
    const it = [];
    if (!m || m.lvl !== "today") it.push({ label: "🔥 Answer today", onClick: () => setMark(name, "today") });
    if (!m || m.lvl !== "soon") it.push({ label: "⭐ Answer soon", onClick: () => setMark(name, "soon") });
    if (m) it.push({ label: "Clear mark", hint: "answered", onClick: () => setMark(name, null) });
    return it;
  }
  function applySort(stats, st) {
    const { def, dir } = sortChoice(st);
    const pre = parsePrefixes((prefsCache || getPrefs()).prefixes);
    stats.forEach((s) => { s.doc = docKey(s.name, pre); s.act = Math.max(s.u, s.r); s.k = def.val(s); });
    const mk = (x) => { const m = markOf(x.name, st); return m ? (m.lvl === "today" ? 2 : 1) : 0; };
    stats.forEach((x) => { x.mk = mk(x); });
    stats.sort((a, b) => {
      if (a.mk !== b.mk) return b.mk - a.mk; // marked labels first: today, then soon
      if (a.k === null || b.k === null) return (a.k === null) - (b.k === null) || natural(a.name, b.name);
      return (dir === "asc" ? cmpVal(a.k, b.k) : cmpVal(b.k, a.k)) || natural(a.name, b.name);
    });
    return { def, dir };
  }
  function renderTags() {
    const detail = !!openTagName;
    $("tagListView").hidden = detail;
    $("tagDetail").hidden = !detail;
    if (detail) return renderTagDetail();
    const st = getTagStore();
    $("tagCats").checked = st.cats;
    $("tagHasNotes").checked = st.hasNotes;
    $("tagAuto").checked = st.autoLabel;
    $("tagByStage").checked = st.byStage;
    const q = lc($("tagSearch").value.trim());
    const list = $("tagList");
    list.innerHTML = "";
    const stats = tagStats().filter((s) => !q || lc(s.name).includes(q));
    stats.forEach((s) => { s.stage = stageOf(s.name, st); });
    const { def, dir } = applySort(stats, st);
    $("tagSort").value = def.id;
    $("tagSortDir").innerHTML = svg(dir === "asc" ? "sortAsc" : "sortDesc", 14);
    $("tagSortDir").title = (dir === "asc" ? "Ascending" : "Descending") + " – click to reverse";
    $("tagSortDir").setAttribute("aria-label", $("tagSortDir").title);
    renderStageBar(tagStats().map((s) => stageOf(s.name, st)));
    if (!stats.length) {
      list.appendChild(emptyState(q ? "No labels match your search." : "No labels yet",
        q ? "" : "Labels link notes from different emails. Add one in the label field when you write a note, or create one here."));
      return;
    }
    const rowEl = (s) => {
      const hint = sortHint(def.id, s);
      return h("li", null, h("button", { class: "row", onclick: () => openTag(s.name),
        oncontextmenu: (ev) => { ev.preventDefault(); popover(at(ev), [{ label: "Open label", onClick: () => openTag(s.name) }, { label: "Delete label…", danger: true, onClick: () => deleteTag(s.name) }]); } },
        h("div", { class: "row-top" }, tagChip(s.name),
          s.late ? h("span", { class: "pill overdue", text: s.late + " late" }) : (!st.byStage && s.stage) ? h("span", { class: "stage-tag", style: "--c:" + s.stage.color, text: s.stage.name }) : null),
        h("div", { class: "row-sub" },
          h("span", { text: s.notes ? pl(s.notes, "note") + " on " + pl(s.mails.size, "email") + ", " + (s.open ? s.open + " open" : s.done === s.notes ? "all done" : "none open") : s.mails.size ? pl(s.mails.size, "email") + ", no notes" : "No notes yet" }),
          hint ? h("span", { class: "sort-hint", text: hint }) : null)));
    };
    if (!st.byStage) { stats.forEach((s) => list.appendChild(rowEl(s))); return; }
    const groups = STAGES.map((g) => ({ g, items: stats.filter((s) => s.stage && s.stage.id === g.id) }))
      .concat([{ g: { id: "", name: "No stage", color: "#8a94a0" }, items: stats.filter((s) => !s.stage) }]);
    groups.forEach(({ g, items }) => {
      if (!items.length) return;
      const closed = g.id === "closed";
      const head = h("li", { class: "stage-head" + (closed ? " closed" : ""), style: "--c:" + g.color },
        h("button", { class: "sec-toggle", "aria-expanded": !closed, onclick: (ev) => {
          const open = ev.currentTarget.getAttribute("aria-expanded") !== "true";
          ev.currentTarget.setAttribute("aria-expanded", open);
          let el = ev.currentTarget.parentElement.nextElementSibling;
          while (el && !el.classList.contains("stage-head")) { el.hidden = !open; el = el.nextElementSibling; }
        }, html: svg(closed ? "chevR" : "chevD", 13) + "<i class=\"dot\" style=\"background:" + g.color + "\"></i><span>" + esc(g.name) + "</span><span class=\"today-n\">" + items.length + "</span>" }));
      list.appendChild(head);
      items.forEach((s) => { const li = rowEl(s); li.hidden = closed; list.appendChild(li); });
    });
  }
  function renderStageBar(stageList) {
    const bar = $("stageBar");
    bar.innerHTML = "";
    const counts = STAGES.map((g) => ({ g, n: stageList.filter((x) => x && x.id === g.id).length }));
    const total = counts.reduce((a, c) => a + c.n, 0);
    bar.hidden = !total;
    if (!total) return;
    counts.filter((c) => c.n).forEach((c) => bar.appendChild(h("div", { class: "stage-seg", style: "--c:" + c.g.color + ";flex:" + c.n, title: c.n + " × " + c.g.name },
      h("b", { text: c.n }), h("span", { text: c.n > 1 || counts.filter((x) => x.n).length < 4 ? c.g.name : c.g.short }))));
  }
  // labelPinned: you went to this label yourself, so opening another email in Outlook doesn't pull you away
  let labelPinned = false;
  function openTag(name, byJump) { openTagName = name; labelPinned = !byJump; renderTags(); renderRail(); }

  // ----- notes on a label itself: kept in the overview, not on the email that happens to be open -----
  const isLabelEntry = (e) => !!(e && e.v && e.v.lab);
  function labelEntryKey(name) {
    const idx = getIndex();
    const k = Object.keys(idx).find((x) => idx[x].lab && (idx[x].lb || []).some((t) => lc(t) === lc(name)));
    return k || "label:" + lc(name);
  }
  function addLabelNote(name, text) {
    text = String(text || "").trim().slice(0, 600);
    if (!text || !name) return false;
    const idx = getIndex(), k = labelEntryKey(name), now = Date.now();
    const v = idx[k] || { lab: 1, n: [], r: now };
    v.lab = 1; v.s = name; v.lb = [name]; v.u = now; v.f = "Me";
    v.n = (v.n || []).concat([{ id: newId(), text, color: NOTE_HEX, due: "", tags: [], created: now, updated: now }]);
    idx[k] = v;
    registerTags([name]);
    setIndex(idx);
    refreshBadges(); renderTags();
    toast("Saved on " + name + " (not on the open email)");
    return true;
  }
  function labelNoteChange(e, id, fn, msg) {
    const idx = getIndex(), v = idx[e.key];
    if (!v) return;
    v.n = (v.n || []).map((n) => (n.id === id ? fn(Object.assign({}, n)) : n)).filter(Boolean);
    v.u = Date.now();
    if (!v.n.length) delete idx[e.key]; else idx[e.key] = v;
    setIndex(idx);
    refreshBadges(); if (tab === "tag") renderTags(); if (tab === "today") renderToday(); if (tab === "all") renderIndex();
    if (msg) toast(msg);
  }
  async function editLabelNote(e, n) {
    const v = await dialog({ title: "Edit note on " + (e.v.lb || [e.v.s])[0], input: true, maxLength: 600, value: n.text, ok: "Save" });
    if (v === null || v === undefined || !String(v).trim()) return;
    labelNoteChange(e, n.id, (x) => { x.hist = [{ text: x.text, at: x.updated }].concat(x.hist || []).slice(0, 3); x.text = String(v).trim().slice(0, 600); x.updated = Date.now(); return x; }, "Note saved");
  }
  async function deleteLabelNote(e, n) {
    const okk = await dialog({ title: "Delete this note?", text: n.text.slice(0, 120), ok: "Delete", danger: true });
    if (okk) labelNoteChange(e, n.id, () => null, "Note deleted");
  }

  // ----- the label rail: every label, top to bottom, one click away -----
  function wireRail() {
    $("railToggle").onclick = () => { const st = getTagStore(); st.rail = st.rail === false; saveTagStore(st); renderRail(); };
    $("railOpen").onclick = () => { const st = getTagStore(); st.rail = true; saveTagStore(st); renderRail(); };
    $("railAll").onclick = () => { openTagName = null; switchTab("tag"); renderRail(); };
    ["railQ1", "railQ2"].forEach((id) => {
      const inp = $(id);
      inp.addEventListener("input", () => renderRail());
      inp.addEventListener("keydown", (e) => { if (e.key === "Escape") { inp.value = ""; renderRail(); } });
    });
    $("railCols").onclick = () => { const st = getTagStore(); st.railCols = st.railCols === 2 ? 1 : 2; saveTagStore(st); renderRail(); };
    const grip = $("railGrip");
    const two = () => getTagStore().railCols === 2;
    const maxW = () => Math.max(RAIL_MIN, Math.min(two() ? RAIL_MAX2 : RAIL_MAX, window.innerWidth - 200));
    const setW = (w) => { w = Math.round(Math.max(two() ? RAIL_MIN2 : RAIL_MIN, Math.min(maxW(), w))); document.documentElement.style.setProperty("--railw", w + "px"); return w; };
    const saveW = (w) => { const st = getTagStore(); st[two() ? "railW2" : "railW"] = w; saveTagStore(st); };
    let dragging = false, lastW = 0;
    grip.onpointerdown = (ev) => {
      ev.preventDefault(); dragging = true; lastW = 0;
      try { grip.setPointerCapture(ev.pointerId); } catch (x) { /* ignore */ }
      document.body.classList.add("rail-drag");
    };
    grip.onpointermove = (ev) => { if (dragging) lastW = setW(ev.clientX); };
    const end = () => { if (!dragging) return; dragging = false; document.body.classList.remove("rail-drag"); if (lastW) saveW(lastW); };
    grip.onpointerup = end; grip.onpointercancel = end;
    grip.ondblclick = () => saveW(setW(two() ? RAIL_DEF2 : RAIL_DEF));
    grip.onkeydown = (ev) => {
      const cur = (two() ? getTagStore().railW2 : getTagStore().railW) || (two() ? RAIL_DEF2 : RAIL_DEF);
      if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") { ev.preventDefault(); saveW(setW(cur + (ev.key === "ArrowRight" ? 12 : -12))); }
    };
    renderRail();
  }
  const RAIL_MIN = 72, RAIL_MAX = 320, RAIL_DEF = 92, RAIL_MIN2 = 130, RAIL_MAX2 = 440, RAIL_DEF2 = 176;

  // ----- drag emails from the message list into the pane: they're attached to the email you're writing -----
  let dropTimer = 0;
  function dropHover(on) {
    const z = $("dropZone");
    if (!z) return;
    z.classList.toggle("over", on);
    clearTimeout(dropTimer);
    if (on) dropTimer = setTimeout(() => z.classList.remove("over"), 700);
  }
  function wireDrop() {
    if (Office.EventType.DragAndDropEvent) {
      MB().addHandlerAsync(Office.EventType.DragAndDropEvent, (ev) => safely("dragdrop", () => {
        const d = ev.dragAndDropEventData || {};
        if (d.type === "dragover") dropHover(true);
        else if (d.type === "drop") { dropHover(false); attachDropped(((d.dataTransfer || {}).files || []).map((f) => ({ name: f.name, type: f.type, blob: f.fileContent }))); }
      }), () => {});
    }
    // classic Outlook on Windows / Mac: ordinary HTML drag and drop
    document.addEventListener("dragover", (e) => { if (ctx && ctx.compose && e.dataTransfer && [...(e.dataTransfer.types || [])].includes("Files")) { e.preventDefault(); dropHover(true); } });
    document.addEventListener("drop", (e) => {
      if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
      e.preventDefault(); dropHover(false);
      attachDropped([...e.dataTransfer.files].map((f) => ({ name: f.name, type: f.type, blob: f })));
    });
  }
  const toBase64 = (blob) => new Promise((resolve, reject) => {
    if (typeof blob === "string") return resolve(blob); // already base64
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result).replace(/^data:[^,]*,/, ""));
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(blob);
  });
  async function attachDropped(files) {
    if (!files.length) return;
    if (!ctx || !ctx.compose) { toast("Open a reply or a new email first, then drop the email here to attach it"); return; }
    const item = ctx.item;
    if (!item.addFileAttachmentFromBase64Async) { toast("This Outlook can't attach dropped emails"); return; }
    let okN = 0, bad = 0;
    for (const f of files) {
      let name = String(f.name || "email").replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "email";
      if (!/\.[a-z0-9]{2,5}$/i.test(name)) name += ".eml";
      try {
        const b64 = await toBase64(f.blob);
        const done = await new Promise((res) => item.addFileAttachmentFromBase64Async(b64, name, { isInline: false }, (r) => res(ok(r))));
        if (done) okN++; else bad++;
      } catch (e) { bad++; }
    }
    toast(okN ? "Attached " + pl(okN, "item") + (bad ? " – " + bad + " failed" : "") : "Couldn't attach it");
  }

  // ----- the CDF itself: GCC page and the files folder -----
  const GCC_DEF = "https://iail.outsystemsenterprise.com/GCC_ConversionMaintenance/CDFDetail?CDFId=";
  const FILES_DEF = "G:\\A330-300_P2F_Conversion\\05 Engineering\\Deviations\\AIRCRAFT 1 (01574)\\CDF AC1";
  const cdfNum = (text) => { const r = cdfLink && cdfLink.refs ? cdfLink.refs(text) : []; return r.length ? r[0].n : 0; };
  function isCdfLabel(name) { return !!cdfNum(name) || refsOf(name, parsePrefixes((prefsCache || getPrefs()).prefixes)).length > 0; }
  function gccId(name) { const g = getTagStore().gcc || {}; return g[lc(name)] || ""; }
  function saveGcc(name, id) { const st = getTagStore(); st.gcc = Object.assign({}, st.gcc || {}, { [lc(name)]: String(id) }); saveTagStore(st); }
  function openUrl(url) {
    try { if (Office.context.ui && Office.context.ui.openBrowserWindow) { Office.context.ui.openBrowserWindow(url); return; } } catch (e) { /* fall back */ }
    try { window.open(url, "_blank", "noopener"); } catch (e) { toast("Couldn't open the link"); }
  }
  function openGcc(name) {
    const id = gccId(name);
    if (id) return openUrl((getTagStore().gccBase || GCC_DEF) + id);
    dialog({ title: "GCC link for " + name, input: true, maxLength: 600, ok: "Save and open",
      text: "Paste the CDF Details link from GCC once (or just the number after CDFId=). My Notes remembers it for this label." }).then((v) => {
      const m = v && (String(v).match(/CDFId=(\d+)/i) || String(v).trim().match(/^(\d+)$/));
      if (!m) { if (v !== null) toast("That isn't a GCC CDF link"); return; }
      saveGcc(name, m[1]);
      if (tab === "tag") renderTags();
      openUrl((getTagStore().gccBase || GCC_DEF) + m[1]);
    });
  }
  function copyFolder() {
    const root = getTagStore().filesRoot || FILES_DEF;
    copyPlain(root).then((y) => toast(y ? "Folder path copied – in File Explorer press Ctrl+L, Ctrl+V, Enter" : "Couldn't copy"));
  }
  // File names in the CDF folder: "A330-1-951.A" (GCC file of revision A), "A330-1-994.-ATT" (explanation)
  const revRank = (r) => (!r || r === "-" ? 0 : r.length * 100 + (r.charCodeAt(r.length - 1) - 64));
  function cdfFileBase(name) {
    const ref = cdfLink && cdfLink.refs ? cdfLink.refs(name)[0] : null;
    if (!ref) return null;
    let rev = ref.rev;
    if (!rev && cdfStatus && cdfStatus.rows) {
      cdfStatus.rows.forEach((r) => { const k = cdfLink.keyParts(r[0]); if (k && k.n === ref.n && (rev === "" || revRank(k.rev) > revRank(rev))) rev = k.rev || "-"; });
    }
    return { base: cdfLink.label(ref.n, rev || ""), known: !!rev, num: cdfLink.label(ref.n, "") };
  }
  function filesMenu(anchor, name) {
    const st = getTagStore(), root = (st.filesRoot || FILES_DEF).replace(/[\\/]+$/, ""), ext = st.filesExt === undefined ? ".pdf" : st.filesExt;
    const f = cdfFileBase(name);
    const copy = (path, what) => copyPlain(path).then((y) => toast(y ? what + " copied – in File Explorer press Ctrl+L, Ctrl+V, Enter" : "Couldn't copy"));
    const items = [];
    if (f && f.known) {
      items.push({ label: "Copy file path – GCC file", hint: f.base, onClick: () => copy(root + "\\" + f.base + ext, "File path") });
      items.push({ label: "Copy file path – explanation", hint: f.base + "-ATT", onClick: () => copy(root + "\\" + f.base + "-ATT" + ext, "File path") });
    }
    if (f) items.push({ label: "Find in the folder", hint: f.num, onClick: () => {
      const a = h("a", { href: "search-ms:query=" + encodeURIComponent(f.num) + "&crumb=location:" + encodeURIComponent(root), style: "display:none" });
      document.body.appendChild(a); try { a.click(); } catch (e) { /* blocked */ } a.remove();
      copyPlain(f.num);
      toast("Opening a search for " + f.num + " – if nothing opens, the number is copied: search the folder with it");
    } });
    items.push({ label: "Copy folder path", onClick: copyFolder });
    popover(anchor, items);
  }
  // GCC emails carry "CDFDetail?CDFId=…" links: learn the id for this email's CDF labels in the background
  function learnGccIds() {
    if (!ctx || ctx.compose || !ctx.item.body) return;
    const item = ctx.item;
    const want = unionTags(emailTags, notes.flatMap((n) => n.tags)).filter((l) => isCdfLabel(l) && !gccId(l));
    if (!want.length) return;
    setTimeout(() => {
      if (!ctx || ctx.item !== item) return;
      try {
        item.body.getAsync(Office.CoercionType.Html, (r) => {
          if (!ok(r) || !ctx || ctx.item !== item) return;
          const html = String(r.value || "");
          const re = /CDFDetail\?CDFId=(\d+)/gi;
          const found = [];
          let m;
          while ((m = re.exec(html)) && found.length < 20) {
            const near = html.slice(Math.max(0, m.index - 400), m.index + 400).replace(/<[^>]+>/g, " ");
            found.push({ id: m[1], near });
          }
          if (!found.length) return;
          const ids = [...new Set(found.map((f) => f.id))];
          const learned = [];
          want.forEach((l) => {
            const n = cdfNum(l);
            const hit = found.find((f) => n && cdfNum(f.near) === n) || (ids.length === 1 && want.length === 1 ? found[0] : null);
            if (hit) { saveGcc(l, hit.id); learned.push(l); }
          });
          if (learned.length) { toast("GCC link saved for " + learned.join(", ")); if (tab === "tag") renderTags(); }
        });
      } catch (e) { /* body not available */ }
    }, 1500);
  }
  function railState(s) {
    if (s.overdue || s.late) return { c: "late", t: s.overdue ? s.overdue + " overdue" : "Due today" };
    if (s.mine) return { c: "mine", t: s.mine + " mine" };
    if (s.theirs) return { c: "theirs", t: s.theirs + " theirs" };
    if (s.open) return { c: "open", t: s.open + " open" };
    return { c: "quiet", t: s.notes ? "Done" : s.mails.size ? pl(s.mails.size, "email") : "Empty" };
  }
  function renderRail() {
    const rail = $("rail");
    if (!rail) return;
    const st = getTagStore();
    const on = st.rail !== false;
    document.body.classList.toggle("rail-on", on);
    document.body.classList.toggle("rail-min", !on);
    if (!on) return;
    const two = st.railCols === 2;
    document.body.classList.toggle("rail-two", two);
    $("railCols").setAttribute("aria-pressed", two ? "true" : "false");
    $("railCols").title = two ? "Show labels in one column" : "Show labels in two columns";
    const lo = two ? RAIL_MIN2 : RAIL_MIN, hi = two ? RAIL_MAX2 : RAIL_MAX;
    const want = two ? st.railW2 || (window.innerWidth < 380 ? 2 * 80 : RAIL_DEF2) : st.railW || (window.innerWidth < 380 ? 80 : RAIL_DEF);
    const w = Math.max(RAIL_MIN, Math.min(hi, Math.max(lo, Math.min(want, window.innerWidth - 200))));
    document.documentElement.style.setProperty("--railw", w + "px");
    $("railGrip").setAttribute("aria-valuenow", w);
    const stats = tagStats();
    stats.forEach((s) => { s.stage = stageOf(s.name, st); });
    applySort(stats, st);
    const here = new Set(ctx ? [...emailTags, ...notes.flatMap((n) => n.tags)].map(lc) : []);
    const two2 = st.railCols === 2;
    fillRail($("railList"), stats, here, $("railQ1").value);
    if (two2) fillRail($("railList2"), stats, here, $("railQ2").value);
    $("railCount").textContent = stats.length || "";
    return;
  }
  function fillRail(list, all, here, q) {
    q = lc(String(q || "").trim());
    const stats = q ? all.filter((x) => lc(x.name).includes(q)) : all;
    const top = list.scrollTop; // each column keeps its own scroll position
    list.innerHTML = "";
    if (!stats.length) { list.appendChild(h("li", { class: "rail-empty", text: q ? "No match" : "No labels yet" })); return; }
    stats.forEach((s) => {
      const r = railState(s);
      const active = tab === "tag" && openTagName && lc(openTagName) === lc(s.name);
      const mk = markOf(s.name);
      list.appendChild(h("li", null, h("button", {
        class: "rail-item " + r.c + (active ? " active" : "") + (here.has(lc(s.name)) ? " here" : "") + (mk ? " " + MARKS[mk.lvl].cls : ""),
        title: s.name + " – " + r.t + (here.has(lc(s.name)) ? " (on this email)" : ""),
        "aria-current": active ? "true" : null,
        onclick: () => { switchTab("tag"); openTag(s.name); },
        oncontextmenu: (ev) => {
          ev.preventDefault();
          const items = [{ label: "Open label", onClick: () => { switchTab("tag"); openTag(s.name); } }].concat(markItems(s.name));
          if (isCdfLabel(s.name)) {
            items.push({ label: gccId(s.name) ? "Open in GCC" : "Add GCC link…", onClick: () => openGcc(s.name) });
            items.push({ label: "CDF files…", onClick: () => filesMenu(at(ev), s.name) });
          }
          items.push({ label: "Delete label…", danger: true, onClick: () => deleteTag(s.name) });
          popover(at(ev), items);
        },
      }, h("bdi", { class: "rail-name", text: (mk ? MARKS[mk.lvl].icon + " " : "") + s.name }), h("span", { class: "rail-meta", text: r.t }))));
    });
    list.scrollTop = top;
  }
  // notes that belong to a label: all notes if the email has the label, otherwise notes with it
  function notesWithTag(e, name) {
    return e.labels.some((t) => lc(t) === lc(name)) ? e.notes : e.notes.filter((n) => n.tags.some((t) => lc(t) === lc(name)));
  }
  function tagRows(name) {
    const rows = [];
    allEntries().forEach((e) => {
      if (!e.tags.some((t) => lc(t) === lc(name))) return;
      rows.push({ e, notes: notesWithTag(e, name) });
    });
    rows.sort((a, b) => isLabelEntry(b.e) - isLabelEntry(a.e) || (b.notes.some((n) => !isDone(n)) - a.notes.some((n) => !isDone(n))) || b.e.v.u - a.e.v.u);
    return rows;
  }
  function renderTagDetail() {
    safely("hereBar", renderHereBar);
    const name = openTagName;
    safely("cdfBtns", () => {
      const cdf = isCdfLabel(name);
      $("tagGcc").hidden = !cdf; $("tagFolder").hidden = !cdf;
      if (cdf) {
        const id = gccId(name);
        $("tagGcc").title = id ? "Open " + name + " in GCC" : "Add the GCC link for " + name + " (once)";
        $("tagGcc").classList.toggle("dim", !id);
        $("tagGccSet").hidden = !id;
      } else $("tagGccSet").hidden = true;
    });
    const t = $("tagTitle");
    t.innerHTML = "";
    t.appendChild(tagChip(name));
    const mk = markOf(name);
    t.appendChild(h("button", { class: "markbtn" + (mk ? " on " + MARKS[mk.lvl].cls : ""), type: "button",
      title: mk ? MARKS[mk.lvl].name + " – click to change or clear" : "Mark it to answer today or soon",
      onclick: (ev) => popover(ev.currentTarget, markItems(name)) },
      h("span", { text: mk ? MARKS[mk.lvl].icon + " " + MARKS[mk.lvl].name : "☆ Mark" })));
    const rows = tagRows(name);
    const total = rows.reduce((s, r) => s + r.notes.length, 0);
    const open = rows.reduce((s, r) => s + r.notes.filter((n) => !isDone(n)).length, 0);
    $("tagStats").textContent = rows.length
      ? pl(rows.filter((r) => !isLabelEntry(r.e)).length, "email") + ", " + pl(total, "note") + ", " + open + " open"
      : "Nothing has this label yet.";
    const cur = stageOf(name);
    const sp = $("stagePick");
    sp.innerHTML = "";
    STAGES.forEach((g) => sp.appendChild(h("button", { class: "st", style: "--c:" + g.color, "aria-pressed": cur && cur.id === g.id ? "true" : "false",
      title: cur && cur.id === g.id ? "Click to clear the stage" : "Set stage: " + g.name,
      onclick: () => { setStage(name, cur && cur.id === g.id ? "" : g.id); renderTags(); toast(cur && cur.id === g.id ? "Stage cleared" : "Stage: " + g.name); } },
      h("i", { style: "background:" + g.color }), h("span", { text: g.short }))));
    $("tagAddHere").hidden = true; // the note box below is always there
    $("tagLabelHere").hidden = !ctx || emailTags.some((x) => lc(x) === lc(name));
    $("tagLabelHere").textContent = "Add the open " + (ctx && ctx.meeting ? "meeting" : "email") + " to this label";
    $("tagInsert").hidden = !(ctx && ctx.compose) || !open;
    $("tagMail").hidden = !rows.length;
    // courts for this label
    const all = rows.flatMap((r) => r.notes);
    const nm = all.filter((n) => court(n) === "mine").length, nt = all.filter((n) => court(n) === "theirs").length, nd = all.filter(isDone).length;
    const first = Math.min.apply(null, rows.map((r) => r.e.v.r || Math.min.apply(null, r.notes.map((n) => n.created || Date.now()).concat([r.e.v.u || Date.now()]))).concat([Date.now()]));
    const daysOpen = Math.max(0, Math.round((startOfToday() - new Date(first).setHours(0, 0, 0, 0)) / DAY));
    const strip = $("dosStrip");
    strip.innerHTML = "";
    strip.hidden = !rows.length;
    const sc = (cls, k, v) => h("div", { class: "dos-cell " + cls }, h("b", { text: v }), h("span", { text: k }));
    strip.appendChild(sc("mine", "My court", nm));
    strip.appendChild(sc("theirs", "Their court", nt));
    strip.appendChild(sc("done", "Done", nd));
    strip.appendChild(sc("age", "Days open", daysOpen));
    // timeline: newest first
    const box = $("tagMails");
    box.innerHTML = "";
    const byDate = rows.filter((r) => !isLabelEntry(r.e)).sort((a, b) => (b.e.v.r || b.e.v.u || 0) - (a.e.v.r || a.e.v.u || 0));
    const newest = byDate.find((r) => openable(r.e));
    const mine = byDate[0] && byDate[0].e.v.draft ? byDate[0].e : null; // your reply, sent after the latest email you received
    if (newest) {
      const l = latestInThread(newest.e);
      box.appendChild(h("button", { class: "latest", title: "Open the latest email of this label", onclick: () => openEmail(l.id) },
        h("span", { class: "latest-k", text: "Latest email" }),
        h("span", { class: "latest-s" }, ic(l.v.mt ? "cal" : "mail", 13), h("bdi", { text: l.v.s || "(no subject)" })),
        h("span", { class: "latest-m muted", text: [l.v.f, fmtShort(l.v.r || l.v.u || Date.now())].filter(Boolean).join(" · ") + (mine ? " · you replied " + fmtShort(mine.v.r || mine.v.u) : "") })));
    }
    if (rows.length) box.appendChild(h("div", { class: "flabel", style: "margin:14px 0 6px", text: "Timeline" }));
    const tl = h("ol", { class: "timeline" });
    rows.slice().sort((a, b) => (b.e.v.r || b.e.v.u || 0) - (a.e.v.r || a.e.v.u || 0)).forEach((r) => {
      const cm = r.notes.some((n) => court(n) === "mine"), ct = r.notes.some((n) => court(n) === "theirs");
      const state = cm ? "mine" : ct ? "theirs" : r.notes.length ? "done" : "none";
      const li = h("li", { class: "tl-item " + state },
        h("div", { class: "tl-when" }, h("span", { text: fmtShort(r.e.v.r || r.e.v.u || Date.now()) }), r.e.v.f ? h("bdi", { class: "muted", text: r.e.v.f }) : null));
      li.appendChild(mailBlock(r.e, r.notes, true));
      tl.appendChild(li);
    });
    box.appendChild(tl);
  }
  // A compact block: email subject (opens it) + its notes
  function mailBlock(e, list, inTimeline) {
    const lab = isLabelEntry(e);
    const block = h("div", { class: "mblock" + (inTimeline ? " in-tl" : "") + (lab ? " lab" : "") },
      lab ? h("div", { class: "mblock-subj lab-h" }, ic("tag", 14), h("span", { text: "Notes on this label" }))
        : h("button", { class: "mblock-subj", title: e.v.draft ? "Your reply – opens the latest email in this thread" : "Open", onclick: () => openEntry(e) },
          ic(e.v.mt ? "cal" : e.v.draft ? "compose" : "mail", 14), h("bdi", { text: e.v.s })));
    if (!list.length) block.appendChild(h("div", { class: "mnote-empty muted small", text: "Labeled, no notes" }));
    list.slice().sort((a, b) => isDone(a) - isDone(b) || b.updated - a.updated).forEach((n) => {
      const st = statusOf(n.color), ds = dueState(n);
      block.appendChild(wireRemoteNote(h("div", { class: "mnote" + (isDone(n) ? " done" : ""), style: "--c:" + st.hex },
        h("div", { class: "note-text", dir: "auto", text: n.text }),
        h("div", { class: "mnote-meta" }, h("span", { class: "st-mini" }, h("i", { style: "background:" + st.hex }), st.short),
          h("span", { class: "muted", text: fmtShort(n.updated) }), ds ? h("span", { class: "pill " + ds, text: dueText(n) }) : null, waitChip(n),
          n.who && court(n) === "mine" ? h("span", { class: "asker", html: svg("user", 10) + "<bdi>" + esc(n.who) + "</bdi>" }) : null)), e, n));
    });
    return block;
  }
  async function newTag() {
    const v = await promptDialog("New label", "Name it after a CDF number, a topic or a supplier.", "", "Create label");
    const t = cleanTag(v);
    if (!t) return;
    registerTags([t]);
    $("tagSearch").value = "";
    openTag(allTagNames().find((x) => lc(x) === lc(t)) || t);
  }
  async function renameTag() {
    const old = openTagName;
    const v = await promptDialog("Rename label", "Notes on all emails will use the new name.", old, "Rename");
    const t = cleanTag(v);
    if (!t || t === old) return;
    const st = getTagStore();
    Object.keys(st.renamed).forEach((k) => { if (lc(k) === lc(t)) delete st.renamed[k]; });
    st.renamed[old] = t;
    st.removed = st.removed.filter((r) => lc(r) !== lc(t));
    st.names = st.names.filter((x) => lc(x) !== lc(old) && lc(x) !== lc(t)).concat([t]);
    const sg = st.stages[old]; if (sg) { delete st.stages[old]; st.stages[t] = sg; }
    saveTagStore(st);
    applyTagChangeHere("Label renamed");
    openTag(t);
  }
  async function deleteTag(nameArg) {
    const name = typeof nameArg === "string" ? nameArg : openTagName;
    if (!name) return;
    const idx = getIndex();
    const labKeys = Object.keys(idx).filter((k) => idx[k].lab && (idx[k].lb || []).some((t) => lc(t) === lc(name)));
    const labNotes = labKeys.reduce((n, k) => n + (idx[k].n || []).length, 0);
    const emails = tagRows(name).filter((r) => !isLabelEntry(r.e)).length;
    const yes = await confirmDialog("Delete label “" + name + "”?",
      "It will be removed from " + pl(emails, "email") + " and their notes – the emails and notes themselves are kept." +
      (labNotes ? " " + pl(labNotes, "note") + " written on the label itself will be deleted." : "") +
      " Its 🏷 category is removed from Outlook's category list.", "Delete label");
    if (!yes) return;
    const st = getTagStore();
    if (!st.removed.some((x) => lc(x) === lc(name))) st.removed.push(name);
    Object.keys(st.stages).forEach((k) => { if (lc(k) === lc(name)) delete st.stages[k]; });
    st.names = st.names.filter((x) => lc(x) !== lc(name));
    Object.keys(st.renamed).forEach((k) => { if (lc(k) === lc(name) || lc(st.renamed[k]) === lc(name)) delete st.renamed[k]; });
    if (st.gcc) delete st.gcc[lc(name)];
    if (st.marks) delete st.marks[lc(name)];
    saveTagStore(st);
    if (labKeys.length) { labKeys.forEach((k) => delete idx[k]); setIndex(idx); }
    // the email open now: drop the label and its category here too
    if (ctx && props && emailTags.some((x) => lc(x) === lc(name))) { emailTags = emailTags.filter((x) => lc(x) !== lc(name)); lblAt = Date.now(); persist(null); }
    safely("masterCat", () => { const mc = MB().masterCategories; if (mc && mc.removeAsync) mc.removeAsync([TAG_PREFIX + name], () => {}); });
    applyTagChangeHere("Label “" + name + "” deleted");
    if (openTagName && lc(openTagName) === lc(name)) openTagName = null;
    refreshBadges();
    renderTags();
  }
  function applyTagChangeHere(msg) {
    if (normaliseNoteTags()) persist(msg); else toast(msg);
    draftTags = normTags(draftTags, getTagStore());
    renderTagComposer();
    renderNotes();
  }
  function labelGroups(name) {
    return [{ title: TAG_PREFIX + name, color: tagPalette(name)[1],
      mails: tagRows(name).map((r) => ({ e: r.e, notes: r.notes.filter((n) => !isDone(n)).concat(r.notes.filter(isDone)) })) }];
  }
  function emailLabel() {
    const name = openTagName;
    const sg = stageOf(name);
    const out = renderMailHtml({ title: "Notes on " + name, subtitle: (sg ? "Stage: " + sg.name + " · " : "") + tagStatsLine(name), groups: labelGroups(name), maxText: NOTE_TEXT_MAX, showStatus: true });
    try { MB().displayNewMessageForm({ subject: "Notes – " + name, htmlBody: out.html }); }
    catch (e) { toast("Couldn't open a new email"); }
  }
  function insertLabel() {
    const name = openTagName;
    const groups = labelGroups(name).map((g) => Object.assign({}, g, { mails: g.mails.map((m) => ({ e: m.e, notes: m.notes.filter((n) => !isDone(n)) })).filter((m) => m.notes.length) }));
    insertHtml(renderMailHtml({ title: name, subtitle: "Open items", groups, maxText: NOTE_TEXT_MAX, showStatus: true, compact: true }).html,
      "Open items inserted");
  }
  function tagStatsLine(name) {
    const rows = tagRows(name);
    const total = rows.reduce((s, r) => s + r.notes.length, 0);
    const open = rows.reduce((s, r) => s + r.notes.filter((n) => !isDone(n)).length, 0);
    return pl(rows.length, "email") + ", " + pl(total, "note") + ", " + open + " open";
  }

  // ===================================================================
  // Document numbers (CDF etc.)
  // ===================================================================
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function parsePrefixes(s) { return String(s || "").split(/[,;\s]+/).map((x) => x.trim()).filter(Boolean); }
  function refsOf(text, prefixes) {
    const out = new Set();
    prefixes.forEach((p) => {
      const re = new RegExp("(^|[^A-Za-z0-9])(" + escRe(p) + ")[\\s\\-_#:]*(\\d[A-Za-z0-9.\\-/]*)", "gi");
      let m;
      while ((m = re.exec(text))) {
        const num = m[3].replace(/\.(pdf|docx?|xlsx?|msg|zip|png|jpe?g)$/i, "").replace(/[.\-/]+$/, "").toUpperCase();
        out.add(p.toUpperCase() + (p.length > 1 ? " " : "") + num);
      }
    });
    return [...out];
  }

  // ===================================================================
  // Summary, weekly review, Excel, backup
  // ===================================================================
  function getPrefs() {
    const p = rsGet(PREFS_KEY);
    const d = {
      labels: STATUS.filter((s) => s.hex !== DONE_HEX).map((s) => s.hex), range: "all", group: "label",
      prefixes: "CDF", dueTop: true, to: (MB().userProfile || {}).emailAddress || "",
      cols: EXCEL_COLS.map((c) => ({ k: c[0], on: !EXCEL_DEFAULT_OFF.includes(c[0]) })), header: true, onlyChanged: false, lastCopy: 0, waitAlert: 3,
    };
    const out = Object.assign(d, p && typeof p === "object" && !Array.isArray(p) ? p : {});
    // keep column list complete if new columns were added
    const have = new Set(out.cols.map((c) => c.k));
    EXCEL_COLS.forEach((c) => { if (!have.has(c[0])) out.cols.push({ k: c[0], on: false }); });
    out.cols = out.cols.filter((c) => EXCEL_COLS.some((x) => x[0] === c.k));
    return out;
  }
  let prefsCache = null;
  function readPrefs() {
    const base = prefsCache || getPrefs();
    return Object.assign({}, base, {
      labels: [...document.querySelectorAll("#sumLabels input:checked")].map((i) => i.value),
      range: $("sumRange").value, group: $("sumGroup").value, prefixes: $("sumPrefixes").value.trim(),
      dueTop: $("sumDueTop").checked, to: $("sumTo").value.trim(),
      header: $("xlHeader").checked, onlyChanged: $("xlChanged").checked,
      waitAlert: (() => { const n = parseInt($("waitAlert").value, 10); return isNaN(n) ? 3 : Math.min(30, Math.max(1, n)); })(),
    });
  }
  function savePrefs(p) { prefsCache = p || readPrefs(); rsSet(PREFS_KEY, prefsCache); return prefsCache; }

  function buildSummaryUi() {
    const prefs = prefsCache = getPrefs();
    const wrap = $("sumLabels");
    STATUS.forEach((s) => {
      const cb = h("input", { type: "checkbox", value: s.hex, onchange: renderSummaryInfo });
      cb.checked = prefs.labels.includes(s.hex);
      wrap.appendChild(h("label", { class: "check" }, cb, h("i", { class: "dot", style: "background:" + s.hex }), s.short === "Review" ? "To review" : s.short === "Waiting" ? "Awaiting reply" : s.short));
    });
    $("sumRange").value = prefs.range;
    $("sumGroup").value = prefs.group;
    $("sumPrefixes").value = prefs.prefixes;
    $("sumDueTop").checked = prefs.dueTop;
    $("sumTo").value = prefs.to;
    $("xlHeader").checked = prefs.header;
    $("xlChanged").checked = prefs.onlyChanged;
    ["sumRange", "sumGroup", "sumDueTop", "xlChanged"].forEach((id) => $(id).addEventListener("change", renderSummaryInfo));
    $("sumPrefixes").addEventListener("input", () => { renderSummaryInfo(); renderTagComposer(); });
    $("sumPrefixes").addEventListener("change", () => { savePrefs(); renderTagComposer(); });
    $("sumTo").addEventListener("change", () => savePrefs());
    $("xlHeader").addEventListener("change", () => savePrefs());
    $("sumGo").onclick = createSummary;
    $("sumText").onclick = copySummaryText;
    $("sumCopy").onclick = copyForExcel;
    $("waitAlert").value = prefs.waitAlert;
    $("waitAlert").addEventListener("change", () => { savePrefs(); renderAll(); });
    $("weekGo").onclick = createWeekly;
    $("backupGo").onclick = createBackup;
    renderColumns();
  }
  function renderColumns() {
    const prefs = prefsCache || getPrefs();
    const ul = $("xlCols");
    ul.innerHTML = "";
    prefs.cols.forEach((c, i) => {
      const cb = h("input", { type: "checkbox", onchange: () => { c.on = cb.checked; savePrefs(Object.assign(readPrefs(), { cols: prefs.cols })); } });
      cb.checked = c.on;
      const move = (d) => {
        const j = i + d;
        if (j < 0 || j >= prefs.cols.length) return;
        const tmp = prefs.cols[i]; prefs.cols[i] = prefs.cols[j]; prefs.cols[j] = tmp;
        savePrefs(Object.assign(readPrefs(), { cols: prefs.cols }));
        renderColumns();
      };
      ul.appendChild(h("li", { class: "col" },
        h("label", { class: "check" }, cb, (EXCEL_COLS.find((x) => x[0] === c.k) || [0, c.k])[1]),
        h("span", { class: "col-move" },
          h("button", { class: "ibtn sm", title: "Move up", "aria-label": "Move up", text: "↑", disabled: i === 0 ? true : null, onclick: () => move(-1) }),
          h("button", { class: "ibtn sm", title: "Move down", "aria-label": "Move down", text: "↓", disabled: i === prefs.cols.length - 1 ? true : null, onclick: () => move(1) }))));
    });
  }
  function rangeStart(range) {
    if (range === "all") return 0;
    const t = startOfToday();
    return range === "today" ? t : t - (parseInt(range, 10) - 1) * DAY;
  }
  function selectedNotes(prefs) {
    const from = rangeStart(prefs.range);
    const out = [];
    allEntries().sort((a, b) => b.v.u - a.v.u).forEach((e) => e.notes.forEach((n) => {
      if (prefs.labels.includes(statusOf(n.color).hex) && (n.updated || 0) >= from) out.push({ e, n });
    }));
    return out;
  }
  function groupRows(rows, keyFn, colorFn, order) {
    const map = new Map();
    rows.forEach((r) => [].concat(keyFn(r)).forEach((k) => {
      if (!map.has(k)) map.set(k, { title: k, color: colorFn(k, r), mails: new Map() });
      const g = map.get(k);
      if (!g.mails.has(r.e.key)) g.mails.set(r.e.key, { e: r.e, notes: [] });
      g.mails.get(r.e.key).notes.push(r.n);
    }));
    const keys = order ? order.filter((k) => map.has(k)) : [...map.keys()];
    return keys.map((k) => { const g = map.get(k); return { title: g.title, color: g.color, mails: [...g.mails.values()] }; });
  }
  const sortNotes = (list) => list.sort((a, b) => isDone(a) - isDone(b) ||
    (a.due && !isDone(a) ? dueTs(a.due) : 9e15) - (b.due && !isDone(b) ? dueTs(b.due) : 9e15) || b.updated - a.updated);
  function buildGroups(prefs) {
    const rows = selectedNotes(prefs);
    const groups = [];
    if (prefs.dueTop) {
      const late = [];
      allEntries().forEach((e) => e.notes.forEach((n) => { if (isLate(n)) late.push({ e, n }); }));
      groups.push(...groupRows(late, () => "⏰ Overdue and due today", () => "#d9822b"));
    }
    if (prefs.group === "ref") {
      const pre = parsePrefixes(prefs.prefixes);
      const g = groupRows(rows, (r) => { const x = refsOf(r.e.v.s + " " + r.n.text + " " + (r.n.att || ""), pre); return x.length ? x : ["No document number"]; }, () => "#8a8378");
      g.sort((a, b) => (a.title === "No document number") - (b.title === "No document number") || a.title.localeCompare(b.title, undefined, { numeric: true }));
      groups.push(...g);
    } else if (prefs.group === "tag") {
      const g = groupRows(rows, (r) => { const tg = unionTags(r.e.labels, r.n.tags); return tg.length ? tg.map((t) => TAG_PREFIX + t) : ["No label"]; },
        (k) => (k === "No label" ? "#8a8378" : tagPalette(k.slice(TAG_PREFIX.length))[1]));
      g.sort((a, b) => (a.title === "No label") - (b.title === "No label") || a.title.localeCompare(b.title, undefined, { numeric: true }));
      groups.push(...g);
    } else {
      groups.push(...groupRows(rows, (r) => statusOf(r.n.color).name, (k) => STATUS.find((s) => s.name === k).hex, STATUS.map((s) => s.name)));
    }
    groups.forEach((g) => g.mails.forEach((m) => sortNotes(m.notes)));
    return groups;
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  function dirOf(s) {
    const m = String(s).match(/[A-Za-z֐-׿؀-ۿ]/);
    return m && /[֐-ۿ]/.test(m[0]) ? "rtl" : "ltr";
  }
  function messageLink(itemId) {
    if (!itemId) return "";
    try {
      const rest = MB().convertToRestId(itemId, Office.MailboxEnums.RestVersion.v2_0);
      return "https://outlook.office365.com/owa/?ItemID=" + encodeURIComponent(rest) + "&exvsurl=1&viewmodel=ReadMessageItem";
    } catch (e) { return ""; }
  }
  const PILL = {
    overdue: "background:#fde2e1;color:#a8241b;font-weight:600", today: "background:#fdecd0;color:#8a5000;font-weight:600",
    soon: "background:#e4eefb;color:#1f5fa8", later: "background:#e4eefb;color:#1f5fa8",
    done: "background:#e3f3e3;color:#2e7d32",
  };
  const pillHtml = (text, style) => '<span style="font-size:11px;padding:1px 6px;border-radius:9px;white-space:nowrap;' + style + '">' + esc(text) + "</span>";
  // Email HTML for summaries (inline styles only – Outlook renders email with Word)
  function renderMailHtml(o) {
    let html = '<div style="font-family:Segoe UI,Arial,sans-serif;font-size:14px;color:#1d2731">';
    if (!o.compact) {
      html += '<div style="font-size:18px;font-weight:600;margin-bottom:2px">' + esc(o.title) + "</div>" +
        '<div style="color:#66737d;font-size:12px;margin-bottom:8px">' + esc(o.subtitle || "") + "</div>";
    } else {
      html += '<div style="font-weight:600;margin:4px 0">' + esc(o.title) + (o.subtitle ? ' <span style="color:#66737d;font-weight:400">– ' + esc(o.subtitle) + "</span>" : "") + "</div>";
    }
    let skipped = 0;
    o.groups.forEach((g) => {
      if (!g.mails.length) return;
      const head = '<div style="margin:16px 0 6px;padding:5px 9px;background:#f1f3f4;border-left:4px solid ' + g.color +
        ';font-weight:600">' + esc(g.title) + ' <span style="color:#66737d;font-weight:400">(' + g.mails.length + ")</span></div>";
      if (html.length + head.length > BODY_MAX) { skipped += g.mails.length; return; }
      html += head;
      g.mails.forEach((m) => {
        const link = messageLink(m.e.id);
        const subj = esc((m.e.v.mt ? "📅 " : m.e.v.draft ? "✉️ " : "") + m.e.v.s);
        const who = [m.e.v.f, m.e.v.r ? fmtShort(m.e.v.r) : ""].filter(Boolean).join(", ");
        let block = '<div style="margin:0 0 12px"><div dir="' + dirOf(m.e.v.s) + '" style="text-align:left"><b>' +
          (link ? '<a href="' + esc(link) + '" style="color:#1f5fad">' + subj + "</a>" : subj) + "</b>" +
          (who ? ' <span style="color:#8b959d;font-size:11px;white-space:nowrap">' + esc(who) + "</span>" : "") + "</div>";
        m.notes.forEach((n) => {
          const t = n.text.length > o.maxText ? n.text.slice(0, o.maxText) + "…" : n.text;
          const st = statusOf(n.color), ds = dueState(n);
          const meta = [];
          if (o.showStatus || g.title.startsWith("⏰")) meta.push(esc(st.name));
          meta.push(esc(fmtDate(n.updated)));
          if (n.tags && n.tags.length && !g.title.startsWith(TAG_PREFIX)) meta.push(esc(n.tags.map((x) => TAG_PREFIX + x).join(", ")));
          if (n.att) meta.push("📎 " + esc(n.att));
          let pills = "";
          if (ds) pills = " " + pillHtml(dueText(n), PILL[ds]);
          else if (isDone(n)) pills = " " + pillHtml("✓ Done", PILL.done);
          block += '<div style="margin:4px 0 6px 2px;padding-left:9px;border-left:3px solid ' + st.hex + '">' +
            '<div dir="' + dirOf(t) + '" style="text-align:left">' + esc(t).replace(/\n/g, "<br>") + "</div>" +
            '<div style="color:#8b959d;font-size:11px">' + meta.join("&nbsp;&nbsp;") + pills + "</div></div>";
        });
        block += "</div>";
        if (html.length + block.length > BODY_MAX) { skipped++; return; }
        html += block;
      });
    });
    if (skipped) html += '<div style="color:#a8241b;font-size:12px">Shortened: ' + skipped + " emails didn't fit (size limit). Choose fewer categories or a shorter period.</div>";
    return { html: html + "</div>", skipped };
  }
  function countRows(rows) { return { notes: rows.length, mails: new Set(rows.map((r) => r.e.key)).size }; }
  function renderSummaryInfo() {
    const prefs = readPrefs();
    const c = countRows(selectedNotes(prefs));
    const late = allEntries().reduce((s, e) => s + e.notes.filter(isLate).length, 0);
    let txt = c.notes ? pl(c.notes, "note") + " from " + pl(c.mails, "email") : "No notes match these settings";
    if (prefs.dueTop && late) txt += ", plus " + late + " overdue or due today";
    $("sumInfo").textContent = txt;
    $("sumGo").disabled = !c.notes && !(prefs.dueTop && late);
    const xr = excelRows(prefs);
    $("xlInfo").textContent = xr.length ? pl(xr.length, "row") + (prefs.onlyChanged ? " changed since " + (prefs.lastCopy ? fmtDate(prefs.lastCopy) : "the start") : "") : "No rows to copy";
    $("sumCopy").disabled = !xr.length;
    renderStats();
  }
  function renderStats() {
    const all = allEntries();
    let open = 0, late = 0, wait = 0, doneWeek = 0;
    const ws = weekStart();
    all.forEach((e) => e.notes.forEach((n) => {
      if (isOpen(n)) open++;
      if (isLate(n)) late++;
      if (isWait(n) && !isDone(n)) wait++;
      if (isDone(n) && (n.doneAt || 0) >= ws) doneWeek++;
    }));
    $("stOpen").textContent = open; $("stLate").textContent = late; $("stWait").textContent = wait; $("stDone").textContent = doneWeek;
    $("stLateCell").classList.toggle("alert", late > 0);
  }
  function createSummary() {
    const prefs = savePrefs();
    const groups = buildGroups(prefs);
    if (!groups.length) return toast("Nothing to summarise");
    const c = countRows(selectedNotes(prefs));
    const o = { title: "My Notes summary – " + fmtDay(Date.now()), subtitle: pl(c.notes, "note") + " on " + pl(c.mails, "email") + ", " + $("sumRange").selectedOptions[0].textContent.toLowerCase(),
      groups, maxText: NOTE_TEXT_MAX, showStatus: prefs.group !== "label" };
    let out = renderMailHtml(o);
    if (out.skipped) out = renderMailHtml(Object.assign(o, { maxText: 120 }));
    sendNew("My Notes summary " + fmtDay(Date.now()), out.html, prefs.to);
  }
  // Plain text for Teams / chat
  function summaryText(groups, title, subtitle) {
    const lines = [title, subtitle, ""];
    groups.forEach((g) => {
      if (!g.mails.length) return;
      lines.push(g.title + " (" + g.mails.length + ")");
      g.mails.forEach((m) => {
        lines.push("• " + m.e.v.s + (m.e.v.f ? "  (" + m.e.v.f + (m.e.v.r ? ", " + fmtShort(m.e.v.r) : "") + ")" : ""));
        m.notes.forEach((n) => {
          const st = statusOf(n.color), ds = dueState(n);
          const extra = [st.short].concat(ds ? [dueText(n)] : [], isDone(n) ? ["done"] : [], isWait(n) && !isDone(n) ? ["waiting " + waitDays(n) + " wd"] : []);
          lines.push("   – " + n.text.replace(/\s+/g, " ") + "  [" + extra.join(", ") + "]");
        });
      });
      lines.push("");
    });
    return lines.join("\n").trim();
  }
  function copySummaryText() {
    const prefs = savePrefs();
    const groups = buildGroups(prefs);
    if (!groups.length) return toast("Nothing to copy");
    const c = countRows(selectedNotes(prefs));
    const text = summaryText(groups, "My Notes summary – " + fmtDay(Date.now()), pl(c.notes, "note") + " on " + pl(c.mails, "email") + ", " + $("sumRange").selectedOptions[0].textContent.toLowerCase());
    copyPlain(text).then((done) => {
      if (done) { $("copyBox").hidden = true; toast("Summary copied as text. Paste it into Teams."); }
      else { const box = $("copyBox"); box.hidden = false; box.value = text; box.focus(); box.select(); toast("Press Ctrl+C to copy"); }
    });
  }
  async function copyPlain(text) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); return true; } } catch (e) { /* fall through */ }
    try {
      const ta = h("textarea", { style: "position:fixed;left:-9999px;top:0" }); ta.value = text;
      document.body.appendChild(ta); ta.select(); const done = document.execCommand("copy"); ta.remove(); return done;
    } catch (e) { return false; }
  }
  function renderCdfStatus() {
    if (!cdfLink) return;
    const card = $("cdfStatusCard"), list = $("cdfStatusRows");
    const text = ctx ? [subject, ctx.cdfBody, ...emailTags, ...ctx.attachments, ...notes.map((n) => n.text)].join("\n") : "";
    const refs = cdfLink.refs(text);
    card.hidden = !refs.length || !cdfStatus;
    list.replaceChildren();
    if (card.hidden) return;
    cdfLink.statusFor(refs, cdfStatus).forEach((r) => {
      const row = h("div", { class: "cdf-status-row" });
      row.append(h("strong", {}, r.key), h("div", {}, r.missing ? "Missing from the Excel snapshot" :
        [r.status, r.station, r.signature].filter(Boolean).join(" · ") || "No status yet"));
      if (r.notes && r.notes.trim()) {
        const note = h("div", { class: "cdf-excel-note", dir: "auto" }, r.notes);
        row.append(h("small", {}, "CDF Notes · column E"), note);
      }
      list.append(row);
    });
  }
  function adoptCdfStatus() {
    if (!cdfLink) return;
    const shared = cdfLink.readShared(localStore(), cdfLink.LS_STATUS, cdfLink.KIND_STATUS);
    cdfStatus = cdfLink.newer(cdfStatus, shared);
    $("cdfSyncMessage").textContent = cdfStatus
      ? cdfStatus.rows.length + " CDFs · " + new Date(cdfStatus.at).toLocaleString()
      : "Copy CDF status from Excel and paste it here.";
    renderCdfStatus();
  }
  function takeCdfStatus(text) {
    const result = cdfLink.decode(text, cdfLink.KIND_STATUS);
    if (!result.ok) { $("cdfSyncMessage").textContent = result.error; return; }
    cdfStatus = cdfLink.newer(cdfStatus, result.data);
    cdfLink.writeShared(localStore(), cdfLink.LS_STATUS, cdfLink.encode(cdfLink.KIND_STATUS, cdfStatus));
    $("cdfStatusPaste").value = "";
    adoptCdfStatus();
    publishCdfNotes();
  }
  function publishCdfNotes() {
    if (!cdfLink || !cdfStatus) return "";
    const output = [];
    allEntries().forEach((entry) => {
      const mail = entry.v;
      entry.notes.forEach((n) => {
        if (!n.text.trim()) return;
        const body = entry.key === currentKey() ? ctx.cdfBody : "";
        const refs = cdfLink.refs([mail.s, body, ...entry.labels, ...n.tags, n.att, n.text].join("\n"));
        if (!refs.length) return;
        output.push({ refs: refs.map((r) => r.label), text: n.text, state: isDone(n) ? "Done" : isInfo(n) ? "Info" : "Open",
          cat: statusOf(n.color).short, due: n.due, updated: n.updated, subject: mail.s, from: mail.f, received: mail.r });
      });
    });
    const text = cdfLink.encode(cdfLink.KIND_NOTES, { at: new Date().toISOString(), notes: output });
    cdfLink.writeShared(localStore(), cdfLink.LS_NOTES, text);
    return text;
  }
  function wireCdfLink() {
    if (!cdfLink) return;
    const paste = $("cdfStatusPaste"), message = $("cdfSyncMessage");
    $("cdfStatusRead").onclick = () => takeCdfStatus(paste.value);
    $("cdfNotesCopy").onclick = async () => {
      if (!cdfStatus) { message.textContent = "Read the Excel CDF status first."; return; }
      const text = publishCdfNotes();
      const output = $("cdfNotesOutput");
      output.hidden = await copyPlain(text);
      if (!output.hidden) { output.value = text; output.focus(); output.select(); }
      message.textContent = output.hidden ? "Copied. Paste into CDF Updater in Excel." : "Press Ctrl+C, then paste into CDF Updater in Excel.";
    };
    document.addEventListener("paste", (ev) => {
      const text = ev.clipboardData && ev.clipboardData.getData("text/plain");
      if (cdfLink.kindOf(text) !== cdfLink.KIND_STATUS) return;
      if (ev.target !== paste && ev.target.closest?.("input, textarea, [contenteditable=true]")) return;
      ev.preventDefault();
      takeCdfStatus(text);
      if (!ctx || !cdfLink.refs(subject).length) { switchTab("sum"); paste.closest("details").open = true; }
    });
    window.addEventListener("storage", (ev) => {
      if (ev.key === cdfLink.LS_STATUS) { adoptCdfStatus(); publishCdfNotes(); }
    });
    window.addEventListener("focus", adoptCdfStatus);
    adoptCdfStatus();
    publishCdfNotes();
  }

  function sendNew(subj, html, to) {
    const opts = { subject: subj, htmlBody: html };
    if (to) opts.toRecipients = to.split(/[;,\s]+/).filter(Boolean);
    try { MB().displayNewMessageForm(opts); } catch (e) { toast("Couldn't open a new email: " + e.message); }
  }
  function weeklyGroups() {
    const ws = weekStart(), we = ws + 7 * DAY, today = startOfToday();
    const rows = [];
    allEntries().forEach((e) => e.notes.forEach((n) => rows.push({ e, n })));
    const sec = (title, color, test) => groupRows(rows.filter((r) => test(r.n)), () => title, () => color)[0] || { title, color, mails: [] };
    return [
      sec("Overdue", "#d9534f", (n) => !isDone(n) && n.due && dueTs(n.due) < today),
      sec("Due this week", "#d9822b", (n) => !isDone(n) && n.due && dueTs(n.due) >= today && dueTs(n.due) < we),
      sec("Awaiting reply", WAIT_HEX, (n) => !isDone(n) && statusOf(n.color).hex === WAIT_HEX),
      sec("New this week", REVIEW_HEX, (n) => (n.created || n.updated) >= ws),
      sec("Closed this week", DONE_HEX, (n) => isDone(n) && (n.doneAt || 0) >= ws),
    ];
  }
  function createWeekly() {
    const groups = weeklyGroups();
    groups.forEach((g) => g.mails.forEach((m) => sortNotes(m.notes)));
    const count = (i) => groups[i].mails.reduce((s, m) => s + m.notes.length, 0);
    const sub = count(0) + " overdue, " + count(1) + " due this week, " + count(2) + " awaiting reply, " + count(3) + " new, " + count(4) + " closed";
    const out = renderMailHtml({ title: "Weekly review – week of " + fmtDay(weekStart()), subtitle: sub, groups, maxText: 200, showStatus: true });
    sendNew("My Notes weekly review " + fmtDay(weekStart()), out.html, (prefsCache || getPrefs()).to);
  }
  function excelRows(prefs) {
    let rows = selectedNotes(prefs);
    if (prefs.onlyChanged && prefs.lastCopy) rows = rows.filter((r) => (r.n.updated || 0) > prefs.lastCopy);
    return rows;
  }
  function copyForExcel() {
    const prefs = savePrefs();
    const rows = excelRows(prefs);
    if (!rows.length) return toast("No rows to copy");
    const pre = parsePrefixes(prefs.prefixes);
    const cols = prefs.cols.filter((c) => c.on).map((c) => c.k);
    const val = (k, r) => {
      const n = r.n, st = dueState(n);
      switch (k) {
        case "ref": return refsOf(r.e.v.s + " " + n.text + " " + (n.att || ""), pre).join(", ");
        case "stage": return [...new Set(unionTags(r.e.labels, n.tags).map((t) => { const g = stageOf(t); return g ? t + ": " + g.name : ""; }).filter(Boolean))].join(", ");
        case "from": return r.e.v.f || "";
        case "received": return r.e.v.r ? fmtXl(r.e.v.r) : "";
        case "wait": return isWait(n) && !isDone(n) ? String(waitDays(n)) : "";
        case "age": { const d0 = new Date(n.created || n.updated); d0.setHours(0, 0, 0, 0); return String(Math.max(0, Math.round((startOfToday() - d0.getTime()) / DAY))); }
        case "doneOn": return n.doneAt ? fmtXl(n.doneAt) : "";
        case "labels": return unionTags(r.e.labels, n.tags).join(", ");
        case "subject": return r.e.v.s;
        case "status": return statusOf(n.color).name.replace(/^\S+\s/, "");
        case "note": return n.text;
        case "file": return n.att || "";
        case "created": return fmtXl(n.created || n.updated);
        case "updated": return fmtXl(n.updated);
        case "due": return n.due ? fmtDueLong(n.due) : "";
        case "state": return isDone(n) ? "Done" : isInfo(n) ? "Info" : st === "overdue" ? "Overdue" : st === "today" ? "Due today" : "Open";
        case "link": return messageLink(r.e.id);
        default: return "";
      }
    };
    const head = cols.map((k) => EXCEL_COLS.find((x) => x[0] === k)[1]);
    const data = rows.map((r) => cols.map((k) => val(k, r)));
    const all = prefs.header ? [head].concat(data) : data;
    const tsv = all.map((row) => row.map((c) => (/[\t\n"]/.test(c) ? '"' + String(c).replace(/"/g, '""') + '"' : c)).join("\t")).join("\r\n");
    const html = "<table>" + (prefs.header ? "<tr>" + head.map((x) => "<th>" + esc(x) + "</th>").join("") + "</tr>" : "") +
      data.map((row) => "<tr>" + row.map((c, i) => "<td>" + (cols[i] === "link" && c ? '<a href="' + esc(c) + '">Open</a>' : esc(c).replace(/\n/g, "<br>")) + "</td>").join("") + "</tr>").join("") + "</table>";
    copyRich(html, tsv).then((done) => {
      if (done) {
        $("copyBox").hidden = true;
        savePrefs(Object.assign(readPrefs(), { lastCopy: Date.now(), cols: prefs.cols }));
        renderSummaryInfo();
        toast(pl(rows.length, "row") + " copied. Paste into Excel.");
      } else {
        const box = $("copyBox");
        box.hidden = false; box.value = tsv; box.focus(); box.select();
        toast("Press Ctrl+C to copy, then paste into Excel");
      }
    });
  }
  async function copyRich(html, text) {
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([text], { type: "text/plain" }) })]);
        return true;
      }
    } catch (e) { /* fall through */ }
    try {
      const d = h("div", { contenteditable: "true", style: "position:fixed;left:-9999px;top:0", html });
      document.body.appendChild(d);
      const r = document.createRange(); r.selectNodeContents(d);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
      const done = document.execCommand("copy");
      sel.removeAllRanges(); d.remove();
      return done;
    } catch (e) { return false; }
  }

  // ----- backup and restore -----
  function backupPayload(dropDone) {
    const idx = JSON.parse(JSON.stringify(getIndex()));
    if (dropDone) Object.keys(idx).forEach((k) => {
      idx[k].n = (idx[k].n || []).filter((n) => statusOf(n.color).hex !== DONE_HEX);
      if (!idx[k].n.length) delete idx[k];
    });
    return { v: 2, at: Date.now(), idx, tags: getTagStore(), tpl: getTemplates(), prefs: prefsCache || getPrefs() };
  }
  function createBackup() {
    let p = backupPayload(false);
    let data = LZString.compressToBase64(JSON.stringify(p));
    let partial = false;
    if (data.length > BODY_MAX - 3000) { p = backupPayload(true); data = LZString.compressToBase64(JSON.stringify(p)); partial = true; }
    if (data.length > BODY_MAX - 3000) return toast("The backup is too big for one email");
    const n = Object.values(p.idx).reduce((s, v) => s + (v.n || []).length, 0);
    const lines = data.match(/.{1,76}/g).join("\n");
    const html = '<div style="font-family:Segoe UI,Arial,sans-serif;font-size:14px;color:#1d2731">' +
      '<div style="font-size:18px;font-weight:600">My Notes backup – ' + fmtDay(p.at) + "</div>" +
      "<p>" + pl(n, "note") + " on " + pl(Object.keys(p.idx).length, "email") + ", " + pl(p.tags.names.length, "label") + ", " + pl(p.tpl.length, "quick note") + "." +
      (partial ? " Done notes were left out to fit in one email." : "") + "</p>" +
      "<p>To restore: open this email, then open My Notes and click Restore. The notes themselves stay on your emails; this backup restores the overview, labels, quick notes and settings.</p>" +
      '<pre style="font-family:Consolas,monospace;font-size:9px;color:#8b959d;white-space:pre-wrap">MYNOTES-BACKUP-BEGIN\n' + lines + "\nMYNOTES-BACKUP-END</pre></div>";
    sendNew(BACKUP_SUBJECT + " " + fmtDay(p.at), html, (MB().userProfile || {}).emailAddress || "");
  }
  function detectBackup() {
    backupFound = null;
    if (!ctx || ctx.compose || !String(subject).startsWith(BACKUP_SUBJECT) || !ctx.item.body) { renderBackup(); return; }
    ctx.item.body.getAsync(Office.CoercionType.Text, (r) => {
      if (!ok(r)) return;
      const m = String(r.value).match(/MYNOTES-BACKUP-BEGIN([\s\S]*?)MYNOTES-BACKUP-END/);
      if (!m) return;
      try {
        const p = JSON.parse(LZString.decompressFromBase64(m[1].replace(/\s+/g, "")));
        if (p && p.v === 2 && p.idx) { backupFound = p; renderBackup(); }
      } catch (e) { /* not a valid backup */ }
    });
  }
  async function restoreBackup() {
    const p = backupFound;
    if (!p) return;
    const yes = await dialog({ title: "Restore this backup?", ok: "Restore",
      text: "Emails, labels and quick notes from " + fmtDay(p.at) + " are added to what you have now. Newer notes are kept." });
    if (!yes) return;
    const idx = getIndex();
    Object.keys(p.idx).forEach((k) => { if (!idx[k] || (idx[k].u || 0) < (p.idx[k].u || 0)) idx[k] = p.idx[k]; });
    setIndex(idx);
    const st = getTagStore();
    (p.tags.names || []).forEach((t) => { if (!st.names.some((x) => lc(x) === lc(t))) st.names.push(t); });
    saveTagStore(st);
    const tpl = getTemplates();
    (p.tpl || []).forEach((t) => { if (!tpl.some((x) => lc(x.text) === lc(t.text))) tpl.push(t); });
    setTemplates(tpl.slice(-12));
    backupFound = null;
    renderAll();
    toast("Backup restored");
  }

  // ===================================================================
  // Rendering
  // ===================================================================
  function renderAll() {
    renderHeader();
    renderQuick();
    renderNotes();
    renderThread();
    renderReply();
    renderRequests();
    renderBackup();
    renderActions();
    refreshBadges();
    if (tab === "today") renderToday();
    if (tab === "all") renderIndex();
    if (tab === "tag") renderTags();
    if (tab === "sum") renderSummaryInfo();
  }
  function renderHeader() {
    renderCdfStatus();
    const kind = !ctx ? "note" : ctx.meeting ? "cal" : ctx.compose ? "compose" : "mail";
    $("tbIcon").innerHTML = svg(kind, 15);
    $("subject").textContent = !ctx ? "Select an email to see its notes" : subject || (ctx.meeting ? "(no title)" : ctx.compose ? "(new email)" : "(no subject)");
    $("subject").setAttribute("dir", "auto");
    const open = notes.filter(isOpen).length, info = notes.filter(isInfo).length, done = notes.filter(isDone).length;
    const parts = [];
    if (open) parts.push(open + " open");
    if (info) parts.push(info + " info");
    if (done) parts.push(done + " done");
    $("tbNotes").textContent = !notes.length ? "None" : parts.join(", ");
    $("tabItemName").textContent = !ctx ? "Email" : ctx.meeting ? "Meeting" : ctx.compose ? "Draft" : "Email";
    // next due on this item
    const nd = notes.filter((n) => dueState(n)).sort((a, b) => dueTs(a.due) - dueTs(b.due))[0];
    const dv = $("tbDue");
    dv.className = "tb-v" + (nd ? " " + dueState(nd) : "");
    dv.textContent = !ctx ? "–" : !nd ? "No date" : dueState(nd) === "today" ? "Today" : dueState(nd) === "overdue" ? dueText(nd) : fmtShort(dueTs(nd.due));
    $("tbDueCell").title = nd ? "Nearest due date of the open notes on this email (“" + nd.text.slice(0, 50) + "”). Click to change it."
      : notes.some((n) => !isDone(n) && !isInfo(n)) ? "No open note on this email has a due date. Click to set one." : "Write a note to give this email a due date";
    const th = threadEntries();
    const thN = th.reduce((s, e) => s + e.notes.length, 0);
    $("tbThread").textContent = !ctx || !ctx.conv ? "–" : thN ? pl(thN, "note") + " · " + pl(th.length, "email") : "No notes";
    $("tbThreadCell").title = thN ? pl(thN, "note") + " written on " + pl(th.length, "other email") + " of this conversation (earlier emails, replies, forwards). Click to see them."
      : "No notes on the other emails of this conversation";
    $("tbThreadCell").classList.toggle("link", !!thN);
    const used = spaceUsed();
    const pct = Math.round(used * 100);
    $("tbSpace").style.width = Math.min(100, pct) + "%";
    $("tbSpaceCell").classList.toggle("warn", used > 0.7 && used <= 0.9);
    $("tbSpaceCell").classList.toggle("full", used > 0.9);
    $("tbSpacePct").textContent = pct + "%";
    $("tbSpaceCell").title = "Note space on this email: " + pct + "% of about 2,500 characters.";
    $("spaceNote").hidden = used <= 0.7;
    $("spaceNote").textContent = pct + "% of note space used";
  }
  function renderNotes() {
    const open = notes.filter((n) => !isDone(n));
    const done = notes.filter(isDone);
    $("count").textContent = open.length;
    $("count").hidden = !open.length;
    const ul = $("notes");
    ul.innerHTML = "";
    if (ctx && !notes.length) ul.appendChild(emptyState("No notes on this email yet", "Write one above, or pick a quick note."));
    else if (ctx && !open.length) ul.appendChild(emptyState("Everything here is done", "Done notes are below. Delete them when you no longer need them.", "check"));
    open.sort((a, b) => isInfo(a) - isInfo(b) || (a.due ? dueTs(a.due) : 9e15) - (b.due ? dueTs(b.due) : 9e15) || b.updated - a.updated)
      .forEach((n) => ul.appendChild(noteEl(n)));
    $("doneWrap").hidden = !done.length;
    const dl = $("doneNotes");
    dl.innerHTML = "";
    if (done.length) {
      $("doneToggle").innerHTML = svg(showDone ? "chevD" : "chevR", 14) + "<span>Done (" + done.length + ")</span>";
      $("doneToggle").setAttribute("aria-expanded", showDone);
      $("doneClear").innerHTML = svg("trash", 14) + "<span>" + (open.length ? "Delete done notes" : "Delete all notes") + "</span>";
      dl.hidden = !showDone;
      done.sort((a, b) => b.updated - a.updated).forEach((n) => dl.appendChild(noteEl(n)));
    }
    renderHeader();
    renderActions();
  }
  function noteEl(n) {
    const st = statusOf(n.color), done = isDone(n), ds = dueState(n);
    const edited = n.updated - n.created > 1500;
    const li = h("li", { class: "note" + (done ? " done" : "") + (editingId === n.id ? " is-editing" : ""), style: "--c:" + st.hex });
    li.appendChild(h("div", { class: "note-head" },
      h("span", { class: "st-pill" }, h("i", { style: "background:" + st.hex }), st.short),
      ds ? h("span", { class: "due " + ds, html: svg("clock", 11) + "<span>" + esc(dueText(n)) + "</span>" }) : null,
      waitChip(n),
      n.who ? h("span", { class: "asker", title: n.who + " asked for this", html: svg("user", 11) + "<bdi>" + esc(n.who) + "</bdi>" }) : null));
    li.appendChild(h("div", { class: "note-text", dir: "auto", text: n.text }));
    if (n.tags && n.tags.length) li.appendChild(h("div", { class: "note-tags" }, n.tags.map((t) => tagChip(t, () => { switchTab("tag"); openTag(t); }))));
    const actions = h("div", { class: "note-actions" },
      isInfo(n) ? null : iconBtn(done ? "undo" : "check", done ? "Reopen" : "Mark as done", () => toggleDone(n.id), done ? "" : "ok"),
      court(n) === "mine" ? iconBtn("send", "Hand over – I answered, now waiting for them", () => mutate(() => { const x = notes.find((y) => y.id === n.id); if (x) { x.color = WAIT_HEX; x.since = Date.now(); x.updated = Date.now(); } }, "Moved to their court"))
        : court(n) === "theirs" ? iconBtn("undo", "Back to my court", () => mutate(() => { const x = notes.find((y) => y.id === n.id); if (x) { x.color = NOTE_HEX; x.since = undefined; x.updated = Date.now(); } }, "Back in your court")) : null,
      !done && !isInfo(n) ? iconBtn("snooze", n.due ? "Move the due date" : "Set a due date", (ev) => snoozeMenu(ev.currentTarget, n.due,
        (v) => mutate(() => { const x = notes.find((y) => y.id === n.id); if (x) { x.due = v; x.updated = Date.now(); } }, v ? "Due " + fmtShort(dueTs(v)) : "Due date removed"))) : null,
      n.due && !done ? iconBtn("cal", "Add a reminder to my calendar", () => addToCalendar(n)) : null,
      iconBtn("edit", "Edit", () => editNote(n.id)),
      iconBtn("trash", "Delete", () => deleteNote(n.id), "danger"));
    const foot = h("div", { class: "note-foot" },
      h("span", { class: "muted", text: (edited ? "Edited " : "") + fmtDate(n.updated) }),
      n.att ? h("span", { class: "att", title: n.att, html: svg("clip", 11) + "<bdi>" + esc(n.att) + "</bdi>" }) : null,
      n.hist && n.hist.length ? h("button", { class: "linkbtn small", "aria-expanded": openHist.has(n.id),
        title: "Earlier versions of this note", html: svg("history", 12) + "<span>History (" + n.hist.length + ")</span>",
        onclick: () => { openHist.has(n.id) ? openHist.delete(n.id) : openHist.add(n.id); renderNotes(); } }) : null,
      actions);
    li.appendChild(foot);
    li.title = "Double-click to edit · right-click for more";
    li.ondblclick = (ev) => {
      if (ev.target.closest("button, a, input, textarea, select")) return;
      try { window.getSelection().removeAllRanges(); } catch (x) { /* ignore */ }
      editNote(n.id);
    };
    li.oncontextmenu = (ev) => { if (ev.target.closest("input, textarea")) return; ev.preventDefault(); localNoteMenu(ev, n); };
    if (n.hist && n.hist.length && openHist.has(n.id)) {
      li.appendChild(h("ol", { class: "hist" }, n.hist.map((x) => h("li", null,
        h("div", { class: "note-text", dir: "auto", text: x.t }), h("div", { class: "muted small", text: "Written " + fmtDate(x.u) })))));
    }
    return li;
  }
  // ----- right-click menus -----
  const at = (ev) => ({ getBoundingClientRect: () => ({ left: ev.clientX, right: ev.clientX, top: ev.clientY, bottom: ev.clientY }) });
  function localNoteMenu(ev, n) {
    const done = isDone(n), find = () => notes.find((y) => y.id === n.id);
    const items = [{ label: "Edit", hint: "Double-click", onClick: () => editNote(n.id) }];
    if (!isInfo(n)) items.push({ label: done ? "Reopen" : "Mark as done", onClick: () => toggleDone(n.id) });
    if (court(n) === "mine") items.push({ label: "Hand over", hint: "waiting for them", onClick: () => mutate(() => { const x = find(); if (x) { x.color = WAIT_HEX; x.since = Date.now(); x.updated = Date.now(); } }, "Moved to their court") });
    else if (court(n) === "theirs") items.push({ label: "Back to my court", onClick: () => mutate(() => { const x = find(); if (x) { x.color = NOTE_HEX; x.since = undefined; x.updated = Date.now(); } }, "Back in your court") });
    if (!done && !isInfo(n)) items.push({ label: n.due ? "Move the due date…" : "Set a due date…", onClick: () => snoozeMenu(at(ev), n.due,
      (v) => mutate(() => { const x = find(); if (x) { x.due = v; x.updated = Date.now(); } }, v ? "Due " + fmtShort(dueTs(v)) : "Due date removed")) });
    items.push({ label: "Copy text", onClick: () => copyPlain(n.text).then((okk) => toast(okk ? "Note copied" : "Couldn't copy")) });
    items.push({ label: "Delete", danger: true, onClick: () => deleteNote(n.id) });
    popover(at(ev), items);
  }
  // a note on another email: done/reopen/due here, editing opens that email
  function remoteEdit(e, n) {
    if (isLabelEntry(e)) return editLabelNote(e, n);
    const pend = rsGet(PEND_KEY) || {};
    pend[n.id] = Object.assign({}, pend[n.id] || {}, { edit: 1, at: Date.now() });
    rsSet(PEND_KEY, pend);
    safely("editFlag", () => { const ls = localStore(); if (ls) ls.setItem("myNotesEdit", JSON.stringify({ id: n.id, at: Date.now() })); });
    toast("Opening the email to edit the note…");
    setTimeout(() => openEmail(e.id), 700); // give Outlook a moment to save the request first
  }
  function remoteNoteMenu(ev, e, n) {
    const done = isDone(n);
    const items = [{ label: "Edit", hint: isLabelEntry(e) ? "" : "opens the email", onClick: () => remoteEdit(e, n) }];
    if (!isInfo(n)) items.push({ label: done ? "Reopen" : "Mark as done", onClick: () => remoteUpdate(e, n.id, done ? { reopen: 1, done: 0 } : { done: 1, reopen: 0 }, done ? "Note reopened" : "Marked as done") });
    if (!done && !isInfo(n)) {
      items.push(court(n) === "mine" ? { label: "Hand over", hint: "waiting for them", onClick: () => handOver(e, n) } : { label: "Back to my court", onClick: () => backToMe(e, n) });
      items.push({ label: n.due ? "Move the due date…" : "Set a due date…", onClick: () => snoozeMenu(at(ev), n.due,
        (v) => remoteUpdate(e, n.id, { due: v }, v ? "Due " + fmtShort(dueTs(v)) : "Due date removed")) });
    }
    if (isLabelEntry(e)) items.push({ label: "Delete", danger: true, onClick: () => deleteLabelNote(e, n) });
    else {
      items.push({ label: "Open this email", onClick: () => openEmail(e.id) });
      const l = latestInThread(e);
      if (l !== e) items.push({ label: "Open the latest email", hint: fmtShort(l.v.r || l.v.u), onClick: () => openEmail(l.id) });
    }
    items.push({ label: "Copy text", onClick: () => copyPlain(n.text).then((okk) => toast(okk ? "Note copied" : "Couldn't copy")) });
    popover(at(ev), items);
  }
  function wireRemoteNote(el, e, n) {
    el.oncontextmenu = (ev) => { ev.preventDefault(); remoteNoteMenu(ev, e, n); };
    el.ondblclick = (ev) => { if (ev.target.closest("button, a")) return; remoteEdit(e, n); };
    el.title = "Double-click to edit · right-click for more";
    return el;
  }
  function waitChip(n) {
    if (!isWait(n) || isDone(n)) return null;
    const d = waitDays(n), lim = waitAlertDays();
    return h("span", { class: "wait" + (d >= lim ? " long" : ""), title: d + " workdays since this was marked as awaiting reply" + (d >= lim ? ". Longer than your " + lim + "-workday limit." : ""),
      html: svg("reply", 11) + "<span>" + (d ? "Waiting " + d + " wd" : "Waiting since today") + "</span>" });
  }
  function waitAlertDays() { const v = parseInt((prefsCache || getPrefs()).waitAlert, 10); return isNaN(v) ? 3 : v; }
  function emptyState(title, text, iconName) {
    return h("li", { class: "empty" },
      h("div", { class: "empty-art", html: iconName === "check" ? svg("check", 22) : svg("note", 22) }),
      h("div", { class: "empty-title", text: title }), text ? h("div", { class: "empty-text", text }) : null);
  }
  function renderNewer() {
    const box = $("newerBox");
    if (!box) return;
    box.hidden = true;
    if (!ctx || ctx.compose || ctx.meeting || !ctx.conv) return;
    const key = currentKey();
    const mine = { key, v: { cv: ctx.conv, r: ctx.received || 0 } };
    const l = latestInThread(mine);
    if (!l || l === mine || l.key === key || (l.v.r || 0) <= (ctx.received || 0) + 60000) return;
    box.hidden = false;
    box.innerHTML = "";
    box.appendChild(h("button", { class: "newer", title: "Open the newer email", onclick: () => openEmail(l.id) },
      ic("reply", 13), h("span", { text: "Newer in this thread: " }), h("bdi", { text: (l.v.f ? l.v.f + ", " : "") + fmtShort(l.v.r) })));
  }
  function renderThread() {
    safely("newer", renderNewer);
    const wrap = $("threadWrap");
    const th = threadEntries();
    const thN = th.reduce((s, e) => s + e.notes.length, 0);
    wrap.hidden = !thN;
    if (!thN) return;
    $("threadToggle").innerHTML = svg(threadOpen ? "chevD" : "chevR", 14) + svg("thread", 14) +
      "<span>In this thread: " + thN + (thN > 1 ? " notes" : " note") + " on " + th.length + (th.length > 1 ? " other emails" : " other email") + "</span>";
    $("threadToggle").setAttribute("aria-expanded", threadOpen);
    const body = $("threadBody");
    body.hidden = !threadOpen;
    body.innerHTML = "";
    th.sort((a, b) => b.v.u - a.v.u).forEach((e) => body.appendChild(mailBlock(e, e.notes)));
    renderHeader();
  }
  function renderReply() {
    const box = $("replyBox");
    box.hidden = !replyCands.length;
    if (!replyCands.length) return;
    const list = $("replyList");
    list.innerHTML = "";
    replyCands.slice(0, 4).forEach((c) => list.appendChild(h("li", null,
      h("div", { class: "note-text", dir: "auto", text: c.n.text }),
      h("div", { class: "reply-meta" }, h("bdi", { class: "muted small", text: c.e.v.s }),
        h("span", { class: "reply-btns" },
          h("button", { class: "btn sm", title: "Their answer needs work from you", onclick: () => { replyCands = replyCands.filter((x) => x !== c); backToMe(c.e, c.n); }, html: svg("undo", 13) + "<span>Back to me</span>" }),
          h("button", { class: "btn sm primary", onclick: () => markRemoteDone(c), html: svg("check", 13) + "<span>Done</span>" }))))));
  }
  function renderBackup() {
    const box = $("restoreBox");
    box.hidden = !backupFound;
    if (!backupFound) return;
    const p = backupFound;
    const n = Object.values(p.idx).reduce((s, v) => s + (v.n || []).length, 0);
    $("restoreText").textContent = "From " + fmtDay(p.at) + ": " + pl(n, "note") + " on " + pl(Object.keys(p.idx).length, "email") + ", " +
      pl((p.tags.names || []).length, "label") + ", " + pl((p.tpl || []).length, "quick note") + ".";
  }
  function renderActions() {
    const open = notes.filter((n) => !isDone(n)).length;
    const read = ctx && !ctx.compose;
    $("actions").hidden = !ctx || !open;
    $("actReply").hidden = !read;
    $("actReplyAll").hidden = !read;
    $("actInsert").hidden = !(ctx && ctx.compose);
  }
  function attention() {
    const lim = waitAlertDays();
    const out = { late: 0, long: 0 };
    allEntries().forEach((e) => e.notes.forEach((n) => {
      if (court(n) === "mine" && isLate(n)) out.late++;
      else if (court(n) === "theirs" && waitDays(n) >= lim) out.long++;
    }));
    return out;
  }
  function refreshBadges() {
    safely("rail", renderRail);
    const a = attention();
    const todayMarks = Object.values(getTagStore().marks || {}).filter((m) => m.lvl === "today").length;
    const total = a.late + a.long + todayMarks;
    $("dueCount").hidden = !total;
    $("dueCount").textContent = total;
    $("dueCount").title = a.late + " overdue or due today" + (a.long ? ", " + a.long + " waiting too long" : "") + (todayMarks ? ", " + pl(todayMarks, "label") + " to answer today" : "");
  }

  // ----- Today tab -----
  function renderToday() {
    const body = $("todayBody");
    body.innerHTML = "";
    const lim = waitAlertDays();
    const rows = [];
    allEntries().forEach((e) => e.notes.forEach((n) => { if (n.id && isOpen(n)) rows.push({ e, n }); }));
    const mine = rows.filter((r) => court(r.n) === "mine"), theirs = rows.filter((r) => court(r.n) === "theirs");
    const late = mine.filter((r) => isLate(r.n)).length, long = theirs.filter((r) => waitDays(r.n) >= lim).length;
    const doneWeek = allEntries().reduce((s0, e) => s0 + e.notes.filter((n) => isDone(n) && (n.doneAt || 0) >= weekStart()).length, 0);

    body.appendChild(h("div", { class: "today-lead" },
      h("div", { class: "today-date", text: new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) }),
      h("div", { class: "today-sum muted", text: doneWeek ? pl(doneWeek, "item") + " closed this week" : "Nothing closed this week yet" })));
    // scoreboard
    const cell = (cls, label, n, sub, target) => h("button", { class: "court " + cls, onclick: () => { const t = $(target); if (t) t.scrollIntoView({ block: "start", behavior: "smooth" }); } },
      h("span", { class: "court-k", text: label }), h("b", { text: n }), h("span", { class: "court-sub" + (sub.alert ? " alert" : ""), text: sub.text }));
    body.appendChild(h("div", { class: "courts", role: "group", "aria-label": "Courts" },
      cell("mine", "My court", mine.length, late ? { text: late + " overdue or due today", alert: true } : { text: mine.length ? "on time" : "nothing to do" }, "courtMine"),
      cell("theirs", "Their court", theirs.length, long ? { text: long + " waiting too long", alert: true } : { text: theirs.length ? "waiting" : "nothing pending" }, "courtTheirs")));

    safely("marked", () => {
      const st = getTagStore();
      const marked = Object.values(st.marks || {}).filter((m) => MARKS[m.lvl] && allTagNames().some((x) => lc(x) === lc(m.name)))
        .sort((a, b) => (a.lvl === b.lvl ? (a.at || 0) - (b.at || 0) : a.lvl === "today" ? -1 : 1));
      if (!marked.length) return;
      const sec = h("div", { class: "today-sec marked", style: "--c:#e0602b" }, h("h3", { class: "today-h" }, h("span", { text: "Labels to answer" }), h("span", { class: "today-n", text: String(marked.length) })));
      const ul = h("ul", { class: "mk-list" });
      marked.forEach((m) => {
        const rowsL = tagRows(m.name).filter((r) => !isLabelEntry(r.e)).sort((a, b) => (b.e.v.r || b.e.v.u || 0) - (a.e.v.r || a.e.v.u || 0));
        const latest = rowsL.find((r) => openable(r.e));
        ul.appendChild(h("li", { class: "mk-row " + MARKS[m.lvl].cls },
          h("button", { class: "mk-name", title: "Open the label", onclick: () => { switchTab("tag"); openTag(m.name); } },
            h("span", { text: MARKS[m.lvl].icon }), h("bdi", { text: m.name })),
          latest ? h("button", { class: "mk-mail linkbtn", title: "Open the latest email", onclick: () => openEmail(latestInThread(latest.e).id) },
            h("bdi", { text: (latest.e.v.f ? latest.e.v.f + " · " : "") + fmtShort(latest.e.v.r || latest.e.v.u) })) : h("span", { class: "muted small", text: "no email yet" }),
          h("button", { class: "ibtn sm", title: "Answered – clear the mark", "aria-label": "Clear the mark on " + m.name, onclick: () => setMark(m.name, null), html: svg("check", 13) })));
      });
      sec.appendChild(ul);
      body.appendChild(sec);
    });
    if (!rows.length) {
      body.appendChild(h("ul", { class: "notes" }, emptyState("All clear", "Items you owe show up in My court. Items you're waiting for show up in Their court.", "check")));
      return;
    }
    // ---- my court
    const secs = [
      { title: "Overdue", color: "#d9534f", rows: mine.filter((r) => dueState(r.n) === "overdue").sort((a, b) => dueTs(a.n.due) - dueTs(b.n.due)) },
      { title: "Due today", color: "#d9822b", rows: mine.filter((r) => dueState(r.n) === "today") },
      { title: "This week", color: "#1f5fad", rows: mine.filter((r) => dueState(r.n) === "soon").sort((a, b) => dueTs(a.n.due) - dueTs(b.n.due)) },
      { title: "Later or no date", color: "#8a94a0", rows: mine.filter((r) => !dueState(r.n) || dueState(r.n) === "later").sort((a, b) => (a.n.due ? dueTs(a.n.due) : 9e15) - (b.n.due ? dueTs(b.n.due) : 9e15) || (a.n.created || 0) - (b.n.created || 0)), fold: true },
    ];
    const mineWrap = h("section", { class: "court-block", id: "courtMine" }, h("h2", { class: "court-h mine" }, h("span", { text: "My court" }), h("span", { class: "court-hint", text: "you owe an answer or an action" })));
    if (!mine.length) mineWrap.appendChild(h("div", { class: "court-empty", text: "Nothing in your court." }));
    secs.forEach((x) => {
      if (!x.rows.length) return;
      const folded = x.fold && !todayOpen[x.title];
      const sec = h("div", { class: "today-sec", style: "--c:" + x.color },
        h("h3", { class: "today-h" }, x.fold ? h("button", { class: "sec-toggle", "aria-expanded": !folded, onclick: () => { todayOpen[x.title] = folded; renderToday(); },
          html: svg(folded ? "chevR" : "chevD", 12) + "<span>" + esc(x.title) + "</span>" }) : h("span", { text: x.title }), h("span", { class: "today-n", text: x.rows.length })));
      if (!folded) x.rows.forEach((r) => sec.appendChild(todayRow(r.e, r.n)));
      mineWrap.appendChild(sec);
    });
    body.appendChild(mineWrap);
    // ---- their court, grouped by person
    const theirWrap = h("section", { class: "court-block", id: "courtTheirs" }, h("h2", { class: "court-h theirs" }, h("span", { text: "Their court" }), h("span", { class: "court-hint", text: "you're waiting for them" })));
    if (!theirs.length) theirWrap.appendChild(h("div", { class: "court-empty", text: "You're not waiting for anyone." }));
    const groups = new Map();
    theirs.forEach((r) => {
      const who = (r.n.who || r.e.v.cp || "").trim() || "Someone";
      const k = lc(who).split(" ")[0];
      if (!groups.has(k)) groups.set(k, { who, rows: [], addr: r.e.v.ca || "" });
      const g = groups.get(k);
      g.rows.push(r);
      if (!g.addr && r.e.v.ca) g.addr = r.e.v.ca;
      if (r.e.v.cp && r.e.v.cp.length > g.who.length && lc(r.e.v.cp).startsWith(k)) g.who = r.e.v.cp;
    });
    [...groups.values()].sort((a, b) => Math.max(...b.rows.map((r) => waitDays(r.n))) - Math.max(...a.rows.map((r) => waitDays(r.n)))).forEach((g) => {
      g.rows.sort((a, b) => waitDays(b.n) - waitDays(a.n));
      const oldest = waitDays(g.rows[0].n);
      const sec = h("div", { class: "person" + (oldest >= lim ? " long" : "") },
        h("div", { class: "person-h" },
          avatar(g.who),
          h("div", { class: "person-name" }, h("bdi", { text: g.who }), h("span", { class: "muted", text: pl(g.rows.length, "item") + ", oldest " + (oldest ? oldest + " wd" : "today") })),
          h("button", { class: "btn sm", title: "Email " + g.who.split(" ")[0] + " a reminder with these items", onclick: () => nudge(g), html: svg("bell", 12) + "<span>Remind</span>" })));
      g.rows.forEach((r) => sec.appendChild(todayRow(r.e, r.n)));
      theirWrap.appendChild(sec);
    });
    body.appendChild(theirWrap);
  }
  const todayOpen = {};
  function avatar(name) {
    const parts = String(name || "?").trim().split(/\s+/);
    const ini = ((parts[0] || "?")[0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
    return h("span", { class: "avatar", style: "--t:" + tagPalette(name || "?")[1], text: ini, "aria-hidden": "true" });
  }
  // A polite reminder email listing everything you're waiting for from one person
  function nudge(g) {
    const first = g.who.split(" ")[0];
    const byMail = new Map();
    g.rows.forEach((r) => { if (!byMail.has(r.e.key)) byMail.set(r.e.key, { e: r.e, notes: [] }); byMail.get(r.e.key).notes.push(r.n); });
    const refs = [...new Set(g.rows.flatMap((r) => r.e.tags))].slice(0, 4);
    let html = '<div style="font-family:Segoe UI,Arial,sans-serif;font-size:14px;color:#1d2731"><p>Hi ' + esc(first) + ",</p>" +
      "<p>A quick reminder about the open items below. Could you please update me on their status?</p>";
    byMail.forEach((m) => {
      html += '<p style="margin:12px 0 4px"><b>' + esc(m.e.v.s) + "</b></p><ul style=\"margin:0 0 0 18px;padding:0\">";
      m.notes.forEach((n) => { html += '<li dir="' + dirOf(n.text) + '" style="margin:2px 0">' + esc(n.text) + ' <span style="color:#8b959d">(open ' + waitDays(n) + " workdays)</span></li>"; });
      html += "</ul>";
    });
    html += "<p>Thank you,</p></div>";
    const opts = { subject: "Open items" + (refs.length ? " – " + refs.join(", ") : ""), htmlBody: html };
    if (g.addr) opts.toRecipients = [g.addr];
    try { MB().displayNewMessageForm(opts); } catch (e) { toast("Couldn't open a new email"); }
  }
  function todayRow(e, n) {
    const st = statusOf(n.color), ds = dueState(n);
    const row = h("div", { class: "trow", style: "--c:" + st.hex });
    row.appendChild(h("div", { class: "note-text", dir: "auto", text: n.text }));
    row.appendChild(h("div", { class: "trow-meta" },
      h("button", { class: "trow-subj", title: e.v.mt ? "Open meeting" : "Open the latest email in this thread", onclick: () => openLatest(e) },
        ic(e.v.mt ? "cal" : "mail", 12), h("bdi", { text: e.v.s })),
      ds ? h("span", { class: "due " + ds, text: dueText(n) }) : null, waitChip(n),
      h("span", { class: "trow-actions" },
        iconBtn("check", "Mark as done", () => remoteUpdate(e, n.id, { done: 1 }, "Marked as done"), "ok"),
        court(n) === "mine" ? iconBtn("send", "Hand over – I answered, now waiting for them", () => handOver(e, n))
          : iconBtn("undo", "Back to my court – their answer needs work from me", () => backToMe(e, n)),
        iconBtn("snooze", n.due ? "Move the due date" : "Set a due date", (ev) => snoozeMenu(ev.currentTarget, n.due,
          (v) => remoteUpdate(e, n.id, { due: v }, v ? "Due " + fmtShort(dueTs(v)) : "Due date removed"))))));
    wireRemoteNote(row, e, n);
    if (n.who && court(n) === "mine") row.querySelector(".trow-meta").insertBefore(h("span", { class: "asker", title: n.who + " asked for this", html: svg("user", 11) + "<bdi>" + esc(n.who) + "</bdi>" }), row.querySelector(".trow-meta").children[1] || null);
    return row;
  }

  // ----- All notes tab -----
  function firstDue(ns) { return ns.filter((n) => dueState(n)).sort((a, b) => dueTs(a.due) - dueTs(b.due))[0]; }
  function renderIndex() {
    const q = lc($("search").value.trim());
    const f = $("idxFilter").value;
    const list = $("index");
    list.innerHTML = "";
    const entries = allEntries()
      .filter((e) => !q || lc(e.v.s + " " + e.tags.join(" ") + " " + e.notes.map((n) => n.text + " " + n.att).join(" ")).includes(q))
      .filter((e) => {
        if (f === "open") return e.notes.some(isOpen);
        if (f === "done") return e.notes.some(isDone);
        if (f === "due") return e.notes.some((n) => dueState(n));
        if (f === "late") return e.notes.some(isLate);
        if (f === "wait") return e.notes.some((n) => isWait(n) && !isDone(n));
        if (f === "meet") return !!e.v.mt;
        if (f === "tagged") return e.tags.length > 0;
        return true;
      })
      .sort((a, b) => {
        if (f === "due" || f === "late") return dueTs(firstDue(a.notes).due) - dueTs(firstDue(b.notes).due);
        return b.v.u - a.v.u;
      });
    if (!entries.length) {
      list.appendChild(emptyState(q || f !== "all" ? "Nothing matches" : "No notes yet",
        q || f !== "all" ? "Try another word or filter." : "Notes you write on emails show up here."));
    }
    entries.forEach((e) => {
      const open = e.notes.filter(isOpen);
      const fd = firstDue(e.notes);
      const latest = (open.length ? open : e.notes).slice().sort((x, y) => y.updated - x.updated)[0];
      const tags = e.tags.slice(0, 3);
      const dots = [...new Set(e.notes.map((n) => statusOf(n.color).hex))];
      list.appendChild(h("li", null, h("button", { class: "row", title: "Open the latest email in this thread", onclick: () => openLatest(e) },
        h("div", { class: "row-top" },
          h("span", { class: "row-subj" }, ic(e.v.mt ? "cal" : e.v.draft ? "compose" : "mail", 13), h("bdi", { text: e.v.s })),
          fd ? h("span", { class: "pill " + dueState(fd), text: dueText(fd) }) : null),
        e.v.f || e.v.r ? h("div", { class: "row-from muted" }, e.v.f ? h("bdi", { text: e.v.f }) : null, e.v.r ? h("span", { text: (e.v.f ? " · " : "") + fmtShort(e.v.r) }) : null) : null,
        h("div", { class: "row-sub" },
          h("span", { class: "dots" }, dots.map((c) => h("i", { style: "background:" + c }))),
          h("span", { class: "muted", text: !e.notes.length ? "Labeled, no notes" : [open.length + " open", e.notes.filter(isInfo).length ? e.notes.filter(isInfo).length + " info" : "", e.notes.filter(isDone).length ? e.notes.filter(isDone).length + " done" : ""].filter(Boolean).join(", ") })),
        latest ? h("div", { class: "row-prev", dir: "auto", text: latest.text.replace(/\s+/g, " ").slice(0, 90) }) : null,
        tags.length ? h("div", { class: "row-tags" }, tags.map((t) => tagChip(t))) : null)));
    });
    const used = indexUsage();
    $("storeBar").style.width = Math.round(used * 100) + "%";
    $("storeText").textContent = "Overview storage " + Math.round(used * 100) + "% used. When it fills up, the oldest done notes leave the overview first. They stay on their emails.";
    $("storeWrap").classList.toggle("warn", used > 0.85);
  }

  // ===================================================================
  // Dialogs, tabs, toast, wiring
  // ===================================================================
  function dialog(o) {
    return new Promise((resolve) => {
      const m = $("modal"), inp = $("modalInput"), okb = $("modalOk"), cancel = $("modalCancel");
      $("modalTitle").textContent = o.title;
      $("modalText").textContent = o.text || "";
      $("modalText").hidden = !o.text;
      const ml = $("modalList");
      ml.innerHTML = "";
      ml.hidden = !o.list;
      (o.list || []).forEach(([k, v]) => ml.appendChild(h("li", null, h("kbd", { text: k }), h("span", { text: v }))));
      $("modalIcon").innerHTML = o.danger ? svg("alert", 18) : o.input ? svg("tag", 18) : o.list ? svg("kbd", 18) : svg("note", 18);
      $("modalIcon").className = "modal-ic" + (o.danger ? " danger" : "");
      okb.textContent = o.ok;
      okb.className = "btn " + (o.danger ? "danger" : "primary");
      cancel.hidden = !!o.alert;
      inp.hidden = !o.input;
      inp.maxLength = o.maxLength || 40;
      inp.value = o.value || "";
      m.hidden = false;
      const close = (yes) => {
        m.hidden = true;
        okb.onclick = cancel.onclick = m.onclick = null;
        document.removeEventListener("keydown", onKey, true);
        resolve(yes ? (o.input ? inp.value : true) : (o.input ? null : false));
      };
      const onKey = (e) => {
        if (e.key === "Escape") { e.preventDefault(); close(false); }
        if (e.key === "Enter" && o.input && document.activeElement === inp) { e.preventDefault(); close(true); }
        if (e.key === "Tab") { // keep focus inside the dialog
          const f = [inp, cancel, okb].filter((x) => !x.hidden);
          const i = f.indexOf(document.activeElement);
          e.preventDefault();
          f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
      };
      okb.onclick = () => close(true);
      cancel.onclick = () => close(false);
      m.onclick = (e) => { if (e.target === m) close(false); };
      document.addEventListener("keydown", onKey, true);
      if (o.input) { inp.focus(); inp.select(); } else if (o.alert) okb.focus(); else cancel.focus();
    });
  }
  const confirmDialog = (title, text, okLabel) => dialog({ title, text, ok: okLabel, danger: true });
  const promptDialog = (title, text, value, okLabel) => dialog({ title, text, value, ok: okLabel, input: true });

  const SHORTCUTS = [
    ["Alt+N", "New note (focus the note field)"], ["Ctrl+Enter", "Save the note"], ["Esc", "Cancel editing / close menus"],
    ["Alt+D", "Insert today's date"], ["Alt+T", "Due today"], ["Alt+L", "Add a label to the note"],
    ["Alt+1 … Alt+6", "Status: Note, Urgent, Review, Waiting, Done, Info"], ["Alt+E", "Label the email"], ["Alt+/", "This list"],
  ];
  function showShortcuts() {
    dialog({ title: "Keyboard shortcuts", ok: "Close", alert: true, list: SHORTCUTS });
  }
  function onGlobalKey(e) {
    if (!$("modal").hidden) return;
    if (e.key === "Escape") { if (popEl) { e.preventDefault(); closePopover(); } return; }
    if (!e.altKey || e.ctrlKey || e.metaKey) return;
    const openComposer = () => { switchTab("item"); $("composer").classList.add("open"); };
    if (e.code === "KeyN") { e.preventDefault(); openComposer(); if (!editingId) resetComposer(); $("input").focus(); }
    else if (e.code === "KeyL") { e.preventDefault(); openComposer(); $("tagInput").focus(); }
    else if (e.code === "KeyE") { e.preventDefault(); switchTab("item"); $("elInput").focus(); }
    else if (e.code === "KeyT") { e.preventDefault(); openComposer(); setDue("today", document.querySelector('#dueChips button[data-due="today"]')); $("input").focus(); }
    else if (e.code === "KeyD") { e.preventDefault(); openComposer(); insertToday(); }
    else if (e.code === "Slash") { e.preventDefault(); showShortcuts(); }
    else if (/^Digit[1-6]$/.test(e.code)) { e.preventDefault(); openComposer(); setColor(STATUS[parseInt(e.code.slice(5), 10) - 1].hex); }
  }
  function switchTab(which) {
    tab = which;
    closePopover();
    ["item", "today", "all", "tag", "sum"].forEach((t) => {
      $("tab-" + t).setAttribute("aria-selected", which === t);
      $("view-" + t).hidden = which !== t;
    });
    if (which === "today") renderToday();
    if (which === "all") renderIndex();
    if (which === "tag") renderTags();
    if (which === "sum") renderSummaryInfo();
    safely("rail", renderRail);
  }
  let toastTimer;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
  }

  function wireUi() {
    $("input").addEventListener("input", updateComposerState);
    // collapse the empty composer a moment after it loses focus, so a double-click on a note isn't knocked off target
    let closeT = 0;
    $("composer").addEventListener("focusout", () => { const c = $("composer"); c.classList.add("closing"); clearTimeout(closeT); closeT = setTimeout(() => c.classList.remove("closing"), 450); });
    $("composer").addEventListener("focusin", () => { clearTimeout(closeT); $("composer").classList.remove("closing"); });
    $("input").addEventListener("keydown", (e) => {
      // Enter saves; Shift+Enter starts a new line (Ctrl+Enter still saves)
      if (e.key === "Enter" && !e.shiftKey && !e.altKey && !e.isComposing && e.keyCode !== 229) {
        e.preventDefault();
        if ($("input").value.trim()) saveNote();
      }
      if (e.key === "Escape" && editingId) resetComposer();
    });
    $("save").onclick = saveNote;
    $("cancel").onclick = resetComposer;
    $("tplSave").onclick = saveAsTemplate;
    $("insDate").onclick = insertToday;
    $("tplEdit").onclick = () => { const p = $("tplPanel"); p.hidden = !p.hidden; $("tplEdit").setAttribute("aria-expanded", !p.hidden); };
    $("dueClear").onclick = () => { $("due").value = ""; document.querySelectorAll("#dueChips button").forEach((b) => b.setAttribute("aria-pressed", "false")); };
    document.querySelectorAll("#dueChips button").forEach((b) => { b.onclick = () => setDue(b.dataset.due, b); });
    $("doneToggle").onclick = () => { showDone = !showDone; renderNotes(); };
    $("doneClear").onclick = deleteDone;
    $("threadToggle").onclick = () => { threadOpen = !threadOpen; renderThread(); };
    $("tbDueCell").onclick = () => {
      if (!ctx || !props) return;
      const open = notes.filter((n) => !isDone(n) && !isInfo(n));
      if (!open.length) { switchTab("item"); $("input").focus(); return; }
      const target = open.filter((n) => n.due).sort((a, b) => dueTs(a.due) - dueTs(b.due))[0] || open.slice().sort((a, b) => (b.created || 0) - (a.created || 0))[0];
      snoozeMenu($("tbDueCell"), target.due, (v) => mutate(() => { const x = notes.find((y) => y.id === target.id); if (x) { x.due = v; x.updated = Date.now(); } },
        v ? "“" + target.text.slice(0, 30) + "” due " + fmtShort(dueTs(v)) : "Due date removed"));
    };
    $("tbThreadCell").onclick = () => { if (threadEntries().length) { switchTab("item"); threadOpen = true; renderThread(); $("threadWrap").scrollIntoView({ block: "start" }); } };
    $("replyDismiss").onclick = dismissReply;
    $("restoreGo").onclick = restoreBackup;
    $("actReply").onclick = () => replyWithNotes(false);
    $("actReplyAll").onclick = () => replyWithNotes(true);
    $("actInsert").onclick = () => insertHtml(notesHtml(notes.filter((n) => !isDone(n))), "Notes inserted");
    ["item", "today", "all", "tag", "sum"].forEach((t) => { $("tab-" + t).onclick = () => { if (t === "tag") openTagName = null; switchTab(t); }; });
    $("search").addEventListener("input", renderIndex);
    $("idxFilter").onchange = renderIndex;
    // labels
    const inp = $("tagInput");
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === "," || e.key === ";" || (e.key === "Tab" && inp.value.trim())) { e.preventDefault(); addTagFromInput(); }
      else if (e.key === "Backspace" && !inp.value && draftTags.length) { draftTags.pop(); renderTagComposer(); }
    });
    inp.addEventListener("change", () => { if (allTagNames().some((t) => lc(t) === lc(inp.value.trim()))) addTagFromInput(); });
    $("tagSearch").addEventListener("input", renderTags);
    const sel = $("tagSort");
    TAG_SORTS.forEach((x) => sel.appendChild(h("option", { value: x.id, text: x.name })));
    sel.onchange = () => { const st = getTagStore(); st.sort = sel.value; st.sortDir = ""; saveTagStore(st); renderTags(); renderRail(); };
    $("tagSortDir").onclick = () => {
      const st = getTagStore();
      st.sortDir = sortChoice(st).dir === "asc" ? "desc" : "asc";
      saveTagStore(st); renderTags(); renderRail();
    };
    $("tagNew").onclick = newTag;
    $("tagBack").onclick = () => { openTagName = null; renderTags(); renderRail(); };
    $("loadRetry").onclick = () => loadItem();
    safely("mbx", () => {
      $("mbxId").value = getTagStore().graphId || "";
      const state = (t, bad) => { $("mbxState").textContent = t; $("mbxState").style.color = bad ? "var(--danger)" : ""; };
      if (getTagStore().graphId) state("Set up");
      $("mbxTest").onclick = async () => {
        const v = $("mbxId").value.trim();
        const st = getTagStore(); st.graphId = v; saveTagStore(st); msalApp = null;
        if (!v) { state("Off"); return; }
        if (!/^[0-9a-f-]{36}$/i.test(v)) { state("That doesn't look like an Application (client) ID", true); return; }
        state("Connecting…");
        try {
          const tok = await graphToken(true);
          const r = await fetch("https://graph.microsoft.com/v1.0/me/messages?$top=1&$select=id", { headers: { Authorization: "Bearer " + tok } });
          state(r.ok ? "Works – moved emails will be found in all folders" : "Signed in, but reading mail was refused (" + r.status + "). Mail.Read permission is missing or not consented.", !r.ok);
        } catch (e) { state("Couldn't connect: " + ((e && (e.errorMessage || e.message)) || e).toString().slice(0, 160), true); }
      };
    });
    safely("pinTip", () => {
      const st = getTagStore();
      $("pinTip").hidden = !!st.pinTip;
      $("pinTipOk").onclick = () => { const t = getTagStore(); t.pinTip = 1; saveTagStore(t); $("pinTip").hidden = true; };
    });
    $("tagGcc").onclick = () => openGcc(openTagName);
    $("tagGccSet").onclick = () => { const st = getTagStore(); if (st.gcc) delete st.gcc[lc(openTagName)]; saveTagStore(st); openGcc(openTagName); };
    $("tagFolder").onclick = () => filesMenu($("tagFolder"), openTagName);
    const fr = $("filesRoot"), gb = $("gccBase");
    fr.value = getTagStore().filesRoot || FILES_DEF; gb.value = getTagStore().gccBase || GCC_DEF;
    fr.onchange = () => { const st = getTagStore(); st.filesRoot = fr.value.trim() || FILES_DEF; saveTagStore(st); toast("Folder saved"); };
    const fx = $("filesExt");
    fx.value = getTagStore().filesExt === undefined ? ".pdf" : getTagStore().filesExt;
    fx.onchange = () => { const st = getTagStore(); let v = fx.value.trim(); if (v && v[0] !== ".") v = "." + v; st.filesExt = v; fx.value = v; saveTagStore(st); toast("File type saved"); };
    gb.onchange = () => { const st = getTagStore(); st.gccBase = gb.value.trim() || GCC_DEF; saveTagStore(st); toast("GCC address saved"); };
    const closePop = () => { if (popDialog) { try { popDialog.close(); } catch (e) { /* ignore */ } popDialog = null; } unpop(); };
    $("popBtn").onclick = () => (POPOUT ? toParent({ t: "close" }) : popDialog ? closePop() : openPopout());
    $("popBack").onclick = closePop;
    $("popLostClose").onclick = () => closeSelf();
    $("popLostKeep").onclick = () => { clearInterval(lostT); lostKept = true; $("popLost").hidden = true; };
    const jmp = $("tagJump");
    jmp.checked = getTagStore().jump !== false;
    jmp.onchange = () => { const st = getTagStore(); st.jump = jmp.checked; saveTagStore(st); };
    $("tagRename").onclick = renameTag;
    $("tagDelete").onclick = deleteTag;
    $("tagMail").onclick = emailLabel;
    $("tagInsert").onclick = insertLabel;
    $("tagLabelHere").onclick = () => { addEmailTag(openTagName); renderTags(); };
    const el = $("elInput");
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === "," || e.key === ";" || (e.key === "Tab" && el.value.trim())) { e.preventDefault(); addEmailTagFromInput(); }
      else if (e.key === "Backspace" && !el.value && emailTags.length) removeEmailTag(emailTags[emailTags.length - 1]);
    });
    el.addEventListener("change", () => { if (allTagNames().some((t) => lc(t) === lc(el.value.trim()))) addEmailTagFromInput(); });
    $("tagAddHere").onclick = () => { $("tagNoteBox").hidden = false; $("tagNoteInput").focus(); };
    const tni = $("tagNoteInput");
    tni.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); if (addLabelNote(openTagName, tni.value)) tni.value = ""; }
      if (e.key === "Escape") { tni.value = ""; tni.blur(); }
    });
    $("tagNoteSave").onclick = () => { if (addLabelNote(openTagName, tni.value)) tni.value = ""; };
    $("tagByStage").onchange = () => { const st = getTagStore(); st.byStage = $("tagByStage").checked; saveTagStore(st); renderTags(); };
    $("tagAuto").onchange = () => {
      const st = getTagStore(); st.autoLabel = $("tagAuto").checked; saveTagStore(st);
      toast(st.autoLabel ? "Emails join a label's dossier automatically" : "Automatic labels turned off");
      if (st.autoLabel && ctx && !ctx.compose) autoLabel();
    };
    const picked = () => requests.filter((r) => !isTracked(r) && reqPick[r.q]);
    $("reqAdd").onclick = () => addPicked(picked());
    $("reqOne").onclick = () => addPicked(picked(), true);
    $("reqIgnore").onclick = () => {
      const rest = requests.filter((r) => !isTracked(r) && (!reqPick[r.q] || $("reqIgnore").textContent === "Not requests"));
      rest.forEach((r) => hideRequest(r));
      reqOpen = false; renderRequests();
      toast(rest.length === 1 ? "Ignored" : rest.length + " ignored");
    };
    $("tagHasNotes").onchange = () => {
      const st = getTagStore(); st.hasNotes = $("tagHasNotes").checked; saveTagStore(st); syncCategory();
      toast(st.hasNotes ? "Emails with notes get the “📓 Notes” category" : "“📓 Notes” category turned off");
    };
    $("tagCats").onchange = () => {
      const st = getTagStore(); st.cats = $("tagCats").checked; saveTagStore(st); syncCategory();
      toast(st.cats ? "Labels now show as categories" : "Label categories turned off");
    };
    $("ver").textContent = "v" + VERSION;
    $("startReload").onclick = () => location.reload();
    $("startCopy").onclick = () => copyPlain("My Notes v" + VERSION + "\n" + navigator.userAgent + "\n" + startErrors.join("\n")).then((y) => toast(y ? "Details copied" : "Couldn't copy"));
    $("kbdHelp").onclick = showShortcuts;
    document.addEventListener("keydown", onGlobalKey, true);
    window.addEventListener("resize", () => { const r = $("quickRow"); r.classList.toggle("fade", r.scrollWidth > r.clientWidth + 2); });
  }
})();

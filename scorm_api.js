
var apiHandle = null;
function getAPI() {
  if (apiHandle) return apiHandle;
  var win = window;
  while (win) {
    try { if (win.API) return apiHandle = win.API; } catch (e) {}
    if (win.parent === win) break;
    win = win.parent;
  }
  return null;
}
function LMSInitialize() { var API = getAPI(); if (API) API.LMSInitialize(""); }
function LMSFinish() { var API = getAPI(); if (API) API.LMSFinish(""); }
function LMSSetValue(name, value) { var API = getAPI(); if (API) API.LMSSetValue(name, value); }
function LMSCommit() { var API = getAPI(); if (API) API.LMSCommit(""); }
function LMSSetScore(score){
  LMSSetValue("cmi.core.score.raw", String(score));
  if(score>=60){ LMSSetValue("cmi.core.lesson_status","completed"); }
  else{ LMSSetValue("cmi.core.lesson_status","failed"); }
  LMSCommit();
}

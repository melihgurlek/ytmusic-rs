if (typeof globalThis.structuredClone === "undefined") {
  globalThis.structuredClone = function (value) {
    return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
  };
}
// The solver (yt-dlp/ejs 0.9+) takes meriyah and astring through require(); here they are the
// globals their UMD builds define.
if (typeof globalThis.require === "undefined") {
  globalThis.require = function (name) {
    var found = globalThis[name];
    if (!found) throw new Error("no module " + name);
    return found;
  };
}

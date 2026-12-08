/* Shared rating color palette for Baseball Game Quality UI */
(function () {
  const THEMES = {
    savant_supernova: {
      name: "Baseball Savant RdBu (Supernova 10.0)",
      s3: { bg: "#2166AC", fg: "#FFFFFF", hex: "#2166AC" },
      s4: { bg: "#67A9CF", fg: "#0B2239", hex: "#67A9CF" },
      s5: { bg: "#EBE5E0", fg: "#262626", hex: "#DDD5CE", shadow: "inset 0 0 0 1px #D4CCC5" },
      s6: { bg: "#EF8A62", fg: "#231008", hex: "#EF8A62" },
      s7: { bg: "#DF4B57", fg: "#FFFFFF", hex: "#DF4B57" },
      s8: { bg: "#C81E32", fg: "#FFFFFF", hex: "#C81E32" },
      s9: { bg: "#8F1020", fg: "#FFFFFF", hex: "#8F1020" },
      s10: {
        bg: "linear-gradient(135deg, #EC4899 0%, #A855F7 52%, #4F46E5 100%)",
        fg: "#FFFFFF",
        hex: "#A855F7",
        shadow: "inset 0 0 0 1px rgba(251, 207, 232, 0.5), 0 1px 6px rgba(168, 85, 247, 0.55)",
        grad: [[0, "#EC4899"], [0.52, "#A855F7"], [1, "#4F46E5"]],
      },
    },
  };

  const currentKey = "savant_supernova";

  function applyThemeCSS() {
    localStorage.setItem("ratingTheme", currentKey);
    const t = THEMES[currentKey];
    let st = document.getElementById("rating-theme-style");
    if (!st) {
      st = document.createElement("style");
      st.id = "rating-theme-style";
      document.head.appendChild(st);
    }
    st.textContent = ["s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"].map((k) => {
      const c = t[k] || (k === "s10" ? t.s9 : t.s4);
      const sh = c.shadow ? `box-shadow: ${c.shadow};` : "box-shadow: none;";
      return `.${k} { background: ${c.bg} !important; color: ${c.fg} !important; ${sh} }`;
    }).join("\n");
  }

  window.RATING_THEMES = THEMES;
  window.getActiveTheme = () => THEMES[currentKey];
  window.themeTierHex = (r) => {
    const v = Math.round(Number(r) * 10) / 10;
    const t = THEMES[currentKey];
    return v >= 10.0 ? (t.s10 || t.s9).hex
      : v >= 9.0 ? t.s9.hex
      : v >= 8.0 ? t.s8.hex
      : v >= 6.9 ? t.s7.hex
      : v >= 5.6 ? t.s6.hex
      : v >= 4.6 ? t.s5.hex
      : v >= 3.5 ? t.s4.hex
      : (t.s3 || t.s4).hex;
  };
  window.initThemeChooser = (selectEl) => {
    applyThemeCSS();
    if (selectEl) selectEl.style.display = "none";
  };

  applyThemeCSS();
})();

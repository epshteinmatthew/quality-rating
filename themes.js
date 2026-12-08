/* Shared rating color palettes + live theme chooser for Baseball Game Quality UI */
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
    savant_exact: {
      name: "Baseball Savant RdBu (Deep Crimson 9+)",
      s3: { bg: "#2166AC", fg: "#FFFFFF", hex: "#2166AC" },
      s4: { bg: "#67A9CF", fg: "#0B2239", hex: "#67A9CF" },
      s5: { bg: "#EBE5E0", fg: "#262626", hex: "#DDD5CE", shadow: "inset 0 0 0 1px #D4CCC5" },
      s6: { bg: "#EF8A62", fg: "#231008", hex: "#EF8A62" },
      s7: { bg: "#D22D49", fg: "#FFFFFF", hex: "#D22D49" },
      s8: { bg: "#B2182B", fg: "#FFFFFF", hex: "#B2182B" },
      s9: {
        bg: "linear-gradient(135deg, #D22D49 0%, #991B1B 55%, #5C0B16 100%)",
        fg: "#FFFFFF",
        hex: "#881326",
        shadow: "inset 0 0 0 1px rgba(254, 202, 202, 0.45), 0 1px 5px rgba(178, 24, 43, 0.45)",
        grad: [[0, "#D22D49"], [0.55, "#991B1B"], [1, "#5C0B16"]],
      },
    },
    savant_gold: {
      name: "Baseball Savant RdBu (Gold 9+)",
      s3: { bg: "#2166AC", fg: "#FFFFFF", hex: "#2166AC" },
      s4: { bg: "#67A9CF", fg: "#0B2239", hex: "#67A9CF" },
      s5: { bg: "#EBE5E0", fg: "#262626", hex: "#DDD5CE", shadow: "inset 0 0 0 1px #D4CCC5" },
      s6: { bg: "#EF8A62", fg: "#231008", hex: "#EF8A62" },
      s7: { bg: "#D22D49", fg: "#FFFFFF", hex: "#D22D49" },
      s8: { bg: "#B2182B", fg: "#FFFFFF", hex: "#B2182B" },
      s9: {
        bg: "linear-gradient(135deg, #FEF08A 0%, #FACC15 50%, #D97706 100%)",
        fg: "#111111",
        hex: "#EAB308",
        shadow: "inset 0 0 0 1px rgba(161, 98, 7, 0.55), 0 1px 4px rgba(234, 179, 8, 0.45)",
        grad: [[0, "#FEF08A"], [0.5, "#FACC15"], [1, "#D97706"]],
      },
    },
    savant_black_gold: {
      name: "Baseball Savant RdBu (Black-Gold 9+)",
      s3: { bg: "#2166AC", fg: "#FFFFFF", hex: "#2166AC" },
      s4: { bg: "#67A9CF", fg: "#0B2239", hex: "#67A9CF" },
      s5: { bg: "#EBE5E0", fg: "#262626", hex: "#DDD5CE", shadow: "inset 0 0 0 1px #D4CCC5" },
      s6: { bg: "#EF8A62", fg: "#231008", hex: "#EF8A62" },
      s7: { bg: "#D22D49", fg: "#FFFFFF", hex: "#D22D49" },
      s8: { bg: "#B2182B", fg: "#FFFFFF", hex: "#B2182B" },
      s9: {
        bg: "linear-gradient(135deg, #18181B 0%, #27272A 50%, #713F12 100%)",
        fg: "#FDE047",
        hex: "#18181B",
        shadow: "inset 0 0 0 1.5px #EAB308, 0 1px 4px rgba(234, 179, 8, 0.35)",
        grad: [[0, "#18181B"], [0.5, "#27272A"], [1, "#713F12"]],
      },
    },
    ember_red_hi_blue: {
      name: "Ember: Light Orange → Dark Red (Blue 9+)",
      s4: { bg: "#FDE2C8", fg: "#5C3414", hex: "#F7CBA0" },
      s5: { bg: "#FBAD6B", fg: "#431E06", hex: "#F59E56" },
      s6: { bg: "#F97316", fg: "#FFFFFF", hex: "#F97316" },
      s7: { bg: "#DC2626", fg: "#FFFFFF", hex: "#DC2626" },
      s8: { bg: "#880D1E", fg: "#FFFFFF", hex: "#880D1E" },
      s9: {
        bg: "linear-gradient(135deg, #38BDF8 0%, #2563EB 52%, #1D4ED8 100%)",
        fg: "#FFFFFF",
        hex: "#2563EB",
        shadow: "inset 0 0 0 1px rgba(191, 219, 254, 0.45), 0 1px 5px rgba(37, 99, 235, 0.45)",
        grad: [[0, "#38BDF8"], [0.52, "#2563EB"], [1, "#1D4ED8"]],
      },
    },
    ember_red_hi_black: {
      name: "Ember: Light Orange → Dark Red (Black-Gold 9+)",
      s4: { bg: "#FDE2C8", fg: "#5C3414", hex: "#F7CBA0" },
      s5: { bg: "#FBAD6B", fg: "#431E06", hex: "#F59E56" },
      s6: { bg: "#F97316", fg: "#FFFFFF", hex: "#F97316" },
      s7: { bg: "#DC2626", fg: "#FFFFFF", hex: "#DC2626" },
      s8: { bg: "#880D1E", fg: "#FFFFFF", hex: "#880D1E" },
      s9: {
        bg: "linear-gradient(135deg, #18181B 0%, #27272A 50%, #713F12 100%)",
        fg: "#FDE047",
        hex: "#18181B",
        shadow: "inset 0 0 0 1.5px #EAB308, 0 1px 4px rgba(234, 179, 8, 0.35)",
        grad: [[0, "#18181B"], [0.5, "#27272A"], [1, "#713F12"]],
      },
    },
    flare_orange_hi_blue: {
      name: "Flare: Dark Red → Light Orange (Blue 9+)",
      s4: { bg: "#7F1D1D", fg: "#FFFFFF", hex: "#7F1D1D" },
      s5: { bg: "#B91C1C", fg: "#FFFFFF", hex: "#B91C1C" },
      s6: { bg: "#DC4A26", fg: "#FFFFFF", hex: "#DC4A26" },
      s7: { bg: "#F97316", fg: "#FFFFFF", hex: "#F97316" },
      s8: { bg: "#FDBA74", fg: "#431407", hex: "#FB923C" },
      s9: {
        bg: "linear-gradient(135deg, #38BDF8 0%, #2563EB 52%, #1D4ED8 100%)",
        fg: "#FFFFFF",
        hex: "#2563EB",
        shadow: "inset 0 0 0 1px rgba(191, 219, 254, 0.45), 0 1px 5px rgba(37, 99, 235, 0.45)",
        grad: [[0, "#38BDF8"], [0.52, "#2563EB"], [1, "#1D4ED8"]],
      },
    },
    flare_orange_hi_emerald: {
      name: "Flare: Dark Red → Light Orange (Emerald 9+)",
      s4: { bg: "#7F1D1D", fg: "#FFFFFF", hex: "#7F1D1D" },
      s5: { bg: "#B91C1C", fg: "#FFFFFF", hex: "#B91C1C" },
      s6: { bg: "#DC4A26", fg: "#FFFFFF", hex: "#DC4A26" },
      s7: { bg: "#F97316", fg: "#FFFFFF", hex: "#F97316" },
      s8: { bg: "#FDBA74", fg: "#431407", hex: "#FB923C" },
      s9: {
        bg: "linear-gradient(135deg, #34D399 0%, #059669 52%, #047857 100%)",
        fg: "#FFFFFF",
        hex: "#059669",
        shadow: "inset 0 0 0 1px rgba(167, 243, 208, 0.45), 0 1px 5px rgba(5, 150, 105, 0.45)",
        grad: [[0, "#34D399"], [0.52, "#059669"], [1, "#047857"]],
      },
    },
    mono_red_gold: {
      name: "Mono: Red Saturation → Gold 9+",
      s4: { bg: "#E5DCDC", fg: "#525252", hex: "#D6C5C5" },
      s5: { bg: "#D6B2B2", fg: "#3B1E1E", hex: "#C99E9E" },
      s6: { bg: "#D47272", fg: "#FFFFFF", hex: "#D47272" },
      s7: { bg: "#DC2E2E", fg: "#FFFFFF", hex: "#DC2E2E" },
      s8: { bg: "#B90E0A", fg: "#FFFFFF", hex: "#B90E0A" },
      s9: {
        bg: "linear-gradient(135deg, #FEF08A 0%, #FACC15 50%, #D97706 100%)",
        fg: "#111111",
        hex: "#EAB308",
        shadow: "inset 0 0 0 1px rgba(161, 98, 7, 0.55), 0 1px 4px rgba(234, 179, 8, 0.45)",
        grad: [[0, "#FEF08A"], [0.5, "#FACC15"], [1, "#D97706"]],
      },
    },
    mono_red_blue: {
      name: "Mono: Red Saturation → Electric Blue 9+",
      s4: { bg: "#E5DCDC", fg: "#525252", hex: "#D6C5C5" },
      s5: { bg: "#D6B2B2", fg: "#3B1E1E", hex: "#C99E9E" },
      s6: { bg: "#D47272", fg: "#FFFFFF", hex: "#D47272" },
      s7: { bg: "#DC2E2E", fg: "#FFFFFF", hex: "#DC2E2E" },
      s8: { bg: "#B90E0A", fg: "#FFFFFF", hex: "#B90E0A" },
      s9: {
        bg: "linear-gradient(135deg, #38BDF8 0%, #2563EB 52%, #1D4ED8 100%)",
        fg: "#FFFFFF",
        hex: "#2563EB",
        shadow: "inset 0 0 0 1px rgba(191, 219, 254, 0.45), 0 1px 5px rgba(37, 99, 235, 0.45)",
        grad: [[0, "#38BDF8"], [0.52, "#2563EB"], [1, "#1D4ED8"]],
      },
    },
    mono_red_obsidian: {
      name: "Mono: Red Saturation → Black-Gold 9+",
      s4: { bg: "#E5DCDC", fg: "#525252", hex: "#D6C5C5" },
      s5: { bg: "#D6B2B2", fg: "#3B1E1E", hex: "#C99E9E" },
      s6: { bg: "#D47272", fg: "#FFFFFF", hex: "#D47272" },
      s7: { bg: "#DC2E2E", fg: "#FFFFFF", hex: "#DC2E2E" },
      s8: { bg: "#B90E0A", fg: "#FFFFFF", hex: "#B90E0A" },
      s9: {
        bg: "linear-gradient(135deg, #18181B 0%, #27272A 50%, #713F12 100%)",
        fg: "#FDE047",
        hex: "#18181B",
        shadow: "inset 0 0 0 1.5px #EAB308, 0 1px 4px rgba(234, 179, 8, 0.35)",
        grad: [[0, "#18181B"], [0.5, "#27272A"], [1, "#713F12"]],
      },
    },
    mono_green_gold: {
      name: "Mono: Green Saturation → Gold 9+",
      s4: { bg: "#DDE4DF", fg: "#4B5550", hex: "#C8D5CC" },
      s5: { bg: "#B0CBB8", fg: "#1F3B28", hex: "#9ABDA5" },
      s6: { bg: "#5BA173", fg: "#FFFFFF", hex: "#5BA173" },
      s7: { bg: "#169447", fg: "#FFFFFF", hex: "#169447" },
      s8: { bg: "#046C38", fg: "#FFFFFF", hex: "#046C38" },
      s9: {
        bg: "linear-gradient(135deg, #FEF08A 0%, #FACC15 50%, #D97706 100%)",
        fg: "#111111",
        hex: "#EAB308",
        shadow: "inset 0 0 0 1px rgba(161, 98, 7, 0.55), 0 1px 4px rgba(234, 179, 8, 0.45)",
        grad: [[0, "#FEF08A"], [0.5, "#FACC15"], [1, "#D97706"]],
      },
    },
    mono_blue_gold: {
      name: "Mono: Blue Saturation → Gold 9+",
      s4: { bg: "#DEE3EC", fg: "#4B5563", hex: "#C9D3E3" },
      s5: { bg: "#AEC0DE", fg: "#1E293B", hex: "#99B0D6" },
      s6: { bg: "#5E86D1", fg: "#FFFFFF", hex: "#5E86D1" },
      s7: { bg: "#2563EB", fg: "#FFFFFF", hex: "#2563EB" },
      s8: { bg: "#1E3A8A", fg: "#FFFFFF", hex: "#1E3A8A" },
      s9: {
        bg: "linear-gradient(135deg, #FEF08A 0%, #FACC15 50%, #D97706 100%)",
        fg: "#111111",
        hex: "#EAB308",
        shadow: "inset 0 0 0 1px rgba(161, 98, 7, 0.55), 0 1px 4px rgba(234, 179, 8, 0.45)",
        grad: [[0, "#FEF08A"], [0.5, "#FACC15"], [1, "#D97706"]],
      },
    },
    classic: {
      name: "Theme: Classic Spectrum",
      s4: { bg: "#DC0C00", fg: "#FFFFFF", hex: "#DC0C00" },
      s5: { bg: "#ED7E07", fg: "#FFFFFF", hex: "#ED7E07" },
      s6: { bg: "#D9AF00", fg: "#FFFFFF", hex: "#D9AF00" },
      s7: { bg: "#00C424", fg: "#FFFFFF", hex: "#00C424" },
      s8: { bg: "#00ADC4", fg: "#FFFFFF", hex: "#00ADC4" },
      s9: {
        bg: "linear-gradient(135deg, #4F46E5 0%, #374DF5 55%, #1D4ED8 100%)",
        fg: "#FFFFFF",
        hex: "#374DF5",
        shadow: "0 1px 4px rgba(55, 77, 245, 0.35)",
        grad: [[0, "#4F46E5"], [0.55, "#374DF5"], [1, "#1D4ED8"]],
      },
    },
    prestige: {
      name: "Theme: Ballpark Prestige (Violet 9+)",
      s4: { bg: "#C81E1E", fg: "#FFFFFF", hex: "#C81E1E" },
      s5: { bg: "#D97706", fg: "#FFFFFF", hex: "#D97706" },
      s6: { bg: "#65A30D", fg: "#FFFFFF", hex: "#65A30D" },
      s7: { bg: "#15803D", fg: "#FFFFFF", hex: "#15803D" },
      s8: { bg: "#0F766E", fg: "#FFFFFF", hex: "#0F766E" },
      s9: {
        bg: "linear-gradient(135deg, #A855F7 0%, #7C3AED 55%, #4C1D95 100%)",
        fg: "#FFFFFF",
        hex: "#7C3AED",
        shadow: "inset 0 0 0 1px rgba(216, 180, 254, 0.4), 0 1px 4px rgba(124, 58, 237, 0.45)",
        grad: [[0, "#A855F7"], [0.55, "#7C3AED"], [1, "#4C1D95"]],
      },
    },
    ballpark: {
      name: "Theme: Championship Gold (Gold 9+)",
      s4: { bg: "#BE123C", fg: "#FFFFFF", hex: "#BE123C" },
      s5: { bg: "#64748B", fg: "#FFFFFF", hex: "#64748B" },
      s6: { bg: "#16A34A", fg: "#FFFFFF", hex: "#16A34A" },
      s7: { bg: "#0F766E", fg: "#FFFFFF", hex: "#0F766E" },
      s8: { bg: "#1E3A8A", fg: "#FFFFFF", hex: "#1E3A8A" },
      s9: {
        bg: "linear-gradient(135deg, #FEF08A 0%, #FACC15 50%, #D97706 100%)",
        fg: "#111111",
        hex: "#EAB308",
        shadow: "inset 0 0 0 1px rgba(161, 98, 7, 0.55), 0 1px 4px rgba(234, 179, 8, 0.45)",
        grad: [[0, "#FEF08A"], [0.5, "#FACC15"], [1, "#D97706"]],
      },
    },
    chrome: {
      name: "Theme: Topps Chrome (Holo 9+)",
      s4: { bg: "#B91C1C", fg: "#FFFFFF", hex: "#B91C1C" },
      s5: { bg: "#78716C", fg: "#FFFFFF", hex: "#78716C" },
      s6: { bg: "#0D9488", fg: "#FFFFFF", hex: "#0D9488" },
      s7: { bg: "#059669", fg: "#FFFFFF", hex: "#059669" },
      s8: { bg: "#1D4ED8", fg: "#FFFFFF", hex: "#1D4ED8" },
      s9: {
        bg: "linear-gradient(135deg, #06B6D4 0%, #6366F1 50%, #EC4899 100%)",
        fg: "#FFFFFF",
        hex: "#818CF8",
        shadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.35), 0 1px 5px rgba(99, 102, 241, 0.45)",
        grad: [[0, "#06B6D4"], [0.5, "#6366F1"], [1, "#EC4899"]],
      },
    },
    floodlight: {
      name: "Theme: Night Game (Floodlight Gold 9+)",
      s4: { bg: "#E11D48", fg: "#FFFFFF", hex: "#E11D48" },
      s5: { bg: "#6B7280", fg: "#FFFFFF", hex: "#6B7280" },
      s6: { bg: "#0284C7", fg: "#FFFFFF", hex: "#0284C7" },
      s7: { bg: "#2563EB", fg: "#FFFFFF", hex: "#2563EB" },
      s8: { bg: "#4F46E5", fg: "#FFFFFF", hex: "#4F46E5" },
      s9: {
        bg: "linear-gradient(135deg, #FEF08A 0%, #F59E0B 55%, #EA580C 100%)",
        fg: "#111111",
        hex: "#F59E0B",
        shadow: "inset 0 0 0 1px rgba(180, 83, 9, 0.5), 0 1px 4px rgba(245, 158, 11, 0.45)",
        grad: [[0, "#FEF08A"], [0.55, "#F59E0B"], [1, "#EA580C"]],
      },
    },
    thermal: {
      name: "Theme: Statcast Plasma (Supernova 9+)",
      s4: { bg: "#1D4ED8", fg: "#FFFFFF", hex: "#1D4ED8" },
      s5: { bg: "#64748B", fg: "#FFFFFF", hex: "#64748B" },
      s6: { bg: "#EA580C", fg: "#FFFFFF", hex: "#EA580C" },
      s7: { bg: "#DC2626", fg: "#FFFFFF", hex: "#DC2626" },
      s8: { bg: "#9D174D", fg: "#FFFFFF", hex: "#9D174D" },
      s9: {
        bg: "linear-gradient(135deg, #EC4899 0%, #A855F7 55%, #4F46E5 100%)",
        fg: "#FFFFFF",
        hex: "#A855F7",
        shadow: "inset 0 0 0 1px rgba(251, 207, 232, 0.35), 0 1px 5px rgba(168, 85, 247, 0.45)",
        grad: [[0, "#EC4899"], [0.55, "#A855F7"], [1, "#4F46E5"]],
      },
    },
    editorial: {
      name: "Theme: Swiss Editorial (Black-Gold 9+)",
      s4: { bg: "#991B1B", fg: "#FFFFFF", hex: "#991B1B" },
      s5: { bg: "#71717A", fg: "#FFFFFF", hex: "#71717A" },
      s6: { bg: "#3F3F46", fg: "#FFFFFF", hex: "#3F3F46" },
      s7: { bg: "#15803D", fg: "#FFFFFF", hex: "#15803D" },
      s8: { bg: "#047857", fg: "#FFFFFF", hex: "#047857" },
      s9: {
        bg: "linear-gradient(135deg, #18181B 0%, #27272A 50%, #713F12 100%)",
        fg: "#FDE047",
        hex: "#18181B",
        shadow: "inset 0 0 0 1.5px #EAB308, 0 1px 4px rgba(234, 179, 8, 0.35)",
        grad: [[0, "#18181B"], [0.5, "#27272A"], [1, "#713F12"]],
      },
    },
    viridis: {
      name: "Theme: Viridis (Colorblind-Safe)",
      s4: { bg: "#4C1D95", fg: "#FFFFFF", hex: "#4C1D95" },
      s5: { bg: "#3730A3", fg: "#FFFFFF", hex: "#3730A3" },
      s6: { bg: "#0369A1", fg: "#FFFFFF", hex: "#0369A1" },
      s7: { bg: "#0D9488", fg: "#FFFFFF", hex: "#0D9488" },
      s8: { bg: "#16A34A", fg: "#FFFFFF", hex: "#16A34A" },
      s9: {
        bg: "linear-gradient(135deg, #FEF08A 0%, #FACC15 55%, #84CC16 100%)",
        fg: "#111111",
        hex: "#EAB308",
        shadow: "inset 0 0 0 1px rgba(101, 163, 13, 0.55), 0 1px 4px rgba(250, 204, 21, 0.45)",
        grad: [[0, "#FEF08A"], [0.55, "#FACC15"], [1, "#84CC16"]],
      },
    },
  };

  let currentKey = localStorage.getItem("ratingTheme") || "savant_gold";
  if (!THEMES[currentKey]) currentKey = "savant_gold";

  function applyThemeCSS(key) {
    currentKey = THEMES[key] ? key : "savant_gold";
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
  window.initThemeChooser = (selectEl, onChange) => {
    applyThemeCSS(currentKey);
    if (!selectEl) return;
    selectEl.innerHTML = Object.entries(THEMES)
      .map(([k, t]) => `<option value="${k}">${t.name}</option>`)
      .join("");
    selectEl.value = currentKey;
    selectEl.onchange = () => {
      applyThemeCSS(selectEl.value);
      if (typeof onChange === "function") onChange(currentKey);
    };
  };

  applyThemeCSS(currentKey);
})();

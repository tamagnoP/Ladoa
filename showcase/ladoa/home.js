// Local-only build: the character's home on the desktop. In its default and small sizes it rests at one fixed spot
// (the "home" setting in ~/Ladoa/settings/voice-and-persona.json) instead of popping up beside the pointer; agent.js asks
// here where that spot is. Only the rule lives in this file, so it can be tested without a screen (home.test.mjs).
(() => {
  const R = (window.Ladoa ??= {});
  const CORNERS = ['bottom-left', 'bottom-right', 'top-left', 'top-right'];
  // How far the body's centre keeps from each edge of the visible screen, in body radii. Corners: room for its
  // hands, ears and glow. EDGE: the closest a home given as coordinates may come (the body stays whole).
  const CORNER = { side: 2.4, top: 2.4, bottom: 1.9 }, EDGE = { side: 1.6, top: 1.8, bottom: 1.5 };
  const num = (v) => typeof v === 'number' && Number.isFinite(v);
  // For the reference files, which shows these to the owner (the sidecar's test checks its copy against them).
  R.homeFacts = { corners: CORNERS, corner: CORNER, edge: EDGE };

  /** The setting as written, made safe: one of the four corners, or { x, y } in screen points. Anything else is
   *  the default, "bottom-left". */
  R.homeSetting = (v) => {
    if (typeof v === 'string' && CORNERS.includes(v.trim().toLowerCase())) return v.trim().toLowerCase();
    if (v && typeof v === 'object' && num(v.x) && num(v.y)) return { x: v.x, y: v.y };
    return CORNERS[0];
  };

  /** Where the body's centre rests, [x, y] in overlay px.
   *  bounds: the visible screen in overlay px, { l, t, r, b }, already less the menu bar and the Dock.
   *  r: the body's radius. origin: the overlay's top-left corner in screen points (coordinates are given in those).
   *  A corner sits a little in from both edges. Coordinates are kept whole on the visible screen of the display the
   *  overlay is on: a point under the Dock, under the menu bar or on another display lands at the nearest spot. */
  R.homeSpot = (setting, bounds, r, origin = { x: 0, y: 0 }) => {
    const s = R.homeSetting(setting), mid = [(bounds.l + bounds.r) / 2, (bounds.t + bounds.b) / 2];
    const within = (v, lo, hi, fallback) => (lo > hi ? fallback : Math.min(hi, Math.max(lo, v)));
    if (typeof s === 'string') {
      const x = s.endsWith('left') ? bounds.l + r * CORNER.side : bounds.r - r * CORNER.side;
      const y = s.startsWith('top') ? bounds.t + r * CORNER.top : bounds.b - r * CORNER.bottom;
      return [within(x, bounds.l + r * EDGE.side, bounds.r - r * EDGE.side, mid[0]), within(y, bounds.t + r * EDGE.top, bounds.b - r * EDGE.bottom, mid[1])];
    }
    return [within(s.x - (origin?.x || 0), bounds.l + r * EDGE.side, bounds.r - r * EDGE.side, mid[0]), within(s.y - (origin?.y || 0), bounds.t + r * EDGE.top, bounds.b - r * EDGE.bottom, mid[1])];
  };

  // The island (the owner, 2027-01-02): where the overlay's messages show (the "overlay.place" setting in
  // ~/Ladoa/settings/voice-and-persona.json). "corner": beside the body, as before. "notch": hung under the screen's
  // notch, or at the top centre of a screen without one; the body stays at its home. Only the rule is here
  // (island.test.mjs); agent.js and send-card.js ask it where.
  const PLACES = ['corner', 'notch'];
  // gap: how far under the top a box hangs when there is no notch to hang from, and how far things keep from the
  // screen's sides and from each other. radius: its rounded corners. Points.
  const ISLAND = { gap: 8, radius: 14 };
  R.placeFacts = { places: PLACES, island: ISLAND };
  /** The setting as written, made safe: "notch", or anything else is "corner". */
  R.placeSetting = (v) => (typeof v === 'string' && PLACES.includes(v.trim().toLowerCase()) ? v.trim().toLowerCase() : PLACES[0]);
  R.place = PLACES[0];
  R.setPlace = (v) => { R.place = R.placeSetting(v); };
  /** The screen's notch as the shell gives it, [from the screen's left edge, width, height] in overlay px, made safe:
   *  { x, w, h }, or null for anything else (a screen without one). */
  R.notchOf = (v) => (Array.isArray(v) && v.length === 3 && v.every(num) && v[0] >= 0 && v[1] > 0 && v[2] > 0 ? { x: v[0], w: v[1], h: v[2] } : null);
  /** Where the island hangs: { x: its centre, y: its top edge, notch: whether it hangs from one }, in overlay px.
   *  notch: { x, w, h } or null. bounds: the visible screen, { l, t, r, b }. width: the overlay's, the whole screen's.
   *  With a notch: under the camera, its top on the notch's lower edge (which stays where it is when the menu bar is
   *  hidden), never under a menu bar that is higher. Without: the screen's top centre, a little under the menu bar,
   *  or under the screen's top edge when the menu bar is hidden. */
  R.islandSpot = (notch, bounds, width) => (notch
    ? { x: notch.x + notch.w / 2, y: Math.max(notch.h, bounds.t), notch: true }
    : { x: width / 2, y: bounds.t + ISLAND.gap, notch: false });
  /** The left edge of a box w wide hung centred on x, kept whole on the visible screen (from its left when too wide). */
  R.islandLeft = (x, bounds, w) => Math.max(bounds.l + ISLAND.gap, Math.min(x - w / 2, bounds.r - ISLAND.gap - w));
})();

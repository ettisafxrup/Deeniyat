/*
 * Subtle site-wide ambient background: a fine editorial grid with a slow
 * parallax drift. All motion is transform-only (compositor, no layout/paint
 * per frame) and the layers are fixed, pointer-events:none, and aria-hidden.
 * Motion is disabled under prefers-reduced-motion (the static grid remains,
 * which is calm but still adds texture). The grid sits behind content; opaque
 * sections (white/paper-2) naturally mask it, so the effect reads in the
 * paper margins and hero without fighting text.
 */
export function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-bg__drift">
        <div className="ambient-bg__grid ambient-bg__grid--fine" />
        <div className="ambient-bg__grid ambient-bg__grid--major" />
      </div>
      <div className="ambient-bg__glow ambient-bg__glow--a" />
      <div className="ambient-bg__glow ambient-bg__glow--b" />
    </div>
  );
}

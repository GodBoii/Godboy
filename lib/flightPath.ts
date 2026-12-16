const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function ease(value: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

// Measure once per layout change. All coordinates are relative to the sky,
// including the touchdown, which stays planted when the footer scrolls in.
export function measureFlight(sky: HTMLElement, hero: HTMLElement, path: SVGPathElement) {
  const work = sky.querySelector("#work");
  const opening = sky.querySelector(".opening");
  const route = path.closest(".route");
  if (!work || !opening || !route) return;
  const { width, top, height } = sky.getBoundingClientRect();
  const start = hero.getBoundingClientRect();
  const h = opening.clientHeight;
  const narrow = width <= 900;
  const workTop = work.getBoundingClientRect().top - top;
  const bounds = route.getBoundingClientRect();
  const routeTop = bounds.top - top;
  const length = path.getTotalLength();
  const side = width * .89;
  const floatSize = narrow ? 164 : Math.min(h * .34, width * .27);
  const glideSize = Math.min(width * (width <= 700 ? .25 : .21), h * .32);

  return (scroll: number) => {
    const rise = ease(scroll, 0, h * .76);
    const release = ease(scroll, .06 * h, .31 * h);
    const relax = ease(scroll, .46 * h, .71 * h);
    const focus = scroll + .51 * h;
    const craft = narrow ? ease(focus, workTop - 40, workTop + 120)
      : ease(focus, workTop - .45 * h, workTop + .04 * h);
    const approach = ease(focus, routeTop - Math.min(.48 * h, 360), routeTop);
    const distance = Math.max(0, Math.min(1, (focus - routeTop) / bounds.height));
    const point = path.getPointAtLength(length * distance);
    const dive = ease(focus, routeTop - .19 * h, routeTop + .14 * bounds.height);
    const brake = ease(distance, .46, .66);
    const land = ease(distance, .79, .96);
    const pose = release + relax + craft + dive + brake + land;

    // On phones, drift out of the reading column between the two headings.
    const leaveAbout = ease(focus, h + 125 + h * .1, h + 125 + h * .29);
    const enterWork = ease(focus, workTop - .18 * h, workTop + 80);
    const leaveWork = ease(focus, workTop + 125, workTop + 125 + h * .22);
    const lane = narrow ? lerp(.65 * width, width + 95, leaveAbout - enterWork + leaveWork) : side;
    const hoverY = narrow
      ? lerp(h + 102, workTop + 102, ease(focus, h + 125 + h * .29, workTop - .18 * h))
      : focus + (.06 - .12 * craft) * h;
    const drift = narrow ? ease(scroll, h * .52, h * .75) : rise;
    const x = lerp(lerp(width / 2, lane, drift), bounds.left + bounds.width * point.x / 100, approach);
    const y = lerp(lerp(start.top - top + start.height / 2 + scroll * .6, hoverY, rise),
      routeTop + bounds.height * point.y / 100, approach);
    const shrink = narrow ? ease(scroll, 0, h * .38) : rise;
    const size = lerp(lerp(start.height, floatSize, shrink), glideSize, approach);
    const angle = -13 * Math.sin(rise * Math.PI) + 6 * relax - 10 * craft
      + (32 - point.x * .38) * dive * (1 - brake) + 4 * land;
    return { x, y: Math.min(height - size / 2 - 4, y), size, angle, pose, land };
  };
}

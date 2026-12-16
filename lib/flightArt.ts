// Pixel bounds in the approved 1254px sheet. Register each frame around
// the chest so a wider coat or an outstretched hand never shifts the body.
const frames = [
  { x: 22, y: 0, w: 367, h: 626, center: 229 },
  { x: 480, y: 0, w: 339, h: 626, center: 595 },
  { x: 836, y: 0, w: 398, h: 627, center: 1080 },
  { x: 0, y: 682, w: 401, h: 478, center: 173 },
  { x: 401, y: 631, w: 460, h: 622, center: 625 },
  { x: 871, y: 649, w: 364, h: 600, center: 1056 },
];

export function createFlightArt(
  canvas: HTMLCanvasElement, portrait: HTMLImageElement,
  sheet: HTMLImageElement, cloud: HTMLImageElement,
) {
  const layer = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const mask = layer.getContext("2d");
  if (!ctx || !mask) return;

  const size = 768;
  canvas.width = layer.width = size * 2;
  canvas.height = layer.height = size;
  mask.scale(size, size);
  ctx.scale(size, size);

  // The opening portrait has exposed elbows. Rotate the forearms around the
  // sleeve seams before the relaxed drawing takes over, keeping the cuffs rigid.
  const sleeves = [
    { x: 233, y: 484, angle: -.54, outline: new Path2D("M0 443 H181 Q242 412 285 502 L191 621 L140 700 H0Z") },
    { x: 774, y: 471, angle: .55, outline: new Path2D("M1024 411 H814 Q755 394 720 498 L830 632 L875 700 H1024Z") },
  ];

  const body = new Path2D();
  body.rect(0, 0, 1024, 1536);
  for (const { outline } of sleeves) body.addPath(outline);

  function lowerArms(ctx: CanvasRenderingContext2D, amount: number) {
    ctx.save();
    ctx.translate(2 / 3, 0);
    ctx.scale(1 / 1536, 1 / 1536);
    ctx.save();
    ctx.clip(body, "evenodd");
    ctx.drawImage(portrait, 0, 0);
    ctx.restore();
    for (const { x, y, angle, outline } of sleeves) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(amount * angle);
      ctx.translate(-x, -y);
      ctx.clip(outline);
      ctx.drawImage(portrait, 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  function paint(target: CanvasRenderingContext2D, index: number) {
    if (index === 0) {
      target.drawImage(portrait, 2 / 3, 0, 2 / 3, 1);
      return;
    }
    const { x, y, w, h, center } = frames[index - 1];
    target.drawImage(sheet, x, y, w, h, 1 + (x - center) / h, 0, w / h, 1);
  }

  let lastPose = -1;
  return (pose: number) => {
    if (pose === lastPose) return;
    lastPose = pose;
    const index = Math.floor(pose);
    const mix = pose - index;
    ctx.clearRect(0, 0, 2, 1);
    if (index === 0 && mix) lowerArms(ctx, Math.sin(Math.min(1, mix * 1.8) * Math.PI / 2));
    else paint(ctx, index);
    if (!mix) return;

    // Sweep the change from head to feet. Complementary alpha masks keep
    // the torso solid and limit double contours to a narrow moving band.
    const dive = index === 3 || index === 4;
    const edge = mix * 1.4 - .2;
    const feather = dive ? .12 : .075;
    // Bring the outer sleeves in first when the hands tuck into the pockets.
    const fade = index === 1
      ? ctx.createRadialGradient(1, 1.14, 1.23 - mix * 1.22, 1, 1.14, 1.36 - mix * 1.22)
      : ctx.createLinearGradient(1, edge - feather, 1.015, edge + feather);
    fade.addColorStop(0, index === 1 ? "transparent" : "#000");
    fade.addColorStop(1, index === 1 ? "#000" : "transparent");
    mask.clearRect(0, 0, 2, 1);
    paint(mask, index + 1);
    mask.globalCompositeOperation = "destination-in";
    mask.fillStyle = fade;
    mask.fillRect(0, 0, 2, 1);
    mask.globalCompositeOperation = "source-over";
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 2, 1);
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(layer, 0, 0, 2, 1);
    ctx.globalCompositeOperation = "source-over";
    if (dive) {
      // The foreshortened dive changes silhouette most. Pass through mist
      // along the same moving seam in either direction.
      ctx.globalAlpha = Math.min(1, mix * 6, (1 - mix) * 6);
      ctx.drawImage(cloud, .22 + mix * .16, edge - .23, 1.5, .48);
      ctx.globalAlpha = 1;
    }
  };
}

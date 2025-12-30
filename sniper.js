// Snowfight example bot: Sniper
// Strategy:
// - Sweep a narrow scanner to locate targets with high angular precision.
// - Align tightly before throwing; shots track actual target distance (capped to 500).
// - Maintain preferred standoff range by inching forward/back when no clear shot.

let sweep = 0;           // current scan center
const SWEEP_STEP = 15;   // degrees per tick when idle
const SCAN_RES = 20;     // narrow field of view
const PREFERRED_MIN = 180;
const PREFERRED_MAX = 320;

function normalize(angle) {
  angle %= 360;
  if (angle < 0) angle += 360;
  return angle;
}

function deltaAngle(target, current) {
  let diff = normalize(target - current);
  if (diff > 180) diff -= 360;
  return diff; // [-180,180]
}

function run(state) {
  const dir = direction();
  const targets = scan(sweep, SCAN_RES);
  sweep = normalize(sweep + SWEEP_STEP);

  if (targets.length > 0) {
    const target = targets[0]; // already sorted by distance
    const diff = deltaAngle(target.angle, dir);

    // Rotate first until nearly aligned
    if (Math.abs(diff) > 3) {
      const turnStep = Math.max(-30, Math.min(30, diff));
      turn(turnStep);
      return;
    }

    // Fire with distance clamped to game max (500 in default config)
    const throwDist = Math.max(1, Math.min(500, Math.round(target.distance)));
    toss(throwDist);
    return;
  }

  // No target: adjust orientation slowly for panoramic scan
  if (Math.random() < 0.5) {
    turn(SWEEP_STEP);
    return;
  }

  // Range keeping: if we haven't seen anything, drift toward center to find sight lines
  const pos = position();
  const distanceFromCenter = Math.hypot(pos.x, pos.y);
  if (distanceFromCenter > PREFERRED_MAX) {
    move(10); // inch inward
  } else if (distanceFromCenter < PREFERRED_MIN) {
    move(-8); // back off slightly
  } else {
    move(4); // small micro-move to stay unpredictable
  }
}

# sniper

Long-range precision Snowfight bot.
- Sweeps a narrow 20° scan to find targets with distance ordering.
- Rotates until within 3° of the target, then throws at measured distance (capped to 500).
- Keeps a standoff ring: nudges inward if too far, backpedals if too close.

Run a match:
```bash
snowfight match tmp/example-bots/sniper/sniper.js sample_bot/spiral_hunter.js
```

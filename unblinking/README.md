# Unblinking

A dark-fantasy VR game for Meta Quest. It runs in the Quest's own Browser (WebXR), so there is nothing to install or sideload.

## Play it on a Quest

The headset only allows VR on an `https://` address.

1. **On your own:** put the contents of `dist/` on any https web host that takes plain files.
2. In the headset, open that address in Browser and press **Enter VR**.

**With friends (up to 8):** groups need the small server, so host this whole folder on something that runs Node:

```
npm install
npm run build
npm start          # serves the game and the groups on PORT (default 8123)
```

Put it behind https. One player opens a group from the pack menu, the others type the six-digit code.

## Controls

Only the buttons a Quest controller has:

| | |
|---|---|
| Swing your arms | Move. Harder swings go faster |
| Push both hands down | Jump |
| Grip | Grab, draw, sheathe, take things |
| Trigger | Hold to charge a swing. Use an item. Press menu buttons |
| A or X | Dash |
| B | Weapon ability |
| Y | Backpack, map, group, settings, save |

The sword is in the sheath at your left hip. Block by putting the blade in the way.

## Changing things

| To change | Look in |
|---|---|
| How creatures look, and their hitboxes | `src/combat/creatures.js` |
| Creature health, speed, attacks | `src/combat/bestiary.js` |
| Weapons and items | `src/game/items.js`, `src/game/models.js` |
| Places, paths, encounters, chests | `src/world/places.js` |
| Villagers and dialogue | `src/world/npc.js`, `src/game/story.js` |

Hitboxes are attached to body parts with `M.hit(part, position, radius, damageMultiplier)`, so they follow the animation.
After changing a creature's arms or weapon, run `npm run build && node test/reach.mjs --write && npm run build` so its attacks only hurt as far as they visibly reach.

`npm test` runs every check. `node test/models.mjs <folder>` photographs each creature with and without its hitboxes and prints how well they fit.

## Known limits

- It is a web game, not a Horizon Store app.
- Frame rate and comfort have not been measured on a physical headset.
- Voice connects players directly. On some strict networks it will not connect; everything else in the group still works.
- Saves live in the headset's Browser. Clearing its site data deletes them.

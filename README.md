# Amalgam Husk Boss

A Minecraft Bedrock Edition add-on that adds the **Amalgam Husk**, a massive gorilla-like undead boss mob with an enrage phase, light sensitivity, cannibal healing, a boss health bar and unique loot. Built as a behavior pack with supporting scripts and a matching resource pack, it integrates with vanilla spawning and loot systems and can be summoned or spawned naturally at night.

## Install
1. Build or obtain `AmalgamHusk.mcaddon` (or the separate `AmalgamHusk_BP` and `AmalgamHusk_RP` folders/packs).
2. Open the `.mcaddon` file on a device with Minecraft Bedrock Edition — Minecraft imports both packs automatically.
3. Enable the behavior pack and the resource pack on your world. The behavior pack is required for all functionality; the resource pack provides the spawn egg colors.
4. Make sure experimental toggles are not required — the add-on works without experiments.

## Use
1. Play on **Hard difficulty** to allow natural spawning: the Husk spawns rarely at night on the surface, in desert biomes.
2. Or summon it manually with `/summon enderdev:amalgam_husk` (or use its spawn egg).
3. Fight it: it has 300 HP, a boss health bar, very high knockback resistance, and deals 12 damage per melee hit.
4. Watch for the enrage: at 50% health or below it triggers an enrage event — Strength II and Speed effects, faster and harder attacks (20 damage), a stomp attack, and detection of players from farther away.
5. Exploit light sensitivity: in direct daylight under a clear sky it takes periodic sunlight damage and emits smoke particles, so it prefers shade and night.
6. Beware cannibal healing: any zombie-type mob (zombie, husk, drowned, zombie villager, zoglin) killed by the Husk heals it for 30 HP with a heart particle effect.
7. Collect the loot: on death it drops netherite scrap, golden apples, emeralds (1–3), and rotten flesh (2–6); killed by a player it can also drop an enchanted diamond sword.

## Notes
- The boss uses a vanilla humanoid animation set as a placeholder; custom model, textures and sounds can be added to the resource pack.
- Identifier: `enderdev:amalgam_husk`; loot table: `loot_tables/entities/amalgam_husk.json`.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/1cf30e95-46a5-48a0-b114-ad795144912e?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=1cf30e95-46a5-48a0-b114-ad795144912e

import { world, system } from "@minecraft/server";

const HUSK_ID = "enderdev:amalgam_husk";
const ZOMBIE_FOOD = new Set([
  "minecraft:zombie",
  "minecraft:husk",
  "minecraft:drowned",
  "minecraft:zombie_villager_v2",
  "minecraft:zombie_villager",
  "minecraft:zoglin"
]);

// Cannibal healing: every zombie-type mob the Amalgam Husk kills feeds it.
world.afterEvents.entityDie.subscribe((event) => {
  const dead = event.deadEntity;
  const killer = event.damageSource?.damagingEntity;
  if (!dead || !killer || killer.typeId !== HUSK_ID) return;
  if (!ZOMBIE_FOOD.has(dead.typeId)) return;
  system.run(() => {
    if (!killer.isValid) return;
    const health = killer.getComponent("minecraft:health");
    if (health) {
      health.setCurrentValue(Math.min(health.effectiveMax, health.currentValue + 30));
    }
    world.getDimension(killer.dimension.id).spawnParticle("minecraft:heart_particle", {
      x: killer.location.x, y: killer.location.y + 3, z: killer.location.z
    });
  });
});

// Light sensitivity: the husk smolders and takes damage in bright daylight.
system.runInterval(() => {
  for (const dimName of ["overworld"]) {
    const dimension = world.getDimension(dimName);
    for (const entity of dimension.getEntities({ type: HUSK_ID })) {
      try {
        if (world.getTime() % 24000 >= 12000) continue; // night: safe
        const weather = dimension.getWeather();
        if (weather === "Rain" || weather === "Thunder") continue;
        const head = entity.location;
        const block = dimension.getBlock(head);
        if (!block || !block.isAir) continue;
        let exposed = false;
        for (let y = Math.ceil(head.y) + 1; y < dimension.height; y++) {
          if (!dimension.getBlock({ x: head.x, y, z: head.z })?.isAir) { exposed = false; break; }
          exposed = true;
        }
        if (!exposed) break;
        exposed = false;
        for (let y = Math.ceil(head.y) + 1; y < dimension.height; y++) {
          if (!dimension.getBlock({ x: head.x, y, z: head.z })?.isAir) break;
          exposed = true;
        }
        if (!exposed) continue;
        entity.runCommand("damage @s 1 sunlight");
        dimension.spawnParticle("minecraft:smoke_particle", head);
      } catch { /* entity unloaded */ }
    }
  }
}, 40);

// Enrage at 50% HP: bump speed and give Strength.
const enraged = new Set();
system.runInterval(() => {
  for (const dim of ["overworld", "nether", "the_end"]) {
    let dimension;
    try { dimension = world.getDimension(dim); } catch { continue; }
    for (const entity of dimension.getEntities({ type: HUSK_ID })) {
      const health = entity.getComponent("minecraft:health");
      if (!health) continue;
      const half = health.effectiveMax / 2;
      if (health.currentValue <= half && !enraged.has(entity.id)) {
        enraged.add(entity.id);
        entity.triggerEvent("enderdev:enrage");
        entity.addEffect("strength", 20 * 60 * 10, { amplifier: 1, showParticles: true });
        entity.addEffect("speed", 20 * 60 * 10, { amplifier: 0, showParticles: false });
        entity.dimension.spawnParticle("minecraft:huge_explosion_emitter", entity.location);
        entity.dimension.playSound("mob.enderdragon.growl", entity.location);
      }
    }
  }
}, 10);

// Cannibal eating of dropped rotten flesh is inherent; clear enraged state on death.
world.afterEvents.entityRemove.subscribe((event) => {
  enraged.delete(event.removedEntityId);
});

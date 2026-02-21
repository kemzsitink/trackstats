
export function formatBeli(num: number): string {
  if (num >= 1_000_000_000) {
    return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
  }
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
}

export function getItemIconUrl(itemName: string): string {
  if (!itemName) return '';
  const formattedName = itemName.replace(/ /g, '_').toLowerCase();

  // Map item names to their specific filenames if they differ from the formatted name
  const iconMap: { [key: string]: string } = {
    // Accessories
    dojo_belt_black: "dojo_belt__black_.png",
    valkyrie_helm: "valkyrie_helm.png",
    dark_coat: "dark_coat.png",
  };

  const fileName = iconMap[formattedName];

  if (fileName) {
    return `/images/blox-fruits/Accessory/${fileName}`;
  }

  // Check for materials in the new /material subdirectory
  const materialIconMap: { [key: string]: string } = {
    alucard_fragment: "alucard_fragment.png", angel_wings: "angel_wings.png", azure_ember: "azure_ember.png",
    blaze_ember: "blaze_ember.png", blue_icicle_berry: "blue_icicle_berry.png", bones: "bones.png",
    candy_corn: "candy_corn.png", candy: "candy.png", celestial_token: "celestial_token.png",
    confetti: "confetti.png", dark_fragment: "dark_fragment.png", demonic_wisp: "demonic_wisp.png",
    dinosaur_bones: "dinosaur_bones.png", dragon_egg: "dragon_egg.png", dragon_scale: "dragon_scale.png",
    ectoplasm: "ectoplasm.png", electric_wing: "electric_wing.png", fire_feather: "fire_feather.png",
    fire_flower: "fire_flower.png", fish_tail: "fish_tail.png", fool_s_gold: "fool_s_gold.png",
    green_toad_berry: "green_toad_berry.png", gunpowder: "gunpowder.png", hearts: "hearts.png",
    leather: "leather.png", leviathan_heart: "leviathan_heart.png", leviathan_scale: "leviathan_scale.png",
    magma_ore: "magma_ore.png", meteorite: "meteorite.png", mini_tusk: "mini_tusk.png",
    mirror_fractal: "mirror_fractal.png", monster_magnet: "monster_magnet.png", moonstone: "moonstone.png",
    mutant_tooth: "mutant_tooth.png", mystic_droplet: "mystic_droplet.png", nightmare_catcher: "nightmare_catcher.png",
    oni_token: "oni_token.png", orange_berry: "orange_berry.png", pink_pig_berry: "pink_pig_berry.png",
    purple_jelly_berry: "purple_jelly_berry.png", radioactive_material: "radioactive_material.png",
    red_cherry_berry: "red_cherry_berry.png", scrap_metal: "scrap_metal.png", shark_tooth: "shark_tooth.png",
    summer_token: "summer_token.png", terror_eyes: "terror_eyes.png", vampire_fang: "vampire_fang.png",
    volcanic_magnet: "volcanic_magnet.png", volt_capsule: "volt_capsule.png", white_cloud_berry: "white_cloud_berry.png",
    wooden_plank: "wooden_plank.png", yellow_star_berry: "yellow_star_berry.png", yeti_fur: "yeti_fur.png"
  };

  const materialFileName = materialIconMap[formattedName];
  if (materialFileName) {
    return `/images/blox-fruits/material/${materialFileName}`;
  }

  // Check for guns in the new /guns subdirectory
  const gunIconMap: { [key: string]: string } = {
    acidum_rifle: "acidum_rifle.png", bazooka: "bazooka.png", bizarre_revolver: "bizarre_revolver.png",
    cannon: "cannon.png", dragonstorm: "dragonstorm.png", dual_flintlock: "dual_flintlock.png",
    flintlock: "flintlock.png", kabucha: "kabucha.png", magma_blaster: "magma_blaster.png",
    musket: "musket.png", refined_slingshot: "refined_slingshot.png", skull_guitar: "skull_guitar.png",
    slingshot: "slingshot.png", venom_bow: "venom_bow.png", soul_guitar: "skull_guitar.png"
  };

  const gunFileName = gunIconMap[formattedName];
  if (gunFileName) {
    return `/images/blox-fruits/guns/${gunFileName}`;
  }

  // Check for swords in the new /sword subdirectory
  const swordIconMap: { [key: string]: string } = {
    bisento: "bisento.png", buddy_sword: "buddy_sword.png", canvander: "canvander.png", cursed_dual_katana: "cursed_dual_katana.png",
    cutlass: "cutlass.png", dark_blade: "dark_blade.png", dark_dagger: "dark_dagger.png", dragonheart: "dragonheart.png",
    dragon_trident: "dragon_trident.png", dual_headed_blade: "dual_headed_blade.png", dual_katana: "dual_katana.png",
    fishing_trophy: "fishing_trophy.png", flail: "flail.png", fox_lamp: "fox_lamp.png", gravity_blade: "gravity_blade.png",
    hallow_scythe: "hallow_scythe.png", iron_mace: "iron_mace.png", katana: "katana.png", koko: "koko.png",
    longsword: "longsword.png", midnight_blade: "midnight_blade.png", oroshi: "oroshi.png", pipe: "pipe.png",
    pole__1st_form_: "pole__1st_form_.png", pole__2nd_form_: "pole__2nd_form_.png", rengoku: "rengoku.png", saber: "saber.png",
    saishi: "saishi.png", shark_anchor: "shark_anchor.png", shark_saw: "shark_saw.png", shizu: "shizu.png",
    soul_cane: "soul_cane.png", spikey_trident: "spikey_trident.png", trident: "trident.png",
    true_triple_katana: "true_triple_katana.png", tushita: "tushita.png", twin_hooks: "twin_hooks.png",
    wardens_sword: "wardens_sword.png", yama: "yama.png", triple_dark_blade: "triple_dark_blade.png", triple_katana: "triple_katana.png",
    cdk: "cursed_dual_katana.png"
  };

  const swordFileName = swordIconMap[formattedName];
  if (swordFileName) {
    return `/images/blox-fruits/sword/${swordFileName}`;
  }

  // Check for melee in the new /melee subdirectory
  const meleeIconMap: { [key: string]: string } = {
    combat: "combat.png", dark_step: "dark_step.png", death_step: "death_step.png",
    dragon_breath: "dragon_breath.png", dragon_talon: "dragon_talon.png", electric: "electric.png",
    electric_claw: "electric_claw.png", godhuman: "godhuman.png", sanguine_art: "sanguine_art.png",
    sharkman_karate: "sharkman_karate.png", superhuman: "superhuman.png", water_kung_fu: "water_kung_fu.png"
  };

  const meleeFileName = meleeIconMap[formattedName];
  if (meleeFileName) {
    return `/images/blox-fruits/melee/${meleeFileName}`;
  }

  // Check for fruits in the new /fruits subdirectory
  const fruitIconMap: { [key: string]: string } = {
    blade: "blade.png", blizzard: "blizzard.png", bomb: "bomb.png", buddha: "buddha.png", control: "control.png",
    creation: "creation.png", dark: "dark.png", diamond: "diamond.png", dough: "dough.png", dragon: "dragon.png",
    eagle: "eagle.png", flame: "flame.png", gas: "gas.png", ghost: "ghost.png", gravity: "gravity.png",
    ice: "ice.png", kitsune: "kitsune.png", lightning: "lightning.png", light: "light.png", love: "love.png",
    magma: "magma.png", mammoth: "mammoth.png", pain: "pain.png", phoenix: "phoenix.png", portal: "portal.png",
    quake: "quake.png", rocket: "rocket.png", rubber: "rubber.png", sand: "sand.png", shadow: "shadow.png",
    sound: "sound.png", spider: "spider.png", spike: "spike.png", spin: "spin.png", spirit: "spirit.png",
    smoke: "smoke.png", spring: "spring.png", t_rex: "t_rex.png", tiger: "tiger.png", venom: "venom.png",
    yeti: "yeti.png"
  };

  const fruitFileName = fruitIconMap[formattedName];
  if (fruitFileName) {
    return `/images/blox-fruits/fruits/${fruitFileName}`;
  }

  return ''; // Return empty if no icon found
}

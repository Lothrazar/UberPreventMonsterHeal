// Built on D2RMM API https://www.nexusmods.com/diablo2resurrected/mods/169

const uberIds = [
  'uberandariel',
  'uberduriel',
  'uberizual',
  'ubermephisto',
  'uberdiablo',
  'uberbaal',
];

//const monstatsFilename = 'global\\excel\\monstats.txt';
const monstats = D2RMM.readTsv('global\\excel\\monstats.txt');

// 'config' data schema from mod.json:
// hpPercent: int
// regenPercent: int
// allowPMH: boolean

monstats.rows.forEach((row) => {
  if (uberIds.includes(row.Id)) {
	
    // Allow Prevent Monster Heal by disabling the is-boss flag
    if (config.allowPMH) {
      row.boss = '0';
    }

    // Adjust Life Regeneration (DamageRegen controls HP/sec recovery) 
    if (row.DamageRegen !== '') {
      const baseRegen = parseInt(row.DamageRegen, 10) || 0;
      row.DamageRegen = Math.floor(baseRegen * (config.regenPercent / 100)).toString();
    }


    // Scale hp
    if (config.hpPercent !== 100) {
      if (row['minHP(H)'] !== '') {
        row['minHP(H)'] = Math.floor(parseInt(row['minHP(H)'], 10) * (config.hpPercent / 100)).toString();
      }
      if (row['MaxHP(H)'] !== '') {
        row['MaxHP(H)'] = Math.floor(parseInt(row['MaxHP(H)'], 10) * (config.hpPercent / 100)).toString();
      }
    }

  }
});

D2RMM.writeTsv(monstatsFilename, monstats);

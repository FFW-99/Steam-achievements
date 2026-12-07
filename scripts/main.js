// Steam Achievements for Mindustry v146
// JavaScript mod. Local progress is saved on this device.

var ACHIEVEMENTS = [
  ["scrapper","Scrapper","Destroy 1,000 enemy units."],
  ["purge","Purge","Destroy 100,000 enemy units."],
  ["conqueror","Conqueror","Win 10 attack-mode matches."],
  ["champion","Champion","Win 10 multiplayer PvP matches."],
  ["blitz","Blitz","Destroy the enemy core in an attack zone in 5 waves or fewer."],
  ["core-rain","Core Rain","Launch your core 30 times."],
  ["tenacious","Tenacious","Survive 100 waves."],
  ["researcher","Researcher","Research everything."],
  ["overload","Overload","Hit a water-covered enemy with electricity."],
  ["deflection","Deflection","Destroy a unit with its own reflected bullet."],
  ["grave-mistake","A Grave Mistake","Research the Router."],
  ["create","Create","Place 10,000 blocks."],
  ["raze","Raze","Destroy 1,000 enemy blocks."],
  ["spectacular-disaster","A Spectacular Disaster","Cause a Thorium Reactor to overheat and explode."],
  ["mapper","Mapper","Make a new map 10 times."],
  ["browser","Browser","Download a map from the Workshop."],
  ["creator","Creator","Publish a map on the Workshop."],
  ["slayer","Slayer","Defeat a boss."],
  ["material-ii","Material II","Unlock Thorium."],
  ["material-i","Material I","Unlock Titanium."],
  ["kamikaze","Kamikaze","Fill up any non-core unit with explosive materials and die."],
  ["direct-assault","Direct Assault","Command any units to attack a target."],
  ["swarm","Swarm","Have 100 units active at once."],
  ["legions","Legions","Build 1,000 units total."],
  ["listened","You Should've Listened","Die in the drop point exclusion zone."],
  ["naval-units","There Are Naval Units for That","Drown."],
  ["collector","Collector","Fill the core to maximum capacity with every type of material."],
  ["crowd","Crowd","Host a server with 10 players on it."],
  ["invulnerable","Invulnerable","Build the Meltdown, Spectre and Foreshadow."],
  ["liftoff","Liftoff","Use the Launch Pad."],
  ["heresy","Heresy","Build two routers next to each other."],
  ["lone-guardian","Lone Guardian","Survive 10 waves on any zone without placing any blocks."],
  ["incinerate","Incinerate","Use Pyratite in any turret."],
  ["efficiency","Efficiency","Cool a turret with water or cryofluid."],
  ["classic-mode","Classic Mode","Enable pixelation."],
  ["scholar","Scholar","Open the Wiki from the game."],
  ["head-start","Head Start","Launch into a zone with 10,000 or more items configured."],
  ["ignition","Ignition","Power up an Impact Reactor."],
  ["endless-shipments","Endless Shipments","Launch 100,000 items total."],
  ["it-begins","It Begins","Build a ground unit factory."],
  ["flock","Flock","Have 10 Poly drones active at once."],
  ["roboticist","Roboticist","Build every type of unit."],
  ["escalation","Escalation","Construct a Tier 5 unit."],
  ["architect","Architect","Create 20 schematics."],
  ["global-domination","Global Domination","Capture every sector on Serpulo."],
  ["airlift","Airlift","Pick up a T5 unit in an Oct unit carrier."],
  ["ultimate-form","The Ultimate Form","Join them."],
  ["production-i","Production I","Reach 5,000 items/min total production in the campaign."],
  ["production-ii","Production II","Reach 50,000 items/min total production in the campaign."],
  ["small-empire","Small Empire","Control 10 sectors at once."],
  ["spiral","The Spiral","Round and round it goes..."],
  ["designer","Designer","Create 500 schematics."],
  ["distribution","Master of Distribution","Use every transportation block (from one planet) in a single map."],
  ["overdrive","Overdrive","Build an Overdrive Projector."],
  ["mending","Mending","Build a Mend Projector."],
  ["inefficiency","Inefficiency","Build a Water Extractor on water, instead of using a pump."],
  ["stockpile","Stockpile","Collect 10 million total items in the campaign."],
  ["against-all-odds","Against All Odds","Land the killing blow on an Eclipse unit with a Duo turret."],
  ["loadout","Loadout","Launch with a custom core schematic selected on Serpulo."],
  ["outbreak","Outbreak","Have neoplasm spread to any water-containing block."],
  ["brittle","Brittle","Deal extra explosive damage to a unit with the Freezing status effect."],
  ["serpulo-mastery","Serpulo Structure Mastery","Build every block available on Serpulo."],
  ["erekir-mastery","Erekir Structure Mastery","Build every block available on Erekir."],
  ["shields-down","Shields Down","Break an enemy Force Projector's shield."],
  ["manual","Where's The Manual?","Research the micro-processor."],
  ["blackout","Blackout","Reach negative 10k/sec power in a network."],
  ["power-surge","Power Surge","Reach positive 100k/sec power."],
  ["high-capacity","High Capacity","Have 1 million power stored in batteries in a network."],
  ["bad-idea","Bad Idea","Insert blast compound into a combustion generator."],
  ["contamination","Contamination","Have a Neoplasia Reactor explode due to neoplasm buildup."],
  ["modified","Modified","Install a mod."],
  ["router-secret","router","router"],
  ["full-experience","The Full Experience","Join a community server."],
  ["hackerman","Hackerman","Open the scripting console."],
  ["direct-control","Direct Control","Manually command a turret."],
  ["behind-enemy-lines","Behind Enemy Lines","Drop units within an enemy core's no-build zone."],
  ["vengeance","Vengeance","Destroy a scatter turret using a flare unit."],
  ["airborne","Airborne","Use the boost function of a ground unit."],
  ["hovercraft","Hovercraft","Use an Elude unit to cross a liquid."],
  ["terrain-boost","Terrain Boost","Increase the efficiency of a structure by placing it on specific tiles."],
  ["cleanup","Cleanup","Break 100 boulders."],
  ["global-sweep","The Global Sweep","Break 10,000 boulders."],
  ["neutralized","Neutralized","Use a Shockwave Tower to absorb incoming bullets."],
  ["unfortunately","Unfortunately,","Use the :alphachan: emoji in multiplayer chat."],
  ["erekir-completion","Erekir Completion","Capture the final sector on Erekir."],
  ["serpulo-completion","Serpulo Completion","Capture the final sector on Serpulo."],
  ["lethal-payload","Lethal Payload","Destroy an enemy unit with a Mass Driver bullet."]
];

// Steam currently reports 87 achievements, while 77 descriptions are public.
// Keep the remaining ten as secret entries until their official descriptions are revealed.
for(var secretIndex = 1; secretIndex <= 10; secretIndex++){
  ACHIEVEMENTS.push(["secret-" + secretIndex, "Secret achievement", "Details will be revealed when unlocked.", true]);
}

var STORE_KEY = "steam-achievements.progress.v1";
var progress = {};
var counters = {};

function loadProgress(){
  try{
    var raw = Core.settings.getString(STORE_KEY, "{}");
    progress = JSON.parse(raw);
    if(!progress || typeof progress !== "object") progress = {};
  }catch(error){
    progress = {};
    print("[Steam Achievements] Could not read saved progress: " + error);
  }
}

function saveProgress(){
  try{
    Core.settings.put(STORE_KEY, JSON.stringify(progress));
    Core.settings.forceSave();
  }catch(error){
    print("[Steam Achievements] Save failed: " + error);
  }
}

function findAchievement(id){
  for(var i = 0; i < ACHIEVEMENTS.length; i++){
    if(ACHIEVEMENTS[i][0] === id) return ACHIEVEMENTS[i];
  }
  return null;
}

function unlock(id){
  var item = findAchievement(id);
  if(item == null || progress[id]) return false;

  progress[id] = Date.now();
  saveProgress();

  try{
    if(Vars.ui != null && Vars.ui.hudfrag != null){
      Vars.ui.hudfrag.showToast("[accent]Achievement unlocked[]: " + item[1]);
    }
  }catch(error){
    print("[Steam Achievements] Notification failed: " + error);
  }
  return true;
}

function countUnlocked(){
  var total = 0;
  for(var i = 0; i < ACHIEVEMENTS.length; i++){
    if(progress[ACHIEVEMENTS[i][0]]) total++;
  }
  return total;
}

function openAchievements(){
  var dialog = new BaseDialog("Achievements");
  dialog.cont.defaults().pad(5);

  var unlocked = countUnlocked();
  var percent = Math.floor(unlocked * 100 / ACHIEVEMENTS.length);
  dialog.cont.add("[accent]" + unlocked + " / " + ACHIEVEMENTS.length + "[] achievements  [lightgray](" + percent + "%)[]").left().row();

  var bar = new Table();
  bar.background = Tex.button;
  bar.add("[accent]" + percent + "%[]").left().pad(4);
  dialog.cont.add(bar).growX().height(30).row();

  var list = new Table();
  for(var i = 0; i < ACHIEVEMENTS.length; i++){
    (function(item){
      var isUnlocked = !!progress[item[0]];
      var title = item[3] && !isUnlocked ? "Hidden achievement" : item[1];
      var description = item[3] && !isUnlocked ? "Details will be revealed once unlocked." : item[2];

      list.table(function(row){
        row.left().defaults().pad(3);
        row.add(isUnlocked ? "[accent]✓[]" : "[gray]🔒[]").width(28);
        row.table(function(info){
          info.left();
          info.add((isUnlocked ? "[white]" : "[lightgray]") + title + "[]").left().row();
          info.add("[gray]" + description + "[]").left().wrap();
        }).growX().left();
        row.add(isUnlocked ? "[accent]UNLOCKED[]" : "[gray]LOCKED[]").right();
      }).growX().pad(3).row();
      list.image().color(Pal.gray).height(1).growX().pad(2).row();
    })(ACHIEVEMENTS[i]);
  }

  dialog.cont.pane(list).grow().scrollX(false).row();
  dialog.addCloseButton();
  dialog.show();
}

function addMainMenuButton(){
  try{
    Vars.ui.menufrag.addButton("Achievements", function(){
      openAchievements();
    });
  }catch(error){
    print("[Steam Achievements] Could not add main menu button: " + error);
  }
}

function installEventHooks(){
  // The following events are available in the Mindustry event system.
  Events.on(ResearchEvent, function(event){
    if(event != null && event.content != null){
      var name = String(event.content.name).toLowerCase();
      if(name === "router") unlock("grave-mistake");
      if(name === "titanium") unlock("material-i");
      if(name === "thorium") unlock("material-ii");
      if(name === "micro-processor" || name === "microprocessor") unlock("manual");
    }
  });

  // Sector completion is deliberately not guessed from a hard-coded sector ID.
  // It will be added after checking v146 campaign-sector ownership APIs.
  // Trigger is an enum in v146: use Events.run(), not Events.on().
  Events.run(Trigger.enablePixelation, function(){ unlock("classic-mode"); });
  Events.run(Trigger.openWiki, function(){ unlock("scholar"); });
  Events.run(Trigger.openConsole, function(){ unlock("hackerman"); });
  Events.run(Trigger.exclusionDeath, function(){ unlock("listened"); });
  Events.run(Trigger.suicideBomb, function(){ unlock("kamikaze"); });
  Events.run(Trigger.thoriumReactorOverheat, function(){ unlock("spectacular-disaster"); });
  Events.run(Trigger.turretCool, function(){ unlock("efficiency"); });
  Events.run(Trigger.shockwaveTowerUse, function(){ unlock("neutralized"); });
  Events.run(Trigger.forceProjectorBreak, function(){ unlock("shields-down"); });
  Events.run(Trigger.neoplasmReact, function(){ unlock("contamination"); });
  Events.run(Trigger.blastGenerator, function(){ unlock("bad-idea"); });
  Events.run(Trigger.unitCommandAttack, function(){ unlock("direct-assault"); });

  // This is a standalone mod, so its first successful load satisfies "Modified".
  Events.on(ClientLoadEvent, function(){ unlock("modified"); });

  Events.on(UnitDrownEvent, function(){ unlock("naval-units"); });
  Events.on(PlayEvent, function(){
    // Recheck the current wave when a saved campaign is opened.
    try{
      if(Vars.state != null && Vars.state.rules != null && Vars.state.rules.wave >= 100) unlock("tenacious");
    }catch(error){}
  });
  Events.on(WaveEvent, function(){
    try{
      if(Vars.state != null && Vars.state.rules != null && Vars.state.rules.wave >= 100) unlock("tenacious");
    }catch(error){}
  });
}

loadProgress();

Events.on(ClientLoadEvent, function(){
  installEventHooks();
  addMainMenuButton();
  // Do not unlock anything merely because the mod was installed.
  print("[Steam Achievements] Loaded " + ACHIEVEMENTS.length + " achievement entries.");
});

// Mindustry v146 — Android-first, defensive implementation.
// Progress is stored locally. Each event hook is registered independently.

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
  ["hidden-87","Hidden achievement","Details will be revealed once unlocked.",true],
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

var STORE_KEY = "steam-achievements.progress.v1";
var progress = {};

function bundleText(key, fallback){
  try{
    var value = Core.bundle.get(key);
    if(value == null || String(value) === key) return fallback;
    return String(value);
  }catch(error){
    return fallback;
  }
}

function loadProgress(){
  try{
    var raw = String(Core.settings.getString(STORE_KEY, "{}"));
    var parsed = JSON.parse(raw);
    if(parsed && typeof parsed === "object" && !Array.isArray(parsed)) progress = parsed;
    else progress = {};
  }catch(error){
    progress = {};
    print("[Steam Achievements] Save data could not be read: " + error);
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

  var stamp = new Date().getTime();
  // Ensure two unlocks in the same millisecond still have a deterministic order.
  if(typeof progress.__lastUnlockTime === "number" && stamp <= progress.__lastUnlockTime){
    stamp = progress.__lastUnlockTime + 1;
  }
  progress[id] = stamp;
  progress.__lastUnlockTime = stamp;
  saveProgress();

  // Do not stack HUD toasts: Android can replace one toast with the next.
  // The achievement is recorded immediately and appears at the top of the list.
  return true;
}

function countUnlocked(){
  var total = 0;
  for(var i = 0; i < ACHIEVEMENTS.length; i++){
    if(progress[ACHIEVEMENTS[i][0]]) total++;
  }
  return total;
}

function orderedAchievements(){
  var unlocked = [];
  var locked = [];
  for(var i = 0; i < ACHIEVEMENTS.length; i++){
    var item = ACHIEVEMENTS[i];
    if(progress[item[0]]) unlocked.push({item:item, time:Number(progress[item[0]]) || 0, order:i});
    else locked.push({item:item, order:i});
  }
  unlocked.sort(function(a,b){
    if(a.time !== b.time) return b.time - a.time;
    return b.order - a.order;
  });
  var result = [];
  for(var j = 0; j < unlocked.length; j++) result.push(unlocked[j].item);
  for(var k = 0; k < locked.length; k++) result.push(locked[k].item);
  return result;
}

function openAchievements(){
  try{
    var dialog = new BaseDialog(bundleText("sa.menu", "Achievements"));
    dialog.cont.defaults().pad(4);

    var unlocked = countUnlocked();
    var percent = Math.floor(unlocked * 100 / ACHIEVEMENTS.length);
    dialog.cont.add(unlocked + " / " + ACHIEVEMENTS.length + " " +
      bundleText("sa.unlocked", "unlocked") + " (" + percent + "%)").left().growX().row();

    // Plain text progress indicator avoids custom drawing/layout code on mobile.
    dialog.cont.add(percent + "%").left().growX().padBottom(6).row();

    var list = new Table();
    var ordered = orderedAchievements();

    for(var i = 0; i < ordered.length; i++){
      (function(item){
        var isUnlocked = !!progress[item[0]];
        var title = item[3] && !isUnlocked ? bundleText("sa.hidden", "Hidden achievement") : item[1];
        var description = item[3] && !isUnlocked ?
          bundleText("sa.hidden-desc", "Details will be revealed once unlocked.") : item[2];

        list.table(function(row){
          row.left();
          row.add(isUnlocked ? "[accent]✓[]" : "[gray]•[]").width(24).left();
          row.table(function(info){
            info.left();
            info.add((isUnlocked ? "[white]" : "[lightgray]") + title + "[]").left().growX().row();
            info.add("[gray]" + description + "[]").left().growX().wrap();
          }).growX().left();
        }).growX().pad(4).row();
        list.image().color(Pal.gray).height(1).growX().row();
      })(ordered[i]);
    }

    dialog.cont.pane(list).grow().scrollX(false).row();
    dialog.addCloseButton();
    dialog.show();
  }catch(error){
    print("[Steam Achievements] Could not open achievements window: " + error);
  }
}

var achievementsButtonRegistered = false;

function addMainMenuButton(){
  if(achievementsButtonRegistered) return;
  try{
    if(Vars.ui == null || Vars.ui.menufrag == null) return;

    // Register through Mindustry's own MenuFragment API. Trigger.update
    // retries until UI initialization is complete; ResizeEvent rebuilds
    // the mobile/desktop menu after the custom button is registered.
    // Use the icon overload so Android creates the same fully styled
    // MobileButton as the built-in menu entries (not a text-only/no-style item).
    Vars.ui.menufrag.addButton(bundleText("sa.menu", "Achievements"), Icon.book, function(){
      print("[Steam Achievements] Achievements button pressed.");
      openAchievements();
    });

    achievementsButtonRegistered = true;
    Events.fire(new ResizeEvent());
    print("[Steam Achievements] Main-menu button registered.");
  }catch(error){
    print("[Steam Achievements] Main-menu button registration failed: " + error);
  }
}

function safeEvent(eventType, handler, name){
  if(eventType == null) return;
  try{
    Events.on(eventType, handler);
  }catch(error){
    print("[Steam Achievements] Event hook skipped (" + name + "): " + error);
  }
}

function installEventHooks(){
  // Every hook is isolated: one unsupported event cannot stop the others.
  safeEvent(typeof ResearchEvent !== "undefined" ? ResearchEvent : null, function(event){
    try{
      if(event == null || event.content == null) return;
      var name = String(event.content.name).toLowerCase();
      if(name === "router") unlock("grave-mistake");
      if(name === "titanium") unlock("material-i");
      if(name === "thorium") unlock("material-ii");
      if(name === "micro-processor" || name === "microprocessor") unlock("manual");
    }catch(error){ print("[Steam Achievements] Research handler: " + error); }
  }, "ResearchEvent");

  safeEvent(typeof UnitDrownEvent !== "undefined" ? UnitDrownEvent : null, function(){
    unlock("naval-units");
  }, "UnitDrownEvent");

  safeEvent(typeof PlayEvent !== "undefined" ? PlayEvent : null, function(){
    try{
      if(Vars.state != null && Vars.state.rules != null && Vars.state.rules.wave >= 100) unlock("tenacious");
    }catch(error){}
  }, "PlayEvent");

  safeEvent(typeof WaveEvent !== "undefined" ? WaveEvent : null, function(){
    try{
      if(Vars.state != null && Vars.state.rules != null && Vars.state.rules.wave >= 100) unlock("tenacious");
    }catch(error){}
  }, "WaveEvent");
}

loadProgress();

// The menu fragment may not exist yet when scripts are evaluated.
// Retry on the main update trigger, then rebuild the menu exactly once.
try{
  Events.run(Trigger.update, function(){
    addMainMenuButton();
  });
}catch(error){
  print("[Steam Achievements] Could not schedule menu button: " + error);
}

safeEvent(typeof ClientLoadEvent !== "undefined" ? ClientLoadEvent : null, function(){
  try{
    installEventHooks();
    print("[Steam Achievements] Loaded " + ACHIEVEMENTS.length + " entries.");
  }catch(error){
    print("[Steam Achievements] Initialization error: " + error);
  }
}, "ClientLoadEvent");

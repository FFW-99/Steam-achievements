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
  ["spectacular-disaster","A Spectacular Disaster","Cause a Thorium Reactor to overheat and explode.",true],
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
  ["listened","You Should've Listened","Die in the drop point exclusion zone.",true],
  ["naval-units","There Are Naval Units for That","Drown.",true],
  ["collector","Collector","Fill the core to maximum capacity with every type of material."],
  ["crowd","Crowd","Host a server with 10 players on it."],
  ["invulnerable","Invulnerable","Build the Meltdown, Spectre and Foreshadow."],
  ["liftoff","Liftoff","Use the Launch Pad."],
  ["heresy","Heresy","Build two routers next to each other.",true],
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
  ["ultimate-form","The Ultimate Form","Join them.",true],
  ["production-i","Production I","Reach 5,000 items/min total production in the campaign."],
  ["production-ii","Production II","Reach 50,000 items/min total production in the campaign."],
  ["small-empire","Small Empire","Control 10 sectors at once."],
  ["spiral","The Spiral","Round and round it goes...",true],
  ["designer","Designer","Create 500 schematics."],
  ["distribution","Master of Distribution","Use every transportation block (from one planet) in a single map."],
  ["overdrive","Overdrive","Build an Overdrive Projector."],
  ["mending","Mending","Build a Mend Projector."],
  ["inefficiency","Inefficiency","Build a Water Extractor on water, instead of using a pump.",true],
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
  ["bad-idea","Bad Idea","Insert blast compound into a combustion generator.",true],
  ["contamination","Contamination","Have a Neoplasia Reactor explode due to neoplasm buildup."],
  ["modified","Modified","Install a mod."],
  ["hidden-87","Router Language","Select the Router language.",true],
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
  ["unfortunately","Unfortunately,","Use the :alphachan: emoji in multiplayer chat. Or don't, it's your choice.",true],
  ["erekir-completion","Erekir Completion","Capture the final sector on Erekir."],
  ["serpulo-completion","Serpulo Completion","Capture the final sector on Serpulo."],
  ["lethal-payload","Lethal Payload","Destroy an enemy unit with a Mass Driver bullet."]
];

// Steam global unlock rates, observed 2026-12-06/07.
// Hidden achievements are intentionally left null: public sources do not map
// their hidden-rate rows to the mod's internal achievement IDs.
var ACHIEVEMENT_RARITY = {
  "grave-mistake":74.7, "direct-assault":45.4, "efficiency":44.7,
  "slayer":42.8, "create":38.0, "scrapper":37.2, "material-i":36.4,
  "cleanup":33.8, "production-i":33.5, "blitz":33.4, "mending":32.7,
  "manual":31.6, "it-begins":30.5, "terrain-boost":28.8, "head-start":28.6,
  "overload":28.4, "raze":27.3, "material-ii":24.4, "incinerate":23.5,
  "direct-control":22.8, "legions":19.1, "flock":19.0, "hovercraft":17.9,
  "liftoff":17.4, "small-empire":16.8, "classic-mode":15.4, "swarm":15.1,
  "core-rain":14.4, "high-capacity":14.1, "modified":14.0, "ignition":12.2,
  "endless-shipments":11.9, "conqueror":11.7, "browser":11.7, "blackout":10.6,
  "overdrive":9.5, "lone-guardian":9.3, "tenacious":8.6, "full-experience":8.4,
  "production-ii":8.1, "airborne":7.9, "invulnerable":7.3, "kamikaze":6.6,
  "architect":6.1, "loadout":5.8, "deflection":5.6, "escalation":5.6,
  "shields-down":5.6, "power-surge":4.6, "collector":4.4, "serpulo-completion":4.1,
  "scholar":3.9, "researcher":3.8, "brittle":3.5, "distribution":3.5,
  "roboticist":3.4, "vengeance":2.9, "hackerman":2.6, "outbreak":2.2,
  "erekir-completion":2.1, "behind-enemy-lines":2.1, "purge":1.8, "airlift":1.8,
  "stockpile":1.7, "neutralized":1.5, "mapper":1.3, "creator":1.3,
  "contamination":1.3, "global-sweep":1.0, "crowd":0.8, "serpulo-mastery":0.8,
  "champion":0.7, "global-domination":0.6, "erekir-mastery":0.6,
  "against-all-odds":0.5, "designer":0.4, "lethal-payload":0.4
};

var ACHIEVEMENT_SPRITES = {
  "scrapper":"dagger", "purge":"eclipse", "conqueror":"core-shard",
  "champion":"poly", "blitz":"core-shard", "core-rain":"launch-pad",
  "tenacious":"wave", "researcher":"logic-processor", "overload":"shock-mine",
  "deflection":"force-projector", "grave-mistake":"router", "create":"builder",
  "raze":"duo", "spectacular-disaster":"thorium-reactor", "mapper":"logic-display",
  "browser":"world-processor", "creator":"logic-display", "slayer":"dagger",
  "material-ii":"thorium", "material-i":"titanium", "kamikaze":"blast-compound",
  "direct-assault":"command-center", "swarm":"dagger", "legions":"ground-factory",
  "listened":"core-shard", "naval-units":"risso", "collector":"core-nucleus",
  "crowd":"router", "invulnerable":"meltdown", "liftoff":"launch-pad",
  "heresy":"router", "lone-guardian":"core-shard", "incinerate":"pyratite",
  "efficiency":"water", "classic-mode":"logic-display", "scholar":"micro-processor",
  "head-start":"core-shard", "ignition":"impact-reactor", "endless-shipments":"mass-driver",
  "it-begins":"ground-factory", "flock":"poly", "roboticist":"unit-factory",
  "escalation":"oct", "architect":"logic-display", "global-domination":"core-nucleus",
  "airlift":"oct", "ultimate-form":"oct", "production-i":"silicon-smelter",
  "production-ii":"surge-tower", "small-empire":"core-shard", "spiral":"router",
  "designer":"logic-display", "distribution":"mass-driver", "overdrive":"overdrive-projector",
  "mending":"mend-projector", "inefficiency":"water-extractor", "stockpile":"core-nucleus",
  "against-all-odds":"duo", "loadout":"core-shard", "outbreak":"neoplasia-reactor",
  "brittle":"blast-compound", "serpulo-mastery":"router", "erekir-mastery":"beryllium-wall",
  "shields-down":"force-projector", "manual":"micro-processor", "blackout":"power-node",
  "power-surge":"surge-tower", "high-capacity":"battery-large", "bad-idea":"combustion-generator",
  "contamination":"neoplasia-reactor", "modified":"router", "full-experience":"router",
  "hackerman":"logic-processor", "direct-control":"command-center", "behind-enemy-lines":"oct",
  "vengeance":"flare", "airborne":"dagger", "hovercraft":"elude", "terrain-boost":"overdrive-projector",
  "cleanup":"spore-pod", "global-sweep":"spore-pod", "neutralized":"shockwave-tower",
  "unfortunately":"router", "erekir-completion":"core-acropolis", "serpulo-completion":"core-nucleus",
  "lethal-payload":"mass-driver"
};

function achievementRarity(id){
  return Object.prototype.hasOwnProperty.call(ACHIEVEMENT_RARITY, id) ? ACHIEVEMENT_RARITY[id] : null;
}

function achievementSprite(id){
  var name = ACHIEVEMENT_SPRITES[id];
  try{
    if(name != null && Core.atlas.has(name)) return Core.atlas.find(name);
    if(Core.atlas.has("router")) return Core.atlas.find("router");
  }catch(error){}
  return Icon.book;
}

var steamSearchStyle = null;
var STORE_KEY = "steam-achievements.progress.v1";
var progress = {};

// Writes diagnostics to the Mindustry data directory so UI failures can be
// reported even when an in-game error dialog cannot be created.
function writeDiagnosticLog(context, error){
  var details = "[Steam Achievements] " + String(context) + "\n";
  details += "Time: " + new Date().toString() + "\n";
  if(error != null){
    details += "Error: " + String(error) + "\n";
    try{
      if(error.stack != null) details += "Stack: " + String(error.stack) + "\n";
    }catch(stackError){}
    try{
      if(error.rhinoException != null) details += "Rhino: " + String(error.rhinoException) + "\n";
    }catch(rhinoError){}
  }
  details += "----------------------------------------\n";
  try{
    var logFile = Core.settings.getDataDirectory().child("steam-achievements.log");
    logFile.writeString(details, true);
    print("[Steam Achievements] Diagnostic saved: " + logFile.absolutePath());
  }catch(fileError){
    print(details);
    print("[Steam Achievements] Could not write diagnostic file: " + String(fileError));
  }
}

function isRouterLanguage(){
  try{
    // Mindustry stores the selected language in this setting.
    if(String(Core.settings.getString("locale")).toLowerCase() === "router") return true;
    var locale = Core.bundle.getLocale();
    if(locale != null){
      return String(locale.getLanguage()).toLowerCase() === "router" ||
        String(locale.toString()).toLowerCase() === "router";
    }
  }catch(error){}
  return false;
}

// Match Mindustry's Router locale: replace every non-space character with
// the actual Router block glyph (Iconc.blockRouter), preserving spaces.
function routerize(value){
  var source = String(value == null ? "" : value);
  try{
    source = Packages.arc.util.Strings.stripColors(source);
  }catch(colorError){}
  var symbol;
  try{
    symbol = Packages.java.lang.Character.toString(Packages.mindustry.gen.Iconc.blockRouter);
  }catch(iconError){
    try{
      symbol = Packages.java.lang.Character.toString(Iconc.blockRouter);
    }catch(globalIconError){
      print("[Steam Achievements] Router glyph unavailable: " + globalIconError);
      return source;
    }
  }
  return source.replace(/\S/g, symbol);
}

function bundleText(key, fallback){
  if(isRouterLanguage()) return routerize(fallback);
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

function achievementName(item){
  if(isRouterLanguage()) return routerize(item[1]);
  return bundleText("sa.achievement." + item[0] + ".name", item[1]);
}
function achievementDescription(item){
  if(isRouterLanguage()) return routerize(item[2]);
  return bundleText("sa.achievement." + item[0] + ".description", item[2]);
}

function formatAchievementNumber(value){
  var n = Math.max(0, Math.floor(Number(value) || 0));
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function achievementProgressText(id){
  var stats = progress.__stats || {};
  var current = null, target = null;
  if(id === "scrapper"){ current = stats.enemyUnits || 0; target = 1000; }
  else if(id === "purge"){ current = stats.enemyUnits || 0; target = 100000; }
  else if(id === "create"){ current = stats.blocksBuilt || 0; target = 10000; }
  else if(id === "raze"){ current = stats.enemyBlocks || 0; target = 1000; }
  else if(id === "legions"){ current = stats.unitsBuilt || 0; target = 1000; }
  else if(id === "architect"){ current = stats.schematics || 0; target = 20; }
  else if(id === "designer"){ current = stats.schematics || 0; target = 500; }
  else if(id === "mapper"){ current = stats.maps || 0; target = 10; }
  else if(id === "endless-shipments"){ current = stats.itemsLaunched || 0; target = 100000; }
  else if(id === "roboticist"){ current = stats.unitTypesBuilt || 0; target = 30; }
  else if(id === "conqueror"){ current = stats.attackWins || 0; target = 10; }
  else if(id === "champion"){ current = stats.pvpWins || 0; target = 10; }
  else if(id === "core-rain"){ current = stats.launches || 0; target = 30; }
  else if(id === "cleanup"){ current = stats.boulders || 0; target = 100; }
  else if(id === "global-sweep"){ current = stats.boulders || 0; target = 10000; }
  else if(id === "swarm"){ current = stats.maxActiveUnits || 0; target = 100; }
  else if(id === "flock"){ current = stats.maxPolyUnits || 0; target = 10; }
  else if(id === "small-empire"){ current = stats.sectorsControlled || 0; target = 10; }
  else if(id === "production-i"){ current = stats.maxProduction || 0; target = 5000; }
  else if(id === "production-ii"){ current = stats.maxProduction || 0; target = 50000; }
  else if(id === "stockpile"){ current = stats.totalCampaignItems || 0; target = 10000000; }
  else if(id === "blackout"){ current = Math.max(0, -(stats.minPowerBalance || 0)); target = 10000; }
  else if(id === "power-surge"){ current = stats.maxPowerBalance || 0; target = 100000; }
  else if(id === "high-capacity"){ current = stats.maxBatteryStored || 0; target = 1000000; }
  if(current == null || target == null) return null;
  return formatAchievementNumber(Math.min(current, target)) + " / " + formatAchievementNumber(target);
}

function findAchievement(id){
  for(var i = 0; i < ACHIEVEMENTS.length; i++){
    if(ACHIEVEMENTS[i][0] === id) return ACHIEVEMENTS[i];
  }
  return null;
}

// Cached reference to the actual build-palette panel (not its full-screen wrapper).
var achievementPlacementFrame = null;

function findAchievementPlacementPanel(root, screenWidth, screenHeight){
  if(root == null || root.getChildren == null) return null;
  var best = null;
  var bestArea = 0;
  function visit(group, depth){
    if(group == null || depth > 5 || group.getChildren == null) return;
    var children = group.getChildren();
    for(var i = 0; i < children.size; i++){
      var child = children.get(i);
      if(child == null) continue;
      var w = child.getWidth();
      var h = child.getHeight();
      // Ignore full-screen wrappers; the build palette itself is a smaller
      // bottom-right panel. Prefer the largest matching descendant.
      if(w > 0 && h > 0 && w < screenWidth * 0.9 && h < screenHeight * 0.9){
        var area = w * h;
        if(area > bestArea){
          best = child;
          bestArea = area;
        }
      }
      if(child.getChildren != null) visit(child, depth + 1);
    }
  }
  visit(root, 0);
  return best;
}

function showAchievementToast(item, preview){
  if(item == null) return false;
  try{
    // Real unlock notifications are only shown during gameplay. The preview
    // button may also be used from the main menu.
    if(!preview && (Vars.state == null || Vars.state.isMenu())) return false;

    var overlay = new Table();
    overlay.setFillParent(true);
    overlay.touchable = Packages.arc.scene.event.Touchable.disabled;

    var panel = new Table(steamCardBackground(false));
    panel.margin(7);
    panel.defaults().pad(3);

    var body = new Table();
    body.image(achievementSprite(item[0])).size(54).pad(5).left();
    var details = new Table();
    details.left();
    details.add("[lightgray]" + bundleText("sa.toast", "Achievement unlocked") + "[]")
      .left().growX().wrap().row();
    details.add("[white]" + achievementName(item) + "[]")
      .left().growX().wrap().padTop(2).row();
    body.add(details).growX().left();
    panel.add(body).growX().row();

    var container = new Table();
    var toastStackEntry = {container:container, overlay:overlay};
    if(typeof activeAchievementToasts === "undefined") activeAchievementToasts = [];
    activeAchievementToasts.push(toastStackEntry);
    var inGame = Vars.state != null && !Vars.state.isMenu() && Vars.ui != null && Vars.ui.hudGroup != null;
    var maxWidth = 350;
    container.add(panel).growX();
    overlay.addChild(container);

    var placementPanel = null;
    if(inGame){
      var hudChildren = Vars.ui.hudGroup.getChildren();
      var placementWrapper = hudChildren.get(hudChildren.size - 1);
      placementPanel = findAchievementPlacementPanel(
        placementWrapper,
        Vars.ui.hudGroup.getWidth(),
        Vars.ui.hudGroup.getHeight()
      );
      if(placementPanel == null){
        throw new Error("Build palette panel was not found");
      }
      achievementPlacementFrame = placementPanel;
    }

    function updateToastPosition(){
      try{
        var parent = inGame ? Vars.ui.hudGroup : Core.scene.root;
        var width = Math.max(1, parent.getWidth());
        var height = Math.max(1, parent.getHeight());
        overlay.setSize(width, height);
        overlay.setPosition(0, 0);

        var toastWidth = Math.min(maxWidth, width);
        container.setWidth(toastWidth);
        container.layout();
        container.setHeight(container.getPrefHeight());

        // Center gameplay notifications against the actual screen center,
        // not the HUD group's width (which can differ on some device layouts).
        // Convert the screen-center point into the overlay's local coordinates.
        var x = Math.max(0, width - toastWidth);
        if(inGame){
          var screenRoot = Core.scene.root;
          var centerPoint = new Packages.arc.math.geom.Vec2(screenRoot.getWidth() / 2, 0);
          screenRoot.localToStageCoordinates(centerPoint);
          overlay.stageToLocalCoordinates(centerPoint);
          x = Math.max(0, centerPoint.x - toastWidth / 2);
        }
        // Keep the main-menu placement at the bottom-right.
        var y = 0;
        if(inGame && placementPanel != null){
          placementPanel.validate();
          var point = new Packages.arc.math.geom.Vec2(placementPanel.getWidth(), placementPanel.getHeight());
          placementPanel.localToStageCoordinates(point);
          overlay.stageToLocalCoordinates(point);
          y = Math.max(0, point.y + Packages.arc.util.Scl.scl(4));
        }
        var stackIndex = activeAchievementToasts.indexOf(toastStackEntry);
        if(stackIndex < 0) stackIndex = 0;
        // New notifications are stacked upward by the real heights of all
        // earlier cards, so wrapped text cannot make cards overlap.
        var stackOffset = 0;
        for(var stackItem = 0; stackItem < stackIndex; stackItem++){
          stackOffset += activeAchievementToasts[stackItem].container.getHeight() + Packages.arc.util.Scl.scl(8);
        }
        y += stackOffset;
        container.setPosition(x, y);
      }catch(positionError){
        print("[Steam Achievements] Toast positioning failed: " + positionError);
      }
    }

    if(inGame){
      // Draw the build palette after the toast so it always remains in front.
      var hudChildren = Vars.ui.hudGroup.getChildren();
      var paletteIndex = Math.max(0, hudChildren.size - 1);
      Vars.ui.hudGroup.addChildAt(paletteIndex, overlay);
    }else{
      Core.scene.add(overlay);
    }

    updateToastPosition();
    overlay.update(updateToastPosition);

    var height = container.getPrefHeight();
    container.setTranslation(0, -height);
    container.color.a = 0;
    if(!preview) Sounds.message.play();
    container.actions(Packages.arc.scene.actions.Actions.sequence(
      Packages.arc.scene.actions.Actions.parallel(
        Packages.arc.scene.actions.Actions.translateBy(0, height, 0.65, Packages.arc.math.Interp.fade),
        Packages.arc.scene.actions.Actions.fadeIn(0.65)
      ),
      Packages.arc.scene.actions.Actions.delay(3.6),
      Packages.arc.scene.actions.Actions.parallel(
        Packages.arc.scene.actions.Actions.translateBy(0, -height, 0.35, Packages.arc.math.Interp.fade),
        Packages.arc.scene.actions.Actions.fadeOut(0.35)
      ),
      Packages.arc.scene.actions.Actions.run(function(){
        overlay.remove();
        var stackIndex = activeAchievementToasts.indexOf(toastStackEntry);
        if(stackIndex >= 0) activeAchievementToasts.splice(stackIndex, 1);
      })
    ));
    return true;
  }catch(error){
    print("[Steam Achievements] Achievement popup failed: " + error);
    try{
      Vars.ui.showInfoToast(bundleText("sa.toast", "Achievement unlocked") + ": " + achievementName(item), 4);
      return true;
    }catch(fallbackError){
      print("[Steam Achievements] Achievement toast fallback failed: " + fallbackError);
      return false;
    }
  }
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
  showAchievementToast(item);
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

function achievementDate(id){
  try{
    var date = new Date(Number(progress[id]));
    if(isNaN(date.getTime())) return "";
    var month = String(date.getMonth() + 1), day = String(date.getDate());
    if(month.length < 2) month = "0" + month;
    if(day.length < 2) day = "0" + day;
    return date.getFullYear() + "-" + month + "-" + day;
  }catch(error){ return ""; }
}

function buildAchievementRows(list, filter){
  var ordered = orderedAchievements(), shown = 0;
  for(var i = 0; i < ordered.length; i++){
    var item = ordered[i], isUnlocked = !!progress[ordered[i][0]];
    if(filter === "unlocked" && !isUnlocked) continue;
    if(filter === "locked" && isUnlocked) continue;
    var title = item[3] && !isUnlocked ? bundleText("sa.hidden", "Hidden achievement") : achievementName(item);
    var description = item[3] && !isUnlocked ? bundleText("sa.hidden-desc", "Details will be revealed once unlocked.") : achievementDescription(item);
    var status = isUnlocked ? "[accent]" + bundleText("sa.status-unlocked", "UNLOCKED") + "[]" : "[gray]" + bundleText("sa.status-locked", "LOCKED") + "[]";
    var mark = isUnlocked ? "[accent]✓[]" : "[gray]•[]";
    var date = isUnlocked ? "  [gray]" + achievementDate(item[0]) + "[]" : "";
    var line = mark + "  " + (isUnlocked ? "[white]" : "[lightgray]") +
      title + "[]   " + status + date + "\n" + "[gray]" + description + "[]";
    list.add(line).left().growX().wrap().pad(12).row();
    list.image().color(Pal.gray).height(1).growX().row();
    shown++;
  }
  if(shown === 0) list.add(bundleText("sa.empty", "No achievements in this view.")).left().pad(20).row();
}

function errorReport(context, error){
  var report = "[Steam Achievements] " + context + "\n";
  try{
    report += "Mindustry version: " + (Vars.mods != null ? Vars.mods.getMod("mindustry").meta.version : "unknown") + "\n";
  }catch(ignored){}
  try{
    report += "Error: " + String(error) + "\n";
    if(error != null && error.stack != null) report += "\nStack trace:\n" + String(error.stack);
    else if(error != null && error.rhinoException != null) report += "\nJava exception:\n" + String(error.rhinoException);
  }catch(formatError){
    report += "Could not format error details: " + String(formatError);
  }
  return report;
}

function copyErrorReport(report){
  if(report == null || String(report).length === 0) return false;
  try{
    Core.app.setClipboardText(String(report));
    try{ Vars.ui.showInfo("Error report copied. Paste it into the chat."); }catch(ignored){}
    return true;
  }catch(copyError){
    print("[Steam Achievements] Clipboard copy failed: " + copyError);
    try{ Vars.ui.showInfo("Automatic copy failed. Use the Copy last error button in the main menu."); }catch(ignored){}
    return false;
  }
}

function showCopyableError(context, error){
  var report = errorReport(context, error);
  print(report);

  try{
    var dialog = new BaseDialog("UI ERROR");
    dialog.setFillParent(false);
    dialog.cont.margin(10);
    dialog.cont.add("An error occurred. Copy the report and send it here.").left().wrap().growX().pad(6).row();

    // Use Mindustry's Cons<Table> pane overload. Passing a Table instance
    // directly is not supported consistently across Arc/Mindustry builds.
    dialog.cont.pane(function(p){
      p.add(report).left().top().wrap().growX().pad(8);
    }).width(Math.max(220, Math.min(Core.graphics.getWidth() - 40, 620)))
      .height(Math.max(140, Math.min(Core.graphics.getHeight() * 0.55, 420)))
      .grow().row();

    dialog.buttons.defaults().size(220, 58).pad(4);
    dialog.buttons.button(bundleText("sa.copy-error-action", "COPY ERROR"), function(){
      copyErrorReport(report);
    });
    dialog.buttons.button(bundleText("sa.close-error", "CLOSE"), function(){ dialog.hide(); });
    dialog.closeOnBack();
    dialog.show();
  }catch(dialogError){
    print("[Steam Achievements] Could not display error report dialog: " + dialogError);
    print(errorReport("Original UI error", error));
    print(errorReport("Error-report dialog failure", dialogError));
    try{
      Vars.ui.showInfo("The error window could not open. The error details were printed to the game log.");
    }catch(ignored){}
  }
}
var steamGradientDrawable = null;
// Cached UI drawables and button styles.
var steamTabStyleIdle = null;
var steamTabStyleActive = null;
var steamSecretDrawable = null;

function makeGradientDrawable(width, leftHex, rightHex){
  var pixmap = null;
  try{
    pixmap = new Pixmap(width, 2);
    var left = Color.valueOf(leftHex);
    var right = Color.valueOf(rightHex);
    for(var x = 0; x < width; x++){
      var color = left.cpy().lerp(right, x / Math.max(1, width - 1));
      pixmap.set(x, 0, color);
      pixmap.set(x, 1, color);
    }
    var texture = new Texture(pixmap);
    texture.setFilter(Texture.TextureFilter.linear);
    texture.setWrap(Texture.TextureWrap.clampToEdge);
    return new TextureRegionDrawable(new TextureRegion(texture));
  }finally{
    if(pixmap != null){
      try{ pixmap.dispose(); }catch(ignored){}
    }
  }
}

function steamGradient(){
  if(steamGradientDrawable == null){
    try{ steamGradientDrawable = makeGradientDrawable(256, "176b9a", "102a4b"); }
    catch(error){ steamGradientDrawable = Tex.button; print("[Steam Achievements] Header gradient fallback: " + error); }
  }
  return steamGradientDrawable;
}

var steamRarityDrawables = {};

function rarityTier(value){
  if(value == null) return "normal";
  if(value <= 1) return "mythic";
  if(value <= 2.5) return "legendary";
  if(value <= 5) return "epic";
  if(value <= 10) return "rare";
  if(value <= 15) return "uncommon";
  return "normal";
}

function steamCardBackground(value){
  var tier = typeof value === "boolean" ? (value ? "epic" : "normal") : rarityTier(value);
  if(steamRarityDrawables[tier] != null) return steamRarityDrawables[tier];
  var left = "26313d", right = "1b2530";
  if(tier === "mythic"){ left = "55452a"; right = "292337"; }
  else if(tier === "legendary"){ left = "593b2d"; right = "29243a"; }
  else if(tier === "epic"){ left = "45345f"; right = "202638"; }
  else if(tier === "rare"){ left = "244d70"; right = "1c293a"; }
  else if(tier === "uncommon"){ left = "23514e"; right = "1c2d38"; }
  try{ steamRarityDrawables[tier] = makeGradientDrawable(128, left, right); }
  catch(error){ steamRarityDrawables[tier] = Tex.button; }
  return steamRarityDrawables[tier];
}

function steamSearchFieldStyle(){
  // Build the style locally instead of relying on a cached global. This avoids
  // Rhino ReferenceError issues when the script is reloaded by the mod loader.
  var style = new TextField.TextFieldStyle(Styles.defaultField);
  var bg = steamCardBackground(false);
  style.background = bg;
  style.focusedBackground = steamGradient();
  style.disabledBackground = bg;
  style.invalidBackground = bg;
  style.fontColor = Color.valueOf("e4edf5");
  style.focusedFontColor = Color.white;
  return style;
}

function steamSecretBackground(){
  if(steamSecretDrawable == null){
    try{ steamSecretDrawable = makeGradientDrawable(64, "604c82", "27233b"); }
    catch(error){ steamSecretDrawable = Tex.button; }
  }
  return steamSecretDrawable;
}

function steamFilterStyle(active){
  if(active && steamTabStyleActive != null) return steamTabStyleActive;
  if(!active && steamTabStyleIdle != null) return steamTabStyleIdle;
  var style = new TextButton.TextButtonStyle(Styles.flatTogglet);
  var bg = active ? steamGradient() : steamCardBackground(false);
  style.up = bg;
  style.over = bg;
  style.down = bg;
  style.checked = bg;
  style.checkedOver = bg;
  style.fontColor = active ? Color.white : Color.valueOf("aebdca");
  style.overFontColor = Color.white;
  style.downFontColor = Color.white;
  style.checkedFontColor = Color.white;
  if(active) steamTabStyleActive = style;
  else steamTabStyleIdle = style;
  return style;
}


var steamIconGlowDrawables = {};
var steamIconGlowSoftDrawables = {};
function makeStripedGoldFrame(soft){
  var pixmap = null;
  try{
    var size = 96;
    pixmap = new Pixmap(size, size);
    var pixel = new Color(0.0, 0.0, 0.0, 0.0);
    var gold = Color.valueOf(soft ? "9b702d" : "f2c45e");
    var bright = Color.valueOf(soft ? "6e5125" : "ffe39a");
    for(var x = 0; x < size; x++){
      for(var y = 0; y < size; y++){
        var edge = Math.min(x, y, size - 1 - x, size - 1 - y);
        if(edge < 7 || edge > 14) continue;
        // Diagonal gold bands form a square frame; the center stays transparent.
        var stripe = ((x + y) % 18) < 7;
        var color = stripe ? bright : gold;
        var fade = soft ? 0.48 : (edge < 9 || edge > 12 ? 0.72 : 0.96);
        pixel.set(color.r, color.g, color.b, fade);
        pixmap.set(x, y, pixel);
      }
    }
    var texture = new Texture(pixmap);
    texture.setFilter(Texture.TextureFilter.linear);
    texture.setWrap(Texture.TextureWrap.clampToEdge);
    return new TextureRegionDrawable(new TextureRegion(texture));
  }finally{
    if(pixmap != null){ try{ pixmap.dispose(); }catch(ignored){} }
  }
}
function steamIconGlowBackground(tier, soft){
  var cache = soft ? steamIconGlowSoftDrawables : steamIconGlowDrawables;
  if(cache[tier] != null) return cache[tier];
  try{
    cache[tier] = makeStripedGoldFrame(soft);
  }catch(error){
    cache[tier] = steamCardBackground(false);
    print("[Steam Achievements] Striped gold glow fallback: " + error);
  }
  return cache[tier];
}

function achievementRarityColor(value){
  if(value == null) return Color.valueOf("73869a");
  if(value <= 1) return Color.valueOf("ffd36b");
  if(value <= 2.5) return Color.valueOf("ff9868");
  if(value <= 5) return Color.valueOf("c18cff");
  if(value <= 10) return Color.valueOf("65aaff");
  if(value <= 15) return Color.valueOf("55c6bd");
  if(value <= 50) return Color.valueOf("8295a7");
  return Color.valueOf("b2bbc4");
}

function rarityLabel(value){
  if(value == null) return bundleText("sa.rarity-unknown", "GLOBAL RATE UNKNOWN");
  if(value <= 5) return bundleText("sa.rarity-ultra", "ULTRA RARE");
  if(value <= 15) return bundleText("sa.rarity-very", "VERY RARE");
  if(value <= 25) return bundleText("sa.rarity-rare", "RARE");
  if(value <= 50) return bundleText("sa.rarity-uncommon", "UNCOMMON");
  return bundleText("sa.rarity-common", "COMMON");
}

function openAchievements(){
  try{
    var dialog = new BaseDialog(bundleText("sa.menu", "Achievements"));
    var activeFilter = "all";

    function addAchievementCard(parent, item){
      var isUnlocked = !!progress[item[0]];
      // All conditions stay visible, including those for secret achievements.
      var hidden = false;
      var title = achievementName(item);
      var description = achievementDescription(item);
      var rate = achievementRarity(item[0]);
      var tier = rarityTier(rate);
      // Steam marks achievements below 10% global unlock rate as rare.
      // Keep the animated halo only for that rare group, not common awards.
      var glow = rate != null && rate <= 14.0;
      var glowColor = achievementRarityColor(rate);

      // Match Steam presentation: keep the card neutral; rarity glow belongs to the icon only.
      var card = new Table(steamCardBackground(false));
      card.margin(7);
      card.defaults().pad(3);

      if(hidden){
        var secretBadge = new Table(steamSecretBackground());
        secretBadge.image(Icon.lock).size(23).color(Color.valueOf("c4b0e8")).padRight(2);
        secretBadge.add("[white]?[]").center();
        card.add(secretBadge).size(48, 48).padRight(10);
      }else{
        var iconFrame = new Table(glow ? steamIconGlowBackground(tier, false) : steamCardBackground(false));
        iconFrame.image(achievementSprite(item[0])).size(40).color(isUnlocked ? Color.white : Color.valueOf("8d9aa7"));
        if(glow){
          // Rare achievements get a gentle breathing glow, like Steam's rarity treatment.
          // Only the small icon tile changes; no color is applied to the card or text.
          iconFrame.update(function(){
            try{
              var pulse = (Math.sin(Core.graphics.getFrameId() / 18) + 1) / 2;
              iconFrame.setBackground(steamIconGlowBackground(tier, pulse < 0.5));
            }catch(error){}
          });
        }
        card.add(iconFrame).size(56, 56).padRight(10);
      }

      var info = new Table();
      info.left();
      info.add((isUnlocked ? "[white]" : "[lightgray]") + title + "[]").left().growX().row();
      info.add("[gray]" + description + "[]").left().growX().wrap().row();
      var counterText = achievementProgressText(item[0]);
      if(counterText != null){
        info.add("[lightgray]" + counterText + "[]").left().padTop(3).row();
      }
      var rarityText = rate == null ? "?" : rate.toFixed(1) + "%";
      info.add("[" + (glow ? "accent" : "lightgray") + "]" + rarityText + " " + bundleText("sa.players-earned", "OF PLAYERS") + "  ·  " + rarityLabel(rate) + "[]").left().padTop(4).row();
      card.add(info).growX().left();

      var right = new Table();
      right.right();
      right.add((isUnlocked ? "[accent]" : "[gray]") + (isUnlocked ? bundleText("sa.status-unlocked", "UNLOCKED") : bundleText("sa.status-locked", "LOCKED")) + "[]").right().row();
      if(isUnlocked) right.add("[lightgray]" + achievementDate(item[0]) + "[]").right().row();
      card.add(right).width(104).right();

      parent.add(card).growX().pad(3).row();
    }

    var searchQuery = "";
    var list = new Table();
    // Keep the first rows anchored to the top of the scrollable list.
    list.left().top();

    function renderList(){
      list.clearChildren();
      var ordered = orderedAchievements();
      var shown = 0;
      for(var i = 0; i < ordered.length; i++){
        var item = ordered[i];
        var isUnlocked = !!progress[item[0]];
        if(activeFilter === "unlocked" && !isUnlocked) continue;
        if(activeFilter === "locked" && isUnlocked) continue;
        var searchable = (achievementName(item) + " " + achievementDescription(item)).toLowerCase();
        if(searchQuery.length > 0 && searchable.indexOf(searchQuery) < 0) continue;
        addAchievementCard(list, item);
        shown++;
      }
      if(shown === 0){
        var empty = new Table(steamCardBackground(false));
        empty.margin(18);
        empty.add("[lightgray]" + bundleText("sa.empty-search", "No matching achievements.") + "[]").center();
        list.add(empty).growX().pad(8).row();
      }
    }

    function rebuild(){
      try{
        dialog.cont.clearChildren();
        dialog.cont.margin(10);
        dialog.cont.defaults().pad(4);

        var unlocked = countUnlocked();
        var total = ACHIEVEMENTS.length;
        var percent = Math.round(unlocked * 100 / total);

        var header = new Table(steamGradient());
        header.margin(16);
        header.add("[white]" + bundleText("sa.header", "MINDUSTRY  /  ACHIEVEMENTS") + "[]").left().growX();
        header.add("[white]" + unlocked + " / " + total + "[]").right();
        header.row();
        header.add("[lightgray]" + percent + "% " + bundleText("sa.unlocked", "unlocked") + "[]").left().growX();
        var medalName = percent >= 100 ? bundleText("sa.medal-platinum", "PLATINUM") : percent >= 75 ? bundleText("sa.medal-gold", "GOLD") : percent >= 50 ? bundleText("sa.medal-silver", "SILVER") : percent >= 25 ? bundleText("sa.medal-bronze", "BRONZE") : "—";
        var medalColor = percent >= 100 ? "dce5ee" : percent >= 75 ? "ffd45e" : percent >= 50 ? "c7d0da" : percent >= 25 ? "c9874b" : "82909e";
        header.add("[#" + medalColor + "]" + medalName + "[]").right();
        header.row();
        header.add("[white]" + bundleText("sa.subtitle", "ACHIEVEMENT COLLECTION") + "[]").left().colspan(2);
        dialog.cont.add(header).growX().padBottom(6).row();

        var track = new Table(steamCardBackground(false));
        track.margin(2);
        var trackWidth = Math.max(120, Core.graphics.getWidth() - 100);
        var fillWidth = Math.max(2, trackWidth * percent / 100);
        var fill = new Table(steamGradient());
        fill.add("").height(9).growX();
        track.add(fill).width(fillWidth).height(11).left();
        track.add().growX();
        dialog.cont.add(track).growX().height(13).padLeft(8).padRight(8).row();

        // Search is kept separate from the result list, so typing never loses focus.
        var searchBar = new Table(steamCardBackground(false));
        searchBar.margin(5);
        searchBar.image(Icon.zoom).size(22).color(Color.valueOf("8fa6ba")).padLeft(7).padRight(5);
        var searchField = searchBar.field(searchQuery, steamSearchFieldStyle(), function(value){
          searchQuery = String(value).toLowerCase().trim();
          renderList();
        }).growX().height(42).padRight(8).get();
        searchField.setMessageText(bundleText("sa.search-label", "Search achievements..."));
        dialog.cont.add(searchBar).growX().padTop(7).row();

        var filters = new Table();
        filters.defaults().height(42).pad(3);
        filters.button(bundleText("sa.filter-all", "ALL"), steamFilterStyle(activeFilter === "all"), function(){
          activeFilter = "all";
          rebuild();
        }).growX();
        filters.button(bundleText("sa.filter-unlocked", "UNLOCKED"), steamFilterStyle(activeFilter === "unlocked"), function(){
          activeFilter = "unlocked";
          rebuild();
        }).growX();
        filters.button(bundleText("sa.filter-locked", "LOCKED"), steamFilterStyle(activeFilter === "locked"), function(){
          activeFilter = "locked";
          rebuild();
        }).growX();
        dialog.cont.add(filters).growX().padTop(5).padBottom(5).row();

        renderList();
        // Explicitly reset the achievement pane to its top after rebuilding.
        // This prevents the first unlocked achievement from appearing halfway
        // down when the dialog/pane is rebuilt on mobile.
        var achievementPane = dialog.cont.pane(function(p){
          p.add(list).growX().top();
        }).grow().scrollX(false).get();
        dialog.cont.row();
        achievementPane.layout();
        achievementPane.setScrollY(0);
      }catch(error){
        try{ dialog.hide(); }catch(ignored){}
        writeDiagnosticLog("Achievements UI rebuild failed", error);
        showCopyableError("Achievements window UI failed while rebuilding", error);
      }
    }

    dialog.setFillParent(true);
    rebuild();
    dialog.buttons.defaults().size(180, 46).pad(4);
    dialog.buttons.button(bundleText("sa.preview", bundleText("sa.toast", "Achievement unlocked")), Icon.play, function(){
      // Close the modal first: otherwise it covers the toast in the menu.
      // This is only a visual preview and never changes achievement progress.
      dialog.hide();
      Core.app.post(function(){
        showAchievementToast(findAchievement("scrapper"), true);
      });
    });
    dialog.buttons.button(bundleText("sa.close", "CLOSE"), steamFilterStyle(false), function(){ dialog.hide(); });
    dialog.closeOnBack();
    dialog.show();
  }catch(error){
    writeDiagnosticLog("Opening achievements window failed", error);
    showCopyableError("Could not open achievements window", error);
  }
}

var achievementsButtonRegistered = false;
var achievementsTrophyDrawable = null;
function achievementTrophyIcon(){
  if(achievementsTrophyDrawable != null) return achievementsTrophyDrawable;
  var pixmap = null;
  try{
    pixmap = new Pixmap(32, 32);
    var percent = ACHIEVEMENTS.length > 0 ? Math.floor(countUnlocked() * 100 / ACHIEVEMENTS.length) : 0;
    var medalHex = percent >= 100 ? "dce5ee" : percent >= 75 ? "ffd45e" : percent >= 50 ? "c7d0da" : percent >= 25 ? "c9874b" : "82909e";
    var lightHex = percent >= 100 ? "ffffff" : percent >= 75 ? "fff0a8" : percent >= 50 ? "edf2f7" : percent >= 25 ? "e5ad73" : "aab5c0";
    var gold = Color.valueOf(medalHex);
    var light = Color.valueOf(lightHex);
    function rect(x, y, w, h, color){
      for(var px = x; px < x + w; px++){
        for(var py = y; py < y + h; py++) pixmap.set(px, py, color);
      }
    }
    // Small, readable cup silhouette at the menu's standard icon size.
    rect(9, 5, 14, 3, light);
    rect(10, 8, 12, 4, gold);
    rect(11, 12, 10, 4, gold);
    rect(13, 16, 6, 3, gold);
    rect(4, 7, 5, 3, gold);
    rect(4, 10, 3, 5, gold);
    rect(7, 13, 3, 3, gold);
    rect(23, 7, 5, 3, gold);
    rect(25, 10, 3, 5, gold);
    rect(22, 13, 3, 3, gold);
    rect(14, 19, 4, 5, gold);
    rect(11, 24, 10, 3, gold);
    rect(8, 27, 16, 3, light);
    var texture = new Texture(pixmap);
    texture.setFilter(Texture.TextureFilter.linear);
    texture.setWrap(Texture.TextureWrap.clampToEdge);
    achievementsTrophyDrawable = new TextureRegionDrawable(new TextureRegion(texture));
    return achievementsTrophyDrawable;
  }finally{
    if(pixmap != null){ try{ pixmap.dispose(); }catch(ignored){} }
  }
}

function addMainMenuButton(){
  if(achievementsButtonRegistered) return;
  try{
    if(Vars.ui == null || Vars.ui.menufrag == null) return;

    // Register through Mindustry's own MenuFragment API. Trigger.update
    // retries until UI initialization is complete; ResizeEvent rebuilds
    // the mobile/desktop menu after the custom button is registered.
    // Use the icon overload so Android creates the same fully styled
    // MobileButton as the built-in menu entries (not a text-only/no-style item).
    Vars.ui.menufrag.addButton(bundleText("sa.menu", "Achievements"), achievementTrophyIcon(), function(){
      writeDiagnosticLog("Achievements button pressed", null);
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

var activeAchievementToasts = [];


function installNativeAchievementConditions(){
  function campaign(){
    return Vars.state != null && Vars.state.isCampaign();
  }
  function stats(){
    progress.__stats = progress.__stats || {};
    return progress.__stats;
  }
  function addStat(key, amount){
    var st = stats();
    st[key] = (st[key] || 0) + (amount == null ? 1 : Math.max(0, Number(amount) || 0));
    saveProgress();
    return st[key];
  }
  function contentSeq(seq){
    var result = [];
    if(seq == null) return result;
    for(var i = 0; i < seq.size; i++) result.push(seq.get(i));
    return result;
  }
  function teamIsPlayer(team){
    try{ return Vars.player != null && team == Vars.player.team(); }catch(error){ return false; }
  }
  function builtBlockSet(){
    var st = stats();
    st.blockTypes = st.blockTypes || {};
    return st.blockTypes;
  }
  function builtUnitSet(){
    var st = stats();
    st.unitTypes = st.unitTypes || {};
    return st.unitTypes;
  }
  function blockListForPlanet(planet, transportOnly){
    var out = [];
    try{
      var blocks = Vars.content.blocks();
      for(var i = 0; i < blocks.size; i++){
        var block = blocks.get(i);
        if(block == null || !block.isVanilla() || !block.isVisibleOn(planet) ||
          block.buildVisibility != BuildVisibility.shown) continue;
        if(transportOnly){
          if(block.category == Category.distribution) out.push(block);
        }else if(block.synthetic() && String(block.name).indexOf("core-") !== 0){
          out.push(block);
        }
      }
    }catch(error){ print("[Steam Achievements] Block catalogue scan: " + error); }
    return out;
  }
  function allBlocksBuilt(planet){
    var required = blockListForPlanet(planet, false);
    var known = builtBlockSet();
    for(var i = 0; i < required.length; i++){
      if(!known[ String(required[i].name) ]) return false;
    }
    return required.length > 0;
  }
  function allTransportBuiltOnMap(planet){
    var required = blockListForPlanet(planet, true);
    if(required.length === 0) return false;
    var data = Vars.state.rules.defaultTeam.data();
    for(var i = 0; i < required.length; i++){
      if(data.getCount(required[i]) <= 0) return false;
    }
    return true;
  }
  function checkResearch(){
    try{
      if(Blocks.router.unlocked()) unlock("grave-mistake");
      if(Blocks.microProcessor.unlocked()) unlock("manual");
      if(!TechTree.all.contains(function(node){ return node.content.locked(); })) unlock("researcher");
    }catch(error){ print("[Steam Achievements] Research completion scan: " + error); }
  }

  // Exact v146 trigger equivalents for status-based achievements.
  try{
    if(Trigger.shock != null) Events.run(Trigger.shock, function(){ if(campaign()) unlock("overload"); });
    if(Trigger.blastFreeze != null) Events.run(Trigger.blastFreeze, function(){ if(campaign()) unlock("brittle"); });
  }catch(triggerError){ print("[Steam Achievements] Status trigger registration: " + triggerError); }

  // Initial conditions that may already be true when the mod is loaded.
  try{
    if(isRouterLanguage()) unlock("hidden-87");
    try{
      var routerGlyph = String(Blocks.router.emoji());
      if(String(Core.bundle.get("ok")) === routerGlyph + routerGlyph) unlock("hidden-87");
    }catch(routerCheckError){}
    if(Vars.mods != null && Vars.mods.list().size > 0) unlock("modified");
    try{
      if(Vars.platform != null &&
        Vars.platform.getWorkshopContent(Packages.mindustry.maps.Map.class).size > 0){
        unlock("browser");
      }
    }catch(workshopError){}
    checkResearch();
    if(Items.titanium.unlocked()) unlock("material-i");
    if(Items.thorium.unlocked()) unlock("material-ii");
    if(!Planets.serpulo.sectors.contains(function(sec){ return !sec.isCaptured(); })) unlock("global-domination");
    if(SectorPresets.origin.sector.isCaptured()) unlock("erekir-completion");
    if(SectorPresets.planetaryTerminal.sector.isCaptured()) unlock("serpulo-completion");
  }catch(initialError){ print("[Steam Achievements] Initial condition scan: " + initialError); }

  safeEvent(typeof UnlockEvent !== "undefined" ? UnlockEvent : null, function(event){
    try{
      if(event != null && event.content == Items.titanium) unlock("material-i");
      if(event != null && event.content == Items.thorium) unlock("material-ii");
      checkResearch();
    }catch(error){ print("[Steam Achievements] Unlock event: " + error); }
  }, "UnlockEvent");
  safeEvent(typeof ResearchEvent !== "undefined" ? ResearchEvent : null, checkResearch, "ResearchCheckEvent");

  safeEvent(typeof UnitDestroyEvent !== "undefined" ? UnitDestroyEvent : null, function(event){
    try{
      if(campaign() && event != null && event.unit != null &&
        !teamIsPlayer(event.unit.team) && event.unit.isBoss()){
        unlock("slayer");
      }
    }catch(error){ print("[Steam Achievements] Boss condition: " + error); }
  }, "BossDestroyEvent");

  safeEvent(typeof UnitBulletDestroyEvent !== "undefined" ? UnitBulletDestroyEvent : null, function(event){
    try{
      if(!campaign() || event == null || event.unit == null || event.bullet == null ||
        Vars.player == null || event.bullet.team != Vars.player.team()) return;
      var owner = event.bullet.owner;
      if(owner != null){
        var ownerName = "";
        try{ ownerName = String(owner.block.name); }catch(ignore){}
        if(ownerName.indexOf("wall") >= 0) unlock("deflection");
        if(event.unit.type == UnitTypes.eclipse && ownerName === "duo") unlock("against-all-odds");
        if(ownerName.indexOf("mass-driver") >= 0) unlock("lethal-payload");
      }
    }catch(error){ print("[Steam Achievements] Bullet kill conditions: " + error); }
  }, "UnitBulletDestroyEventNative");

  safeEvent(typeof BuildingBulletDestroyEvent !== "undefined" ? BuildingBulletDestroyEvent : null, function(event){
    try{
      if(campaign() && event != null && event.build != null && event.bullet != null &&
        event.build.block == Blocks.scatter && event.build.team == Vars.state.rules.waveTeam &&
        event.bullet.owner != null && event.bullet.owner.type == UnitTypes.flare &&
        teamIsPlayer(event.bullet.owner.team)){
        unlock("vengeance");
      }
    }catch(error){ print("[Steam Achievements] Scatter kill condition: " + error); }
  }, "BuildingBulletDestroyEvent");

  safeEvent(typeof UnitControlEvent !== "undefined" ? UnitControlEvent : null, function(event){
    try{
      if(event == null || event.unit == null) return;
      var tile = null;
      try{ tile = event.unit.tile(); }catch(ignore){}
      if(tile == null) return;
      var block = tile.block();
      if(block == Blocks.router) unlock("ultimate-form");
      try{
        var turretClass = Packages.mindustry.world.blocks.defense.turrets.Turret;
        if(tile.build != null && turretClass.class.isInstance(tile.build)) unlock("direct-control");
      }catch(turretCheckError){
        if(String(block.name).indexOf("turret") >= 0) unlock("direct-control");
      }
    }catch(error){ print("[Steam Achievements] Unit control conditions: " + error); }
  }, "UnitControlEvent");

  safeEvent(typeof PickupEvent !== "undefined" ? PickupEvent : null, function(event){
    try{
      if(campaign() && event != null && event.carrier != null && event.carrier.isPlayer() &&
        event.unit != null){
        var t5 = [UnitTypes.omura, UnitTypes.reign, UnitTypes.toxopid, UnitTypes.eclipse, UnitTypes.oct, UnitTypes.corvus];
        for(var i = 0; i < t5.length; i++) if(event.unit.type == t5[i]) unlock("airlift");
      }
    }catch(error){ print("[Steam Achievements] T5 pickup condition: " + error); }
  }, "PickupEvent");

  safeEvent(typeof PayloadDropEvent !== "undefined" ? PayloadDropEvent : null, function(event){
    try{
      if(campaign() && event != null && event.unit != null && event.carrier != null &&
        teamIsPlayer(event.carrier.team) &&
        Vars.state.rules.waveTeam.cores().contains(function(core){
          return core.within(event.unit, Vars.state.rules.enemyCoreBuildRadius);
        })){
        unlock("behind-enemy-lines");
      }
    }catch(error){ print("[Steam Achievements] Core-zone drop condition: " + error); }
  }, "PayloadDropEvent");

  safeEvent(typeof UnitDrownEvent !== "undefined" ? UnitDrownEvent : null, function(event){
    try{ if(campaign() && event != null && event.unit != null && event.unit.isPlayer()) unlock("naval-units"); }
    catch(error){}
  }, "PlayerDrownEvent");

  safeEvent(typeof UnitCreateEvent !== "undefined" ? UnitCreateEvent : null, function(event){
    try{
      if(!campaign() || event == null || event.unit == null || !teamIsPlayer(event.unit.team)) return;
      var t5 = [UnitTypes.omura, UnitTypes.reign, UnitTypes.toxopid, UnitTypes.eclipse, UnitTypes.oct, UnitTypes.corvus];
      for(var i = 0; i < t5.length; i++) if(event.unit.type == t5[i]) unlock("escalation");
      var types = builtUnitSet();
      if(!types[String(event.unit.type.name)]){
        types[String(event.unit.type.name)] = true;
        var built = 0;
        var units = Vars.content.units();
        for(var j = 0; j < units.size; j++){
          var type = units.get(j);
          if(!type.isHidden() && types[String(type.name)]) built++;
        }
        stats().unitTypesBuilt = built;
        saveProgress();
        if(built >= 30) unlock("roboticist");
      }
    }catch(error){ print("[Steam Achievements] Unit creation conditions: " + error); }
  }, "UnitCreateEventNative");

  safeEvent(typeof BlockBuildEndEvent !== "undefined" ? BlockBuildEndEvent : null, function(event){
    try{
      if(event == null || event.tile == null || !campaign()) return;
      var tile = event.tile;
      var block = tile.block();
      if(!event.breaking && event.unit != null && event.unit.isLocal()){
        var known = builtBlockSet();
        if(!known[String(block.name)]){
          known[String(block.name)] = true;
          saveProgress();
        }
        if(tile.build != null && block == Blocks.router &&
          tile.build.proximity().contains(function(other){ return other.block == Blocks.router; })){
          unlock("heresy");
        }
        if(tile.build != null && ((Number(tile.build.attrsum) || 0) > 0 || (Number(tile.build.boost) || 0) > 0)){
          unlock("terrain-boost");
        }
        if(tile.build != null && block.category == Category.distribution &&
          allTransportBuiltOnMap(Vars.state.rules.sector.planet)){
          unlock("distribution");
        }
        if(tile.build != null && block == Blocks.groundFactory) unlock("it-begins");
        if(tile.build != null && (String(block.name) == "mend-projector" || String(block.name) == "regen-projector")) unlock("mending");
        if(String(block.name) == "overdrive-projector") unlock("overdrive");
        if(String(block.name) == "water-extractor"){
          var linked = tile.getLinkedTiles(new Seq());
          if(linked.contains(function(other){ return other.floor().liquidDrop == Liquids.water; })){
            unlock("inefficiency");
          }
        }
        if(allBlocksBuilt(Planets.serpulo)) unlock("serpulo-mastery");
        if(allBlocksBuilt(Planets.erekir)) unlock("erekir-mastery");
        if(known["meltdown"] && known["spectre"] && known["foreshadow"]) unlock("invulnerable");

        // Detect a closed four-conveyor loop, matching the game's own check.
        if(String(block.name).indexOf("conveyor") >= 0){
          try{
            var visited = {};
            var current = tile;
            var closed = true;
            for(var step = 0; step < 4; step++){
              visited[String(current.pos())] = true;
              if(current.build == null){ closed = false; break; }
              var next = current.nearby(current.build.rotation);
              if(next == null || String(next.block().name).indexOf("conveyor") < 0){ closed = false; break; }
              current = next;
            }
            if(closed && current == tile && Object.keys(visited).length == 4) unlock("spiral");
          }catch(loopError){}
        }
      }else if(event.breaking && event.unit != null && event.unit.isLocal()){
        try{
          if(block.breakSound == Sounds.rockBreak){
            var total = addStat("boulders", 1);
            if(total >= 100) unlock("cleanup");
            if(total >= 10000) unlock("global-sweep");
          }
        }catch(boulderError){}
      }
    }catch(error){ print("[Steam Achievements] Build conditions: " + error); }
  }, "BlockBuildEndEventNative");

  safeEvent(typeof SectorCaptureEvent !== "undefined" ? SectorCaptureEvent : null, function(event){
    try{
      if(event == null || event.sector == null) return;
      var sector = event.sector;
      if((sector.isBeingPlayed() || (Vars.net != null && Vars.net.client()))){
        if(Vars.state.wave <= 5 && Vars.state.rules.attackMode) unlock("blitz");
      }
      if(Vars.state.rules.attackMode){
        var attackWins = addStat("attackWins", 1);
        if(attackWins >= 10) unlock("conqueror");
      }
      if(sector.planet == Planets.serpulo &&
        !sector.planet.sectors.contains(function(sec){ return !sec.hasBase(); })){
        unlock("global-domination");
      }
      if(sector.planet == Planets.erekir && sector.preset != null && sector.preset.isLastSector){
        unlock("erekir-completion");
      }
      if(sector.planet == Planets.serpulo && sector.preset != null && sector.preset.isLastSector){
        unlock("serpulo-completion");
      }
      if(sector.planet == Planets.serpulo){
        var controlled = sector.planet.sectors.count(function(sec){ return sec.hasBase(); });
        stats().sectorsControlled = controlled;
        saveProgress();
        if(controlled >= 10) unlock("small-empire");
      }
    }catch(error){ print("[Steam Achievements] Sector capture conditions: " + error); }
  }, "SectorCaptureEventNative");

  safeEvent(typeof WinEvent !== "undefined" ? WinEvent : null, function(){
    try{
      if(Vars.state != null && Vars.state.rules != null && Vars.state.rules.pvp){
        var wins = addStat("pvpWins", 1);
        if(wins >= 10) unlock("champion");
      }
    }catch(error){ print("[Steam Achievements] PvP win condition: " + error); }
  }, "WinEvent");

  safeEvent(typeof WaveEvent !== "undefined" ? WaveEvent : null, function(){
    try{
      if(!campaign()) return;
      if(Vars.state.wave >= 10 && (Vars.state.stats.buildingsBuilt || 0) == 0) unlock("lone-guardian");
      if(Vars.state.wave >= 100) unlock("tenacious");
    }catch(error){}
  }, "WaveAchievements");

  safeEvent(typeof SectorLaunchEvent !== "undefined" ? SectorLaunchEvent : null, function(event){
    try{
      if(campaign()){
        var launches = addStat("launches", 1);
        if(launches >= 30) unlock("core-rain");
      }
    }catch(error){}
  }, "SectorLaunchCounter");

  safeEvent(typeof LaunchItemEvent !== "undefined" ? LaunchItemEvent : null, function(){
    if(campaign()) unlock("liftoff");
  }, "LaunchItemAchievement");

  safeEvent(typeof PlayerJoin !== "undefined" ? PlayerJoin : null, function(){
    try{
      if(Vars.net != null && Vars.net.server()){
        var players = Groups.player.size();
        if(players >= 10) unlock("crowd");
      }
    }catch(error){}
  }, "HostPlayerCount");

  safeEvent(typeof ClientPreConnectEvent !== "undefined" ? ClientPreConnectEvent : null, function(event){
    try{
      if(event != null && event.host != null){
        var address = String(event.host.address);
        if(address.indexOf("steam:") !== 0 && address.indexOf("192.") !== 0) unlock("full-experience");
      }
    }catch(error){}
  }, "CommunityServerConnect");

  safeEvent(typeof ClientChatEvent !== "undefined" ? ClientChatEvent : null, function(event){
    try{
      if(event != null && event.message != null &&
        String(event.message).indexOf(String(Iconc.alphaaaa)) >= 0){
        unlock("unfortunately");
      }
    }catch(error){}
  }, "ClientChatEvent");

  safeEvent(typeof TurnEvent !== "undefined" ? TurnEvent : null, function(){
    try{
      if(!campaign()) return;
      var production = 0, totalItems = 0;
      var planets = Vars.content.planets();
      for(var p = 0; p < planets.size; p++){
        var sectors = planets.get(p).sectors;
        for(var si = 0; si < sectors.size; si++){
          var sector = sectors.get(si);
          if(!sector.hasBase()) continue;
          try{
            var values = sector.info.production.values().iterator();
            while(values.hasNext()){
              var exportStat = values.next();
              if(exportStat.mean > 0) production += exportStat.mean * 60;
            }
          }catch(ignoreProduction){}
          try{ totalItems += sector.items().total; }catch(ignoreItems){}
        }
      }
      stats().maxProduction = Math.max(stats().maxProduction || 0, Math.round(production));
      stats().totalCampaignItems = Math.max(stats().totalCampaignItems || 0, Math.floor(totalItems));
      saveProgress();
      if(stats().maxProduction >= 5000) unlock("production-i");
      if(stats().maxProduction >= 50000) unlock("production-ii");
      if(stats().totalCampaignItems >= 10000000) unlock("stockpile");
    }catch(error){ print("[Steam Achievements] Campaign production scan: " + error); }
  }, "TurnEventCampaignStats");

  // Periodic checks for achievements based on the live world state.
  try{
    Events.run(Trigger.update, function(){
      try{
        if(!campaign() || Vars.player == null || Core.graphics.getFrameId() % 20 != 0) return;
        var team = Vars.player.team();
        var changed = false;
        var active = Groups.unit.count(function(unit){ return unit.team == team; });
        if(active > (stats().maxActiveUnits || 0)){
          stats().maxActiveUnits = active;
          changed = true;
        }
        if(stats().maxActiveUnits >= 100) unlock("swarm");

        var polyCount = Groups.unit.count(function(unit){ return unit.type == UnitTypes.poly && unit.team == team; });
        if(polyCount > (stats().maxPolyUnits || 0)){
          stats().maxPolyUnits = polyCount;
          changed = true;
        }
        if(polyCount >= 10) unlock("flock");

        var eludes = Vars.state.rules.defaultTeam.data().getUnits(UnitTypes.elude);
        if(eludes != null){
          for(var ei = 0; ei < eludes.size; ei++){
            if(eludes.get(ei).floorOn().isLiquid){ unlock("hovercraft"); break; }
          }
        }

        var controlledUnit = Vars.player.unit();
        if(controlledUnit != null && controlledUnit.type.canBoost && controlledUnit.elevation >= 0.25){
          unlock("airborne");
        }

        for(var ci = 0; ci < team.cores().size; ci++){
          var core = team.cores().get(ci);
          var allFull = true;
          var items = Vars.content.items();
          for(var ii = 0; ii < items.size; ii++){
            var item = items.get(ii);
            if(Vars.state.rules.hiddenBuildItems.contains(item)) continue;
            if(core.items.get(item) < core.block.itemCapacity){ allFull = false; break; }
          }
          if(allFull){ unlock("collector"); break; }
        }

        Groups.powerGraph.each(function(entity){
          var graph = entity.graph();
          if(graph == null || graph.all.size <= 1 || !graph.hasPowerBalanceSamples()) return;
          if(graph.all.first().team != team) return;
          var balance = graph.getPowerBalance() * 60;
          var oldMin = stats().minPowerBalance == null ? 0 : stats().minPowerBalance;
          var oldMax = stats().maxPowerBalance || 0;
          if(balance < oldMin){ stats().minPowerBalance = balance; changed = true; }
          if(balance > oldMax){ stats().maxPowerBalance = balance; changed = true; }
          var stored = graph.getBatteryStored();
          if(stored > (stats().maxBatteryStored || 0)){
            stats().maxBatteryStored = stored;
            changed = true;
          }
          if(balance < -10000) unlock("blackout");
          if(balance > 100000) unlock("power-surge");
          if(stored > 1000000) unlock("high-capacity");
        });
        if(changed) saveProgress();

        if(isRouterLanguage()) unlock("hidden-87");
        try{
          var routerGlyph = String(Blocks.router.emoji());
          if(String(Core.bundle.get("ok")) === routerGlyph + routerGlyph) unlock("hidden-87");
        }catch(routerCheckError){}
        try{
          if(Vars.platform.getWorkshopContent(Packages.mindustry.maps.Map.class).size > 0) unlock("browser");
        }catch(workshopError){}
      }catch(error){ print("[Steam Achievements] Live condition scan: " + error); }
    });
  }catch(updateError){ print("[Steam Achievements] Could not register live condition scan: " + updateError); }

  // The game checks the initial launch loadout after the new world is ready.
  try{
    Events.run(Trigger.newGame, function(){
      Core.app.post(function(){
        try{
          if(campaign() && Vars.player != null && Vars.player.core() != null &&
            Vars.player.core().items.total() >= 10000) unlock("head-start");
        }catch(error){}
      });
    });
  }catch(newGameError){}

  // Starting with a configured core loadout is evaluated after the world loads.
  try{
    Events.run(Trigger.newGame, function(){
      Core.app.post(function(){
        try{
          if(campaign() && Vars.player != null && Vars.player.core() != null &&
            Vars.player.core().items.total() >= 10000){
            unlock("head-start");
          }
        }catch(error){}
      });
    });
  }catch(newGameError){}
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

  safeEvent(typeof UnitDrownEvent !== "undefined" ? UnitDrownEvent : null, function(event){
    try{
      if(Vars.state != null && Vars.state.isCampaign() && event != null &&
        event.unit != null && event.unit.isPlayer()) unlock("naval-units");
    }catch(error){}
  }, "UnitDrownEvent");

  safeEvent(typeof PlayEvent !== "undefined" ? PlayEvent : null, function(){
    try{
      if(Vars.state != null && Vars.state.isCampaign() && Vars.state.rules != null &&
        Vars.state.rules.wave >= 100) unlock("tenacious");
    }catch(error){}
  }, "PlayEvent");

  safeEvent(typeof WaveEvent !== "undefined" ? WaveEvent : null, function(){
    try{
      if(Vars.state != null && Vars.state.isCampaign() && Vars.state.rules != null &&
        Vars.state.rules.wave >= 100) unlock("tenacious");
    }catch(error){}
  }, "WaveEvent");

  // Mindustry v146 exposes these gameplay actions as Trigger events.
  var triggerAchievements = [
    ["openWiki", "scholar"], ["openConsole", "hackerman"],
    ["importMod", "modified"], ["enablePixelation", "classic-mode"],
    ["unitCommandAttack", "direct-assault"],
    ["turretCool", "efficiency"], ["forceProjectorBreak", "shields-down"],
    ["shockwaveTowerUse", "neutralized"], ["neoplasmReact", "outbreak"],
    ["exclusionDeath", "listened"], ["suicideBomb", "kamikaze"],
    ["flameAmmo", "incinerate"], ["impactPower", "ignition"],
    ["blastGenerator", "bad-idea"], ["thoriumReactorOverheat", "spectacular-disaster"]
  ];
  for(var t = 0; t < triggerAchievements.length; t++){
    (function(triggerName, achievementId){
      try{
        var trigger = Trigger[triggerName];
        if(trigger != null) Events.run(trigger, function(){
          var campaignOnly = [
            "direct-assault","efficiency","shields-down","neutralized","outbreak",
            "kamikaze","incinerate","ignition","bad-idea","spectacular-disaster"
          ];
          if(campaignOnly.indexOf(achievementId) >= 0 &&
            (Vars.state == null || !Vars.state.isCampaign())) return;
          unlock(achievementId);
        });
      }catch(triggerError){
        print("[Steam Achievements] Trigger hook skipped (" + triggerName + "): " + triggerError);
      }
    })(triggerAchievements[t][0], triggerAchievements[t][1]);
  }

  safeEvent(typeof UnitDestroyEvent !== "undefined" ? UnitDestroyEvent : null, function(event){
    try{
      if(event != null && event.unit != null && Vars.state != null &&
        Vars.state.isCampaign() && Vars.player != null && event.unit.team != Vars.player.team()){
        progress.__stats = progress.__stats || {};
        progress.__stats.enemyUnits = (progress.__stats.enemyUnits || 0) + 1;
        saveProgress();
        if(progress.__stats.enemyUnits >= 1000) unlock("scrapper");
        if(progress.__stats.enemyUnits >= 100000) unlock("purge");
      }
    }catch(error){ print("[Steam Achievements] Unit counter: " + error); }
  }, "UnitDestroyEvent");

  safeEvent(typeof BlockBuildEndEvent !== "undefined" ? BlockBuildEndEvent : null, function(event){
    try{
      if(event != null && !event.breaking && Vars.state != null && Vars.state.isCampaign() &&
        event.unit != null && event.unit.isLocal() && Vars.player != null &&
        event.team == Vars.player.team()){
        progress.__stats = progress.__stats || {};
        progress.__stats.blocksBuilt = (progress.__stats.blocksBuilt || 0) + 1;
        saveProgress();
        if(progress.__stats.blocksBuilt >= 10000) unlock("create");
        if(event.tile != null && event.tile.block != null &&
          String(event.tile.block.name).indexOf("ground-factory") >= 0) unlock("it-begins");
        if(event.tile != null && event.tile.block != null &&
          String(event.tile.block.name).indexOf("mend-projector") >= 0) unlock("mending");
        if(event.tile != null && event.tile.block != null &&
          String(event.tile.block.name).indexOf("overdrive-projector") >= 0) unlock("overdrive");
      }
    }catch(error){ print("[Steam Achievements] Block build handler: " + error); }
  }, "BlockBuildEndEvent");

  safeEvent(typeof BlockDestroyEvent !== "undefined" ? BlockDestroyEvent : null, function(event){
    try{
      if(event != null && event.tile != null && event.tile.block != null &&
        Vars.state != null && Vars.state.isCampaign() && Vars.player != null &&
        event.tile.team() != Vars.player.team()){
        progress.__stats = progress.__stats || {};
        progress.__stats.enemyBlocks = (progress.__stats.enemyBlocks || 0) + 1;
        saveProgress();
        if(progress.__stats.enemyBlocks >= 1000) unlock("raze");
      }
    }catch(error){ print("[Steam Achievements] Block destroy handler: " + error); }
  }, "BlockDestroyEvent");

  // Track distinct built unit types for the collection achievement.
  safeEvent(typeof UnitCreateEvent !== "undefined" ? UnitCreateEvent : null, function(event){
    try{
      if(event == null || event.unit == null || Vars.state == null ||
        event.unit.team != Vars.state.rules.defaultTeam) return;
      progress.__stats = progress.__stats || {};
      progress.__stats.unitTypes = progress.__stats.unitTypes || {};
      var typeName = String(event.unit.type.name);
      if(!progress.__stats.unitTypes[typeName]){
        progress.__stats.unitTypes[typeName] = true;
        progress.__stats.unitTypesBuilt = Object.keys(progress.__stats.unitTypes).length;
        saveProgress();
      }
      if(progress.__stats.unitTypesBuilt >= 30) unlock("roboticist");
    }catch(error){ print("[Steam Achievements] Unit type tracker: " + error); }
  }, "UnitCreateEventTypes");

  safeEvent(typeof UnitCreateEvent !== "undefined" ? UnitCreateEvent : null, function(event){
    try{
      if(event != null && event.unit != null && Vars.state != null && Vars.state.isCampaign() &&
        Vars.player != null && event.unit.team == Vars.player.team()){
        progress.__stats = progress.__stats || {};
        progress.__stats.unitsBuilt = (progress.__stats.unitsBuilt || 0) + 1;
        saveProgress();
        if(progress.__stats.unitsBuilt >= 1000) unlock("legions");
      }
    }catch(error){ print("[Steam Achievements] Unit create handler: " + error); }
  }, "UnitCreateEvent");

  safeEvent(typeof SectorCaptureEvent !== "undefined" ? SectorCaptureEvent : null, function(event){
    try{
      if(event != null && event.sector != null){
        if(String(event.sector.planet.name).toLowerCase().indexOf("erekir") >= 0 &&
          event.sector.isLastSector()) unlock("erekir-completion");
        if(String(event.sector.planet.name).toLowerCase().indexOf("serpulo") >= 0 &&
          event.sector.isLastSector()) unlock("serpulo-completion");
      }
    }catch(error){}
  }, "SectorCaptureEvent");

  safeEvent(typeof SchematicCreateEvent !== "undefined" ? SchematicCreateEvent : null, function(){
    progress.__stats = progress.__stats || {};
    progress.__stats.schematics = (progress.__stats.schematics || 0) + 1;
    saveProgress();
    if(progress.__stats.schematics >= 20) unlock("architect");
    if(progress.__stats.schematics >= 500) unlock("designer");
  }, "SchematicCreateEvent");

  safeEvent(typeof LaunchItemEvent !== "undefined" ? LaunchItemEvent : null, function(event){
    try{
      if(event != null && event.stack != null && Vars.state != null && Vars.state.isCampaign()){
        progress.__stats = progress.__stats || {};
        progress.__stats.itemsLaunched = (progress.__stats.itemsLaunched || 0) + Math.max(0, Number(event.stack.amount) || 0);
        saveProgress();
        if(progress.__stats.itemsLaunched >= 100000) unlock("endless-shipments");
      }
    }catch(error){ print("[Steam Achievements] Launch counter: " + error); }
  }, "LaunchItemEvent");

  safeEvent(typeof MapMakeEvent !== "undefined" ? MapMakeEvent : null, function(){
    progress.__stats = progress.__stats || {};
    progress.__stats.maps = (progress.__stats.maps || 0) + 1;
    saveProgress();
    if(progress.__stats.maps >= 10) unlock("mapper");
  }, "MapMakeEvent");

  safeEvent(typeof MapPublishEvent !== "undefined" ? MapPublishEvent : null, function(){
    unlock("creator");
  }, "MapPublishEvent");

  safeEvent(typeof GeneratorPressureExplodeEvent !== "undefined" ? GeneratorPressureExplodeEvent : null, function(event){
    try{
      if(Vars.state != null && Vars.state.isCampaign() && event != null &&
        event.build != null && event.build.block == Blocks.neoplasiaReactor){
        unlock("contamination");
      }
    }catch(error){ print("[Steam Achievements] Neoplasia explosion handler: " + error); }
  }, "GeneratorPressureExplodeEvent");

  safeEvent(typeof SectorLaunchLoadoutEvent !== "undefined" ? SectorLaunchLoadoutEvent : null, function(event){
    try{
      if(event != null && event.sector != null && event.loadout != null &&
        event.sector.planet != null &&
        String(event.sector.planet.name).toLowerCase().indexOf("serpulo") >= 0 &&
        Vars.schematics != null && !Vars.schematics.isDefaultLoadout(event.loadout)){
        unlock("loadout");
      }
    }catch(error){ print("[Steam Achievements] Loadout handler: " + error); }
  }, "SectorLaunchLoadoutEvent");

  safeEvent(typeof SectorLaunchEvent !== "undefined" ? SectorLaunchEvent : null, function(event){
    try{
      // v146 carries the destination sector on the event itself.
      if(event != null && event.sector != null && event.sector.planet != null &&
        String(event.sector.planet.name).toLowerCase().indexOf("serpulo") >= 0){
        var items = event.sector.info != null ? event.sector.info.items : null;
        if(items != null && items.total() >= 10000) unlock("head-start");
      }
    }catch(error){ print("[Steam Achievements] Launch loadout check: " + error); }
  }, "SectorLaunchEvent");

  // Additional v146 event-backed achievements.
  safeEvent(typeof BuildingCommandEvent !== "undefined" ? BuildingCommandEvent : null, function(event){
    try{
      if(event != null && event.building != null &&
        String(event.building.block.name).toLowerCase().indexOf("turret") >= 0){
        unlock("direct-control");
      }
    }catch(error){ print("[Steam Achievements] Turret command handler: " + error); }
  }, "BuildingCommandEvent");

  safeEvent(typeof UnitDestroyEvent !== "undefined" ? UnitDestroyEvent : null, function(event){
    try{
      if(event != null && event.unit != null && event.unit.type != null && event.unit.type.boss){
        unlock("slayer");
      }
    }catch(error){ print("[Steam Achievements] Boss defeat handler: " + error); }
  }, "UnitBossDestroyEvent");

  // "Community server" is more specific than merely joining any multiplayer
  // match; do not award it for every PlayerJoin event.
  installNativeAchievementConditions();
}

loadProgress();

// Add a preview-only button to the in-game pause dialog. The dialog rebuilds
// every time it opens, so add the button once per opening rather than once
// for the lifetime of the mod.
var testToastButtonAdded = false;
function installInGameTestToastButton(){
  try{
    if(Vars.ui == null || Vars.ui.paused == null) return;
    var paused = Vars.ui.paused;
    if(!paused.isShown()){
      testToastButtonAdded = false;
      return;
    }
    if(testToastButtonAdded) return;

    paused.cont.row();
    paused.cont.button(bundleText("sa.test-toast", "Test notification"), Icon.play, function(){
      // Close the pause dialog first so it cannot cover the preview.
      paused.hide();
      Core.app.post(function(){
        showAchievementToast(findAchievement("scrapper"), true);
      });
    }).colspan(2).name("sa-test-toast");
    testToastButtonAdded = true;
  }catch(error){
    print("[Steam Achievements] In-game preview button failed: " + error);
  }
}

// The menu fragment may not exist yet when scripts are evaluated.
// Retry the menu registration and pause-dialog button from the update trigger.
try{
  Events.run(Trigger.update, function(){
    addMainMenuButton();
    installInGameTestToastButton();
  });
}catch(error){
  print("[Steam Achievements] Could not schedule UI buttons: " + error);
}

safeEvent(typeof ClientLoadEvent !== "undefined" ? ClientLoadEvent : null, function(){
  try{
    installEventHooks();
    writeDiagnosticLog("Mod loaded; achievements=" + ACHIEVEMENTS.length, null);\n    print("[Steam Achievements] Loaded " + ACHIEVEMENTS.length + " entries.");
  }catch(error){
    print("[Steam Achievements] Initialization error: " + error);
  }
}, "ClientLoadEvent");

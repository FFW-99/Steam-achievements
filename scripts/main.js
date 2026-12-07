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
  ["unfortunately","Unfortunately,","Use the :alphachan: emoji in multiplayer chat. Or don't, it's your choice.",true],
  ["erekir-completion","Erekir Completion","Capture the final sector on Erekir."],
  ["serpulo-completion","Serpulo Completion","Capture the final sector on Serpulo."],
  ["lethal-payload","Lethal Payload","Destroy an enemy unit with a Mass Driver bullet."]
];

var STORE_KEY = "steam-achievements.progress.v1";
var ERROR_STORE_KEY = "steam-achievements.last-error.v1";
var progress = {};
var lastErrorReport = null;
var errorCopyButtonRegistered = false;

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
    var title = item[3] && !isUnlocked ? bundleText("sa.hidden", "Hidden achievement") : item[1];
    var description = item[3] && !isUnlocked ? bundleText("sa.hidden-desc", "Details will be revealed once unlocked.") : item[2];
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

function loadLastErrorReport(){
  try{
    var saved = Core.settings.getString(ERROR_STORE_KEY, "");
    if(saved != null && String(saved).length > 0) lastErrorReport = String(saved);
  }catch(error){
    print("[Steam Achievements] Could not load saved error report: " + error);
  }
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

function registerErrorCopyButton(){
  if(errorCopyButtonRegistered || Vars.ui == null || Vars.ui.menufrag == null) return;
  try{
    Vars.ui.menufrag.addButton(bundleText("sa.copy-error", "Copy last error"), Icon.copy, function(){
      if(lastErrorReport == null){
        Vars.ui.showInfo("There is no saved error report.");
        return;
      }
      copyErrorReport(lastErrorReport);
    });
    errorCopyButtonRegistered = true;
    Events.fire(new ResizeEvent());
    print("[Steam Achievements] Error-copy menu button registered.");
  }catch(buttonError){
    print("[Steam Achievements] Could not register error-copy menu button: " + buttonError);
  }
}

function showCopyableError(context, error){
  var report = errorReport(context, error);
  lastErrorReport = report;
  try{
    Core.settings.put(ERROR_STORE_KEY, report);
    Core.settings.forceSave();
  }catch(saveError){
    print("[Steam Achievements] Could not save error report: " + saveError);
  }
  print(report);

  // Also add a recovery action to the main menu. It remains available if
  // the error dialog cannot be displayed or the player closes it accidentally.
  registerErrorCopyButton();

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
      Vars.ui.showInfo("The error window could not open. Return to the main menu and press Copy last error.");
    }catch(ignored){}
  }
}
var steamGradientDrawable = null;

function steamGradient(){
  if(steamGradientDrawable != null) return steamGradientDrawable;
  var pixmap = null;
  try{
    pixmap = new Pixmap(256, 2);
    var left = Color.valueOf("176b9a");
    var right = Color.valueOf("102a4b");
    for(var x = 0; x < 256; x++){
      var color = left.cpy().lerp(right, x / 255);
      pixmap.set(x, 0, color);
      pixmap.set(x, 1, color);
    }
    var texture = new Texture(pixmap);
    texture.setFilter(Texture.TextureFilter.linear);
    texture.setWrap(Texture.TextureWrap.clampToEdge);
    steamGradientDrawable = new TextureRegionDrawable(new TextureRegion(texture));
    return steamGradientDrawable;
  }catch(error){
    print("[Steam Achievements] Gradient background unavailable; using the standard UI background: " + error);
    steamGradientDrawable = Tex.button;
    return steamGradientDrawable;
  }finally{
    if(pixmap != null){
      try{ pixmap.dispose(); }catch(ignored){}
    }
  }
}

var steamCardDrawable = null;

function steamCardBackground(){
  if(steamCardDrawable != null) return steamCardDrawable;
  var pixmap = null;
  try{
    pixmap = new Pixmap(128, 2);
    var left = Color.valueOf("26313d");
    var right = Color.valueOf("1b2530");
    for(var x = 0; x < 128; x++){
      var color = left.cpy().lerp(right, x / 127);
      pixmap.set(x, 0, color);
      pixmap.set(x, 1, color);
    }
    var texture = new Texture(pixmap);
    texture.setFilter(Texture.TextureFilter.linear);
    texture.setWrap(Texture.TextureWrap.clampToEdge);
    steamCardDrawable = new TextureRegionDrawable(new TextureRegion(texture));
    return steamCardDrawable;
  }catch(error){
    print("[Steam Achievements] Card background unavailable; using the standard UI background: " + error);
    steamCardDrawable = Tex.button;
    return steamCardDrawable;
  }finally{
    if(pixmap != null){
      try{ pixmap.dispose(); }catch(ignored){}
    }
  }
}

function openAchievements(){
  try{
    var dialog = new BaseDialog(bundleText("sa.menu", "Achievements"));
    var activeFilter = "all";

    function addAchievementCard(parent, item){
      var isUnlocked = !!progress[item[0]];
      var hidden = !!item[3] && !isUnlocked;
      var title = hidden ? bundleText("sa.hidden", "Hidden achievement") : item[1];
      var description = hidden ? bundleText("sa.hidden-desc", "Details will be revealed once unlocked.") : item[2];
      var status = isUnlocked ? bundleText("sa.status-unlocked", "UNLOCKED") : bundleText("sa.status-locked", "LOCKED");

      var card = new Table(steamCardBackground());
      card.margin(9);
      card.defaults().pad(3);

      card.image(isUnlocked ? Icon.ok : Icon.lock).size(38).color(isUnlocked ? Pal.accent : Pal.gray).padRight(10);
      var info = new Table();
      info.left();
      info.add((isUnlocked ? "[white]" : "[lightgray]") + title + "[]").left().growX().row();
      info.add("[gray]" + description + "[]").left().growX().wrap().row();
      card.add(info).growX().left();

      var right = new Table();
      right.right();
      right.add((isUnlocked ? "[accent]" : "[gray]") + status + "[]").right().row();
      if(isUnlocked){
        right.add("[lightgray]" + achievementDate(item[0]) + "[]").right().row();
      }
      card.add(right).width(112).right();

      parent.add(card).growX().pad(4).row();
    }

    function rebuild(){
      try{
        dialog.cont.clearChildren();
        dialog.cont.margin(10);
        dialog.cont.defaults().pad(4);

        var unlocked = countUnlocked();
        var total = ACHIEVEMENTS.length;
        var percent = Math.floor(unlocked * 100 / total);

        // Steam-like blue gradient banner.
        var header = new Table(steamGradient());
        header.margin(16);
        header.add("[white]MINDUSTRY  /  ACHIEVEMENTS[]").left().growX();
        header.add("[white]" + unlocked + " / " + total + "[]").right();
        header.row();
        header.add("[lightgray]" + percent + "% " + bundleText("sa.unlocked", "unlocked") + "[]").left().growX();
        header.add("[white]" + bundleText("sa.subtitle", "ACHIEVEMENT COLLECTION") + "[]").right();
        dialog.cont.add(header).growX().padBottom(6).row();

        // Progress track with a blue gradient fill.
        var track = new Table(Tex.button);
        track.margin(2);
        var trackWidth = Math.max(120, Core.graphics.getWidth() - 100);
        var fillWidth = Math.max(2, trackWidth * percent / 100);
        var fill = new Table(steamGradient());
        fill.add("").height(9).growX();
        track.add(fill).width(fillWidth).height(11).left();
        track.add().growX();
        dialog.cont.add(track).growX().height(13).padLeft(8).padRight(8).row();

        // Filter tabs.
        var filters = new Table();
        filters.defaults().height(42).pad(3);
        filters.button((activeFilter === "all" ? "[accent]" : "[white]") + bundleText("sa.filter-all", "ALL") + "[]", Styles.flatTogglet, function(){
          activeFilter = "all";
          rebuild();
        }).growX();
        filters.button((activeFilter === "unlocked" ? "[accent]" : "[white]") + bundleText("sa.filter-unlocked", "UNLOCKED") + "[]", Styles.flatTogglet, function(){
          activeFilter = "unlocked";
          rebuild();
        }).growX();
        filters.button((activeFilter === "locked" ? "[accent]" : "[white]") + bundleText("sa.filter-locked", "LOCKED") + "[]", Styles.flatTogglet, function(){
          activeFilter = "locked";
          rebuild();
        }).growX();
        dialog.cont.add(filters).growX().padTop(5).padBottom(5).row();

        var list = new Table();
        list.left();
        var ordered = orderedAchievements();
        var shown = 0;
        for(var i = 0; i < ordered.length; i++){
          var item = ordered[i];
          var isUnlocked = !!progress[item[0]];
          if(activeFilter === "unlocked" && !isUnlocked) continue;
          if(activeFilter === "locked" && isUnlocked) continue;
          addAchievementCard(list, item);
          shown++;
        }
        if(shown === 0){
          var empty = new Table(steamCardBackground());
          empty.margin(18);
          empty.add("[lightgray]" + bundleText("sa.empty", "No achievements in this view.") + "[]").center();
          list.add(empty).growX().pad(8).row();
        }
        dialog.cont.pane(list).grow().scrollX(false).row();
      }catch(error){
        try{ dialog.hide(); }catch(ignored){}
        showCopyableError("Achievements window UI failed while rebuilding", error);
      }
    }

    dialog.setFillParent(true);
    rebuild();
    dialog.addCloseButton();
    dialog.show();
  }catch(error){
    showCopyableError("Could not open achievements window", error);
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
loadLastErrorReport();

// The menu fragment may not exist yet when scripts are evaluated.
// Retry on the main update trigger, then rebuild the menu exactly once.
try{
  Events.run(Trigger.update, function(){
    addMainMenuButton();
    registerErrorCopyButton();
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

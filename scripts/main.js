// Mindustry v146 — Android-first, defensive implementation.
// Progress is stored locally. Each event hook is registered independently.

// Mindustry does not expose these events to mod scripts by name.
var BlockFlag = Packages.mindustry.world.meta.BlockFlag;
var UnitBulletDestroyEvent = Packages.mindustry.game.EventType.UnitBulletDestroyEvent;
var BuildingBulletDestroyEvent = Packages.mindustry.game.EventType.BuildingBulletDestroyEvent;
var PayloadDropEvent = Packages.mindustry.game.EventType.PayloadDropEvent;
var GeneratorPressureExplodeEvent = Packages.mindustry.game.EventType.GeneratorPressureExplodeEvent;
var SectorLaunchLoadoutEvent = Packages.mindustry.game.EventType.SectorLaunchLoadoutEvent;
var ClientChatEvent = Packages.mindustry.game.EventType.ClientChatEvent;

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
  "deflection":"force-projector", "grave-mistake":"router", "create":"conveyor",
  "raze":"duo", "spectacular-disaster":"thorium-reactor", "mapper":"logic-display",
  "browser":"world-processor", "creator":"logic-display", "slayer":"dagger",
  "material-ii":"thorium", "material-i":"titanium", "kamikaze":"blast-compound",
  "direct-assault":"mace", "swarm":"dagger", "legions":"ground-factory",
  "listened":"core-shard", "naval-units":"risso", "collector":"core-nucleus",
  "crowd":"router", "invulnerable":"meltdown", "liftoff":"launch-pad",
  "heresy":"router", "lone-guardian":"core-shard", "incinerate":"pyratite",
  "efficiency":"water", "classic-mode":"logic-display", "scholar":"micro-processor",
  "head-start":"core-shard", "ignition":"impact-reactor", "endless-shipments":"mass-driver",
  "it-begins":"ground-factory", "flock":"poly", "roboticist":"air-factory",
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
  "hackerman":"logic-processor", "direct-control":"hail", "behind-enemy-lines":"oct",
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
    // The game writes settings to disk by itself.
    Core.settings.put(STORE_KEY, JSON.stringify(progress));
  }catch(error){
    print("[Steam Achievements] Save failed: " + error);
  }
}

var SA_T5 = {omura:1, reign:1, toxopid:1, eclipse:1, oct:1, corvus:1, conquer:1, collaris:1, disrupt:1};

function achievementName(item){
  if(isRouterLanguage()) return routerize(item[1]);
  return bundleText("sa.achievement." + item[0] + ".name", item[1]);
}
// Descriptions of the two map achievements without Steam, in every language of the mod.
var SA_NON_STEAM = {
  browser: {en:"Import a custom map.", ru:"Импортируйте свою карту.", uk:"Імпортуйте власну карту.", be:"Імпартуйце ўласную карту.",
    bg:"Импортирайте собствена карта.", ca:"Importa un mapa personalitzat.", cs:"Importujte vlastní mapu.", da:"Importér et brugerdefineret kort.",
    de:"Importiere eine eigene Karte.", es:"Importa un mapa personalizado.", et:"Impordi oma kaart.", eu:"Inportatu mapa pertsonalizatu bat.",
    fi:"Tuo oma kartta.", fil:"Mag-import ng custom na mapa.", fr:"Importez une carte personnalisée.", hu:"Importálj egy egyéni pályát.",
    id:"Impor peta kustom.", it:"Importa una mappa personalizzata.", ja:"カスタムマップをインポートする。", ko:"사용자 지정 맵을 가져오세요.",
    lt:"Importuokite savo žemėlapį.", nl:"Importeer een eigen kaart.", pl:"Zaimportuj własną mapę.", pt:"Importe um mapa personalizado.",
    ro:"Importă o hartă personalizată.", sr:"Увезите прилагођену мапу.", sv:"Importera en egen karta.", th:"นำเข้าแผนที่ที่กำหนดเอง",
    tk:"Özüňiziň kartaňyzy import ediň.", tr:"Özel bir harita içe aktar.", vi:"Nhập một bản đồ tùy chỉnh.", zh_CN:"导入自定义地图。", zh_TW:"匯入自訂地圖。"},
  creator: {en:"Make a map in the editor.", ru:"Создайте карту в редакторе.", uk:"Створіть карту в редакторі.", be:"Стварыце карту ў рэдактары.",
    bg:"Направете карта в редактора.", ca:"Crea un mapa a l'editor.", cs:"Vytvořte mapu v editoru.", da:"Lav et kort i editoren.",
    de:"Erstelle eine Karte im Editor.", es:"Crea un mapa en el editor.", et:"Loo kaart redaktoris.", eu:"Sortu mapa bat editorean.",
    fi:"Tee kartta editorissa.", fil:"Gumawa ng mapa sa editor.", fr:"Créez une carte dans l'éditeur.", hu:"Készíts pályát a szerkesztőben.",
    id:"Buat peta di editor.", it:"Crea una mappa nell'editor.", ja:"エディターでマップを作成する。", ko:"에디터에서 맵을 만드세요.",
    lt:"Sukurkite žemėlapį redaktoriuje.", nl:"Maak een kaart in de editor.", pl:"Stwórz mapę w edytorze.", pt:"Crie um mapa no editor.",
    ro:"Creează o hartă în editor.", sr:"Направите мапу у уређивачу.", sv:"Skapa en karta i redigeraren.", th:"สร้างแผนที่ในโปรแกรมแก้ไข",
    tk:"Redaktorda karta dörediň.", tr:"Düzenleyicide bir harita yap.", vi:"Tạo một bản đồ trong trình chỉnh sửa.", zh_CN:"在编辑器中制作地图。", zh_TW:"在編輯器中製作地圖。"}
};
function saNonSteamText(id){
  var table = SA_NON_STEAM[id];
  var tries = [];
  try{
    var locale = Core.bundle.getLocale();
    var full = String(locale.toString());
    var lang = String(locale.getLanguage());
    if(lang === "in") lang = "id";
    if(lang === "nb" || lang === "no") lang = "da";
    tries = [full, lang];
  }catch(error){}
  tries.push("en");
  for(var i = 0; i < tries.length; i++){
    if(table[tries[i]] != null) return table[tries[i]];
  }
  return table.en;
}

SA_NON_STEAM.router87n = {en:"Router Language", ru:"Язык Router", uk:"Мова маршрутизатора", be:"Мова маршрутызатара", pl:"Język routera", de:"Router-Sprache", fr:"Langue routeur", es:"Idioma enrutador", it:"Lingua router", pt:"Idioma roteador", cs:"Jazyk routeru", tr:"Yönlendirici Dili"};
SA_NON_STEAM.router87d = {en:"Select the Router language.", ru:"Выберите язык Router.", uk:"Оберіть мову маршрутизатора.", be:"Абярыце мову маршрутызатара.", pl:"Wybierz język routera.", de:"Wähle die Router-Sprache.", fr:"Choisissez la langue routeur.", es:"Selecciona el idioma enrutador.", it:"Seleziona la lingua router.", pt:"Selecione o idioma roteador.", cs:"Vyberte jazyk routeru.", tr:"Yönlendirici dilini seçin."};

function saHiddenDesc(){
  try{ if(String(Core.bundle.getLocale().getLanguage()) === "ru") return "Откройте достижение, чтобы увидеть описание"; }catch(e){}
  return bundleText("sa.hidden-desc", "Open the achievement to see its description");
}

function achievementDescription(item){
  if(isRouterLanguage()) return routerize(item[2]);
  if(!Vars.steam && (item[0] === "browser" || item[0] === "creator")) return saNonSteamText(item[0]);
  return bundleText("sa.achievement." + item[0] + ".description", item[2]);
}

function formatAchievementNumber(value){
  var n = Math.max(0, Math.floor(Number(value) || 0));
  // No regular expression here: Rhino on Android can crash on this lookahead pattern.
  var digits = String(n);
  var out = "";
  for(var i = 0; i < digits.length; i++){
    if(i > 0 && (digits.length - i) % 3 === 0) out += ",";
    out += digits.charAt(i);
  }
  return out;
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

function saText(ru, uk, en){
  var lang = "";
  try{ lang = String(Core.bundle.getLocale().getLanguage()); }catch(error){}
  return lang === "ru" ? ru : lang === "uk" ? uk : en;
}

// Steam-like popup. In the menu: bottom right. In a game: bottom centre.
function saBuildToast(item, simple){
  var id = item[0];
  var rate = achievementRarity(id);
  var rare = rate != null && rate <= 12;
  var tk = saK();
  var avail = saAvail();
  var toastIcon = saClamp(Math.round(avail / 9), 30, 48);
  var toastIconCell = rare ? saIconCell(toastIcon, true) : toastIcon;

  var content = new Table(saFill("1b2838"));
  content.left().top();
  content.margin(7);
  if(simple) content.add(new Image(saIcon(id))).size(toastIcon).top().padRight(8);
  else saAddIcon(content, id, true, rare, toastIcon, 0).top().padRight(8);

  var textW = Math.max(90, Math.min(230, avail - toastIconCell - 60));
  var texts = new Table();
  texts.left().top();
  var capText = bundleText("sa.toast", "Achievement unlocked");
  var textsH = saLabel(texts, rare ? "[#ffd45e]" : "[#66c0f4]", capText, 0.55 * tk, textW, 0, 2);
  textsH += saLabel(texts, "[white]", achievementName(item), 0.75 * tk, textW, 2, 2);
  textsH += saLabel(texts, "[#b4bfca]", achievementDescription(item), 0.58 * tk, textW, 2, 3);
  if(rate != null){
    textsH += saLabel(texts, rare ? "[#ffd45e]" : "[#8fb9d6]", rate.toFixed(1) + "% " +
      bundleText("sa.players-earned", "of players"), 0.52 * tk, textW, 3, 2);
  }
  content.add(texts).width(textW).left().top();

  var box = new Table();
  var framed = new Table();
  framed.add(content).pad(2);
  if(simple) box.add(framed);
  else box.stack(saGlow("2a475e", false), framed);
  return {box: box, height: Math.max(toastIconCell, textsH) + 18};
}

function showAchievementToast(item, preview){
  if(item == null) return false;
  if(!preview && activeAchievementToasts.length >= 3){ saToastQueue.push(item); return true; }
  var built = null, failure = "";
  try{ built = saBuildToast(item, false); }
  catch(error){
    failure = String(error);
    writeDiagnosticLog("Achievement popup failed", error);
    saLog("ERROR popup: " + error);
    try{ built = saBuildToast(item, true); }catch(error2){ writeDiagnosticLog("Simple popup failed", error2); saLog("ERROR simple popup: " + error2); }
  }
  if(built == null) return false;
  try{
    var inGame = Vars.state != null && !Vars.state.isMenu();
    var overlay = new Table();
    overlay.setFillParent(true);
    overlay.touchable = Packages.arc.scene.event.Touchable.disabled;
    overlay.bottom();
    if(!inGame) overlay.right();

    var offset = 0;
    for(var q = 0; q < activeToastHeights.length; q++) offset += activeToastHeights[q] + 8;
    try{ if(offset + built.height + 20 > Core.graphics.getHeight() / Scl.scl(1)) offset = 0; }catch(ignoredHeight){}
    activeAchievementToasts.push(overlay);
    activeToastHeights.push(built.height);
    overlay.add(built.box).pad(10).padBottom(10 + offset);
    Core.scene.add(overlay);

    built.box.color.a = 0;
    built.box.actions(
      Actions.sequence(
        Actions.fadeIn(0.4),
        Actions.delay(4),
        Actions.fadeOut(0.5),
        Actions.run(run(function(){
          overlay.remove();
          var index = activeAchievementToasts.indexOf(overlay);
          if(index >= 0){ activeAchievementToasts.splice(index, 1); activeToastHeights.splice(index, 1); }
          if(saToastQueue.length > 0){
            var nextItem = saToastQueue.shift();
            saLater(0.3, function(){ showAchievementToast(nextItem); });
          }
        }))
      )
    );
    try{ Sounds.message.play(); }catch(soundError){}
    return true;
  }catch(error3){
    writeDiagnosticLog("Achievement popup placement failed", error3);
    saLog("ERROR popup placement: " + error3);
    return false;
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
  try{ Core.settings.forceSave(); }catch(error){ print("[Steam Achievements] Save failed: " + error); }
  refreshTrophy();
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

function saIcon(id){
  // Try the chosen sprite, then safe fallbacks, until a region that really exists is found.
  var names = [String(ACHIEVEMENT_SPRITES[id] || "router"), "router", "duo"];
  for(var n = 0; n < names.length; n++){
    try{
      var name = names[n];
      var content = Vars.content.block(name);
      if(content == null) content = Vars.content.unit(name);
      if(content == null) content = Vars.content.item(name);
      if(content == null) content = Vars.content.liquid(name);
      if(content == null) continue;
      var region = content.uiIcon;
      if(region == null) continue;
      var found = true;
      try{ found = Core.atlas.isFound(region); }catch(foundError){}
      if(found) return region;
    }catch(error){}
  }
  return Icon.book;
}

function buildAchievementRows(list, filter){
  var ordered = orderedAchievements(), shown = 0;
  for(var i = 0; i < ordered.length; i++){
    var item = ordered[i], isUnlocked = !!progress[ordered[i][0]];
    if(filter === "unlocked" && !isUnlocked) continue;
    if(filter === "locked" && isUnlocked) continue;
    var title = item[3] && !isUnlocked ? bundleText("sa.hidden", "Hidden achievement") : achievementName(item);
    var description = item[3] && !isUnlocked ? saHiddenDesc() : achievementDescription(item);
    var status = isUnlocked ? "[accent]" + bundleText("sa.status-unlocked", "UNLOCKED") + "[]" : "[gray]" + bundleText("sa.status-locked", "LOCKED") + "[]";
    var mark = isUnlocked ? "[accent]✓[]" : "[gray]•[]";
    var date = isUnlocked ? "  [gray]" + achievementDate(item[0]) + "[]" : "";
    var line = mark + "  " + (isUnlocked ? "[white]" : "[lightgray]") +
      title + "[]   " + status + date + "\n" + "[gray]" + description + "[]";
    // Step 1 of the Steam look: each achievement on its own dark card.
    var card = new Table(Styles.black6);
    card.margin(10);
    // Step 2: game sprite as the achievement icon.
    card.image(saIcon(item[0])).size(48).padRight(12);
    card.add(line).left().growX().wrap();
    list.add(card).growX().pad(3).row();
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

// ===== Steam-style window, built part by part with a crash log =====
// A native crash leaves no game log, so every step is saved to disk BEFORE it runs.
var SA_TRACE_KEY = "steam-achievements.trace.v8";
var saOptions = {fill:true, glow:true, icons:true, level:0};
// Cards are shown in small portions: 87 at once is too heavy for a phone.
var SA_PORTION = 30;
var saLimit = SA_PORTION;

// The log is a text file in the game data folder: steam-achievements-trace.txt.
// Each line is appended and flushed at once, so it survives a crash.
// Format: seconds since the window was opened | Java heap MB | native heap MB | what is about to happen.
var saT0 = 0;

function saTraceFile(){
  return Vars.dataDirectory.child("steam-achievements-trace.txt");
}

function saLog(message){
  try{
    var seconds = ((Date.now() - saT0) / 1000).toFixed(2);
    var java = Math.round(Core.app.getJavaHeap() / 1048576);
    var native = Math.round(Core.app.getNativeHeap() / 1048576);
    saTraceFile().writeString(seconds + " | " + java + "MB | " + native + "MB | " + message + "\n", true);
  }catch(ignored){}
}

// Everything runs on the main game thread: Time.run waits the given number of ticks (60 = 1 second)
// inside the game's own update loop. Arc's Timer runs JS on a separate thread, which is unsafe here.
function saLater(seconds, fn){
  Time.run(seconds * 60, run(function(){
    try{ fn(); }catch(error){ writeDiagnosticLog("saLater failed", error); saLog("ERROR " + error); }
  }));
}

function saStep(name){
  saLog("STEP " + name);
}

function saReadTrace(){
  try{
    var file = saTraceFile();
    return file.exists() ? String(file.readString()) : "";
  }catch(ignored){ return ""; }
}

function saClearTrace(){
  try{ saTraceFile().writeString("", false); }catch(ignored){}
}

function saShowReport(trace){
  var report = "ОТЧЁТ О ВЫЛЕТЕ\n";
  try{ report += "Игра: " + Version.buildString() + "\n"; }catch(ignored){}
  try{ report += "Телефон: " + (Vars.mobile ? "да" : "нет") + ", экран " + Core.graphics.getWidth() + "x" + Core.graphics.getHeight() + "\n"; }catch(ignored){}
  report += "Файл: " + saTraceFile().absolutePath() + "\n";
  report += "Строки: время | память Java | память native | действие. Последняя строка = то, что уронило игру.\n";
  // The game's own crash report (exact Java line), if the game wrote one.
  try{
    var folder = Vars.dataDirectory.child("crashes");
    var files = folder.exists() ? folder.list() : [];
    var newest = null;
    for(var f = 0; f < files.length; f++){
      if(newest == null || files[f].lastModified() > newest.lastModified()) newest = files[f];
    }
    if(newest != null){
      var crashLines = String(newest.readString()).split("\n");
      report += "\n=== ЛОГ ВЫЛЕТА ИГРЫ (" + newest.name() + ") ===\n" + crashLines.slice(0, 25).join("\n") + "\n";
    }else{
      report += "\nЛога вылета игры нет: значит, игра убита на уровне Android.\n";
    }
  }catch(crashError){ report += "\nПапку crashes прочитать не вышло: " + crashError + "\n"; }
  report += "\n=== ШАГИ МОДА ===\n";
  var lines = trace.split("\n");
  report += lines.slice(Math.max(0, lines.length - 45)).join("\n");
  var dialog = new BaseDialog("LOG");
  dialog.cont.pane(function(p){ p.add(report).width(560).wrap().left(); }).grow();
  dialog.addCloseButton();
  dialog.buttons.button(bundleText("sa.copy-error-action", "COPY"), Icon.copy, function(){
    Core.app.setClipboardText(report);
  }).size(210, 64);
  dialog.show();
}

function openAchievements(){
  try{
    // An old crash report is shown once at game start, never instead of this window.
    saClearTrace();
    saT0 = Date.now();
    saLog("OPEN pressed, game " + Version.buildString() + ", screen " + Core.graphics.getWidth() + "x" + Core.graphics.getHeight() + ", mobile " + Vars.mobile);
    // Heartbeat on the main thread: shows how long the game kept running after the last action.
    for(var beat = 1; beat <= 40; beat++){
      (function(n){ saLater(n * 0.25, function(){ saLog("tick"); }); })(beat);
    }
    openAchievementsSteam();
  }catch(error){
    writeDiagnosticLog("Opening achievements window failed", error);
    showCopyableError("Could not open achievements window", error);
  }
}

function saFill(hex){
  return saOptions.fill ? Tex.whiteui.tint(Color.valueOf(hex)) : Styles.black6;
}

function saBar(parent, fraction, width, height){
  saLog("bar begin fraction=" + fraction + " width=" + width);
  var bar = new Table();
  var done = Math.max(0, Math.min(1, fraction)) * width;
  if(isNaN(done)) done = 0;
  bar.left();
  if(done >= 1){
    saLog("bar blue part " + done);
    bar.image(Tex.whiteui).color(Color.valueOf("1a9fff")).width(done).height(height);
  }
  if(width - done >= 1){
    saLog("bar grey part " + (width - done));
    bar.image(Tex.whiteui).color(Color.valueOf("3d4450")).width(width - done).height(height);
  }
  saLog("bar adding to parent");
  parent.add(bar).left().padTop(4).row();
  saLog("bar end");
}

function saDateTime(id){
  var date = new Date(Number(progress[id]));
  var hours = String(date.getHours()), minutes = String(date.getMinutes());
  if(hours.length < 2) hours = "0" + hours;
  if(minutes.length < 2) minutes = "0" + minutes;
  return achievementDate(id) + "  " + hours + ":" + minutes;
}

// ---- soft gold glow, text helpers, icon, row ----
// Screen width in UI units (the same units the layout uses).
function saAvail(){
  try{ return Core.graphics.getWidth() / Scl.scl(1); }catch(error){ return 360; }
}

// Font factor and sizes that follow the screen: from keypad phones (~220 wide) to desktop windows.
function saK(){ return Math.max(0.75, Math.min(1.4, saAvail() / 450)); }
function saClamp(v, lo, hi){ return Math.max(lo, Math.min(hi, v)); }
function saRarePad(size){ return Math.max(8, Math.round(size * 0.26)); }
function saIconCell(size, rare){ return rare ? size + 6 + 2 * saRarePad(size) : size + 14; }

var saGlowCache = null;
function saGlowDrawable(){
  if(saGlowCache != null) return saGlowCache;
  var pixmap = null;
  try{
    var n = 96;
    pixmap = new Pixmap(n, n);
    var pixel = new Color(1, 0.74, 0.2, 0);
    var inner = 0.33;
    for(var x = 0; x < n; x++){
      for(var y = 0; y < n; y++){
        var u = Math.abs((x + 0.5) / n - 0.5), v = Math.abs((y + 0.5) / n - 0.5);
        var e = Math.max(u, v) * 0.55 + Math.sqrt(u * u + v * v) * 0.45;
        var a = 0, g = 0.74;
        if(e <= inner){ a = 1; g = 0.74; }
        else if(e < 0.5){
          var k = 1 - (e - inner) / (0.5 - inner);
          a = Math.pow(k, 2.2);
          g = 0.74 - 0.12 * (1 - k);
        }
        pixel.set(1, g, 0.2, a);
        pixmap.set(x, y, pixel);
      }
    }
    var texture = new Texture(pixmap);
    texture.setFilter(Texture.TextureFilter.linear);
    saGlowCache = new TextureRegionDrawable(new TextureRegion(texture));
  }catch(error){
    writeDiagnosticLog("Glow texture failed", error);
    saGlowCache = Tex.whiteui;
  }finally{
    if(pixmap != null){ try{ pixmap.dispose(); }catch(ignored){} }
  }
  return saGlowCache;
}

function saGlow(color, pulse){
  var glow = new Image(pulse ? saGlowDrawable() : Tex.whiteui);
  glow.setColor(Color.valueOf(color));
  if(pulse){
    try{
      glow.actions(Actions.forever(Actions.sequence(Actions.alpha(0.3, 1.2), Actions.alpha(1, 1.2))));
    }catch(error){ writeDiagnosticLog("Glow animation failed", error); }
  }
  return glow;
}

// Icon with its frame. Rare achievements: pulsing soft gold glow and a gold border.
// Total cell size: size + 14 (normal) or size + 32 (rare).
var saQuestionCache = null;
function saQuestionRegion(){
  if(saQuestionCache != null) return saQuestionCache;
  var pixmap = new Pixmap(32, 32);
  var white = Color.white;
  var shapes = [[10,3,12,4],[7,7,5,5],[20,7,5,5],[20,12,5,4],[17,16,5,3],[14,19,5,4],[13,23,6,3],[13,28,6,4]];
  for(var i = 0; i < shapes.length; i++){
    var r = shapes[i];
    for(var x = r[0]; x < r[0] + r[2]; x++){
      for(var y = r[1]; y < r[1] + r[3]; y++) pixmap.set(x, y, white);
    }
  }
  saQuestionCache = new TextureRegion(new Texture(pixmap));
  pixmap.dispose();
  return saQuestionCache;
}

function saAddIcon(table, id, done, rare, size, pad){
  var tile = new Table(saFill("11161d"));
  if(saOptions.icons){
    var found = findAchievement(id);
    var hiddenLocked = found != null && found[3] && !done;
    var icon = tile.image(hiddenLocked ? saQuestionRegion() : saIcon(id)).size(size - 8);
    icon.color(done ? Color.white : Color.valueOf("aab4c0"));
  }
  if(!rare) return table.add(tile).size(size).pad(pad);
  var border = new Table(saFill("f7c948"));
  border.add(tile).size(size).pad(3);
  var halo = new Table();
  var rp = saRarePad(size);
  halo.add(border).pad(rp);
  var steady = new Image(saGlowDrawable());
  steady.setColor(Color.valueOf("ffc83d"));
  steady.color.a = 0.6;
  return table.stack(steady, saGlow("ffd86b", true), halo).size(size + 6 + 2 * rp);
}

// ---- Text engine: every line is its own one-line label, so lines can never overlap. ----
var saProbe = null;
function saProbeLabel(scale){
  if(saProbe == null) saProbe = new Label("");
  saProbe.setWrap(false);
  saProbe.setFontScale(scale);
  return saProbe;
}
function saTextWidth(text, scale){
  try{
    var probe = saProbeLabel(scale);
    probe.setText(String(text));
    var w = probe.getPrefWidth();
    var guess = String(text).length * 8 * scale;
    // A measurement far below a sane minimum is wrong: use the estimate, so text is never wider than its cell.
    if(w >= guess * 0.6 && w < 20000) return w;
    return Math.max(w, String(text).length * 10 * scale);
  }catch(error){}
  return String(text).length * 10 * scale;
}
function saLineHeight(scale){
  try{
    var probe = saProbeLabel(scale);
    probe.setText("Ag");
    var h = probe.getPrefHeight();
    if(h > 0 && h < 300) return Math.ceil(h) + 2;
  }catch(error){}
  return Math.ceil(21 * scale) + 2;
}
var saLastCut = false;
// Splits text into lines that fit the width; more than maxLines are cut with "...".
function saWrapLines(text, scale, cellWidth, maxLines){
  var width = cellWidth * 0.92;
  var words = String(text).split(" ");
  var lines = [], line = "";
  for(var i = 0; i < words.length; i++){
    var w = words[i];
    if(w.length === 0) continue;
    var trial = line.length > 0 ? line + " " + w : w;
    if(saTextWidth(trial, scale) <= width){ line = trial; continue; }
    if(line.length > 0){ lines.push(line); line = ""; }
    while(w.length > 1 && saTextWidth(w, scale) > width){
      var n = w.length;
      while(n > 1 && saTextWidth(w.substring(0, n), scale) > width) n--;
      lines.push(w.substring(0, n));
      w = w.substring(n);
    }
    line = w;
  }
  if(line.length > 0) lines.push(line);
  if(lines.length === 0) lines.push("");
  saLastCut = false;
  if(lines.length > maxLines){
    saLastCut = true;
    lines = lines.slice(0, maxLines);
    var last = lines[maxLines - 1];
    while(last.length > 0 && saTextWidth(last + "...", scale) > width) last = last.substring(0, last.length - 1);
    while(last.length > 0 && last.charAt(last.length - 1) === " ") last = last.substring(0, last.length - 1);
    lines[maxLines - 1] = last + "...";
  }
  return lines;
}

// Adds a text as separate one-line labels. Returns the height used. saLastCut tells if it was cut.
function saLabel(table, color, text, scale, width, gap, maxLines){
  var lines = saWrapLines(text, scale, width * 0.94, maxLines || 99);
  var lh = saLineHeight(scale);
  for(var i = 0; i < lines.length; i++){
    var cell = table.add(color + lines[i] + "[]").left().top().width(width).height(lh);
    if(i === 0 && gap > 0) cell.padTop(gap);
    try{ cell.get().setFontScale(scale); }catch(error){}
    cell.row();
  }
  return lines.length * lh + gap;
}

// Steam layout: icon on the left; on the right name, description, progress, percent and date.
function saCard(list, item, width){
  var id = item[0];
  saLog("card " + id + " begin");
  var done = !!progress[id];
  var rate = achievementRarity(id);
  var rare = rate != null && rate <= 12;
  var k = saK();
  var iconSize = saClamp(Math.round(saAvail() / 9), 30, 56);
  var iconCell = saIconCell(iconSize, rare);
  var inner = Math.max(120, width - 12);
  var textW = Math.max(80, inner - iconCell - 34);

  var row = new Table(saFill(done ? "223a52" : "1e2530"));
  row.left().top();
  row.margin(6);
  try{ row.setClip(true); }catch(e){}

  var hiddenWord = bundleText("sa.hidden", "Hidden achievement");
  var baseName = achievementName(item);
  var fullDesc = achievementDescription(item);
  var placeholder = item[3] && baseName === hiddenWord;
  if(placeholder && done){ baseName = saNonSteamText("router87n"); fullDesc = saNonSteamText("router87d"); }
  if(item[3] && !done) fullDesc = saHiddenDesc();
  var fullName = (item[3] && !(placeholder && !done) ? hiddenWord + ": " : "") + baseName;
  var col = new Table();
  col.left().top();
  var h = saLabel(col, done ? "[white]" : "[#e1e8ef]", fullName, 0.85 * k, textW, 0, 4);
  var nameCut = saLastCut;
  h += saLabel(col, "[#c3ccd6]", fullDesc, 0.7 * k, textW, 3, 10);
  var descCut = saLastCut;

  var counter = achievementProgressText(id);
  if(!done && counter != null){
    var parts = counter.split(" / ");
    var current = Number(parts[0].split(",").join(""));
    var target = Number(parts[1].split(",").join(""));
    saBar(col, current / target, Math.min(textW, 280), saClamp(Math.round(6 * k), 4, 8));
    h += 10;
    h += saLabel(col, "[#9aa4af]", counter, 0.62 * k, textW, 1, 1);
  }
  if(rate != null){
    h += saLabel(col, rare ? "[#ffd45e]" : "[#8fb9d6]",
      rate.toFixed(1) + "% " + bundleText("sa.players-earned", "of players"), 0.62 * k, textW, 4, 2);
  }
  if(done){
    h += saLabel(col, "[#66c0f4]", bundleText("sa.status-unlocked", "UNLOCKED") + "  " + saDateTime(id), 0.62 * k, textW, 2, 2);
  }

  saAddIcon(row, id, done, rare, iconSize, 7).top().padRight(6);
  row.add(col).width(textW).left().top();

  // A cut text can be read in full by tapping the row.
  if(nameCut || descCut){
    try{
      row.touchable = Packages.arc.scene.event.Touchable.enabled;
      row.clicked(run(function(){
        Vars.ui.showInfo("[accent]" + fullName + "[]\n\n" + fullDesc + (rate != null ? "\n\n" + rate.toFixed(1) + "% " + bundleText("sa.players-earned", "of players") : ""));
      }));
    }catch(tapError){}
  }

  list.add(row).size(width, Math.max(iconCell + 14, h) + 12 + 6).padBottom(4).row();
  saLog("card " + id + " end");
}

// ---- Progressive list: only cards near the screen are built; scrolling builds the next ones. ----
var SA_FIRST = 8;
var saListState = null;

function saListReset(list, filter, query, width, pane){
  var ordered = orderedAchievements();
  var items = [];
  for(var i = 0; i < ordered.length; i++){
    var item = ordered[i];
    var done = !!progress[item[0]];
    if(filter === "unlocked" && !done) continue;
    if(filter === "locked" && done) continue;
    if(query.length > 0 &&
      (achievementName(item) + " " + achievementDescription(item)).toLowerCase().indexOf(query) < 0) continue;
    items.push(item);
  }
  list.clearChildren();
  saListState = {list: list, items: items, shown: 0, width: width, pane: pane};
  if(items.length === 0){
    list.add("[#8f98a0]" + bundleText("sa.empty-search", "No matching achievements.") + "[]").pad(20).row();
    return;
  }
  saListMore(SA_FIRST);
}

function saListMore(count){
  var st = saListState;
  if(st == null) return;
  var end = Math.min(st.items.length, st.shown + count);
  while(st.shown < end){
    try{ saCard(st.list, st.items[st.shown], st.width); }
    catch(error){ writeDiagnosticLog("Card failed: " + st.items[st.shown][0], error); saLog("ERROR card: " + error); }
    st.shown++;
  }
}

// Runs every frame: builds more cards while the bottom of the built part is within 1.5 screens.
function saListWatch(){
  var st = saListState;
  if(st == null || st.shown >= st.items.length) return;
  try{
    if(st.pane == null){ saListMore(6); return; }
    var remaining = st.pane.getMaxY() - st.pane.getScrollY();
    var visible = st.pane.getHeight();
    if(!(visible > 0) || remaining < visible * 1.5) saListMore(4);
  }catch(error){ saListMore(4); }
}

function saTrophyName(){
  var percent = countUnlocked() * 100 / ACHIEVEMENTS.length;
  if(percent >= 100) return saText("Платиновый кубок", "Платиновий кубок", "Platinum trophy");
  if(percent >= 75) return saText("Золотой кубок", "Золотий кубок", "Gold trophy");
  if(percent >= 50) return saText("Серебряный кубок", "Срібний кубок", "Silver trophy");
  return saText("Медный кубок", "Мідний кубок", "Copper trophy");
}

function openAchievementsSteam(){
  saOptions.fill = true;
  saOptions.glow = true;
  saOptions.icons = true;
  saStep("окно: старт");
  var dialog = new BaseDialog(bundleText("sa.menu", "Achievements"));
  try{ dialog.setFillParent(true); dialog.cont.margin(2); }catch(fillError){}
  var avail = saAvail();
  var kk = saK();
  var tabH = avail < 400 ? 32 : 38;
  var trophySize = saClamp(Math.round(avail / 9), 30, 56);
  var filter = "all";
  var query = "";
  var total = ACHIEVEMENTS.length;
  var unlocked = countUnlocked();
  var list = new Table();
  var page = new Table(saFill("1b2838"));
  page.margin(8);
  var holder = new Table();
  var paneRef = null;
  var built = false;
  var watching = false;
  var builtWidth = 0;

  function part(name, fn){
    saLog("part " + name);
    try{ fn(); }catch(error){
      writeDiagnosticLog("Window part failed: " + name, error);
      saLog("ERROR in " + name + ": " + error);
    }
  }

  // The real width of the scrolling area is only known after the first layout, so the page is built then.
  function buildPage(width){
    var inner = width - 16;
    part("header", function(){
      var header = new Table(saFill("171a21"));
      header.left();
      header.margin(10);
      header.image(achievementTrophyIcon()).size(trophySize).padRight(10);
      var title = new Table();
      title.left();
      title.add("[white]" + bundleText("sa.header", "MINDUSTRY / ACHIEVEMENTS").split("/").join(" ").split("  ").join(" ") + "[]").left().get().setFontScale(0.8 * kk);
      title.row();
      title.add("[#c6d4df]" + unlocked + " / " + total + " (" + Math.floor(unlocked * 100 / total) + "%) " +
        bundleText("sa.unlocked", "unlocked") + "[]").left().get().setFontScale(0.65 * kk);
      title.row();
      saBar(title, unlocked / total, Math.max(70, inner - trophySize - 50), 8);
      header.add(title).left().growX();
      page.add(header).width(inner).padBottom(6).row();
    });

    part("tabs", function(){
      var tabs = new Table();
      var group = new ButtonGroup();
      var keys = ["all", "unlocked", "locked"];
      var names = [bundleText("sa.filter-all", "ALL"), bundleText("sa.filter-unlocked", "UNLOCKED"), bundleText("sa.filter-locked", "LOCKED")];
      for(var i = 0; i < keys.length; i++){
        (function(key, text){
          tabs.button(text, Styles.flatTogglet, function(){
            filter = key;
            saListReset(list, filter, query, inner, paneRef);
          }).group(group).checked(key === filter).size(Math.floor(inner / 3), tabH);
        })(keys[i], names[i]);
      }
      page.add(tabs).width(inner).row();
    });

    part("search", function(){
      var search = new Table();
      search.image(Icon.zoom).size(28).padRight(6);
      search.field("", function(value){
        query = String(value).toLowerCase().trim();
        saListReset(list, filter, query, inner, paneRef);
      }).width(Math.max(80, inner - 50));
      page.add(search).width(inner).padTop(4).padBottom(8).row();
    });

    part("list", function(){
      page.add(list).width(inner).top().row();
      if(!watching){ watching = true; list.update(run(function(){ saListWatch(); })); }
      saListReset(list, filter, query, inner, paneRef);
    });

    holder.clearChildren();
    holder.add(page).width(width).top();
  }

  function targetWidth(){
    var w = 0;
    try{ w = dialog.getWidth(); }catch(e1){}
    if(!(w > 120)) return 0;
    try{
      var ins = Core.graphics.getSafeInsets();
      if(ins != null && ins.length >= 2) w -= (ins[0] + ins[1]) / Scl.scl(1);
    }catch(e2){}
    return Math.max(150, w - 40);
  }

  function rebuild(w){
    builtWidth = w;
    page.clearChildren();
    list.clearChildren();
    saListState = null;
    buildPage(w);
  }

  part("scroll pane", function(){
    var paneCell = dialog.cont.pane(function(p){
      p.add(holder).top();
    });
    paneCell.grow().scrollX(false);
    try{ paneRef = paneCell.get(); }catch(e){}
  });

  part("buttons", function(){
    dialog.addCloseButton();
  });

  dialog.hidden(run(function(){ saStep("ЗАКРЫТО"); saListState = null; }));
  saLog("calling dialog.show()");
  dialog.show();
  built = true;
  rebuild(Math.max(150, avail - 120));
  saLater(0.12, function(){
    var w = targetWidth();
    if(w > 0 && Math.abs(w - builtWidth) > 12) rebuild(w);
  });
  saLog("window shown");
}

// Fallback window.
function openAchievementsBasic(){
  try{
    var dialog = new BaseDialog(bundleText("sa.menu", "Achievements"));
    var list = new Table();
    list.top();
    buildAchievementRows(list, "all");
    var unlocked = countUnlocked(), total = ACHIEVEMENTS.length;
    var header = new Table(Styles.black6);
    header.margin(12);
    header.image(Blocks.coreNucleus.uiIcon).size(56).padRight(12);
    header.add("Mindustry\n[#66c0f4]" + unlocked + " / " + total + " (" +
      Math.floor(unlocked * 100 / total) + "%) " + bundleText("sa.unlocked", "unlocked") + "[]").left().growX();
    dialog.cont.add(header).growX().pad(4).row();
    dialog.cont.pane(function(p){
      p.add(list).growX().top();
    }).grow().scrollX(false);
    dialog.addCloseButton();
    dialog.show();
  }catch(error){
    writeDiagnosticLog("Opening achievements window failed", error);
    showCopyableError("Could not open achievements window", error);
  }
}

var achievementsButtonRegistered = false;
var achievementsTrophyDrawable = null;
var achievementsTrophyColor = null;

// Copper from 0%, silver from 50%, gold from 75%.
function trophyColor(){
  var percent = countUnlocked() * 100 / ACHIEVEMENTS.length;
  return percent >= 100 ? "8fe3ff" : percent >= 75 ? "ffd45e" : percent >= 50 ? "d5dde6" : "c9874b";
}

// Pixel cup with outline and light/shadow, 32x32.
function trophyRegion(hex){
  var pixmap = new Pixmap(32, 32);
  var base = Color.valueOf(hex);
  var light = base.cpy().lerp(Color.white, 0.45);
  var dark = base.cpy().lerp(Color.black, 0.35);
  var edge = Color.valueOf("14181f");
  var shapes = [[9,5,14,3],[10,8,12,4],[11,12,10,4],[13,16,6,3],[4,7,5,3],[4,10,3,5],[7,13,3,3],
    [23,7,5,3],[25,10,3,5],[22,13,3,3],[14,19,4,5],[11,24,10,3],[8,27,16,3]];
  var mask = [];
  for(var mx = 0; mx < 32; mx++){ mask.push([]); for(var my = 0; my < 32; my++) mask[mx].push(false); }
  for(var i = 0; i < shapes.length; i++){
    var r = shapes[i];
    for(var x = r[0]; x < r[0] + r[2]; x++) for(var y = r[1]; y < r[1] + r[3]; y++) mask[x][y] = true;
  }
  for(var px = 0; px < 32; px++){
    for(var py = 0; py < 32; py++){
      if(mask[px][py]){
        var c = base;
        if(px >= 10 && px <= 12 && py >= 6 && py <= 15) c = light;
        else if(px >= 19 && px <= 22 && py >= 6 && py <= 15) c = dark;
        else if(py >= 28) c = dark;
        pixmap.set(px, py, c);
      }
    }
  }
  for(var ox = 0; ox < 32; ox++){
    for(var oy = 0; oy < 32; oy++){
      if(mask[ox][oy]) continue;
      var near = (ox > 0 && mask[ox - 1][oy]) || (ox < 31 && mask[ox + 1][oy]) || (oy > 0 && mask[ox][oy - 1]) || (oy < 31 && mask[ox][oy + 1]);
      if(near) pixmap.set(ox, oy, edge);
    }
  }
  var texture = new Texture(pixmap);
  var region = new TextureRegion(texture);
  pixmap.dispose();
  return region;
}

// Row of the three cups with their thresholds; reached ones are lit.
function saTrophyRow(parent, size){
  var percent = countUnlocked() * 100 / ACHIEVEMENTS.length;
  var tiers = [["c9874b", 0], ["d5dde6", 50], ["ffd45e", 75], ["8fe3ff", 100]];
  var row = new Table();
  row.left();
  for(var i = 0; i < tiers.length; i++){
    var reached = percent >= tiers[i][1];
    var img = row.image(trophyRegion(tiers[i][0])).size(size).padRight(8);
    img.color(new Color(1, 1, 1, reached ? 1 : 0.28));
  }
  parent.add(row).left().padTop(4).row();
}

function achievementTrophyIcon(){
  if(achievementsTrophyDrawable == null){
    achievementsTrophyColor = trophyColor();
    achievementsTrophyDrawable = new TextureRegionDrawable(trophyRegion(achievementsTrophyColor));
  }
  return achievementsTrophyDrawable;
}

// The menu button keeps this drawable, so changing its picture recolours the cup at once.
function refreshTrophy(){
  try{
    if(achievementsTrophyDrawable == null || achievementsTrophyColor === trophyColor()) return;
    achievementsTrophyColor = trophyColor();
    achievementsTrophyDrawable.setRegion(trophyRegion(achievementsTrophyColor));
  }catch(error){
    writeDiagnosticLog("Trophy colour update failed", error);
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
    if(!addMainMenuButton.logged){ addMainMenuButton.logged = true; writeDiagnosticLog("Main-menu button registration failed", error); }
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
var activeToastHeights = [];
var saToastQueue = [];
var saRetroAll = null;
var saWorldScan = null;
var SaWorldLoad = Packages.mindustry.game.EventType.WorldLoadEvent;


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
        if(block == null || !block.isVanilla() || !block.isOnPlanet(planet) ||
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
    if(!Vars.steam && Vars.maps.customMaps().size > 0) unlock("browser");
    if(Items.titanium.unlocked()) unlock("material-i");
    if(Items.thorium.unlocked()) unlock("material-ii");
    if(serpuloPresetsCaptured()) unlock("global-domination");
    if(SectorPresets.origin.sector.isCaptured()) unlock("erekir-completion");
    if(SectorPresets.planetaryTerminal.sector.isCaptured()) unlock("serpulo-completion");
  }catch(initialError){ print("[Steam Achievements] Initial condition scan: " + initialError); }

  function serpuloPresetsCaptured(){
    try{
      var presets = Vars.content.sectors();
      var count = 0;
      for(var i = 0; i < presets.size; i++){
        var preset = presets.get(i);
        if(preset.planet != Planets.serpulo) continue;
        count++;
        if(!preset.sector.isCaptured()) return false;
      }
      return count > 0;
    }catch(error){ return false; }
  }
  function proxOf(building){
    try{ return building.proximity(); }catch(error){ return building.proximity; }
  }

  // Everything the game already knows: research, captured sectors, maps, schematics, settings.
  // Runs at game start and when a world loads, so progress made before the mod was installed counts too.
  function retroScan(){
    try{ checkResearch(); }catch(e1){}
    try{
      if(Items.titanium.unlocked()) unlock("material-i");
      if(Items.thorium.unlocked()) unlock("material-ii");
    }catch(e2){}
    try{ if(serpuloPresetsCaptured()) unlock("global-domination"); }catch(e3){}
    try{ if(SectorPresets.origin.sector.isCaptured()) unlock("erekir-completion"); }catch(e4){}
    try{ if(SectorPresets.planetaryTerminal.sector.isCaptured()) unlock("serpulo-completion"); }catch(e5){}
    try{
      var controlled = Planets.serpulo.sectors.count(function(sec){ return sec.hasBase(); });
      if(controlled > (stats().sectorsControlled || 0)){ stats().sectorsControlled = controlled; saveProgress(); }
      if(controlled >= 10) unlock("small-empire");
    }catch(e6){}
    try{
      var planetList = Vars.content.planets();
      for(var pi = 0; pi < planetList.size; pi++){
        var sectorList = planetList.get(pi).sectors;
        for(var si = 0; si < sectorList.size; si++){
          var sec = sectorList.get(si);
          if(sec.hasBase() && sec.info != null && Number(sec.info.wave) >= 100){ unlock("tenacious"); }
        }
      }
    }catch(e7){}
    try{ if(Core.settings.getBool("pixelate", false)) unlock("classic-mode"); }catch(e8){}
    try{ if(Vars.maps.customMaps().size >= 10) unlock("mapper"); }catch(e9){}
    try{
      var schematicCount = Vars.schematics.all().size;
      if(schematicCount > (stats().schematics || 0)){ stats().schematics = schematicCount; saveProgress(); }
      if(schematicCount >= 20) unlock("architect");
      if(schematicCount >= 500) unlock("designer");
    }catch(e10){}
    try{ campaignStats(); }catch(e11){}
    try{
      if(isRouterLanguage()) unlock("hidden-87");
      if(Vars.mods != null && Vars.mods.list().size > 0) unlock("modified");
      if(!Vars.steam && Vars.maps.customMaps().size > 0) unlock("browser");
    }catch(e12){}
  }

  // Buildings that already stand on the loaded campaign map.
  function scanWorld(){
    try{
      if(!campaign() || Vars.player == null) return;
      var team = Vars.player.team();
      var known = builtBlockSet();
      var names = {};
      var changed = false;
      var heresy = false, inefficiency = false;
      Groups.build.each(function(b){
        try{
          if(b.team != team) return;
          var n = String(b.block.name);
          names[n] = true;
          if(!known[n]){ known[n] = true; changed = true; }
          if(n === "router" && !heresy){
            var prox = proxOf(b);
            if(prox != null && prox.contains(function(o){ return o.block == Blocks.router; })) heresy = true;
          }
          if(n === "water-extractor" && !inefficiency){
            var linked = b.tile.getLinkedTiles(new Seq());
            if(linked.contains(function(o){ return o.floor().liquidDrop == Liquids.water; })) inefficiency = true;
          }
        }catch(e){}
      });
      if(changed) saveProgress();
      if(names["ground-factory"]) unlock("it-begins");
      if(names["mend-projector"] || names["regen-projector"]) unlock("mending");
      if(names["overdrive-projector"]) unlock("overdrive");
      if(heresy) unlock("heresy");
      if(inefficiency) unlock("inefficiency");
      if(known["meltdown"] && known["spectre"] && known["foreshadow"]) unlock("invulnerable");
      try{ if(allTransportBuiltOnMap(Vars.state.rules.sector.planet)) unlock("distribution"); }catch(e){}
      if(changed){
        if(allBlocksBuilt(Planets.serpulo)) unlock("serpulo-mastery");
        if(allBlocksBuilt(Planets.erekir)) unlock("erekir-mastery");
      }
    }catch(error){ print("[Steam Achievements] World scan: " + error); }
  }
  saRetroAll = retroScan;
  saWorldScan = scanWorld;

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
      try{ if(String(event.bullet.type.getClass().getSimpleName()) === "MassDriverBolt") unlock("lethal-payload"); }catch(ignore2){}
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
      if(event == null || !(event.unit instanceof Packages.mindustry.gen.BlockUnitc)) return;
      var building = event.unit.tile();
      if(building == null) return;
      if(building.block == Blocks.router) unlock("ultimate-form");
      if(building instanceof Packages.mindustry.world.blocks.defense.turrets.Turret.TurretBuild) unlock("direct-control");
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
      if(event == null || event.unit == null || !teamIsPlayer(event.unit.team)) return;
      if(SA_T5[String(event.unit.type.name)]) unlock("escalation");
      if(!campaign()) return;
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
          if(allBlocksBuilt(Planets.serpulo)) unlock("serpulo-mastery");
          if(allBlocksBuilt(Planets.erekir)) unlock("erekir-mastery");
        }
        if(tile.build != null && block == Blocks.router &&
          proxOf(tile.build).contains(function(other){ return other.block == Blocks.router; })){
          unlock("heresy");
        }
        if(tile.build != null && tile.build instanceof Packages.mindustry.world.blocks.production.AttributeCrafter.AttributeCrafterBuild && (Number(tile.build.attrsum) || 0) > 0){
          unlock("terrain-boost");
        }
        if(tile.build != null && tile.build instanceof Packages.mindustry.world.blocks.production.SolidPump.SolidPumpBuild && (Number(tile.build.boost) || 0) > 0){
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
      if(sector.planet == Planets.serpulo && serpuloPresetsCaptured()){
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

  function campaignStats(){
    try{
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
  }
  safeEvent(typeof TurnEvent !== "undefined" ? TurnEvent : null, function(){
    if(campaign()) campaignStats();
  }, "TurnEventCampaignStats");

  // Periodic checks for achievements based on the live world state.
  try{
    Events.run(Trigger.update, function(){
      try{
        if(Vars.state == null || !Vars.state.isGame() || Vars.player == null || Core.graphics.getFrameId() % 20 != 0) return;
        var team = Vars.player.team();
        var changed = false;
        var active = Groups.unit.count(function(unit){ return unit.team == team; });
        if(active > (stats().maxActiveUnits || 0)){
          stats().maxActiveUnits = active;
          changed = true;
        }
        if(stats().maxActiveUnits >= 100) unlock("swarm");

        if(!progress["escalation"]){
          Groups.unit.each(function(unit){
            try{ if(unit.team == team && SA_T5[String(unit.type.name)]) unlock("escalation"); }catch(e){}
          });
        }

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

        for(var ci = 0; campaign() && Vars.state.rules.sector != null && ci < team.cores().size; ci++){
          var core = team.cores().get(ci);
          var allFull = true;
          var items = Vars.content.items();
          for(var ii = 0; ii < items.size; ii++){
            var item = items.get(ii);
            if(!item.isOnPlanet(Vars.state.rules.sector.planet)) continue;
            if(core.items.get(item) < core.block.itemCapacity){ allFull = false; break; }
          }
          if(allFull){ unlock("collector"); break; }
        }

        Groups.powerGraph.each(function(entity){
          var graph = entity.graph();
          if(graph == null || graph.all.size < 1) return;
          if(graph.all.first().team != team) return;
          var balance = graph.hasPowerBalanceSamples() ? graph.getPowerBalance() * 60 : 0;
          try{ balance = Math.max(balance, (graph.getLastPowerProduced() - graph.getLastPowerNeeded()) * 60); }catch(e){}
          var oldMin = stats().minPowerBalance == null ? 0 : stats().minPowerBalance;
          var oldMax = stats().maxPowerBalance || 0;
          if(balance < oldMin){ stats().minPowerBalance = balance; changed = true; }
          if(balance > oldMax){ stats().maxPowerBalance = balance; changed = true; }
          var stored = Math.max(graph.getBatteryStored(), graph.getLastPowerStored());
          if(stored > (stats().maxBatteryStored || 0)){
            stats().maxBatteryStored = stored;
            changed = true;
          }
          if(balance < -10000) unlock("blackout");
          if(balance >= 99000) unlock("power-surge");
          if(stored >= 990000) unlock("high-capacity");
        });
        if(changed) saveProgress();

        if(isRouterLanguage()) unlock("hidden-87");
        if(!Vars.steam && Vars.maps.customMaps().size > 0) unlock("browser");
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

  // Independent power check through the block indexer (does not depend on the power graph entity group).
  try{
    var powerErrorShown = false;
    Events.run(Trigger.update, function(){
      try{
        if(Vars.state == null || !Vars.state.isGame() || Vars.player == null || Core.graphics.getFrameId() % 30 != 7) return;
        if(progress["high-capacity"] && progress["power-surge"]) return;
        var team = Vars.player.team();
        var seen = {};
        var check = function(build){
          if(build == null || build.power == null || build.power.graph == null) return;
          var graph = build.power.graph;
          var key = String(graph.hashCode());
          if(seen[key]) return;
          seen[key] = true;
          var stored = Math.max(graph.getBatteryStored(), graph.getLastPowerStored());
          if(stored >= 990000) unlock("high-capacity");
          var balance = Math.max(graph.getPowerBalance() * 60, (graph.getLastPowerProduced() - graph.getLastPowerNeeded()) * 60);
          if(balance >= 99000) unlock("power-surge");
        };
        var batteries = Vars.indexer.getFlagged(team, BlockFlag.battery);
        for(var bi = 0; bi < batteries.size; bi++) check(batteries.get(bi));
        var generators = Vars.indexer.getFlagged(team, BlockFlag.generator);
        for(var gi = 0; gi < generators.size; gi++) check(generators.get(gi));
      }catch(error){
        if(!powerErrorShown){ powerErrorShown = true; print("[Steam Achievements] Power scan: " + error); }
      }
    });
  }catch(powerHookError){}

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

  // Mindustry v146 exposes these gameplay actions as Trigger events.
  var triggerAchievements = [
    ["openWiki", "scholar"], ["openConsole", "hackerman"],
    ["importMod", "modified"], ["enablePixelation", "classic-mode"],
    ["unitCommandAttack", "direct-assault"], ["unitCommandBoost", "airborne"],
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
            "direct-assault","airborne","efficiency","shields-down","neutralized","outbreak",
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

  safeEvent(typeof MapMakeEvent !== "undefined" ? MapMakeEvent : null, function(){
    if(!Vars.steam) unlock("creator");
  }, "MapMakeCreator");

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
  });
}catch(error){
  print("[Steam Achievements] Could not schedule UI buttons: " + error);
}

safeEvent(typeof ClientLoadEvent !== "undefined" ? ClientLoadEvent : null, function(){
  try{
    installEventHooks();
    saLater(4, function(){ if(saRetroAll != null) saRetroAll(); });
    safeEvent(SaWorldLoad, function(){
      saLater(2, function(){
        if(saWorldScan != null) saWorldScan();
        if(saRetroAll != null) saRetroAll();
      });
    }, "RetroWorldLoad");
    saLater(2, function(){
      try{
        var trace = saReadTrace();
        if(trace.length > 0 && trace.indexOf("ЗАКРЫТО") < 0){
          // Show the report only if the game really crashed: a crash file newer than the last trace line.
          var crashed = false;
          try{
            var traceTime = saTraceFile().lastModified();
            var crashFolder = Vars.dataDirectory.child("crashes");
            var crashFiles = crashFolder.exists() ? crashFolder.list() : [];
            for(var cf = 0; cf < crashFiles.length; cf++){
              if(crashFiles[cf].lastModified() >= traceTime - 2000) crashed = true;
            }
          }catch(crashCheckError){ crashed = false; }
          saClearTrace();
          if(crashed) saShowReport(trace);
        }
      }catch(reportError){ writeDiagnosticLog("Crash report failed", reportError); }
    });
    writeDiagnosticLog("Mod loaded; achievements=" + ACHIEVEMENTS.length, null);
    print("[Steam Achievements] Loaded " + ACHIEVEMENTS.length + " entries.");
  }catch(error){
    print("[Steam Achievements] Initialization error: " + error);
  }
}, "ClientLoadEvent");

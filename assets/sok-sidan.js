/*
 * Söksidan (Olle 2026-12-02)
 * 1. Kategoriknappar: kategori- och märkessidor för de vanligaste produkttyperna
 *    och märkena bland träffarna ("telecaster" → Elgitarrer, Fender …).
 * 2. "Menade du …?" vid noll träffar: jämför sökorden med våra märkesnamn och
 *    några vanliga ord ("grets" → Gretsch, "tayler" → Taylor, "trymma" → trumma).
 */
(function () {
  // Produkttyp → kategorisida och märke → märkessida, ur kollektionernas regler (Olle 2026-12-02).
  // Genereras från Shopify: smarta kollektioner med regeln "typ = X" resp. "märke = X".
  var TYP = {"elgitarrer":["elgitarrer","Elgitarrer"],"ukulele":["ukuleler","Ukulele"],"gitarreffekter":["gitarreffekter","Effektpedaler"],"elgitarrsträngar":["elgitarrstrangar","Elgitarrsträngar"],"kablar för pa & live":["gitarrkablar","Kablar för PA & live"],"trådlösa gitarrsystem":["tradlosa-gitarrsystem","Trådlösa gitarrsystem"],"pickuper":["pickuper-till-gitarr","Pickuper"],"stativ & hängare stränginstrument":["stativ-hangare-stranginstrument","Stativ & hängare stränginstrument"],"bagar & case elgitarr":["tillbehor-for-gitarrer","Tillbehör elgitarr"],"plektrum":["plektrum","Plektrum"],"axelband":["axelband","Axelband"],"kablar för stränginstrument":["kablar-for-stranginstrument","Kablar för stränginstrument"],"gitarrvård":["gitarrvard","Gitarrvård"],"munspel":["munspel","Munspel"],"stämapparater":["tillbehor-for-gitarrer","Tillbehör elgitarr"],"sliderör":["slideror","Sliderör"],"pedalbord":["pedalbord","Pedalbord"],"powersupply":["powersupply","Powersupply"],"övrigt stränginstrument":["ovrigt-akustisk-gitarr","Övrigt akustisk gitarr"],"digitalpianon":["digital-pianon","Digitalpianon"],"stativ för klaviatur":["stativ-1","Stativ för klaviatur"],"pedaler för klaviatur":["pedaler-for-klaviatur","Pedaler för klaviatur"],"pallar för klaviatur":["pallar-for-klaviatur","Pallar för klaviatur"],"väskor & fodral för klaviatur":["vaskor-fodral-for-klaviatur","Väskor & fodral för klaviatur"],"noter för klaviatur":["noter-for-klaviatur","Noter för klaviatur"],"övrigt för klaviatur":["ovrigt-for-klaviatur","Övrigt för klaviatur"],"notställ":["notstall","Notställ"],"melodica":["melodica","Melodica"],"batterier":["batterier","Batterier"],"belysning för klaviatur":["belysning-for-klaviatur","Belysning för klaviatur"],"böcker":["bocker-och-noter","Böcker och noter"],"strömadaptrar för klaviatur":["stromadaptrar-for-klaviatur","Strömadaptrar för klaviatur"],"usb/midi-klaviatur":["usb-midi-klaviatur","USB/Midi-klaviatur"],"samplers":["syntar","Synthar"],"trummaskiner":["syntar","Synthar"],"synthar & moduler":["syntar","Synthar"],"sequencers":["syntar","Synthar"],"hörlurar":["horlurar","Hörlurar"],"livemikrofoner":["mikrofoner","Livemikrofoner"],"pa högtalare":["pa-live","PA & live"],"mikrofoner":["pa-live","PA & live"],"pa stativ":["pa-live","PA & live"],"aktiva högtalare för pa":["aktiva-hogtalare-for-pa","Aktiva högtalare för PA"],"kompakt pa":["kompakt-pa","Kompakt PA"],"monitorer för pa & live":["monitorer-for-pa-live","Monitorer för PA & live"],"in-ear system":["pa-hogtalare","PA & högtalare"],"mixerbord & summering":["mixers-for-pa-live","Mixerbord"],"headset & myggor":["headset-myggor","Headset & myggor"],"trådlösa mikrofoner":["usb-mikrofoner","Trådlösa mikrofonsystem"],"controllers dj":["controllers-dj","Controllers DJ"],"mixers dj":["dj","DJ"],"di/line-boxar":["pa-live","PA & live"],"högtalarstativ för pa & live":["pa-stativ","Högtalarstativ för PA & live"],"mikrofonstativ":["mikrofonstativ","Mikrofonstativ"],"studiomonitorer":["studiomonitorer","Studiomonitorer"],"stålsträngade gitarrer":["gitarr-basar","Gitarr & bas"],"elbasar":["elbasar","Elbasar"],"akustisk basar":["gitarr-basar","Gitarr & bas"],"nylonsträngade gitarrer":["gitarr-basar","Gitarr & bas"],"digitala trumset":["akustiska-trummor","Digitala trumset"],"virveltrummor":["virveltrumma","Virveltrummor"],"trumskinn":["trumskinn","Trumskinn"],"stativ för slagverk":["stativ","Stativ för slagverk"],"akustiska trumset":["akustiska-trumset","Akustiska trumset"],"cymbal":["cymbaler","Cymbaler"],"bastrummor":["akustiska-trummor-1","Akustiska trummor"],"övrigt slagverk":["ovrigt-slagverk","Övrigt slagverk"],"tamburin":["tamburin","Tamburin"],"trumstockar & vispar":["trumstockar","Trumstockar & vispar"],"pallar för slagverk":["stolar-och-pallar","Pallar för slagverk"],"pedaler för slagverk":["trumpedaler","Pedaler för slagverk"],"bongos & congas":["bongos-och-congas","Bongos & congas"],"slutsteg för pa & live":["pa-hogtalare","PA & högtalare"],"banjo":["banjo","Banjo"],"baseffekter":["effekter-och-forstarkare","Gitarr eller baseffekter"],"gitarrsträngar":["strangar-och-plektrum","Strängar"],"bassträngar":["basstrangar","Bassträngar"],"cajon":["cajon","Cajon"],"akustiska basar":["akustiska-basar","Akustiska basar"],"basförstärkare":["basforstarkare","Basförstärkare"],"studiomikrofoner":["mikrofoner-studio","Studiomikrofoner"],"ljudkort":["ljudkort","Ljudkort"],"monitorkontrollers":["lyssning","Lyssning"],"subbasar":["subbasar","Subbasar"],"hörlursförstärkare":["horlursforstarkare","Hörlursförstärkare"],"ukuleler":["ovriga-instrument-stranginstrument","Övriga Instrument"],"mandolin":["mandolin","Mandolin"],"fiol":["ovriga-instrument-stranginstrument","Övriga Instrument"],"pa-bagar & case":["pa-tillbehor","Tillbehör för PA"],"lineboxar":["pa-tillbehor","Tillbehör för PA"],"övriga strängar":["ovriga-strangar","Övriga strängar"],"bagar & case akustisk gitarr":["bagar-case-akustisk-gitarr","Bagar & case akustisk gitarr"],"tillbehör blås & stråkinstrument":["strakinstrument","Stråk & blåsinstrument"],"violin":["strakinstrument","Stråk & blåsinstrument"],"viola":["strakinstrument","Stråk & blåsinstrument"],"cello":["strakinstrument","Stråk & blåsinstrument"],"kontrabas":["strakinstrument","Stråk & blåsinstrument"],"trumpet":["strakinstrument","Stråk & blåsinstrument"],"kornett":["strakinstrument","Stråk & blåsinstrument"],"saxofon":["strakinstrument","Stråk & blåsinstrument"],"flöjt":["flojtar","Flöjtar"],"bagar & case slagverk":["bagar-case-for-slagverk","Bagar & case för slagverk"],"puff- & vindskydd":["mikrofoner-1","Mikrofoner"],"monitorstativ":["monitorstativ","Monitorstativ"],"konverterare":["tillbehor-for-studio","Tillbehör för studio"],"puffskydd för studio":["puffskydd-for-studio","Puffskydd för studio"],"kablar för studio":["tillbehor-for-studio","Tillbehör för studio"],"övrigt studio":["tillbehor-for-studio","Tillbehör för studio"],"akustikmaterial":["akustikmaterial","Akustikmaterial"],"volymkontroller":["volymkontroller","Volymkontroller"],"övrigt för studio":["ovrigt-for-studio","Övrigt för studio"],"keyboards":["piano-keyboard","Keyboards och digitalpianon"],"kalimba":["kalimba","Kalimba"],"preamps/outboard/di":["preamps-outboard-di","Preamps/Outboard/DI"],"akustiska gitarrer":["akustiska-gitarrer","Akustiska gitarrer"],"stråkinstrument":["andra-stranginstrument","Andra stränginstrument"],"banjo & mandolinsträngar":["banjostrangar","Banjo & mandolinsträngar"],"ukulelesträngar":["ukulelestrangar","Ukulelesträngar"],"akustiska strängar":["alla-akustiska-strangar","Alla akustiska strängar"],"capo":["capo","Capo"],"digitala pads":["digitala-pads","Digitala pads"],"cabasa":["cabasa","Cabasa"],"djembe":["djembe","Djembe"],"koklockor":["koklockor","Koklockor"],"shakers":["shakers","Shakers"],"tongue drum & handpan":["steel-tongue-drums-handpans","Steel Tongue Drums & Handpans"],"reservdelar för slagverk":["reservdelar-for-slagverk","Reservdelar för slagverk"],"skötsel & verktyg slagverk":["skotsel-verktyg","Skötsel & verktyg för slagverk"],"stämnycklar":["stamnycklar","Stämnycklar"],"trummattor":["trummattor","Trummattor"],"övningsplattor":["ovningsplattor","Övningsplattor"],"mjukvara":["mjukvara","Mjukvara"],"metronomer":["metronomer","Metronomer"],"akustiska förstärkare":["tillbehor-for-akustisk-gitarr","Tillbehör för akustisk gitarr"],"bagar & case bas":["tillbehor-for-bas","Tillbehör för bas"],"dämpmaterial":["dampmaterial-for-slagverk","Dämpmaterial för slagverk"],"tillbehör för bas":["bas","Bas"],"timbales":["timbales","Timbales"],"reservdelar för elgitarr":["gitarrtillbehor-delar","Reservdelar för elgitarr"],"kazoo":["kazoo","Kazoo"],"noter för bas":["bocker-och-noter","Böcker och noter"],"noter för gitarr":["bocker-och-noter","Böcker och noter"],"noter för piano":["bocker-och-noter","Böcker och noter"],"noter för munspel":["bocker-och-noter","Böcker och noter"],"guiro":["guiro","Guiro"],"elgitarrförstärkare":["elgitarr","Elgitarr"],"panflöjt":["panflojtar","Panflöjtar"],"högtalarelement":["hogtalarelement","Högtalarelement"]};
  var MARKE = {"korg":["korg","Korg"],"vic firth":["vic-firth","Vic Firth"],"moog":["moog","Moog"],"ernie ball music man":["music-man","Ernie Ball Music Man"],"ernie ball":["ernie-ball","Ernie Ball"],"zildjian":["zildjan","Zildjian"],"prs guitars":["prs","PRS Guitars"],"electro-harmonix":["electro-harmonix","Electro-Harmonix"],"arturia":["arturia","Arturia"],"universal audio":["apollo","Universal Audio"],"casio":["casio","Casio"],"orange":["orange","Orange Amps"],"jam pedals":["jam-pedals","JAM Pedals"],"duesenberg":["duesenberg","Duesenberg"],"ortega":["ortega-1","Ortega"],"lava music":["lava-music","Lava Music"],"thermionic culture":["thermionic-culture","Thermionic Culture"],"teenage engineering":["teenage-engineering","Teenage Engineering"],"earthquaker devices":["earthquaker-devices","EarthQuaker Devices"],"wtf percussion":["wtf-percussion","WTF Percussion"],"adam audio":["adam-audio","ADAM Audio"],"gramel guitars":["gramel-guitars","Gramel Guitars"],"takamine":["takamine","Takamine"],"ibanez":["ibanez","Ibanez"],"meinl":["meinl","Meinl"],"d'addario":["daddario","D'Addario"],"dimarzio":["dimarzio","DiMarzio"],"tama":["tama","Tama"],"meinl sonic energy":["meinl-sonic-energy","Meinl Sonic Energy"],"evans":["evans","Evans"],"fender":["fender","Fender"],"dunlop":["dunlop","Dunlop"],"emg":["emg","EMG"],"warm audio":["warm-audio","Warm Audio"],"mxr":["mxr","MXR"],"shure":["shure","Shure"],"blackstar":["blackstar","Blackstar"],"nino":["nino","Nino"],"promark":["promark","ProMark"],"remo":["remo","Remo"],"vox":["vox","Vox"],"hagström":["hagstrom","Hagström"],"sterling by music man":["sterling-by-music-man","Sterling by Music Man"],"nux":["nux","NUX"],"beyerdynamic":["beyerdynamic","Beyerdynamic"],"cort":["cort","Cort"],"schecter":["schecter","Schecter"],"spector":["spector","Spector"],"ik multimedia":["ik-multimedia","IK Multimedia"],"soundsation":["soundsation","Soundsation"],"k&m":["k-m","K&M"],"martin":["martin","Martin"],"mapex":["mapex","Mapex"],"røde":["rode","Røde"],"seymour duncan":["seymour-duncan","Seymour Duncan"],"se electronics":["se-electro-nics","sE Electronics"],"notfabriken":["notfabriken","Notfabriken"],"wampler":["wampler","Wampler"],"akg":["akg","AKG"],"t-rex":["t-rex","T-Rex"],"zoom":["zoom","Zoom"],"big fat snare drum":["big-fat-snare-drum","Big Fat Snare Drum"],"vater":["vater","Vater"],"presonus":["presonus","PreSonus"],"laney":["laney","Laney"],"darkglass electronics":["darkglass-electronics","Darkglass Electronics"],"peavey":["peavey","Peavey"],"xvive":["xvive","Xvive"],"tascam":["tascam","Tascam"],"rotosound":["rotosound","Rotosound"],"samson":["samson","Samson"],"pulse":["pulse","Pulse"],"musik utan gränser":["musik-utan-granser","Musik Utan Gränser"],"austrian audio":["austrian-audio","Austrian Audio"],"ns design":["ns-design","NS Design"],"wincent":["wincent","Wincent"],"allen & heath":["allen-heath","Allen & Heath"],"squier by fender":["squier-by-fender","Squier by Fender"],"grbass":["grbass","GRBass"],"kala":["kala","Kala"],"loog":["loog","Loog"],"musicnomad":["musicnomad","MusicNomad"],"profile":["profile","Profile"],"jts":["jts","JTS"],"hohner":["hohner","Hohner"],"black sheep":["black-sheep","Black Sheep"],"sx":["sx","SX"],"jbl":["jbl","JBL"],"way huge":["way-huge","Way Huge"],"studiologic":["studiologic","Studiologic"],"jet guitars":["jet-guitars","Jet Guitars"],"cascha":["cascha","Cascha"],"puresound":["puresound","Puresound"],"shadow":["shadow","Shadow"],"hotone":["hotone","Hotone"],"schlagwerk":["schlagwerk","Schlagwerk"],"mad professor":["mad-professor","Mad Professor"],"nektar":["nektar","Nektar"],"boston":["boston","Boston"],"seagull":["seagull","Seagull"],"dod":["dod","DOD"],"rme":["rme","RME"],"supro":["supro","Supro"],"the rock slide":["the-rock-slide","The Rock Slide"],"lake people":["lake-people","Lake People"],"solid state logic":["solid-state-logic","Solid State Logic"],"mackie":["mackie","Mackie"],"kali audio":["kali-audio","Kali Audio"],"morley":["morley","Morley"],"celestion":["celestion","Celestion"],"dreadbox":["dreadbox","Dreadbox"],"1010music":["1010music","1010music"],"sigma":["sigma","Sigma"],"digitech":["digitech","Digitech"],"friedman":["friedman","Friedman"],"skb":["skb","SKB"],"gibson":["gibson","Gibson"],"ludwig":["ludwig","Ludwig"],"yamaha":["yamaha","Yamaha"],"richwood":["richwood","Richwood"],"medeli":["medeli","Medeli"],"godin":["godin","Godin"],"audient":["audient","Audient"],"epiphone":["epiphone","Epiphone"],"hedd-audio":["hedd-audio","HEDD-audio"],"schaller":["schaller","Schaller"],"radial":["radial","Radial"],"snareweight":["snareweight","Snareweight"],"rogers":["rogers","Rogers"],"the realist":["the-realist","The Realist"],"waldorf":["waldorf","Waldorf"],"soundcraft":["soundcraft","Soundcraft"],"jhs":["jhs","JHS"],"two notes":["two-notes","Two Notes"],"savarez":["savarez","Savarez"],"grado":["grado","Grado"],"modal electronics":["modal-electronics","Modal Electronics"],"pigtronix":["pigtronix","Pigtronix"],"hercules":["hercules","Hercules"],"dynaudio":["dynaudio","Dynaudio"],"tombo":["tombo","Tombo"],"antelope audio":["antelope-audio","Antelope Audio"],"motu":["motu","Motu"],"dpa":["dpa","DPA"],"lewitt":["lewitt","Lewitt"],"klowra":["klowra","Klowra"],"reno":["reno","Reno"],"art & lutherie":["art-lutherie","Art & Lutherie"],"black mountain":["black-mountain","Black Mountain"],"apogee":["apogee","Apogee"],"gainlab":["gainlab","GainLab"],"dixon":["dixon","Dixon"],"engl":["engl","Engl"],"dophix":["dophix","Dophix"],"trace elliot":["trace-elliot","Trace Elliot"],"cranborne audio":["cranborne-audio","Cranborne Audio"],"denon":["denon","Denon"],"lee oskar":["lee-oskar","Lee Oskar"],"shubb":["shubb","SHUBB"],"warwick":["warwick","Warwick"],"ahead":["ahead","Ahead"],"crumar":["crumar","Crumar"],"ehrlund":["ehrlund","Ehrlund"],"admira":["admira","Admira"],"asm":["asm","ASM"],"rane":["rane","RANE"],"qsc":["qsc","QSC"],"east":["east","East"],"sontronics":["sontronics","Sontronics"],"tc electronic":["tc-electronic","TC Electronic"],"hosa":["hosa","Hosa"],"dsm & humboldt":["dsm-humboldt","DSM & Humboldt"],"alto":["alto","Alto"],"expressive e":["expressive-e","Expressive E"],"hardcase":["hardcase","Hardcase"],"afroton":["afroton","Afroton"],"tube amp doctor":["tube-amp-doctor","Tube Amp Doctor"],"slickbag":["slickbag","Slickbag"],"topp pro":["topp-pro","TOPP PRO"],"rockboard":["rockboard","RockBoard"],"salvador cortez":["salvador-cortez","Salvador Cortez"],"royall":["royall","Royall"],"amp":["amp","AMP"],"kinsman":["kinsman","Kinsman"],"rolls":["rolls","Rolls"],"regal tip":["regal-tip","Regal Tip"],"headhunters":["headhunters","Headhunters"],"stewart ellis":["stewart-ellis","Stewart Ellis"],"eventide":["eventide","Eventide"],"cordoba":["cordoba","Cordoba"],"goldon":["goldon","Goldon"],"guitar grip":["guitar-grip","Guitar Grip"],"numark":["numark","Numark"],"carl martin":["carl-martin","Carl Martin"],"trophy":["trophy","Trophy"],"gotoh":["gotoh","Gotoh"],"allparts":["allpart","Allparts"],"scientific lab":["scientific-lab","Scientific Lab"],"sony":["sony","Sony"],"taylor":["taylor","Taylor"],"lollar":["lollar","Lollar"],"alesis":["alesis","Alesis"],"stagg":["stagg","Stagg"],"hayman":["hayman","Hayman"],"drawmer":["drawmer","Drawmer"],"marshall":["marshall","Marshall"],"gruvgear":["gruvgear","Gruvgear"],"hayden":["hayden","Hayden"],"bullet cables":["bullet-cables","Bullet Cables"],"soldano":["soldano","Soldano"],"leem":["leem","Leem"],"diago":["diago","Diago"],"danmar percussion":["danmar-percussion","Danmar Percussion"],"g7th":["g7th","G7th"],"furman":["furman","Furman"],"harrison":["harrison","Harrison"],"bass drum o's":["bass-drum-os","Bass Drum O's"],"leonardo":["leonardo","Leonardo"],"chicken picks":["chicken-picks","Chicken Picks"],"marantz":["marantz","Marantz"],"nomad":["nomad","Nomad"],"krk":["krk","KRK"],"whirlwind":["whirlwind","Whirlwind"],"zuta":["zuta","ZUTA"],"countryman":["countryman","Countryman"],"arp":["arp","ARP"],"hokema":["hokema","Hokema"],"evh":["evh","EVH"],"novation":["novation","Novation"],"apextone":["apextone","Apextone"],"strymon":["strymon","Strymon"],"rockstand":["rockstand","RockStand"],"hartke":["hartke","Hartke"],"proco":["proco","ProCo"],"suhr":["suhr","Suhr"],"alpine":["alpine","Alpine"],"kremona":["kremona","Kremona"],"bricasti":["bricasti","Bricasti"],"quantum electric":["quantum-electric","Quantum Electric"],"kyser":["kyser","Kyser"],"soundrise":["soundrise","Soundrise"],"grguitar":["grguitar","GRGuitar"],"db technologies":["db-technologies","dB Technologies"],"höfner":["hofner","Höfner"],"paiste":["paiste","Paiste"],"danelectro":["danelectro","Danelectro"],"vintage":["vintage-guitars","Vintage"],"guild":["guild","Guild"],"pearl":["pearl","Pearl"],"gretsch":["gretsch","Gretsch"],"rickenbacker":["rickenbacker","Rickenbacker"],"hughes & kettner":["hughes-kettner","Hughes & Kettner"],"sakae":["sakae","Sakae"],"dato":["dato","Dato"],"everdeen":["everdeen","Everdeen"],"norrpack":["norrpack","Norrpack"],"pro parts":["pro-parts","Pro Parts"]};

  function kategorier() {
    var nav = document.querySelector('[data-sok-kategorier]');
    var data = document.getElementById('sok-traffar');
    if (!nav || !data) return;
    var rader = [];
    try { rader = JSON.parse(data.textContent) || []; } catch (e) { return; }
    var typer = {}, marken = {};
    rader.forEach(function (r) {
      var t = (r[0] || '').toLowerCase(), v = (r[1] || '').toLowerCase();
      if (TYP[t]) typer[t] = (typer[t] || 0) + 1;
      if (MARKE[v]) marken[v] = (marken[v] || 0) + 1;
    });
    var efter = function (o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }); };
    var lankar = [], sett = {};
    efter(typer).slice(0, 4).forEach(function (t) { lankar.push(TYP[t]); });
    efter(marken).filter(function (v) { return marken[v] >= 2; }).slice(0, 2).forEach(function (v) { lankar.push(MARKE[v]); });
    lankar = lankar.filter(function (l) { if (sett[l[0]]) return false; sett[l[0]] = 1; return true; });
    if (!lankar.length) return;
    var lbl = document.createElement('span');
    lbl.className = 'sok-kategorier__etikett';
    lbl.textContent = 'Visa alla i:';
    nav.appendChild(lbl);
    lankar.forEach(function (l) {
      var a = document.createElement('a');
      a.href = '/collections/' + l[0];
      a.textContent = l[1];
      nav.appendChild(a);
    });
    nav.hidden = false;
  }

  // Vanliga ord (utöver märkena) som kunder stavar fel på.
  var ORD = ['gitarr', 'gitarrer', 'elgitarr', 'akustisk', 'trumma', 'trummor', 'trumset', 'ocarina',
    'stämgaffel', 'ukulele', 'mandolin', 'banjo', 'munspel', 'kalimba', 'cajon', 'djembe', 'synth',
    'förstärkare', 'mikrofon', 'hörlurar', 'pedalbord', 'plektrum', 'strängar', 'capo', 'stämapparat',
    'keyboard', 'piano', 'Pioneer', 'digitalpiano', 'ljudkort', 'sliderör', 'axelband', 'trumstockar', 'cymbal'];
  // Ord som inte liknar rätt ord men betyder samma sak.
  var RATTA = { notgaffel: 'stämgaffel', okarina: 'ocarina', giltarr: 'gitarr', gittar: 'gitarr', trymma: 'trumma' };

  function avstand(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) {
      for (j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }

  function basta(ord, kandidater) {
    var bast = null, bastD = 9;
    var tillat = ord.length >= 7 ? 2 : 1;
    kandidater.forEach(function (k) {
      var kl = k.toLowerCase();
      if (kl === ord) { bast = k; bastD = 0; return; }
      var d = avstand(ord, kl);
      // "grets" → "gretsch": början av ett märke räcker om ordet är minst 4 tecken
      if (d > tillat && ord.length >= 4 && kl.indexOf(ord) === 0) d = 1;
      if (d <= tillat && d < bastD) { bast = k; bastD = d; }
    });
    return bastD > 0 ? bast : null;
  }

  function menadeDu() {
    var el = document.querySelector('[data-sok-menade-du]');
    if (!el) return;
    var q = (el.getAttribute('data-q') || '').toLowerCase().trim();
    if (!q) return;
    var marken = [];
    try { marken = JSON.parse(document.getElementById('sok-marken').textContent) || []; } catch (e) {}
    var delar = [];
    marken.forEach(function (m) { m.split(/\s+/).forEach(function (d) { if (d.length >= 4) delar.push(d); }); });
    var kand = marken.concat(ORD, delar);
    var forslag;
    // Hela frågan mot märken med flera ord ("austrian ausio" → Austrian Audio)
    var hel = basta(q, marken.filter(function (m) { return m.indexOf(' ') > 0; }));
    if (hel) forslag = hel;
    else {
      var andrat = false;
      forslag = q.split(/\s+/).map(function (o) {
        if (RATTA[o]) { andrat = true; return RATTA[o]; }
        if (o.length < 4 || /\d/.test(o)) return o;
        var b = basta(o, kand);
        if (b) { andrat = true; return b; }
        return o;
      }).join(' ');
      if (!andrat) return;
    }
    el.innerHTML = '';
    el.appendChild(document.createTextNode('Menade du '));
    var a = document.createElement('a');
    a.href = '/search?q=' + encodeURIComponent(forslag.toLowerCase());
    a.textContent = forslag;
    el.appendChild(a);
    el.appendChild(document.createTextNode('?'));
    el.hidden = false;
  }

  function start() { kategorier(); menadeDu(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

/*
 * Sökord som Shopify inte förstår i den form kunden skriver dem (Olle 2026-12-02).
 * Skrivs om innan sökningen skickas, både i sökrutan och på söksidan.
 *
 * 1. Förkortningar med punkter: "ko" → "k.o.", "slp" → "s.l.p.".
 *    Med siffra efter: "ko2", "ko 2", "ko-2", "ko.2", "ko ii" → "k.o. ii".
 * 2. Modellkoder som har bindestreck eller punkt i produkttiteln
 *    ("PO-33", "EP–133", "CH–8"): "po33", "po 33", "po.33" → "po-33".
 *    Shopify hittar bindestrecksformen säkert, ihopskrivet och mellanslag bara ibland.
 *    Koder som också finns ihopskrivna i någon titel (t.ex. "RG550") rörs inte.
 *
 * 3. Koder med bokstav efter bindestrecket ("CT-S300"): "cts300", "ct s300" → "ct-s300".
 *
 * KODER och BOKSTAVSKODER byggs om ur produkttitlarna (aktiva produkter) när sortimentet ändrats mycket.
 * Senast byggd 2026-12-02 ur 11 191 titlar.
 */
(function () {
  var AKRONYM = { ko: 'k.o.', slp: 's.l.p.' };
  var MED_SIFFRA = { 'k.o.': 'ii' }; // finns i titel: "K.O. II"
  var BOKSTAVSKODER = {"ctx3000":"ct-x3000","ctx700":"ct-x700","nksk101":"nks-k101","sethh13":"set-hh13","ctx5000":"ct-x5000","cts300":"ct-s300","cts1":"ct-s1","sbks1":"sbk-s1","hix55":"hi-x55","hix65":"hi-x65","hix15":"hi-x15","rsst3":"rs-st3","awlt100m":"aw-lt100m","gjasg200":"gja-sg200","vrta2":"vr-ta2","vghac30":"vgh-ac30","jmsg45":"jm-sg45","cdps110":"cdp-s110","pxs1100":"px-s1100","sete40ets":"se-te40ets","wacx12":"wa-cx12","htb1":"ht-b1","scom4":"s-com4","cts1000v":"ct-s1000v","pxs7000bk":"px-s7000bk","pxs7000hm":"px-s7000hm","pxs5000bk":"px-s5000bk","lks450":"lk-s450","pxs3100bk":"px-s3100bk","pxs7000we":"px-s7000we","mapd08kr":"ma-pd08kr","wubt10":"wu-bt10","nfsg301":"nfs-g301","ksm3":"ks-m3","cts100":"ct-s100","cts400":"ct-s400","ninoadj4":"nino-adj4","ffat55":"f-fat55","fh3":"f-h3","fs3":"f-s3","bcs66":"bc-s66","exbpcm06":"exb-pcm06","aps450":"ap-s450","pwxlr8":"pw-xlr8","ccem480":"cc-em480","ccdes1":"ccd-es1","hcsscs1":"hcs-scs1","pacs1":"pa-cs1","pacs2":"pa-cs2","paccs1":"pac-cs1","paccs2":"pac-cs2","kfkqz1":"kfk-qz1","aefd22t":"ae-fd22t","aefd18t":"ae-fd18t","aefd14t":"ae-fd14t","ycns5":"yc-ns5","fh1":"f-h1","fh1a":"f-h1a","stks4b":"stk-s4b","pxs6000bk":"px-s6000bk","stc2":"st-c2","hix20":"hi-x20","kitljl48s":"kit-ljl48s","frav2":"fr-av2","mabt240":"ma-bt240","cdrw900sx":"cd-rw900sx","cda580":"cd-a580","ssr250n":"ss-r250n","etpg2ctd":"etp-g2ctd","etpuv2":"etp-uv2","etpg1clr":"etp-g1clr","etpuv1":"etp-uv1","eppuv1":"epp-uv1","eppg2hdd":"epp-g2hdd","etpg2clr":"etp-g2clr","etpg1ctd":"etp-g1ctd","etponx2":"etp-onx2","aemta2bo":"ae-mta2bo","aemta2b":"ae-mta2b","aemta1bo":"ae-mta1bo","aemta1b":"ae-mta1b","aeata1s":"ae-ata1s","sby1":"sb-y1","chtt32":"ch-tt32","wgtt12":"wg-tt12","wgtt16":"wg-tt16","wgtt18":"wg-tt18","wgtt22":"wg-tt22","wgtt24":"wg-tt24","wgtt26":"wg-tt26","wgtt28":"wg-tt28","wgtt36":"wg-tt36","sby2":"sb-y2","acs7":"a-cs7","acs2":"a-cs2","acs6":"a-cs6","acs3":"a-cs3","acte2":"ac-te2","acs4":"a-cs4","acs5":"a-cs5","acte1":"ac-te1","bducs1":"bdu-cs1","bducs2":"bdu-cs2","stsr50x":"st-sr50x","spa500":"sp-a500","ocs10":"oc-s10","watb12":"wa-tb12","ehrm1":"ehr-m1","mdrmv1":"mdr-mv1","pbvmk2":"pbv-mk2","pmk2":"p-mk2","smk2":"s-mk2","ncq1":"nc-q1","mlrsz20":"ml-rsz20","wacx24":"wa-cx24","mab10":"ma-b10","sjmsg45":"sjm-sg45","ch56":"c-h56","wz6":"w-z6","vpcesv44":"vpce-sv44","mceev10":"mce-ev10","mceev10e":"mce-ev10e","mjrd145":"mjr-d145","mksd6m":"mks-d6m","ntsf1":"nt-sf1","golddc6":"gold-dc6","goldd8":"gold-d8","ogpwmix4":"ogpw-mix4","dgdg210ne":"dg-dg210ne","ads4t":"ad-s4t","ccdcs3":"ccd-cs3","rtpgls2":"rtpg-ls2","rtpgls1":"rtpg-ls1","ocb6":"oc-b6","emeq2":"em-eq2","dia2":"di-a2","dip2":"di-p2","frav4":"fr-av4","stsv1":"st-sv1","judemp2":"jude-mp2","goldoc8":"gold-oc8","ninoadj2":"nino-adj2","ctfs1":"ct-fs1"};
  var KODER = new Set('a160 a161 a20 a50 ac25 ac60 ac80 acc3135 acc3150 acc3167 acc4291 acd006a acp10 ad95s adi2 adp10 adx500 adx800 ae2500 afx1 ah150 ams22 ams24 amsg10 amsg15 amsg20 amsk10 amsk15 amsk20 amsk30 amsm10 amsm25 ap270 ap300 ap30bk ap30wh ap470 ap550 ap750 apc1 aph2s ar16 ar18da as1s asp800 asw1 at1 at20vc att448 aw455 aw456 b3rc b6pro b7pro b7psm b8 bas280 bas34 bass4fw bass5 bass5fw bb156 bb2000 bft4 bg402 bm1 bmm100 bn0889 bp2006 bpp01 bpp1 br594p bru10 bx95 c100 c250 c5rc c80 cc140 cc60 cd60 cdj2000 cgt05 cgt15 ch8 cha7 cha7c cm15 cm501 cmp103 cn3600s cp02 cp09 cp18 cp19 cp19s cpp203 cs0313 cs212 cs234 cs244 cs400p cs50 cs60 cs90p ct12 ct12rc ct14 ct15 ct17 ct17cbk ct20 ct23 ct24 ct26 ct27 ct9vf cx505 cx506 cx509 cxp108 cxp110 d265 d40ce da100 da3000sd da30bt da6400 da6400dp db1 dbpw01 dept10 djr10e dm0005 dm0579 dm110 dm15 dm310h dm7 dm8 dn312x dp03sd dp2000 dp24sd dpa2012 dr40xp ds1h ds2h dt28h dt42 dt45 e1000 e1800 e7 e7tbd e7thd eb1158 eb2002 eb2003 eb2004 eb2015 eb2020 eb2021 eb2022 eb2023 eb2026 eb2027 eb2028 eb2030 eb2143 eb2145 eb2146 eb2148 eb2211 eb2212 eb2213 eb2215 eb2216 eb2217 eb2220 eb2221 eb2222 eb2223 eb2224 eb2225 eb2226 eb2227 eb2228 eb2229 eb2230 eb2564 eb2615 eb2618 eb2620 eb2621 eb2623 eb2624 eb2625 eb2626 eb2627 eb2629 eb2824 eb2831 eb2832 eb2833 eb2834 eb2835 eb2836 eb2837 eb3220 eb3221 eb4037 eb4039 eb4044 eb4046 eb4092 eb4093 eb4094 eb4097 eb4098 eb4100 eb4114 eb4118 eb4134 eb4135 eb4142 eb4150 eb4164 eb4165 eb4166 eb4167 eb4234 eb4237 eb4674 eb4695 eb5318 eb5324 eb5325 eb5332 eb5334 eb5335 eb5336 eb5344 eb5345 eb5348 eb5349 eb5350 eb5351 eb5352 eb5355 eb5372 eb5626 eb6045 eb6049 eb6052 eb6058 eb6071 eb6072 eb6077 eb6078 eb6080 eb6081 eb6082 eb6083 eb6085 eb6086 eb6191 eb6221 eb6225 eb6226 eb6227 eb6228 eb6384 eb6385 eb6386 eb6402 eb6409 eb6410 eb6426 eb9199 eb9200 eb9202 eb9203 eb9331 eb9342 eb9628 ebmk01 eck01 ecm100n ecm100u egmk01 eh3909 emg60 emg81 emg85 ep127 ep1320 ep133 ep136 ep2350 ep35 ep40 es125 es335 eset3 ev30 exp2 exp20 f1200b fa115 fdlk01 fprr01 fprr204os fprr206 fprr206os fs1 fs18 fs2 fst02s g30 g50 g60 g6512 gbjp6 gbmt01 gc100 gcb01 gce3 gd20ns gio6 gm1 gold6 gpc16e hd007 hd30c he113 he114 he122 he124 he215 he3018 he3030 he314 hh2130 hh2173 hh2194 hh2195 hh2196 hh2197 hh2198 hh2199 hh2290 hm33 hm4 hm400 hns4331 hp1 hp10 hp1500 hp3500 hp6 hpht01 hpk01 hpk03 hpk04 hprp03 hprp24 hs3 ht1 ht112oc ht1r ht1rh ht20r ht20rh ht212voc ht5r ht5rh htv212 htv412 ie1 imp2 in5 in8 irmm01 j200 jack1 jazz6 jcs50c jj300 jj350 jjn50 jpb300 js22 js300 js380 js400 js480 jt300 jt350 ka189 ka350 ka8e kb2 kdm3 kfs1 kls150 kns8400 kr11 ks2000 ktsm5 l12 l20 l8 la2a lbk01 lev01 lfr112 lnl01b lnpl01b lnps01b lns01b lp6 lp8 lpb1 ls16 lv1844 lv2044 m130 m160 m1620 m32 ma2 mach7 mbm2h mc3 mc402 md1 mg1 mg101 mg30 mg300 mg400 mg50li ml16d ml1a mm10p mp113 mp117 mp2 mp3 mp75 mpm1000 mpp12 mpp6 mps10 ms1 ms12 ms2 ms20 ms200d ms50g ms60b ms70cdr msb1 mtc1 mv6 mx5 mxi5 mz123bt mz372 nai24 nbs1305 nch3 nch4 nch5 ndd3 ndr5 nes1 nfm03 ngs6 nma3aap nmp2 np1 np2 nr025 nro6 nshk01 nss6 nth100 nts1 nts2 nts3 nts4 nx6 nx7 nx8 nx8s nx9 nxb5m nxb5mb o2200 o600 ob4 og12 ogs1bk oh5 om34 oms430nb op1 or300 or400 orc44 ot120 ouh1 owus1 owus2 pa09 pac12stk pack12 paf7 pc2 pcm91 pcp10 pdm57 pdx100 pe068f pf1512 pfk15 pg13 pg14 ph1tb pj3 pj6 pjb3 pk12 pl03 pl8c pm1 po12 po14 po16 po20 po24 po28 po32 po33 po35 pog2 ppb3 prbb906 prcb906 prdb100 prdb906 pre573 preb100 preb906 ps4 ps6 ps7 psi035vc psl08 psu1 pt3 pt6 pu2 pv10 pv14 pvp101 pvp102 pw9vpc pwat331l pwat332l pwat333l qu16 qu5 qu5d qu6 qu7 r18 rb102 rbm604 rbm605 ribz40 rima40 rk100s rm1 rm3 rmb405 rmb906 rmf100 rp520 ru150 ru300 ru8011db ru8012db ru850ltb ru850lth rv2044 rw255 rw256 s03 s25 sa50 sa51 sa77 sbh100p sbh103v sbk4 sc1 sc230 sc800p sd1 sd10 sd3 sd30 sd5 sd6 sd7 sdc1 sdr1 sds1 se1200 se1800 se700 se720 set16 set2 set27 sfs100 sh01 shec22 shg01 skb20 skt205 sm1 sm5 sms750 sp170 sp2 sp34 spb3 spst1w spt150 sq1 sq5 sq6 sq64 sq7 ss3 ss6 ssd10 ssg4100 st315vw st323 st35 stc10 std12 sub1 sx8 sy18h sy20h t05m tac2r te45 te8 tf440 tg125 tg13 tgpw01 thjs111 tm1 tm2 tm3 tm6 tm95gn tmgs2 tp7 ttf64 tu14b tv10 tx6 txb7m tzsm3 u1500 u1700 u1750 u1950 u22 u2300 u2950 u400 u500 u600 u700 u750 u900 uac232 uad2 uf20r uf20tb usp10wb vfz1 vg01 vga5td visr1012 visr1044 vmg10 vmg3 vpvi44 vrm1 vsvi34 vsvi44 vtb1 vxt1 w19r w22pr w2bm w40 w5a w5abt w5aj w5ap w5b w6rlp w7aj wa14 wa14sp wa19 wa1b wa251 wa2a wa2mpx wa412 wa44 wa47 wa47f wa47jr wa47t wa67 wa8000 wa87 wa87jr wg12 wgs10 xvp20 xvr1 z101 z111 z15 zed18 zed22fx zed420 zed428 zr2 zstx3m'.split(' '));

  function bas(q) {
    return String(q || '').toLowerCase().replace(/[‐-―]/g, '-').replace(/\s+/g, ' ').trim();
  }

  function normalisera(q) {
    var s = bas(q);
    if (!s) return s;
    // 1a. förkortning + 2/ii
    s = s.replace(/(^|[\s(])((?:[a-z]\.?){2,4}?)\s*[-.]?\s*(ii|2)(?=$|[\s)])/g, function (m, pre, acr) {
      var d = AKRONYM[acr.replace(/\./g, '')];
      return d && MED_SIFFRA[d] ? pre + d + ' ' + MED_SIFFRA[d] : m;
    });
    // 1b. ensam förkortning
    s = s.replace(/(^|\s)((?:[a-z]\.?){2,4})(?=$|\s)/g, function (m, pre, acr) {
      var d = AKRONYM[acr.replace(/\./g, '')];
      return d ? pre + d : m;
    });
    // 2. modellkoder
    s = s.replace(/(^|\s)([a-zåäö]{1,4})[\s.]?(\d{1,4}[a-z]{0,3})(?=$|\s)/g, function (m, pre, a, b) {
      return KODER.has(a + b) ? pre + a + '-' + b : m;
    });
    // 3. koder med bokstäver efter bindestrecket ("CT-S300", "PX-S1100"): "cts300", "ct s300" → "ct-s300"
    s = s.replace(/(^|\s)([a-z]{1,4})[\s-]?([a-z]{1,3}\d{1,4}[a-z]{0,3})(?=$|\s)/g, function (m, pre, a, b) {
      return BOKSTAVSKODER[a + b] ? pre + BOKSTAVSKODER[a + b] : m;
    });
    return s;
  }

  // Sökgenvägar: exakt sökord → kollektion (handle) eller hel sökväg (börjar med /). Nyckeln skrivs med gemener.
  var GENVAGAR = {
        // Gitarr & bas
        'elgitarrer': 'elgitarrer', 'elgitarr': 'elgitarrer', 'el gitarr': 'elgitarrer', 'electric guitar': 'elgitarrer', 'electric guitars': 'elgitarrer',
        'akustiska gitarrer': 'akustiska-gitarrer', 'akustisk gitarr': 'akustiska-gitarrer', 'akustiska gitarr': 'akustiska-gitarrer', 'akustiskgitarr': 'akustiska-gitarrer', 'acoustic guitar': 'akustiska-gitarrer', 'acoustic guitars': 'akustiska-gitarrer', 'stålsträngad gitarr': 'akustiska-gitarrer',
        'nybörjargitarr': 'nyborjargitarrer', 'nybörjargitarrer': 'nyborjargitarrer', 'barngitarr': 'barngitarrer', 'barngitarrer': 'barngitarrer',
        'elbas': 'elbasar', 'elbasar': 'elbasar', 'basgitarr': 'elbasar', 'bass guitar': 'elbasar', 'akustisk bas': 'akustiska-basar',
        'ukulele': 'ukuleler', 'ukuleler': 'ukuleler', 'ukulelor': 'ukuleler', 'mandolin': 'mandolin', 'banjo': 'banjo',
        'fiol': 'strakinstrument', 'violin': 'strakinstrument', 'stråkinstrument': 'strakinstrument',
        'effektpedaler': 'gitarreffekter', 'effektpedal': 'gitarreffekter', 'gitarreffekter': 'gitarreffekter', 'gitarrpedaler': 'gitarreffekter', 'gitarrpedal': 'gitarreffekter', 'pedaler': 'gitarreffekter', 'guitar pedals': 'gitarreffekter', 'effects pedals': 'gitarreffekter',
        'baseffekter': 'baseffekter', 'baspedaler': 'baseffekter',
        'förstärkare': 'gitarrforstarkare', 'förstärkare elgitarr': 'gitarrforstarkare', 'gitarrförstärkare': 'gitarrforstarkare', 'elgitarrförstärkare': 'gitarrforstarkare', 'amplifier': 'gitarrforstarkare', 'guitar amp': 'gitarrforstarkare', 'guitar amplifier': 'gitarrforstarkare',
        'basförstärkare': 'basforstarkare', 'bass amp': 'basforstarkare', 'akustisk förstärkare': 'akustiskforstarkare',
        'miniförstärkare': 'miniforstarkare', 'hörlursförstärkare': 'horlursforstarkare-for-gitarr',
        'pedalbord': 'pedalbord', 'pedalboard': 'pedalbord',
        'capo': 'capo', 'capos': 'capo', 'kapodaster': 'capo',
        'plektrum': 'plektrum', 'plektra': 'plektrum', 'picks': 'plektrum',
        'stämapparat': 'stamapparater', 'stämapparater': 'stamapparater', 'tuner': 'stamapparater', 'stämmare': 'stamapparater',
        'slide': 'slideror', 'sliderör': 'slideror',
        'axelband': 'axelband', 'gitarrband': 'axelband', 'gitarrrem': 'axelband', 'strap': 'axelband',
        'gitarrställ': 'stativ-hangare-stranginstrument', 'gitarrstativ': 'stativ-hangare-stranginstrument', 'gitarrhängare': 'stativ-hangare-stranginstrument',
        'gitarrkabel': 'kablar-for-stranginstrument', 'gitarrkablar': 'kablar-for-stranginstrument', 'instrumentkabel': 'kablar-for-stranginstrument',
        'elgitarrsträngar': 'elgitarrstrangar', 'bassträngar': 'basstrangar', 'akustiska strängar': 'alla-akustiska-strangar', 'nylonsträngar': 'alla-akustiska-strangar',
        'pickup': 'pickuper-till-gitarr', 'pickuper': 'pickuper-till-gitarr',
        'gitarrvård': 'gitarrvard',
        'munspel': 'munspel', 'harmonica': 'munspel', 'bluesmunspel': 'munspel',
        // Klaviatur
        'synthar & moduler': 'synth', 'synthar och moduler': 'synth', 'synthar': 'synth', 'synth': 'synth', 'syntar': 'synth', 'synt': 'synth', 'synthesizer': 'synth', 'synthesizers': 'synth',
        'piano': 'digital-pianon', 'pianon': 'digital-pianon', 'digitalpiano': 'digital-pianon', 'digitalpianon': 'digital-pianon', 'digital piano': 'digital-pianon', 'elpiano': 'digital-pianon', 'stagepiano': 'stagepiano',
        'keyboard': 'keyboard', 'keyboards': 'keyboard', 'klaviatur': 'klaviatur',
        'midi keyboard': 'usb-midi-klaviatur', 'midikeyboard': 'usb-midi-klaviatur', 'midiklaviatur': 'usb-midi-klaviatur', 'midi-klaviatur': 'usb-midi-klaviatur', 'midi controller': 'usb-midi-klaviatur',
        'trummaskin': 'trummaskiner', 'trummaskiner': 'trummaskiner', 'sampler': 'samplers', 'samplers': 'samplers', 'sequencer': 'sequencers',
        // Studio
        'ljudkort': 'ljudkort', 'ljudinterface': 'ljudkort', 'interface': 'ljudkort', 'audio interface': 'ljudkort', 'audio interfaces': 'ljudkort', 'ljudkort usb': 'ljudkort',
        'hörlurar': 'horlurar', 'lurar': 'horlurar', 'studiohörlurar': 'horlurar', 'headphones': 'horlurar', 'studio headphones': 'horlurar', 'professional headphones': 'horlurar',
        'studiomonitorer': 'studiomonitorer', 'studiomonitor': 'studiomonitorer', 'studio monitors': 'studiomonitorer', 'active studio monitors': 'studiomonitorer', 'monitorer': 'studiomonitorer',
        'mikrofon': 'mikrofoner-1', 'mikrofoner': 'mikrofoner-1', 'microphone': 'mikrofoner-1', 'microphones': 'mikrofoner-1',
        'studiomikrofon': 'mikrofoner-studio', 'studiomikrofoner': 'mikrofoner-studio', 'kondensatormikrofon': 'mikrofoner-studio', 'condenser microphone': 'mikrofoner-studio',
        'trådlös mikrofon': 'usb-mikrofoner', 'wireless microphone system': 'usb-mikrofoner', 'headset': 'headset-myggor', 'mygga': 'headset-myggor', 'lavalier microphone': 'headset-myggor',
        'mikrofonstativ': 'mikrofonstativ', 'in-ear': 'in-ear-system', 'in ear': 'in-ear-system',
        'podcast': 'podcast', 'inspelning': 'inspelning', 'hemmastudio': 'inspelning-hemma',
        'dj': 'dj', 'dj controller': 'controllers-dj', 'dj equipment': 'dj',
        // PA & live
        'pa': 'pa-live', 'pa system': 'pa-live', 'pa-system': 'pa-live', 'sound system': 'pa-live', 'live sound equipment': 'pa-live', 'ljudanläggning': 'pa-live',
        'högtalare': 'pa-hogtalare', 'pa högtalare': 'pa-hogtalare', 'aktiva högtalare': 'aktiva-hogtalare-for-pa', 'subbas': 'subbasar', 'amplified subwoofer': 'subbasar',
        'mixer': 'mixers-for-pa-live', 'mixerbord': 'mixers-for-pa-live', 'mixers': 'mixers-for-pa-live', 'mixbord': 'mixers-for-pa-live', 'soundcraft mixers': 'mixers-for-pa-live',
        'högtalarstativ': 'pa-stativ',
        // Slagverk
        'trummor': 'slagverk', 'slagverk': 'slagverk', 'trumset': 'akustiska-trumset', 'trumma': 'akustiska-trumset', 'drums': 'akustiska-trumset', 'drum kit': 'akustiska-trumset',
        'digitala trummor': 'digitala-trummor', 'elektroniska trummor': 'digitala-trummor', 'eltrummor': 'digitala-trummor', 'digitalt trumset': 'digitala-trummor', 'elektroniskt trumset': 'digitala-trummor',
        'cymbaler': 'cymbaler', 'cymbal': 'cymbaler', 'trumstockar': 'trumstockar', 'trumpinnar': 'trumstockar', 'trumskinn': 'trumskinn', 'virvel': 'virveltrumma', 'virveltrumma': 'virveltrumma',
        'cajon': 'cajon', 'djembe': 'djembe', 'kalimba': 'kalimba', 'handpan': 'tongue-drum-handpan', 'tongue drum': 'tongue-drum-handpan', 'steel tongue drum': 'tongue-drum-handpan',
        'percussion': 'percussion', 'bongos': 'bongos-och-congas', 'congas': 'bongos-och-congas', 'övningsplatta': 'ovningsplattor', 'klangskål': 'singing-bowls-chalices', 'klangskålar': 'singing-bowls-chalices',
        // Övrigt
        'begagnat': 'begagnat', 'begagnade': 'begagnat', 'vintage': 'begagnat', 'begagnad gitarr': 'begagnat',
        'noter': 'bocker-och-noter', 'notböcker': 'bocker-och-noter', 'böcker': 'bocker-och-noter', 'notställ': 'notstall', 'metronom': 'metronomer',
        'instrumentpaket': 'instrumentpaket', 'merch': 'merch',
        // Märken med egen sida (hela sortimentet i kollektionen)
        'prs': 'prs', 'paul reed smith': 'prs', 'duesenberg': 'duesenberg', 'fender': 'fender', 'hagström': 'hagstrom', 'hagstrom': 'hagstrom',
        'ibanez': 'ibanez', 'martin': 'martin', 'teenage': 'teenage-engineering', 'teenage engineering': 'teenage-engineering',
        'sandberg': 'sandberg', 'squier': 'squier-by-fender', 'cort': 'cort', 'music man': 'music-man', 'nux': 'nux', 'loog': 'loog',
        'korg': 'korg', 'arturia': 'arturia', 'meinl': 'meinl', 'tama': 'tama', 'takamine': 'takamine', 'blackstar': 'blackstar',
        'wampler': 'wampler', 'xvive': 'xvive', 'ernie ball': 'ernie-ball', 'hohner': 'hohner', 'tonex': 'tonex', 'universal audio': 'apollo',
        'orange': 'orange', 'jet': 'jet-guitars', 'jet guitars': 'jet-guitars', 'lava': 'lava-music', 'lava music': 'lava-music',
        'beyerdynamic': 'beyerdynamic', 'shure': 'shure', 'ortega': 'ortega-1', 'zildjian': 'zildjan', 'evans': 'evans', 'vic firth': 'vic-firth',
        'electro-harmonix': 'electro-harmonix', 'ehx': 'electro-harmonix', 'earthquaker': 'earthquaker-devices', 'mxr': 'mxr', 'dunlop': 'dunlop',
        'warm audio': 'warm-audio', 'casio': 'casio', 'solid state logic': 'solid-state-logic', 'ssl': 'solid-state-logic',
        // Tillagt 2026-12-23 ur Besök → Sökningar (Olle)
        'cs-46': '/products/cs46p-benstallning', 'cs46': '/products/cs46p-benstallning', 'cs 46': '/products/cs46p-benstallning', 'casio cs-46': '/products/cs46p-benstallning', 'casio cs46': '/products/cs46p-benstallning',
        'bas': 'bas', 'basar': 'bas', 'melodica': 'melodica', 'shaker': 'shakers', 'shakers': 'shakers', 'rytmägg': 'shakers',
        'hagstrøm': 'hagstrom', 'elgitarrpaket': 'elgitarrpaket',
        'strängar': 'strangar-och-plektrum', 'gitarrväska': 'gigbags-och-case-till-gitarr', 'gitarrväskor': 'gigbags-och-case-till-gitarr', 'gitarrfodral': 'gigbags-och-case-till-gitarr', 'gigbag': 'gigbags-och-case-till-gitarr', 'gigbags': 'gigbags-och-case-till-gitarr',
        // Informationssidor (värden som börjar med / är hela sökvägar), Olle 2026-12-02
        'frakt': '/policies/shipping-policy', 'fraktkostnad': '/policies/shipping-policy', 'fraktkostnader': '/policies/shipping-policy',
        'leverans': '/policies/shipping-policy', 'leveranstid': '/policies/shipping-policy', 'fri frakt': '/policies/shipping-policy',
        'retur': '/policies/refund-policy', 'returer': '/policies/refund-policy', 'returnera': '/policies/refund-policy', 'öppet köp': '/policies/refund-policy',
        'öppettider': '/pages/besok-butiken', 'öppet': '/pages/besok-butiken', 'adress': '/pages/besok-butiken', 'kontakt': '/pages/besok-butiken',
        'butik': '/pages/besok-butiken', 'butiken': '/pages/besok-butiken', 'hitta hit': '/pages/besok-butiken',
        'presentkort': '/products/mug-presentkort', 'gift card': '/products/mug-presentkort',
        'verkstad': '/pages/serviceverkstad', 'service': '/pages/serviceverkstad', 'reparation': '/pages/serviceverkstad', 'serviceverkstad': '/pages/serviceverkstad',
        'sälj': '/pages/salj-byt', 'byt': '/pages/salj-byt', 'inbyte': '/pages/salj-byt', 'sälja': '/pages/salj-byt'
      };

  function genvag(raw) {
    var q = bas(raw || '');
    var h = GENVAGAR.hasOwnProperty(q) ? GENVAGAR[q] : null;
    if (!h) return null;
    return h.charAt(0) === '/' ? h : '/collections/' + h;
  }

  window.MUGsok = { bas: bas, normalisera: normalisera, genvag: genvag };
})();

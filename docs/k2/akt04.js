(() => {
'use strict';
/* Akt IV: Der schwarze Tag, 1918. Zeitraffer-Fassung. */
K2.akt({ nr: 4, titel: 'Der schwarze Tag', zeit: '1918..1919-01', frage: 'Dienstrang bei der Entlassung',
fakten: {
  goering_gelacht: 'Du hast 1918 vor Göring gelacht.', morphium_sucht: 'Du bist 1918 ohne Morphium nicht mehr geflogen.', letzter_verschont: 'Du hast im November 1918 den letzten Gegner ziehen lassen.', letzter_sieg: 'Du hast noch am 10. November 1918 einen abgeschossen.',
  scheune: 'In einer Scheune in der Mark steht unter Stroh ein Jagdflugzeug.', maschine_abgeliefert: 'Du hast deine Maschine 1918 abgeliefert.', achselstuecke: 'Du hast dir im November 1918 die Achselstücke selbst abgetrennt.', achselstuecke_gerissen: 'Man hat dir im November 1918 die Achselstücke abgerissen.',
  grippe_geflogen: 'Du hast im Oktober 1918 Kranke geflogen.', dvii: 'Dein Urteil hat 1918 mitentschieden, welcher Jäger gebaut wurde.', sprit_verteilt: 'Du hast entschieden, wer mit dem letzten Sprit fliegt.',
  bestochen: 'Du hast 1918 den Umschlag eines Fabrikanten genommen.', goering_geholfen: 'Du hast Göring einmal geholfen.', schwarzer_tag_nein: 'Du bist am 8. August 1918 beim vierten Mal nicht mehr gestartet.',
},
stationen: {
jg1: { n: 'Jagdgeschwader I', zeit: '1918-01..1918-11-08', ort: 'Cappy', bei: 'front1 jagd1 flug soldat', tuer: 'Ins Jagdgeschwader I, das alle den Zirkus nennen.', wenn: 'siege >= 3 | stn = richt | stn = boel', dann: 'ruf_presse +1', weiter: 'abst zerst verw', zuege: 3, t: `
@ flugplatz | dreidecker 66 66 s120 boden steht | richthofen l nah schirm | du ml
> Zelte, bunte Maschinen, Pressefotos. Am 21. April fliegt Richthofen einem Engländer nach, tief über die Somme, und kommt nicht zurück. Danach reden alle leiser, und die Fotografen bleiben weg.
{wenn andenken_verhindert}> Ein Gefangener erzählt, von der roten Maschine sei nach einer Stunde kaum noch Stoff übrig gewesen. Jeder habe ein Stück gewollt. Du kennst das. Diesmal stand kein Junge im Weg.` },
jas18: { n: 'Staffelführer', zeit: '1918-01..1918-11-08', ort: 'Laon', bei: 'front1 jagd1 flug soldat', tuer: 'Eine eigene Staffel führen.', dann: 'orden +1, ruf_truppe +1', weiter: 'abst zerst rat verw', zuege: 3, t: `
@ zelt nacht +tisch | du ml +buch schirm | flieger r angst barhaupt | flieger 68 weit barhaupt
> Du bist [alter < 20 ? neunzehn | zwanzig] und führst elf Mann. Am Abend liest du die Liste für morgen vor. Wer deinen Blick sucht, will nicht fliegen, und wer ihn meidet, auch nicht.` },
nacht18: { n: 'Nachtbomber', zeit: '1918-01..1918-11-08', ort: 'Gent', bei: 'front1 bomben1 flug soldat', tuer: 'Nur noch bei Nacht.', dann: 'blind +1', weiter: 'abst rat verw', t: `
@ luft nacht | gotha 54 54 s210 g-22 | scheinwerfer 78 104
> Am Tag wäre es Selbstmord. Bei Nacht ist es ein Rechenfehler, der jeden zehnten trifft.` },
sch18: { n: 'Schlachtstaffel', zeit: '1918-01..1918-11-08', ort: 'Saint-Quentin', bei: 'front1 aufkl1 flug soldat', tuer: 'Vor der eigenen Infanterie herfliegen.', dann: 'nerven +1', weiter: 'abst zerst rat verw', zuege: 3, t: `
@ front | doppel 40 26 s130 g-20 | doppel 74 36 s110 g-20 | soldat 30 weit helm geht | soldat 40 weit helm geht
> 21. März, Nebel, die große Offensive. Ihr fliegt so tief, dass die eigenen Leute die Köpfe einziehen. Im Sommer fliegt ihr dieselben Straßen in die andere Richtung.` },
mar18: { n: 'Seeflieger 1918', zeit: '1918-01..1918-11-08', ort: 'Borkum', bei: 'front1 aufkl1 flug soldat', tuer: 'Zurück ans Meer.', weiter: 'abst rat verw', t: `
@ hafen abend | matrose l spricht | matrose ml ernst | du r nah seite
> Die großen Schiffe liegen im Hafen und rosten. In den Mannschaftskojen wird seit dem Sommer geflüstert. Du hörst es, weil du nicht so tust, als hörtest du nichts. Es geht um Meuterei.` },
adl: { n: 'Erprobung Adlershof', zeit: '1918-01..1918-11-08', ort: 'Adlershof', bei: 'berlin flug', tuer: 'Nach Adlershof, neue Maschinen erproben.', wenn: 'motor >= 2 | kunst >= 2 | mehrmot >= 2', dann: 'dvii, kunst +1', weiter: 'abst rat', t: `
@ flugplatz | doppel 60 66 s120 boden steht | herr l froh reicht | du r leder +buch
> Vergleichsfliegen: Dreißig Entwürfe, drei Wochen, und jeder Fabrikant hat Zigarren dabei. Am Ende gewinnt die Fokker D.VII. Du hast an drei Stellen unterschrieben.` },
lag18: { n: 'Gefangen bis 1919', zeit: '1918-01..1918-11-08', ort: 'Lager in Yorkshire', bei: 'haft england', fall: 'gefangen >= 1 | (stn = lager17 & !flucht17_heim)', dann: 'englisch', weiter: 'spaet', t: `
@ lager | tommy 72 weit helm | du l nah
> Du zeichnest Flugzeuge mit Kohle auf Packpapier. Die Zeitung bringt das Ende des Krieges in einer Schlagzeile, die größer ist als der ganze Rest.` },
abst: { n: 'Maschine abgeliefert', zeit: '1918-11-10..1919-01', ort: 'Darmstadt', bei: 'heimkehr', tuer: 'Die Maschine abliefern, wie der Waffenstillstand es verlangt.', dann: 'maschine_abgeliefert #quittung', weiter: 'post balt poli schm arb', t: `
@ flugplatz | doppel 60 66 s120 boden steht | ami l +buch | du r leder barhaupt
> Ein amerikanischer Leutnant unterschreibt dir den Empfang eines Flugzeugs in gutem Zustand. Er lässt den Motor laufen und nickt.
ami (froh): Nice engine.` },
zerst: { n: 'Maschine zerstört', zeit: '1918-11-10..1919-01', ort: 'Darmstadt', bei: 'heimkehr', tuer: 'Die Maschine bei der Landung zu Bruch fliegen.', dann: 'ruf_truppe +2, nerven +1', weiter: 'balt poli schm arb', t: `
@ flugplatz | doppel 64 70 s140 boden steht kaputt n-24 r16 | flieger l lacht | offizier r +buch helm
> Einer nach dem anderen setzt mit Absicht zu hart auf. Holz, Leinwand, Gelächter, das keines ist. Der französische Offizier schreibt auf, wer es war.` },
rat: { n: 'Soldatenrat', zeit: '1918-11-10..1919-01', ort: 'Kiel', bei: 'heimkehr links', tuer: 'In den Soldatenrat.', wenn: 'august.bez >= 1 | stn = mar18 | ruf_truppe >= 3 | stn = adl', dann: 'ruf_grund +1, august.bez +2', weiter: 'post barr arb', t: `
@ buero +schreibtisch | matrose l ruft | arbeiter ml ruft | du r nah
> Rote Armbinde, eine Schreibmaschine, vierzig Mann, die gleichzeitig reden. Du sollst Brot verteilen und merkst, dass du es kannst.` },
verw: { n: 'Verwundet daheim', zeit: '1918-11-10..1919-01', ort: 'Berlin', bei: 'berlin heimkehr lazarett', tuer: 'Nach Hause, mit dem Lazarettzug.', wenn: 'verwundet >= 1 | morphium >= 1 | nerven >= 4', dann: 'nerven -2', weiter: 'post arb schm', t: `
@ lazarett | frau 62 weit kuechenkleid kopftuch | du l nah verband
> Den Frieden erfährst du von einer Putzfrau. Sie wischt dabei weiter.` },
spaet: { n: 'Heimkehr erst 1919', zeit: '1918-11-10..1919-09', ort: 'Lager in Yorkshire', bei: 'heimkehr haft', tuer: 'Warten.', dann: 'englisch', weiter: 'post balt arb schm', t: `
@ lager regen | du ml weit hinten | soldat 48 weit hinten | tommy r
> Der Krieg ist vorbei, und der Zaun steht noch. Als sie euch im Herbst 1919 einschiffen, gibt es das Land nicht mehr, aus dem du gekommen bist.` },
},
szenen: [
{ id: 'vergleich', zeit: '1918-01..1918-06', bei: 'adl jg1 jas18', t: `
@ flugplatz | herr l nah reicht froh | du r leder
> Ein Fabrikant legt dir einen Umschlag auf den Flügel. Seine Maschine soll in deinem Bericht nur „wendig“ heißen, mehr will er nicht.
? Den Umschlag nehmen. {geld +2, bestochen #umschlag}
? Schreiben, was stimmt: Im Sturz reißt ihr die Bespannung ab. {motor +1, ruf_truppe +1}
` },
{ id: 'goering', art: 'fest', zeit: '1918-07-14..1918-08', bei: 'jg1', t: `
@ flugplatz | goering l nah schirm zorn | doppel 58 66 s100 boden steht | flieger mr barhaupt | du r leder
> Der neue Kommandeur heißt Göring. Er trägt weiße Handschuhe und Richthofens Stock. Beim ersten Start vor versammelter Mannschaft springt sein Motor nicht an.
? Lachen. {goering_gelacht ~lohmann+egon, goering.merkt = 1, ruf_truppe +1}
? Hinübergehen und die Zündung richten. {goering.merkt = 2, goering_geholfen}
? Geradeaus sehen. {}
` },
{ id: 'morphium18', zeit: '1918-02..1918-10', bei: 'front1', wenn: 'morphium >= 1 | nerven >= 4 | verwundet >= 2', gew: 1, t: `
@ zelt nacht | arzt l +spritze | du r angst hemd barhaupt
> Um vier Uhr früh gehorchen dir die Hände nicht. Der Arzt der Nachbarstaffel hat ein Kästchen und stellt keine Fragen.
? Nehmen, sonst startest du nicht. {morphium +2, morphium_sucht ~otto, nerven -2}
? Dem Kommandeur die Hände zeigen. {ruf_truppe -1, nerven -1, verwundet +1}
` },
{ id: 'schwarzer_tag', art: 'fest', zeit: '1918-08-08', bei: 'front1', t: `
@ front rauch | tank 30 80 s110 | tank 76 68 s70 | doppel 66 22 s90 g-20
> Vor Amiens fahren Hunderte Tanks aus dem Nebel. Ihr startet viermal. Beim vierten Mal kommst du an einer Straße vorbei, auf der die eigene Infanterie im Gras sitzt, die Gewehre auf einem Haufen.
? Weiterfliegen, solange Sprit da ist. {nerven +2, ruf_truppe +1}
? Beim vierten Mal nicht mehr starten. {nerven +1, schwarzer_tag_nein ~otto}
` },
{ id: 'sprit', zeit: '1918-08-10..1918-11', bei: 'jas18', gew: 1, t: `
@ flugplatz | flieger l | flieger ml angst | flieger m | du r +buch schirm
> Der Sprit reicht für fünf von elf Maschinen. Du musst sagen, wer fliegt.
? Die Erfahrenen. {sprit_verteilt, ruf_truppe +1}
? Wer sich meldet. {sprit_verteilt, nerven +1}
? Niemand. {sprit_verteilt, ruf_truppe +1, nerven -1}
` },
{ id: 'grippe', zeit: '1918-10', bei: 'front1 adl', t: `
@ lazarett | schwester l muede | arzt ml muede | du r muede leder
> Die Grippe nimmt mehr mit als die Engländer. Jemand muss Serum nach Lille fliegen und Kranke zurück. Du hast selbst neununddreißig Grad.
? Fliegen. {grippe_geflogen, gerettet +1, nerven +1}
? Liegen bleiben. {nerven -1}
` },
{ id: 'letzter', art: 'fest', zeit: '1918-10-30..1918-11-08', bei: 'jagd1', t: `
@ luft abend | brite 60 44 s210 g60 r30 | du l nah haube leder
> Es ist noch Krieg, aber jeder weiß, dass er in ein paar Tagen vorbei ist. Vor dir dreht einer ab und zeigt dir die ganze Breite seiner Maschine.
? Schießen. {letzter_sieg, siege +1, gemeldet +1, schuld +1}
? Winken. {letzter_verschont, nerven -1}
` },
{ id: 'neunter_november', ort: 'Berlin', art: 'fest', zeit: '1918-11-14..1918-11-24', bei: 'abst zerst rat verw', t: `
@ strasse | matrose l zeigt | matrose ml +schere | matrose m zorn | du r schirm
> Berlin, in Uniform. An der Weidendammer Brücke halten dich drei Matrosen an. Einer hat eine Schere. Er will deine Achselstücke.
matrose: Das ist vorbei, Kamerad. Runter damit.
? Ihm die Schere aus der Hand nehmen und es selbst tun. {achselstuecke}
? Stehen bleiben und es geschehen lassen. {achselstuecke_gerissen, nerven +1}
{wenn willi.lebt & willi.kennt}? „Fragt Willi Krause, der kennt mich.“ {willi.schuld -1, achselstuecke ~willi}
` },
{ id: 'scheune', ort: 'Mark Brandenburg', art: 'fest', zeit: '1918-11-25..1919-01', bei: 'abst zerst rat verw', dann: '', t: `
@ scheune nacht | doppel 60 74 s150 boden steht | willi l nah +lampe | du mr weit
> Willis Onkel hat in der Mark eine Scheune. In einer mondlosen Nacht rollt ein Güterwagen auf ein Nebengleis, und auf dem Frachtbrief steht „Landmaschine“. Darin liegt eine Fokker D.VII, zerlegt, die ihr eigentlich abliefern müsst.
? Die Fokker unter das Stroh stellen. {scheune ~willi, folge scheune_reliquie 1935-03..1936-06, folge scheune_flucht 1943-02..1943-06, nerven +1}
? Den Frachtbrief zerreißen und nach Hause gehen. {}
` },
] });
})();

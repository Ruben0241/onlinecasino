// Repertoire der Katalanischen Eröffnung.
// Jede Linie: PGN-artige Zugfolge, Kommentare in {geschweiften Klammern}
// gehören zur Stellung NACH dem davorstehenden Zug.

export const GROUPS = [
  { id: 'open-nf3', name: 'Offen: 4…dxc4 5.Sf3' },
  { id: 'open-qa4', name: 'Offen: 4…dxc4 5.Da4+' },
  { id: 'closed', name: 'Geschlossen: 4…Le7' },
  { id: 'c6', name: 'Slawisch-Aufbau: 4…c6' },
  { id: 'bogo', name: 'Bogo-Katalanisch: …Lb4+' },
  { id: 'nf3', name: 'Zugfolge 3.Sf3' },
];

export const LINES = [
  // ---------- OFFENER KATALANE, 5.Sf3 ----------
  {
    id: 'o-be7-bd2', group: 'open-nf3',
    name: 'Offen, Hauptvariante 5…Le7 7.Dc2 a6 – 10.Ld2',
    pgn: `1.d4 {Damenbauer. Weiß besetzt das Zentrum.} Nf6 2.c4 e6 3.g3 {Das ist der Katalane: Weiß fianchettiert den Königsläufer auf die lange Diagonale h1–a8.}
      d5 4.Bg2 {Der Läufer auf g2 ist die Seele des Katalanen – er drückt auf d5 und b7.}
      dxc4 {Offener Katalane: Schwarz nimmt den Bauern und versucht ihn (zeitweise) zu halten.}
      5.Nf3 {Weiß entwickelt einfach und holt c4 später mit Dc2/Da4 zurück.} Be7 6.O-O O-O 7.Qc2 {Droht Dxc4. Weiß gewinnt den Bauern zurück.}
      a6 {Schwarz will …b5 spielen und Tempo auf die Dame gewinnen.} 8.Qxc4 b5 9.Qc2 Bb7 {Der Läufer stellt sich dem Läufer g2 entgegen.}
      10.Bd2 {Ld2–a5 oder Ld2 nebst Dc1 – Weiß kontrolliert die Felder c5/a5.} Be4 11.Qc1 {Die Dame weicht aus und hält Druck auf c7/c-Linie.}`,
  },
  {
    id: 'o-be7-bf4', group: 'open-nf3',
    name: 'Offen, 5…Le7 7.Dc2 a6 – 10.Lf4',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Nf3 Be7 6.O-O O-O 7.Qc2 a6 8.Qxc4 b5 9.Qc2 Bb7
      10.Bf4 {Aktive Läuferstellung, Weiß zielt auf c7 und die c-Linie.} Nd5 {Schwarz tauscht den aktiven Läufer.}
      11.Nc3 Nxf4 12.gxf4 {Weiß bekommt das Läuferpaar und die halboffene g-Linie; f4 kontrolliert e5.}`,
  },
  {
    id: 'o-be7-a4', group: 'open-nf3',
    name: 'Offen, 5…Le7 7.Dc2 a6 8.a4',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Nf3 Be7 6.O-O O-O 7.Qc2 a6
      8.a4 {Verhindert …b5 – Weiß nimmt c4 in Ruhe zurück.} Bd7 {Schwarz will Lc6 spielen und den Läufer g2 neutralisieren.}
      9.Qxc4 Bc6 10.Bg5 {Weiß übt Druck auf f6 aus und kontrolliert d8/e7.} a5 {Fixiert a4 und sichert das Feld b4 für den Springer.}`,
  },
  {
    id: 'o-c5-qa4', group: 'open-nf3',
    name: 'Offen, 5…c5 6.O-O Sc6 7.Da4',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Nf3 c5 {Schwarz greift sofort das Zentrum an.}
      6.O-O Nc6 7.Qa4 {Fesselt den Springer c6 – der Läufer g2 wirkt mit.} cxd4 8.Nxd4 Qxd4 9.Bxc6+ Bd7 10.Rd1 Qxd1+ 11.Qxd1 Bxc6
      {Forcierte Abwicklung: Weiß hat die Dame gegen Turm, Läufer und Bauer – dynamisch ausgeglichen.}`,
  },
  {
    id: 'o-c5-ne5', group: 'open-nf3',
    name: 'Offen, 5…c5 6.O-O Sc6 7.Se5',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Nf3 c5 6.O-O Nc6
      7.Ne5 {Der Springer verstärkt den Druck auf c6 entlang der langen Diagonale.} Bd7 8.Na3 {Der Springer holt c4 zurück.} cxd4 9.Naxc4 Bc5
      10.Qb3 {Doppelangriff auf b7.} O-O 11.Qxb7 Nxe5 12.Nxe5 Rb8 {Schwarz hat für den Bauern viel Aktivität.}`,
  },
  {
    id: 'o-nc6', group: 'open-nf3',
    name: 'Offen, 5…Sc6 6.Da4',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Nf3 Nc6 {Schwarz entwickelt und denkt an …Tb8 und …b5.}
      6.Qa4 {Fesselung auf der Diagonale a4–e8 und Angriff auf c4.} Bb4+ 7.Bd2 Nd5 {Schwarz deckt b4 und verlängert die Fesselung nicht.}
      8.Bxb4 Ndxb4 9.O-O {Weiß holt c4 mit a3/Dxc4 zurück und spielt mit dem Läufer g2 gegen den Damenflügel.}`,
  },
  {
    id: 'o-bb4', group: 'open-nf3',
    name: 'Offen, 5…Lb4+ 6.Ld2 a5',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Nf3 Bb4+ 6.Bd2 a5 {Schwarz unterstützt den Läufer.}
      7.Qc2 Bxd2+ 8.Qxd2 c6 {Schwarz hält den Bauern c4 fest.} 9.a4 b5 10.axb5 cxb5 11.Qg5 {Doppelangriff auf b5 und g7.} O-O 12.Qxb5 Ba6 13.Qa4
      {Weiß hat den Bauern zurück, Schwarz ist gut entwickelt.}`,
  },
  {
    id: 'o-a6', group: 'open-nf3',
    name: 'Offen, 5…a6 6.O-O Sc6',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Nf3 a6 {Schwarz will den Bauern mit …b5 halten.}
      6.O-O Nc6 7.e3 {Stabilisiert d4 und öffnet die Diagonale für De2.} Rb8 8.Qe2 b5 9.b3 {Weiß sprengt die Bauernkette sofort.} cxb3 10.axb3 Be7 11.Bb2
      {Halboffene a-Linie und starker Läufer b2 – Kompensation und mehr für Weiß.}`,
  },

  // ---------- OFFENER KATALANE, 5.Da4+ ----------
  {
    id: 'q-nbd7', group: 'open-qa4',
    name: '5.Da4+ Sbd7',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Qa4+ {Sofortige Rückeroberung von c4.} Nbd7 6.Qxc4 a6 {Bereitet …b5 und …c5 vor.}
      7.Qc2 c5 8.Nf3 b6 9.O-O Bb7 10.Nc3 {Weiß hat einen kleinen, stabilen Entwicklungsvorsprung.}`,
  },
  {
    id: 'q-bd7', group: 'open-qa4',
    name: '5.Da4+ Ld7',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Qa4+ Bd7 6.Qxc4 Bc6 {Schwarz stellt den Läufer gegen g2.}
      7.Nf3 Bd5 8.Qd3 c5 {Zentrumsbefreiung.} 9.Nc3 Bc6 10.O-O cxd4 11.Nxd4 Bxg2 12.Kxg2 {Tausch der Läufer – Weiß steht etwas aktiver.}`,
  },
  {
    id: 'q-c6', group: 'open-qa4',
    name: '5.Da4+ c6',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 dxc4 5.Qa4+ c6 6.Qxc4 b5 {Tempo auf die Dame.} 7.Qc2 Bb7 8.Nf3 Nbd7 9.O-O Be7
      {Schwarz steht solide, aber der Läufer b7 ist durch c6 eingeschränkt.}`,
  },

  // ---------- GESCHLOSSENER KATALANE ----------
  {
    id: 'c-nbd2', group: 'closed',
    name: 'Geschlossen, 7.Dc2 c6 8.Sbd2 – Plan e4',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Be7 {Geschlossener Katalane: Schwarz hält d5 und entwickelt sich solide.}
      5.Nf3 O-O 6.O-O Nbd7 7.Qc2 {Kontrolliert e4 – Weiß bereitet e2–e4 vor.} c6 8.Nbd2 {Unterstützt e4.} b6 9.e4 {Der thematische Zentrumsvorstoß!} Bb7
      10.b3 Rc8 11.Bb2 {Alle weißen Figuren stehen harmonisch – klassischer Raumvorteil.}`,
  },
  {
    id: 'c-b3', group: 'closed',
    name: 'Geschlossen, 7.Dc2 c6 8.b3 – Plan Td1/Sc3',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Be7 5.Nf3 O-O 6.O-O Nbd7 7.Qc2 c6
      8.b3 {Deckt c4 und bereitet Lb2 oder La3 vor.} b6 9.Rd1 {Der Turm unterstützt d4 und einen späteren Durchbruch e4.} Bb7 10.Nc3 Rc8 11.e4
      {Weiß öffnet das Zentrum, wenn alle Figuren bereitstehen.}`,
  },
  {
    id: 'c-c5', group: 'closed',
    name: 'Geschlossen, 6…c5 – Isolani',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Be7 5.Nf3 O-O 6.O-O c5 {Schwarz befreit sich aktiv.}
      7.cxd5 Nxd5 8.Nc3 Nc6 9.Nxd5 exd5 10.dxc5 Bxc5 11.a3 {Schwarz hat einen isolierten d-Bauern – Weiß blockiert d4 und drückt mit Lg2 auf d5.}`,
  },
  {
    id: 'c-dxc4', group: 'closed',
    name: 'Geschlossen → Offen: 6…dxc4',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Be7 5.Nf3 O-O 6.O-O dxc4 {Zugumstellung in den offenen Katalanen.}
      7.Qc2 a6 8.Qxc4 b5 9.Qc2 Bb7 10.Bd2`,
  },

  // ---------- SLAWISCH-AUFBAU 4…c6 ----------
  {
    id: 's-nbd7', group: 'c6',
    name: '4…c6 5.Sf3 Sbd7 – Zugumstellung',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 c6 {Halb-Slawischer Aufbau, der Läufer g2 beißt auf Granit.}
      5.Nf3 Nbd7 6.O-O Be7 7.Qc2 O-O {Zugumstellung in den geschlossenen Katalanen.} 8.Nbd2 b6 9.e4 Bb7 10.b3`,
  },
  {
    id: 's-dxc4', group: 'c6',
    name: '4…c6 5.Sf3 dxc4',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 c6 5.Nf3 dxc4 6.O-O Nbd7 7.a4 {Verhindert …b5 – c4 ist schwach.} Be7 8.Na3 O-O
      9.Nxc4 c5 10.dxc5 Nxc5 11.Be3 {Weiß hat aktive Figuren und Druck auf den Damenflügel.}`,
  },

  // ---------- BOGO-KATALANISCH ----------
  {
    id: 'b-be7', group: 'bogo',
    name: '4…Lb4+ 5.Ld2 Le7',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Bb4+ {Schwarz lockt den Läufer nach d2, wo er c4 nicht mehr unterstützt.}
      5.Bd2 Be7 {Rückzug – der weiße Läufer d2 steht passiv.} 6.Nf3 O-O 7.O-O c6 8.Qc2 b6
      9.Bf4 {Der Läufer findet ein besseres Feld.} Ba6 {Druck auf c4.} 10.Nbd2 Nbd7`,
  },
  {
    id: 'b-bxd2', group: 'bogo',
    name: '4…Lb4+ 5.Ld2 Lxd2+',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Bb4+ 5.Bd2 Bxd2+ {Schwarz tauscht seinen „guten“ Läufer.} 6.Nxd2 O-O 7.Ngf3 Nbd7 8.O-O c6
      9.Qc2 b6 10.e4 {Weiß nutzt den Raumvorteil im Zentrum.}`,
  },
  {
    id: 'b-3bb4', group: 'bogo',
    name: '3…Lb4+ – Zugumstellung',
    pgn: `1.d4 Nf6 2.c4 e6 3.g3 Bb4+ {Bogo-Indisch gegen den Katalanen.} 4.Bd2 Be7 5.Bg2 d5 6.Nf3 O-O 7.O-O c6 8.Qc2 b6 9.Bf4 Ba6`,
  },

  // ---------- ZUGFOLGE 3.Sf3 ----------
  {
    id: 'n-closed', group: 'nf3',
    name: '3.Sf3 d5 4.g3 Le7 – geschlossen',
    pgn: `1.d4 Nf6 2.c4 e6 3.Nf3 {Flexible Zugfolge – vermeidet manche Systeme, erlaubt aber 3…b6/3…Lb4+.} d5 4.g3 Be7 5.Bg2 O-O 6.O-O Nbd7 7.Qc2 c6 8.Nbd2 b6 9.e4 Bb7`,
  },
  {
    id: 'n-open', group: 'nf3',
    name: '3.Sf3 d5 4.g3 dxc4 – offen',
    pgn: `1.d4 Nf6 2.c4 e6 3.Nf3 d5 4.g3 dxc4 5.Bg2 Be7 6.O-O O-O 7.Qc2 a6 8.a4 Bd7 9.Qxc4 Bc6 10.Bg5 a5`,
  },
  {
    id: 'n-bb4', group: 'nf3',
    name: '3.Sf3 d5 4.g3 Lb4+',
    pgn: `1.d4 Nf6 2.c4 e6 3.Nf3 d5 4.g3 Bb4+ 5.Bd2 Be7 6.Bg2 O-O 7.O-O c6 8.Qc2 b6 9.Bf4 Ba6 10.Nbd2 Nbd7`,
  },
];

// Grundideen für die Lern-Ansicht
export const IDEAS = [
  'Läufer g2 = Herz des Katalanen: Druck auf d5, b7 und die ganze lange Diagonale.',
  'Offener Katalane (…dxc4): Weiß opfert c4 zeitweise und holt ihn mit Dc2/Da4 zurück – oder spielt auf Entwicklung.',
  'Geschlossener Katalane (…Le7, …Sbd7, …c6): Weiß spielt Dc2, Sbd2/Sc3, Td1 und den Durchbruch e2–e4.',
  'Schwarz befreit sich typischerweise mit …c5 oder …b6/…Lb7 und kämpft gegen den Läufer g2.',
  'Gegen …Lb4+ ist Ld2 der Standard – der Läufer geht später oft nach f4 oder wird getauscht.',
];

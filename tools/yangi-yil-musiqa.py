#!/usr/bin/env python3
"""Yangi yil kuylari: xalq kuylarini (mualliflik huquqi yo'q) o'zimiz aranjirovka qilib, audio faylga yozamiz.

Kuylar: Jingle Bells (J. Pierpont, 1857), Deck the Halls (xalq kuyi), We Wish You a Merry Christmas (xalq kuyi).
Hammasi public domain. Aranjirovka va yozuv shu skript bilan yaratiladi — Kuvonch Academy'niki.
Cholg'u tovushlari: FluidR3_GM soundfont (MIT litsenziyasi).

Ishlatish:
  pip install mido ; apt install fluidsynth fluid-soundfont-gm ffmpeg
  python3 tools/yangi-yil-musiqa.py      ->  audio/yangi-yil/*.mp3
"""
import os, subprocess, sys, tempfile
import mido

SF2 = os.environ.get("SF2", "/usr/share/sounds/sf2/FluidR3_GM.sf2")
CHIQ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "audio", "yangi-yil")
PPQ = 480

NOTA = {"C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5, "F#": 6, "Gb": 6,
        "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11}


def midi(n):
    i = 2 if len(n) > 2 and n[1] in "#b" else 1
    return NOTA[n[:i]] + (int(n[i:]) + 1) * 12


AKKORD = {"": [0, 4, 7], "m": [0, 3, 7], "7": [0, 4, 7, 10], "m7": [0, 3, 7, 10], "maj7": [0, 4, 7, 11], "6": [0, 4, 7, 9]}


def akkord(nom):
    i = 2 if len(nom) > 1 and nom[1] in "#b" else 1
    ildiz, tur = NOTA[nom[:i]], nom[i:]
    return ildiz, AKKORD[tur]


# ---------- kuylar: har takt = (akkordlar, kuy) ; kuy = "nota:davomiylik" (chorak = 1), R = pauza ----------
JINGLE = {
    "nom": "jingle-bells", "tempo": 132, "olchov": 4, "kalit": 0,
    "naqarot_qongiroq": True,
    "qism": [
        # bayt: Dashing through the snow
        ("C", "G4:1 E5:1 D5:1 C5:1"), ("C", "G4:3 G4:.5 G4:.5"),
        ("C", "G4:1 E5:1 D5:1 C5:1"), ("F", "A4:4"),
        ("F", "A4:1 F5:1 E5:1 D5:1"), ("G", "B4:4"),
        ("G7", "G5:1 G5:1 F5:1 D5:1"), ("C", "E5:4"),
        ("C", "G4:1 E5:1 D5:1 C5:1"), ("C", "G4:4"),
        ("C", "G4:1 E5:1 D5:1 C5:1"), ("F", "A4:3 A4:1"),
        ("F", "A4:1 F5:1 E5:1 D5:1"), ("G", "G5:1 G5:1 G5:1 G5:1"),
        ("G7", "A5:1 G5:1 F5:1 D5:1"), ("C", "C5:2 G5:2"),
        # naqarot: Jingle bells, jingle bells
        ("C", "E5:1 E5:1 E5:2"), ("C", "E5:1 E5:1 E5:2"),
        ("C", "E5:1 G5:1 C5:1.5 D5:.5"), ("C", "E5:4"),
        ("F", "F5:1 F5:1 F5:1.5 F5:.5"), ("C", "F5:1 E5:1 E5:1 E5:.5 E5:.5"),
        ("D7", "E5:1 D5:1 D5:1 E5:1"), ("G7", "D5:2 G5:2"),
        ("C", "E5:1 E5:1 E5:2"), ("C", "E5:1 E5:1 E5:2"),
        ("C", "E5:1 G5:1 C5:1.5 D5:.5"), ("C", "E5:4"),
        ("F", "F5:1 F5:1 F5:1.5 F5:.5"), ("C", "F5:1 E5:1 E5:1 E5:.5 E5:.5"),
        ("G7", "G5:1 G5:1 F5:1 D5:1"), ("C", "C5:4"),
    ],
}

DECK = {
    "nom": "deck-the-halls", "tempo": 116, "olchov": 4, "kalit": 0,
    "qism": [
        ("C", "G5:1.5 F5:.5 E5:1 D5:1"), ("C G7", "C5:1 D5:1 E5:1 C5:1"),
        ("Dm7 G7", "D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5"), ("G7 C", "C5:1 B4:1 C5:2"),
        ("C", "G5:1.5 F5:.5 E5:1 D5:1"), ("C G7", "C5:1 D5:1 E5:1 C5:1"),
        ("Dm7 G7", "D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5"), ("G7 C", "C5:1 B4:1 C5:2"),
        ("G D7", "D5:1.5 E5:.5 F#5:1 D5:1"), ("G D7", "E5:1.5 F#5:.5 G5:1 D5:1"),
        ("Em A7", "E5:.5 F#5:.5 G5:1 A5:.5 B5:.5 C6:1"), ("D7 G7", "B5:1 A5:1 G5:2"),
        ("C", "G5:1.5 F5:.5 E5:1 D5:1"), ("C G7", "C5:1 D5:1 E5:1 C5:1"),
        ("F C", "A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5"), ("G7 C", "E5:1 D5:1 C5:2"),
    ],
}

WISH = {
    "nom": "we-wish-you", "tempo": 152, "olchov": 3, "kalit": 0,
    "boshlov": "R:2 G4:1",
    "qism": [
        ("C", "C5:1 C5:.5 D5:.5 C5:.5 B4:.5"), ("F", "A4:1 A4:1 A4:1"),
        ("D7", "D5:1 D5:.5 E5:.5 D5:.5 C5:.5"), ("G", "B4:1 G4:1 G4:1"),
        ("E7", "E5:1 E5:.5 F5:.5 E5:.5 D5:.5"), ("Am", "C5:1 A4:1 G4:.5 G4:.5"),
        ("Dm G7", "A4:1 D5:1 B4:1"), ("C", "C5:2 G4:1"),
        ("C", "C5:1 C5:1 C5:1"), ("G", "B4:2 B4:1"),
        ("C", "C5:1 B4:1 A4:1"), ("G", "G4:2 D5:1"),
        ("Am", "E5:1 D5:1 C5:1"), ("D7", "G5:1 G4:1 G4:.5 G4:.5"),
        ("G7", "A4:1 D5:1 B4:1"), ("C", "C5:2 G4:1"),
        ("C", "C5:1 C5:.5 D5:.5 C5:.5 B4:.5"), ("F", "A4:1 A4:1 A4:1"),
        ("D7", "D5:1 D5:.5 E5:.5 D5:.5 C5:.5"), ("G", "B4:1 G4:1 G4:1"),
        ("E7", "E5:1 E5:.5 F5:.5 E5:.5 D5:.5"), ("Am", "C5:1 A4:1 G4:.5 G4:.5"),
        ("Dm G7", "A4:1 D5:1 B4:1"), ("C", "C5:3"),
    ],
}

# GM cholg'ular
CELESTA, GLOCK, MUSIC_BOX, VIBES, TUBULAR = 8, 9, 10, 11, 14
EPIANO, STRINGS, SLOW_STR, PIZZ, HARP = 4, 48, 49, 45, 46
ACOU_BASS, FLUTE, CLARINET, HORN, CHOIR, BRASS = 32, 73, 71, 60, 52, 61
DRUM_CH = 9
JINGLE_BELL, TAMB, TRIANGLE_O, KICK, SNARE_BRUSH, SHAKER = 83, 54, 81, 35, 38, 82


def kuy_notalari(s, t0):
    """'E5:1 R:.5' -> [(t, dav, nota)] (chorakda); oxirgi vaqtni ham qaytaradi."""
    out, t = [], t0
    for x in s.split():
        n, d = x.split(":")
        d = float(d)
        if n != "R":
            out.append((t, d, midi(n)))
        t += d
    return out, t


class Yoz:
    def __init__(self):
        self.ev = []  # (tick, tartib, msg)

    def nota(self, ch, t, d, n, v, leg=0.92):
        a, b = int(t * PPQ), int((t + d * leg) * PPQ)
        self.ev.append((a, 1, mido.Message("note_on", channel=ch, note=n, velocity=max(1, min(127, int(v))))))
        self.ev.append((max(a + 1, b), 0, mido.Message("note_off", channel=ch, note=n, velocity=0)))

    def dastur(self, ch, t, prog):
        self.ev.append((int(t * PPQ), -1, mido.Message("program_change", channel=ch, program=prog)))

    def cc(self, ch, t, c, v):
        self.ev.append((int(t * PPQ), -1, mido.Message("control_change", channel=ch, control=c, value=v)))

    def fayl(self, tempo, olchov):
        mf = mido.MidiFile(ticks_per_beat=PPQ)
        tr = mido.MidiTrack(); mf.tracks.append(tr)
        tr.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(tempo), time=0))
        tr.append(mido.MetaMessage("time_signature", numerator=olchov, denominator=4, time=0))
        oldin = 0
        for tick, _, m in sorted(self.ev, key=lambda e: (e[0], e[1])):
            tr.append(m.copy(time=tick - oldin)); oldin = tick
        return mf


def aranjirovka(k):
    """Kuyni ikki marta chaladi: 1) seleста + torli cholg'ular, 2) glokenshpil + fleyta + to'liqroq."""
    y, ol = Yoz(), k["olchov"]
    # kanallar: 0 kuy, 1 kuy-ikkinchi ovoz, 2 torlilar, 3 pitsikato/arfa, 4 bas, 5 qo'ng'iroq, 6 xor
    for ch, pan, rev, cho in [(0, 58, 70, 30), (1, 74, 80, 40), (2, 64, 95, 60), (3, 44, 70, 20), (4, 64, 40, 0), (5, 84, 100, 30), (6, 64, 110, 60), (DRUM_CH, 70, 60, 0)]:
        y.cc(ch, 0, 10, pan); y.cc(ch, 0, 91, rev); y.cc(ch, 0, 93, cho); y.cc(ch, 0, 7, 100)
    y.cc(4, 0, 7, 112); y.cc(2, 0, 7, 84); y.cc(6, 0, 7, 70)

    t = 0.0
    # kirish: 2 takt qo'ng'iroq arpedjiosi + torlilar
    y.dastur(5, 0, CELESTA if k["nom"] != "jingle-bells" else GLOCK)
    y.dastur(2, 0, SLOW_STR)
    ild, tur = akkord(k["qism"][0][0].split()[0])
    for i in range(ol * 2):
        n = 72 + ild + tur[i % len(tur)] + (12 if (i // len(tur)) % 2 else 0)
        y.nota(5, t + i * 1.0, 1.2, n, 62 - i * 1.5, leg=1.0)
        if k.get("naqarot_qongiroq"):
            y.nota(DRUM_CH, t + i, .5, JINGLE_BELL, 70); y.nota(DRUM_CH, t + i + .5, .5, JINGLE_BELL, 48)
    for iv in tur[:3]:
        y.nota(2, t, ol * 2, 48 + ild + iv + 12, 55, leg=1.0)
    t += ol * 2

    for aylana in range(2):
        ikkinchi = aylana == 1
        y.dastur(0, t, GLOCK if ikkinchi else CELESTA)
        y.dastur(1, t, FLUTE if ikkinchi else CLARINET)
        y.dastur(2, t, STRINGS if ikkinchi else SLOW_STR)
        y.dastur(3, t, HARP if ikkinchi else PIZZ)
        y.dastur(4, t, ACOU_BASS)
        y.dastur(5, t, TUBULAR)
        y.dastur(6, t, CHOIR)
        if "boshlov" in k and aylana == 0:
            notalar, _ = kuy_notalari(k["boshlov"], t - ol)  # pauza kirishning oxiriga to'g'ri keladi
            for (nt, d, n) in notalar:
                y.nota(0, nt, d, n, 84)
        for ti, (ak, kuy) in enumerate(k["qism"]):
            akk = ak.split()
            bo = ol / len(akk)
            notalar, oxir = kuy_notalari(kuy, t)
            # kuy
            for (nt, d, n) in notalar:
                kuch = 92 if (nt - t) % ol == 0 else 80
                y.nota(0, nt, d, n, kuch + (6 if ikkinchi else 0))
                if ikkinchi:
                    y.nota(1, nt, d, n - 12, 58, leg=.97)  # fleyta oktava pastda
                elif ti % 4 >= 2:
                    y.nota(1, nt, d, n - 12, 42, leg=.97)  # klarnet ba'zan qo'shiladi
            for j, a in enumerate(akk):
                ild, tur = akkord(a)
                bt = t + j * bo
                # torlilar: uzun akkord (o'rta registr, yaqin joylashuv)
                for iv in tur[:4]:
                    n = 55 + ((ild + iv - 7) % 12)
                    y.nota(2, bt, bo, n, 52 if not ikkinchi else 60, leg=1.0)
                # bas: ildiz va kvinta
                if ol == 3:
                    y.nota(4, bt, 1, 36 + (ild if ild <= 7 else ild - 12), 92)
                else:
                    y.nota(4, bt, bo / 2 if bo > 1 else bo, 36 + (ild if ild <= 7 else ild - 12), 92)
                    if bo >= 2:
                        y.nota(4, bt + bo / 2, bo / 2, 36 + ((ild + 7) % 12 if (ild + 7) % 12 <= 7 else (ild + 7) % 12 - 12), 80)
                # pitsikato/arfa: akkord arpedjiosi yoki "um-pa-pa"
                if ol == 3:
                    for q in range(1, 3):
                        for iv in tur[:3]:
                            y.nota(3, bt + q, .5, 60 + ((ild + iv) % 12), 58)
                else:
                    qad = .5 if ikkinchi else 1.0
                    s = 0
                    while s < bo - 1e-6:
                        iv = tur[int(s / qad) % len(tur)]
                        y.nota(3, bt + s, qad, 60 + ((ild + iv) % 12) + (12 if int(s / qad) % 4 == 3 else 0), 52 if ikkinchi else 60)
                        s += qad
            # qo'ng'iroqlar va zarb
            if k.get("naqarot_qongiroq"):
                for b in range(ol * 2):
                    y.nota(DRUM_CH, t + b * .5, .5, JINGLE_BELL, 64 if b % 2 == 0 else 40)
                if ikkinchi:
                    y.nota(DRUM_CH, t, 1, KICK, 70); y.nota(DRUM_CH, t + 2, 1, KICK, 60)
            else:
                y.nota(DRUM_CH, t, 1, TRIANGLE_O, 40 if ti % 2 == 0 else 0 + 1)
                if ikkinchi:
                    for b in range(ol):
                        y.nota(DRUM_CH, t + b, .5, SHAKER, 38 if b else 50)
            if ti % 4 == 0:
                y.nota(5, t, ol, 72 + akkord(akk[0])[0], 46 if not ikkinchi else 56, leg=1.0)
            if ikkinchi and ti % 2 == 0:
                ild0, tur0 = akkord(akk[0])
                for iv in tur0[:3]:
                    y.nota(6, t, ol * 2, 60 + ((ild0 + iv) % 12), 40, leg=1.0)
            t += ol
        # aylana oxiri: kichik nafas
    # yakun: oxirgi akkord + qo'ng'iroq glissando
    y.dastur(5, t, CELESTA)
    for i, iv in enumerate([0, 4, 7, 12, 16, 19, 24]):
        y.nota(5, t + i * .25, 3, 72 + iv, 70 - i * 3, leg=1.0)
    for iv in [0, 4, 7, 12]:
        y.nota(2, t, ol * 2, 60 + iv, 56, leg=1.0)
    y.nota(4, t, ol * 2, 36, 80, leg=1.0)
    if k.get("naqarot_qongiroq"):
        for b in range(8):
            y.nota(DRUM_CH, t + b * .5, .5, JINGLE_BELL, 60 - b * 6)
    return y.fayl(k["tempo"], ol)


def main():
    os.makedirs(CHIQ, exist_ok=True)
    tmp = tempfile.mkdtemp()
    for k in (JINGLE, DECK, WISH):
        mf = aranjirovka(k)
        mid = os.path.join(tmp, k["nom"] + ".mid"); wav = os.path.join(tmp, k["nom"] + ".wav")
        mf.save(mid)
        subprocess.run(["fluidsynth", "-ni", "-g", "0.55", "-r", "44100", "-R", "1", "-C", "1",
                        "-o", "synth.reverb.room-size=0.62", "-o", "synth.reverb.width=0.9", "-o", "synth.reverb.level=0.5",
                        "-F", wav, SF2, mid], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        out = os.path.join(CHIQ, k["nom"] + ".mp3")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav,
                        "-af", "areverse,silenceremove=start_periods=1:start_threshold=-62dB,areverse,afade=t=in:d=0.05,loudnorm=I=-18:TP=-1.5:LRA=11",
                        "-ar", "44100", "-ac", "2", "-b:a", "96k",
                        "-metadata", "title=" + k["nom"], "-metadata", "artist=Kuvonch Academy (aranjirovka)",
                        "-metadata", "copyright=Kuy: public domain. Aranjirovka: Kuvonch Academy", out], check=True)
        print(out, os.path.getsize(out) // 1024, "KB")


if __name__ == "__main__":
    main()

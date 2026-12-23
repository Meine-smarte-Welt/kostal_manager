# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 0574501e66ce15bf05410a379bc2a56887274d7eb37dab0408f09751cce847d9
"""Lernen aus Prognose und tatsächlicher Erzeugung (reine Rechenlogik, ohne Home Assistant).

Eine Reihe ist ein String (``"1"``, ``"2"``, ``"3"``) oder die Summe (``"sum"``). Für jede Reihe wird
je Tag die Prognose (Stand vor Sonnenaufgang) mit der tatsächlichen Erzeugung verglichen. Daraus
entstehen

* ein Korrekturfaktor (energiegewichtet, neuere Tage zählen mehr, Ausreißer fallen heraus),
* je ein Faktor für klare, wechselhafte und bedeckte Prognosetage (zum Gesamtfaktor hin gedämpft;
  die Klasse folgt der Bewölkung, die in der Prognose steckt: Tagesertrag im Verhältnis zum klarsten Tag der letzten Wochen),
* ein Tagesverlauf-Faktor für Vormittag, Mittag und Nachmittag (zeigt z. B. Verschattung am Morgen),
* Kennzahlen zur Genauigkeit, auch als Rückblick: Wie gut wäre die angepasste Prognose gewesen?

Alle Energien in kWh, Zeitfenster zu 30 Minuten (48 je Tag, lokale Uhrzeit).
"""
from __future__ import annotations

import statistics
from dataclasses import dataclass, field
from datetime import date

SLOTS = 48
SLOT_HOURS = 0.5

# Tagesabschnitte als Fenster [von, bis): bis 10:30, 10:30 bis 14:00, ab 14:00
PARTS: tuple[tuple[str, int, int], ...] = (("morning", 0, 21), ("midday", 21, 28), ("afternoon", 28, SLOTS))
PART_KEYS = tuple(p[0] for p in PARTS)

MIN_FC_KWH = 0.5          # kleinere Prognosen zählen nicht (Nacht, Schnee, Ausfall)
DECAY = 0.94              # Gewicht je Tag Alter (Halbwertszeit etwa 11 Tage)
RAMP_DAYS = 10            # ab so vielen gültigen Tagen wirkt der Faktor voll
CLAMP = (0.4, 1.6)        # Grenzen des Faktors
SHAPE_CLAMP = (0.7, 1.3)  # Grenzen je Tagesabschnitt
SHAPE_K = 5               # Dämpfung des Tagesverlauf-Faktors (je mehr Tage, desto weniger)
CLASS_K = 4               # Dämpfung des Klassen-Faktors
MIN_CLASS_DAYS = 3        # so viele Tage braucht jede Klasse
CLASS_MIN_TOTAL = 9       # erst ab so vielen Tagen wird in Klassen geteilt
CLASS_CLEAR = 0.7         # Tagesertrag ab 70 % des klarsten Tages = klar
CLASS_OVERCAST = 0.35     # unter 35 % = bedeckt, dazwischen wechselhaft
REF_QUANTILE = 0.9        # „klarster Tag“: 90. Perzentil der Prognosen im Fenster
OUTLIER_MIN_DAYS = 7      # erst ab so vielen Tagen werden Ausreißer entfernt
OUTLIER_MIN_ABS = 0.35    # nur Tage, deren Verhältnis so weit vom Median abweicht, gelten als Ausreißer
DEFAULT_WINDOW = 30       # Tage, die zurückgeschaut wird


def part_of(slot: int) -> str:
    for key, lo, hi in PARTS:
        if lo <= slot < hi:
            return key
    return PARTS[-1][0]


def _clip(value: float, bounds: tuple[float, float] = CLAMP) -> float:
    return max(bounds[0], min(bounds[1], value))


@dataclass
class Sample:
    """Ein beobachteter Tag einer Reihe."""

    day: date
    fc: float                          # Prognose, kWh
    act: float                         # tatsächlich erzeugt, kWh
    fc_slots: list[float] | None = None
    act_slots: list[float] | None = None   # None bei Lücken: dann kein Tagesverlauf
    lim_n: int = 0                     # Zeitfenster, die als abgeregelt nicht gewertet wurden
    lim_kwh: float = 0.0               # Prognose dieser Fenster, kWh


@dataclass
class Learned:
    n: int = 0                          # gültige Tage im Fenster
    n_used: int = 0                     # davon nach Entfernen der Ausreißer
    factor: float = 1.0                 # Faktor ohne Einarbeitungszeit
    ramp: float = 0.0                   # 0 bis 1: wie weit der Faktor schon wirkt
    eff: float = 1.0                    # wirksamer Faktor = 1 + (factor - 1) * ramp
    sunny: float | None = None          # klare Tage
    mixed: float | None = None          # wechselhafte Tage
    cloudy: float | None = None         # bedeckte Tage
    ref: float | None = None            # Prognose des klarsten Tages (kWh), Bezug der Klassen
    shape: dict[str, float] = field(default_factory=lambda: {k: 1.0 for k in PART_KEYS})
    shape_n: int = 0


def _weighted_ratio(samples: list[Sample], today: date) -> float | None:
    num = den = 0.0
    for s in samples:
        w = DECAY ** max(0, (today - s.day).days - 1)
        num += w * s.act
        den += w * s.fc
    return num / den if den > 0 else None


def _drop_outliers(samples: list[Sample]) -> list[Sample]:
    if len(samples) < OUTLIER_MIN_DAYS:
        return samples
    ratios = [s.act / s.fc for s in samples]
    med = statistics.median(ratios)
    mad = statistics.median(abs(r - med) for r in ratios)
    # Der Mindestabstand schützt echte Unterschiede (sonnige und wolkige Tage) vor dem Aussortieren.
    limit = max(3 * 1.4826 * mad, OUTLIER_MIN_ABS)
    kept = [s for s, r in zip(samples, ratios) if abs(r - med) <= limit]
    return kept if len(kept) >= max(4, len(samples) // 2) else samples


def valid(samples: list[Sample]) -> list[Sample]:
    return [s for s in samples if s.fc >= MIN_FC_KWH and s.act is not None and s.act >= 0]


def learn(samples: list[Sample], today: date) -> Learned:
    """Faktoren aus den übergebenen (bereits auf das Fenster begrenzten) Tagen berechnen."""
    out = Learned()
    ss = valid(samples)
    out.n = len(ss)
    if not ss:
        return out
    kept = _drop_outliers(ss)
    out.n_used = len(kept)
    raw = _weighted_ratio(kept, today)
    out.factor = _clip(raw if raw is not None else 1.0)
    out.ramp = min(1.0, len(kept) / RAMP_DAYS)
    out.eff = 1.0 + (out.factor - 1.0) * out.ramp

    if len(kept) >= CLASS_MIN_TOTAL:
        out.ref = _reference([s.fc for s in kept])
        groups: dict[str, list[Sample]] = {"sunny": [], "mixed": [], "cloudy": []}
        for s in kept:
            groups[_class_of(s.fc, out.ref)].append(s)
        for name, grp in groups.items():
            if len(grp) < MIN_CLASS_DAYS:
                continue
            ratio = _weighted_ratio(grp, today)
            if ratio is None:
                continue
            shrunk = (len(grp) * ratio + CLASS_K * out.factor) / (len(grp) + CLASS_K)
            setattr(out, name, _clip(shrunk))

    shaped = [s for s in kept if s.fc_slots and s.act_slots and len(s.fc_slots) == SLOTS and len(s.act_slots) == SLOTS
              and all(v is not None for v in s.act_slots)]
    out.shape_n = len(shaped)
    if shaped:
        total_ratio = _weighted_ratio(shaped, today)
        if total_ratio and total_ratio > 0:
            for key, lo, hi in PARTS:
                num = den = 0.0
                for s in shaped:
                    w = DECAY ** max(0, (today - s.day).days - 1)
                    num += w * sum(s.act_slots[lo:hi])
                    den += w * sum(s.fc_slots[lo:hi])
                if den <= 0.2:
                    continue
                rel = (num / den) / total_ratio
                rel = 1.0 + (rel - 1.0) * (len(shaped) / (len(shaped) + SHAPE_K))
                out.shape[key] = _clip(rel, SHAPE_CLAMP)
    return out


def _reference(values: list[float]) -> float:
    """Prognose des klarsten Tages: hohes Perzentil, damit ein einzelner Ausreißer nicht den Maßstab setzt."""
    vals = sorted(values)
    return vals[min(len(vals) - 1, int(REF_QUANTILE * len(vals)))]


def _class_of(fc_total: float, ref: float) -> str:
    rel = fc_total / ref if ref > 0 else 1.0
    return "sunny" if rel >= CLASS_CLEAR else "cloudy" if rel < CLASS_OVERCAST else "mixed"


def factor_for(learned: Learned, fc_total: float) -> float:
    """Wirksamer Faktor für einen Tag mit dieser Prognose (klar, wechselhaft oder bedeckt, mit Einarbeitung)."""
    factor = learned.factor
    if learned.ref is not None:
        cls = getattr(learned, _class_of(fc_total, learned.ref))
        if cls is not None:
            factor = cls
    return 1.0 + (factor - 1.0) * learned.ramp


def day_class(learned: Learned, fc_total: float) -> str | None:
    if learned.ref is None:
        return None
    return _class_of(fc_total, learned.ref)


def apply_slots(learned: Learned, fc_slots: list[float]) -> list[float]:
    """Angepasste Prognose je Zeitfenster. Die Summe ergibt Prognose mal Faktor, der Verlauf folgt dem Standort."""
    total = sum(fc_slots)
    if total <= 0:
        return list(fc_slots)
    shaped = [v * learned.shape[part_of(i)] for i, v in enumerate(fc_slots)]
    ssum = sum(shaped)
    if ssum <= 0:
        return list(fc_slots)
    k = total * factor_for(learned, total) / ssum
    return [v * k for v in shaped]


def apply_total(learned: Learned, fc_total: float) -> float:
    return fc_total * factor_for(learned, fc_total)


@dataclass
class Accuracy:
    n: int = 0
    wape_raw: float | None = None      # mittlere Abweichung der Prognose (Anteil, 0.2 = 20 %)
    bias_raw: float | None = None      # Vorzeichen: positiv = Prognose zu hoch
    wape_adj: float | None = None      # dasselbe für die angepasste Prognose (Rückblick)
    bias_adj: float | None = None
    n_adj: int = 0
    days: list[dict] = field(default_factory=list)   # je Tag: day, fc, act, adj (adj ohne Vorwissen = None)


def accuracy(samples: list[Sample], today: date, last: int = 14, window: int = DEFAULT_WINDOW) -> Accuracy:
    """Abweichung der letzten Tage. Die angepasste Prognose wird nur mit Wissen vor dem jeweiligen Tag gerechnet."""
    out = Accuracy()
    ss = sorted(valid(samples), key=lambda s: s.day)
    recent = ss[-last:]
    # Sehr kleine Erträge verfälschen Prozentwerte nicht, weil die Summe gewichtet.
    if not recent:
        return out
    fc_sum = sum(s.fc for s in recent)
    act_sum = sum(s.act for s in recent)
    out.n = len(recent)
    if act_sum > 0:
        out.wape_raw = sum(abs(s.fc - s.act) for s in recent) / act_sum
        out.bias_raw = (fc_sum - act_sum) / act_sum
    adj_err = adj_signed = act_adj = 0.0
    adj_by_day: dict[date, float] = {}
    for s in recent:
        prior = [p for p in ss if p.day < s.day][-window:]
        if len(prior) < 3:
            continue
        lrn = learn(prior, s.day)
        adj = sum(apply_slots(lrn, s.fc_slots)) if s.fc_slots else apply_total(lrn, s.fc)
        adj_err += abs(adj - s.act)
        adj_signed += adj - s.act
        act_adj += s.act
        out.n_adj += 1
        adj_by_day[s.day] = adj
    if out.n_adj and act_adj > 0:
        out.wape_adj = adj_err / act_adj
        out.bias_adj = adj_signed / act_adj
    out.days = [{"day": s.day, "fc": s.fc, "act": s.act, "adj": adj_by_day.get(s.day), "lim_n": s.lim_n} for s in recent]
    return out


# --- Abregelung -------------------------------------------------------------
LIM_PLATEAU = 0.05        # Fenster bis 5 % unter dem Höchstwert gelten als „an der Grenze“
LIM_MIN_RUN = 3           # so viele Fenster hintereinander ohne weiteren Hinweis (1,5 Stunden)
LIM_MIN_RUN_EVIDENCE = 2  # mit Hinweis (Batterie voll) genügen zwei Fenster
LIM_FC_OVER = 1.12        # die Prognose muss mindestens so viel höher liegen als die Erzeugung
LIM_MIN_LEVEL = 0.4       # die Grenze muss mindestens 40 % der höchsten Prognose-Leistung betragen
LIM_RATIO_SPREAD = 1.10   # Plateau: der Abstand zur Prognose muss in der Phase wachsen (Prognose steigt, Erzeugung nicht)
LIM_MIN_KWH = 0.2         # darunter ist es Dämmerung oder Ausfall, keine Abregelung


def limited_slots(fc: list[float], act: list[float], evidence: list[int] | None = None) -> list[bool]:
    """Zeitfenster, in denen die Anlage sehr wahrscheinlich abgeregelt war (Einspeisegrenze, volle Batterie).

    Merkmal: Die Erzeugung bleibt über mehrere Fenster auf gleicher Höhe (Plateau), während die Prognose
    deutlich darüber liegt und im Plateau noch steigt oder fällt. Wolken sehen anders aus (unruhig oder auf niedrigem Niveau). Ein Hinweis
    „Batterie war voll“ senkt die nötige Länge. Das ist eine Näherung, kein Messwert.
    """
    n = min(len(fc), len(act))
    out = [False] * n
    if n == 0:
        return out
    fc_peak = max(fc[:n])
    if fc_peak <= 0:
        return out
    ev = evidence or [0] * n
    for min_run in (LIM_MIN_RUN, LIM_MIN_RUN_EVIDENCE):
        ranked = sorted(act[:n], reverse=True)
        if len(ranked) < min_run:
            continue
        cap = ranked[min_run - 1]
        if cap < LIM_MIN_KWH or cap < LIM_MIN_LEVEL * fc_peak:
            continue
        cand = [act[i] >= (1 - LIM_PLATEAU) * cap and act[i] <= cap * (1 + LIM_PLATEAU * 2) and fc[i] >= act[i] * LIM_FC_OVER for i in range(n)]
        i = 0
        while i < n:
            if not cand[i]:
                i += 1
                continue
            j = i
            while j < n and cand[j]:
                j += 1
            has_ev = any(ev[k] for k in range(i, j) if k < len(ev))
            ratios = [fc[k] / act[k] for k in range(i, j) if act[k] > 0]
            # Gleichmäßig zu hohe Prognose (Wolken, Dunst) hat überall dasselbe Verhältnis, eine Grenze nicht.
            grows = bool(ratios) and max(ratios) / min(ratios) >= LIM_RATIO_SPREAD
            if j - i >= min_run and grows and (min_run == LIM_MIN_RUN or has_ev):
                for k in range(i, j):
                    out[k] = True
            i = j
    return out


# --- Nachführung aus der aktuellen Stunde -----------------------------------
NOW_MIN_MINUTES = 15      # davor zählt noch die abgelaufene Stunde
NOW_FULL_MINUTES = 45     # ab so vielen Minuten der Stunde wirkt die Abweichung voll
NOW_STRENGTH = 0.8        # Anteil der Abweichung, der höchstens übernommen wird
NOW_HALF_LIFE = 2.0       # Stunden, nach denen sich die Wirkung halbiert
NOW_CLAMP = (0.3, 1.7)    # Grenzen für Erzeugung geteilt durch Prognose
NOW_MIN_KWH = 0.1         # kleinere Erwartung: zu unsicher (Dämmerung)


@dataclass
class Intraday:
    hour: int                       # verglichene Stunde (0 bis 23)
    minutes: int                    # davon verglichene Minuten
    actual: float                   # erzeugt, kWh
    expected: float                 # erwartet, kWh
    slot: int                       # ab diesem Fenster wird nachgeführt
    values: list[float | None]      # nachgeführte Prognose je Fenster (kWh), davor None
    cum: list[float | None]         # Tageserzeugung bis zum Fensterende (kWh), davor None
    remaining: float                # ab jetzt noch erwartet, kWh
    total: float                    # erzeugt plus noch erwartet, kWh


def intraday(adj: list[float], act_cum: list[float | None], minute_of_day: float,
             limited: list[bool] | None = None) -> Intraday | None:
    """Abweichung der aktuellen Stunde auf den Rest des Tages übertragen.

    ``adj`` ist die angepasste Prognose je Fenster, ``act_cum`` der Tageszähler am Ende jedes Fensters (das
    laufende Fenster: letzter Stand). Fehlen Werte, gibt es keine Nachführung. Die Wirkung nimmt mit dem
    Abstand zur aktuellen Uhrzeit ab, weil eine einzelne Wolke nichts über den Abend sagt.
    """
    if len(adj) != SLOTS or len(act_cum) != SLOTS:
        return None
    cur = min(SLOTS - 1, int(minute_of_day // 30))
    hour, elapsed = int(minute_of_day // 60), int(minute_of_day % 60)
    if elapsed >= NOW_MIN_MINUTES:
        end = cur
        if act_cum[end] is None and elapsed % 30 < 2:   # Fenster gerade begonnen, noch kein Stand
            end, elapsed = cur - 1, 30
        confidence = min(1.0, elapsed / NOW_FULL_MINUTES)
    else:
        hour, elapsed = hour - 1, 60
        end = hour * 2 + 1
        confidence = NOW_MIN_MINUTES / NOW_FULL_MINUTES
    first = hour * 2
    if first < 1 or end < first or act_cum[end] is None or act_cum[first - 1] is None:
        return None
    actual = max(0.0, act_cum[end] - act_cum[first - 1])
    expected = adj[first] * min(1.0, elapsed / 30) + adj[first + 1] * max(0.0, (elapsed - 30) / 30)
    if expected < NOW_MIN_KWH:
        return None
    if limited and actual < expected and any(limited[first : first + 2]):
        return None   # abgeregelt: das liegt nicht am Wetter
    ratio = _clip(actual / expected, NOW_CLAMP)

    now_cum = next((v for v in reversed(act_cum[: cur + 1]) if v is not None), 0.0)
    frac = 1.0 - (minute_of_day % 30) / 30
    values: list[float | None] = [None] * SLOTS
    cum: list[float | None] = [None] * SLOTS
    total = now_cum
    for i in range(cur, SLOTS):
        ahead = max(0.0, ((i + 0.5) * 30 - minute_of_day) / 60)
        weight = NOW_STRENGTH * confidence * 0.5 ** (ahead / NOW_HALF_LIFE)
        values[i] = adj[i] * (1.0 + (ratio - 1.0) * weight)
        total += values[i] * (frac if i == cur else 1.0)
        cum[i] = total
    return Intraday(hour, elapsed, actual, expected, cur, values, cum, total - now_cum, total)

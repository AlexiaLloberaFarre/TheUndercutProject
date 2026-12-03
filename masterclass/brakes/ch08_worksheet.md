# Worksheet — Chapter 8 · 2026: the rear axle becomes a power plant

**Time: 5 minutes · Pen and paper · Answers at the bottom — cover them first.**

The three ideas: **THE LIMITS · THE ENERGY · THE CONSEQUENCES**

---

### Q1 — The energy test, final chicane (2 min)

*Brembo data, Montréal 2022, Turn 13 (final chicane): **329 → 142 km/h in 1.88 s**. Assume a 2026 car at **770 kg**.*

a) Convert both speeds to m/s (÷ 3.6): ______ m/s → ______ m/s
b) Kinetic energy lost, ½ × m × (v₁² − v₂²): ______ MJ
c) Maximum the ERS-K could harvest at 350 kW for the whole 1.88 s: ______ MJ
d) What share of the stop is that? ______ %

### Q2 — How many stops? (1 min)

a) At the energy in Q1(c) per stop, how many stops like that would it take to reach the **8.5 MJ** Recharge limit? ______
b) Montréal has **7** braking zones a lap. What does your answer tell you about where the rest of the lap's harvest must come from? ______

### Q3 — Match the number to the rule (1 min)

| Number | Rule | Your match |
|---|---|---|
| 350 kW | A · C5.2.9 state-of-charge window | |
| 8.5 MJ | B · C5.2.11 MGU-K torque | |
| 4 MJ | C · C5.2.7 ERS-K power | |
| 500 Nm | D · C11.1.1 rear brakes without the PU | |
| 2,500 Nm | E · C5.2.10 Recharge per lap | |

### Q4 — The taper (1 min)

Without Overtake, ERS-K propulsion power below 340 km/h is limited to **P (kW) = 1800 − 5 × speed (km/h)**, and never more than 350 kW. (C5.2.8)

a) At 300 km/h: ______ kW   b) At 340 km/h: ______ kW   c) Up to what speed is the full 350 kW available? ______ km/h

### One line to keep

"The brakes are the ______. The motor is the ______."

---

## Answers

**Q1.**
a) 329 ÷ 3.6 = **91.4 m/s** → 142 ÷ 3.6 = **39.4 m/s**.
b) ½ × 770 × (91.4² − 39.4²) = 385 × (8,354 − 1,552) ≈ **2.62 MJ**.
c) 350 kW × 1.88 s = **0.66 MJ**.
d) 0.66 ÷ 2.62 ≈ **25 %** — the same quarter as Turn 1. The friction brakes, drag and engine braking take the rest.

**Q2.**
a) 8.5 ÷ 0.66 ≈ **13 stops**.
b) Seven zones can't get there even if every one were as big as T13. The rest must come from **partial load** — harvesting when the driver isn't at full throttle — exactly the wording of C5.2.10(i). Where the FIA calculates that braking plus partial load can't reach 8.5 MJ, the limit for that event can be lowered to 7 MJ.

**Q3.** 350 kW → **C** · 8.5 MJ → **E** · 4 MJ → **A** · 500 Nm → **B** · 2,500 Nm → **D**.

**Q4.**
a) 1800 − 5 × 300 = **300 kW**.
b) 1800 − 5 × 340 = **100 kW** (from 340 to 345 km/h it falls to zero).
c) 1800 − 5v = 350 → v = **290 km/h**.

**One line:** "The brakes are the **constant**. The motor is the **variable**."

*Assumptions: 770 kg (724 kg minimum + tyres, rounded); 2022 braking times applied to a 2026 car; full 350 kW harvest for the whole zone is an upper bound. Sources: Brembo Montréal 2022 data as reproduced in the reference book; FIA 2026 Section C Issue 21 (C5.2.7–C5.2.11, C11.1.1).*

# Worksheet — Chapter 7 · Brake-by-wire

**Time: 5 minutes · Pen and paper · Answers at the bottom — cover them first.**

The three ideas: **WHY · HOW · LEASH**

---

### Q1 — Blending (2 min)

*Illustrative numbers, measured at the rear wheels (not real team data).*

At one instant in a braking zone, the driver's pedal asks for a total rear-axle braking torque of **3,000 Nm**. Engine braking provides **300 Nm**. The MGU-K is harvesting and provides **1,200 Nm**.

a) How much braking torque must the rear friction brakes add? ______ Nm (axle) → ______ Nm per wheel
b) Two corners later the battery is full and harvesting stops. Same pedal request, same engine braking. Friction torque needed now? ______ Nm (axle)
c) By what factor did the friction brakes' job change between (a) and (b)? ______

### Q2 — The 1.2 rule (1.5 min)

The driver is generating **80 bar** at the rear master cylinder. (C11.6(b))

a) Maximum pressure the powered rear system may apply at that moment: ______ bar
b) The system wants **100 bar**. Legal? ______ Why? ______

### Q3 — Put the steps in order (1.5 min)

Number them 1–5.

| Step | Order |
|---|---|
| The valve sets the rear caliper pressure for the difference | |
| The driver presses the pedal | |
| The FIA Standard ECU estimates engine + MGU-K braking torque | |
| A sensor reads the rear master-cylinder pressure | |
| The control electronics subtract engine + MGU-K torque from the request | |

Bonus: if a vital electronic element fails, what brakes the rear wheels? ______

### One line to keep

"Brake-by-wire decides ______ does the rear braking — not ______."

---

## Answers

**Q1.**
a) 3,000 − 300 − 1,200 = **1,500 Nm** at the axle → **750 Nm per wheel**.
b) 3,000 − 300 = **2,700 Nm**.
c) 2,700 ÷ 1,500 = **1.8×** — almost double, in two corners. This is why the driver can't do it with the balance switch alone.

**Q2.**
a) 1.2 × 80 = **96 bar**.
b) **No.** 100 bar > 96 bar — the system may never exceed 1.2 × the driver's concurrent rear master-cylinder pressure.

**Q3.** 1 driver presses the pedal · 2 sensor reads rear MC pressure · 3 ECU estimates engine + MGU-K torque · 4 subtracts from the request · 5 valve sets the rear caliper pressure.
Bonus: the **hydraulic fail-safe** — the pedal-driven rear master cylinder feeds the rear calipers directly (C11.6(a)); the rear brakes alone must be able to make ≥ 2,500 Nm per wheel at ≤ 150 bar (C11.1.1).

**One line:** "…decides **who** does the rear braking — not **how much**."

*Sources: reference book Ch. 6 pp.162–165; FIA 2026 Section C Issue 21 (C11.1.1, C11.6, C8.2.1).*

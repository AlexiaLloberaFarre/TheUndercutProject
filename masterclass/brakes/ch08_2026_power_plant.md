# Chapter 8 — 2026: the rear axle becomes a power plant

**Part II · The components** · Target length: 14–16 min (≈1,850 spoken words + demos and board work)

> **Chapter promise:** by the end, the viewer can state the 2026 energy-recovery limits that touch the brakes, estimate how much of a real braking zone the motor can actually capture, and explain why a stronger motor makes the friction brakes' job **more variable, not smaller** — using three ideas: **THE LIMITS · THE ENERGY · THE CONSEQUENCES.**

**Board prep (draw before rolling):** on the left, a "rule card" frame with five empty lines. In the middle, a speed-vs-time sketch of one braking zone (311 → 159 km/h). On the right, a battery outline with a "4 MJ window" bracket.

---

## Beat 0 — Cold open (0:00–0:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Even at full power, / the motor on the rear axle captures only about a QUARTER / of the energy in one of Montréal's biggest stops. // The brakes still take the rest. | Clip lifted from Item 2. ↓ on "the rest". SCREEN: "≈ 25 %". |

## Beat 1 — Hook (0:15–0:45)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Eight-point-five megajoules. / That's the most a 2026 F1 car may recharge in one lap. | SCREEN: "Recharge ≤ 8.5 MJ per lap (C5.2.10)". |
| The whole car at three hundred and eleven kilometres an hour / carries about two-point-nine megajoules of kinetic energy. / So every lap, the rules let you harvest / almost THREE TIMES the energy of the entire car at top speed. | BOARD: "½ × 770 × 86.4² ≈ 2.9 MJ → 8.5 ÷ 2.9 ≈ 3". ↓ on "three times". |

## Beat 2 — Three whys (0:45–1:45)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Why does this matter for brakes? / Because every joule the motor harvests under braking / is a joule the friction brakes DON'T turn into heat. / And every time the motor stops harvesting, / the friction brakes have to take it all back. | HANDS: two hands passing a ball back and forth. |
| Why now? / Because 2026 changed the balance completely. / The motor on the rear axle went from a hundred and twenty kilowatts in 2014 / to three hundred and fifty. / And 2027 already raises it again. | SCREEN: "2014: 120 kW → 2026: 350 kW (C5.2.7) → 2027: 375 kW". |
| Why listen to me? / *I work in F1 as a controls engineer.* / [YOUR STORY — 15 s: one true, non-confidential observation on how energy management changed the way engineers think about braking.] | *Italics* register. ↓ |

## Beat 3 — Promise and count (1:45–2:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Three ideas. | Three fingers. |
| **The limits**: the five numbers in the rules. / **The energy**: how much of a real stop the motor can catch. / **The consequences**: what it all means for the friction brakes. | BOARD: label the three zones of the board. |
| By the end, / you'll be able to do the energy maths on a napkin — / and know where it stops being reliable. | ↓ |

## Beat 4 — Define the terms (2:15–3:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Four terms. | PACE+ |
| **ERS-K.** The kinetic energy-recovery system: the MGU-K motor-generator and its control electronics. / Under braking, it's a generator. / Under acceleration, a motor. | BOARD: green double arrow. |
| **Recharge.** / The rules' word for harvesting energy with the ERS-K to raise the battery's state of charge. | SCREEN: "Recharge = harvesting via ERS-K to increase state of charge". |
| **Megajoule.** / A million joules. / One megajoule is roughly the kinetic energy of a family car at a hundred and fifty kilometres an hour. | SCREEN: "1 MJ ≈ ½ × 1,150 kg × (41.7 m/s)²". |
| **Kilowatt.** / Energy per second. / Three hundred and fifty kilowatts for one second / is nought-point-three-five megajoules. | BOARD: "E = P × t". ↓ |

## Beat 5 — Kill the zombie (3:15–4:00)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| One belief first. / *"With a 350-kilowatt motor, the friction brakes barely matter any more."* | SCREEN: claim. |
| Park that. / We're going to test it with numbers — / and you'll see why it's wrong. / For now, remember one rule from chapter seven: / the rear friction brakes must be able to stop the car's rear wheels — 2,500 newton-metres each — / with NO help from the power unit. | SCREEN: "C11.1.1 — ≥ 2,500 Nm per rear wheel at ≤ 150 barG without PU/MGU-K". ↓ |

## Beat 6 — The three ideas

### Item 1 — THE LIMITS (4:00–6:45)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number one: / **the limits.** / Five numbers. | BOARD: tick LIMITS; fill the rule card line by line. |
| One: / power. / The ERS-K may not exceed three hundred and fifty kilowatts. | Card line 1: "C5.2.7 — ERS-K ≤ 350 kW". |
| Two: / energy per lap. / Recharge may not exceed eight-point-five megajoules a lap. / At circuits where the FIA calculates that braking and partial-load harvesting can't reach that, / the limit can drop to seven. / In qualifying it may be reduced further, to no less than four — / and the sporting rules cap how often: / at most twelve events a season, / no more than four of them below five megajoules. | Card line 2: "C5.2.10 — ≤ 8.5 MJ/lap · may be 7 MJ · quali ≥ 4 MJ · B7.2.1(c): ≤ 12 events, ≤ 4 below 5 MJ". |
| Three: / the battery window. / The difference between the highest and lowest state of charge / may not exceed four megajoules at any time on track. / So you can't simply store a whole lap's harvest. / You harvest, / you deploy, / you harvest again. | Card line 3: "C5.2.9 — state-of-charge window ≤ 4 MJ". BOARD: bracket on the battery. |
| Four: / torque. / The MGU-K's mechanical torque may not exceed five hundred newton-metres, / referenced to crankshaft speed. | Card line 4: "C5.2.11 — MGU-K ≤ 500 Nm". |
| A footnote on number one. / Three hundred and fifty kilowatts is the HARVEST ceiling — and the ceiling for driving the car at lower speeds. / But for PROPULSION, the rules taper it with speed. / Full power only up to two hundred and ninety kilometres an hour. / At three hundred: three hundred kilowatts. / At three-forty: one hundred. / At three-forty-five: zero. / So the car can't spend its energy at the very end of the straight — / which is exactly where it starts to brake and harvest again. | BOARD: falling line "P = 1800 − 5 × v" from 350 kW at 290 km/h to 0 at 345 km/h. SCREEN: "C5.2.8". |
| And at a standing start, / the MGU-K may only be used once the car reaches fifty kilometres an hour. | SCREEN: "C5.2.12 — standing start: MGU-K from 50 km/h". |
| Five: / the calendar. / At least four weeks before each event, / the FIA tells every team the limits for THAT event — / including the maximum Recharge per lap. | Card line 5: "B7.2.1(b) — per-event limits published ≥ 4 weeks ahead". |
| And there's one more: / with "Overtake" — the 2026 name for the extra-energy mode — / up to half a megajoule more may be harvested in a lap. / Overtake is disabled when the safety car is deployed, / and in low-grip conditions. | SCREEN: "C5.2.10(iii) +0.5 MJ · B7.2.2(c)(d) Overtake disabled under SC and in Low Grip". |
| What's gone? / The MGU-H. / In 2026 the turbo's turbine is the ONLY permitted way of taking energy from the exhaust. / So all the electrical recovery now comes through the rear axle. | SCREEN: "C5.3.1(2) — turbine is the sole permitted means of extracting energy from the exhaust". ↓ |
| **Key take-out: 350 kilowatts, 8.5 megajoules a lap, a 4-megajoule battery window, 500 newton-metres — and every event can change the energy number.** | Amplify. |

### Item 2 — THE ENERGY (6:45–11:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number two: / **the energy.** / Let's test the zombie. | BOARD: tick ENERGY; point to the braking-zone sketch. |
| Montréal 2022, Turn 1. / Brembo's data: / three-eleven down to one-fifty-nine kilometres an hour, / in one-point-five-one seconds. | SCREEN: "Montréal 2022 T01: 311 → 159 km/h, 1.51 s (Brembo)". |
| Assume a 2026 car at seven hundred and seventy kilos — / the 724-kilo minimum plus tyres, rounded. / Kinetic energy lost: / about two-point-one megajoules. | BOARD: "½ × 770 × (86.4² − 44.2²) ≈ 2.1 MJ". |
| Now the motor. / Even if it harvested at the full three hundred and fifty kilowatts / for the whole one-and-a-half seconds: / nought-point-five-three megajoules. | BOARD: "350 kW × 1.51 s ≈ 0.53 MJ". |
| Let me show you the mistake people make. / *Wrong:* "Three hundred and fifty kilowatts — that's huge — the motor must do most of the stopping." / *Right:* look at the PEAK braking power in the same data. / Brembo's figure for this stop is nearly two-and-a-half THOUSAND kilowatts. / The motor's three-fifty is about a seventh of that peak. | Wrong → right. SCREEN: "Peak braking power T01 ≈ 2,491 kW (Brembo) vs ERS-K 350 kW". HANDS: one hand high, one hand low. |
| That's about a quarter. // The other three quarters? / Aero drag, / engine braking, / and the friction brakes. / The friction brakes are still doing the heavy lifting. | ↓ · PACE− |
| But is it ALWAYS a quarter? / Let's walk more of the lap, stop by stop. / Same car, same assumptions, same Brembo card. / Turn eight: / three-nineteen down to one-twenty-eight. / About two-and-a-half megajoules in. / Two seconds at three-fifty: / nought-point-seven for the motor. / Again, roughly a quarter. | BOARD: start a table "Zone · v in → out · KE lost · motor max (350 kW × t)". Row: "T08: 319 → 128 km/h, 1.98 s · 2.5 MJ · 0.7 MJ". |
| The hairpin, Turn ten. / Two-eighty-four down to sixty-three. / About two-point-three megajoules. / But this stop is LONG — / nearly two-and-a-half seconds. / So the motor could take up to nought-point-nine. / Closer to forty per cent. / Longer stops give the motor more time. | Row: "T10: 284 → 63 km/h, 2.47 s · 2.3 MJ · 0.9 MJ (≈ 38 %)". |
| Now Turn two. / One-fifty-five down to seventy-three. / A slow corner. / Only about half a megajoule to remove. / And in one-point-six seconds, the motor could take — / about the same. // What does that tell you? | Row: "T02: 155 → 73 km/h, 1.63 s · 0.56 MJ · 0.57 MJ". ↑ on "What does that tell you?" Pause two beats. |
| Old thought: / *"The motor takes a fixed share of the braking."* / New thought: / **the share changes with every stop.** / A quarter in the big ones. / On paper, almost everything in the small ones — / Brembo's peak power for Turn two is under six hundred kilowatts, / not two-and-a-half thousand. / And that swing, corner after corner, / is exactly what brake-by-wire has to blend. | SCREEN: "Old thought / New thought". SCREEN: "T02 peak ≈ 584 kW vs T01 ≈ 2,491 kW (Brembo 2022)". ↓ on "blend". |
| Now the whole lap. / In 2022, Montréal had seven braking zones / adding up to about thirteen seconds of braking. / Thirteen seconds at three-fifty kilowatts: / about four-and-a-half megajoules. | BOARD: "Σ braking ≈ 13.0 s × 350 kW ≈ 4.6 MJ". |
| But the limit is eight-point-five. / So where does the rest come from? // The rule itself tells you: / the FIA sets the limit from the energy available / "under braking AND in partial load". / Partial load: / harvesting when the driver isn't at full throttle. | SCREEN: "C5.2.10(i) — '…harvested per lap attributable under braking and in partial load…'". ↑ on "where does the rest come from?" |
| And turn it around. / Add up all seven stops, / and the car sheds about thirteen-and-a-half megajoules of kinetic energy every lap. / The motor's ceiling under braking: / about four-and-a-half. / A third, at best. / So where do the other nine go? // Drag, / engine braking, / and the friction brakes. | BOARD: "Σ KE lost, 7 zones ≈ 13.6 MJ · motor ≤ 4.6 MJ (≈ ⅓)". ↑ on "where do the other nine go?" ↓ on "friction brakes". |
| Damaging admission: / this is a napkin estimate. / I used 2022 braking times and an assumed mass. / 2026 cars brake differently, / and the FIA's own vehicle assumptions — in its document DOC-034 — / are what set each event's limit. / But the ORDER of magnitude is solid: / the motor is a partner to the brakes, / not a replacement. | Admit the limits of the model. SCREEN: "Assumptions: 770 kg · 2022 times · full power for the whole zone". |
| **Key take-out: even at 350 kilowatts, the motor catches only a fraction of a big stop. The friction brakes still convert most of it to heat.** | Amplify. |

### Item 3 — THE CONSEQUENCES (11:15–13:30)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number three: / **the consequences** for the brakes. | BOARD: tick CONSEQUENCES. |
| Let's play doctor. / *"The brake balance feels different in the same corner, from one lap to the next."* // Where do you look? | Be the doctor: symptom first. Pause. |
| At the energy. / Was the lap's Recharge limit already reached? / Is the battery at the top of its four-megajoule window? / If the motor harvests less, / brake-by-wire must make up the difference with friction — / and any error in that blend / is felt as a change in balance. | SCREEN: "Check: Recharge used this lap · state of charge · BBW blend". |
| Consequence one: / the rear friction brakes see a WIDER range of work. / Sometimes the motor takes a big share. / Sometimes — behind the safety car, or with a full battery — / it takes almost none. / The brakes must be designed for the worst case. / That's exactly why the 2,500-newton-metre rule exists. | BOARD: a wide red bar labelled "rear friction work: min ↔ max". |
| Consequence two: / heat. / Remember chapter six: / when the motor stops helping, the rear brakes overheat. / A bigger motor makes the difference between "helping" and "not helping" bigger. | |
| And the third partner — engine braking. / The rules set a floor on how negative the engine's torque map can go: / at any engine speed, the minimum torque must stay above a defined curve. / So the engine's share is limited too. / Three partners — / engine, / motor, / friction — / and only ONE of them is guaranteed to be there every time. | SCREEN: "C5.12.3 — min torque > −0.0027 × rpm − 30 Nm". BOARD: three arrows, circle the red one. ↓ on "only ONE". |
| Consequence three: / money and rules. / The ERS is part of the power unit. / Power-unit supply costs sit outside a team's cost cap up to the regulated maximum price, / and the hardware is governed by the power-unit manufacturers' financial rules. / The brakes — / discs, pads, calipers, brake-by-wire — / sit INSIDE the team's cost cap. | SCREEN: "Section D — D5.1.1(n) PU supply perimeter excluded up to max price (€22 m, Section A) · brakes not excluded · Section E for PU manufacturers". |
| And 2027 moves again: / ERS-K power to three hundred and seventy-five kilowatts, / the battery window to four-and-a-half megajoules, / and a new ten-megajoule Recharge limit on formation laps, safety-car laps and qualifying out-laps. | SCREEN: "2027 — C5.2.7 375 kW · C5.2.9 4.5 MJ · C5.2.10(b) 10 MJ on recon/formation/SC laps, quali out-laps & slow laps". |
| **Key take-out: a stronger motor doesn't make the brakes' job smaller. It makes it more VARIABLE.** | Amplify. |

## Beat 7 — Belief-breaker (13:30–14:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Back to the zombie. / *"With a 350-kilowatt motor, the friction brakes barely matter."* | ↑ |
| Why is it wrong? / One: in a big stop the motor catches about a quarter of the energy. / Two: the harvest is capped per lap, per event, and by a four-megajoule battery window. / Three: the rules demand the rear brakes work with NO power unit at all. | Count on fingers. |
| What's true? / **In 2026 the friction brakes are the constant. The motor is the variable.** / And the system that reconciles them, corner by corner, / is brake-by-wire. | ↓ |

## Beat 8 — Drill (14:15–15:00)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Pen. / Five minutes. / Your worksheet. | SCREEN: "Worksheet — Chapter 8 · 5 minutes". |
| One: / repeat the energy test for Montréal's final chicane. / Two: / how many stops like that, at full motor power, to reach eight-point-five megajoules? / Three: / match five numbers to five rules. // Write it down. | PACE− |

## Beat 9 — Amplify and re-hook (15:00–15:30)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| The line to keep: / **"The brakes are the constant. The motor is the variable."** / Once more. | Repeat slower. |
| That's the end of Part Two. / You now know every component — / what it is, how it works, why it's built that way. / In Part Three, we stop describing and start CALCULATING: / energy, power, deceleration — / and the g-g diagram that tells you how close a car is to its limit. / Chapter nine. | Re-hook into Part III. ↑ on "start CALCULATING". |

## Beat 10 — Recap and Now (15:30–16:00)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| The limits: 350 kilowatts, 8.5 megajoules a lap — 7 at some events — a 4-megajoule battery window, 500 newton-metres, set per event. / The energy: in a big stop the motor catches about a quarter; the rest of the lap's harvest needs partial load. / The consequences: more variable work and heat for the rear brakes, inside the cost cap, with 2027 pushing further. | One breath. BOARD: complete. |
| Your one action: / 2027 allows ten megajoules of Recharge on safety-car laps. / Go back to chapter six's safety-car problem / and write one sentence: / could that change the rear-brake temperatures — and why might it not? | ↓ · end on the face. |

---

## ⚖ Regulations box — Chapter 8

*Sources: FIA 2026 F1 Regulations, Section C Technical Issue 21 (19 Oct 2026); Section B Sporting Issue 09 (1 Oct 2026); Section D Financial (F1 Teams) Issue 08 (1 Oct 2026); Section A Issue 03. 2027: Section C Issue 04 (19 Oct 2026).*

| Topic | Article | What it says | Status |
|---|---|---|---|
| ERS-K power | C5.2.7 | Absolute electrical DC power of the ERS-K ≤ 350 kW. | **2027: 375 kW** |
| Propulsion taper | C5.2.8 | Without Overtake: P = 1800 − 5 × speed (km/h) below 340 km/h (i.e. full 350 kW up to 290 km/h), tapering to 0 at 345 km/h; with Overtake: P = 7100 − 20 × speed up to 355 km/h; sector and Low-Grip curves (FIA-F1-DOC-111). | Current · **2027 curves revised — check 2027 C5.2.8** |
| Battery window | C5.2.9 | Max − min state of charge ≤ 4 MJ on track. | **2027: 4.5 MJ** |
| Recharge | C5.2.10 | ≤ 8.5 MJ per lap; may be 7 MJ where braking + partial-load energy ≤ 7 MJ; quali/sprint-quali may be reduced to no less than 4 MJ; +0.5 MJ under B7.2 (Overtake); no limit behind the SC in Low Grip; fundamentals in FIA-F1-DOC-034. | **Changed in later 2026 issues** (reduced limit was 8 MJ; quali floor was 5 MJ) · **2027: adds 10 MJ limit on recon/formation/SC laps, quali out-laps and slow laps** |
| MGU-K torque | C5.2.11 | Mechanical torque ≤ 500 Nm, referenced to crankshaft speed. | Unchanged |
| Standing start | C5.2.12 | MGU-K may only be used once the car reaches 50 km/h (FIA-mandated exceptions). | Current |
| Exhaust energy | C5.3.1(2) | The turbocharger turbine is the sole permitted means of extracting energy from the exhaust (no MGU-H). | Current |
| Engine-braking map | C5.12.3 | Minimum torque in the driver torque-demand map must be a negative value greater than −0.0027 × rpm − 30 Nm. | Unchanged |
| Power reduction | C5.12.6 | Total reduction of driver maximum power demand ≤ 700 kW. | **Changed** (was 450 kW) · **2027: 725 kW** |
| Event limits | B7.2.1(b), (c), (d), (e) | FIA provides per-event limits ≥ 4 weeks before; quali reduction at ≤ 12 events, ≤ 4 below 5 MJ; provisional season document by 30 June; FIA may amend for safety. | Current |
| Overtake | B7.2.2(c), (d) | Disabled when the SC is deployed and in Low Grip conditions. | Current |
| Brakes without PU | C11.1.1 | Rear brakes ≥ 2,500 Nm per wheel at ≤ 150 barG without PU/MGU-K. | Unchanged |
| Cost cap | D5.1.1(n); Section A | Costs within the Power Unit Supply Perimeter excluded up to the maximum price (€22 m, indexed); brake components are not excluded. | Current |
| PU finances | Section E | Power-unit manufacturers' financial regulations govern ERS hardware development. | Current |

## Sources for this chapter

- Brembo braking data, Montréal 2022 (seven zones; T01 311 → 159 km/h in 1.51 s, peak 2,491 kW; T02 155 → 73 km/h in 1.63 s, peak 584 kW; T08 319 → 128 km/h in 1.98 s; T10 284 → 63 km/h in 2.47 s; total braking time ≈ 13.0 s; Σ kinetic energy over the seven zones ≈ 13.6 MJ at 770 kg — own calculation), as reproduced in the reference book.
- F1 technical reference, Ch. 6 "Brakes": rear calipers smaller due to MGU-K; rear overheating behind the SC; BBW blending.
- formula1-dictionary.net, "Brake by Wire" and "Brake Balance": 2009 KERS; 2014 ERS-K ≈ 161 bhp (120 kW) vs ≈ 80 bhp (60 kW); "double the power for five times longer".
- FIA 2026 F1 Regulations Sections A (Iss. 03), B (Iss. 09), C (Iss. 21), D (Iss. 08); 2027 Section C (Iss. 04).

**Assumptions stated on screen:** car mass ≈ 770 kg (724 kg minimum + tyres, rounded); 2022 braking times used for a 2026 car; full 350 kW harvest throughout the zone (an upper bound). 1 MJ family-car comparison: 1,150 kg at 150 km/h.

**Corrections applied:** none of the formula1-dictionary.net pages covers 2026 — their ERS figures (2009–2014) are labelled by year and never presented as current; the KERS "exasperated" (sic) braking phrase is not reused.

# Chapter 9 — The physics of stopping: energy, power, g-g

**Part III · Analysing performance** · Target length: 14–16 min (≈1,900 spoken words + demos and board work)

> **Chapter promise:** by the end, the viewer can take any braking zone — entry speed, exit speed, time — and calculate the energy, the average power and the deceleration, check whether the data is even possible, and place the stop on a g-g diagram. Three ideas: **ENERGY · POWER · ENVELOPE.**

**Board prep (draw before rolling):** left third — "KE = ½ m v²" in a box. Middle — "P = F × v". Right third — an empty g-g diagram: horizontal axis "lateral g" (−2 to +2), vertical axis "longitudinal g" (+1 at the top for accelerating, down to −5 for braking). Leave room under each for numbers.

---

## Beat 0 — Cold open (0:00–0:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| In one and a half seconds, / at the end of one straight in Montréal, / the brakes of an F1 car turn about TWO MILLION joules into heat. // Every lap. / Seventy laps. | Clip from Beat 6, Item 1. ↓ on "heat". SCREEN: "≈ 2.2 MJ in 1.51 s". |

## Beat 1 — Hook (0:15–0:40)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Brembo measured it. / Montréal, 2019. / Over a whole race, the brakes on ONE car dissipated two hundred and fifty-eight kilowatt-hours. | SCREEN: "Montréal 2019: 258 kWh per car per race (Brembo)". |
| Two hundred and fifty-eight kilowatt-hours. / Nine hundred and thirty MILLION joules. / Gone into four discs, / in about an hour and a half. | ↓ · PACE− · SCREEN: "258 kWh × 3.6 = 929 MJ". |
| Today you'll learn to calculate that number yourself, / from four values on a data card. | Hold up four fingers. |

## Beat 2 — Three whys (0:40–1:25)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Why does it matter? / Because in Part Two we built the parts. / Now we ask what they're up against. / Every design choice — the material, the cooling, the caliper — / is sized by energy and power. / Get those numbers wrong / and the brake is either too heavy / or it fails. | HANDS: two hands weighing on a scale. |
| Why now? / Because in 2026 the energy has a second destination. / The MGU-K may harvest up to eight-and-a-half megajoules every lap — / much of it under braking. / Which means the brake engineer and the energy engineer / are now arguing about the SAME joules. | SCREEN: "C5.2.10 — Recharge ≤ 8.5 MJ per lap (may be reduced to 7 MJ at some events)". |
| Why me? / *I work in F1 as a controls engineer.* / [YOUR STORY — 15 s: a moment when a quick hand calculation told you more than a dashboard. No team, no data.] | *Italics*. ↓ |

## Beat 3 — Promise and count (1:25–1:50)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Three ideas. / **ENERGY:** how much there is to get rid of. / **POWER:** how fast it has to go. / **ENVELOPE:** how close the car is to the limit while it does it. | BOARD: point to the three areas of the board. |
| By the end, / give me a Brembo data card / and I'll give you back the physics. / And so will you. | ↓ |

## Beat 4 — Define the terms (1:50–2:40)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| **Kinetic energy:** a half, times mass, times speed squared. / Speed in metres per second. / The answer in joules. | BOARD: "KE = ½ m v² [J] · v in m/s (km/h ÷ 3.6)". |
| **Power:** energy per second. / One watt is one joule every second. / A megawatt: a million joules every second. | BOARD: "1 W = 1 J/s · 1 MW = 10⁶ J/s". |
| **Deceleration:** change of speed divided by time. / Milliken writes it in g: / delta-V over g delta-t. | BOARD: "a = ΔV ÷ Δt · in g: ΔV ÷ (g Δt)". Source: Milliken RCVD p.8. |
| And one equation to catch liars: / **final speed squared equals initial speed squared, / minus two times deceleration times distance.** / We'll need it. | BOARD: "v² = u² − 2 a d". ↑ on "catch liars". |

## Beat 5 — Kill the zombie (2:40–3:25)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| A zombie, / in two parts. | ↓ |
| Part one: / *"Brakes slow the car by squeezing the disc."* / The squeezing is only the mechanism. / **Brakes are energy converters.** / They turn motion into heat. / Energy is never destroyed — only converted. / That's the first law of thermodynamics, / and every brake obeys it. | SCREEN: "Brakes = kinetic energy → heat (first law of thermodynamics)". |
| Part two: / you'll find this written online: / *"Kinetic energy equals mass times velocity squared."* / It's missing a half. / A factor of two, / in the most basic equation of the chapter. | SCREEN: "KE = m v² ✗ → KE = ½ m v² ✓". Source of the error: formula1-dictionary.net, "Braking Technique". |
| The lesson isn't "that website is bad." / It's this: / **check every number, every time — including mine.** | ↓ · calm. |

## Beat 6 — The three ideas

### Item 1 — ENERGY (3:25–6:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number one: / **ENERGY.** | BOARD: underline KE. |
| Montréal, 2022, turn one. / Brembo's data card: / three hundred and eleven kilometres an hour / down to one hundred and fifty-nine. / Ninety metres. / One-point-five-one seconds. / Peak deceleration: four-point-eight g. | SCREEN: "Montréal 2022 T01: 311 → 159 km/h · 90 m · 1.51 s · 4.8 g · 147 kg pedal · 2,491 kW (Brembo)". |
| Let's do it together. / Mass: I'll assume eight hundred kilos — car, driver and some fuel. / That's an assumption, / so I'll say it out loud. | BOARD: "m ≈ 800 kg (assumption)". |
| Three hundred and eleven kilometres an hour / is eighty-six-point-four metres per second. / One-fifty-nine is forty-four-point-two. | BOARD: "311 ÷ 3.6 = 86.4 m/s · 159 ÷ 3.6 = 44.2 m/s". PACE− |
| Energy before: / a half, times eight hundred, times eighty-six-point-four squared: / about three-point-zero megajoules. / Energy after: / about zero-point-eight. / Difference: / **about two-point-two megajoules.** / In one braking zone. | BOARD: "½·800·86.4² ≈ 2.99 MJ · ½·800·44.2² ≈ 0.78 MJ · ΔKE ≈ 2.2 MJ". ↓ |
| Now the cross-check. / The 2019 race total: two hundred and fifty-eight kilowatt-hours. / That's about nine hundred and thirty megajoules. / Seventy laps: about thirteen megajoules a lap. / Six big stops a lap: / about two-point-two megajoules each. | BOARD: "258 kWh × 3.6 = 929 MJ · ÷ 70 laps ≈ 13 MJ/lap · ÷ 6 stops ≈ 2.2 MJ". SCREEN: "Montréal 2019: 6 brakings/lap · 70 laps (Brembo)". |
| Two different years, / two different methods, / the same answer. / *That's* when you start to trust a number. | ↓ · small smile. |
| And the speed squared matters more than anything. / Double the speed, / FOUR times the energy. / That's why the first stop after the longest straight / is always the one that worries the brake engineer. | BOARD: "2 × v → 4 × KE". |
| Quick question for you. / The Montréal hairpin, 2019: / three hundred and one kilometres an hour down to sixty-five. / Split that speed loss into two equal halves. / Which half carries more energy? // Think about it. | ↑ · pause two beats. SCREEN: "Montréal 2019 T10: 301 → 65 km/h · 109 m · 2.64 s · 5.3 g (Brembo)". BOARD: "301 → 183 → 65 km/h". |
| Old thought: / *every kilometre an hour you lose costs the same.* / New thought: / the first half of the speed carries about TWO-THIRDS of the energy. / Three-oh-one down to one-eighty-three: / about one-point-eight megajoules. / One-eighty-three down to sixty-five: / about zero-point-nine. / Same speed lost. / Twice the energy at the top. | BOARD: "½·800·83.6² ≈ 2.80 MJ · ½·800·50.8² ≈ 1.03 MJ · ½·800·18.1² ≈ 0.13 MJ → top half 1.76 MJ · bottom half 0.90 MJ". ↓ |
| And it's why the slow corner isn't the scary one. / A stop from a hundred and fifty down to sixty / is barely half a megajoule. / What loads the brake is where you START, / not where you finish. | BOARD: "150 → 60 km/h: ½·800·(41.7² − 16.7²) ≈ 0.58 MJ". ↓ |
| **Key take-out: one big F1 stop is about two megajoules — and the square on the speed is why.** | Amplify. |

### Item 2 — POWER (6:15–9:00)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number two: / **POWER.** | BOARD: underline P = F × v. |
| Two-point-two megajoules / in one-point-five-one seconds. / Average power: / about one-point-five MEGAWATTS. | BOARD: "2.2 MJ ÷ 1.51 s ≈ 1.46 MW". |
| But Brembo's card says two thousand four hundred and ninety-one kilowatts. / Two-point-five megawatts. / So who's wrong? | ↑ · pause two beats. |
| Nobody. / Brembo quotes the PEAK. / I calculated the AVERAGE. / Power is force times speed. / At the start of the stop, the speed is highest / and the deceleration is near its peak. / So that's where power peaks. / As the car slows, / power falls. | BOARD: "P = F × v → peak at the START of braking". Sketch power vs time: high at the start, falling. |
| Let's estimate the peak. / Four-point-eight g, times eight hundred kilos: / about thirty-eight kilonewtons. / Times eighty-six metres per second: / about three-point-two megawatts. // That's MORE than Brembo's figure. / Why? | BOARD: "4.8 × 9.81 × 800 ≈ 37.7 kN · × 86.4 m/s ≈ 3.3 MW total". ↑ |
| Because the brakes aren't doing all of it. / Air drag is slowing the car too. / Milliken noted that F1 cars of the early nineties could decelerate at about two-thirds of a g / at a hundred and seventy miles an hour / with no brakes at all. / And the power unit is braking the rear: / engine braking, / and the MGU-K harvesting. | SCREEN: "Milliken RCVD p.396: drag alone ≈ ⅔ g at 170 mph (1990s F1 cars)". BOARD: three arrows from "3.3 MW": BRAKES · DRAG · POWER UNIT. |
| Drag at eighty-six metres per second, / plus the harvesting, / takes several hundred kilowatts. / What's left for the discs / lands right around two-and-a-half megawatts. / That's Brembo's number. | BOARD: "≈ 3.3 MW − drag (~0.6 MW est.) − MGU-K (~0.1 MW, 2022) ≈ 2.5 MW". SCREEN: "2014–2025 MGU-K ≈ 120 kW (161 bhp, formula1-dictionary.net)". |
| Damaging admission: / my drag figure is scaled from a car thirty years old, / and my mass is an assumption. / This is an estimate, / not a measurement. / But an estimate that lands within a few percent of the measurement / tells you your physics is right. | Admit the limits. ↓ |
| And in 2026, / the MGU-K can harvest up to three hundred and fifty kilowatts, / and up to eight-and-a-half megajoules per lap. / Compare that with the thirteen megajoules a lap the brakes handled in Montréal in 2019. / A big share of what used to become heat / can now become charge. | SCREEN: "C5.2.7: ERS-K ≤ 350 kW · C5.2.10: Recharge ≤ 8.5 MJ/lap · Montréal 2019 brakes ≈ 13 MJ/lap (different cars — illustrative)". |
| So does the brake get an easier life? / Partly. / The MGU-K only works on the rear axle — / the front discs get no help at all. / And once the lap's recharge limit is reached, / the rear discs take everything again. / That's why the rules still demand / that the rear hydraulic brakes can stop the car on their own. | ↑ on "easier life". SCREEN: "C11.1.1: rear brakes ≥ 2,500 Nm per wheel at ≤ 150 barG without the PU or MGU-K". |
| **Key take-out: power is force times speed — so the hardest moment for a brake is the very first tenth of a second.** | Amplify. |

### Item 3 — ENVELOPE (9:00–12:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number three: / **ENVELOPE.** | BOARD: turn to the g-g diagram. |
| Peter Wright, of Team Lotus, said it best: / *"Driving a car as fast as possible is all about maintaining the highest possible acceleration level in the appropriate direction."* | SCREEN quote card. Source: Milliken RCVD p.3 (epigraph). |
| Milliken turned that into a principle: / on a circuit, the speed should NEVER be constant — / unless the car is at top speed / or there's a reason like traffic or safety. / You're always accelerating, / braking, / or turning. / Usually two at once. | SCREEN: "Milliken RCVD p.4: velocity should never be constant…". |
| So plot it. / Lateral g across. / Longitudinal g up and down. / Every moment of the lap is one dot. | BOARD: draw a few dots. |
| Milliken shows one from 1977: / three world-class drivers, / the same Grand Prix car, / the same part of Paul Ricard. / Look at their dots. / Each driver has a style. / One leans on the brakes. / One on cornering. / One on combining the two. | SCREEN: three small dot clouds side by side, labelled Driver A · B · C (own drawing after Fig. 1.5 a–c). Source: Milliken RCVD p.8. |
| And yet all three spent most of the time at the limit. / So — three different styles. / Why do the clouds end in the same place? // ... / Because the limit isn't the driver's. / It's the CAR's. / Draw one line around all three clouds / and you have the car's potential: / about one g accelerating, / about two g sideways, / and, braking, / out to roughly one-and-a-half to two g. | ↑ on the question · pause two beats · ↓. BOARD: one solid line around all the dots. Source: Milliken RCVD pp.8–10, Fig. 1.5(d) (values read from the plot). |
| And the job, in Milliken's words: / *"spending as much time as possible / as close as possible / to the potential vehicle g-g boundary."* | ↓ · PACE− |
| Then he adds a warning: / that boundary is always changing. / The braking and turning sides depend mainly on grip — / the road surface, / the banking, / the gradient, / the speed, / the tyre, / the aerodynamics. / And every major innovation in race-car design / has pushed the boundary outwards. / His most dramatic example? / Downforce. | SCREEN: "The g-g boundary is always changing — braking and turning sides depend mainly on grip (Milliken RCVD p.9, footnote 4) · Every major innovation extends it — e.g. downforce (p.11)". |
| Now the modern car. / The braking edge has moved / from two g / to around five. / Even in 1995, Milliken wrote that ground-effect cars could brake at over five g. / Montréal 2019: the hairpin hit five-point-three. / Why so much further than 1977? / Downforce. | BOARD: extend the bottom of the envelope to −5 g. SCREEN: "Milliken RCVD p.396: ground-effect cars > 5 g · Montréal 2019 T10: 5.3 g (Brembo)". |
| And downforce grows with the SQUARE of speed. / At a hundred kilometres an hour / you have one-ninth of the downforce you have at three hundred. / So the envelope isn't one shape — / it SHRINKS as the car slows. / Maximum braking g is available at the start of the stop, / and it fades as the speed bleeds away. | BOARD: three nested envelopes labelled 300, 200, 100 km/h. "Downforce ∝ v² → (100/300)² = 1/9". |
| That's why braking is a big part of the lap. / In Montréal in 2019, / the brakes were working for twelve-point-seven seconds a lap — / eighteen percent of the race. / The car braked six times a lap there. / Melbourne: eight. / Monaco and Baku: eleven. / Singapore: fifteen. | SCREEN bar chart: "Brakings per lap — Montréal 6 · Melbourne 8 · Monaco 11 · Baku 11 · Singapore 15 (Brembo 2019)". |
| [YOUR STORY — 20 s, optional: the first time you saw a real g-g plot and what it taught you. No team, no data.] | *Italics*. |
| **Key take-out: the fastest driver isn't the one who brakes hardest. It's the one who stays closest to the edge of the envelope — while the envelope is shrinking.** | Amplify. |

## Beat 7 — Belief-breaker: check the data (12:15–13:35)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| What do people think? / *"If it's published, it's right."* | ↑ |
| Here's a figure you can find online: / Montréal's final chicane, / three hundred and twenty-two kilometres an hour / down to one hundred and forty-eight, / in one-point-six seconds, / in forty-nine metres. | SCREEN: the claim. Source: formula1-dictionary.net, "F1 Braking Systems" (c.2017). |
| Use the liar-catcher. / In one-point-six seconds, at an average of about sixty-five metres per second, / you travel about a HUNDRED metres. / Not forty-nine. / And to stop in forty-nine metres / you'd need an average of six-and-a-half g — / beyond what any F1 car averages over a stop. | BOARD: "avg v = (89.4 + 41.1) ÷ 2 ≈ 65 m/s × 1.6 s ≈ 104 m" · "a = (89.4² − 41.1²) ÷ (2 × 49) ≈ 64 m/s² ≈ 6.6 g ✗". |
| Now the honest part. / The liar-catcher assumes the deceleration is roughly steady. / It isn't — / it's highest at the start. / So let's be generous. / Pretend the car lost ALL that speed in the first instant / and spent the whole one-point-six seconds at one-forty-eight. / That's still sixty-six metres. / Even the impossible version doesn't fit in forty-nine. | BOARD: "Best case: 41.1 m/s × 1.6 s ≈ 66 m > 49 m ✗". Admit the limit, then close it. ↓ |
| Same website, another line: / *"three-and-a-half to four g — forty-four to forty-nine metres per second squared."* / Your turn: / divide by nine-point-eight-one. // Four-and-a-half to five g. / One sentence, / two numbers that disagree. | ↑ on "your turn". BOARD: "44.1 ÷ 9.81 = 4.5 g · 49 ÷ 9.81 = 5.0 g ≠ 3.5–4.0 g". Source: formula1-dictionary.net, "F1 Braking Systems". |
| What's true? / **Some published braking numbers are physically impossible.** / The proof? / Two lines of algebra. / An engineer who checks / is worth ten who repeat. | ↓ |

## Beat 8 — Drill (13:35–14:20)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Pen. / Five minutes. / One Brembo card. | SCREEN: "Worksheet — Chapter 9 · 5 minutes". |
| Montréal 2019, turn thirteen: / three hundred and thirty-eight down to one hundred and thirty-three, / in two-point-zero-nine seconds, / over a hundred and twenty-two metres. / Calculate the energy, / the average power, / the average deceleration in g. / Then check: is the distance possible? // Write it down. | PACE− |

## Beat 9 — Amplify and re-hook (14:20–14:50)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| The line to keep: / **"Energy tells you how much. Power tells you how fast. The envelope tells you how close."** | Repeat once, slower. |
| But all of this assumes the tyre can deliver four or five g. / Can it? / What happens in the tiny patch of rubber touching the road / when the brake asks for more than it can give? / That's chapter ten: / **the tyre is the real brake.** | Re-hook. ↑ |

## Beat 10 — Recap and Now (14:50–15:30)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Energy: a half m v squared — about two megajoules for a big F1 stop. / Power: force times speed — peaking in the first moment, shared between brakes, drag and the power unit. / Envelope: the g-g boundary — biggest at high speed, shrinking as the car slows. | One breath. BOARD: all three areas. |
| Your one action: / take any braking figure you find this week / — a car magazine, a website, a video — / and run the liar-catcher on it. / Speed squared, / distance, / deceleration. / Does it add up? | ↓ · end on the face. |

---

## ⚖ Regulations box — Chapter 9

*Source: FIA 2026 F1 Regulations, Section C Technical, Issue 21 (19 Oct 2026); Section B Sporting, Issue 09 (1 Oct 2026). 2027: Section C Issue 04 (19 Oct 2026).*

| Topic | Article | What it says | Status |
|---|---|---|---|
| Mass (sets the energy) | C4.1 | Minimum mass 724 kg plus the Nominal Tyre Mass (726 kg + tyres in Qualifying and Sprint Qualifying). | Unchanged in 2026 issues |
| Energy to the battery | C5.2.10 | Recharge (measured at the CU-K HV DC bus) ≤ 8.5 MJ per lap; may be reduced to 7 MJ at events where the FIA finds that no more than 7 MJ per lap is available under braking and partial load; further reduced (not below 4 MJ) in qualifying at some events; up to +0.5 MJ with Overtake (B7.2). No limit behind the safety car in Low Grip conditions. | **Changed during 2026** (Issue 11: reduction to 8 MJ, qualifying floor 5 MJ) |
| Harvest power | C5.2.7, C5.2.11 | ERS-K ≤ 350 kW; MGU-K torque ≤ 500 Nm. | **2027: ERS-K 375 kW** |
| Hydraulic brakes must cope alone | C11.1.1 | Rear brakes ≥ 2,500 Nm per wheel at ≤ 150 barG without the Power Unit or MGU-K. | Unchanged |
| Engine-braking floor | C5.12.3 | Minimum torque map for the engine braking (lower bound on negative torque). | Unchanged |
| Publication of limits | B7.2.1 | The FIA publishes each event's Recharge limits at least four weeks before the event. | Current |
| 2027 harvest on slow laps | 2027 C5.2.10b | A new 10 MJ Recharge allowance on reconnaissance, formation and safety-car laps and qualifying out-laps. | **New for 2027** |

## Sources for this chapter

- Milliken & Milliken, *Race Car Vehicle Dynamics* (SAE, 1995): Ch. 1 pp.3–11 (Peter Wright epigraph p.3; constant-velocity principle p.4; acceleration formulas and 80 mph / 500 ft = 0.85 g p.8; three drivers' different emphases p.8; g-g diagram, Paul Ricard 1977, Fig. 1.5 p.10; "as close as possible to the… g-g boundary" p.9; "boundary is always changing" footnote 4 p.9; every major innovation extends the boundary, e.g. downforce, p.11); §12.2 item 18 p.396 (drag alone ≈ ⅔ g at 170 mph; ground-effect cars over 5 g).
- Brembo data reproduced in the F1 technical reference, Ch. 6: Montréal 2019 (6 brakings/lap, 12.7 s = 18 %, 4.9 g average peak, 258 kWh per car per race, T13 338→133 km/h in 122 m / 2.09 s, T10 301→65 km/h in 109 m / 2.64 s / 5.3 g / 179 kg; brakings per lap at other circuits) and Montréal 2022 card (T01 311→159 km/h, 90 m, 1.51 s, 4.8 g, 147 kg, 2,491 kW).
- formula1-dictionary.net: "F1 Braking Systems" and "Braking Technique" (brakes as energy converters; first law; ERS harvest 161 bhp ≈ 120 kW from 2014; the erroneous KE formula and Montréal figures, used here as "check the data" examples).
- FIA 2026 F1 Regulations, Section C Issue 21, Section B Issue 09; 2027 Section C Issue 04.

**Assumptions stated on camera:** car mass 800 kg; drag contribution scaled from Milliken's 1990s figure. All results are estimates. The T10 "split the speed" and 150→60 km/h examples use the same 800 kg assumption.

**Corrections applied:** KE = ½ m v² (not m v²); "3.5–4.0 g (44.1–49 m/s²)" is inconsistent (44.1–49 m/s² is 4.5–5 g); the "322→148 km/h in 1.6 s and 49 m" Montréal figure is physically impossible; the claim of "over 2 g from drag alone at 300 km/h" is higher than other sources — not used.

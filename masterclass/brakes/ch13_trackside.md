# Chapter 13 — Trackside brake engineering

**Part IV · Driving and operating it** · Target length: 14–16 min (≈1,950 spoken words + demos and board work)

> **Chapter promise:** by the end, the viewer can read a circuit's braking data, choose a cooling approach for it, watch the right numbers during a session, and know exactly what the rules let them change — and when: **MEASURE · READ · MANAGE.**

**Board prep (draw before rolling):** left, a brake corner with three small sensor icons (thermometer, ruler, wheel). Centre, an empty "circuit card" grid with columns: corner · speed in → out · distance · time · g · pedal kg. Right, a thermometer from 0 to 1,100 °C with three bands to fill in: too cold · window · danger.

---

## Beat 0 — Cold open (0:00–0:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Behind the safety car, / the REAR brakes can get hotter / than they do at racing speed. // It sounds backwards. / It isn't. | Clip lifted from Beat 6, Item 3. ↓ on "It isn't". SCREEN: "Safety car → rear brake temperatures ↑". |

## Beat 1 — Hook (0:15–0:45)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| At Montréal in 2019, / Brembo calculated that each car turned about two hundred and fifty-eight kilowatt-hours / into braking heat / over one race. | SCREEN: "Montréal 2019: ≈ 258 kWh dissipated in braking per car per race (Brembo)". |
| Spread over seventy laps, / that's about thirteen megajoules every lap. / And the trackside brake engineer's job / is to make sure every one of those megajoules / goes where it should — / without cooking the brakes, / and without wasting a single gram of downforce on cooling you didn't need. | BOARD: "258 kWh × 3.6 = 929 MJ ÷ 70 laps ≈ 13 MJ/lap". ↓ |

## Beat 2 — Three whys (0:45–1:45)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Why does this matter? / Because brakes don't usually lose you a race by being slow. / They lose you a race by failing. / Fade, / a long pedal, / a disc wearing out three laps from the end. / Trackside, the job is prevention. | Calm. Count the three failures on fingers. |
| Why now? / Because the 2026 rules changed what you can touch. / Brake parts have no per-season allocation in the Sporting Regulations, / the brake drum's shape is prescribed, / and any device that heats the brakes is banned — / only driving the car may warm them. | SCREEN: "2026: no brake allocation in Section B Iss. 09 · C3.14.2 prescribed drum · C10.8.3(d) no heating devices (except driving the car)". |
| And why listen to me? / *Ten years trackside taught me one thing above all:* / [YOUR STORY — 20 s: one general lesson from your trackside years about watching brake temperatures or wear — no team, no data, no garage detail.] / *Today I work in F1 as a controls engineer.* | *Italics*. Trackside told as past experience. ↓ |

## Beat 3 — Promise and count (1:45–2:30)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Three jobs. | Three fingers. |
| **MEASURE.** / What the sensors tell you, live. / **READ.** / What the circuit is going to ask of the brakes — before you arrive. / **MANAGE.** / What you do during the weekend — / and what the rules let you change. | BOARD: label the three zones of the board. |
| Measure, read, manage. | ↓ |

## Beat 4 — Define the terms (2:30–3:30)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| **Temperature window:** the range where the friction material works. / For an F1 carbon disc, roughly three hundred and fifty / to a thousand degrees. | BOARD: shade 350–1,000 °C on the thermometer. |
| **Oxidation threshold:** around six hundred degrees, / carbon starts reacting with the oxygen in the air. / Above that, wear stops being linear — / it accelerates. | BOARD: mark 600 °C in orange. SCREEN: "Activation ≈ 600 °C (reference book p.167)". |
| **Brake effort:** Brembo's rating of how hard a circuit is on the brakes — / for example, MEDIUM or HARD. | SCREEN: "Hungaroring 2022: MEDIUM · Montréal 2022: HARD". |
| **Parc fermé:** the period, from qualifying to the race, / when the car's set-up is frozen / and only listed work is allowed. | SCREEN: "B3.5 + Appendix B2". ↓ |

## Beat 5 — Kill the zombie (3:30–4:30)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| *"When in doubt, add more cooling. Cooler brakes are safer brakes."* | SCREEN: the claim. |
| Three problems. / One: / carbon that runs too cold doesn't bite. / Below the window, / the driver gets that "brick" pedal from Chapter 1. | Count on fingers. |
| Two: / the air that cools the disc / also brings the OXYGEN that eats it. / More air isn't free. | HANDS: two palms — cool / burn. |
| Three: / bigger ducts cost drag / and disturb the airflow around the wheel. / Every square millimetre of scoop / is a square millimetre the aerodynamicists wanted. / And in 2026, the scoop opening is capped anyway: / fifteen thousand square millimetres at the front, ten thousand at the rear. | SCREEN: "C3.16 — scoop apertures ≤ 15,000 mm² front, ≤ 10,000 mm² rear · 2027: front 18,000 mm²". |
| **The right cooling isn't the most cooling. It's the LEAST cooling that keeps you in the window.** | Amplify. |

## Beat 6 — Three jobs

### Item 1 — MEASURE (4:30–7:00)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number one: / **MEASURE.** | BOARD: tick MEASURE. |
| Three sensors matter most at each corner. | Point to the three icons. |
| Temperature: / an infra-red sensor in the upright / reads the heat radiating from the disc. / It never touches it. | SCREEN: "IR disc temperature sensor, in the upright (reference book Ch. 6)". |
| Wear: / a sensor in the caliper — an LVDT, a linear variable differential transformer — / measures how far the pistons travel. / As the pads and disc wear, / the pistons travel further. / So stroke becomes thickness. | BOARD: piston with a ruler; "more stroke = less material". |
| Speed: / wheel-speed sensors — on cars around 2016, two per wheel, / in case one fails. / Compare wheel speed with car speed, / and you see lock-ups before the driver tells you. | SCREEN: "c.2016: signals gathered by a hub unit on the upright and sent over a single cable (formula1-dictionary.net) — current supplier arrangement not confirmed". |
| All of it goes live to the pit wall. / And here's what you watch: / not the peak temperature on one stop, / but the TREND. / A disc that ends each lap a little hotter than the last / is a disc heading for the oxidation threshold. | BOARD: a slowly rising line crossing 600 °C. |
| Why does that trend matter so much? / Because carbon wear is a vicious circle. / Hotter means faster oxidation. / Faster oxidation means less material. / Less material means less mass to absorb the heat — / so it runs hotter still. / You see the black dust on television. / In the extreme, the disc disintegrates. | PACE− · draw the circle as you speak. SCREEN: "Wear by oxidation: exponential above ≈ 600 °C (reference book p.167)". |
| **Key take-out: watch the trend, not the spike. Wear is exponential, so by the time it's obvious, it's late.** | Amplify. |

### Item 2 — READ (7:00–11:00)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number two: / **READ.** / Before the car even arrives, / the circuit tells you what it will ask for. | BOARD: tick READ. |
| How much of the lap is spent braking? / Around 2017: / Monaco and Singapore, twenty-three percent. / The Hungaroring, twenty-two. / Spa and Monza, twelve. | SCREEN bar chart: "% of lap braking, c.2017 (Brembo via formula1-dictionary.net)". |
| But time isn't the only thing. / Monza brakes for only twelve percent of the lap — / from very high speed. / Monaco brakes for twenty-three — / from much lower speeds. / Different problems. / One is about peak energy per stop. / The other is about repeated stops with little time between them to cool. | HANDS: one big chop vs many small taps. |
| Now let's read a real card. / Brembo, Montréal 2022. / Brake effort: HARD. / Eighteen percent of the lap on the brakes. / Seven braking zones. | BOARD: fill the card grid. SCREEN: the card rebuilt in course style. |
| Turn 13, before the Wall of Champions: / from three-two-nine to one-four-two kilometres an hour, / in a hundred and nine metres, / one point eight-eight seconds, / four point eight g, / a hundred and forty-eight kilos on the pedal. / And Brembo's figure for braking power: / about two and a half MEGAWATTS. | PACE− · one number per breath. SCREEN: "T13: 329→142 km/h · 109 m · 1.88 s · 4.8 g · 148 kg · 2,493 kW". |
| How do you read it? / Three steps. | PACE− · BOARD: "1 · 2 · 3" beside the card. |
| Step one: / find the big stops. / Highest speed in, / highest power. / In Montréal that's Turn 13, Turn 1, Turn 8 and Turn 10 — / all close to two and a half megawatts, / and all four point eight g. / Brembo named Turns 10, 13 and 1 as the most demanding. | BOARD: circle the four rows. SCREEN: "Montréal 2022: T01 2,491 kW · T08 2,409 kW · T10 2,414 kW · T13 2,493 kW (Brembo)". |
| Step two: / find the odd one out. / Turn 2: / from one-five-five to seventy-three. / Only two point seven g. / Ninety kilos. / About six hundred kilowatts. // Why so much gentler? | ↑ on the question. Pause two beats. |
| Because it's slow. / At low speed there's little downforce, / so the tyres can't take a five-g stop — / exactly what we saw in Chapter 12. | SCREEN: "T02: 155→73 km/h · 2.7 g · 90 kg · 584 kW". ↓ |
| Step three: / count the stops, / and look at the space between them. / Seven zones a lap. / That space is your cooling time. / Hard stops with long gaps is one problem. / Hard stops packed close together is a harder one. | BOARD: a lap line with seven ticks; shade the gaps green. |
| Now compare years. / The Hungaroring, 2021 against 2022 — / the first ground-effect season. / Braking distances down by twenty-six metres over the lap. / Braking time down by fifteen hundredths of a second. / Deceleration up by about two tenths of a g. / But at the slow Turn 12, / pedal force went UP — / from a hundred and fifteen kilos to a hundred and forty-three. | SCREEN: "Hungaroring 2021→2022: −26 m · −0.15 s · +0.2 g · T12 pedal 115 → 143 kg (Brembo)". |
| Look corner by corner. / Turn 2: / the braking distance fell from a hundred and thirty-three metres to a hundred and seven. / Turn 4: / stopping time down from nine tenths of a second to half a second. / Turn 11: / from nearly eight tenths / to about two tenths. // So where did the cars need LESS braking? | SCREEN table: "Hungaroring stopping time 2021 → 2022: T02 2.48 → 2.16 s · T04 0.90 → 0.49 s · T11 0.78 → 0.22 s (Brembo, via reference book)". ↑ on the question. |
| In the fast corners. / Ground-effect downforce let the cars carry more speed through them, / so the driver needed less brake on the way in. / And in 2022, Brembo still rated the circuit MEDIUM: / nineteen percent of the lap on the brakes, / and the biggest stop at Turn 1, / four point six g. | SCREEN: "Hungaroring 2022: brake effort MEDIUM · 19 % of lap braking · max −4.6 g at T01 (Brembo)". |
| Why? / The 2022 cars were faster in high-speed corners and slower in slow ones — / and heavier. / A new rule set changes the brake demand corner by corner. / **So you never copy last year's cooling. You re-read the circuit.** | ↓ · Amplify the bold line. |
| From that reading, you choose the cooling — / duct sizes and internal configuration, / circuit by circuit, / and for the expected air temperature. / Then you live with it, / because during the race you can't change it. / With two exceptions we'll meet in a moment. | SCREEN: "Cooling chosen per circuit and ambient; not adjustable in the race (reference book Ch. 6)". |
| **Key take-out: the circuit card tells you the energy. The weather tells you how hard it is to get rid of it.** | Amplify. |

### Item 3 — MANAGE (11:00–14:00)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number three: / **MANAGE.** | BOARD: tick MANAGE. |
| Back to the cold open. / Driver on the radio, behind the safety car: / *"Rears are getting hot."* // Why would the rears get HOTTER when the car is slower? | Be the doctor: symptom first. ↑ Pause two beats. |
| Because at racing speed, / the MGU-K does a big share of the rear braking — harvesting energy. / Behind the safety car, it's rarely harvesting. / So the hydraulic rear brakes do ALL the rear braking, / with very little airflow to cool them. / The rear calipers are the smaller ones. / A long safety-car period can overheat them. | BOARD: rear wheel with the three sources; cross out MGU-K. SCREEN: "Reference book Ch. 6: long safety-car periods → rear overheating risk". |
| What can you do? / The driver can move the balance / towards the cooler axle. / Hot rears? / More front. | SCREEN: "Bias to the cooler axle (reference book p.169)". |
| And the opposite problem — too cold — / before the start, / or before a restart. / Carbon needs heat to bite. / The rules are clear: / any device that heats the wheels, hubs or brakes, / or keeps them warm, / is prohibited — / except driving the car. / So the driver warms the brakes / by using them. | SCREEN: "C10.8.3(d) — no device, system or procedure to heat wheels, hubs or brakes 'except for driving of the car'". |
| One more thing you manage every weekend: / the fluid. / The fluid is synthetic, / and it absorbs water. / So it's replaced with fresh fluid every weekend. / And the reservoir is sized for the circuit — / enough fluid to push every caliper piston out / when the pads reach their wear limit. | SCREEN: "Fresh fluid each weekend · reservoir sized for full piston travel at the wear limit (reference book Ch. 6)". |
| Now the rules of the weekend. | PACE+ |
| In parc fermé, / the brake friction material may be removed, measured, de-glazed and refitted. / The system may be bled. / The brake drums may be swapped for pit-stop practice — / and the originals refitted. / Anything else needs the Technical Delegate's approval. | SCREEN: "Appendix B2 items 1.1, 1.2, 2.8 · B3.5.3–B3.5.4". |
| Exception one: / if the weather changes enough, / the FIA sends the message: / "CHANGE IN CLIMATIC CONDITIONS." / From then, until the race, / the scoop and the internal cooling ducts may be changed. | SCREEN: "Appendix B2 item 3.1 — components in C3.14.4 (scoop) and C3.15.5 (internal cooling ducts)". |
| Exception two: / if the race is suspended — red flag — / changes to the air ducts around the front and rear brakes / are on the list of permitted work. | SCREEN: "B5.14.4(a)(iv)". |
| And parts? / In 2022, each driver had one set of discs and pads per race, / with grid penalties for extras: / three places for the first, two for each one after. / In the 2026 Sporting Regulations, / brakes aren't on the restricted-components list. / What limits you now / is money — / brake parts sit inside the cost cap — / and good engineering. | SCREEN: "2022: sets = races; extra set −3 places, then −2 (reference book) · 2026 Section B Iss. 09: no brake allocation · Section D: brakes inside the cost cap". |
| **Key take-out: you manage brakes with three levers — balance, driving, and the few changes the rules allow. Know all three before the session starts.** | Amplify. |

## Beat 7 — Belief-breaker (14:00–15:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| What do people think? / *"A long pedal means the pads are worn."* | ↑ |
| Why is that wrong? / Because it's ONE possibility out of many — / and jumping to it wastes the time you need. | |
| What's true? / Walk the chain from Chapter 2. / Milliken's list: / air in the fluid, / hoses swelling, / a caliper flexing, / a disc running out of true and knocking the pads back. / Add boiling fluid, / and pad and disc wear. / **Then** check which one the data supports. | BOARD: the ASK–CARRY–CONVERT chain with ticks. SCREEN: "Milliken *RCVD* p.750". |
| Ask first. / When did it start? / After one very long, hard stop? / Slowly, over a stint? / The wear sensor tells you how far the pistons travel. / If that travel has barely changed since the last run, / worn pads are not your answer. // What would you check next? | ↑ on the last question. BOARD: three question marks beside the chain. |
| Damaging admission: / our sensors don't see everything. / The infra-red sensor reads a surface, not the core of the disc. / Wear is calculated from piston travel, not measured directly. / The numbers are models. / Treat them as evidence, / and keep asking the driver. | Admit the limit. ↓ |

## Beat 8 — Drill (15:15–16:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Pen. / Five minutes. / Three jobs. | SCREEN: "Worksheet — Chapter 13 · 5 minutes". |
| One: / turn two hundred and fifty-eight kilowatt-hours per race into megajoules per lap. / Two: / three situations — / say which regulation lets you act, or say "nothing allowed". / Three: / a safety car for six laps. / What do you tell the driver, / and what do you watch? // Write it down. | PACE− |

## Beat 9 — Amplify and re-hook (16:15–16:45)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| The line to keep: / **"The right cooling is the least cooling that keeps you in the window."** / Once more: / the LEAST cooling. | Repeat slower. |
| You now have everything. / The physics, the parts, the rules, the driver, the data. / Next chapter, / you stop watching me. / You're the brake engineer — / for a whole weekend in Montréal. | Re-hook into Chapter 14. ↑ on "You're the brake engineer". |

## Beat 10 — Recap and Now (16:45–17:25)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Measure, read, manage. / Measure: temperature, wear and wheel speed — watch the trend, because oxidation is exponential. / Read: the circuit card gives the energy, the weather tells you how hard it is to remove it. / Manage: balance, driving and the few changes the rules allow — climatic conditions, red flags, parc fermé work. | One breath. BOARD complete. |
| Your one action: / pick any circuit. / Find its braking data. / Write three lines: / how hard, / how often, / how hot the air will be. / That's the start of every brake engineer's weekend. | ↓ |

---

## ⚖ Regulations box — Chapter 13

*Sources: FIA 2026 F1 Regulations, Section B Sporting Issue 09 (1 Oct 2026), Section C Technical Issue 21 (19 Oct 2026), Section D Financial Issue 08 (1 Oct 2026), Section F Operational Issue 11 (1 Oct 2026). 2027: Section C Issue 04.*

| Topic | Article | What it says | Status |
|---|---|---|---|
| Parc fermé brake work | B3.5.3, Appendix B2 1.1–1.2 | Friction material may be removed, measured, de-glazed and refitted; the brake system may be bled. | **Renumbered in 2026** (was B3.5.3a in Section B Issue 2) |
| Pit-stop practice | Appendix B2 2.8 | Front wing, brake drums and wheel-nut retention caps may be changed for pit-stop practice; originals stay in view and are refitted. | New in 2026 issues |
| Other work | B3.5.4 | Work not listed only with Technical Delegate approval after a written request. | Current |
| Weather change | Appendix B2 3.1 | After "CHANGE IN CLIMATIC CONDITIONS", components in C3.14.4 (scoop) and C3.15.5 (internal cooling ducts) may be changed. | New in 2026 issues |
| Red flag | B5.14.4(a)(iv) | During a suspension, changes to the air ducts around the front and rear brakes are permitted. | **Renumbered** (was B5.14.3b) |
| Warming | C10.8.3(d) · B3.4.4 | No device, system or procedure may heat (or keep warm) wheels, hubs or brakes, except driving the car. Sealed cars may be fitted with devices to keep them warm (B3.4.4). | **C10.8.3(d) tightened in 2026** ("above ambient" removed) |
| Scoops | C3.16 | Apertures ≤ 15,000 mm² front, ≤ 10,000 mm² rear. | **2027: front 18,000 mm²** |
| Hub flow | C3.15.5(b) | No resultant flow through a 155 mm circle at the hub. | New in 2026 issues |
| Parts allocation | Section B, B8 | No brake components among the restricted components. | Contrast: 2022 allocation with grid penalties |
| Cost | Section D | Brake components are not excluded from the Cost Cap (US$215 m base). | Current |
| Development | F4.4 · F4.5.4 | CFD changes inside the drum and scoop volumes for cooling are permitted; wind-tunnel testing solely for brake development is not Restricted Aerodynamic Testing. | Current |
| Safety car energy | 2027 C5.2.10b | Recharge limit of 10 MJ on reconnaissance, formation and safety-car laps. | **New for 2027** — changes how much rear braking the MGU-K can do behind the safety car |

## Sources for this chapter

- F1 technical reference, Ch. 6 "Brakes", pp. 153–169: IR temperature and LVDT wear sensors; cooling windows (discs/pads 500–1,000 °C, calipers ~250 °C); ducts chosen per circuit and ambient, not adjustable in the race; safety-car rear overheating; warming brakes before the start; wear by oxidation (p.167); bias to the cooler axle (p.169); 2022 parts allocation and penalties; Brembo data for Montréal 2019/2022 and the Hungaroring 2021 vs 2022.
- Milliken & Milliken, *Race Car Vehicle Dynamics* (SAE, 1995): p.750 (soft/low pedal causes), p.751 (balance set-up procedure; ducting).
- formula1-dictionary.net: "F1 Braking Systems" (sensors and hub unit c.2016; % of lap braking c.2017; fade by outgassing and fluid boiling; consumption figures).
- FIA 2026 F1 Regulations, Sections B (Issue 09), C (Issue 21), D (Issue 08), F (Issue 11); 2027 Section C (Issue 04).

**Corrections applied (do not repeat these errors):** the dictionary's 2017 Montréal figures (e.g. 322→148 km/h in 49 m) are physically impossible and are not used — the 2019 and 2022 Brembo figures replace them; the 6.6 g Parabolica vs 5.6 g "season peak" contradiction is avoided; the supplier list (Hitco, Messier-Bugatti) is outdated and not used; the hub-unit supplier status (2016) is flagged as unconfirmed; there are no drum *brakes* on an F1 car — the "drum" is the cooling fairing.

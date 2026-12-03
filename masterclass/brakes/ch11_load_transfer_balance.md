# Chapter 11 — Load transfer and brake balance

**Part III · Analysing performance** · Target length: 14–16 min (≈1,800 spoken words + demos and board work)

> **Chapter promise:** by the end, the viewer can calculate how much load moves to the front under braking, work out the ideal front brake share at low and high speed, and explain why the right brake balance changes with speed, deceleration and corner — and how a driver and engineer find it. Three ideas: **TRANSFER · TARGET · MOVING TARGET.**

**Board prep (draw before rolling):** a side view of an F1 car: CG dot at height h, wheelbase ℓ between the axles, front axle on the left. Under it, a seesaw (the balance bar) with a sliding pivot. Right side: a blank table with columns "speed · g · front share".

---

## Beat 0 — Cold open (0:00–0:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| At four g, / forget the downforce in your calculation / and you'd put almost EIGHTY percent of the braking on the front. // Include it, / and the answer is about FIFTY-SIX. | Clip from Beat 6, Item 2. ↓ on "fifty-six". SCREEN: "78 % vs 56 %". |

## Beat 1 — Hook (0:15–0:40)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Milliken wrote one sentence that defines this whole chapter: / *"The vehicle will not achieve the maximum braking deceleration / unless all four tires are brought to the friction peak simultaneously."* | SCREEN quote. Source: Milliken RCVD p.751. |
| All four. / At the same moment. / While the load on each one is changing every millisecond. / That's the brake balance problem. | PACE− · ↓ |

## Beat 2 — Three whys (0:40–1:25)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Why does it matter? / Because the wrong balance doesn't just cost distance. / Milliken again: the end that locks first / *"will lose cornering traction on corner entry."* / Too much front: the car won't turn. / Too much rear: the car spins. | SCREEN: "Too much front → understeer / lock · too much rear → oversteer / spin". |
| Why now? / Because since 2014, and even more in 2026, / the rear axle is braked by three sources — engine, MGU-K, hydraulics — / blended by the brake-by-wire. / The balance the driver feels / is the result of a control system, / and engineers have to understand the physics underneath it. | SCREEN: "C11.6 — rear brake control ≤ 1.2 × driver's rear master-cylinder pressure". |
| Why me? / *I work in F1 as a controls engineer.* / [YOUR STORY — 15 s: a moment when a small balance change — or a balance misunderstanding — made a big difference. No team, no data.] | *Italics*. ↓ |

## Beat 3 — Promise and count (1:25–1:50)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Three ideas. / **TRANSFER:** how much load moves forward. / **TARGET:** the ideal balance, from the physics. / **MOVING TARGET:** why that ideal changes all the way through a corner. | BOARD: three headings. |
| By the end you'll be able to calculate a balance / — and explain why the driver still has to change it. | ↓ |

## Beat 4 — Define the terms (1:50–2:35)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| **CG height, h:** how high the centre of mass sits above the ground. | BOARD: label h. |
| **Wheelbase, ℓ:** the distance between the axles. / In 2026, at most three thousand four hundred millimetres. | SCREEN: "C2.3.3 — wheelbase ≤ 3,400 mm". |
| **Static weight distribution:** the share of weight on the front axle with the car standing still. / The 2026 rules, at the minimum mass, / pin it between about forty-four and forty-six percent. | SCREEN: "C4.2 — in qualifying, front ≥ 0.44 × minimum mass, rear ≥ 0.54 × minimum mass". |
| **Brake balance:** the front axle's share of the total braking force. | BOARD: seesaw, pivot. |

## Beat 5 — Kill the zombie (2:35–3:25)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| The zombie: / *"Anti-dive suspension reduces weight transfer."* | SCREEN: the claim, struck through. |
| Anti-dive is suspension geometry that stops the nose diving under braking. / It's real, / it's useful, / but Milliken is blunt: / the antis *"do not change the steady-state load transfer at the tire patch."* | SCREEN quote: Milliken RCVD p.617. |
| The tyres feel exactly the same load transfer. / What anti-dive changes is HOW the load gets there — / through the suspension arms instead of the springs. / So the car pitches less. / The aero platform stays steadier. / But the front tyres carry the same load. | BOARD: two paths from CG to front tyre: "springs" and "arms". Same arrow size at the tyre. |
| In 2026 the rules also forbid any coupling of the suspension to the braking system. / The geometry is fixed. / No tricks. | SCREEN: "C10.2.6(b) — no coupling of the suspension systems to the braking or steering systems". ↓ |

## Beat 6 — The three ideas

### Item 1 — TRANSFER (3:25–5:50)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number one: / **TRANSFER.** | BOARD: side view. |
| When the car decelerates, / the inertia acts at the centre of mass — high above the road. / The braking forces act at the tyres — on the road. / That height difference makes a turning moment, / and it pushes load from the rear axle onto the front. | BOARD: arrow at CG forward, arrows at tyres backward; curved arrow for the moment. |
| Milliken's equation: / **the load transferred equals the weight, / times the deceleration in g, / times CG height over wheelbase.** | BOARD: "ΔW = W × (a/g) × (h/ℓ)". Source: Milliken §18.5 p.684; §20.3 p.751. |
| Let's put numbers in. / Wheelbase: three-point-four metres, the maximum. / CG height: I'll assume twenty-eight centimetres. / That's an assumption — real values are confidential. / H over L: about zero-point-zero-eight-two. | BOARD: "ℓ = 3.4 m (C2.3.3 max) · h = 0.28 m (assumed) · h/ℓ ≈ 0.082". |
| At one g, / about eight percent of the car's weight moves to the front. / At four g, / about thirty-three percent. / A third of the car's weight, / landing on the front axle, / in a fraction of a second. | BOARD: "1 g → 8 % of W · 4 g → 33 % of W". ↓ |
| Your turn. / Same CG height, / but a shorter car — a wheelbase of three metres. / At four g, how much moves? // ... / Zero-point-two-eight over three is about zero-point-zero-nine-three. / Times four: / about thirty-seven percent. / Four points more, / just from forty centimetres less wheelbase. | ↑ · pause two beats. BOARD: "ℓ = 3.0 m (hypothetical) · h/ℓ ≈ 0.093 · × 4 ≈ 37 % of W". |
| How do you reduce it? / Milliken: / *"a low CG and long wheelbase are necessary."* / That's why F1 cars are long and flat. | SCREEN quote: Milliken p.752. |
| And in a corner it's worse. / Brake while turning in, / and the load also moves to the outside. / Milliken says the outside front can carry *"as much as one half the weight of the car."* | BOARD: top view, outside front arrow huge. SCREEN: Milliken p.393. |
| He has a phrase for what the driver feels: / brake in a turn, / the load shifts from rear to front, / and the car *"tucks in."* / His cure is the same as before: / a lower CG. | SCREEN: "Braking in a turn → car 'tucks in' · lower CG reduces it (Milliken p.398, item 28)". ↓ |
| **Key take-out: load transfer is set by deceleration and h over ℓ — and nothing the suspension geometry does can change what the tyres feel.** | Amplify. |

### Item 2 — TARGET (5:50–8:40)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number two: / **TARGET.** | BOARD: turn to the table. |
| If every tyre has the same grip coefficient, / the ideal brake share at each end / equals that end's share of the vertical load. / More load, more braking. | BOARD: "ideal front share ≈ front load ÷ total load". |
| Low speed, one g, no downforce. / Static front share: forty-five percent — an assumption inside the rules. / Plus the eight percent we just transferred. / **Ideal front share: about fifty-three percent.** | BOARD table row: "100 km/h · 1 g · 45 % + 8 % = 53 %". |
| Now high speed, four g. / Naive calculation: / forty-five plus thirty-three: / **seventy-eight percent front.** / Write that down — / and then cross it out. | BOARD: "4 g naive: 45 % + 33 % = 78 %". PACE− |
| Because Milliken says the static loads must include / *"any aero effects (download, drag) at the speed of interest."* / At three hundred kilometres an hour, / an F1 car's downforce can be more than its own weight. / Let's assume twice the weight, / with the same forty-five percent at the front. / Total vertical load: three times the weight. / Front: forty-five percent of that, plus the transfer. / **Ideal front share: about fifty-six percent.** | SCREEN quote: Milliken p.752. BOARD: "Total = W + 2W = 3W · Front = 0.45 × 3W + 0.33W = 1.68W · share = 1.68 ÷ 3 ≈ 56 %". SCREEN: "Downforce > car weight possible (formula1-dictionary.net, 'Braking Technique'); 2 × W is an assumption". |
| Did you notice what happened? / The downforce DILUTES the load transfer. / Forget the aero, / and you'd lock the fronts at every high-speed braking zone. | ↑ · "Did you notice?" |
| One more correction from Milliken. / Tyres are load-sensitive: / their grip coefficient drops as the load rises. / So the lightly loaded rear tyres grip a little better per kilo / — and the real ideal sits slightly further REARWARD / than the load share says. | SCREEN: "Load sensitivity → rear μ slightly higher → ideal slightly rearward (Milliken p.752)". |
| Quick question: / if a tyre gets less grip per kilo as its load rises, / when does the whole car brake best? // ... / Milliken's answer, from his set-up guide: / *"theoretical best braking occurs with the tires evenly loaded."* / Which is why he wants the CG low — / and towards the rear. | ↑ · pause two beats. SCREEN: "Milliken RCVD p.391, §12.2 item 1". ↓ on "rear". |
| How do you find it on track? / Milliken's procedure: start with the balance toward the front — front lock-up. / Then move it rearward, step by step, / until rear lock-up — *"leading to a spin"* — is approached. / And his warning: / *"A common mistake when making small adjustments is to adjust in the wrong direction!"* | SCREEN: "Milliken p.751 — set-up procedure". PACE− on the warning. A little smile. |
| **Key take-out: the ideal balance follows the vertical loads — including the aero at that speed.** | Amplify. |

### Item 3 — MOVING TARGET (8:40–11:50)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Number three: / **MOVING TARGET.** | BOARD: draw an arrow along the table, high speed to low. |
| Look at our table again. / Fifty-six percent at high speed. / Fifty-three at low speed. / As the car slows, / the ideal balance moves REARWARD. / And downforce falls with the square of speed — / so it moves fastest at the start of the stop. | BOARD: "56 % → 53 % as speed falls". |
| Milliken lists more reasons the target moves. / The best balance at high speed differs from low speed because of the aero. / Set it rearward for the slow corners, / and at high speed the rears can lock / and the car swaps ends. / The brakes heat up as the car slows — / and if the front and rear friction materials respond differently to temperature, / the balance shifts on its own. / And fuel burns off during the race. | SCREEN: "Milliken §12.2 items 3, 19 (pp.391–396)". |
| Then the aero balance joins in. / Rear downforce steadies the car under high-speed braking. / Front downforce helps it turn in. / So which balance are you really tuning, / the brakes or the wings? // ... / Both. / They're two halves of one decision. | ↑ on the question · pause. SCREEN: "Aero downforce distribution affects stability under braking (Milliken p.396, item 20)". |
| Then the corner itself. / Milliken: the correct balance for straight-line stopping / *"may not be appropriate on turn entry."* / Too much rear brake there, / and the car is *"loose coming into the turn."* / Into high-speed bends, / it's *"generally better / to go into high-speed bends with the front tires limiting slightly."* | SCREEN quotes: Milliken p.393 (item 6), p.396 (item 21). |
| Let's play doctor. / The driver: *"The rear is coming round as soon as I touch the brakes into turn-in."* / What do you change? / Milliken's answer: / shift the balance FORWARD. / Less rear braking, / more side force left for the rear tyres. | ↑ · then ↓ on "forward". SCREEN: "Milliken p.398, item 29". |
| And it's not just theory. / Hungaroring, 2021 to 2022. / New cars: heavier, eighteen-inch wheels, new ground-effect aero. / Brembo compared the two years. / Over the lap, the braking distances came down by twenty-six metres in total. / Turn two: a hundred and thirty-three metres down to a hundred and seven. / The time on the brakes: a hundred and fifty milliseconds shorter. | SCREEN: "Hungaroring 2021 → 2022 (Brembo): total braking distance −26 m · T2 133 → 107 m · braking time −0.15 s · max −4.6 g (T1) · 19 % of the lap on the brakes". |
| But not every corner moved the same way. / Brembo's reading: / the 2022 cars were faster through the high-speed corners / and slower through the slow ones. / And the slow turn twelve needed MORE pedal: / a hundred and fifteen kilos / up to a hundred and forty-three. / Different car, / different loads, / different balance. / Last year's setting is a starting guess — nothing more. | SCREEN: "Hungaroring T12 pedal load: 2021 115 kg → 2022 143 kg (+28 kg) (Brembo)". ↓ |
| That's why the driver has a balance switch on the steering wheel, / and uses it corner by corner. / And why, in 2026, / the brake-by-wire has to keep the REAR end's braking consistent / while the MGU-K harvests at different rates. | SCREEN: "C11.6 · C8.6.3 — driver inputs must be direct, deliberate and primary actions". |
| [YOUR STORY — 20 s, optional: how a driver describes balance in their own words, and how you translate that into numbers. No team, no data.] | *Italics*. |
| **Key take-out: there is no single right balance — there's a right balance for this speed, this deceleration, this corner, this lap.** | Amplify. |

## Beat 7 — Belief-breaker: spot the error (11:50–13:15)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| What do people think? / *"If it's in the textbook, the formula is right."* | ↑ |
| Here's a test. / Milliken gives the anti-dive percentage in the text on page six-eighteen: / percent front braking, times tan phi, times L over h. / That's what the derivation on the page before gives you. / But Figure 17.13, on the same page, / prints it DIVIDED by the percent front braking. | SCREEN: both formulas side by side. Source: Milliken pp.617–618. |
| Plug in sixty percent front braking, tan phi of zero-point-one, our h over L. / The text gives about seventy-three percent anti-dive. / The figure gives about two hundred percent. / One of them is a misprint — / and the derivation tells you which. | BOARD: "Text: 0.6 × 0.1 × 12.1 ≈ 0.73 → 73 % · Figure: 0.1 ÷ (0.082 × 0.6) ≈ 2.0 → 200 % ✗". |
| And there's a second check, / with no algebra at all. / Milliken defines a hundred percent anti-dive / as ALL the transfer going through the arms — / the nose doesn't move. / So what would two hundred percent mean? // ... / The nose RISING as you brake. / That alone should make you suspicious. | ↑ on the question · pause. SCREEN: "100 % anti = no spring deflection (Milliken p.618) → 200 % = nose lifts under braking?". |
| What's true? / **Even the best book in the field has typos. / Derive it yourself, / and you'll never be fooled by one.** | ↓ |
| Damaging admission: / my CG height, my downforce and my weight distribution in this chapter / are assumptions chosen to be plausible — not any team's real numbers. / The method is exact. / The inputs are illustrative. | Calm. |

## Beat 8 — Drill (13:15–14:00)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Pen. / Five minutes. | SCREEN: "Worksheet — Chapter 11 · 5 minutes". |
| One: / calculate the load transfer at two g for our car. / Two: / find the ideal front share at two g with downforce equal to the car's weight. / Three: / the driver says "the car won't turn in under braking". / Which way do you move the balance? // Write it down. | PACE− |

## Beat 9 — Amplify and re-hook (14:00–14:30)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| The line to keep: / **"All four tyres at the peak, at the same moment — and the moment keeps moving."** | Repeat, slower. |
| We've done the physics. / Energy, tyre, load. / Now we hand it to a human being / with one foot, / no ABS, / and about two seconds. / Part Four: / **driving the brakes.** | Re-hook. ↑ |

## Beat 10 — Recap and Now (14:30–15:10)

| SAY | DELIVERY · ON SCREEN |
|---|---|
| Transfer, target, moving target. / Transfer: W times a over g times h over L — antis don't change what the tyres feel. / Target: the ideal front share follows the vertical loads, aero included — fifty-six, not seventy-eight. / Moving target: it shifts rearward as speed falls, changes on turn-in, and the driver chases it corner by corner. | One breath. BOARD: all three headings. |
| Your one action: / take the numbers from this chapter, / change only the CG height by five centimetres, / and see how far the ideal balance moves. / That's how an engineer builds intuition. | ↓ · end on the face. |

---

## ⚖ Regulations box — Chapter 11

*Source: FIA 2026 F1 Regulations, Section C Technical, Issue 21 (19 Oct 2026). 2027: Section C Issue 04 (19 Oct 2026).*

| Topic | Article | What it says | Status |
|---|---|---|---|
| Wheelbase | C2.3.3 | Wheelbase ≤ 3,400 mm at Legality Setup. | Unchanged value (was numbered C2.3.2 in Issue 11) |
| Mass distribution | C4.2 | In qualifying and sprint qualifying: front-axle mass ≥ 0.44 × minimum mass; rear-axle mass ≥ 0.54 × minimum mass. | Unchanged |
| Minimum mass | C4.1 | 724 kg + Nominal Tyre Mass (726 kg + tyres in qualifying). | Unchanged |
| No brake–suspension coupling | C10.2.6(b) | Any coupling of the suspension systems to the braking or steering systems is not permitted (anti-dive is geometry, not a coupling — interpretation). | Unchanged |
| Symmetric braking per axle | C11.1.2 | Pad forces in each circuit equal and opposing; systems producing asymmetric braking torques on an axle are forbidden. | Unchanged |
| Balance changes | C11.1.4 | Changes on track only by the driver's direct physical input or the C11.6 system; not pre-set. | Unchanged |
| Rear blending | C11.6 | Powered rear brake control ≤ 1.2 × the driver's rear master-cylinder pressure; FIA control electronics. | Unchanged |
| Driver inputs | C8.6.3 | Input changes only by direct, deliberate and primary driver actions. | Current |
| 2027 | 2027 C11.2.2 / C15.3.7 | Balance-related brake articles unchanged; the calliper-material rule gains a cross-reference to the new C15.3.7 (aluminium materials of C15.2.1.b). | **2027 change (cross-reference only)** |

## Sources for this chapter

- Milliken & Milliken, *Race Car Vehicle Dynamics* (SAE, 1995): §18.5 pp.684–685 (ΔW = (h/ℓ)·W·Ax; front gains load under braking); §20.3 pp.751–752 (all four tyres at peak; end locking first loses cornering; adjustment methods; set-up procedure and "wrong direction" warning; W1/W2 braked equations including aero "at the speed of interest"; a/g up to 3.0 with aero; low CG and long wheelbase; load sensitivity); §12.2 pp.390–398 (item 1 evenly loaded tyres brake best, CG low and rearward p.391; items 3, 4, 6; item 19 rear-biased car may lock the rears and swap ends at high speed p.396; item 20 aero downforce distribution and braking stability p.396; item 21 p.396; item 28 the car "tucks in" when braking in a turn, lower CG reduces it p.398; item 29 p.398); §17.3 pp.617–620 (antis do not change tyre-patch load transfer; 100 % anti = no spring deflection p.618; Fig. 17.12; text equation p.618 vs Fig. 17.13).
- Brembo Hungaroring 2021 vs 2022 data, as reproduced in the F1 technical reference, Ch. 6 (T12 pedal load 115 → 143 kg; heavier 2022 cars, 18-inch wheels; total braking distance −26 m, T2 133 → 107 m, braking time −0.15 s, max −4.6 g at T1, 19 % of the lap braking; 2022 cars faster in high-speed corners, slower in slow ones — p.156).
- formula1-dictionary.net: "Brake Balance" (balance set by the driver; changes with fuel, grip, rain; downforce falls with the square of speed; balance shifts rearward as speed falls) and "Braking Technique" (aero downforce can exceed double the car's weight).
- FIA 2026 F1 Regulations, Section C Issue 21; 2027 Section C Issue 04.

**Assumptions stated on camera:** h = 0.28 m; ℓ = 3.4 m (the regulatory maximum; the 3.0 m wheelbase in Item 1 is a hypothetical comparison); static front share 45 %; downforce = 2 × weight at high speed with 45 % front aero share; equal tyre μ front and rear; drag and aero pitching moment ignored.

**Corrections applied:** "around 10 % of the retardation force is transferred" (formula1-dictionary.net) is imprecise — it is *load* that transfers, and the amount depends on deceleration and h/ℓ; the claim that "no balance adjustment is possible while braking" is pre-2014 framing — since 2014 the brake-by-wire changes rear pressure during the stop within C11.6.

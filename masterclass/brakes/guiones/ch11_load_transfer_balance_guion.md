# Chapter 11 — Load transfer and brake balance

> **Key:** CAPS = emphasis · / short pause · // one beat · /// long pause · *italics* = slower, more personal · **bold** = slow down, line to remember · [YOUR STORY] = fill or cut before filming.

## Beat 0 — Cold open (0:00–0:15)

At four g, / forget the downforce in your calculation / and you'd put almost EIGHTY percent of the braking on the front. // Include it, / and the answer is about FIFTY-SIX.

## Beat 1 — Hook (0:15–0:40)

Milliken wrote one sentence that defines this whole chapter: / *"The vehicle will not achieve the maximum braking deceleration / unless all four tires are brought to the friction peak simultaneously."*

All four. / At the same moment. / While the load on each one is changing every millisecond. / That's the brake balance problem.

## Beat 2 — Three whys (0:40–1:25)

Why does it matter? / Because the wrong balance doesn't just cost distance. / Milliken again: the end that locks first / *"will lose cornering traction on corner entry."* / Too much front: the car won't turn. / Too much rear: the car spins.

Why now? / Because since 2014, and even more in 2026, / the rear axle is braked by three sources — engine, MGU-K, hydraulics — / blended by the brake-by-wire. / The balance the driver feels / is the result of a control system, / and engineers have to understand the physics underneath it.

Why me? / *I work in F1 as a controls engineer.* / [YOUR STORY — 15 s: a moment when a small balance change — or a balance misunderstanding — made a big difference. No team, no data.]

## Beat 3 — Promise and count (1:25–1:50)

Three ideas. / **TRANSFER:** how much load moves forward. / **TARGET:** the ideal balance, from the physics. / **MOVING TARGET:** why that ideal changes all the way through a corner.

By the end you'll be able to calculate a balance / — and explain why the driver still has to change it.

## Beat 4 — Define the terms (1:50–2:35)

**CG height, h:** how high the centre of mass sits above the ground.

**Wheelbase, ℓ:** the distance between the axles. / In 2026, at most three thousand four hundred millimetres.

**Static weight distribution:** the share of weight on the front axle with the car standing still. / The 2026 rules, at the minimum mass, / pin it between about forty-four and forty-six percent.

**Brake balance:** the front axle's share of the total braking force.

## Beat 5 — Kill the zombie (2:35–3:25)

The zombie: / *"Anti-dive suspension reduces weight transfer."*

Anti-dive is suspension geometry that stops the nose diving under braking. / It's real, / it's useful, / but Milliken is blunt: / the antis *"do not change the steady-state load transfer at the tire patch."*

The tyres feel exactly the same load transfer. / What anti-dive changes is HOW the load gets there — / through the suspension arms instead of the springs. / So the car pitches less. / The aero platform stays steadier. / But the front tyres carry the same load.

In 2026 the rules also forbid any coupling of the suspension to the braking system. / The geometry is fixed. / No tricks.

## Beat 6 — The three ideas

### Item 1 — TRANSFER (3:25–5:50)

Number one: / **TRANSFER.**

When the car decelerates, / the inertia acts at the centre of mass — high above the road. / The braking forces act at the tyres — on the road. / That height difference makes a turning moment, / and it pushes load from the rear axle onto the front.

Milliken's equation: / **the load transferred equals the weight, / times the deceleration in g, / times CG height over wheelbase.**

Let's put numbers in. / Wheelbase: three-point-four metres, the maximum. / CG height: I'll assume twenty-eight centimetres. / That's an assumption — real values are confidential. / H over L: about zero-point-zero-eight-two.

At one g, / about eight percent of the car's weight moves to the front. / At four g, / about thirty-three percent. / A third of the car's weight, / landing on the front axle, / in a fraction of a second.

Your turn. / Same CG height, / but a shorter car — a wheelbase of three metres. / At four g, how much moves? // ... / Zero-point-two-eight over three is about zero-point-zero-nine-three. / Times four: / about thirty-seven percent. / Four points more, / just from forty centimetres less wheelbase.

How do you reduce it? / Milliken: / *"a low CG and long wheelbase are necessary."* / That's why F1 cars are long and flat.

And in a corner it's worse. / Brake while turning in, / and the load also moves to the outside. / Milliken says the outside front can carry *"as much as one half the weight of the car."*

He has a phrase for what the driver feels: / brake in a turn, / the load shifts from rear to front, / and the car *"tucks in."* / His cure is the same as before: / a lower CG.

**Key take-out: load transfer is set by deceleration and h over ℓ — and nothing the suspension geometry does can change what the tyres feel.**

### Item 2 — TARGET (5:50–8:40)

Number two: / **TARGET.**

If every tyre has the same grip coefficient, / the ideal brake share at each end / equals that end's share of the vertical load. / More load, more braking.

Low speed, one g, no downforce. / Static front share: forty-five percent — an assumption inside the rules. / Plus the eight percent we just transferred. / **Ideal front share: about fifty-three percent.**

Now high speed, four g. / Naive calculation: / forty-five plus thirty-three: / **seventy-eight percent front.** / Write that down — / and then cross it out.

Because Milliken says the static loads must include / *"any aero effects (download, drag) at the speed of interest."* / At three hundred kilometres an hour, / an F1 car's downforce can be more than its own weight. / Let's assume twice the weight, / with the same forty-five percent at the front. / Total vertical load: three times the weight. / Front: forty-five percent of that, plus the transfer. / **Ideal front share: about fifty-six percent.**

Did you notice what happened? / The downforce DILUTES the load transfer. / Forget the aero, / and you'd lock the fronts at every high-speed braking zone.

One more correction from Milliken. / Tyres are load-sensitive: / their grip coefficient drops as the load rises. / So the lightly loaded rear tyres grip a little better per kilo / — and the real ideal sits slightly further REARWARD / than the load share says.

Quick question: / if a tyre gets less grip per kilo as its load rises, / when does the whole car brake best? // ... / Milliken's answer, from his set-up guide: / *"theoretical best braking occurs with the tires evenly loaded."* / Which is why he wants the CG low — / and towards the rear.

How do you find it on track? / Milliken's procedure: start with the balance toward the front — front lock-up. / Then move it rearward, step by step, / until rear lock-up — *"leading to a spin"* — is approached. / And his warning: / *"A common mistake when making small adjustments is to adjust in the wrong direction!"*

**Key take-out: the ideal balance follows the vertical loads — including the aero at that speed.**

### Item 3 — MOVING TARGET (8:40–11:50)

Number three: / **MOVING TARGET.**

Look at our table again. / Fifty-six percent at high speed. / Fifty-three at low speed. / As the car slows, / the ideal balance moves REARWARD. / And downforce falls with the square of speed — / so it moves fastest at the start of the stop.

Milliken lists more reasons the target moves. / The best balance at high speed differs from low speed because of the aero. / Set it rearward for the slow corners, / and at high speed the rears can lock / and the car swaps ends. / The brakes heat up as the car slows — / and if the front and rear friction materials respond differently to temperature, / the balance shifts on its own. / And fuel burns off during the race.

Then the aero balance joins in. / Rear downforce steadies the car under high-speed braking. / Front downforce helps it turn in. / So which balance are you really tuning, / the brakes or the wings? // ... / Both. / They're two halves of one decision.

Then the corner itself. / Milliken: the correct balance for straight-line stopping / *"may not be appropriate on turn entry."* / Too much rear brake there, / and the car is *"loose coming into the turn."* / Into high-speed bends, / it's *"generally better / to go into high-speed bends with the front tires limiting slightly."*

Let's play doctor. / The driver: *"The rear is coming round as soon as I touch the brakes into turn-in."* / What do you change? / Milliken's answer: / shift the balance FORWARD. / Less rear braking, / more side force left for the rear tyres.

And it's not just theory. / Hungaroring, 2021 to 2022. / New cars: heavier, eighteen-inch wheels, new ground-effect aero. / Brembo compared the two years. / Over the lap, the braking distances came down by twenty-six metres in total. / Turn two: a hundred and thirty-three metres down to a hundred and seven. / The time on the brakes: a hundred and fifty milliseconds shorter.

But not every corner moved the same way. / Brembo's reading: / the 2022 cars were faster through the high-speed corners / and slower through the slow ones. / And the slow turn twelve needed MORE pedal: / a hundred and fifteen kilos / up to a hundred and forty-three. / Different car, / different loads, / different balance. / Last year's setting is a starting guess — nothing more.

That's why the driver has a balance switch on the steering wheel, / and uses it corner by corner. / And why, in 2026, / the brake-by-wire has to keep the REAR end's braking consistent / while the MGU-K harvests at different rates.

[YOUR STORY — 20 s, optional: how a driver describes balance in their own words, and how you translate that into numbers. No team, no data.]

**Key take-out: there is no single right balance — there's a right balance for this speed, this deceleration, this corner, this lap.**

## Beat 7 — Belief-breaker: spot the error (11:50–13:15)

What do people think? / *"If it's in the textbook, the formula is right."*

Here's a test. / Milliken gives the anti-dive percentage in the text on page six-eighteen: / percent front braking, times tan phi, times L over h. / That's what the derivation on the page before gives you. / But Figure 17.13, on the same page, / prints it DIVIDED by the percent front braking.

Plug in sixty percent front braking, tan phi of zero-point-one, our h over L. / The text gives about seventy-three percent anti-dive. / The figure gives about two hundred percent. / One of them is a misprint — / and the derivation tells you which.

And there's a second check, / with no algebra at all. / Milliken defines a hundred percent anti-dive / as ALL the transfer going through the arms — / the nose doesn't move. / So what would two hundred percent mean? // ... / The nose RISING as you brake. / That alone should make you suspicious.

What's true? / **Even the best book in the field has typos. / Derive it yourself, / and you'll never be fooled by one.**

Damaging admission: / my CG height, my downforce and my weight distribution in this chapter / are assumptions chosen to be plausible — not any team's real numbers. / The method is exact. / The inputs are illustrative.

## Beat 8 — Drill (13:15–14:00)

Pen. / Five minutes.

One: / calculate the load transfer at two g for our car. / Two: / find the ideal front share at two g with downforce equal to the car's weight. / Three: / the driver says "the car won't turn in under braking". / Which way do you move the balance? // Write it down.

## Beat 9 — Amplify and re-hook (14:00–14:30)

The line to keep: / **"All four tyres at the peak, at the same moment — and the moment keeps moving."**

We've done the physics. / Energy, tyre, load. / Now we hand it to a human being / with one foot, / no ABS, / and about two seconds. / Part Four: / **driving the brakes.**

## Beat 10 — Recap and Now (14:30–15:10)

Transfer, target, moving target. / Transfer: W times a over g times h over L — antis don't change what the tyres feel. / Target: the ideal front share follows the vertical loads, aero included — fifty-six, not seventy-eight. / Moving target: it shifts rearward as speed falls, changes on turn-in, and the driver chases it corner by corner.

Your one action: / take the numbers from this chapter, / change only the CG height by five centimetres, / and see how far the ideal balance moves. / That's how an engineer builds intuition.

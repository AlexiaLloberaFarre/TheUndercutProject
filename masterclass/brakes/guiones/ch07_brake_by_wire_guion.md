# Chapter 7 — Brake-by-wire

> **Key:** CAPS = emphasis · / short pause · // one beat · /// long pause · *italics* = slower, more personal · **bold** = slow down, line to remember · [YOUR STORY] = fill or cut before filming.

## Beat 0 — Cold open (0:00–0:15)

In 2014, one team rebuilt its entire brake-by-wire system / after the first winter test. // Its drivers had spun / again / and again.

## Beat 1 — Hook (0:15–0:45)

In 2013, the energy-recovery system could harvest about eighty horsepower under braking. / In 2014: / about a hundred and sixty. / Double. / On the REAR axle only.

Imagine your rear brakes suddenly getting twice as strong / — or disappearing — / depending on how full a battery is. // That's the problem brake-by-wire was born to solve.

## Beat 2 — Three whys (0:45–1:45)

Why does this matter? / Because modern F1 lap time is won in braking stability. / If the rear braking changes from corner to corner, / the driver can't commit. / Brake-by-wire is what makes the rear brake PREDICTABLE.

Why now? / Because in 2026 the motor on the rear axle can deliver up to three hundred and fifty kilowatts — / almost three times the 2014 figure. / The blending job just got much bigger.

Why listen to me? / *I work in F1 as a controls engineer* — / and brake-by-wire is, at heart, a control problem. / [YOUR STORY — 15 s: one true, non-confidential moment where a control system had to feel "invisible" to the driver.]

## Beat 3 — Promise and count (1:45–2:15)

Three ideas.

**WHY** it exists. / **HOW** it works. / And the **LEASH**: / how the rules stop it becoming a hidden driver aid.

By the end, / you'll be able to draw it — / and argue with anyone who says "brake-by-wire is just ABS in disguise".

## Beat 4 — Define the terms (2:15–3:15)

Four terms.

**By-wire.** / The control input is physically separated from the device it controls. / Linked by a signal, through a computer. / Like a fly-by-wire aircraft: the stick talks to a computer, the computer moves the wing.

And here's something most people don't realise: / F1 was already "by-wire" long before 2014 — / on the THROTTLE. / The pedal talks to a computer, / the computer weighs other factors and sets the engine. / That's what "throttle mapping" means. / In rain mode, / the response is made slower. / The brakes were the last control to get the same idea — / and only partly.

**MGU-K.** / The motor-generator on the rear axle. / When it harvests energy, it acts as a brake on the rear wheels.

**Engine braking.** / The combustion engine resisting the wheels when the driver lifts. / Another rear brake.

**Rear brake control system.** / The rules' name for brake-by-wire: / a powered system that sets the pressure in the rear brake circuit.

## Beat 5 — Kill the zombie (3:15–4:00)

One belief first. / *"Brake-by-wire means the rear brakes became electric."*

We met this in chapter two. / The rear brakes are still hydraulic: / pads, pistons, fluid. / The pedal is still connected to a rear master cylinder. / Brake-by-wire changes WHO sets the rear pressure — / not what does the braking.

## Beat 6 — The three ideas

### Item 1 — WHY (4:00–6:45)

Number one: / **why.**

Anything that slows a rear wheel / can lock it. / Friction brakes. / Engine braking. / A generator.

2009: the first year of energy recovery in F1 — KERS. / Several drivers struggled to judge their braking distances, / because the braking changed depending on whether KERS was charging. / It shifted the brake balance, / and the balance of the rear axle.

Old thought: / *"The driver can just adjust the brake balance to compensate."* / New thought: / **not fast enough, and not precisely enough.** / The harvest changes inside a single braking zone. / If the battery fills up, / harvesting stops — / and that rear braking torque vanishes in an instant. / No human can move a balance switch that fast.

The rule-makers saw it coming. / In mid-2013, an updated version of the 2014 technical regulations was published. / With so much power now coming from energy recovery, / an electronic rear brake control system was allowed.

So, for 2014, the FIA allowed electronic control of the REAR brake pressure. / The 2014 rule called it an "ERS brake pressure reducing valve". / Its job: reduce the pressure the driver creates in the rear circuit, / so the motor can do part of the braking / — and the total stays the same.

Notice the word: / REDUCING. / In 2014 the only extra hardware the rule required was a valve that could bleed pressure OUT of the rear circuit, / back to the fluid tank. / It could take braking away. / It could never add it. / That's why the 2014 system is often described as only "partially" by-wire.

**Key take-out: brake-by-wire exists because the rear axle got a second, variable brake — and the driver can't balance it alone.**

### Item 2 — HOW (6:45–10:45)

Number two: / **how.**

Step by step. / One: the driver presses the pedal. / It pressurises the front circuit directly / and the rear master cylinder.

Two: a sensor reads the rear master-cylinder pressure. / That's the driver's REQUEST for rear braking.

Three: the FIA's standard control electronics / work out how much braking torque the engine and the MGU-K are already providing — / including the harvest level the driver has selected on the steering wheel.

Four: they subtract that from the request, / and command a valve to set the rear caliper pressure / for the DIFFERENCE. / Continuously. / As the pedal moves, / as the harvest changes, / as the speed drops.

The result? / The driver asks for a certain rear braking, / and gets it — / whoever is providing it.

[DEMO — wrong, then right] / Watch. / Without blending: / the driver pushes the same pedal, / the motor adds its braking on top, / the rear gets too much, / and — / rear lock, spin. // With blending: / same pedal, / the friction brake backs off by exactly what the motor adds. / Same total. / Same car. / "Did you see the difference?"

Let's put numbers on it — / round numbers, just to see the logic. / The driver's pedal asks the rear axle for a hundred units of braking. / The engine is giving fifteen. / The MGU-K is harvesting and giving forty. / So the friction brakes must add — ?

Forty-five. / Now, halfway through the braking zone, the harvest stops — / the battery is full, or the lap's energy limit is reached. / The MGU-K drops from forty to zero. / The friction brakes must jump from forty-five to eighty-five. / In a fraction of a second. / Without the driver feeling a thing.

But now there's a problem. / If the pedal no longer pushes the rear pistons directly, / what does the driver's foot feel? / So there's a **pedal-feel simulator**: / a mechanical spring, / or a small hydraulic cylinder pushing against a spring, / that gives back the resistance the rear brakes would have given.

[DEMO] / Press a spring with your hand. / The harder you push, the more it pushes back. / That's all the driver's foot needs: / a resistance that grows the same way every time. / If you've driven a road hybrid, / you've already used one: / F1 essentially adopted the pedal-feel simulator road hybrids use. / And drivers, by all reports, / took time to get used to it.

And the driver still sets the overall front-to-rear balance — / with a switch on the steering wheel / that talks to the brake-by-wire system.

Let's play doctor. / *"The rear locks into the last chicane — but only on some laps."* // Where do you look?

Is the battery full by then? / Has the harvest limit for the lap been reached? / If the motor stops harvesting, / the system must replace that torque with friction braking — / instantly and accurately. / If the calibration is off, / the balance jumps. / And the rear locks.

**Key take-out: brake-by-wire turns a variable mix of three rear brakes into one predictable pedal.**

### Item 3 — THE LEASH (10:45–13:00)

Number three: / **the leash.**

When brake-by-wire arrived, many fans feared it would hide ABS or traction control / "in the depths of software". / The rules are written to make that impossible.

Leash one: / the pressure. / The powered rear system may NEVER exceed one-point-two times / the pressure the driver is creating at the rear master cylinder at that moment.

Now compare that with 2014. / Remember the valve that could only bleed pressure away? / So what does one-point-two allow that 2014 did not? // It allows the system to ADD — / up to twenty per cent above what the driver's foot is making. / Not unlimited. / Twenty per cent. / The leash got longer, / but it is still a leash.

Leash two: / the brain. / It must be controlled by the FIA's standard electronics, / running FIA-approved software. / Control sensors and actuators are homologated, / sealed, / and tracked.

Leash three: / the driver. / Any change to the brake system on track must come from the driver's direct physical input — / or this one system. / Nothing pre-set. / And any alteration of the driver's inputs may only be commanded by / "direct, deliberate and primary driver actions".

Leash four: / the safety net. / The pedal must still drive a hydraulic master cylinder / that can feed the rear brakes if the powered system is disabled. / If anything vital fails, / it's conventional hydraulic braking on all four wheels. / And the rear brakes must be able to make two-and-a-half thousand newton-metres per wheel, / at no more than a hundred and fifty bar, / with no help from the power unit.

And in 2026 there's a fifth: / the rear brake control system is an Open Source Component. / Its design specification must be shared with every team.

Now the story from the cold open. / 2014, the first winter test in Jerez. / Sauber's system was mis-calibrated. / Its drivers lost control and spun several times. / The team rebuilt the whole brake-by-wire system. / Many teams and drivers found it hard to adapt in that pre-season.

**Key take-out: the leash is pressure, brain, driver and backup — brake-by-wire may manage the rear brakes, never replace the driver.**

## Beat 7 — Belief-breaker (13:00–14:00)

What do people think? / *"Brake-by-wire is ABS in disguise."*

Why is it wrong? / ABS is a system designed to stop the wheels from locking — / and the rules ban exactly that. / Brake-by-wire can't add more than twenty percent to the driver's own rear pressure, / it runs on the FIA's own electronics, / and it can only follow the driver's input. / If the driver over-brakes, / the wheels still lock.

What's true? / **Brake-by-wire doesn't decide how hard the car brakes. / It decides who does the rear braking.**

Damaging admission: / it does change what the driver FEELS. / The rear part of the pedal feel is simulated. / Drivers took time to get used to it in 2014. / And as Sauber found, / a calibration error can make a car undriveable. / It's invisible only when it's right.

One more detail for the regulation detectives: / an earlier draft of the 2026 rules expressed the limit using "120 percent or 5 bar". / Since Issue 11, it's a clean one-point-two times. / Always read the CURRENT issue.

## Beat 8 — Drill (14:00–15:00)

Pen. / Five minutes. / Your worksheet.

One: / a blending calculation — how much friction braking must the rear calipers add? / Two: / is a given rear pressure legal under the one-point-two rule? / Three: / order the five steps of brake-by-wire. // Write it down.

## Beat 9 — Amplify and re-hook (15:00–15:30)

The line to keep: / **"Brake-by-wire decides who does the rear braking — not how much."** / Once more: / who, / not how much.

Now: / in 2026 that motor can harvest up to eight-and-a-half megajoules a lap. / That's about three times the kinetic energy of the whole car at three hundred and ten kilometres an hour. / Where does that energy come from — and what does it mean for the brakes? / Chapter eight.

## Beat 10 — Recap and Now (15:30–16:00)

Why: the motor made the rear braking variable, and the driver can't balance it alone. / How: sensor, FIA electronics, valve — friction tops up whatever the engine and motor don't provide, behind a simulated pedal feel. / Leash: one-point-two times the driver's pressure, FIA electronics, driver input only, and a hydraulic backup.

Your one action: / draw the rear circuit from memory — / including the dashed fail-safe line. / If you can explain the dashed line, / you understand brake-by-wire.

# Chapter 2 — Anatomy: from the foot to the tyre

> **Key:** CAPS = emphasis · / short pause · // one beat · /// long pause · *italics* = slower, more personal · **bold** = slow down, line to remember · [YOUR STORY] = fill or cut before filming.

## Beat 0 — Cold open (0:00–0:15)

On a 2026 F1 car, / each rear wheel is slowed down by THREE different things. // And only ONE of them / has a brake pad.

## Beat 1 — Hook (0:15–0:45)

Ask anyone how many brakes an F1 car has. / They'll say four. / One per wheel.

At the front, / that's right. // At the rear, / each wheel is slowed by the engine, / by an electric motor harvesting energy, / and by the hydraulic brake. / Three sources. / Blended, every time the driver brakes, / so the driver feels just ONE pedal.

Today we draw the whole thing. / From the driver's foot / to the tyre.

## Beat 2 — Three whys (0:45–1:45)

Why does this matter? / Because you can't diagnose what you can't draw. / When a driver says *"the pedal went long"*, / the engineer who has the map in their head / finds the cause in minutes. / The one who doesn't / starts guessing.

Why now? / Because the 2026 rules turned the rear axle into part brake, / part power station. / And they made the core brake parts — discs, pads, calipers, master cylinders and the rear brake control — / "open source": / their design must be shared with every team. / The map is the same for everyone. / What you DO with it is the difference.

Why listen to me? / *I work in F1 as a controls engineer.* / [YOUR STORY — 15 s: one true moment where having the whole system "in your head" mattered — a fault found fast, or a lesson learned. No team, no data.]

## Beat 3 — Promise and count (1:45–2:30)

Three zones. / That's all.

**ASK.** / The cockpit: where the driver asks for braking. / **CARRY.** / The fluid, the pipes and the electronics that carry that request to the wheels. / **CONVERT.** / The corner: where the request becomes force, / and the car's speed becomes heat.

Ask. / Carry. / Convert. / By the end you'll draw it with your eyes closed.

## Beat 4 — Define the terms (2:30–3:30)

Four terms, / each with a number.

**Master cylinder:** a small piston pump. / Push its rod, and it pushes fluid into one brake circuit. / F1 has TWO.

**Circuit:** one closed loop of fluid. / Front circuit: blue. Rear circuit: red. / Each with its own master cylinder.

**Brake balance** — or bias: / the share of braking done by the front axle. / Fifty-eight percent front means / fifty-eight percent of the braking force at the front, forty-two at the rear.

**Bar** — the pressure unit. / One bar is roughly atmospheric pressure. / An F1 driver's foot can create pressures of up to about two thousand psi — / about a hundred and forty bar — / in the brake lines.

## Beat 5 — Kill the zombie (3:30–4:30)

One belief, / before we start drawing.

*"Brake-by-wire means the rear brakes are electric."* / You'll even read it on some websites: / brake-by-wire "replaced" the hydraulic rear brakes.

No. / The rear brakes are still hydraulic. / Fluid, pistons, pads, discs. / What the electronics do is decide the PRESSURE in the rear circuit. / And the rules keep that on a short leash: / never more than one-point-two times the pressure the driver is creating at the rear master cylinder. / Controlled by the FIA's own control electronics. / And if the system fails, / the pedal pushes fluid straight to the rear brakes. Like before.

**Brake-by-wire doesn't remove the hydraulics. It manages them.**

## Beat 6 — The three zones

### Zone 1 — ASK (4:30–7:30)

Zone one: / **ASK.** / The cockpit.

It starts with ONE pedal. / The rules say it: one pedal, operating two master cylinders. / The driver brakes with the LEFT foot — / the right foot is only for the throttle. / There's no clutch pedal; the clutch is on paddles. / The chassis is so tight there's no foot rest, / so the feet are always on the pedals, / with braces on each side so the foot can't slip during a race.

Behind the pedal, / the most elegant part of the system: / the **balance bar**.

It's a cross-bar with a pivot. / The pedal pushes on the pivot. / One end of the bar pushes the FRONT master cylinder, / the other end pushes the REAR. / Move the pivot towards the front cylinder, / and the front gets a bigger share of the foot's force. / That's brake balance — in hardware.

[DEMO — wrong, then right] / Watch. / Pivot exactly in the middle: / fifty-fifty. // Now move it one centimetre towards the front: / the front cylinder gets more of the push. / One centimetre. / And the whole car behaves differently into a corner.

Each master cylinder has its own fluid reservoir, / mounted high on the front bulkhead. / The rules make the two master cylinders similar — / diameters within three millimetres of each other, / and the same available travel. / Inside that limit, / they're tailored to each driver: / how far the pedal travels, / how hard it feels.

How big must a reservoir be? / Big enough to push every caliper piston out / to where it will be when the pads are worn to the limit. / And placed so that braking at five g / can never slosh the fluid away from the outlet.

Up to 2013, / the driver moved the balance with a lever in the cockpit — / a mechanical link to that bar. / Since 2014, / it's a switch on the steering wheel / that talks to the brake-by-wire system.

And there are sensors: / pedal and brake-pressure sensors, / so the car's electronics know exactly what the driver is asking for.

**Key take-out: the driver asks with one foot. The balance bar splits that request in two — front and rear.**

### Zone 2 — CARRY (7:30–10:30)

Zone two: / **CARRY.**

Why fluid? / Because a liquid can't be compressed. / It's a solid link / that can bend round corners. / Push at one end, / and the other end moves. Instantly.

F1 uses a synthetic fluid that stays stable at very high temperatures. / It's changed every race weekend, / because brake fluid absorbs water from the air / — and water lowers the boiling point.

What happens if it boils? / Liquid turns to vapour. / Vapour CAN be compressed. / Now the pedal squeezes gas instead of pushing pistons, / and the pedal goes / to the floor.

From the master cylinders, two separate circuits. / BLUE to the front wheels. / RED to the rear. / Completely independent — / if one fails, / the pedal still works the other. / That's not an option. It's a rule.

The front circuit is simple: / master cylinder, / hoses, / calipers. / What you push is what you get.

The rear circuit is where it gets clever. / Remember the three sources?

Since 2014, when the driver brakes, / the rear axle is ALREADY being slowed / by the engine / and by the MGU-K — the electric motor-generator — / harvesting energy into the battery. / In 2026 that harvesting can reach eight-point-five megajoules a lap. / If the hydraulic brakes ALSO braked as hard as normal, / the rear would lock.

So a sensor reads the rear master cylinder pressure. / The FIA control electronics work out how much the engine and motor are already doing. / And a valve sets the rear caliper pressure / to top up the difference. / The driver feels one consistent pedal. / Underneath, three sources are being blended, continuously.

Because the rear pedal is no longer pushing the rear pistons directly, / the car needs a **pedal-feel simulator**: / a spring, or a small hydraulic cylinder against a spring, / that gives the driver's foot the resistance it would have felt.

And the safety net: / if anything vital in the electronics fails, / the rear master cylinder's pressure goes straight to the rear calipers. / Conventional brakes, / all four wheels. / That's why the rules demand the rear hydraulic brakes, ON THEIR OWN, / can produce at least two-and-a-half thousand newton-metres at each rear wheel / with no more than a hundred and fifty bar. / No help from the power unit.

**Key take-out: the front circuit carries the driver's request directly. The rear circuit carries it through a computer — on a leash — with a hydraulic backup.**

### Zone 3 — CONVERT (10:30–13:30)

Zone three: / **CONVERT.** / The corner. / This is where the car's speed turns into heat.

Start with what holds everything: / the **upright**. / The part the wheel rotates on. / It takes every load from the caliper.

Bolted to it: / the **caliper**. / Aluminium alloy, machined from one block. / The rules allow up to four PAIRS of opposing pistons — / so up to eight. / Round pistons only. / No more than three bolts holding it on. / Typically, six pistons at the front, / and often fewer at the rear — because the motor does part of the rear braking.

Inside the caliper: / the **pads**. / One or two opposing pairs per wheel. / Carbon-carbon — / or, under the 2026 rules, a ceramic matrix composite.

Between the pads: / the **disc**. / One per wheel, turning at exactly the same speed as the wheel. / Maximum thirty-four millimetres thick. / Between three hundred and twenty-five and three hundred and forty-five millimetres across at the front, / two-sixty to two-eighty at the rear. / And drilled with cooling holes — / in 2008 a Brembo disc had about two hundred. / By 2018, about fourteen hundred and fifty.

The disc isn't bolted solid. / It FLOATS on a **bell** — / a carrier with teeth that drive the disc round / but let it grow as it heats up.

Around all of this: / the **drum** and the **scoop**. / The scoop takes cold air in. / The drum guides it through the disc and the caliper / and sends the hot air out. / In 2026 the drum's shape is prescribed by the rules, / and the scoop opening is limited: / fifteen thousand square millimetres at the front, / ten thousand at the rear.

And the nerves: / an infra-red sensor in the upright reading the disc temperature, / wear sensors in the caliper measuring how far the pistons have travelled — / more travel, thinner pads — / and wheel-speed sensors. / Their signals are gathered at the corner and sent to the car's electronics, / and live to the pit wall.

And then — finally — / the wheel, / and the tyre. / The end of the chain. / Where, as we said in chapter one, / the braking is really decided.

**Key take-out: the corner converts force into heat — and almost every part of it is designed around that heat.**

## Beat 7 — Use the map: be the doctor (13:30–14:45)

Now let's USE the map. / The driver comes on the radio: / *"The pedal is long."* / The pedal travels further than normal before the brakes bite. // Where do you look?

Walk the chain. / ASK: / is the pedal or the balance bar binding? / CARRY: / is there air in the fluid? / Has it boiled? / Are the hoses swelling under pressure? / CONVERT: / is the caliper flexing? / Or is a disc running out of true / and knocking the pads back, / so the pistons have further to travel next time?

Same symptom. / Six possible causes. / Three zones. / **The map turns a guess into a checklist.**

Damaging admission: / this map is simplified. / A real car adds quick-disconnects, bleed nipples, cooling deflectors, extra sensors — / and every team packages it differently. / I won't show you any team's actual layout. / But every one of them / is still Ask, Carry, Convert.

## Beat 8 — Drill (14:45–15:45)

Pen. / Five minutes. / Two jobs on your worksheet.

One: / I've given you twelve parts. / Put each one in its zone — / Ask, Carry or Convert. / Two: / a new symptom. / The car pulls to the LEFT under braking. / Walk the chain and write three places you'd look. // Write it down. / Then come back.

## Beat 9 — Amplify and re-hook (15:45–16:15)

The line to keep: / **"You can't diagnose what you can't draw."** / Once more: / you can't diagnose / what you can't draw.

Next, we zoom into zone one and two together: / the pedal box and the hydraulics. / And I'll show you the equation / that turns a hundred and fifty kilos on the pedal / into the force clamping a disc / — with no servo at all.

## Beat 10 — Recap and Now (16:15–16:50)

Ask, carry, convert. / Ask: one pedal, a balance bar, two master cylinders. / Carry: two independent circuits — the front direct, the rear blended through brake-by-wire with a hydraulic backup. / Convert: caliper, pads, disc, bell, drum and sensors, turning speed into heat at each corner.

Notice something: / back in 1995, Milliken split a race-car brake system into four jobs: / the mechanical parts, the hydraulics, the cooling, and the brake distribution. / Thirty years later, / the jobs are the same. / The answers aren't.

Your one action: / close your eyes, / draw the system from foot to tyre, / then open them and check it against the board. / If you can do it, / you're ready for chapter three.

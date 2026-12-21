import type { FrozenSection } from "./frozen-services";

/** Extra frozen sections. Authored once. Not drawn at request time. */
export const FROZEN_DEPTH: Record<string, FrozenSection[]> = {
  "dumpster-rental": [
    {
      heading: "How the bill is actually calculated",
      paragraphs: [
        "Start with the can. A 20-yard is $512. A 30-yard is $617. That number already includes the first 14 days and the first 2 or 3 tons. Nothing else is added for fuel or an environmental line on the published card. The two ways the number moves are days and weight.",
        "Days: count from the morning the can is set. Day 15 is the first $15 day. A can that sits three weeks is 7 extra days, which is $105, not a new rental. Call before the window ends if the remodel slipped. Dispatch would rather extend the ticket than send a truck you did not expect.",
        "Weight: the landfill scale, not a guess from the rim. A 20-yard that weighs 2.7 tons is 0.7 tons over 2. At $75 a ton that overage is $52.50. A 30-yard that weighs 4.5 tons is 1.5 tons over 3, which is $112.50. Mixed household and remodel debris usually stays inside the allowance. Concrete, dirt, and roofing tile are what blow past it. If the pile is mostly those, say so and take the heavy-duty can instead of discovering the overage on the ticket.",
        "The heavy-duty 20-yard is not on the $512 line, and it carries no dump fee and no weight limit. It is quoted by the load because a box of concrete can be legal on volume and illegal on the road by weight. Do not fill a standard can with a broken patio and hope the included tons cover it.",
      ],
    },
    {
      heading: "What to have ready when you call",
      paragraphs: [
        "The street address, including the city, so the drive from Cortez Boulevard can be judged. A description of the debris in plain words: kitchen cabinets and drywall, a shingle roof, furniture, dirt, concrete. The day you want it set, and whether anyone will be there to point at the spot. A gate code if the truck cannot reach the driveway from the street.",
        "Say if the driveway is new, paver, or brick. The truck is heavy. Boards can be set under the rails when the surface needs it, and that has to be planned, not improvised after a crack. Say if the only spot is the street. Some cities want a permit for a can in the right of way. We will tell you. We do not file that permit unless the quote says we will.",
        "If you are a builder with a second or third address, say that on the first call. An account is the same yard and the same cans, with swaps scheduled against your sites instead of a one-off homeowner ticket.",
      ],
    },
    {
      heading: "Dumpster rental or a crew that loads it",
      paragraphs: [
        "Rent the can when you or your crew will load it. That is the $512 or $617 job. Book junk removal when the pile is inside a house, up stairs, or too heavy for the people on site. Mixing the two is how a homeowner pays for a can and then still has a full garage. If the structure itself is coming down, that is demolition, and the haul-off is part of that crew, not a separate rental you have to coordinate.",
        "The same dumpster rates apply across our service area. Spring Hill, Tampa, and a lot in Citrus are the same card, with the window set by the drive.",
      ],
    },
  ],
  "20-yard-dumpster": [
    {
      heading: "Jobs that fit a 20-yard",
      paragraphs: [
        "A kitchen and one bathroom: cabinets, a vanity, tile, drywall, and the packaging. A wood deck on a typical house, cut into pieces that sit below the 5-foot wall. A garage that has been a storage unit for a decade, once the appliances and the paint are pulled out and handled separately. A single layer of shingles on a smaller roof, if the crew is not also gutting the interior on the same can.",
        "Six to seven pickup loads is the practical ceiling, not a suggestion to heap the box. Debris above the rim is a rejected pull. The driver will not tarp a can that is piled into a pyramid. If you are already at the rim and the pile in the yard is still large, stop and call for the 30-yard instead of forcing the 20.",
        "The footprint is 16 by 7.5 feet. That fits most residential driveways that can take a truck. Measure the straight length, not the diagonal. A curve, a basketball hoop, or a low oak limb will stop the set even when the square footage looks fine on paper.",
      ],
    },
    {
      heading: "Loading the 20-yard so the weight stays honest",
      paragraphs: [
        "Heavy pieces go in first, toward the front, broken so they sit flat. Cabinets and drywall on top. Do not save the concrete chunks for the last hour. A standard 20-yard at $512 includes 2 tons. Tile and thinset from one bathroom rarely threaten that. A patio slab does. If you can hear the chunk hit the steel and the pile is still only knee-high, you are in concrete territory and you want the heavy-duty can, quoted by the load.",
        "Keep a lane down one side until the end so you are not climbing a mountain of drywall to throw the last bags. The walls are 5 feet, which is the reason homeowners pick this size over the 30-yard. You should not need a ladder. If you need a ladder, the can is already too full or you ordered the wrong height.",
        "Paint cans, tires, and batteries do not go in. A single set of them can get the load turned around at the facility, and then the can comes back to your driveway. Pull them before the pickup call.",
      ],
    },
    {
      heading: "The 20-yard against the 30-yard",
      paragraphs: [
        "The price gap is $105. The capacity gap is about three pickup loads and an extra foot of wall, plus 6 more feet of length. Choose the 20-yard when the driveway is tight and the pile is one room or one roof. Choose the 30-yard when a second drop is likely. Two 20-yard rentals are $1,024 before any overage. One 30-yard is $617. The arithmetic is the reason we ask for pickup loads before we recommend a size.",
        "Both cans include 14 days on residential rentals (30 days on commercial terms) and then $15 a day. Both charge $75 per ton past their allowance. The 20-yard allowance is 2 tons. The 30-yard allowance is 3 tons. A heavier, bulkier cleanout often lands inside the 30-yard allowance and outside the 20-yard allowance, which eats the $100 you thought you saved.",
        "The truck still leaves 16297 Cortez Blvd. A 20-yard in Brooksville and a 20-yard in Pasco are the same box and the same $512. The appointment window is what changes with distance.",
      ],
    },
  ],
  "30-yard-dumpster": [
    {
      heading: "Jobs that belong in a 30-yard",
      paragraphs: [
        "A whole-house cleanout where the furniture, the carpet, and the kitchen are leaving together. An addition that produces framing offcuts, sheathing, drywall, and packaging for more than a week. A roof tear-off combined with any interior work. Estate houses where the family cannot sort nine rooms into one 16-foot box.",
        "Nine to ten pickup loads is the working size. The box is 22 feet long, so it needs a straight run the 20-yard does not. Walk it before you book. A 20-foot driveway with a carport column at the end is a 20-yard job even if the debris wants the larger can. In that case the plan is two 20-yard drops or a street set, not a 30-yard that cannot be placed.",
        "The walls are 6 feet. Bulky couches and mattresses drop inside instead of riding on top. That is also why a homeowner who is loading alone may prefer the 20-yard: the throw is lower. If a crew is loading, the 6-foot wall is not a problem and the extra volume is the point.",
      ],
    },
    {
      heading: "Weight, swaps, and the 14-day clock",
      paragraphs: [
        "3 tons is included in the $617. A cleanout of furniture and household trash is usually volume-limited, not weight-limited. A 30-yard of roofing tile, dirt, or block is weight-limited and will owe $75 for every ton past 3. Tell dispatch if the load is dense. The heavy-duty can exists so a dense load is quoted before it is on the scale.",
        "On a construction site the 30-yard is a swap can. When it is full, the same driver pulls it and sets another. Each can has its own rental window (14 days residential, 30 commercial) and its own 3 tons. Do not treat a swap as a free extension of the first ticket. If the site will need three cans across a month, say that when the account is opened so the board has the empties.",
        "Extra days are $15, the same as the 20-yard. A 30-yard that sits a month is 16 extra days, $240, on top of the $617. That is still cheaper than a second rental if the can is only half full and the job is slow. If it is full on day 6, swap it. Paying days on a full can does not create more room.",
      ],
    },
    {
      heading: "Placement",
      paragraphs: [
        "The driver needs overhead clearance for the tilt and a surface that will hold the truck. Soft Florida yards after rain will rut. If the only spot is lawn, ask for boards and accept that a set may wait for a drier morning. New concrete and pavers should be mentioned before the truck arrives.",
        "Street sets may need a permit from that city. We flag it. We do not assume a Brooksville rule applies in Tampa or a Pasco subdivision. The office number is (352) 238-3147, and the can still comes from 16297 Cortez Blvd no matter which county is on the permit.",
      ],
    },
  ],
  "construction-dumpster": [
    {
      heading: "How a job-site can is different from a driveway can",
      paragraphs: [
        "A homeowner can is one drop and one pickup. A construction dumpster is a place in the schedule. The superintendent needs to know which gate, which side of the slab, and who signs the ticket. The debris changes by phase: packaging and forms early, drywall in the middle, flooring and punch-list trash at the end. One can size rarely fits every phase, which is why swaps exist.",
        "The published cans are still the 20-yard at $512 with 2 tons and the 30-yard at $617 with 3 tons, 14 days residential or 30 days on commercial terms, then $15 a day and $75 a ton. A builder running several addresses can be quoted an account rate. That rate is not printed because it depends on volume. Call (352) 238-3147 and say how many sites are live.",
        "Concrete, block, and dirt do not belong in the mixed construction can. They burn the tonnage allowance while the box still looks empty, and the overage erases the point of a flat rate. The heavy-duty concrete can is a separate quote, with no dump fee and no weight limit. Roofing, lumber, drywall, and packaging are what the $512 and $617 cans are for.",
      ],
    },
    {
      heading: "What dispatch needs from the site",
      paragraphs: [
        "A site address that a driver can use, not a lot number with no street. The superintendent's name and a phone that is answered during the drop window. Gate codes. Whether the can sits inside the fence or on the public street. Overhead power. A firm surface. If the set is on the street, say which city so the permit question is asked before the truck rolls.",
        "Call for the swap when the can is full, not the next morning when the crew is standing around. Same- or next-business-day is the goal from the Brooksville yard. A site in Pinellas or Polk is a longer haul than a site in Spring Hill, and the board reflects that. There is no second yard staging cans overnight in Tampa.",
        "If the building is being torn down by our crew, you do not also need to invent a dumpster plan. Demolition includes haul-off. This page is for jobs where your crew is building or gutting and only the container is ours.",
      ],
    },
    {
      heading: "What does not go in a construction can",
      paragraphs: [
        "Paint, solvents, tires, batteries, and anything the facility will reject. A rejected load comes back, and the site loses a day. Put those in a separate pile and tell the office before the pull. Dirt from a footing excavation is a weight problem, not a trash problem. Ask before it goes in the box.",
        "Do not overfill past the rim. A construction can that is heaped will not be pulled, and the crew that heaped it is the one waiting. The 30-yard's 6-foot wall is there so the load can sit inside the box. Use it.",
      ],
    },
  ],
  demolition: [
    {
      heading: "What a demolition quote is pricing",
      paragraphs: [
        "Access, what is coming down, what has to stay, utilities, and where the debris goes. Square footage is a weak number by itself. A 1,200-square-foot house on a wide lot with power already cut is a different day from the same house behind a ditch with a live well. Send the address. Photos of the approach matter as much as photos of the front door.",
        "The crew and the trucks are the same company. Excavators and skid steers do the tear-down. Roll-offs and tri-axles take the debris. You are not coordinating a demo subcontractor and a dumpster broker. If all you need is the can, because your own people are doing the tear-out, stop here and use the dumpster rental at $512 or $617.",
        "About 80 percent of the demolition stream is recycled when the load allows it: concrete, metal, and clean wood. Mixed trash still goes to a facility. That 80 percent figure is the published yard practice. It is not a certificate that every pound from your lot missed the landfill.",
      ],
    },
    {
      heading: "House, pool, interior, or commercial",
      paragraphs: [
        "A house tear-down includes permit and utility coordination, the demo, haul-off, and a rough grade. A pool is a shell breakout plus backfill with clean fill or crushed concrete. An interior gut leaves the structure and takes the finishes. A commercial job adds the GC, the insurance conversation, and the waste manifest. Those are separate pages because they are separate scopes. Booking 'demolition' without saying which one produces a vague number.",
        "Hazardous materials are identified before machines start, not during. If a survey is required, it is arranged. It is not included as a free surprise, and it is not skipped to keep a start date.",
        "The company states the work is licensed and insured in Florida. If your GC or the county wants the certificate, call (352) 238-3147 and ask the office to send it.",
      ],
    },
    {
      heading: "Where the machines come from",
      paragraphs: [
        "16297 Cortez Blvd, Brooksville. Hernando is the short haul. Pasco, Citrus, and Sumter are the next ring. Hillsborough, Pinellas, Marion, Polk, and Lake are on the map and cost mobilization, not a different company. Your quote accounts for the scope and mobilization.",
      ],
    },
  ],
  "house-demolition": [
    {
      heading: "Before the machine arrives",
      paragraphs: [
        "Utilities have to be dead. Power, gas, and water are coordinated as part of the published scope, which is different from a dumpster rental where you handle the site. A well or a septic that is still in use has to be identified so the machine does not open it by accident. Tell us if anyone is still living in the house. An occupied structure is not a tear-down schedule.",
        "Permits depend on the county at that address. Brooksville and Hernando are not the same desk as a house in Pasco or Hillsborough. The coordination is part of the job. The filing steps are whatever that county requires, not a generic form we pretend is statewide.",
        "Older houses may need an asbestos or lead survey before demolition. That survey is arranged when the job requires it. It is not a line we skip, and it is not automatically free. If the start date depends on the survey, the schedule says so.",
      ],
    },
    {
      heading: "During the tear-down",
      paragraphs: [
        "The excavator takes the structure down in a controlled sequence, not a shove into the neighbor's yard. Debris goes into our trucks as it comes apart. Concrete and clean wood are separated when the load allows it, which is the same recycling practice as the rest of the demolition work. Mixed household trash that was left in the house goes to a facility. It does not get called clean wood.",
        "Garages and manufactured homes are in this residential practice, with different tie-downs and access. Say which building it is. A mobile home on piers is not priced like a block house, and a detached garage is not priced like the main structure.",
        "The published finish is a rough grade. The lot should be clear enough for the next trade to walk. Sod, a new pad, and finish grade are not included unless the quote added them. If the lot also needs brush and stumps removed beyond the house footprint, that is land clearing and should be in the same conversation so it is not a second mobilization.",
      ],
    },
    {
      heading: "What we need for a real number",
      paragraphs: [
        "The street address. Photos of the front, the rear, and the way in. Whether power is still on. What you want left: the slab, the driveway, certain trees. A house demo that also removes the slab is more concrete to haul, and concrete is heavy. Leaving the slab is a different bid. Do not assume.",
        "There is no price per square foot on this page. Two houses with the same floor area and different access do not cost the same. Call (352) 238-3147. The crew leaves from 16297 Cortez Blvd.",
      ],
    },
  ],
  "pool-demolition": [
    {
      heading: "Full removal",
      paragraphs: [
        "The shell is broken and hauled. The hole is then a hole, and it has to be filled or the yard is not usable. Clean fill dirt makes up the mass. Crushed concrete is the layer that locks, when the next use needs a base. Both come from the Brooksville yard on tri-axles with tickets. Compaction is in lifts. A single dump of loose fill will settle after the first heavy rain, which is why the lifts are part of the published method.",
        "The concrete from the shell does not go into a household 20-yard at $512. It is heavy long before the box looks full. If you are breaking the pool yourself, ask for the heavy-duty can and a quote. If you want the breakout, the haul, and the fill, this is the service.",
        "The finish we publish is a grade ready for sod or hardscape. We do not lay the sod unless that was added to the quote. Tell us if a lanai, a deck, or a cage has to come off before the shell is reachable. That is extra structure, not part of the pool by default.",
      ],
    },
    {
      heading: "Partial fill",
      paragraphs: [
        "Some yards and some counties allow the shell to stay if the bottom is opened so it cannot hold water, and the void is filled. That is not a shortcut we pick to save a day. It is a method that has to be acceptable for the next use of the yard and for that county. A future addition on top of an abandoned shell is a different conversation from a lawn. Send the address and say what the yard has to become.",
        "Equipment, pumps, and heaters are pulled as part of making the hole safe to fill. Do not leave them for the machine to discover. Decking around the water is often concrete that leaves with the shell on a full removal. Say if you want the deck to stay.",
        "The office is (352) 238-3147 at 16297 Cortez Blvd, Brooksville. A pool in Spring Hill and a pool in Pinellas are the same scope, with different mobilization.",
      ],
    },
  ],
  "commercial-demolition": [
    {
      heading: "Selective interior demo",
      paragraphs: [
        "A tenant leaves and the next one needs a clean shell. Finishes, fixtures, ceilings, and partitions come out. Structure, and anything the landlord marked to stay, remains. The work happens around other tenants when the building is occupied, which means hours, protection of common corridors, and a superintendent who can answer the radio. That is a different plan from a vacant house.",
        "Debris leaves on our trucks. If the rebuild needs cans on site afterward, the construction dumpster is the same company, so the GC is not introducing a second hauler mid-schedule. If you only need the cans and your own crew is doing the strip, use that page and the $512 or $617 card.",
        "Waste manifests are part of the published commercial scope. Ask for them in the bid. A residential tear-down conversation does not produce the paperwork a landlord or a GC will want at closeout.",
      ],
    },
    {
      heading: "Structural tear-down",
      paragraphs: [
        "The building comes down. Utilities are confirmed dead. Neighbors, sidewalks, and anything that stays are protected. On-site crushing happens only where it is allowed. If the county or the owner forbids it, concrete leaves on tri-axles. We will not write a method into the schedule that the site cannot host.",
        "Insurance and a project-specific safety plan are part of commercial work. If your contract requires additional insured language or a specific limit, send that with the address so the bid matches the contract. Do not discover it the day the machine is supposed to arrive.",
        "Retail, office, and light industrial are the published building types. A high-rise or a plant with process equipment is a different job, and it should be described that way on the first call rather than booked as a storefront strip-out. The yard is still 16297 Cortez Blvd, Brooksville, (352) 238-3147.",
      ],
    },
  ],
  "land-clearing": [
    {
      heading: "What the crew removes",
      paragraphs: [
        "Brush, undergrowth, and stumps that are in the way of a pad or a yard. Vegetative debris is hauled. It is not burned, and it is not pushed into the woods at the back of the lot unless you asked for a specific windrow in writing. Trees you want saved have to be marked before the machine is unloaded. Confirm which trees must stay before clearing begins.",
        "Wetland buffers stay. If you do not know where the buffer is, find out before you book the clear. We will not clear to a line you guessed. A lot that is half wet is a smaller job than the acreage on the deed, and the quote should say which part is in play.",
        "Mulching is used where grinding in place is the right tool. Haul-off is used where you need the material gone. They are not the same price and they do not leave the same ground. Say which result you want: a walkable grade, or a mulched surface.",
      ],
    },
    {
      heading: "Clearing versus demolition",
      paragraphs: [
        "If a house, a mobile home, or a slab is still there, demolition comes first. Land clearing does not include tearing a structure. Booking a clear and then pointing at a house on arrival is a different crew and a different day. Say what is standing.",
        "After the clear, low spots and a pool hole are fill dirt, not more clearing. A driveway base is crushed concrete. Those materials come from the same Brooksville yard and can be scheduled with the clear so the lot is not left open for a second mobilization.",
        "Access for the machine matters more than the brochure acreage. A gate, a soft trail, or a ditch between the road and the work changes the day. Photos of the entrance are as useful as photos of the brush. Call (352) 238-3147. The machines leave from 16297 Cortez Blvd.",
      ],
    },
  ],
  "junk-removal": [
    {
      heading: "What the crew will load",
      paragraphs: [
        "Furniture, mattresses, bagged household trash, appliances, and the contents of a garage, an estate, or a vacant rental. The crew does the carrying, including stairs. You point at what goes. That is the product. A dumpster rental is the other product: you load a 20-yard for $512 or a 30-yard for $617, and we only drop and pick up the can.",
        "Appliances and electronics are recycled, donated, or disposed of properly. They are not set on a roadside. Paint, tires, and batteries should be called out before the crew arrives so they are not mixed into a load the facility will reject. A cleanout that hides those items in the bottom of a pile loses time.",
        "A house packed wall to wall is a walkthrough. One photo of the driveway does not price three bedrooms, an attic, and a shed. Estate and foreclosure cleanouts are accepted. If the structure itself has to come down after it is empty, that is house demolition and should be quoted as its own scope.",
      ],
    },
    {
      heading: "How a cleanout is scheduled",
      paragraphs: [
        "Same-day is the goal when the board has a gap and the address is close to Brooksville. It is not a guarantee for a full house in Pinellas booked at 4 p.m. Call (352) 238-3147 with the address, the number of rooms, and whether there are stairs. The truck leaves 16297 Cortez Blvd.",
        "There is no flat junk-removal price on the site. Volume, stairs, and carry distance change the labor. The dumpster prices are published because the cans are standard. A cleanout is not a can. If you can load, rent the can and skip the crew. If you cannot, the crew is the cheaper way to get the house empty, because you will not also spend a weekend and then still need a second can.",
        "Tenant turnovers are usually one unit, one day, if the unit is a normal apartment or house and not a hoarding situation. Say which it is. A turnover that is actually a full estate will not fit the turnover slot.",
      ],
    },
  ],
  "fill-dirt": [
    {
      heading: "Where clean fill is the right material",
      paragraphs: [
        "A pool hole after the shell is gone. A low corner of a lot that holds water. A pad that needs bulk before any base rock goes down. The published material is clean: no drywall, no roots, no construction trash. If you need something that locks up under a driveway, that is crushed concrete, not this load.",
        "Loads move on a tri-axle from 16297 Cortez Blvd. Each load has a ticket. The ticket is how you check quantity. A verbal 'about a load' is not a ticket. If you are filling a pool with our demolition crew, the fill is specified with that job so the hole is not left open between contractors.",
        "Depth and area decide the number of loads, not a price per yard printed on this page. A shallow low spot may be one load. A large pool shell is several. Call (352) 238-3147 with the address and a rough depth. Haul distance from Brooksville is part of the quote.",
      ],
    },
    {
      heading: "How the material should be placed",
      paragraphs: [
        "Fill placed in one thick lift will settle. On pool removals we compact in lifts for that reason. If you are spreading a single load yourself in a low spot, expect some settlement and do not pave over it the same day. If you want the yard to take sod, fill dirt is the material. Crushed concrete under sod is how you get a yard that will not grow.",
        "Tell the driver where the truck can stand. Soft ground after rain will rut under a tri-axle. A photo of the drop spot prevents a load that arrives and cannot be dumped where you wanted it. Street dumps that block a lane are not the plan.",
        "Fill dirt is delivered from our Brooksville yard. Your delivery address determines the haul distance.",
      ],
    },
  ],
  "crushed-concrete": [
    {
      heading: "Where crushed concrete is the right material",
      paragraphs: [
        "Driveways, equipment pads, and the structural layer in a pool backfill. It is recycled concrete from our own demolition jobs, crushed and delivered by tri-axle from Brooksville. It is not fill dirt. Fill dirt is for mass and for soil. Crushed concrete is for a surface that has to carry weight.",
        "A residential driveway does not automatically get a state-spec subbase. A DOT-style spec is available when the job requires it. Ask. Ordering 'crushed concrete' and then expecting a tested spec on the ticket, without asking, is how deliveries get rejected by an inspector who was never mentioned.",
        "Pool jobs often want both materials. Fill dirt makes the bulk of the hole. Crushed concrete is the layer that locks. Using only crushed concrete to fill a deep hole spends money on base rock you did not need in the bottom. Using only fill under a drive pumps mud. The pool demolition page is where the two are specified together.",
      ],
    },
    {
      heading: "Delivery",
      paragraphs: [
        "Tri-axles leave 16297 Cortez Blvd. Every load is ticketed, same as fill. There is no per-ton price on this page because the address and the load count change the number. Call (352) 238-3147 with the delivery spot and how you plan to spread it. If you need it spread and compacted, say that. A dumped pile in the driveway is a different scope from a placed base.",
        "The truck needs a place to raise the bed. Overhead wires and low limbs stop a dump the same way they stop a roll-off. Soft shoulders may not hold a loaded tri-axle. A photo of the approach is the fastest way to avoid a dry run.",
        "Because the material comes from our demolition stream, supply follows the jobs that produce concrete. If you need a large quantity on a date, book it instead of assuming the pile at the yard is infinite that week. The office will say what is actually on the ground.",
      ],
    },
  ],
};

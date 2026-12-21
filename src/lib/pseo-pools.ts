import type { PseoService } from "./services-pseo";

export type ServiceCategory = PseoService["category"];

/* ------------------------------------------------------------------ *
 * Titles / Meta / Subheadlines
 * ------------------------------------------------------------------ */

export const TITLE_PATTERNS: string[] = [
  "{Svc} in {place}, FL",
  "{place} {Svc}",
  "{Svc} — {place}, Florida",
  "{place}, FL {Svc}",
  "{Svc} Near {place}, FL",
  "{Svc} in {place} & {county} County",
  "Local {Svc} — {place}, FL",
  "{place} {name} Done Right",
  "{Svc} for {place}, Florida",
  "Hoopers {Svc} — {place}, FL",
  "{place} {name} Company",
  "{Svc} Serving {place}, FL",
  "{place}, FL — {Svc}",
  "Same-Day {Svc} in {place}, FL",
  "{Svc} in {place} | Hoopers Services",
  "Affordable {Svc} in {place}, FL",
  "{place} {name} — Flat-Rate Pricing",
  "Trusted {Svc} in {place}, {county} County",
  "{Svc} — {place}, FL | Family-Owned",
  "Fast {Svc} in {place}, Florida",
  "{place} {name} You Can Count On",
  "{Svc} in {place} — No Hidden Fees",
  "{county} County {Svc} — {place}, FL",
  "Book {Svc} in {place}, FL Today",
];

export const META_PATTERNS: string[] = [
  "{promise} Serving {place} and the rest of {county} County from our Brooksville yard. Call (352) 238-3147.",
  "{place}, FL {svc} — {promise} Same-day delivery goal across {county} County.",
  "Need {svc} in {place}? {promise} Family-owned {county} County locals — call (352) 238-3147.",
  "{Svc} in {place}, FL. {promise} Flat-rate, no hidden fees, same-day goal.",
  "Book {svc} in {place}, FL. {promise} Owned trucks, local crews, straight pricing.",
  "{place} {svc} by Hoopers. {promise} About {miles} miles from our Brooksville HQ.",
  "Looking for {svc} in {place}, {county} County? {promise} Call and talk to a real person.",
  "{promise} We serve {place} and all of {county} County, FL — same-day is the goal.",
  "{svc} in {place}, FL done right. {promise} Locally owned, ~{miles} mi from your job.",
  "Hoopers handles {svc} across {place}. {promise} One flat price, no runaround.",
  "{place} {svc} you can trust. {promise} Call (352) 238-3147 for a same-day quote.",
  "Fast, flat-rate {svc} in {place}, {county} County. {promise} No call centers.",
  "{promise} {place} sits inside our core {county} County route — book {svc} today.",
  "{svc} for {place} homeowners and contractors. {promise} Owned iron, local crews.",
  "Get {svc} in {place}, FL from a real local company. {promise} Straight pricing.",
  "{place}, FL {svc} — {promise} About {miles} miles out, same-day is the goal.",
  "Reliable {svc} in {place}. {promise} Family-owned since day one in {county} County.",
  "Skip the chains — {svc} in {place} from Hoopers. {promise} Call and talk to us.",
  "{Svc} in {place}, {county} County, FL. {promise} Upfront pricing, no surprise fees.",
  "Same-day {svc} is the goal in {place}. {promise} Book online or by phone today.",
];

export const SUBHEADLINES: string[] = [
  "Family-owned out of Brooksville, dispatching to {place} every working day.",
  "Flat-rate pricing, owned trucks, and a crew that actually shows up in {place}.",
  "Same-day delivery is the goal — {place} sits right inside our {county} County route.",
  "No call centers. Book with the same people who route your {place} driver.",
  "About {miles} miles from our yard, so {place} service happens fast.",
  "The price we quote is the price you pay — no surprise fees in {place}.",
  "Locally owned, {county} County-based, and answering the phone ourselves.",
  "Clean, branded equipment you're glad to have on your {place} property.",
  "One local crew for {place} — owned trucks, owned iron, no subcontractors.",
  "Straight answers on sizing, timing, and price for your {place} project.",
  "Serving {place} and the rest of {county} County from Brooksville, FL.",
  "Updates by phone and text so you always know when we reach {place}.",
  "Trusted by {place} homeowners and contractors alike.",
  "Fast, flat-rate service {place} can count on, rain or shine.",
  "Your neighbors in {county} County — not a national chain.",
  "Real people on the phone, real trucks on the road — {place} service without the runaround.",
  "We route your {place} job from Brooksville and stay on it until it's done.",
  "Booked, delivered, and picked up on time — that's the {place} standard.",
  "A {county} County company that treats your {place} property like its own.",
  "From the first call to final pickup, one accountable crew covers {place}.",
  "Owner-operated, insured, and about {miles} miles from your {place} job site.",
  "No pressure, no upsells — just honest {svc} for {place}.",
  "We answer, we quote, we show up — the Hoopers way in {place}.",
  "Local knowledge of {place} roads, HOAs, and permit desks built in.",
  "Quick to schedule, quicker to finish — {place} counts on Hoopers.",
  "Serving {place} with the same flat pricing we give every {county} County customer.",
];

/* ------------------------------------------------------------------ *
 * Intro (geo-aware opener) — draw 1
 * ------------------------------------------------------------------ */

export const INTRO_BLOCKS: string[] = [
  "Hoopers delivers {svc} to {place} every working day. We're about {miles} miles away in Brooksville, the county seat of Hernando, and {place} sits inside our core {county} County route — same-day drops are the goal, never an upcharge.",
  "If you're booking {svc} in {place}, you're booking the same family-owned crew that's been hauling out of Brooksville for years. {place} is about {miles} miles from our yard, well inside our {county} County dispatch radius.",
  "{place} homeowners and contractors lean on Hoopers for {svc} because we're close — about {miles} miles up the road — and we answer the phone ourselves. {county} County is our backyard.",
  "When {place} needs {svc}, Hoopers is the local call. Our Brooksville yard is roughly {miles} miles out, so trucks reach {place} fast and pickups don't drag on.",
  "Hoopers has run {svc} across {county} County for years, and {place} is squarely on our daily route — about {miles} miles from the yard. You get a local crew, not a call center.",
  "For {svc} in {place}, you want a company that knows the area. We're a family-owned outfit about {miles} miles away in Brooksville, and {place} is part of our core {county} County service map.",
  "{place} sits well within Hoopers' {county} County coverage — about {miles} miles from our Brooksville base — so {svc} is quick to schedule and quick to complete.",
  "Need {svc} in {place}? Hoopers dispatches owned trucks from Brooksville, roughly {miles} miles away, keeping {place} service same-day whenever the schedule allows.",
  "Hoopers is the {county} County crew {place} calls for {svc}. We're local, we're about {miles} miles out, and we run our own equipment start to finish.",
  "From our Brooksville yard about {miles} miles from {place}, Hoopers handles {svc} with flat pricing and a same-day delivery goal across {county} County.",
  "{place} is one of the {county} County communities we serve daily. For {svc}, our crew rolls out of Brooksville — around {miles} miles away — and keeps you posted the whole way.",
  "Booking {svc} in {place} should be simple. With Hoopers you reach a real person in Brooksville, about {miles} miles up the road, and a truck that shows when promised.",
  "Hoopers built its name on {svc} across {county} County, and {place} has been part of the route from the start. We're about {miles} miles out in Brooksville, so scheduling is quick and pickups don't linger.",
  "There's no middleman when you book {svc} in {place} with Hoopers. You talk to the office, the office talks to the driver, and the driver rolls out of Brooksville about {miles} miles away — all under one roof.",
  "For {place} property owners, {svc} shouldn't be a guessing game. Hoopers quotes a flat number, dispatches owned trucks from our Brooksville yard {miles} miles off, and sticks to the window we promise.",
  "{place} contractors and homeowners call Hoopers for {svc} because we're close, we're local, and we pick up the phone. Our {county} County base is roughly {miles} miles from your job.",
  "When the job in {place} calls for {svc}, Hoopers brings owned equipment and a crew that knows the area. Brooksville is about {miles} miles away, keeping {county} County service same-day whenever we can.",
  "Hoopers has spent years handling {svc} for {county} County, and {place} is squarely on the map. From our Brooksville yard about {miles} miles out, you get straight pricing and a real local crew.",
  "Getting {svc} in {place} is as simple as one phone call to Hoopers. We're a family-owned outfit about {miles} miles up the road, and {place} is a regular stop on our {county} County route.",
  "{place} sits comfortably inside Hoopers' daily coverage. For {svc}, our Brooksville crew is roughly {miles} miles away — close enough for same-day, local enough to know your streets.",
  "Need {svc} handled in {place} without the runaround? Hoopers runs its own trucks and iron out of Brooksville, about {miles} miles from you, and answers to you directly across {county} County.",
  "Hoopers is the {county} County name {place} trusts for {svc}. Owned trucks, owned equipment, and a Brooksville yard about {miles} miles out mean fast scheduling and no subcontractors.",
];

/* ------------------------------------------------------------------ *
 * Body copy (density paragraphs) — draw 4 (shared + category)
 * ------------------------------------------------------------------ */

export const BODY_SHARED: string[] = [
  "We work tight driveways, gated communities, and active job sites without leaving ruts or tracking debris into the street.",
  "Drivers communicate ETAs, and the office can text you a swap or pickup window the same day you ask.",
  "Every job in {place} comes with a phone call before the truck rolls, so you know exactly when to expect us.",
  "Flat-rate billing means the price quoted is the price you pay — no surprise environmental or \u201cregulatory\u201d line items.",
  "Because we own the trucks and run our own dispatch, scheduling around {place} HOAs, permit windows, or contractor staging plans is straightforward.",
  "If something has to move, you talk to the same person twice — not a rotating cast of call-center reps.",
  "We've built our reputation in {county} County on showing up when we say and leaving the site cleaner than we found it.",
  "Homeowners, contractors, property managers, and municipalities across {place} all get the same straight pricing and quick turnaround.",
  "Need to add a service mid-project? We can bundle hauling, materials, and equipment on one ticket to keep {place} jobs moving.",
  "Our crews are based in Brooksville, so a question about your {place} job gets a same-day answer from someone who knows it.",
  "We plan placement, access, and timing up front so the work in {place} goes smoothly from start to finish.",
  "You get one accountable local company for the whole job — no subcontractors passing your {place} project around.",
  "Weekends and tight deadlines aren't a problem — we build the {place} schedule around your project, not the other way around.",
  "Our office is staffed by people who know {county} County, so questions about your {place} job get answered fast and correctly.",
  "We show up with the right truck and the right equipment the first time, so your {place} job isn't held up waiting on a second trip.",
  "Repeat customers across {place} get priority scheduling and the same flat pricing they've always had — loyalty counts here.",
  "Insurance certificates, permit paperwork, and disposal records are all available on request for {place} commercial and permitted work.",
  "We treat your {place} property with respect — protecting driveways, lawns, and landscaping and cleaning up before we leave.",
  "Every {place} quote is itemized and honest, so you know exactly what you're paying for before we roll a truck.",
  "From single-family homes to multi-site {place} contracts, the pricing stays flat and the service stays personal.",
  "We're small enough to answer the phone and big enough to own the trucks, iron, and crews your {place} job needs.",
  "When plans change mid-job in {place}, we adjust on the fly — one call and the schedule updates.",
  "Years of hauling, demo, and site work across {county} County mean we've seen jobs like yours in {place} before.",
  "We keep our word on price and timing — that's how Hoopers earned its reputation across {place} and {county} County.",
];

export const BODY_CATEGORY: Record<ServiceCategory, string[]> = {
  dumpster: [
    "For {place} cleanouts we'll help you pick between a 20 and a 30-yard so you're not paying for a second haul or a size you don't need.",
    "Driveway placement is our specialty — boards go under the rails to protect concrete and pavers on every {place} drop.",
    "Mixed construction debris, household junk, roofing, and yard waste can all go in the same can — no three-way sorting.",
    "Our flat rate includes delivery, pickup, dump fees, and a generous tonnage allowance, so most {place} homeowners never see an overage.",
    "The 14-day residential window (30 days on commercial terms) gives {place} projects room to breathe, and swaps or extensions are a quick phone call away.",
    "For heavier loads like concrete and masonry, we bring a heavy-duty can rated for dense material.",
    "Contractors running multiple {place} sites get standing-account pricing and same-day swap-outs to keep crews productive.",
    "We flag whether your {place} placement needs a right-of-way permit before the truck ever rolls.",
    "The 20-yard's low-profile walls make hand-loading heavy debris easy on any {place} driveway.",
    "Roofing tear-offs, remodels, and whole-house cleanouts all fit our {place} container lineup.",
    "We deliver empty and level so your {place} can loads evenly and hauls out without a hitch.",
    "Overage surprises are rare because our {place} flat rate builds in a generous tonnage allowance.",
    "Weekend drops and Monday pickups keep {place} weekend projects on schedule.",
    "If you finish early, one call gets your {place} can picked up the same or next day.",
    "We'll tell you honestly when a {place} job needs a smaller can — we won't upsell you into a size you don't need.",
    "Gravel, dirt, concrete, and mixed C&D all have a home in the right Hoopers can for your {place} site.",
  ],
  demolition: [
    "Our {place} demolition crew handles demo, haul-off, and rough grade under one roof — no coordinating three separate vendors.",
    "We coordinate permits, utility disconnects, and asbestos or lead surveys whenever a {place} tear-down requires them.",
    "More than 80% of demolition debris is recycled — concrete crushed for base, metal to scrap, clean wood diverted from the landfill.",
    "Excavators, skid-steers, and roll-offs all run in-house, so a {place} job stays on one schedule and one invoice.",
    "Selective interior strip-outs protect what's staying while clearing what's not — ideal for {place} renovations and turnovers.",
    "We leave a clean, rough-graded pad in {place} ready for fill, slab, sod, or the next contractor.",
    "Tight residential lots in {place} are no problem — our operators are careful with neighbors, utilities, and finish surfaces.",
    "From pool decks and garages to whole structures, one number covers the full {place} tear-down.",
    "We phase {place} demolition around your build schedule so the next trade can start the moment we're done.",
    "Dust control, silt fencing, and erosion measures are part of every {place} tear-down, not an afterthought.",
    "Salvageable fixtures and materials are set aside on {place} strip-outs whenever you want them kept.",
    "Our operators read the site before the first bite — utilities, setbacks, and finish surfaces mapped for your {place} job.",
    "Concrete from your {place} demo can be crushed on-site or hauled to our yard and recycled into base material.",
    "We handle the dump tickets and waste manifests so your {place} project has a clean paper trail.",
    "Commercial and residential {place} tear-downs run under the same licensed, insured crew — no scope gaps.",
    "When the structure's down, we rough-grade the {place} pad so it drains and compacts for whatever comes next.",
  ],
  "site-work": [
    "We clear brush, palmettos, and stumps so your {place} parcel is open for survey, build, or fence work.",
    "You choose mulch-in-place or full haul-off of vegetative debris — we explain the trade-offs for your {place} lot.",
    "Rough grading and drainage are set correctly before any vertical work begins on your {place} site.",
    "Wetland buffers and tree-save areas are respected on every {place} clearing job.",
    "Root balls and stumps are pulled and removed — never left half-buried for the next crew to find.",
    "Access roads and building pads are cut to spec so equipment and materials reach the {place} work area.",
    "We keep {place} acreage from becoming a wildfire and code-enforcement liability.",
    "One crew takes your {place} lot from overgrown to pad-ready rough grade.",
    "Selective clearing on {place} lots protects the trees you want to keep while opening the rest.",
    "We cut driveways and access roads first so equipment reaches every corner of your {place} parcel.",
    "Mulchers turn brush and small trees into ground cover right on your {place} site when you choose mulch-in-place.",
    "Silt fence and swales go in early to keep your cleared {place} ground from washing out in the rain.",
    "Fence lines, survey lines, and building corners are cleared clean for the crews that follow on {place} jobs.",
    "We haul off stumps, root balls, and debris so nothing is left buried on your {place} lot.",
    "Rough grade is set to drain away from pads and structures on every {place} clearing job.",
    "Acreage or a single lot, our {place} clearing crew sizes the iron to the job.",
  ],
  materials: [
    "We deliver screened, clean fill dirt to {place} by the tri-axle load — no rock, roots, or trash mixed in.",
    "Need #57 stone, crushed concrete base, and fill? {place} gets it all from one call and one supplier.",
    "Every {place} delivery comes with a load ticket so you can verify yardage against your job's needs.",
    "We'll help you calculate how many yards your {place} pad, driveway, or pour actually requires.",
    "Material can be staged or spread where you want it, not dumped in one giant pile to shovel.",
    "For bigger {place} pours and fills, we stage multiple loads on a single ticket.",
    "Crushed concrete makes an economical, well-compacting base for {place} driveways and pads.",
    "Clean fill mixed with crushed concrete is our standard backfill for engineered pool removals in {place}.",
    "We time {place} deliveries to your crew's schedule so material lands when you're ready to place it.",
    "#57 stone, crushed concrete base, and screened fill all come off the same tri-axle to your {place} site.",
    "Our crushed concrete comes from our own demolition stream — a lower-cost, closed-loop base for {place} jobs.",
    "Tell us the pad dimensions and depth and we'll dial in the exact yardage your {place} project needs.",
    "Multiple loads can be staged on one ticket for larger {place} pours, fills, and driveway builds.",
    "Every {place} load is clean and consistent — no surprise rock, roots, or trash mixed in.",
    "We can spread and rough-level material on the {place} site instead of leaving it in one pile.",
    "Base material for {place} driveways is delivered ready to compact and grade.",
  ],
  junk: [
    "Our {place} junk crew does the lifting — you point, we carry it out, load the truck, and haul it away.",
    "Furniture, appliances, e-waste, and yard debris from a {place} cleanout all go in one trip.",
    "Same-day and next-day pickups keep {place} rental turnovers and estate cleanouts on schedule.",
    "We divert donatable and recyclable items whenever possible instead of sending everything to the landfill.",
    "No cherry-picking — we take the whole {place} load, not just the valuable pieces.",
    "Pricing is flat and upfront by the load, so {place} customers know the number before we start.",
    "When a full dumpster is more than you need in {place}, a crew and a truck is the faster answer.",
    "Estate, foreclosure, and hoarder cleanouts in {place} are handled with care and discretion.",
    "We work room by room on {place} cleanouts so nothing you wanted to keep gets hauled by mistake.",
    "Garages, sheds, attics, and yards are all fair game for a Hoopers {place} junk haul.",
    "Property managers lean on us for fast {place} turnovers between tenants — booked and cleared in one visit.",
    "Old fencing, decking, and construction leftovers get loaded and hauled from your {place} property in one trip.",
    "We sweep up after the load is out so your {place} space is left broom-clean, not just emptied.",
    "Appliances with freon and e-waste are routed to the right {place}-area disposal, never dumped roadside.",
    "Recurring commercial cleanouts across {place} can run on a standing schedule with flat per-visit pricing.",
    "One crew, one truck, one flat price — that's how {place} junk removal should work.",
  ],
};

/* ------------------------------------------------------------------ *
 * Pain points — draw 3 (shared + category)
 * ------------------------------------------------------------------ */

export const PAIN_SHARED: string[] = [
  "You've been staring at the same mess for weeks, waiting for a free weekend that never comes.",
  "The last company quoted one price on the phone and a bigger one on the invoice.",
  "You called three outfits and nobody picked up — or worse, nobody showed.",
  "The project's already behind and the debris is piling up faster than you can move it.",
  "You don't want beat-up, rusty equipment sitting out for the whole neighborhood to see.",
  "Renting from a national chain means a call center that doesn't know {place} from Miami.",
  "You need this handled before the inspection, the closing, or the in-laws arrive.",
  "Every day the job sits is a day it can't move to the next phase.",
  "You're tired of vague \u201csometime this week\u201d windows that blow your schedule.",
  "Hidden environmental and \u201cregulatory\u201d fees keep turning a simple job into a guessing game.",
  "You've been bounced between departments and never reached a person who could actually book the job.",
  "The last crew left a mess behind and you had to clean up after the people you paid.",
  "You need one company that can handle the whole job, not three vendors pointing fingers.",
  "Out-of-town outfits don't know {place}, your HOA, or where the truck can even sit.",
  "You've been burned by a lowball quote that ballooned once the work started.",
  "Nobody will give you a straight answer on when they'll actually show up in {place}.",
  "You're juggling a deadline, a budget, and a pile of debris that keeps growing.",
  "The company you called doesn't own its own trucks, so your date depends on someone else's schedule.",
  "You want to support a local {county} County business, not feed another national chain.",
  "You've got questions about sizing and permits and no one patient enough to answer them.",
];

export const PAIN_CATEGORY: Record<ServiceCategory, string[]> = {
  dumpster: [
    "You're not sure whether a 20 or a 30-yard fits the load, and nobody will just tell you straight.",
    "The can you rented last time was too small and you ended up paying for a second haul.",
    "You need it on the driveway without cracking the concrete or rutting the lawn.",
    "The rental clock is ticking and you still don't know when pickup actually happens.",
    "You've got mixed debris and don't want to sort drywall, wood, and roofing three ways.",
    "The HOA is on you about how long the container can sit out front.",
    "You overfilled last time and got hit with a surprise weight charge you never saw coming.",
    "You needed a mid-project swap and the last company took four days to bring an empty.",
    "Permits, placement, and tonnage are a lot to figure out for what should be a simple drop.",
    "You want one flat number, not a per-pound lottery at the scale house.",
    "The driveway is your only spot and you're terrified a can will crack the concrete.",
    "You called around and every quote had a different set of extra fees buried in it.",
    "You don't know if the truck can even get down your street or through the gate.",
    "The last drop showed up late and threw your whole weekend project off.",
    "You need it gone before the inspection, but pickup keeps getting pushed.",
    "You're not sure what's allowed in the can and don't want a rejected load.",
  ],
  demolition: [
    "You've got a structure that needs to come down and no idea who's licensed to do it right.",
    "The last contractor left a half-demolished mess and disappeared with the deposit.",
    "You're worried about asbestos, permits, and utility disconnects nobody warned you about.",
    "You need the lot cleared and graded before the next crew can even start.",
    "One company quotes demo, another haul-off, a third grading — and none of them talk.",
    "The debris from a tear-down is more than a couple of dumpsters can handle.",
    "You need it done fast, but not so fast that it damages what's staying.",
    "You're not sure what can be salvaged, recycled, or has to go to the landfill.",
    "Heavy equipment on a tight residential lot makes you nervous about the neighbors.",
    "The project stalls every time demo, hauling, and grading get handed between vendors.",
    "You're not sure the contractor you called is even licensed and insured for a tear-down.",
    "You want the salvageable stuff saved, but the last crew smashed everything indiscriminately.",
    "The quote didn't mention permits or utility disconnects and now the job's stalled.",
    "You need the site graded and ready, not just knocked down and abandoned.",
    "Nobody will commit to a start date, and your build schedule is slipping.",
    "You're worried the debris and dust will end up all over the neighbors' property.",
  ],
  "site-work": [
    "The lot is choked with brush, palmettos, and stumps you can't clear by hand.",
    "You need the parcel opened up before a survey, a build, or a fence can go in.",
    "Rain keeps turning your cleared ground into a rutted mess.",
    "You're not sure where the debris goes once the trees and brush come down.",
    "The last crew left stumps and root balls half-buried across the lot.",
    "You need mulch-in-place or full haul-off and nobody explains the difference.",
    "Grade, drainage, and access all have to be right before vertical work begins.",
    "Overgrown acreage is a wildfire and code-enforcement headache waiting to happen.",
    "You need the lot survey-ready but can't see the corners through the brush.",
    "You're worried about clearing into a wetland buffer or a protected tree without knowing it.",
    "The access road washes out every time it rains and equipment can't get in.",
    "You want the trees you like kept and the rest gone, but crews clear it all or nothing.",
    "Nobody will haul off the debris — they clear it and leave the piles for you.",
    "The lot's been sitting overgrown so long the county is starting to send notices.",
  ],
  materials: [
    "You need clean fill or base delivered by the truckload, not bagged from a big-box store.",
    "The last supplier's \u201cfill dirt\u201d showed up full of rock, roots, and trash.",
    "You're guessing at how many yards the job actually needs.",
    "Delivery windows keep slipping and your crew is standing around waiting on material.",
    "You need #57 stone, crushed concrete, and dirt from one call, not three suppliers.",
    "Nobody will give you a load ticket to verify what actually got dumped.",
    "The pad, driveway, or pour can't start until the base material is on site.",
    "You need it spread in the right spot, not dumped in one giant pile to shovel.",
    "You ordered once and got shorted — the load never matched what you paid for.",
    "You need clean fill for a pool fill-in and can't risk organics settling later.",
    "The big-box store only sells bags and you need it by the truckload.",
    "Prices swing wildly between suppliers and none of them will lock a number.",
    "You're not sure whether to use crushed concrete or stone for your base.",
    "Deliveries keep coming on the wrong day and your crew loses hours waiting.",
  ],
  junk: [
    "The garage, estate, or rental is packed and you don't have a truck or the time.",
    "You need it hauled, not picked at — furniture, appliances, the whole load.",
    "The tenant left behind a house full of stuff and the turnover clock is running.",
    "You can't wrestle the old fridge, couch, and treadmill out yourself.",
    "You want it gone today, not scheduled three weeks out.",
    "You're not sure what's donatable, recyclable, or just trash.",
    "The last \u201cjunk\u201d company cherry-picked the valuables and left the rest.",
    "A dumpster is overkill — you just need a crew to load it and go.",
    "The estate has to be cleared before the closing and the clock is ticking.",
    "You physically can't move the heavy stuff and don't want to hurt yourself trying.",
    "The garage has become a black hole and you don't know where to even start.",
    "You've called \u201cfree haul-away\u201d outfits that only wanted the metal and left the rest.",
    "You need it discreet — a sensitive cleanout, not a spectacle for the neighbors.",
    "The junk's been piling up for months and every weekend it wins again.",
    "You need the whole property emptied, not just the easy rooms.",
    "You want it done in one visit, not dragged out over multiple trips.",
  ],
};

/* ------------------------------------------------------------------ *
 * Benefits — draw 4 (shared + category)
 * ------------------------------------------------------------------ */

export const BENEFITS_SHARED: string[] = [
  "One flat rate that includes delivery, pickup, and dump fees — the number quoted is the number you pay.",
  "A family-owned crew out of Brooksville that answers the phone and shows up when we say.",
  "Owned trucks and owned equipment — no subcontractors, no finger-pointing.",
  "Same-day service is the goal when you call before mid-morning.",
  "The same person who books your job is the one routing your driver.",
  "Clean, branded equipment you're not embarrassed to have on the property.",
  "Straight answers on sizing, timing, and price — no runaround.",
  "Text and call updates so you're never guessing where the truck is.",
  "Local crews who know {county} County roads, HOAs, and permit desks.",
  "No surprise environmental or regulatory line items — ever.",
  "Licensed and insured, with certificates available for {place} commercial work.",
  "One accountable company from first call to final cleanup — no vendor hand-offs.",
  "Flexible scheduling that works around your {place} deadline, not ours.",
  "Priority booking and consistent pricing for repeat {place} customers.",
  "Written, itemized quotes so you know the number before we roll a truck.",
  "A crew that protects driveways, lawns, and landscaping on every {place} visit.",
  "Real experience across {county} County — we've handled jobs like yours before.",
  "Weekend and tight-turnaround availability when your {place} project can't wait.",
  "We leave the site cleaner than we found it — that's the Hoopers standard.",
  "Owner-level accountability: if something's off, you talk to someone who can fix it.",
];

export const BENEFITS_CATEGORY: Record<ServiceCategory, string[]> = {
  dumpster: [
    "Driveway-safe placement with boards under the rails to protect your concrete.",
    "20 and 30-yard roll-offs plus a heavy-duty concrete can for dense loads.",
    "Generous included tonnage, so most homeowners never hit an overage.",
    "14-day residential / 30-day commercial rental window, with easy swaps and extensions.",
    "Mixed C&D debris welcome — no three-way sorting required.",
    "Same-day swap-outs to keep active job sites moving.",
    "Flat pricing from $512 with the tonnage built in.",
    "Fast, no-drama pickup the day you call it done.",
    "Right-sized recommendations so you don't pay for a second haul.",
    "Low-profile walls on the 20-yard make loading by hand easy.",
    "Driveway boards on every drop to protect concrete and pavers.",
    "Clear guidance on right-of-way permits before the can arrives.",
    "Standing-account pricing and same-day swaps for busy {place} contractors.",
    "Weekend drops and next-day pickups to fit your project timeline.",
    "Honest sizing advice — we won't upsell you into a can you don't need.",
    "Mixed C&D, roofing, household, and yard waste all welcome in one can.",
  ],
  demolition: [
    "Demo, haul-off, and rough grade handled by one accountable crew.",
    "Licensed and insured for residential and commercial tear-downs.",
    "Permit coordination, utility disconnects, and asbestos/lead surveys arranged.",
    "Over 80% of demolition debris recycled — concrete, metal, and clean wood diverted.",
    "Excavators, skid-steers, and roll-offs all run in-house.",
    "A clean, graded pad left ready for the next phase.",
    "Careful selective demo that protects what's staying.",
    "Tight-lot experience that keeps neighbors and inspectors happy.",
    "Pool, slab, garage, or whole structure — one number covers it.",
    "Statewide reach for larger commercial projects.",
    "Dust control, silt fencing, and erosion measures on every tear-down.",
    "Salvageable fixtures set aside whenever you want them kept.",
    "Clean dump tickets and waste manifests for a solid paper trail.",
    "Phased around your build schedule so the next trade starts on time.",
    "On-site concrete crushing where allowed to cut haul costs.",
    "A rough-graded, drainage-ready pad left for whatever comes next.",
  ],
  "site-work": [
    "Brush, palmetto, and stump removal that opens the lot fast.",
    "Mulch-in-place or full haul-off — your call, clearly explained.",
    "Grading and drainage set right before vertical work starts.",
    "Access roads and building pads cut to spec.",
    "Root balls and stumps pulled, not left half-buried.",
    "Erosion control and code-compliance handled up front.",
    "One crew from clearing through rough grade.",
    "Heavy iron sized to the parcel, big or small.",
    "Wetland buffers and tree-save areas respected.",
    "Clean haul-off of all vegetative debris.",
    "Selective clearing that keeps the trees you want and opens the rest.",
    "Access roads and building pads cut so equipment reaches every corner.",
    "Silt fence and swales set early to keep cleared ground from washing out.",
    "Fence, survey, and building lines cleared clean for the crews that follow.",
    "Mulch-in-place option that turns brush into ground cover on site.",
    "Acreage or a single lot — iron sized to the job.",
  ],
  materials: [
    "Screened, clean fill dirt — no rock, roots, or trash.",
    "#57 stone, crushed concrete base, and fill from one call.",
    "Delivered by the tri-axle load straight from our Brooksville yard.",
    "Load tickets on every delivery, so quantities are verifiable.",
    "Yardage help so you order what the job actually needs.",
    "Staged or spread where you want it, not dumped in one pile.",
    "Multiple loads on a single ticket for bigger pours and fills.",
    "Reliable delivery windows that keep the crew working.",
    "Economical crushed-concrete base that compacts and drains well.",
    "Backfill blends engineered for pool removals and low-spot grading.",
    "Deliveries timed to your crew so material lands when you're ready.",
    "Closed-loop crushed concrete from our own demo stream — lower cost.",
    "Exact yardage help so you order what the job actually needs.",
    "Clean, consistent loads — no surprise rock, roots, or trash.",
    "Spread and rough-leveled on site instead of one pile to shovel.",
    "DOT-style base spec available on request.",
  ],
  junk: [
    "Full-service loading — you point, we carry it out.",
    "Furniture, appliances, and estate cleanouts hauled in one trip.",
    "Same-day and next-day pickups across the service area.",
    "Donatable and recyclable items diverted whenever possible.",
    "No cherry-picking — we take the whole load.",
    "Flat, upfront pricing by the load, not by the guilt trip.",
    "Rental turnovers cleared fast so you can re-list.",
    "A crew and a truck when a dumpster is more than you need.",
    "Estate, foreclosure, and hoarder cleanouts handled with care.",
    "Nothing roadside-dumped — disposed of the right way.",
    "Room-by-room cleanouts so nothing you wanted kept gets hauled.",
    "Broom-clean finish — we sweep up after the load is out.",
    "Standing schedules and flat per-visit pricing for commercial accounts.",
    "E-waste and freon appliances routed to proper disposal.",
    "Discreet service for sensitive cleanouts.",
    "Whole-property clearing in a single visit whenever possible.",
  ],
};

/* ------------------------------------------------------------------ *
 * Geo blocks — draw 2 (shared)
 * ------------------------------------------------------------------ */

export const GEO_BLOCKS: string[] = [
  "{place} is one of the communities we serve across {county} County, FL.",
  "We're about {miles} miles from {place}, so response times stay short.",
  "Our Brooksville base keeps {place} well inside same-day range.",
  "From {place} to the rest of {county} County, it's the same crew and the same pricing.",
  "We know {place}'s neighborhoods, HOAs, and permit desks firsthand.",
  "Serving {place} alongside the surrounding {county} County towns and communities.",
  "Local roads, local knowledge — {place} is on our daily {county} County route.",
  "Whether you're in the heart of {place} or just outside it, we've got you covered.",
  "{county} County is home base for us, and {place} is a regular stop.",
  "Trucks staged in Brooksville reach {place} without long-haul surcharges.",
  "We coordinate {place} jobs around traffic, gate codes, and site access.",
  "Same trusted service for {place} residents and {county} County contractors alike.",
  "Our roughly {miles}-mile reach to {place} means flexible, same-week scheduling.",
  "Proudly working throughout {place} and the greater {county} County area.",
  "Ask about the {place} neighborhoods and job sites we service each week.",
  "From {place} subdivisions to rural parcels, we know how to get the truck where it needs to be.",
  "We route around {place} traffic, school zones, and gate codes to keep jobs on time.",
  "Being about {miles} miles out means no long-haul surcharges tacked onto {place} jobs.",
  "Our drivers know the shortcuts and the tight turns that {place} addresses can throw at them.",
  "{place} is a short hop from our Brooksville yard, so rescheduling is rarely a headache.",
  "We serve homeowners, contractors, and property managers throughout {place} and {county} County.",
  "Whether it's a downtown {place} lot or an outlying acreage, we've been there before.",
  "Local dispatch means a {place} question gets a same-day answer from someone who knows the area.",
  "{place} sits inside the core radius we cover every single working day.",
  "We coordinate {place} deliveries around your permit windows and HOA rules.",
  "Our {county} County roots mean {place} gets a company that's invested in the community.",
];

/* ------------------------------------------------------------------ *
 * Authority — draw 2 (shared)
 * ------------------------------------------------------------------ */

export const AUTHORITY_BLOCKS: string[] = [
  "Family-owned and operated out of Brooksville, the Hernando County seat.",
  "We run our own fleet of Mack roll-off and tri-axle dump trucks.",
  "John Deere excavators and Cat skid-steers, all owned and operated in-house.",
  "Licensed and insured for residential and commercial work across Florida.",
  "No subcontractors — the crew you book is the crew that shows up.",
  "Years of hauling, demolition, and site work across {county} County and the Nature Coast.",
  "Straight, flat-rate pricing with no hidden environmental fees.",
  "A local office you can actually call — real people, same-day answers.",
  "Trusted by builders, property managers, and municipalities across the region.",
  "Owner-operated, so the person who quotes your job stands behind it.",
  "Transparent, itemized quotes — you see the number before we roll a truck.",
  "We recycle over 80% of demolition debris — concrete, metal, and clean wood diverted.",
  "Load tickets and disposal records available on request for every job.",
  "Certificates of insurance provided for commercial and permitted work.",
  "We show up when we say and finish when we promise — ask our repeat customers.",
  "Our closed-loop operation turns demo waste into base material we resell.",
  "Same crew, same trucks, every visit — consistency you can plan around.",
  "Deep roots on the Nature Coast and across the Tampa Bay region.",
  "We protect your property — driveways boarded, landscaping respected, site left clean.",
  "Fully permitted for demolition and hauling — we pull the paperwork so you don't have to.",
];

/* ------------------------------------------------------------------ *
 * CTA — draw 1 (shared)
 * ------------------------------------------------------------------ */

export const CTA_BLOCKS: string[] = [
  "Ready to schedule {svc}? Call or send a quick note with the {place} address — we'll confirm pricing and a window before you hang up.",
  "Have {svc} on the calendar this week? Get us on the phone — we'll lock the {place} date and the price together.",
  "Need {svc} fast? Same-day is the goal. Call the office or submit the quote form and we'll get back to you within the hour.",
  "Let's get your {place} {name} handled. Call (352) 238-3147 or request a written quote online.",
  "One call books it. Tell us about your {place} project and we'll quote it on the spot.",
  "Skip the runaround — reach a real person in Brooksville and get your {place} job on the schedule today.",
  "Get a flat, all-in price for {svc} in {place}. No surprise fees, no pressure.",
  "Call now for {svc} in {place} — we'll confirm timing, placement, and price in one conversation.",
  "Your {place} project doesn't wait, and neither do we. Call or click for a same-day quote.",
  "Book {svc} for {place} in minutes — phone or form, whichever's faster for you.",
  "Ready when you are — call (352) 238-3147 and we'll price your {place} {name} on the spot.",
  "Tell us the {place} address and the project; we'll handle the rest from there.",
  "Stop chasing quotes. One call to Hoopers books {svc} in {place} start to finish.",
  "Get a flat, all-in number for {place} today — no pressure, no hidden fees.",
  "We'll confirm the {place} date, the placement, and the price in a single conversation.",
  "Reach a real person in Brooksville and get your {place} job on this week's schedule.",
  "Call now or request a written quote — {svc} in {place} is easier than you think.",
  "From quote to completion, Hoopers keeps your {place} {name} simple and on schedule.",
  "Same-day is the goal — get us on the phone and let's lock your {place} slot.",
  "Don't let the job sit another week. Book {svc} for {place} with one quick call.",
];

/* ------------------------------------------------------------------ *
 * FAQ — draw 5 (shared + category). Token strings; {place} interpolated.
 * ------------------------------------------------------------------ */

export type FaqEntry = { q: string; a: string };

export const FAQ_SHARED: FaqEntry[] = [
  {
    q: "How soon can you deliver in {place}?",
    a: "Our goal is same-day in {place} when the truck is loaded by mid-morning. Next-day is almost always possible — we'll confirm the window when you call.",
  },
  {
    q: "Do you charge fuel or environmental fees?",
    a: "Dumpster rentals carry a 5% gas surcharge, and we include it in every quote so the number on the phone matches the invoice. There are no environmental fees — delivery, pickup, dump, and the included tonnage are all built in.",
  },
  {
    q: "Where can equipment sit on my property in {place}?",
    a: "Most {place} drops land on the driveway. We use boards to protect concrete and pavers. If your driveway is sloped or shared, we'll walk you through placement when you book.",
  },
  {
    q: "Do I need a permit?",
    a: "Only if a container has to sit in the right-of-way (street or sidewalk). Placement on private property usually doesn't require one. We'll flag it on the call if it does.",
  },
  {
    q: "What can't go in the dumpster?",
    a: "Hazardous materials (paint, chemicals, fuels), tires with rims, batteries, and large appliances containing freon. Everything else is fair game — drywall, lumber, roofing, concrete, soil, furniture.",
  },
  {
    q: "How long is the rental?",
    a: "14 days on residential rentals, 30 days on commercial terms. Need longer? Extensions are easy — call the office before the rental ends.",
  },
  {
    q: "Do you serve {place} specifically?",
    a: "Yes — {place} is on our regular route. We dispatch owned trucks from Brooksville and cover {place} along with the rest of {county} County.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Hoopers is a licensed and insured Florida company. Certificates are available on request for {place} commercial and permitted work.",
  },
  {
    q: "Can I get a written quote?",
    a: "Absolutely. Call the office or use the quote form and we'll send a flat, all-in price for your {place} job — usually within the hour.",
  },
  {
    q: "What areas around {place} do you cover?",
    a: "We serve {place} and the surrounding communities across {county} County, plus the wider Tampa Bay and Nature Coast region from our Brooksville yard.",
  },
  {
    q: "Do you offer same-day service in {place}?",
    a: "Same-day is the goal in {place} when you call before mid-morning and the truck is loaded. Otherwise next-business-day is almost always available.",
  },
  {
    q: "How do I pay?",
    a: "We keep it simple — pay when the job is booked or on completion. Ask the office about the options that work for your {place} project.",
  },
  {
    q: "Are you a local {place} company?",
    a: "We're family-owned out of Brooksville, the Hernando County seat, and {place} is on our regular {county} County route. You're hiring locals, not a national chain.",
  },
  {
    q: "Do you work weekends in {place}?",
    a: "We build the schedule around your project. Weekend drops, pickups, and jobs in {place} are available — just tell us the timeline when you call.",
  },
  {
    q: "Will the price change after you start?",
    a: "No. We quote a flat, itemized number up front for your {place} job. Barring a scope change you approve, the number we quote is the number you pay.",
  },
  {
    q: "How far is Hoopers from {place}?",
    a: "Our yard is in Brooksville, about {miles} miles from {place}. That keeps response times short and avoids long-haul surcharges on your job.",
  },
  {
    q: "Do you handle both residential and commercial jobs in {place}?",
    a: "Yes. We serve {place} homeowners, contractors, property managers, and municipalities with the same flat pricing and single-crew accountability.",
  },
  {
    q: "Can you handle the whole job start to finish?",
    a: "Yes — we own our trucks and equipment, so we can bundle hauling, materials, demo, and cleanup on one ticket and keep your {place} job on a single schedule.",
  },
  {
    q: "What if my plans change mid-project?",
    a: "One call updates the plan. Because our office routes our own crews, adjusting a {place} job's timing, size, or scope is straightforward.",
  },
  {
    q: "How do I book {svc} in {place}?",
    a: "Call (352) 238-3147 or submit the quote form. Tell us the {place} address and the project, and we'll confirm pricing and a window — often within the hour.",
  },
];

export const FAQ_CATEGORY: Record<ServiceCategory, FaqEntry[]> = {
  dumpster: [
    {
      q: "What size dumpster do I need in {place}?",
      a: "Most {place} cleanouts and remodels fit a 20-yard; new construction, additions, and large tear-offs lean 30-yard. Tell us the project and we'll size it right.",
    },
    {
      q: "How much does a dumpster cost in {place}?",
      a: "Flat-rate: $512 for a 20-yard (2 tons) and $617 for a 30-yard (3 tons), delivery, pickup, and dump included. Concrete/heavy-duty cans are $600 with no dump fee and no weight limit.",
    },
    {
      q: "Can you swap or add a container mid-project in {place}?",
      a: "Yes — same-day swap-outs and extra cans are a quick call away, which keeps active {place} job sites moving.",
    },
    {
      q: "Will a dumpster damage my driveway in {place}?",
      a: "No — we lay boards under the rails on every {place} drop to protect concrete and pavers, and we plan placement with you before delivery.",
    },
    {
      q: "What can't go in the dumpster in {place}?",
      a: "Hazardous materials, tires with rims, batteries, and freon appliances are excluded. Almost everything else — drywall, lumber, roofing, concrete, soil, furniture — is fine for your {place} can.",
    },
    {
      q: "How many pickup loads does a 20-yard hold?",
      a: "Roughly six pickup-truck loads. It's our most popular size in {place} for remodels, deck rebuilds, and mid-size cleanouts.",
    },
    {
      q: "Do I need to be home for delivery in {place}?",
      a: "Not necessarily. If you mark the placement spot, we can deliver and pick up your {place} can without you there — we'll confirm details on the call.",
    },
    {
      q: "What happens if I go over the tonnage in {place}?",
      a: "Most {place} homeowners never do — our flat rate builds in a generous allowance. If a load runs heavy, we'll tell you the overage rate up front, never as a surprise.",
    },
  ],
  demolition: [
    {
      q: "Do you handle permits for demolition in {place}?",
      a: "Yes. We coordinate demo permits, utility disconnects, and asbestos/lead surveys when required for {place} projects.",
    },
    {
      q: "What happens to the debris?",
      a: "We recycle more than 80% of demolition debris — concrete crushed for base material, metal sold to scrap, clean wood diverted from the landfill.",
    },
    {
      q: "Is the site left ready for the next phase?",
      a: "Yes. We leave a clean, rough-graded pad in {place} ready for the next contractor — fill, slab, sod, or vertical build.",
    },
    {
      q: "How long does a {place} demolition take?",
      a: "Most residential tear-downs run one to three days depending on size, access, and utility disconnects. We'll give you a firm window up front.",
    },
    {
      q: "Are you licensed and insured for demolition in {place}?",
      a: "Yes — Hoopers is a licensed, insured Florida demolition contractor. We'll provide certificates for your {place} commercial or permitted project on request.",
    },
    {
      q: "Do you demolish pools in {place}?",
      a: "Yes. We handle full removals and partial (engineered) fill-ins in {place} — breaking out the shell, hauling debris, and backfilling with clean fill or crushed concrete.",
    },
    {
      q: "Can you do selective or interior demolition in {place}?",
      a: "Absolutely. We do interior strip-outs and selective demo for {place} renovations and turnovers, protecting what stays while clearing what goes.",
    },
    {
      q: "Do you handle dust and erosion control on {place} tear-downs?",
      a: "Yes — dust suppression, silt fencing, and erosion measures are part of every {place} demolition, not an add-on.",
    },
  ],
  "site-work": [
    {
      q: "Do you haul away brush and stumps in {place}?",
      a: "Yes. We clear and haul brush, palmettos, and stumps from {place} lots, or mulch vegetative debris in place if you prefer.",
    },
    {
      q: "Can you grade my {place} lot after clearing?",
      a: "Yes — we leave a rough-graded, pad-ready surface in {place} with drainage set for the next phase of work.",
    },
    {
      q: "Do you respect wetland and tree-save areas in {place}?",
      a: "Always. We work to the site plan and protect {place} wetland buffers and designated tree-save zones.",
    },
    {
      q: "Can you clear a lot for a survey or build in {place}?",
      a: "Yes — we open {place} parcels for survey, fence work, or vertical construction, clearing brush, palmettos, and stumps and cutting access as needed.",
    },
    {
      q: "Do you mulch in place or haul debris off in {place}?",
      a: "Your choice. We can mulch vegetative debris on-site or haul it all off your {place} lot — we'll explain the trade-offs so you can decide.",
    },
    {
      q: "Do you remove stumps and root balls in {place}?",
      a: "Yes. We pull and haul stumps and root balls — never left half-buried for the next crew to find on your {place} site.",
    },
    {
      q: "Can you cut access roads and building pads in {place}?",
      a: "Yes — we cut access roads and pads to spec so equipment and materials reach the work area on your {place} parcel.",
    },
    {
      q: "How big a lot can you clear in {place}?",
      a: "From a single {place} lot to multi-acre parcels — we size the excavators, skid-steers, and mulchers to the job.",
    },
  ],
  materials: [
    {
      q: "How is material delivered in {place}?",
      a: "By tri-axle dump truck direct from our Brooksville yard. We can stage multiple loads on a single ticket for larger {place} pours or fills.",
    },
    {
      q: "Do you provide load tickets?",
      a: "Yes. Every load comes with a ticket so you can verify quantities against your job's needs.",
    },
    {
      q: "How many yards of material do I need for my {place} job?",
      a: "Tell us the dimensions and depth and we'll calculate the yardage for your {place} pad, fill, or driveway so you order the right amount.",
    },
    {
      q: "What materials can you deliver to {place}?",
      a: "Clean fill dirt, #57 stone, and crushed concrete base — delivered by the tri-axle load to {place}, with tickets on every load.",
    },
    {
      q: "Is your fill dirt clean in {place}?",
      a: "Yes — screened, clean fill with no rock, roots, organics, or construction debris. Ideal for {place} pool fill-ins, low-spot grading, and pad-build.",
    },
    {
      q: "Can you spread the material or just dump it in {place}?",
      a: "We can stage or rough-spread material where you want it on your {place} site — not just leave it in one giant pile to shovel.",
    },
    {
      q: "What's the difference between crushed concrete and stone for my {place} base?",
      a: "Crushed concrete is an economical, well-compacting recycled base; #57 stone drains freely. Tell us the {place} application and we'll recommend the right one.",
    },
    {
      q: "Can I get multiple loads on one {place} delivery ticket?",
      a: "Yes — for larger {place} pours and fills we stage multiple tri-axle loads on a single ticket so quantities stay easy to verify.",
    },
  ],
  junk: [
    {
      q: "What do you take in a {place} junk removal?",
      a: "Furniture, appliances, e-waste, yard debris, and general clutter. If it's not hazardous, we can usually haul it from your {place} property.",
    },
    {
      q: "Do I need to move everything outside first in {place}?",
      a: "No. Our crew does the lifting — point to what goes and we'll carry it out of the {place} home, garage, or yard ourselves.",
    },
    {
      q: "How is junk removal priced in {place}?",
      a: "Flat, upfront pricing by the load. We'll confirm the {place} price before we start hauling — no surprises.",
    },
    {
      q: "How soon can you do a junk pickup in {place}?",
      a: "Same-day and next-day pickups are usually available in {place} — great for rental turnovers and estate cleanouts on a deadline.",
    },
    {
      q: "Do you handle estate and hoarder cleanouts in {place}?",
      a: "Yes — estate, foreclosure, and hoarder cleanouts in {place} are handled with care and discretion, from a single room to the whole property.",
    },
    {
      q: "What happens to my stuff after a {place} cleanout?",
      a: "We divert donatable and recyclable items whenever possible and dispose of the rest properly — nothing gets roadside-dumped from your {place} job.",
    },
    {
      q: "Do you take appliances and e-waste in {place}?",
      a: "Yes — furniture, appliances (including freon units), and e-waste from your {place} property are routed to the right disposal, not the curb.",
    },
    {
      q: "Can you clear a rental between tenants in {place}?",
      a: "Yes — we clear {place} rentals fast so you can re-list, and commercial accounts can set a standing schedule with flat per-visit pricing.",
    },
  ],
};



export const PROCESS_BLOCKS: string[] = [
  "Call the Brooksville office or send the quote form with your {place} address and a quick description of the job — you'll talk to a real person, not a call center.",
  "We size the job right the first time, walking you through the options so the {place} truck or crew shows up matched to the work — no wasted trips.",
  "You get a flat, itemized number before anything rolls. The price we quote for your {place} job is the price on the invoice, dump fees and tonnage included.",
  "We lock a delivery window that fits your {place} schedule — same-day is the goal when you call before mid-morning, next-business-day almost always.",
  "The driver calls ahead with an ETA so you know exactly when we'll reach {place}, and we place equipment on boards to protect your driveway.",
  "When the {place} job is done, one call books pickup or the next phase — swaps, extensions, and add-ons are handled on the same ticket.",
  "We confirm placement and access up front — gate codes, HOA rules, and permit windows are sorted before the {place} truck leaves the yard.",
  "Our crew leaves your {place} site broom-clean, hauls everything to the right facility, and sends load tickets or disposal records on request.",
  "Need to change the plan mid-job? One call updates your {place} schedule, size, or scope — because our office routes our own crews directly.",
  "We follow up after the {place} job to make sure it landed right — the same people who booked it stand behind it.",
  "For {place} contractors, we set standing-account pricing so repeat jobs skip the re-quote and go straight to the schedule.",
  "Payment is simple — settle when the {place} job is booked or on completion, whichever works for your project.",
  "Every {place} job gets a single point of contact from first call to final cleanup, so nothing falls through the cracks between vendors.",
  "We map the {place} site before the first truck — placement, access, and staging planned so the work goes smoothly start to finish.",
];



export const USE_CASES_SHARED: string[] = [
  "Whole-property cleanups in {place} ahead of a sale, closing, or inspection",
  "Contractor jobs across {place} that need reliable, on-schedule service",
  "Estate and downsizing projects for {place} families",
  "Property-manager turnovers on {place} rentals between tenants",
  "HOA and community projects throughout {county} County",
  "Storm and debris cleanup after weather rolls through {place}",
];

export const USE_CASES_CATEGORY: Record<ServiceCategory, string[]> = {
  dumpster: [
    "Kitchen and bathroom remodels in {place}",
    "Roof tear-offs and re-roofs on {place} homes",
    "Garage, attic, and whole-house cleanouts",
    "Deck, fence, and shed tear-downs",
    "New-construction and addition debris on {place} builds",
    "Flooring, drywall, and interior renovation waste",
    "Concrete, brick, and masonry removal (heavy-duty can)",
    "Yard-waste and landscaping overhaul haul-off",
    "Estate and foreclosure cleanouts across {place}",
    "Commercial and retail build-out debris in {county} County",
  ],
  demolition: [
    "Single-family house tear-downs in {place}",
    "Detached garage and outbuilding demolition",
    "Concrete slab, driveway, and sidewalk removal",
    "Pool demolition — full removal or engineered fill-in",
    "Mobile-home and manufactured-home removal",
    "Interior strip-outs for {place} renovations and turnovers",
    "Commercial and light-industrial demolition in {county} County",
    "Fire- and storm-damaged structure removal",
    "Barn, shed, and agricultural building tear-downs",
    "Selective demo that protects the parts of the {place} structure you're keeping",
  ],
  "site-work": [
    "Lot clearing for new builds in {place}",
    "Brush, palmetto, and undergrowth removal",
    "Stump and root-ball extraction",
    "Access-road and building-pad cutting",
    "Rough grading and drainage for {place} parcels",
    "Fence-line and survey-line clearing",
    "Overgrown-acreage cleanup and fire-risk reduction",
    "Selective clearing that keeps the {place} trees you want",
    "Erosion control and silt-fencing on {place} sites",
    "Mulch-in-place land management for larger tracts",
  ],
  materials: [
    "Clean fill dirt for {place} pads, low spots, and grading",
    "Crushed-concrete base for {place} driveways and slabs",
    "#57 stone for drainage, pads, and driveways",
    "Backfill for pool removals and demolition voids",
    "Driveway builds and repairs across {place}",
    "Pad prep for sheds, barns, and outbuildings",
    "Road-base material for {place} access drives",
    "Bulk material staged to your {place} crew's schedule",
    "Low-spot and washout repair on {place} properties",
    "Multi-load pours and fills for larger {county} County jobs",
  ],
  junk: [
    "Garage, shed, and attic cleanouts in {place}",
    "Furniture and appliance removal (including freon units)",
    "Estate, foreclosure, and hoarder cleanouts",
    "Rental turnovers for {place} property managers",
    "E-waste and electronics haul-off",
    "Old fencing, decking, and construction leftovers",
    "Yard-debris and storm-cleanup removal in {place}",
    "Whole-property clear-outs ahead of a {place} sale",
    "Hot-tub and playset teardown and haul-off",
    "Recurring commercial cleanouts on a standing schedule",
  ],
};

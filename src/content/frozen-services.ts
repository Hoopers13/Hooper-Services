import { CONTENT_VERSION_DATE } from "@/lib/site";
import { FROZEN_DEPTH } from "./frozen-depth";
import { FROZEN_CLOSE } from "./frozen-close";
import { FROZEN_LAST } from "./frozen-last";
import { FROZEN_PAD } from "./frozen-pad";

export type FrozenSection = { heading: string; paragraphs: string[] };
export type FrozenFaq = { q: string; a: string };

export type FrozenServicePage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  updated: string;
  sections: FrozenSection[];
  faqs: FrozenFaq[];
  links: { href: string; label: string }[];
};

const UPDATED = CONTENT_VERSION_DATE;

const RATES =
  "The published card at the Brooksville yard is $512 for a 20-yard roll-off with 2 tons included, and $617 for a 30-yard roll-off with 3 tons included. Both include 14 days for residential rentals and 30 days on commercial terms. A day past that window is $15. A ton past the allowance is $75. The heavy-duty concrete can is the same 20-yard box, quoted by the load, with no dump fee and no weight limit. Contractor and repeat-account pricing is quoted separately.";

const YARD =
  "Every truck leaves 16297 Cortez Blvd, Brooksville, FL 34601. The dispatch number is (352) 238-3147. There is no second office in Spring Hill, Tampa, or anywhere else on the list. Same- or next-business-day is the scheduling goal once the street address is known. It is not a promise that ignores drive time or a full board.";

function page(
  partial: Omit<FrozenServicePage, "updated">,
): FrozenServicePage {
  return { ...partial, updated: UPDATED };
}

export const FROZEN_SERVICES: FrozenServicePage[] = [
  page({
    slug: "dumpster-rental",
    title: "Dumpster Rental in Brooksville, FL",
    description:
      "Dumpster rental from Hoopers: $512 for a 20-yard with 2 tons, $617 for a 30-yard with 3 tons, 14 days included. Call (352) 238-3147.",
    h1: "Dumpster rental in Brooksville, Florida",
    lead:
      "A dumpster rental from Hoopers is a roll-off container dropped from the Brooksville yard: $512 for the 20-yard with 2 tons, or $617 for the 30-yard with 3 tons, for 14 days.",
    links: [
      { href: "/dumpsters", label: "Compare the cans" },
      { href: "/20-yard-dumpster", label: "20-yard details" },
      { href: "/30-yard-dumpster", label: "30-yard details" },
      { href: "/blog", label: "How the price is built" },
      { href: "/contact", label: "Request a quote" },
    ],
    sections: [
      {
        heading: "What a dumpster rental includes",
        paragraphs: [
          RATES,
          "The 20-yard box is 16 feet long, 7.5 feet wide, and 5 feet high. That is about six to seven pickup-truck loads. It is the can most remodels, roof tear-offs, and house cleanouts actually need. The 30-yard box is 22 feet long, 7.5 feet wide, and 6 feet high, about nine to ten pickup loads, for additions, whole-home debris, and estate cleanouts.",
          "The flat rate covers the drop, the rental window, and the included tons. It does not cover a street the truck cannot reach, a city permit you were told to pull, or a load of tires, paint, or batteries. Say those things when you book so the can that shows up is the one that can legally leave.",
          YARD,
        ],
      },
      {
        heading: "How the drop works",
        paragraphs: [
          "Call or send the quote form with the street address, the kind of debris, and the day you want the can. Dispatch looks at the drive from Cortez Boulevard and the trucks already on the board, then gives you a window. The driver needs a place to set the box that is clear overhead and firm under the wheels. Tell us if the driveway is new concrete, pavers, or a tight side yard.",
          "You load it. We do not climb in the can on a standard rental. Keep the debris below the rim so the tarp and the road are legal. When you are done, call for the pickup. If the job is still going on day 14, say so before the window ends. The extra-day rate is $15, which is cheaper than a surprise if you wait until the truck is already routed.",
          "A swap is a pickup plus a fresh can on the same visit. Active construction sites use swaps so the crew does not stop. Homeowners usually need one drop and one pickup. If you are a builder with more than one address, ask for an account. One office, one phone number, the same trucks.",
        ],
      },
      {
        heading: "Which can to ask for",
        paragraphs: [
          "Count the debris in pickup loads before you call. Around six loads of mixed remodel trash is the 20-yard. Roofing plus household junk, or a full house cleanout, is the 30-yard. A pile that is mostly concrete, block, or brick is the heavy-duty 20-yard even when the pile looks small. Dense material reaches 2 tons while the box still looks half empty.",
          "Do not order a 10-yard from this yard. We do not publish a 10-yard can. The sizes on the card are 20, 30, and the heavy-duty concrete 20. If a smaller pile is all you have, the 20-yard is still the can we drop, at the $512 rate, and you simply will not fill it.",
        ],
      },
      {
        heading: "Where the truck will go",
        paragraphs: [
          "The service area is Hernando, Pasco, Citrus, Sumter, Hillsborough, Pinellas, Marion, Polk, and Lake counties. Hernando is the home county, so Brooksville and Spring Hill are the shortest hauls. A Tampa or Pinellas address is a longer drive from the same yard, and the window is set from that drive. Rates are the same across our service area; scheduling depends on the address.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much is a dumpster rental from Hoopers?",
        a: "The published rates are $512 for a 20-yard with 2 tons and $617 for a 30-yard with 3 tons. Both include 14 days for residential rentals and 30 days on commercial terms. Extra days are $15. Extra tons are $75 each.",
      },
      {
        q: "How long can the dumpster stay?",
        a: "14 days for residential rentals and 30 days on commercial terms, on the 20-yard, the 30-yard, and the heavy-duty concrete can. Call before the window ends if you need more days.",
      },
      {
        q: "Do you have a 10-yard dumpster?",
        a: "No. The published cans are the 20-yard, the 30-yard, and a heavy-duty 20-yard for concrete. A small pile still uses the 20-yard.",
      },
      {
        q: "What cannot go in the can?",
        a: "Tires, paint, batteries, and other items the landfill will reject are not covered by the flat rate. Tell dispatch before the drop.",
      },
      {
        q: "Where is the yard?",
        a: "16297 Cortez Blvd, Brooksville, FL 34601. Call (352) 238-3147. Trucks do not stage overnight in other cities.",
      },
    ],
  }),
  page({
    slug: "20-yard-dumpster",
    title: "20 Yard Dumpster Rental in Brooksville, FL",
    description:
      "20 yard dumpster rental is $512 with 2 tons and 14 days. The box is 16 ft by 7.5 ft by 5 ft. Call Hoopers at (352) 238-3147.",
    h1: "20 yard dumpster rental in Brooksville, Florida",
    lead:
      "The 20-yard dumpster rental from Hoopers is $512, with 2 tons and 14 days included, in a box that is 16 feet long, 7.5 feet wide, and 5 feet high.",
    links: [
      { href: "/dumpster-rental", label: "All dumpster rentals" },
      { href: "/30-yard-dumpster", label: "When you need the 30-yard" },
      { href: "/dumpsters", label: "Size photos and dimensions" },
      { href: "/contact", label: "Book the 20-yard" },
    ],
    sections: [
      {
        heading: "What the 20-yard holds",
        paragraphs: [
          "About six to seven pickup-truck loads. That is a kitchen and bath remodel, a deck tear-off, a single-layer roof on a modest house, or a garage cleanout with some furniture. The walls are low enough that a homeowner can throw debris over the side without a ladder. It is the can we drop most often because it fits a residential driveway and still takes a real remodel.",
          RATES,
          "If the debris is concrete, block, or brick, do not use this standard 20-yard. Ask for the heavy-duty concrete can. It is the same outer size, but it is rated for dense loads, and it is priced by the load rather than the $512 mixed-debris rate, with no dump fee and no weight limit. A standard can full of concrete will exceed 2 tons long before it looks full, and the $75-per-ton overage will cost more than booking the right box.",
        ],
      },
      {
        heading: "When the 20-yard is the wrong can",
        paragraphs: [
          "The 20-yard is the can we publish for a full-house cleanout, a larger remodel, a mid-size roof, and light demo. Use the 30-yard when the pile is a new addition, an estate, or roofing plus an interior gut that will not fit six or seven pickup loads. People who guess low and then order a second 20-yard spend more than starting with the larger can. If you are unsure, describe the pile in pickup loads.",
          YARD,
          "The 20-yard still comes from Brooksville, including jobs in Spring Hill, Pasco, Citrus, and the Tampa side of the map. The rate on this page is the published card. A longer drive does not add a fuel line to the $512. If the street cannot take the truck, we say so before the drop instead of after.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much is a 20 yard dumpster?",
        a: "$512 flat from Hoopers, with 2 tons and 14 days. Extra days are $15. Extra weight is $75 per ton.",
      },
      {
        q: "How big is a 20-yard dumpster?",
        a: "16 feet long, 7.5 feet wide, and 5 feet high. About six to seven pickup loads of mixed debris.",
      },
      {
        q: "Can I put concrete in a 20-yard?",
        a: "Only in the heavy-duty concrete can, which is quoted separately and has no dump fee and no weight limit. The $512 20-yard is for mixed construction and household debris.",
      },
    ],
  }),
  page({
    slug: "30-yard-dumpster",
    title: "30 Yard Dumpster Rental in Brooksville, FL",
    description:
      "30 yard dumpster rental is $617 with 3 tons and 14 days. The box is 22 ft by 7.5 ft by 6 ft. Call Hoopers at (352) 238-3147.",
    h1: "30 yard dumpster rental in Brooksville, Florida",
    lead:
      "The 30-yard dumpster rental from Hoopers is $617, with 3 tons and 14 days included, in a box that is 22 feet long, 7.5 feet wide, and 6 feet high.",
    links: [
      { href: "/dumpster-rental", label: "All dumpster rentals" },
      { href: "/20-yard-dumpster", label: "The smaller 20-yard" },
      { href: "/construction-dumpster", label: "Cans for active job sites" },
      { href: "/contact", label: "Book the 30-yard" },
    ],
    sections: [
      {
        heading: "What the 30-yard is for",
        paragraphs: [
          "About nine to ten pickup-truck loads. New construction, room additions, whole-home cleanouts, estate houses, and tenant-improvement debris. The walls are taller, so bulky furniture and roofing bundles sit inside the box instead of stacked above the rim. If the pile includes both a roof and a gutted kitchen, start here.",
          RATES,
          "The 30-yard needs more driveway than the 20-yard because it is 22 feet long. Measure the straight run before you book. Overhead wires and low tree limbs stop the truck even when the ground is fine. A photo of the drop spot saves a dry run.",
          YARD,
        ],
      },
      {
        heading: "Swaps on a live job",
        paragraphs: [
          "A construction site that fills a 30-yard in a few days should book a swap, not a second company. The same driver pulls the full can and sets an empty one. The 14-day clock and the 3-ton allowance apply to each can. Weight tickets are how an overage is explained. If you are a general contractor running more than one address, the account is still this office in Brooksville.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much is a 30 yard dumpster?",
        a: "$617 flat from Hoopers, with 3 tons and 14 days. Extra days are $15. Extra weight is $75 per ton.",
      },
      {
        q: "How big is a 30-yard dumpster?",
        a: "22 feet long, 7.5 feet wide, and 6 feet high. About nine to ten pickup loads.",
      },
      {
        q: "Is the 30-yard worth it over the 20-yard?",
        a: "Yes when the pile is a whole house, an addition, or roofing plus interior demo. The price difference is $105. A second 20-yard drop costs another $512.",
      },
    ],
  }),
  page({
    slug: "construction-dumpster",
    title: "Construction Dumpster Rental in Brooksville, FL",
    description:
      "Construction dumpster rental for active Central Florida job sites, swapped from the Brooksville yard. Call Hoopers at (352) 238-3147.",
    h1: "Construction dumpster rental in Brooksville, Florida",
    lead:
      "A construction dumpster rental from Hoopers is a 20- or 30-yard roll-off on a live job, swapped by the same Brooksville trucks, at the published card unless you have a standing account.",
    links: [
      { href: "/dumpster-rental", label: "Published dumpster rates" },
      { href: "/30-yard-dumpster", label: "30-yard for job sites" },
      { href: "/demolition", label: "Demo with haul-off included" },
      { href: "/contact", label: "Open a builder account" },
    ],
    sections: [
      {
        heading: "What builders actually get",
        paragraphs: [
          "One office, not a national call center. You talk to dispatch at (352) 238-3147. The cans are the same 20-yard and 30-yard boxes on the public card: $512 with 2 tons, or $617 with 3 tons, 14 days residential or 30 days on commercial terms, then $15 a day and $75 a ton. A standing account can be priced differently for repeat swaps. That number is quoted. It is not listed here because it depends on how many sites you run.",
          "The point of a construction can is the swap. When the box is full, the crew should not stop. Call for a pull and a fresh set on the same visit. Tell us the gate code, the superintendent's name, and whether the can sits on the street or inside the fence. Street placement may need a permit from that city. We will say so. We do not pull city permits in your name unless that was part of the quote.",
          YARD,
          "Debris on a construction can is lumber, drywall, packaging, roofing, and light demo. Concrete and block go in the heavy-duty can, not mixed into a $512 box until it is overweight. If the site also needs the building torn down, that is the demolition crew, not a rental. The dumpster is the container. The demolition page is the crew.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you swap construction dumpsters the same day?",
        a: "Same- or next-business-day is the goal from the Brooksville yard once dispatch has the address. It depends on the board and the drive.",
      },
      {
        q: "Is builder pricing the same as the $512 and $617 card?",
        a: "The card is the published rate. Repeat and multi-site accounts are quoted separately. Call (352) 238-3147.",
      },
    ],
  }),
  page({
    slug: "demolition",
    title: "Demolition Contractor in Brooksville, FL",
    description:
      "Demolition contractor in Brooksville for houses, pools, slabs, and interior strip-outs. Hoopers brings the machines and the haul-off. Call (352) 238-3147.",
    h1: "Demolition contractor in Brooksville, Florida",
    lead:
      "Hoopers is a demolition contractor based at 16297 Cortez Blvd in Brooksville. The crew tears down houses, pools, slabs, and interiors, then hauls the debris with our own trucks.",
    links: [
      { href: "/house-demolition", label: "House demolition" },
      { href: "/concrete-demolition", label: "Concrete demolition" },
      { href: "/pool-demolition", label: "Pool removal" },
      { href: "/commercial-demolition", label: "Commercial strip-outs" },
      { href: "/dumpster-rental", label: "If you only need a can" },
      { href: "/contact", label: "Describe the structure" },
    ],
    sections: [
      {
        heading: "What this crew tears down",
        paragraphs: [
          "Residential tear-downs, garage and outbuilding removal, interior gutting, pool shells, slabs, and selective commercial demo. The machines are excavators and skid steers that belong to the company. The debris leaves on our roll-offs and tri-axles. You are not hiring a demo guy who then subcontracts the dumpster.",
          "A demolition quote needs the address, what is coming down, and whether utilities are still connected. House demolition on this site includes permit and utility coordination in the published scope. A bare dumpster rental does not. If you only need a can because your own crew is doing the tear-out, use the dumpster rental page and the $512 or $617 card.",
          "The published claim on this service is that about 80 percent of demolition debris is recycled, meaning concrete, metal, and clean wood are pulled out of the landfill stream when the load allows it. That is a yard practice, not a promise that every stick on your lot will miss the landfill. Mixed trash still goes to a proper facility.",
          YARD,
          "Contact our office for Florida demolition licensing and insurance information. Ask the office if a GC or a county wants the certificate before the bid.",
        ],
      },
      {
        heading: "How a demo job is sequenced",
        paragraphs: [
          "Walk the structure, or take the photos and the address if the drive is long. Identify what stays, what is hazardous, and where the machines sit. Utilities are disconnected before a house or a commercial interior comes apart. The tear-down happens, debris is loaded, and the site is left so the next trade can work. A house demo aims at a rough grade. A pool demo aims at a backfill. Those are separate scopes with their own pages.",
          "Coverage is the nine-county map from Hernando out through Pasco, Citrus, Sumter, Hillsborough, Pinellas, Marion, Polk, and Lake. The crew still starts in Brooksville. A Pinellas or Polk address is a longer mobilization, and the price reflects the scope and mobilization.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you haul the demolition debris?",
        a: "Yes. Roll-offs and tri-axles are part of the same company. The debris does not sit for a second vendor.",
      },
      {
        q: "Can I just rent a dumpster instead?",
        a: "Yes, if your crew is doing the tear-out. A 20-yard is $512 and a 30-yard is $617. Demolition is the crew plus the haul-off.",
      },
      {
        q: "Are you licensed?",
        a: "The company states that demolition work is licensed and insured in Florida. Call (352) 238-3147 if you need the certificate for a bid.",
      },
    ],
  }),
  page({
    slug: "concrete-demolition",
    title: "Concrete Demolition Contractor in Central Florida",
    description: "Concrete slab and pavement demolition in Central Florida. Hoopers scopes access, sawcutting, breaking, haul-off, and site preparation from Brooksville.",
    h1: "Concrete demolition in Central Florida",
    lead: "Removing a concrete slab or pavement section is different from tearing down a whole building. Hoopers scopes the cut line, utilities, equipment access, debris haul-off, and the condition the site needs for its next use.",
    links: [
      { href: "/demolition", label: "All demolition services" },
      { href: "/crushed-concrete", label: "Crushed concrete base" },
      { href: "/land-clearing", label: "Site preparation" },
      { href: "/contact", label: "Request a concrete removal quote" },
    ],
    sections: [
      {
        heading: "What is being removed?",
        paragraphs: [
          "A driveway, warehouse floor, sidewalk, foundation, and pool shell each present a different removal job. Tell us which concrete stays, where the cut or break line should be, and whether the work must avoid nearby walls, utilities, or active traffic. We review the existing plans and site conditions before proposing the equipment sequence.",
          "Concrete thickness, reinforcement, access, and disposal route affect the scope. A narrow rear yard can require a different method from an open commercial slab. We discuss those constraints before a price is presented instead of assuming every square foot breaks the same way.",
        ],
      },
      {
        heading: "Cut, break, load, and leave the site ready",
        paragraphs: [
          "A defined demolition scope can include sawcutting at the boundary, breaking and loading concrete, hauling debris, and rough grading the exposed area. It should state whether subbase removal, backfill, or a new base is included. The next contractor needs to know what condition the site will be in when demolition ends.",
          "Hoopers operates roll-offs and hauling equipment alongside its demolition crew. Concrete is dense, so container weight and truck access need to be planned before debris is piled up. Recycling or reuse depends on the material and receiving facility; ask how the debris will be handled on your job.",
        ],
      },
      {
        heading: "What to send for a quote",
        paragraphs: [
          "Send the site address, photos, approximate dimensions, any available drawings, and the intended next use. Note utilities, restricted hours, nearby structures, and whether the concrete is structural. From the Brooksville yard, the team can review the job across its Central Florida service area and define the work in writing.",
        ],
      },
    ],
    faqs: [
      { q: "Can you remove only part of a concrete slab?", a: "A partial removal may be possible. The cut line, remaining slab, reinforcement, and future use need review before a method is chosen." },
      { q: "Is hauling included with concrete demolition?", a: "Haul-off can be included in a defined demolition proposal. Confirm container, loading, disposal, and final grade in the written scope." },
    ],
  }),
  page({
    slug: "house-demolition",
    title: "House Demolition in Brooksville, FL",
    description:
      "House demolition in Brooksville and Central Florida, including permits, utility coordination, tear-down, and haul-off. Call (352) 238-3147.",
    h1: "House demolition in Brooksville, Florida",
    lead:
      "House demolition from Hoopers is a full tear-down of a single-family home: permit and utility coordination, the demo itself, haul-off, and a rough grade, dispatched from Brooksville.",
    links: [
      { href: "/demolition", label: "All demolition" },
      { href: "/land-clearing", label: "Lot clearing after the house" },
      { href: "/dumpster-rental", label: "Dumpster only" },
      { href: "/contact", label: "Send the address" },
    ],
    sections: [
      {
        heading: "What is included in a house tear-down",
        paragraphs: [
          "The published scope is permitting and utility-disconnect coordination, the tear-down, haul-off, and a site left graded for whatever comes next. Asbestos or lead surveys are arranged when the job requires them. They are not skipped and they are not pretended to be free on every house. If the house is old enough that a survey is required, that step happens before machines touch it.",
          "Concrete and clean wood are diverted from the landfill where the load allows it. The rest is hauled to a proper facility. We do not leave a pile on the lot for you to deal with, and we do not hand you a dumpster and a phone number for a different company.",
          "Manufactured homes and garages are in the same residential demo practice as site-built houses. Tell us which one it is. The access, the tie-downs, and the utilities are different, and the quote should say which building is coming down.",
          YARD,
        ],
      },
      {
        heading: "What we need before a number is real",
        paragraphs: [
          "The street address, photos of all four sides if you have them, and whether anyone still lives there. A house with live power and a well is not the same bid as a vacant slab-ready structure. Access for an excavator matters more than the square footage people guess over the phone. If the lot is behind a ditch or a soft yard, say so.",
          "This is not a per-city price list. Brooksville, Spring Hill, and Tampa houses are quoted from the same office against the same scope.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you pull the demolition permit?",
        a: "Permit and utility coordination is part of the published house-demolition scope. The exact filing depends on the county at that address.",
      },
      {
        q: "What is left when you leave?",
        a: "A rough grade, with the structure and the debris gone. Finish grading, sod, and a new pad are separate work.",
      },
    ],
  }),
  page({
    slug: "pool-demolition",
    title: "Pool Demolition in Brooksville, FL",
    description:
      "Pool demolition and removal in Central Florida. Hoopers breaks the shell, hauls it, and backfills with clean fill or crushed concrete. Call (352) 238-3147.",
    h1: "Pool demolition in Brooksville, Florida",
    lead:
      "Pool demolition from Hoopers means the shell is broken out, the debris is hauled, and the hole is backfilled with clean fill or crushed concrete from the Brooksville yard.",
    links: [
      { href: "/fill-dirt", label: "Clean fill for the hole" },
      { href: "/crushed-concrete", label: "Crushed concrete backfill" },
      { href: "/demolition", label: "Other demolition" },
      { href: "/contact", label: "Send pool photos" },
    ],
    sections: [
      {
        heading: "Full removal or a partial fill",
        paragraphs: [
          "A full removal breaks the shell and takes it away. A partial fill, sometimes called an engineered abandonment, breaks the bottom so it cannot hold water, then fills what remains. Which one you need depends on the next use of the yard and on what that county accepts. We will not guess that on a web page. Send the address and say whether you want lawn, a pad, or an addition on top of the old pool.",
          "Backfill is clean fill dirt, crushed concrete, or a mix. Both materials are delivered from our yard, not bought from a random truck on the day. Compaction is done in lifts so the ground does not sink after the first rain. The published finish is a grade ready for sod or hardscape, not the sod itself.",
          "The concrete from the shell is a heavy load. It does not go in a standard $512 household dumpster. If you are doing the breakout yourself and only need a can, ask for the heavy-duty concrete container and a quote. If you want the crew, this is the page.",
          YARD,
        ],
      },
    ],
    faqs: [
      {
        q: "Do you fill the pool after you break it?",
        a: "Yes. Clean fill, crushed concrete, or both, compacted in lifts. The material comes from the Brooksville yard.",
      },
      {
        q: "Can I keep the pool shell and just fill it?",
        a: "Sometimes. That is a partial fill, and it still needs the bottom opened so it cannot hold water. Ask with the address before you assume it is allowed.",
      },
    ],
  }),
  page({
    slug: "commercial-demolition",
    title: "Commercial Demolition Contractor in Brooksville, FL",
    description:
      "Commercial demolition for retail, office, and light industrial sites in Central Florida. Selective strip-outs and full tear-downs. Call (352) 238-3147.",
    h1: "Commercial demolition in Brooksville, Florida",
    lead:
      "Commercial demolition from Hoopers is a selective interior strip-out or a structural tear-down for retail, office, and light-industrial buildings, coordinated with the GC from the Brooksville yard.",
    links: [
      { href: "/demolition", label: "Residential demolition" },
      { href: "/construction-dumpster", label: "Job-site dumpsters" },
      { href: "/land-clearing", label: "Site clearing" },
      { href: "/contact", label: "Send the plans" },
    ],
    sections: [
      {
        heading: "Interior strip-out versus a full tear-down",
        paragraphs: [
          "A landlord turnover or a tenant build-out is usually a selective interior demo: finishes, fixtures, and partitions out, structure stays. A full structural tear-down takes the building. Those are different crews, different schedules, and different insurance conversations. The published line is that project-specific safety plans, insurance, and waste manifests are part of commercial work. Ask for them in the bid package instead of assuming a residential quote covers a storefront.",
          "On-site crushing is used where it is allowed, not everywhere. If the county or the landlord forbids crushing on the lot, the concrete leaves on our trucks. We will not claim a method the site cannot host.",
          "GCs and owners' reps get one point of contact. The same company that tears the interior out can set the construction dumpsters for the rebuild. Mixing a demo sub with a national dumpster broker is how sites stall. If you only need the cans, use the construction dumpster page and skip the demo crew.",
          YARD,
        ],
      },
    ],
    faqs: [
      {
        q: "Do you do tenant improvement demolition?",
        a: "Yes. Selective interior demo for landlord turnovers and tenant build-outs is part of the published commercial scope.",
      },
      {
        q: "Will you work under a GC?",
        a: "Yes. Commercial jobs are coordinated with general contractors and owners' representatives. Call (352) 238-3147 with the site address.",
      },
    ],
  }),
  page({
    slug: "land-clearing",
    title: "Land Clearing in Brooksville, FL",
    description:
      "Land clearing and site prep from the Brooksville yard: brush, stumps, and a rough grade so the build can start. Call (352) 238-3147.",
    h1: "Land clearing in Brooksville, Florida",
    lead:
      "Land clearing from Hoopers is brush, stumps, and a rough grade on a Central Florida lot, done with company excavators and skid steers and hauled off from Brooksville.",
    links: [
      { href: "/demolition", label: "If a structure is in the way" },
      { href: "/fill-dirt", label: "Fill after the clear" },
      { href: "/contact", label: "Send the lot address" },
    ],
    sections: [
      {
        heading: "What gets cleared",
        paragraphs: [
          "Lot clearing, brush, stump removal, and enough rough grade that a slab crew can start. Vegetative debris is hauled. It is not burned in a pile and it is not pushed into the neighbor's tree line. Wetland buffers and trees you mark to save are left. Tell us which trees stay before the machine is on the lot, not after.",
          "If a house or a mobile home is still standing, that is demolition first, then clearing. Booking only a clear on a lot with a structure leaves the structure. Say what is actually on the ground.",
          "The machines are in-house excavators and skid steers. The published line also includes mulching where that is the right tool. A one-acre oak hammock and a quarter-acre of Brazilian pepper are not the same day and not the same price. Acreage, access, and what you want left standing are the quote.",
          YARD,
        ],
      },
    ],
    faqs: [
      {
        q: "Do you haul the brush?",
        a: "Yes. Vegetative debris is hauled off. It is not left in a windrow on the lot unless you asked for that in writing.",
      },
      {
        q: "Can you save certain trees?",
        a: "Yes, if they are marked before the crew arrives. Wetland buffers are respected.",
      },
    ],
  }),
  page({
    slug: "junk-removal",
    title: "Junk Removal in Brooksville, FL",
    description:
      "Junk removal in Brooksville for garages, estates, and tenant turnovers. Hoopers loads it. Call (352) 238-3147 for a cleanout.",
    h1: "Junk removal in Brooksville, Florida",
    lead:
      "Junk removal from Hoopers means the crew loads the pile. You point. Garages, estates, and tenant turnovers are hauled from the Brooksville yard, not dumped on a roadside.",
    links: [
      { href: "/dumpster-rental", label: "Rent a can instead" },
      { href: "/house-demolition", label: "If the house itself is coming down" },
      { href: "/contact", label: "Describe the pile" },
    ],
    sections: [
      {
        heading: "What junk removal is, and what it is not",
        paragraphs: [
          "It is a loaded cleanout. Furniture, appliances, yard debris, and the contents of a garage or a vacant rental. The crew does the lifting. That is the difference from a dumpster rental, where you load the can yourself for $512 or $617. If you can load, rent the can. If you cannot, or the house is full, book the crew.",
          "Estate, foreclosure, and heavy cleanouts are accepted. A house packed wall to wall is a walkthrough, not a guess from one photo of the driveway. Appliances and electronics are recycled, donated, or disposed of properly. The published rule is that nothing is dumped on a roadside.",
          "Same-day hauling is the goal on most cleanouts when the board allows it. It is the same Brooksville dispatch as the dumpsters. A cleanout in Pinellas or Polk is a longer slot than a garage in Spring Hill.",
          YARD,
          "There is no flat junk-removal price on this website. The dumpster card is published because the cans are standard. A cleanout depends on volume, stairs, and how far the crew carries each piece. Call (352) 238-3147 with the address and photos.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is junk removal the same as a dumpster rental?",
        a: "No. A dumpster rental means you load a 20-yard for $512 or a 30-yard for $617. Junk removal means Hoopers loads the pile.",
      },
      {
        q: "Do you take appliances?",
        a: "Yes. Appliances and e-waste are part of the published cleanout scope and are recycled or disposed of properly.",
      },
    ],
  }),
  page({
    slug: "fill-dirt",
    title: "Fill Dirt Delivery in Brooksville, FL",
    description:
      "Clean fill dirt delivered by the truckload from the Brooksville yard for pool fills, low spots, and pads. Call (352) 238-3147.",
    h1: "Fill dirt delivery in Brooksville, Florida",
    lead:
      "Fill dirt from Hoopers is clean material, no construction trash and no organics, delivered by the truckload from the Brooksville yard for pool fills, low spots, and pads.",
    links: [
      { href: "/pool-demolition", label: "Pool removal that needs the fill" },
      { href: "/crushed-concrete", label: "Crushed concrete base" },
      { href: "/contact", label: "Ask for a load count" },
    ],
    sections: [
      {
        heading: "What is in the load",
        paragraphs: [
          "Clean fill. Not a mix of drywall and roots. The published use is pool fill-ins, low-spot grading, and building pads. Loads are single or several, on a tri-axle, and each load has a ticket so you can check the quantity. If a ticket is missing, the quantity is a story. We do not run it that way.",
          "Pool removals often want fill and crushed concrete together. The fill is the mass. The crushed concrete is the structural layer. Ordering only fill for a driveway base is the wrong material. Ordering only crushed concrete to fill a deep pool hole is usually the expensive way. The pool demolition page is where those two get specified together.",
          "There is no per-yard price printed on this page. Haul distance from 16297 Cortez Blvd and the number of loads change the number. Call with the address and how deep the hole is.",
          YARD,
        ],
      },
    ],
    faqs: [
      {
        q: "Is the fill dirt clean?",
        a: "Yes. The published material has no construction debris and no organics.",
      },
      {
        q: "Do I get a ticket?",
        a: "Yes. Every load is ticketed so the quantity can be checked.",
      },
    ],
  }),
  page({
    slug: "crushed-concrete",
    title: "Crushed Concrete Delivery in Brooksville, FL",
    description:
      "Crushed concrete and base material delivered from the Brooksville yard for driveways, pads, and pool backfill. Call (352) 238-3147.",
    h1: "Crushed concrete delivery in Brooksville, Florida",
    lead:
      "Crushed concrete from Hoopers is recycled base material made from our own demolition stream and delivered by tri-axle from the Brooksville yard.",
    links: [
      { href: "/fill-dirt", label: "Clean fill dirt" },
      { href: "/pool-demolition", label: "Pool backfill" },
      { href: "/demolition", label: "Where the concrete comes from" },
      { href: "/contact", label: "Order a delivery" },
    ],
    sections: [
      {
        heading: "What the material is for",
        paragraphs: [
          "Driveways, pad bases, and structural fill. It is not topsoil and it is not clean fill. A driveway wants the crushed concrete. A low spot under sod wants fill dirt. Mixing them up is how people get a yard that will not grow grass or a drive that pumps mud.",
          "The rock comes from demolition concrete the company already tore out. That closed loop is why the published line says the cost is lower than buying virgin base. A DOT-style spec is available when the job actually requires it. Ask. Do not assume a residential driveway delivery is a state-spec subbase.",
          "Pool removals pair this with fill dirt. The crushed concrete is the layer that locks up. The fill is the bulk. Tickets ride with the tri-axle the same way they do on fill loads.",
          YARD,
          "No per-ton retail price is printed here. The address and the number of loads set the quote. Call (352) 238-3147.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is this the same as fill dirt?",
        a: "No. Crushed concrete is a base. Fill dirt is clean soil for holes and low spots. Pool jobs often need both.",
      },
      {
        q: "Where does it come from?",
        a: "From Hoopers demolition concrete, crushed and delivered from 16297 Cortez Blvd in Brooksville.",
      },
    ],
  }),
];

export function getFrozenService(slug: string): FrozenServicePage | undefined {
  const page = FROZEN_SERVICES.find((item) => item.slug === slug);
  if (!page) return undefined;
  const extra = [
    ...(FROZEN_DEPTH[slug] ?? []),
    ...(FROZEN_CLOSE[slug] ?? []),
    ...(FROZEN_LAST[slug] ?? []),
    ...(FROZEN_PAD[slug] ?? []),
  ];
  return { ...page, sections: [...page.sections, ...extra] };
}

export function frozenPlainText(page: FrozenServicePage): string {
  return [
    page.title,
    page.description,
    page.h1,
    page.lead,
    ...page.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join("\n\n");
}

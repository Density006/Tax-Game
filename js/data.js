/* ============================================================
   data.js : every word of content, in one place.
   Australia, 2026-27 financial year. Facts checked against the
   ATO, Fair Work and Moneysmart. Jokes checked against nobody.
   ============================================================ */

export const SHIFTS = [
  {
    id: "tfn",
    num: "SHIFT 01",
    title: "The TFN Heist",
    blurb: "A nine-digit number, several scammers, and one very confident uncle. Sort the legit from the dodgy.",
    reward: "Tax file number sorted",
    colour: "#39e0ff",
  },
  {
    id: "brackets",
    num: "SHIFT 02",
    title: "The Lasagne of Taxation",
    blurb: "Tax brackets are layers, not a cliff. Slide your income around and watch the myth die.",
    reward: "Bracket brain unlocked",
    colour: "#c8ff2e",
  },
  {
    id: "payslip",
    num: "SHIFT 03",
    title: "Payslip CSI",
    blurb: "Eight things are wrong with this payslip. Debra says it is fine. Debra is lying.",
    reward: "Payslip literacy",
    colour: "#ffb020",
  },
  {
    id: "super",
    num: "SHIFT 04",
    title: "The Time Machine",
    blurb: "Your boss hides money in the future on your behalf. Find out how much, then meet the twins.",
    reward: "Super fundamentals",
    colour: "#a67bff",
  },
  {
    id: "deductions",
    num: "SHIFT 05",
    title: "Deduction or Delusion",
    blurb: "Bin sorting, but for receipts. Your haircut is not a business expense, mate.",
    reward: "Tax return survival",
    colour: "#35d07f",
  },
  {
    id: "boss",
    num: "BOSS FIGHT",
    title: "Debra From Payroll",
    blurb: "She has been meaning to fix that. For three years. Fifteen questions, three lives.",
    reward: "Certified adult",
    colour: "#ff3d81",
    boss: true,
  },
  {
    id: "toolbox",
    num: "BONUS",
    title: "The Toolbox",
    blurb: "A real payslip calculator, the numbers cheat sheet, and the only links that actually matter.",
    reward: "Take this to your first shift",
    colour: "#f6f1e4",
    tool: true,
  },
];

/* ---------------------------------------------------------------- SHIFT 1 */
export const TFN_CARDS = [
  {
    emoji: "\u{1F4B3}",
    text: "“Get your TFN in 5 minutes! Only $79.95!” says a website with three pop-ups and a countdown timer.",
    legit: false,
    title: "Dodgy. Extremely dodgy.",
    why: "A tax file number is <strong>free</strong> from the ATO, always. These sites charge you to fill in a form you could do yourself, and you have just handed your identity to a stranger with a countdown timer.",
  },
  {
    emoji: "\u{1F4F1}",
    text: "You can apply for a TFN online through the ATO using your myID digital identity if you are 15 or older and have an Australian passport.",
    legit: true,
    why: "That is the fast lane. No passport or under 15? You can apply through Australia Post with an in-person interview, through Services Australia if you already get a payment, or by paper form. Allow up to <strong>28 days</strong>.",
  },
  {
    emoji: "\u{1F5FF}",
    text: "Your TFN is yours for life. Change your name, your job, your state, your entire personality: same number.",
    legit: true,
    why: "One number, forever. Which is exactly why you guard it like your phone passcode. If it is stolen, tell the ATO immediately and they will monitor or reissue.",
  },
  {
    emoji: "\u{1F6AB}",
    text: "It is illegal to start a job without giving your employer a TFN.",
    legit: false,
    title: "Nope. Legal, just expensive.",
    why: "Giving your TFN is <strong>optional</strong>. Not giving it within 28 days is also optional, and costs you <strong>47%</strong> of your pay in withholding (45% top rate plus the 2% Medicare levy). You get it back at tax time, roughly a year later. Your call.",
  },
  {
    emoji: "\u{1F4E9}",
    text: "The new boss says: “just DM me your TFN and date of birth on Instagram, easier that way.”",
    legit: false,
    title: "Absolutely not.",
    why: "You give your TFN through the ATO online <em>new employment</em> form in myGov, or through the employer's proper onboarding system. Never by DM, never in an email chain, never on a group chat with a name like “shift swaps \u{1F525}”.",
  },
  {
    emoji: "\u{1F46F}",
    text: "You lost your TFN, so your mate offers to lend you his. “It is just a number, bro.”",
    legit: false,
    title: "That is identity fraud.",
    why: "Your income would land on his tax record, he would cop the bill, and you would both be explaining yourselves to the ATO. Your real TFN is in myGov under ATO, or on an old notice of assessment or income statement.",
  },
  {
    emoji: "\u{1F4C5}",
    text: "You have three casual jobs. You should claim the tax-free threshold on all three, obviously.",
    legit: false,
    title: "Classic trap.",
    why: "Claim the tax-free threshold from <strong>one</strong> employer only, usually the highest paying one. Claim it three times and each job pretends you earn almost nothing, too little tax gets withheld, and October brings a bill with your name on it.",
  },
  {
    emoji: "\u{1F9FE}",
    text: "The cafe owner says you need to get an ABN and invoice him for your shifts behind the counter.",
    legit: false,
    title: "Huge red flag.",
    why: "That smells like <strong>sham contracting</strong>. If you work set shifts, use their equipment and follow their instructions, you are an employee: you get super, leave, penalty rates and PAYG withholding. An ABN would dump tax and super onto you. Fair Work wants to hear about this one.",
  },
  {
    emoji: "\u{1F4C4}",
    text: "Your TFN goes on your resume so employers can find you faster.",
    legit: false,
    title: "Please no.",
    why: "A resume gets forwarded, printed, emailed and left on a printer tray. Your TFN belongs to you, the ATO, your employer's payroll, your super fund and your tax agent. That is the whole guest list.",
  },
  {
    emoji: "\u{1F4B8}",
    text: "No TFN, no problem: you simply cannot be employed at all.",
    legit: false,
    title: "You can work.",
    why: "You can absolutely work and get paid. You just donate 47% to the ATO in the meantime. Apply for the TFN on day one, hand it over inside 28 days, and your withholding drops to the normal rate.",
  },
  {
    emoji: "\u{1F510}",
    text: "Your super fund, your bank and your employer's payroll are all allowed to ask for your TFN.",
    legit: true,
    why: "All legit. Give it to your super fund or they cannot accept some contributions, they tax you harder, and you cannot find lost accounts. Give your bank one too, or they withhold tax on your interest at the top rate.",
  },
  {
    emoji: "\u{1F4DE}",
    text: "Someone rings claiming to be from the ATO, says your TFN is “suspended”, and wants gift cards to reactivate it.",
    legit: false,
    title: "Scam bingo.",
    why: "TFNs do not get suspended. The ATO does not demand gift cards, crypto, or payment while you stay on the line. Hang up and ring the ATO on <strong>1800 008 540</strong> yourself.",
  },
];

/* ---------------------------------------------------------------- SHIFT 2 */
export const BRACKET_QUIZ = [
  {
    q: "You earn $45,500 this year. Your friend says “you are in the 30% bracket, so you pay 30% of everything.” Who is right?",
    options: [
      "Your friend. 30% of $45,500 goes to the ATO.",
      "Nobody pays 30% on all of it. Only the $500 above $45,000 is taxed at 30%.",
      "You pay 30% but get most of it back automatically.",
    ],
    answer: 1,
    why: "Brackets are <strong>marginal</strong>. Your first $18,200 is tax free, the next chunk to $45,000 is taxed at 15%, and only the last $500 pays 30%. Your total tax is about $4,170 plus levy, an average rate near 9%, not 30%.",
  },
  {
    q: "You earn $40,000. Your boss offers an extra shift worth $1,000 a year. Your cousin says “don't take it, you will end up with less.”",
    options: [
      "Cousin is right, extra income can leave you worse off.",
      "Cousin is wrong. You keep about $780 of it.",
      "Cousin is right, but only for casual employees.",
    ],
    answer: 1,
    why: "Extra income is <em>never</em> a net loss under a marginal system. At $40,000 your next dollar meets 15% tax, the 2% Medicare levy and a 5c Low Income Tax Offset taper: a 22% effective slice. You keep about <strong>$780</strong> of the $1,000. Take the shift.",
  },
  {
    q: "The tax-free threshold is $18,200. So the first dollar of tax hits at $18,201, right?",
    options: [
      "Correct, $18,201 exactly.",
      "No, you can earn roughly $23,867 from a job before paying a cent.",
      "Wrong, tax does not start until $45,000.",
    ],
    answer: 1,
    why: "$18,200 <em>is</em> the tax-free threshold, and it has not moved since 2012. But two things stack on top of it. The Low Income Tax Offset knocks up to <strong>$700</strong> off your bill, cancelling the 15% charged on the next $4,667 and taking you to <strong>$22,867</strong> of taxable income. Then the standard <strong>$1,000</strong> work expenses deduction comes off your wages automatically, so about <strong>$23,867</strong> of actual earnings still leaves you owing nothing. Your employer withholds along the way regardless, which is exactly why refunds exist.",
  },
  {
    q: "Your payslip shows tax withheld every week. What is that money, technically?",
    options: [
      "A fee your employer charges for doing payroll.",
      "PAYG withholding: an instalment on your final tax bill, guessed in advance.",
      "The Medicare levy, paid separately from income tax.",
    ],
    answer: 1,
    why: "PAYG withholding is your employer pre-paying your tax bill in weekly instalments, based on ATO schedules and the assumption you earn that much all year. Work fewer weeks than assumed and you over-pay. That is what a <strong>refund</strong> is: your own money coming home, not a gift.",
  },
];

/* ---------------------------------------------------------------- SHIFT 3 */
export const PAYSLIP = {
  employer: "CHOOK'S CHICKEN SHACK PTY LTD",
  abn: "ABN 12 345 678 901",
  employee: "YOU (Casual, age 19)",
  period: "Pay period: 03 Nov to 09 Nov 2025   |   Paid: 14 Nov 2025",
  fund: "Fund: MegaBalanced Super (USI MBS0001AU)",
  rows: [
    { section: "EARNINGS" },
    {
      id: "rate",
      label: "Ordinary hours @ $18.20/hr",
      value: "$327.60",
      flaw: true,
      title: "That rate is too low",
      why: "The national minimum wage is <strong>$26.44 an hour</strong> from 1 July 2026 ($1,004.90 a week), and a casual on it must get at least <strong>$33.05</strong> once the 25% loading is added. Under 21 you can lawfully be paid a <strong>junior percentage</strong> of the adult rate, but even the lowest legal rate for a 19 year old is well above this: $21.82 award-free, or <strong>$27.27</strong> as a casual. A retail or fast food award usually pays a 19 year old 80% of the adult rate for their level, which is higher again. $18.20 for a 19 year old casual clears none of it. Check your exact rate on the Fair Work pay calculator.",
    },
    {
      id: "hours",
      label: "Hours paid: 18.00   (rostered and worked: 20.50)",
      value: "18.00 hrs",
      flaw: true,
      title: "Two and a half hours have vanished",
      why: "You get paid for every hour you work, including the pack-down after close and any compulsory meeting. “We do not pay for the last 20 minutes” is wage theft with a friendly tone. Keep your own record of start and finish times.",
    },
    {
      id: "loading",
      label: "Casual loading (25%)",
      value: "$0.00",
      flaw: true,
      title: "Casual loading is missing",
      why: "Casuals trade paid leave and notice for a <strong>25% loading</strong> on the base rate. If your payslip says casual but shows no loading, either the rate already includes it (it should say so) or you are being underpaid.",
    },
    {
      id: "sunday",
      label: "Sunday penalty rate (7.5 hrs)",
      value: "included above",
      flaw: true,
      title: "Penalty rates are not 'included above'",
      why: "Weekend, public holiday and late night <strong>penalty rates</strong> come from your award or agreement and must be itemised. A casual retail worker on a Sunday is typically paid well above the flat weekday rate. “Included above” is the payroll version of “do not worry about it”.",
    },
    { section: "DEDUCTIONS" },
    {
      id: "uniform",
      label: "Uniform + register shortfall recovery",
      value: "-$45.00",
      flaw: true,
      title: "Unlawful deduction",
      why: "An employer can only deduct from your pay if <strong>you authorised it in writing</strong> and it mainly benefits you, or a law or award allows it. Making you pay for uniforms, breakages or a till that came up short is not allowed. Fair Work calls this an unreasonable deduction.",
    },
    {
      id: "tax",
      label: "PAYG tax withheld (no TFN on file)",
      value: "-$153.97",
      flaw: true,
      title: "47% withheld because payroll has no TFN",
      why: "No TFN inside 28 days means withholding at <strong>47%</strong>: the 45% top rate plus the 2% Medicare levy. On this pay that is roughly $154 instead of a few dollars. Fix it through the ATO <em>new employment</em> form in myGov and the rate drops next pay. Anything over-withheld comes back in your tax return.",
    },
    { section: "SUPERANNUATION" },
    {
      id: "super",
      label: "Super guarantee @ 9.50%",
      value: "$31.12",
      flaw: true,
      title: "Wrong rate, by a lot",
      why: "The Super Guarantee is <strong>12%</strong> and has been since 1 July 2025, not 9.5% (that rate expired in 2021). It is paid <em>on top of</em> your wage, never out of it, on your <strong>qualifying earnings</strong>. The $450 a month minimum was scrapped in July 2022, so a four hour shift earns super too.",
    },
    {
      id: "superpaid",
      label: "Status: accrued, to be paid “sometime next quarter, probably”",
      value: "PENDING",
      flaw: true,
      title: "Accrued is not paid",
      why: "Super only counts once it lands in your fund, and “next quarter” is no longer a thing. Since <strong>payday super</strong> started on 1 July 2026, contributions must be <em>received by your fund within 7 business days of each payday</em> (20 business days for the first contribution at a new job). Check it yourself in myGov under Super. Unpaid super gets reported to the ATO.",
    },
    { section: "THE BORING BUT CORRECT BITS" },
    { id: "ytd", label: "Year to date gross", value: "$4,912.60", flaw: false, why: "Year to date totals are exactly what should be here. Useful for checking you are still under the tax-free threshold." },
    { id: "fundname", label: "Super fund and USI shown", value: "OK", flaw: false, why: "Naming the fund and its USI is correct and helpful. It is how you confirm the money went to <em>your</em> fund and not the boss's cousin's fund." },
    { id: "leave", label: "Annual leave balance: N/A (casual)", value: "N/A", flaw: false, why: "Correct for a casual. Casuals swap paid annual and sick leave for the 25% loading. Long term regular casuals can request to become permanent." },
    { id: "abnrow", label: "Employer name, ABN and pay period all shown", value: "OK", flaw: false, why: "All required. A payslip must reach you within <strong>one working day</strong> of being paid, even if you are on holiday, and must show employer and employee names, ABN, pay period, date, gross and net, and any super contributions." },
  ],
};

/* ---------------------------------------------------------------- SHIFT 4 */
export const SUPER_FACTS = [
  {
    accent: "#c8ff2e",
    h: "It is your money, paid on top",
    p: "Super is <b>12%</b> of your qualifying earnings, paid by your employer <i>as well as</i> your wage, into a fund with your name on it. It is not a tax and it is not deducted from your pay.",
    note: "Qualifying earnings replaced ordinary time earnings on 1 July 2026: normal hours, most loadings and penalty rates, allowances, commissions and salary sacrificed amounts. Overtime is still excluded, which is why overtime feels great now and does nothing for future you.",
  },
  {
    accent: "#39e0ff",
    h: "Under 18? The 30 hour rule",
    p: "If you are under 18 you are only entitled to super for a week where you work <b>more than 30 hours</b>. Turn 18 and that rule disappears: every hour earns super.",
    note: "The old $450 a month minimum was abolished on 1 July 2022, so from 18 even a single four hour shift earns super. Being under 18 stings twice though: your legal minimum wage is also a percentage of the adult rate until you turn 21. The Toolbox has the table by age.",
  },
  {
    accent: "#a67bff",
    h: "Choose a fund or get 'stapled'",
    p: "New job, and you can pick your own fund with a Superannuation standard choice form. Say nothing and your employer asks the ATO for your <b>stapled</b> fund, the one that follows you between jobs.",
    note: "No stapled fund and no choice? You land in the employer's default MySuper option. One fund is the goal: four funds means four sets of fees and possibly four insurance premiums.",
  },
  {
    accent: "#ffb020",
    h: "Taxed at 15% on the way in",
    p: "Employer contributions are <b>concessional</b>, taxed at 15% inside the fund rather than at your marginal rate. Earn under $37,000 and the Low Income Super Tax Offset refunds up to <b>$500</b> of that tax.",
    note: "Concessional cap: $32,500 a year from 1 July 2026, including your employer's contributions, with unused cap carried forward for five years if your total super balance is under $500,000. After-tax contributions have their own $130,000 cap.",
  },
  {
    accent: "#ff3d81",
    h: "Locked until you are 60",
    p: "Preservation age is <b>60</b> for everyone born after June 1964, which is everyone reading this. That is a feature, not a bug: it is the reason compounding gets 40 plus years to work.",
    note: "Narrow escape hatches exist: severe financial hardship, compassionate grounds, terminal illness, and the First Home Super Saver Scheme (up to $15,000 a year, $50,000 total, toward a first home).",
  },
  {
    accent: "#35d07f",
    h: "Fees and insurance are the quiet villains",
    p: "A 1% difference in annual fees can cost six figures over a career. Default insurance inside super (life, total and permanent disability, sometimes income protection) is useful, but premiums on a tiny balance can eat it alive.",
    note: "Check your fund's fees and its long term returns on the ATO YourSuper comparison tool. Before you close an old account, check what insurance you would lose.",
  },
];

/* ---------------------------------------------------------------- SHIFT 5 */
export const DEDUCTIONS = [
  { emoji: "\u{1F97E}", name: "Steel-capped boots for the warehouse", cost: "$139", claim: true, why: "Protective clothing and footwear required for the job. Deductible." },
  { emoji: "\u{1F456}", name: "Plain black jeans your boss insists you wear", cost: "$60", claim: false, why: "Conventional clothing is not deductible even when the boss mandates it. Jeans work at a party too. That is the test." },
  { emoji: "\u{1F455}", name: "Polo shirt with the Chook's Chicken Shack logo stitched on", cost: "$45", claim: true, why: "A compulsory uniform with a distinctive employer logo is deductible, along with laundering it." },
  { emoji: "\u{1F68C}", name: "Bus fare from home to work and back", cost: "$1,040", claim: false, why: "Home to work travel is private, no matter how early the shift or how far the trip." },
  { emoji: "\u{1F697}", name: "Driving from job one straight to job two on the same day", cost: "$310", claim: true, why: "Travel between two workplaces on the same day is deductible. Keep a logbook or use the cents per kilometre method." },
  { emoji: "\u{1F576}", name: "Sunscreen and sunglasses for the outdoor gig", cost: "$85", claim: true, why: "Sun protection for outdoor work is deductible for the work-related portion. Wearing them at the beach on Sunday means apportioning." },
  { emoji: "☕", name: "Coffee to survive the 5am bakery open", cost: "$1,300", claim: false, why: "Private. Delicious, load-bearing, and not deductible." },
  { emoji: "\u{1F4BB}", name: "Laptop, used 40% for study rostering and work admin", cost: "$1,200", claim: true, why: "Claim the work-related percentage. Over $300 you claim the decline in value across its effective life, not the lot in one hit." },
  { emoji: "\u{1F91D}", name: "Union or professional association membership", cost: "$240", claim: true, why: "Union fees and professional association memberships are deductible." },
  { emoji: "\u{1F3CB}", name: "Gym membership, to look good in the uniform", cost: "$780", claim: false, why: "Not deductible. Only a handful of jobs requiring extreme fitness get anywhere near this, and even then it is tough." },
  { emoji: "\u{1F487}", name: "Haircut before the job interview", cost: "$40", claim: false, why: "Grooming is private, and costs of getting a <i>new</i> job are not deductible at all. You must already be earning the income." },
  { emoji: "\u{1F4B8}", name: "That $79.95 website that 'processed' your TFN", cost: "$79.95", claim: false, why: "Not deductible, and also, we talked about this in Shift 1." },
  { emoji: "\u{1F9FE}", name: "Fee you paid a registered tax agent last year", cost: "$120", claim: true, why: "The cost of managing your tax affairs is deductible in the year you pay it. Check the agent is registered with the Tax Practitioners Board." },
  { emoji: "\u{1F6D2}", name: "Parking fine collected during a work delivery run", cost: "$120", claim: false, why: "Fines and penalties are never deductible, even when incurred at work, in a work car, on work time." },
  { emoji: "\u{1F4F1}", name: "Phone bill, 25% work use, backed by a 4-week diary", cost: "$70", claim: true, why: "Claim the work-use percentage if you can show how you worked it out. A representative four-week record is the standard approach." },
  { emoji: "\u{1F49D}", name: "Donation to a registered charity, receipt in hand", cost: "$50", claim: true, why: "Gifts of $2 or more to a deductible gift recipient are claimable. No raffle tickets, no fun runs where you get something in return." },
  { emoji: "\u{1F3E0}", name: "Working from home for the admin side of a side hustle", cost: "$0.70/hr", claim: true, why: "The fixed rate method covers electricity, internet, phone and stationery per hour worked from home, provided you keep a record of hours." },
  { emoji: "\u{1F476}", name: "Childcare so you can go to work", cost: "$4,000", claim: false, why: "Not deductible, no matter how essential. It is a private expense in tax law's eyes." },
];

export const DEDUCTION_RULES = [
  "You spent the money yourself and were not reimbursed.",
  "The expense directly relates to earning your income.",
  "You have a record to prove it, usually a receipt.",
];

/* New from the 2026-27 income year and the reason this level is now optional
   for most first jobs: a standard $1,000 work-related expenses deduction. */
export const STANDARD_DEDUCTION_NOTE = `From the <b>2026-27</b> income year there is a <b>standard $1,000
  deduction</b> for work-related expenses. It is applied automatically, you do not have to spend anything
  and you do not need a single receipt, and it replaced the old rule that let you claim up to $300 without them.
  It is reduced by any work-related expenses you claim instead, so the choice is simple: if your real,
  provable expenses come to more than $1,000, itemise them the usual way and keep every record. If they do
  not, take the free $1,000 and go outside. Either way, if your employer reimbursed you, it is theirs, not yours.`;

/* ---------------------------------------------------------------- SHIFT 6 */
export const BOSS_QUESTIONS = [
  {
    q: "Payroll never got your TFN. What rate gets withheld from your pay?",
    options: ["0%, they cannot tax you without it", "32%", "47%", "It varies by state"],
    answer: 2,
    taunt: "Ohhh I definitely emailed you that form.",
    why: "45% top marginal rate plus the 2% Medicare levy equals <strong>47%</strong>, once 28 days have passed.",
  },
  {
    q: "What is the Super Guarantee rate right now?",
    options: ["9.5%", "11.5%", "12%", "15%"],
    answer: 2,
    taunt: "I am fairly sure it is still 9.5.",
    why: "<strong>12%</strong> from 1 July 2025, the final step of a long legislated climb. 9.5% ended back in 2021.",
  },
  {
    q: "Employer super contributions get taxed where?",
    options: ["Nowhere, super is tax free", "15% inside the fund when they arrive", "At your marginal rate on your payslip", "Only when you retire"],
    answer: 1,
    taunt: "Tax? On super? Never heard of it.",
    why: "Concessional contributions are taxed at <strong>15%</strong> inside the fund. That is why super beats taking the cash for most people, and why the Low Income Super Tax Offset refunds it if you earn under $37,000.",
  },
  {
    q: "You are 16 and work 12 hours a week. Are you entitled to super?",
    options: ["Yes, every hour earns super", "No, under 18 you need more than 30 hours in the week", "Only if you earn over $450 that month", "Only if you ask nicely"],
    answer: 1,
    taunt: "You are basically free labour, legally speaking.",
    why: "Under 18 the entitlement only kicks in for a week where you work <strong>more than 30 hours</strong>. The $450 a month threshold was abolished in July 2022 and applies to nobody now.",
  },
  {
    q: "You are 16, working weekends at a fast food place. Can they legally pay you less than the adult minimum wage?",
    options: [
      "No, the minimum wage is the minimum wage",
      "Yes, junior rates apply until you turn 21",
      "Only while you are still at school",
      "Only for your first three months",
    ],
    answer: 1,
    taunt: "You are 16, so legally I pay you in vibes.",
    why: "<strong>Junior rates</strong> are lawful until you turn 21. Award-free, a 16 year old gets <strong>47.3%</strong> of the adult minimum wage and someone under 16 gets 36.8%, climbing to 97.7% at 20. Retail and fast food awards usually pay a 16 year old 50% of the adult rate for their level, rising about 10 points a birthday. The 25% casual loading still goes on top of the junior rate, not instead of it. And from <strong>1 December 2026</strong> junior rates for 18 to 20 year olds are being phased out of the retail, fast food and pharmacy awards entirely.",
  },
  {
    q: "You have two casual jobs. Where do you claim the tax-free threshold?",
    options: ["Both, that is the point of it", "Neither, two jobs means no threshold", "One only, usually the higher paying job", "Split it 50/50 between them"],
    answer: 2,
    taunt: "Claim it twice, double the free money. Genius.",
    why: "<strong>One employer only</strong>, normally the one paying you most. Claim it twice and both employers under-withhold, leaving you with a bill at tax time.",
  },
  {
    q: "You work 6 hours of overtime. Does super get paid on it?",
    options: ["Yes, super applies to every dollar", "Generally no, overtime sits outside qualifying earnings", "Only if it is a Sunday", "Only above 38 hours a week"],
    answer: 1,
    taunt: "I pay super on everything. Probably. Roughly.",
    why: "Since 1 July 2026 the Super Guarantee is calculated on <strong>qualifying earnings</strong>, which replaced ordinary time earnings. Overtime is still excluded. Penalty rates, most allowances, commissions and salary sacrificed amounts for your ordinary hours are all in.",
  },
  {
    q: "By when must you lodge your own tax return for the year ending 30 June?",
    options: ["30 June", "31 October", "31 December", "Whenever the vibes are right"],
    answer: 1,
    taunt: "I lodge mine in March. Of the following decade.",
    why: "<strong>31 October</strong> if you lodge yourself through myTax. A registered tax agent can lodge later, but you must be on their books before 31 October.",
  },
  {
    q: "Your tax refund arrives. What is it?",
    options: ["A government bonus for working", "Your own over-withheld tax coming back", "Interest on your super", "A loan you repay next year"],
    answer: 1,
    taunt: "Free money season, baby.",
    why: "Withholding is a weekly estimate assuming you earn that much all year. Work part of the year, or claim deductions, and you over-paid. The refund is <strong>your money returning</strong>.",
  },
  {
    q: "How long do you need to keep your receipts and records?",
    options: ["Until you get the refund", "1 year", "5 years from lodging your return", "Forever, in a shoebox"],
    answer: 2,
    taunt: "I keep mine in the glovebox, spiritually.",
    why: "<strong>Five years</strong> from the date you lodge. Photos of receipts are fine, and the ATO app can store them. From 2026-27 the standard $1,000 work-related deduction needs no receipts at all, but the moment you claim more than that, every dollar of it has to be provable.",
  },
  {
    q: "The boss offers cash in hand, no payslip, no records. What is true?",
    options: ["It is tax free because there is no record", "It is still taxable income, and you lose super and leave", "It is legal if you both agree", "It only counts over $10,000"],
    answer: 1,
    taunt: "Cash is simpler for everyone. Mainly me.",
    why: "Cash pay is perfectly legal <em>if</em> it is declared, with a payslip, PAYG withholding and super. Off the books means no super, no leave, no workers compensation and no proof of income when you apply for a rental or a loan. Report it to the ATO or Fair Work.",
  },
  {
    q: "What is the annual concessional (before tax) contributions cap?",
    options: ["$27,500", "$30,000, same as it has always been", "$32,500, including your employer's super", "There is no cap"],
    answer: 2,
    taunt: "Caps are more of a guideline.",
    why: "<strong>$32,500</strong> from 1 July 2026, indexed up from $30,000, and your employer's Super Guarantee counts toward it. Non-concessional (after tax) contributions have a separate <strong>$130,000</strong> cap. Go over either one and you pay extra tax.",
  },
  {
    q: "How quickly must a payslip reach you after you are paid?",
    options: ["Within 1 working day", "Within a fortnight", "Within a month", "Only if you request one"],
    answer: 0,
    taunt: "The printer is broken. Has been since 2019.",
    why: "Fair Work requires a payslip within <strong>one working day</strong> of pay, electronic or paper, whether or not you are on leave.",
  },
  {
    q: "At what age can someone born after June 1964 normally access their super?",
    options: ["55", "60", "67", "When they buy a house"],
    answer: 1,
    taunt: "You can get it out early for a jet ski, I am pretty sure.",
    why: "Preservation age is <strong>60</strong>. Age 67 is the Age Pension age, which is a different thing entirely. And no, not for a jet ski.",
  },
  {
    q: "Six months in, your super account is still empty. Who do you tell?",
    options: ["Nobody, it takes years to appear", "The ATO, after checking myGov and asking your employer", "Your bank", "Fair Work only"],
    answer: 1,
    taunt: "I said I would fix it and I meant it emotionally.",
    why: "Check myGov (ATO, then Super) to see what has landed, ask your employer in writing for the dates and fund, then lodge an <strong>unpaid super enquiry</strong> with the ATO. They can chase it and charge the employer the Super Guarantee charge.",
  },
];

export const DEBRA_DEFEAT = [
  "Fine. FINE. I will fix the super rate.",
  "You have clearly been reading things. Disgusting.",
  "Ugh. Nobody has beaten me since 2019.",
];

/* ---------------------------------------------------------------- TOOLBOX */
export const CHEATSHEET = [
  ["Tax-free threshold", "First $18,200 of income, taxed at 0%", "$18,200"],
  ["Effective tax-free point", "Taxable income, once the Low Income Tax Offset is in", "~$22,867"],
  ["Wages you can earn tax free", "The same, after the automatic $1,000 deduction", "~$23,867"],
  ["Tax rate, $18,201 to $45,000", "Your likely first-job bracket, 14% from 1 July 2027", "15%"],
  ["Tax rate, $45,001 to $135,000", "The next slice only, not all of it", "30%"],
  ["Medicare levy", "On top of income tax, phases in from ~$28,011", "2%"],
  ["No TFN withholding", "Top rate plus Medicare levy, after 28 days", "47%"],
  ["Super Guarantee", "Paid by your employer on your qualifying earnings", "12%"],
  ["Super contributions tax", "Charged inside the fund on the way in", "15%"],
  ["Concessional cap", "Includes your employer's super", "$32,500/yr"],
  ["Non-concessional cap", "Your own after-tax contributions", "$130,000/yr"],
  ["Under 18 super rule", "Entitled only in weeks you work more than this", "30 hrs"],
  ["Preservation age", "Born after June 1964", "60"],
  ["National minimum wage", "From 1 July 2026, before casual loading", "$26.44/hr"],
  ["Casual on the minimum wage", "Minimum wage plus the 25% loading", "$33.05/hr"],
  ["Junior rates, under 21", "Percentage of the adult rate, rising with each birthday", "36.8-97.7%"],
  ["Award-free minimum at 16", "Before the casual loading is added", "$12.51/hr"],
  ["Casual loading", "Instead of paid leave and notice", "25%"],
  ["Payslip deadline", "After each pay, by law", "1 work day"],
  ["Super payment deadline", "Received by your fund after each payday", "7 bus. days"],
  ["Standard deduction", "Work expenses, no receipts, from 2026-27", "$1,000"],
  ["Working Australians Tax Offset", "New offset for workers, from 1 July 2027", "$250"],
  ["Tax return deadline", "Lodging yourself through myTax", "31 October"],
  ["Keep records for", "From the date you lodge", "5 years"],
  ["Working from home rate", "Fixed rate method, per hour", "$0.70/hr"],
  ["HELP repayment threshold", "Marginal repayments start above this", "$69,528"],
  ["First Home Super Saver", "Voluntary contributions you can withdraw", "$50,000"],
];

export const JUNIOR_NOTE = {
  intro: `Nobody warns you about this one. Until you turn <b>21</b> your legal minimum is a percentage of the adult
    rate, set by your age. It is not your boss being stingy, it is written into the wage order and into most awards,
    and it is why your 22 year old co-worker doing identical shifts takes home noticeably more than you do.`,
  awards: `The table above is the <b>award-free</b> safety net. Most first jobs are covered by an award instead, where
    the percentage applies to the adult rate for your classification, which already sits above the national minimum
    wage. Under the General Retail and Fast Food awards a junior is usually on 45 to 50% under 16, then 50%, 60%,
    70%, 80% and 90% as each birthday passes. That means the award dollar figure is normally <i>higher</i> than the
    award-free one, so look yours up rather than assuming.`,
  change: `The Fair Work Commission decided on 31 March 2026 to abolish junior rates for <b>18 to 20 year olds</b>
    under the retail, fast food and pharmacy awards. They get phased out over four years, and an 18 to 20 year old
    moves to the full adult rate once they have <b>six months of service</b> with that employer. Nothing changes for
    workers <b>under 18</b>, who stay on junior rates, so the table above still applies to you.`,
  loading: `Three things that are true no matter how young you are: the <b>25% casual loading</b> goes on top of your
    junior rate rather than instead of it, penalty rates for nights, weekends and public holidays apply to you as
    well, and being 15 does not make unpaid trial shifts legal beyond a genuinely brief demonstration.`,
};

export const LINKS = [
  ["ato.gov.au/tfn", "https://www.ato.gov.au/individuals-and-families/tax-file-number", "Apply for a tax file number. Free. Always free."],
  ["my.gov.au", "https://my.gov.au", "Link the ATO, give your TFN to a new employer, lodge with myTax, watch super arrive."],
  ["ATO YourSuper comparison", "https://www.ato.gov.au/calculators-and-tools/yoursuper-comparison-tool", "Compare MySuper funds on fees and long term returns."],
  ["fairwork.gov.au pay calculator", "https://calculate.fairwork.gov.au", "Your actual award rate, penalty rates and loadings by age and role."],
  ["moneysmart.gov.au", "https://moneysmart.gov.au", "Government run, ad free, genuinely good calculators."],
  ["Report unpaid super", "https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-your-super/unpaid-super", "If it never shows up, this is the form."],
  ["Scam check: 1800 008 540", "https://www.ato.gov.au/about-ato/what-we-do/scam-alerts", "Verify anyone claiming to be the ATO."],
];

export const RANKS = [
  { min: 0, name: "Cash In Hand Cowboy", note: "Bold. Uninsured. Currently being audited in a dream." },
  { min: 700, name: "PAYG Padawan", note: "You know what withholding is. That is more than most adults." },
  { min: 1400, name: "Payslip Whisperer", note: "You read the super line before the net pay line. Freak." },
  { min: 2200, name: "Bracket Baron", note: "You have corrected an adult at a barbecue and you were right." },
  { min: 3000, name: "Super Sorcerer", note: "You explain compounding at parties. People leave. You continue." },
  { min: 3800, name: "The ATO Fears You", note: "Debra has updated her resume." },
];

export const BRUCE_LINES = {
  board: [
    "G'day. I'm Bruce. I live in a bin behind the ATO and I have read every ruling in there. Twice.",
    "Six shifts. Learn the lot and Debra from Payroll cannot touch you.",
  ],
  right: ["Correct! Nobody tell the bin, they'll get jealous.", "Yes! Look at you, being an adult on purpose.", "Right again. Filing that under 'good beak'.", "Correct. I am legally not allowed to be proud, but."],
  wrong: ["Nope. I have seen worse. Not today, but generally.", "Wrong, but confidently wrong, which is the Australian way.", "Not quite. Read that one twice, it comes back in the boss fight.", "Ooft. Straight in the bin. I'll fish it out for you."],
};

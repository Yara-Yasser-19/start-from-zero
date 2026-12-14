/* START FROM ZERO - client engine (single file). */
(function () {
'use strict';
const SCENARIOS = [
  // ---------- branding ----------
  { id: "brand-01", cat: "branding", q: "Your new café needs a professional logo.", opts: [
    { t: "Design it yourself", cost: 0, gain: 8 },
    { t: "Hire a talented local freelancer", cost: 200, gain: 20 },
    { t: "Hire a premium design agency", cost: 900, gain: 20 }
  ] },
  { id: "brand-02", cat: "branding", q: "Your shop name is hard to read on your sign.", opts: [
    { t: "Repaint it yourself with a stencil", cost: 0, gain: 10 },
    { t: "Hire a local sign maker", cost: 150, gain: 20 },
    { t: "Order a full custom sign from a big agency", cost: 1000, gain: 20 }
  ] },
  { id: "brand-03", cat: "branding", q: "Customers keep mixing your shop up with another one nearby.", opts: [
    { t: "Add your own colour and slogan", cost: 0, gain: 12 },
    { t: "Hire a freelancer for a full brand identity", cost: 250, gain: 20 },
    { t: "Pay a top studio for a rebrand", cost: 1200, gain: 20 }
  ] },
  { id: "brand-04", cat: "branding", q: "Your packaging looks plain on the shelf.", opts: [
    { t: "Print simple stickers yourself", cost: 0, gain: 6 },
    { t: "Hire a local designer for the stickers", cost: 100, gain: 20 },
    { t: "Order full packaging design from an agency", cost: 800, gain: 20 }
  ] },
  { id: "brand-05", cat: "branding", q: "Your market stall needs a banner by tomorrow.", opts: [
    { t: "Write it by hand on paper", cost: 0, gain: 5 },
    { t: "Hire a local print shop to design and print", cost: 300, gain: 20 },
    { t: "Order a premium vinyl banner from a big supplier", cost: 1100, gain: 20 }
  ] },

  // ---------- marketing ----------
  { id: "mkt-01", cat: "marketing", q: "Your business is struggling to attract customers.", opts: [
    { t: "Hire a local social media specialist", cost: 0, gain: 10 },
    { t: "Distribute printed flyers", cost: 200, gain: 16 },
    { t: "Launch an expensive advertising campaign", cost: 600, gain: 20 }
  ] },
  { id: "mkt-02", cat: "marketing", q: "Your posts get likes but no customers come in.", opts: [
    { t: "Post more often yourself", cost: 0, gain: 10 },
    { t: "Hire a local content creator for a month", cost: 250, gain: 18 },
    { t: "Hire a big marketing agency", cost: 500, gain: 20 }
  ] },
  { id: "mkt-03", cat: "marketing", q: "A local influencer offers to visit your shop.", opts: [
    { t: "Say no thanks", cost: 0, gain: 15 },
    { t: "Trade a free product for a story", cost: 350, gain: 15 },
    { t: "Pay for a sponsored video", cost: 700, gain: 20 }
  ] },
  { id: "mkt-04", cat: "marketing", q: "Your neighbours do not know your shop exists.", opts: [
    { t: "Knock on doors with free samples yourself", cost: 120, gain: 15 },
    { t: "Hire a promoter for the weekend", cost: 300, gain: 20 },
    { t: "Pay for billboards for a month", cost: 1400, gain: 20 }
  ] },
  { id: "mkt-05", cat: "marketing", q: "Your best customers found you by luck. You want steady marketing.", opts: [
    { t: "Ask happy customers to recommend you", cost: 0, gain: 12 },
    { t: "Hire a freelancer for a simple monthly plan", cost: 300, gain: 18 },
    { t: "Sign a yearly contract with a big agency", cost: 650, gain: 20 }
  ] },

  // ---------- website ----------
  { id: "web-01", cat: "website", q: "Customers want to order your products online.", opts: [
    { t: "Hire a freelance web developer", cost: 0, gain: 8 },
    { t: "Continue using direct messages", cost: 200, gain: 20 },
    { t: "Build a website using an agency", cost: 900, gain: 20 }
  ] },
  { id: "web-02", cat: "website", q: "Your website takes 8 seconds to load on phones.", opts: [
    { t: "Compress the photos yourself", cost: 0, gain: 10 },
    { t: "Hire a freelancer to fix the site", cost: 150, gain: 20 },
    { t: "Rebuild the whole site with an agency", cost: 1000, gain: 20 }
  ] },
  { id: "web-03", cat: "website", q: "You only sell through messages and lose track of orders.", opts: [
    { t: "Keep a notebook of orders", cost: 0, gain: 12 },
    { t: "Hire a freelancer to set up an order form", cost: 250, gain: 20 },
    { t: "Pay an agency for a full online store", cost: 1200, gain: 20 }
  ] },
  { id: "web-04", cat: "website", q: "Your online shop needs a payment button.", opts: [
    { t: "Cash on delivery only", cost: 0, gain: 6 },
    { t: "Hire a freelancer to add card payments", cost: 100, gain: 20 },
    { t: "An agency builds a full checkout", cost: 800, gain: 20 }
  ] },
  { id: "web-05", cat: "website", q: "Your site looks broken on phones.", opts: [
    { t: "Fix the layout yourself with a free template", cost: 0, gain: 5 },
    { t: "Hire a freelancer to rebuild the mobile view", cost: 300, gain: 20 },
    { t: "Pay an agency for a full redesign", cost: 1100, gain: 20 }
  ] },

  // ---------- customers ----------
  { id: "cust-01", cat: "customers", q: "Customers complain that your replies are slow.", opts: [
    { t: "Reply yourself every evening", cost: 0, gain: 10 },
    { t: "Hire a freelancer to manage your messages", cost: 200, gain: 16 },
    { t: "Hire a call-centre company", cost: 600, gain: 20 }
  ] },
  { id: "cust-02", cat: "customers", q: "A customer's order arrived damaged.", opts: [
    { t: "Ignore it and hope they forget", cost: 0, gain: 10 },
    { t: "Apologise and replace it yourself", cost: 250, gain: 18 },
    { t: "Hire a delivery company to handle returns", cost: 500, gain: 20 }
  ] },
  { id: "cust-03", cat: "customers", q: "Regular customers say your prices feel high.", opts: [
    { t: "Explain the quality to them yourself", cost: 0, gain: 15 },
    { t: "Print discount vouchers for everyone", cost: 350, gain: 15 },
    { t: "Hire a freelancer to build a loyalty card", cost: 700, gain: 20 }
  ] },
  { id: "cust-04", cat: "customers", q: "Your shop has no reviews online.", opts: [
    { t: "Ask 20 happy customers for a review", cost: 120, gain: 15 },
    { t: "Hire a freelancer to set up review pages", cost: 300, gain: 20 },
    { t: "Buy fake reviews from a service", cost: 1400, gain: 20 }
  ] },
  { id: "cust-05", cat: "customers", q: "Customers cannot find your shop.", opts: [
    { t: "Put up a bigger sign and clear directions", cost: 0, gain: 12 },
    { t: "Hire a freelancer to fix your map listing", cost: 300, gain: 18 },
    { t: "Pay an agency for a local campaign", cost: 650, gain: 20 }
  ] },

  // ---------- hiring ----------
  { id: "hire-01", cat: "hiring", q: "You need someone to edit 30 product videos.", opts: [
    { t: "Edit them yourself over two weeks", cost: 0, gain: 8 },
    { t: "Hire a student editor freelancer", cost: 200, gain: 20 },
    { t: "Hire a video agency", cost: 900, gain: 20 }
  ] },
  { id: "hire-02", cat: "hiring", q: "A cheap freelancer delivered work full of mistakes.", opts: [
    { t: "Fix the mistakes yourself", cost: 0, gain: 10 },
    { t: "Hire a better freelancer to redo it", cost: 150, gain: 20 },
    { t: "Start over with an agency", cost: 1000, gain: 20 }
  ] },
  { id: "hire-03", cat: "hiring", q: "You need one small thing: a clean price list.", opts: [
    { t: "Make the price list yourself", cost: 0, gain: 12 },
    { t: "Hire a freelancer for the price list", cost: 250, gain: 20 },
    { t: "Hire a design agency", cost: 1200, gain: 20 }
  ] },
  { id: "hire-04", cat: "hiring", q: "You need a photographer, a designer and a writer this month.", opts: [
    { t: "Do all three jobs yourself", cost: 0, gain: 6 },
    { t: "Hire three local freelancers", cost: 100, gain: 20 },
    { t: "Hire one big agency for everything", cost: 800, gain: 20 }
  ] },
  { id: "hire-05", cat: "hiring", q: "A freelancer offers a full brand package for 250 EGP.", opts: [
    { t: "Accept the cheap offer", cost: 0, gain: 5 },
    { t: "Pay them for a small test first", cost: 300, gain: 20 },
    { t: "Skip them and pay an agency", cost: 1100, gain: 20 }
  ] },

  // ---------- photo ----------
  { id: "photo-01", cat: "photo", q: "Your product photos are dark and blurry.", opts: [
    { t: "Retake them with your phone by a window", cost: 0, gain: 10 },
    { t: "Hire a local product photographer", cost: 200, gain: 16 },
    { t: "Rent a studio for a day", cost: 600, gain: 20 }
  ] },
  { id: "photo-02", cat: "photo", q: "Your clothes look flat in photos.", opts: [
    { t: "Photograph them on friends", cost: 0, gain: 10 },
    { t: "Hire a freelancer for styled photos", cost: 250, gain: 18 },
    { t: "Hire an agency with models", cost: 500, gain: 20 }
  ] },
  { id: "photo-03", cat: "photo", q: "Your menu photos do not match the real food.", opts: [
    { t: "Shoot the real dishes yourself", cost: 0, gain: 15 },
    { t: "Hire a food photographer", cost: 350, gain: 15 },
    { t: "Pay for a big food styling shoot", cost: 700, gain: 20 }
  ] },
  { id: "photo-04", cat: "photo", q: "You need one clean photo for a flyer today.", opts: [
    { t: "Use the best photo you already have", cost: 120, gain: 15 },
    { t: "Hire a freelancer for a quick edit", cost: 300, gain: 20 },
    { t: "Book a full studio shoot", cost: 1400, gain: 20 }
  ] },
  { id: "photo-05", cat: "photo", q: "Customers return items because your photos mislead them.", opts: [
    { t: "Add real size photos and honest notes", cost: 0, gain: 12 },
    { t: "Hire a freelancer for a full photo set", cost: 300, gain: 18 },
    { t: "Hire an agency for a catalogue shoot", cost: 650, gain: 20 }
  ] },

  // ---------- budget ----------
  { id: "budg-01", cat: "budget", q: "You spent too much on marketing last month.", opts: [
    { t: "Track every expense in a notebook", cost: 0, gain: 8 },
    { t: "Hire a freelancer to build a budget sheet", cost: 200, gain: 20 },
    { t: "Hire an accountant on retainer", cost: 900, gain: 20 }
  ] },
  { id: "budg-02", cat: "budget", q: "A supplier offers 20% off for paying three months early.", opts: [
    { t: "Pay monthly and keep your cash", cost: 0, gain: 10 },
    { t: "Pay early with the cash you have", cost: 150, gain: 20 },
    { t: "Borrow money to pay for a whole year", cost: 1000, gain: 20 }
  ] },
  { id: "budg-03", cat: "budget", q: "You need to cut costs by 20% this month.", opts: [
    { t: "Cut your own salary first", cost: 0, gain: 12 },
    { t: "Hire a consultant to find savings", cost: 250, gain: 20 },
    { t: "Let a staff member go", cost: 1200, gain: 20 }
  ] },
  { id: "budg-04", cat: "budget", q: "Your money is spread over three wallets and you lose track.", opts: [
    { t: "Keep one simple cash book yourself", cost: 0, gain: 6 },
    { t: "Hire a freelancer to set up a tracking sheet", cost: 100, gain: 20 },
    { t: "Pay for a big accounting system", cost: 800, gain: 20 }
  ] },
  { id: "budg-05", cat: "budget", q: "You have 300 EGP left and two bills are due.", opts: [
    { t: "Pay the most urgent bill yourself", cost: 0, gain: 5 },
    { t: "Hire someone to negotiate with suppliers", cost: 300, gain: 20 },
    { t: "Delay both and risk losing a supplier", cost: 1100, gain: 20 }
  ] },

  // ---------- growth ----------
  { id: "grow-01", cat: "growth", q: "A neighbouring shop offers to share a delivery route.", opts: [
    { t: "Split the route and share the cost", cost: 0, gain: 10 },
    { t: "Keep delivering alone", cost: 200, gain: 16 },
    { t: "Hire a delivery company for both shops", cost: 600, gain: 20 }
  ] },
  { id: "grow-02", cat: "growth", q: "You could open a second branch.", opts: [
    { t: "Stay small and improve this branch", cost: 0, gain: 10 },
    { t: "Open a small second branch with a loan", cost: 250, gain: 18 },
    { t: "Franchise the name to someone else", cost: 500, gain: 20 }
  ] },
  { id: "grow-03", cat: "growth", q: "A big company wants to buy from you in bulk.", opts: [
    { t: "Say yes and work day and night yourself", cost: 0, gain: 15 },
    { t: "Hire two freelancers to help you deliver", cost: 350, gain: 15 },
    { t: "Turn it down to stay safe", cost: 700, gain: 20 }
  ] },
  { id: "grow-04", cat: "growth", q: "Your best-selling product is always sold out.", opts: [
    { t: "Order more stock with the cash you have", cost: 120, gain: 15 },
    { t: "Hire a freelancer to find a cheaper supplier", cost: 300, gain: 20 },
    { t: "Sign a big supply contract", cost: 1400, gain: 20 }
  ] },
  { id: "grow-05", cat: "growth", q: "A local gym offers a partnership deal.", opts: [
    { t: "Try a one-week joint offer first", cost: 0, gain: 12 },
    { t: "Hire a freelancer to design a full campaign", cost: 300, gain: 18 },
    { t: "Sign a year-long partnership", cost: 650, gain: 20 }
  ] },

  // ---------- problems ----------
  { id: "prob-01", cat: "problems", q: "Your fridge breaks the night before a big order.", opts: [
    { t: "Fix it yourself with a spare part", cost: 0, gain: 8 },
    { t: "Call a repair freelancer at night", cost: 200, gain: 20 },
    { t: "Buy a new fridge immediately", cost: 900, gain: 20 }
  ] },
  { id: "prob-02", cat: "problems", q: "Your shop floods after heavy rain.", opts: [
    { t: "Clean it yourself overnight", cost: 0, gain: 10 },
    { t: "Hire a cleaning crew", cost: 150, gain: 20 },
    { t: "Close for a week and repair everything", cost: 1000, gain: 20 }
  ] },
  { id: "prob-03", cat: "problems", q: "A competitor opens across the street with lower prices.", opts: [
    { t: "Improve service and talk to customers yourself", cost: 0, gain: 12 },
    { t: "Hire a marketing freelancer to fight back", cost: 250, gain: 20 },
    { t: "Start a price war with a big ad spend", cost: 1200, gain: 20 }
  ] },
  { id: "prob-04", cat: "problems", q: "Your main supplier suddenly raises prices.", opts: [
    { t: "Negotiate yourself and find a backup", cost: 0, gain: 6 },
    { t: "Hire a freelancer to source new suppliers", cost: 100, gain: 20 },
    { t: "Accept the new prices and move on", cost: 800, gain: 20 }
  ] },
  { id: "prob-05", cat: "problems", q: "Someone posts a bad review that is not true.", opts: [
    { t: "Reply calmly and publicly yourself", cost: 0, gain: 5 },
    { t: "Hire a freelancer to manage your reputation", cost: 300, gain: 20 },
    { t: "Threaten them with a lawyer", cost: 1100, gain: 20 }
  ] },

  // ---------- promo ----------
  { id: "promo-01", cat: "promo", q: "You have a new product to launch.", opts: [
    { t: "Post about it on your own page", cost: 0, gain: 10 },
    { t: "Hire a freelancer for a launch campaign", cost: 200, gain: 16 },
    { t: "Pay a big agency for a launch event", cost: 600, gain: 20 }
  ] },
  { id: "promo-02", cat: "promo", q: "Ramadan evenings are your busiest time of year.", opts: [
    { t: "Extend your opening hours yourself", cost: 0, gain: 10 },
    { t: "Hire a freelancer for a seasonal offer", cost: 250, gain: 18 },
    { t: "Sponsor a big iftar event", cost: 500, gain: 20 }
  ] },
  { id: "promo-03", cat: "promo", q: "Your opening day is next week.", opts: [
    { t: "Invite friends and neighbours yourself", cost: 0, gain: 15 },
    { t: "Hire a freelancer for invites and a small ad", cost: 350, gain: 15 },
    { t: "Book a big opening party with a band", cost: 700, gain: 20 }
  ] },
  { id: "promo-04", cat: "promo", q: "A university club offers to promote you to students.", opts: [
    { t: "Give them a small free sample pack", cost: 120, gain: 15 },
    { t: "Pay the club for a booth", cost: 300, gain: 20 },
    { t: "Pay an agency for campus ads", cost: 1400, gain: 20 }
  ] },
  { id: "promo-05", cat: "promo", q: "Only your neighbours know your best offer.", opts: [
    { t: "Tell every customer in person this week", cost: 0, gain: 12 },
    { t: "Hire a freelancer to run a local ad", cost: 300, gain: 18 },
    { t: "Pay for a radio spot for a month", cost: 650, gain: 20 }
  ] }

];
const SETS = [["brand-04","web-04","cust-03","hire-01","promo-05"],["web-05","hire-04","budg-05","prob-05","promo-03"],["web-01","hire-03","photo-01","prob-03","promo-04"],["brand-03","mkt-05","hire-05","grow-04","prob-02"],["mkt-02","hire-03","budg-03","grow-02","prob-04"],["brand-02","mkt-04","web-01","cust-03","photo-04"],["web-03","photo-04","budg-04","grow-01","prob-01"],["mkt-03","web-02","cust-04","budg-04","grow-04"],["mkt-03","web-04","hire-02","photo-05","budg-02"],["brand-01","web-02","cust-02","photo-02","budg-02"],["brand-05","mkt-04","cust-01","budg-01","prob-01"],["brand-03","web-03","hire-02","photo-03","grow-04"],["brand-04","cust-05","hire-04","photo-03","prob-02"],["web-04","hire-05","budg-03","prob-03","promo-01"],["cust-02","hire-01","photo-04","prob-04","promo-02"],["brand-05","mkt-01","budg-01","prob-04","promo-04"],["brand-04","web-05","cust-04","grow-03","prob-01"],["brand-02","web-04","hire-03","photo-01","grow-02"],["web-01","hire-01","budg-05","grow-05","prob-05"],["brand-01","mkt-04","web-05","photo-02","budg-03"],["mkt-02","hire-02","budg-04","prob-01","promo-01"],["brand-04","mkt-05","web-02","budg-05","promo-02"],["web-04","cust-01","hire-02","budg-01","promo-05"],["brand-01","web-03","hire-05","grow-03","prob-03"],["brand-04","mkt-01","web-04","budg-02","grow-01"],["web-01","budg-04","grow-05","prob-02","promo-03"],["brand-03","mkt-01","hire-04","budg-05","promo-04"],["web-02","hire-02","photo-05","budg-02","grow-02"],["brand-05","mkt-02","web-04","cust-05","prob-02"],["brand-01","web-03","cust-05","prob-04","promo-02"],["web-03","cust-02","hire-04","photo-04","prob-05"],["brand-02","mkt-03","hire-04","budg-04","grow-05"],["brand-03","cust-04","grow-04","prob-04","promo-03"],["mkt-05","hire-01","budg-01","prob-03","promo-04"],["brand-02","hire-01","photo-05","budg-04","grow-02"],["web-01","photo-02","budg-02","grow-01","prob-02"],["brand-04","web-05","cust-04","hire-03","grow-01"],["brand-05","web-03","hire-04","prob-05","promo-01"],["brand-02","web-04","photo-01","budg-02","grow-03"],["web-03","hire-03","budg-03","prob-03","promo-05"],["brand-01","web-05","photo-03","prob-04","promo-04"],["mkt-03","web-01","hire-05","photo-04","prob-01"],["mkt-02","cust-02","hire-01","budg-01","prob-01"],["brand-02","cust-03","photo-02","budg-03","prob-04"],["brand-02","mkt-05","cust-01","budg-04","prob-02"],["mkt-04","web-02","photo-03","budg-02","grow-04"],["brand-03","web-02","budg-01","prob-05","promo-05"],["brand-03","mkt-04","web-04","cust-03","budg-05"],["brand-05","web-04","cust-04","grow-05","prob-03"],["brand-01","mkt-01","hire-02","grow-04","prob-05"],["mkt-04","cust-04","hire-02","photo-01","prob-01"],["brand-05","hire-03","photo-04","budg-04","promo-03"],["web-02","hire-05","grow-04","prob-01","promo-02"],["brand-04","hire-04","photo-05","budg-01","promo-01"],["brand-03","hire-02","grow-03","prob-03","promo-04"],["web-05","hire-03","budg-05","prob-02","promo-05"],["brand-02","web-03","cust-01","hire-05","photo-04"],["mkt-03","web-02","cust-05","budg-02","prob-04"],["brand-04","web-05","cust-02","hire-01","photo-02"],["brand-04","mkt-05","hire-02","photo-05","budg-03"],["web-02","hire-05","grow-05","prob-04","promo-02"],["brand-05","mkt-01","web-01","hire-04","budg-03"],["mkt-02","web-02","cust-05","budg-04","prob-02"],["brand-02","web-05","cust-01","hire-01","prob-05"],["brand-04","hire-04","grow-02","prob-05","promo-01"],["mkt-04","cust-04","hire-04","photo-01","budg-03"],["hire-05","budg-02","grow-01","prob-03","promo-04"],["brand-03","mkt-02","photo-04","budg-05","prob-02"],["hire-03","photo-02","budg-04","grow-03","prob-02"],["web-04","cust-02","hire-01","budg-01","promo-03"],["brand-01","hire-05","grow-04","prob-01","promo-05"],["brand-01","cust-05","budg-04","grow-02","prob-03"],["mkt-05","hire-02","budg-01","prob-04","promo-01"],["brand-01","mkt-04","cust-04","grow-01","prob-01"],["brand-01","photo-03","budg-04","grow-03","prob-04"],["web-01","cust-04","photo-03","budg-01","promo-04"],["brand-05","mkt-04","web-05","budg-02","promo-02"],["mkt-02","web-01","cust-03","hire-04","prob-02"],["web-02","hire-03","photo-01","budg-03","grow-04"],["brand-04","mkt-03","cust-02","hire-03","prob-04"],["brand-02","web-04","cust-01","photo-02","prob-02"],["web-03","hire-04","photo-05","budg-04","grow-02"],["brand-03","web-05","cust-03","hire-02","budg-05"],["web-01","cust-01","hire-02","photo-04","promo-04"],["brand-05","mkt-05","web-03","cust-04","hire-01"],["brand-02","hire-05","photo-01","budg-01","prob-05"],["brand-01","mkt-02","web-01","budg-02","grow-05"],["brand-03","mkt-04","cust-05","budg-05","prob-01"],["brand-03","web-02","photo-04","grow-04","promo-03"],["brand-01","mkt-01","cust-02","hire-04","prob-04"],["mkt-01","web-04","hire-01","budg-04","grow-01"],["brand-04","cust-03","hire-02","budg-02","promo-01"],["web-04","hire-02","photo-04","grow-05","promo-02"],["brand-05","web-03","cust-05","hire-03","budg-03"],["web-03","cust-04","hire-01","photo-03","prob-03"],["brand-02","mkt-03","hire-04","photo-05","prob-04"],["web-01","budg-01","grow-03","prob-03","promo-04"],["brand-04","web-02","cust-01","prob-01","promo-05"],["brand-02","hire-03","budg-03","grow-04","promo-03"],["brand-05","hire-01","photo-02","grow-02","prob-04"],["brand-04","web-04","budg-03","grow-05","promo-03"],["brand-04","web-05","photo-01","budg-05","prob-05"],["brand-05","mkt-02","hire-02","budg-02","promo-02"],["web-04","photo-04","grow-02","prob-02","promo-05"],["web-02","cust-02","hire-04","photo-05","prob-05"],["brand-01","mkt-01","web-04","budg-04","promo-01"],["mkt-04","web-05","photo-02","budg-01","promo-04"],["brand-03","mkt-05","web-04","hire-01","promo-02"],["web-02","hire-04","photo-03","budg-04","grow-03"],["brand-02","mkt-02","cust-03","hire-02","budg-01"],["brand-04","mkt-04","budg-05","grow-01","prob-03"],["brand-02","hire-05","photo-01","budg-03","grow-04"],["mkt-05","web-01","hire-01","budg-02","grow-02"],["brand-04","mkt-03","web-05","budg-05","promo-04"],["brand-01","web-01","cust-01","hire-05","prob-03"],["brand-04","mkt-01","cust-03","budg-02","prob-02"],["brand-03","web-03","hire-03","budg-05","grow-05"],["brand-05","web-02","hire-03","photo-04","promo-01"],["mkt-05","web-02","budg-02","prob-01","promo-05"],["cust-02","hire-04","photo-03","prob-04","promo-04"],["cust-04","budg-02","grow-05","prob-05","promo-04"],["brand-05","web-04","cust-05","photo-05","budg-04"],["brand-01","hire-05","budg-03","grow-03","prob-03"],["mkt-04","cust-04","budg-04","grow-01","prob-03"],["web-01","cust-05","photo-02","budg-02","prob-01"],["mkt-05","hire-04","budg-05","prob-02","promo-02"],["mkt-03","photo-04","grow-04","prob-04","promo-04"],["brand-04","web-03","grow-02","prob-01","promo-05"],["web-01","cust-04","hire-03","prob-01","promo-03"],["brand-02","cust-02","budg-03","grow-01","prob-04"],["mkt-04","photo-02","budg-01","grow-04","prob-05"],["brand-01","web-02","photo-05","prob-02","promo-02"],["brand-02","mkt-02","web-04","photo-03","budg-03"],["brand-03","web-05","hire-02","photo-04","grow-03"],["brand-05","web-05","cust-01","budg-04","prob-05"],["brand-03","web-03","hire-01","photo-01","promo-04"],["mkt-01","cust-04","hire-01","budg-05","prob-01"],["brand-04","cust-02","budg-01","grow-05","prob-02"],["hire-04","photo-02","budg-01","prob-04","promo-01"],["brand-02","web-04","cust-03","prob-04","promo-03"],["brand-01","cust-05","hire-05","grow-04","prob-01"],["web-01","hire-02","photo-05","grow-05","prob-02"],["brand-01","mkt-03","web-01","hire-04","promo-02"],["web-05","hire-04","budg-02","grow-02","promo-05"],["web-04","cust-03","budg-02","prob-02","promo-01"],["mkt-01","cust-02","hire-04","budg-04","prob-05"],["brand-03","mkt-02","photo-03","budg-02","prob-04"],["brand-05","mkt-04","photo-04","budg-04","grow-03"],["web-02","cust-04","hire-03","budg-05","promo-03"],["brand-01","mkt-03","cust-01","hire-04","budg-04"],["brand-02","mkt-05","hire-02","photo-05","budg-01"],["brand-04","hire-05","budg-05","grow-01","promo-04"],["brand-05","web-03","hire-01","photo-03","prob-03"],["web-02","cust-05","hire-01","budg-04","grow-01"],["cust-04","hire-04","photo-01","grow-04","prob-05"],["web-02","hire-02","grow-02","prob-03","promo-05"],["brand-05","mkt-01","web-01","hire-05","prob-01"],["brand-03","web-03","hire-05","grow-03","prob-02"],["brand-04","hire-03","photo-02","budg-01","promo-05"],["brand-03","hire-03","photo-04","grow-04","promo-02"],["web-03","hire-01","photo-05","budg-03","prob-05"],["mkt-03","web-04","hire-04","photo-01","budg-01"],["web-05","cust-03","hire-02","photo-04","prob-03"],["mkt-04","budg-05","grow-04","prob-04","promo-03"],["brand-01","cust-01","hire-02","grow-05","prob-04"],["brand-04","mkt-05","cust-01","budg-04","prob-03"],["mkt-02","hire-01","photo-05","budg-03","prob-04"],["web-05","hire-03","photo-02","budg-03","prob-05"],["mkt-04","web-02","cust-05","budg-05","promo-04"],["mkt-04","cust-04","photo-03","budg-03","prob-02"],["brand-04","web-01","photo-01","grow-03","prob-04"],["brand-02","mkt-03","web-02","prob-02","promo-05"],["brand-02","web-04","cust-05","budg-02","grow-01"],["brand-05","cust-02","hire-04","budg-01","grow-02"],["brand-01","mkt-02","hire-02","prob-04","promo-01"],["brand-02","web-02","cust-03","grow-02","prob-01"],["brand-01","photo-02","budg-03","prob-02","promo-02"],["cust-04","hire-01","grow-04","prob-01","promo-03"],["brand-03","mkt-01","web-01","hire-03","prob-01"],["brand-04","web-03","cust-03","photo-04","prob-05"],["brand-02","mkt-05","hire-05","prob-04","promo-02"],["brand-04","cust-04","grow-04","prob-05","promo-01"],["web-01","hire-03","grow-05","prob-03","promo-04"],["brand-05","mkt-04","cust-05","photo-04","budg-02"],["brand-04","mkt-02","web-01","budg-01","promo-03"],["mkt-05","web-01","hire-02","budg-04","grow-03"],["brand-03","web-04","photo-01","grow-02","prob-02"],["brand-03","mkt-01","hire-02","prob-04","promo-02"],["web-03","cust-02","hire-02","photo-02","prob-01"],["brand-02","web-04","cust-03","budg-02","promo-05"],["brand-01","web-05","hire-01","photo-01","promo-04"],["mkt-03","web-04","hire-01","photo-03","budg-04"],["web-02","photo-05","budg-04","grow-05","prob-03"],["mkt-04","web-03","hire-03","budg-02","grow-01"],["web-02","cust-01","hire-05","grow-04","prob-03"],["brand-03","cust-02","budg-02","prob-04","promo-03"],["web-04","cust-02","budg-03","prob-02","promo-01"],["mkt-04","cust-04","hire-05","budg-04","grow-01"],["mkt-02","hire-04","grow-02","prob-01","promo-04"],["brand-02","web-05","cust-04","budg-05","promo-02"],["mkt-04","web-05","hire-04","grow-05","prob-05"],["brand-05","web-01","photo-04","prob-01","promo-01"],["brand-02","web-03","cust-05","photo-05","budg-04"],["cust-01","hire-01","photo-04","budg-01","prob-05"],["brand-04","photo-03","budg-02","prob-01","promo-05"],["mkt-01","hire-05","grow-04","prob-04","promo-04"],["brand-02","mkt-01","web-02","grow-05","prob-02"],["brand-05","web-03","hire-03","budg-01","grow-03"],["brand-03","mkt-02","web-04","hire-02","grow-03"],["brand-02","web-05","photo-03","prob-03","promo-04"],["web-01","hire-04","photo-02","prob-01","promo-03"],["mkt-03","web-02","budg-01","prob-04","promo-05"],["web-03","hire-01","budg-03","prob-05","promo-01"],["brand-04","cust-05","photo-01","budg-01","prob-02"],["brand-01","cust-05","hire-04","budg-04","grow-01"],["brand-03","mkt-03","cust-04","budg-05","prob-04"],["mkt-05","web-02","photo-02","grow-04","prob-04"],["web-01","hire-05","photo-05","budg-05","prob-03"],["hire-03","budg-04","grow-02","prob-02","promo-03"],["brand-01","web-04","photo-03","budg-02","promo-05"],["brand-04","mkt-05","hire-03","photo-02","prob-01"],["brand-04","mkt-02","web-04","photo-04","grow-01"],["brand-05","mkt-03","web-05","hire-03","budg-02"],["brand-01","cust-02","hire-04","budg-03","promo-02"],["brand-03","mkt-04","web-03","hire-05","grow-02"],["mkt-04","cust-03","budg-04","prob-05","promo-04"],["brand-05","cust-01","hire-02","budg-02","prob-05"],["brand-04","web-02","cust-03","hire-02","promo-03"],["brand-02","cust-04","photo-01","grow-04","prob-03"],["web-01","cust-01","hire-04","photo-04","budg-05"],["mkt-01","web-04","photo-05","budg-03","prob-04"],["cust-02","hire-05","budg-04","prob-01","promo-02"],["brand-04","mkt-02","hire-02","grow-05","promo-04"],["brand-01","web-05","cust-03","budg-05","prob-02"],["brand-01","hire-01","photo-05","grow-02","prob-02"],["brand-04","hire-02","budg-01","grow-05","promo-01"],["web-03","photo-04","budg-02","grow-03","prob-05"],["brand-02","mkt-05","cust-04","hire-05","promo-04"],["brand-03","web-03","hire-01","photo-01","budg-05"],["brand-04","mkt-02","web-02","budg-03","grow-03"],["mkt-05","web-05","hire-04","prob-04","promo-05"],["brand-03","mkt-04","web-01","cust-03","hire-03"],["brand-02","cust-05","budg-02","prob-02","promo-01"],["mkt-01","web-04","cust-02","hire-03","budg-04"],["hire-01","photo-02","budg-04","grow-04","promo-02"],["web-02","cust-01","budg-04","grow-02","prob-03"],["mkt-03","web-02","cust-02","budg-01","prob-02"],["brand-05","mkt-01","web-01","hire-02","budg-05"],["brand-03","web-01","cust-04","photo-01","budg-03"],["web-02","hire-02","photo-02","budg-01","grow-01"],["mkt-03","web-04","cust-04","hire-05","photo-04"],["brand-01","photo-05","budg-01","grow-05","prob-04"],["brand-04","mkt-03","web-04","budg-05","promo-02"],["brand-03","photo-04","budg-01","grow-01","prob-03"],["brand-02","web-05","photo-03","budg-03","promo-04"],["web-02","hire-05","photo-03","grow-04","prob-03"],["mkt-04","web-04","hire-04","grow-02","promo-03"],["brand-04","cust-01","hire-01","photo-02","budg-02"],["brand-01","web-05","budg-03","grow-04","promo-05"],["cust-05","hire-01","budg-02","prob-04","promo-03"],["brand-03","web-03","hire-03","photo-03","prob-03"],["mkt-02","web-01","budg-04","prob-01","promo-01"],["brand-01","web-01","photo-04","budg-05","grow-03"],["mkt-05","hire-04","photo-02","budg-05","prob-02"],["brand-04","mkt-02","hire-02","budg-03","promo-01"],["web-04","cust-05","hire-04","grow-05","prob-05"],["mkt-04","web-03","hire-01","budg-01","grow-03"],["brand-01","cust-02","photo-01","budg-04","prob-01"],["brand-02","cust-02","budg-02","grow-01","prob-01"],["brand-05","mkt-05","cust-04","budg-04","prob-05"],["brand-05","mkt-04","cust-04","photo-05","budg-02"],["brand-02","web-03","budg-01","grow-02","promo-02"],["brand-04","web-04","cust-03","hire-05","promo-02"],["brand-04","mkt-05","hire-04","photo-04","promo-05"],["mkt-01","web-03","cust-04","prob-02","promo-04"],["mkt-03","web-03","hire-03","grow-04","prob-01"],["brand-01","cust-05","hire-04","photo-03","prob-02"],["brand-01","web-05","cust-03","hire-01","prob-05"],["brand-02","mkt-02","web-04","photo-05","grow-04"],["web-02","cust-01","hire-02","photo-05","prob-02"],["brand-02","hire-03","budg-05","grow-01","prob-03"],["brand-01","web-02","cust-05","prob-04","promo-03"],["mkt-04","web-05","cust-01","hire-01","budg-01"],["brand-05","mkt-04","cust-04","budg-04","grow-03"],["brand-04","mkt-01","cust-02","photo-04","prob-04"],["web-01","hire-05","photo-02","grow-04","promo-04"],["web-04","cust-01","hire-04","photo-01","budg-02"],["mkt-01","hire-04","budg-04","grow-02","prob-05"],["brand-03","web-03","budg-05","prob-01","promo-01"],["hire-02","budg-04","grow-05","prob-01","promo-05"],["brand-05","web-05","budg-04","prob-05","promo-03"],["brand-04","mkt-05","cust-03","hire-01","prob-02"],["web-04","cust-05","budg-03","grow-05","prob-02"],["mkt-02","hire-01","budg-01","prob-04","promo-05"],["brand-05","web-04","grow-01","prob-03","promo-04"],["brand-03","web-01","cust-04","grow-03","prob-03"],["web-01","hire-05","photo-04","grow-04","promo-02"],["brand-05","mkt-03","hire-03","budg-03","prob-02"],["web-04","photo-01","budg-03","grow-05","prob-04"],["brand-05","web-03","hire-02","photo-03","grow-04"],["brand-02","mkt-05","web-05","budg-04","grow-02"],["brand-03","hire-05","grow-02","prob-03","promo-04"],["brand-03","web-02","hire-05","photo-03","prob-05"],["web-02","hire-04","photo-02","grow-01","prob-01"],["brand-01","mkt-01","hire-04","budg-04","promo-01"],["brand-04","cust-02","photo-04","budg-02","grow-05"],["brand-05","mkt-03","web-02","hire-03","budg-05"],["brand-02","mkt-05","web-01","hire-02","promo-05"],["brand-02","mkt-02","web-05","photo-05","prob-04"],["cust-03","hire-02","budg-03","grow-04","prob-05"],["mkt-02","web-02","hire-02","budg-01","promo-03"],["web-05","hire-04","photo-04","grow-03","promo-04"],["mkt-04","cust-04","hire-02","grow-03","prob-03"],["web-01","cust-03","photo-02","budg-02","prob-02"],["brand-01","mkt-03","budg-01","prob-04","promo-02"],["mkt-04","cust-01","hire-01","prob-02","promo-04"],["brand-04","cust-02","hire-04","prob-05","promo-01"],["brand-02","mkt-01","web-04","budg-01","promo-05"],["brand-05","hire-03","budg-05","prob-02","promo-03"],["brand-04","mkt-05","cust-05","budg-01","prob-01"],["mkt-04","hire-05","grow-04","prob-02","promo-05"],["brand-03","hire-04","grow-02","prob-01","promo-02"],["brand-01","web-01","cust-02","hire-01","promo-02"],["brand-02","web-03","photo-02","prob-04","promo-03"],["brand-03","web-02","hire-03","photo-04","promo-01"],["mkt-02","web-03","budg-05","grow-04","prob-03"],["mkt-03","web-04","budg-02","grow-01","prob-02"],["mkt-04","web-01","budg-03","prob-03","promo-01"],["brand-03","cust-01","hire-03","photo-04","budg-02"],["brand-02","web-02","cust-01","hire-02","photo-05"],["web-04","hire-04","photo-01","grow-03","prob-01"],["brand-04","cust-04","photo-01","budg-04","grow-02"],["brand-01","mkt-03","hire-04","grow-01","prob-04"],["brand-01","cust-04","hire-05","photo-05","budg-03"],["brand-04","web-04","cust-05","hire-01","photo-03"],["brand-02","cust-04","budg-05","grow-05","promo-04"],["brand-05","web-04","photo-02","budg-01","promo-02"],["brand-03","web-03","hire-03","photo-01","budg-03"],["web-05","cust-03","hire-03","grow-04","prob-02"],["web-03","cust-02","hire-01","budg-02","grow-02"],["mkt-05","web-04","hire-02","photo-03","prob-01"],["cust-05","hire-04","budg-04","grow-03","prob-03"],["web-05","cust-01","hire-01","prob-01","promo-04"],["web-03","hire-02","photo-04","prob-05","promo-03"],["photo-02","budg-04","grow-01","prob-04","promo-04"],["brand-01","hire-01","grow-05","prob-04","promo-05"],["brand-04","mkt-04","cust-03","grow-02","prob-04"],["mkt-04","web-01","hire-05","photo-04","promo-02"],["mkt-02","web-01","hire-02","photo-05","budg-02"],["mkt-01","web-04","cust-01","budg-04","prob-01"],["brand-02","web-05","cust-04","hire-03","photo-03"],["brand-03","web-02","hire-05","photo-01","budg-03"],["mkt-04","cust-04","photo-01","budg-04","prob-05"],["brand-04","mkt-01","web-04","cust-02","budg-05"],["mkt-02","web-02","hire-03","prob-04","promo-01"],["brand-03","web-02","hire-05","grow-04","promo-01"],["brand-04","mkt-02","budg-03","grow-05","prob-01"],["brand-05","mkt-04","budg-02","grow-05","promo-04"],["brand-03","web-04","cust-05","photo-05","budg-02"],["brand-01","cust-02","hire-02","budg-02","promo-03"],["brand-04","web-01","photo-02","budg-01","grow-03"],["brand-02","mkt-01","budg-04","grow-01","prob-02"],["web-05","hire-01","budg-03","grow-01","prob-03"],["brand-02","mkt-05","web-04","budg-05","grow-02"],["web-05","hire-02","photo-04","budg-05","promo-05"],["brand-05","cust-02","hire-04","photo-03","prob-04"],["mkt-02","hire-04","photo-05","budg-02","prob-05"],["mkt-02","hire-04","budg-01","prob-03","promo-02"],["brand-03","mkt-03","hire-02","photo-04","budg-05"],["mkt-05","hire-01","grow-04","prob-03","promo-04"],["web-02","cust-05","hire-05","photo-02","budg-04"],["brand-04","web-01","cust-03","prob-02","promo-05"],["brand-01","mkt-04","web-03","photo-04","promo-05"],["brand-02","web-03","photo-02","prob-04","promo-01"],["brand-01","web-04","cust-03","budg-04","promo-03"],["brand-02","cust-01","hire-03","grow-04","promo-04"],["brand-05","hire-05","budg-04","grow-03","prob-03"],["web-05","cust-04","hire-05","photo-01","prob-04"],["web-02","budg-01","grow-05","prob-02","promo-02"],["brand-05","mkt-04","hire-04","photo-03","grow-04"],["brand-03","web-05","hire-03","grow-02","prob-05"],["brand-04","web-03","cust-05","budg-02","grow-05"],["brand-05","mkt-03","photo-04","budg-04","prob-05"],["web-05","cust-04","hire-01","grow-01","prob-01"],["brand-01","mkt-05","hire-03","photo-04","prob-05"],["brand-04","web-02","budg-02","grow-03","promo-03"],["mkt-03","web-04","cust-04","prob-04","promo-02"],["brand-04","mkt-01","web-02","grow-01","prob-02"],["web-03","cust-01","hire-05","budg-01","prob-03"],["hire-04","photo-01","budg-04","prob-05","promo-02"],["brand-04","mkt-02","web-01","cust-02","promo-04"],["brand-02","mkt-04","grow-02","prob-04","promo-05"],["brand-05","web-03","hire-01","prob-01","promo-01"],["brand-02","web-05","hire-05","photo-03","budg-03"],["brand-01","cust-03","hire-01","prob-05","promo-04"],["web-03","cust-04","photo-05","budg-05","prob-01"],["brand-02","mkt-01","hire-01","budg-02","promo-02"],["brand-04","mkt-02","cust-03","hire-02","budg-03"],["web-05","cust-02","photo-02","budg-01","prob-04"],["cust-05","hire-05","grow-04","prob-02","promo-04"],["brand-05","mkt-04","cust-01","hire-04","photo-04"],["brand-02","mkt-01","cust-04","budg-03","prob-05"],["brand-04","hire-02","photo-03","budg-02","grow-03"],["mkt-01","web-01","photo-05","budg-04","prob-02"],["mkt-05","web-04","budg-03","grow-01","prob-04"],["brand-01","cust-04","photo-05","grow-04","prob-03"],["brand-04","web-01","grow-05","prob-01","promo-05"],["brand-03","hire-03","budg-05","grow-02","prob-03"],["mkt-05","web-04","cust-03","hire-04","prob-03"],["mkt-03","web-02","cust-02","budg-02","prob-02"],["web-04","cust-01","photo-01","budg-04","prob-01"],["brand-03","web-01","cust-05","photo-04","prob-05"],["brand-02","mkt-03","web-04","hire-02","promo-01"],["brand-01","mkt-04","photo-03","budg-01","prob-05"],["mkt-04","web-02","budg-05","grow-05","prob-03"],["brand-05","hire-04","photo-02","grow-03","prob-04"],["brand-01","hire-05","photo-01","budg-03","prob-03"],["mkt-03","cust-04","hire-04","budg-05","grow-04"],["brand-03","cust-03","hire-02","grow-04","promo-04"],["web-04","cust-02","hire-02","budg-05","promo-05"],["brand-02","web-02","photo-05","budg-04","promo-03"],["brand-01","web-01","grow-02","prob-04","promo-01"],["brand-01","mkt-05","hire-04","photo-01","prob-02"],["brand-02","hire-02","photo-02","budg-01","grow-03"],["brand-04","web-01","hire-04","grow-01","promo-01"],["web-02","photo-04","budg-02","grow-02","promo-02"],["brand-05","cust-01","hire-05","budg-01","prob-01"],["brand-03","cust-04","hire-01","photo-05","budg-05"],["mkt-04","hire-02","budg-03","grow-04","promo-01"],["web-05","hire-02","budg-03","grow-04","promo-03"],["brand-05","web-02","hire-03","budg-05","promo-03"],["brand-02","cust-05","hire-04","budg-02","grow-01"],["mkt-01","web-04","cust-05","budg-02","prob-01"],["brand-02","mkt-02","hire-02","budg-03","promo-05"],["brand-04","mkt-05","web-03","cust-02","budg-01"],["cust-01","hire-01","budg-04","grow-05","prob-04"],["brand-03","hire-01","photo-02","prob-05","promo-04"],["mkt-01","photo-04","budg-02","prob-03","promo-04"],["mkt-02","web-01","hire-03","budg-04","grow-05"],["brand-04","cust-02","photo-04","prob-01","promo-02"],["mkt-04","photo-03","budg-05","prob-04","promo-04"],["brand-01","web-03","hire-05","grow-05","promo-04"],["brand-03","web-03","hire-05","prob-01","promo-03"],["brand-05","hire-04","photo-02","budg-02","promo-05"],["brand-01","web-02","photo-03","prob-02","promo-02"],["mkt-05","web-04","hire-03","photo-05","prob-02"],["cust-05","hire-04","budg-01","grow-03","prob-04"],["mkt-02","web-04","hire-03","prob-01","promo-05"],["brand-04","cust-02","hire-03","budg-01","grow-02"],["brand-04","photo-03","budg-01","prob-04","promo-01"],["mkt-05","web-03","cust-03","hire-04","prob-04"],["brand-02","web-01","photo-02","prob-03","promo-02"],["mkt-03","web-02","cust-04","hire-03","prob-05"],["brand-05","web-03","cust-05","budg-01","grow-04"],["brand-04","mkt-01","web-05","grow-04","prob-05"],["cust-04","hire-01","photo-04","grow-03","prob-01"],["mkt-04","web-05","hire-01","grow-01","prob-01"],["brand-04","photo-01","budg-03","grow-02","prob-02"],["brand-05","web-05","cust-01","hire-03","budg-02"],["mkt-05","web-04","budg-04","prob-03","promo-01"],["web-05","cust-03","budg-01","grow-04","prob-01"],["brand-03","hire-05","photo-04","budg-02","promo-03"],["brand-01","web-02","cust-02","photo-01","budg-02"],["brand-05","mkt-03","web-01","hire-03","budg-03"],["mkt-01","web-01","photo-02","budg-01","prob-04"],["web-03","cust-04","budg-05","grow-01","prob-02"],["brand-01","web-01","photo-01","budg-04","grow-02"],["brand-04","mkt-04","photo-05","budg-04","promo-05"],["brand-03","mkt-03","web-02","budg-05","grow-04"],["web-01","hire-01","photo-04","grow-03","prob-05"],["brand-03","mkt-05","web-04","cust-03","hire-04"],["web-01","cust-03","hire-02","prob-02","promo-02"],["mkt-02","web-02","cust-01","hire-03","budg-04"],["brand-02","mkt-02","hire-03","photo-02","prob-01"],["brand-02","cust-02","budg-04","grow-05","promo-04"],["mkt-02","web-03","cust-05","budg-01","prob-04"],["web-04","hire-04","photo-03","budg-01","promo-05"],["brand-01","hire-01","photo-04","grow-03","promo-04"],["brand-05","mkt-04","hire-02","photo-05","promo-04"],["brand-03","mkt-03","web-01","hire-05","budg-03"],["brand-02","mkt-04","cust-04","hire-01","grow-01"],["brand-05","web-05","cust-01","budg-03","prob-02"],["brand-01","cust-02","hire-02","prob-02","promo-03"],["brand-02","web-03","cust-04","prob-05","promo-03"],["mkt-01","web-03","hire-02","budg-05","prob-05"],["mkt-01","web-05","budg-02","grow-04","prob-03"],["brand-05","cust-03","hire-05","budg-02","prob-03"],["web-01","photo-03","budg-01","grow-02","prob-04"],["web-05","budg-04","grow-02","prob-02","promo-05"],["mkt-05","web-02","cust-05","hire-01","budg-02"],["brand-01","mkt-05","hire-02","photo-05","prob-02"],["brand-03","mkt-03","hire-04","prob-04","promo-02"],["brand-02","photo-05","budg-04","prob-01","promo-03"],["brand-02","web-05","cust-04","hire-05","grow-05"],["mkt-01","web-04","hire-01","photo-03","budg-04"],["hire-04","photo-05","budg-03","grow-03","prob-04"],["brand-02","photo-01","budg-05","grow-04","prob-03"],["cust-03","hire-02","budg-02","grow-01","prob-04"],["brand-04","mkt-02","web-04","cust-04","grow-01"],["brand-05","web-03","grow-02","prob-03","promo-04"],["brand-01","cust-04","budg-03","prob-03","promo-01"],["brand-03","mkt-02","web-02","photo-01","budg-04"],["mkt-03","web-04","hire-01","prob-04","promo-01"],["web-04","cust-02","hire-05","photo-03","budg-04"],["brand-01","web-01","budg-05","prob-05","promo-03"],["mkt-03","web-02","cust-05","hire-04","prob-01"],["mkt-04","web-02","hire-04","photo-02","grow-05"],["mkt-02","web-02","hire-03","photo-01","prob-04"],["brand-03","cust-05","hire-05","budg-01","promo-04"],["brand-03","mkt-04","grow-04","prob-03","promo-02"],["brand-04","mkt-05","hire-01","grow-03","prob-02"],["web-03","cust-02","hire-03","grow-04","prob-05"],["brand-05","mkt-04","photo-04","prob-01","promo-02"],["brand-04","hire-03","grow-05","prob-04","promo-01"],["brand-03","web-05","hire-01","budg-05","promo-05"],["hire-04","budg-03","grow-02","prob-02","promo-03"],["brand-02","mkt-03","cust-01","hire-04","prob-02"],["brand-04","mkt-01","cust-01","budg-02","prob-02"],["brand-02","cust-05","hire-02","budg-01","grow-05"],["web-05","cust-03","hire-03","budg-03","prob-01"],["web-02","cust-05","photo-02","budg-01","prob-01"],["brand-01","web-01","grow-05","prob-02","promo-02"],["hire-02","photo-02","budg-01","prob-02","promo-01"],["brand-02","mkt-04","budg-03","grow-03","prob-05"],["mkt-02","web-01","cust-01","hire-04","budg-01"],["web-03","cust-02","hire-01","photo-02","budg-02"],["brand-01","web-04","cust-03","budg-04","grow-01"],["brand-03","hire-01","photo-01","budg-05","prob-03"],["web-02","cust-05","hire-02","photo-05","prob-01"],["mkt-04","web-04","hire-05","photo-01","budg-05"],["mkt-04","photo-03","budg-02","prob-03","promo-04"],["brand-01","web-02","photo-05","budg-04","promo-01"],["web-05","cust-04","hire-03","photo-05","budg-01"],["brand-04","cust-02","grow-03","prob-04","promo-04"],["brand-05","web-02","photo-04","budg-03","grow-03"],["brand-05","cust-04","hire-02","grow-04","promo-05"],["brand-04","mkt-01","web-04","prob-01","promo-01"],["brand-01","mkt-05","web-03","hire-04","grow-02"],["brand-01","mkt-02","web-05","photo-04","budg-05"],["brand-05","mkt-05","hire-02","photo-04","promo-04"],["web-01","budg-03","grow-01","prob-03","promo-04"],["brand-04","mkt-04","cust-03","hire-05","prob-05"],["web-03","hire-04","photo-01","budg-02","promo-02"],["brand-01","web-02","cust-01","hire-02","photo-02"],["hire-04","photo-04","grow-02","prob-04","promo-03"],["hire-01","photo-03","budg-05","grow-04","prob-01"],["mkt-01","hire-04","budg-02","prob-02","promo-03"],["hire-05","photo-03","budg-03","prob-02","promo-04"],["brand-03","web-01","photo-05","grow-04","promo-04"],["web-05","cust-01","budg-04","grow-04","prob-05"],["mkt-03","web-01","hire-02","budg-04","grow-05"],["brand-05","web-04","photo-04","prob-05","promo-05"],["brand-04","mkt-03","web-03","budg-02","promo-02"],["brand-03","mkt-01","web-02","prob-04","promo-02"],["mkt-04","web-03","photo-01","budg-01","prob-03"],["brand-03","mkt-04","hire-03","photo-04","grow-02"],["brand-04","mkt-02","web-05","cust-01","budg-04"],["brand-02","hire-03","budg-04","grow-03","promo-02"],["web-04","cust-03","hire-02","budg-01","promo-05"],["web-02","hire-04","photo-02","budg-03","promo-01"],["brand-02","web-05","cust-04","prob-03","promo-03"],["web-01","hire-05","photo-04","prob-03","promo-05"],["mkt-05","web-01","hire-04","photo-03","budg-02"],["brand-04","cust-04","photo-03","budg-04","grow-02"],["hire-02","photo-02","grow-05","prob-04","promo-04"],["brand-01","mkt-04","web-03","budg-03","grow-01"],["mkt-01","web-04","hire-01","prob-02","promo-05"],["web-04","cust-01","budg-01","grow-03","prob-04"],["brand-03","mkt-05","web-01","cust-02","budg-04"],["brand-03","web-05","cust-05","hire-01","budg-05"],["mkt-02","cust-02","hire-02","budg-02","prob-05"],["brand-02","mkt-02","cust-05","hire-04","budg-05"],["web-04","hire-01","photo-03","grow-01","prob-04"],["cust-03","hire-05","budg-05","grow-04","prob-04"],["brand-01","cust-04","hire-05","photo-02","prob-05"],["brand-05","mkt-05","web-04","photo-05","budg-04"],["brand-03","mkt-01","budg-01","prob-03","promo-04"],["brand-05","web-04","hire-05","grow-04","promo-01"],["mkt-02","web-03","hire-04","grow-03","prob-02"],["brand-05","budg-03","grow-05","prob-01","promo-04"],["cust-03","hire-03","photo-04","budg-02","prob-05"],["brand-02","mkt-02","hire-01","budg-02","promo-03"],["brand-04","cust-02","hire-02","photo-01","prob-03"],["mkt-03","web-04","cust-02","budg-03","prob-02"],["brand-04","web-05","budg-04","grow-05","promo-05"],["brand-01","web-05","hire-05","prob-01","promo-03"],["web-04","cust-05","hire-01","grow-05","prob-01"],["web-03","cust-04","photo-01","budg-02","prob-05"],["brand-04","web-02","cust-02","budg-01","grow-01"],["brand-02","mkt-01","hire-04","photo-05","budg-01"],["web-04","photo-02","budg-05","grow-02","prob-01"],["brand-04","photo-01","budg-03","prob-02","promo-02"],["brand-05","mkt-03","hire-02","budg-05","prob-03"],["web-01","cust-04","budg-05","grow-01","prob-01"],["cust-04","hire-02","budg-03","grow-04","promo-01"],["web-03","cust-05","hire-03","budg-03","promo-04"],["brand-03","hire-03","photo-02","prob-04","promo-02"],["brand-01","mkt-04","hire-05","prob-03","promo-05"],["brand-04","mkt-04","cust-01","hire-04","photo-02"],["brand-05","cust-03","budg-04","grow-02","prob-04"]];
// START FROM ZERO - shared game rules (server side only)



const START_BUDGET = 3000;
const CHALLENGES = 5;
const SECONDS_PER_CHALLENGE = 20;
const GRACE_MS = 2000;          // network + render slack on the countdown
const QUALIFY_SUCCESS = 70;     // leaderboard qualification floor

const byId = new Map(SCENARIOS.map(s => [s.id, s]));

function shuffled(arr, rnd) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Pick one balanced challenge set and randomise the answer order inside each challenge.
function newDraw(rnd) {
  const set = SETS[Math.floor(rnd() * SETS.length)];
  const challenges = set.map(id => {
    const sc = byId.get(id);
    if (!sc) throw new Error('missing scenario ' + id);
    const order = shuffled([0, 1, 2], rnd);       // order[slot] = original option index
    return { id: sc.id, cat: sc.cat, q: sc.q, order };
  });
  return challenges;
}

function publicChallenge(run, i) {
  const ch = run.challenges[i];
  const sc = byId.get(ch.id);
  return {
    i,
    cat: ch.cat,
    q: ch.q,
    opts: ch.order.map((orig, slot) => ({
      k: 'o' + (slot + 1),
      cost: sc.opts[orig].cost,
      t: sc.opts[orig].t
    }))
  };
}

// Turn a client key ("o2") into the original option index for that challenge.
function slotToOrig(run, i, key) {
  const m = /^o([123])$/.exec(String(key || ''));
  if (!m) return -1;
  const slot = Number(m[1]) - 1;
  const order = run.challenges[i].order;
  return order[slot] === undefined ? -1 : order[slot];
}

function option(run, i, origIdx) {
  return byId.get(run.challenges[i].id).opts[origIdx];
}

function totals(run) {
  let spent = 0, gain = 0;
  for (const a of run.answers) {
    if (!a) continue;
    const o = option(run, a.i, a.orig);
    spent += o.cost;
    gain += o.gain;
  }
  const success = Math.max(0, Math.min(100, gain));
  const remaining = Math.max(0, START_BUDGET - spent);
  const efficiency = (remaining / START_BUDGET) * 100;
  const score = 0.8 * success + 0.2 * efficiency;
  return {
    success: round1(success),
    spent,
    remaining,
    efficiency: round1(efficiency),
    score: round1(score)
  };
}

function round1(n) { return Math.round(n * 10) / 10; }

// Feedback has to reflect budget management, not only success.
function feedback(success, efficiency, score) {
  let title;
  if (score >= 90) title = 'Outstanding Business Owner!';
  else if (score >= 75) title = 'Smart Entrepreneur!';
  else if (score >= 60) title = 'Promising Startup Founder!';
  else if (score >= 40) title = 'Your Business Needs Improvement!';
  else title = 'Time to Rethink Your Strategy!';

  let money;
  if (efficiency >= 65) money = 'You protected your cash and still grew. That is how a small business survives.';
  else if (efficiency >= 45) money = 'Your spending was reasonable for the growth you bought.';
  else if (efficiency >= 25) money = 'You grew fast, but you burned most of your budget doing it.';
  else money = 'You bought growth with almost all your cash. A real shop cannot survive that.';

  let tip;
  if (success >= 90 && efficiency >= 55) tip = 'Near perfect: strong business and a healthy cash box.';
  else if (success >= 90) tip = 'Great business result, but an expensive one.';
  else if (efficiency >= 65) tip = 'Careful with money, but you left growth on the table.';
  else if (success >= 70) tip = 'Solid growth. Look for cheaper ways to get the same result.';
  else tip = 'The business needed more investment in the right places.';

  return { title, money, tip };
}


const G = { START_BUDGET, CHALLENGES, SECONDS_PER_CHALLENGE, GRACE_MS, QUALIFY_SUCCESS,
  newDraw, publicChallenge, slotToOrig, option, totals, feedback, round1, shuffled };
// START FROM ZERO - the server side of the game.
// Every number that decides a score is produced here, never in the browser:
// the draw, the budget check, the success total and the final entrepreneur score.

const crypto = {
  randomBytes(n) {
    const a = new Uint8Array(n);
    (self.crypto || window.crypto).getRandomValues(a);
    return {
      toString() { let s = ''; for (let i = 0; i < a.length; i++) s += a[i].toString(16).padStart(2, '0'); return s; },
      readUInt32BE() { return ((a[0] << 24) >>> 0) + (a[1] << 16) + (a[2] << 8) + a[3]; }
    };
  }
};



const RUN_TTL = 60 * 60 * 2;          // a run lives two hours
const DEVICE_TTL = 60 * 60 * 24 * 120;
const MAX_ENTRIES = 3000;             // hard cap so the board cannot be flooded
const ADMIN_KEY = 'sfz-organizer';

function id(n) { return crypto.randomBytes(n).toString('hex'); }
function nowMs() { return Date.now(); }
function rnd() { return crypto.randomBytes(4).readUInt32BE(0) / 4294967296; }

function cleanName(raw) {
  let s = String(raw == null ? '' : raw).replace(/[\u0000-\u001f\u007f]/g, ' ');
  s = s.replace(/\s+/g, ' ').trim().slice(0, 20);
  return s;
}
function safeName(s) { return s.replace(/[<>&"']/g, ''); }

function json(status, body, extraHeaders) {
  return {
    status,
    headers: Object.assign({
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*',
      'access-control-allow-headers': 'content-type',
      'access-control-allow-methods': 'GET,POST,OPTIONS'
    }, extraHeaders || {}),
    body: JSON.stringify(body)
  };
}

function cachedJson(seconds, body) {
  const r = json(200, body);
  r.headers['cache-control'] = 'public, max-age=' + seconds + ', s-maxage=' + seconds + ', stale-while-revalidate=' + (seconds * 3);
  return r;
}

async function loadRun(store, runId) {
  if (!runId || !/^[a-f0-9]{16,64}$/.test(String(runId))) return null;
  const raw = await store.get('run:' + runId);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}
async function saveRun(store, run) {
  await store.set('run:' + run.id, JSON.stringify(run), RUN_TTL);
}

function progress(run) {
  const t = G.totals(run);
  return { success: t.success, remaining: t.remaining, spent: t.spent };
}

function affordable(run, challengeIndex, opt) {
  const t = G.totals(run);
  return opt.cost <= t.remaining;
}

// ---------------------------------------------------------------- actions

async function actionStart(store, body) {
  const challenges = G.newDraw(rnd);
  const run = {
    id: id(12),
    token: id(16),
    device: String(body.device || '').slice(0, 64),
    created: nowMs(),
    challenges: challenges.map(c => ({ id: c.id, cat: c.cat, q: c.q, order: c.order })),
    answers: [],
    startedAt: nowMs(),
    stepStartedAt: nowMs(),
    step: 0,
    finished: false,
    practice: false
  };
  await saveRun(store, run);
  return json(200, {
    runId: run.id,
    token: run.token,
    budget: G.START_BUDGET,
    success: 0,
    remaining: G.START_BUDGET,
    total: G.CHALLENGES,
    seconds: G.SECONDS_PER_CHALLENGE,
    challenges: [G.publicChallenge(run, 0)]
  });
}

// Shared by answer / timeout / skip: record what happened for the current step.
async function advance(store, run, origIdx, meta) {
  const i = run.step;
  if (origIdx !== null) {
    run.answers[i] = { i, orig: origIdx, at: nowMs() };
  } else {
    run.answers[i] = { i, orig: null, skipped: true, reason: meta && meta.reason || 'skipped', at: nowMs() };
  }
  run.step = i + 1;
  run.stepStartedAt = nowMs();
  const p = progress(run);
  const done = run.step >= G.CHALLENGES;
  if (!done) await saveRun(store, run); else await saveRun(store, run);
  const out = {
    ok: true,
    i,
    done,
    success: p.success,
    remaining: p.remaining,
    spent: p.spent
  };
  if (origIdx !== null) {
    const o = G.option(run, i, origIdx);
    out.cost = o.cost;
    out.gain = o.gain;
  } else {
    out.cost = 0;
    out.gain = 0;
    out.skipped = true;
    out.reason = (meta && meta.reason) || 'skipped';
  }
  if (!done) out.next = G.publicChallenge(run, run.step);
  return json(200, out);
}

async function actionAnswer(store, body) {
  const run = await loadRun(store, body.runId);
  if (!run) return json(404, { error: 'run_not_found' });
  if (run.token !== body.token) return json(403, { error: 'bad_token' });
  if (run.finished) return json(409, { error: 'run_finished' });
  const i = Number(body.i);
  if (i !== run.step) return json(409, { error: 'wrong_step', step: run.step });
  const elapsed = nowMs() - run.stepStartedAt;
  if (elapsed > (G.SECONDS_PER_CHALLENGE * 1000) + G.GRACE_MS) {
    return advance(store, run, null, { reason: 'timeout' });
  }
  const orig = G.slotToOrig(run, i, body.k);
  if (orig < 0) return json(400, { error: 'bad_option' });
  const opt = G.option(run, i, orig);
  if (!affordable(run, i, opt)) return json(409, { error: 'not_affordable', cost: opt.cost });
  return advance(store, run, orig, null);
}

async function actionSkip(store, body) {
  const run = await loadRun(store, body.runId);
  if (!run) return json(404, { error: 'run_not_found' });
  if (run.token !== body.token) return json(403, { error: 'bad_token' });
  if (run.finished) return json(409, { error: 'run_finished' });
  const i = Number(body.i);
  if (i !== run.step) return json(409, { error: 'wrong_step', step: run.step });
  const elapsed = nowMs() - run.stepStartedAt;
  const ch = run.challenges[i];
  const anyAffordable = ch.order.some(o => affordable(run, i, G.option(run, i, o)));
  const timedOut = elapsed > (G.SECONDS_PER_CHALLENGE * 1000) + G.GRACE_MS;
  if (anyAffordable && !timedOut) return json(409, { error: 'not_allowed', reason: 'still_affordable' });
  return advance(store, run, null, { reason: timedOut ? 'timeout' : 'no_budget' });
}

async function actionFinish(store, body) {
  const run = await loadRun(store, body.runId);
  if (!run) return json(404, { error: 'run_not_found' });
  if (run.token !== body.token) return json(403, { error: 'bad_token' });
  if (run.answers.filter(Boolean).length < G.CHALLENGES) return json(409, { error: 'not_complete' });

  const t = G.totals(run);
  const name = cleanName(body.name);
  if (name.length < 2) return json(400, { error: 'bad_name' });
  const ms = Math.max(0, nowMs() - run.startedAt);
  const key = name.toLowerCase();

  // One official attempt per participant: the same name or the same phone
  // finishing twice is recorded, but only the first attempt is ranked.
  const board = await store.hgetall('board');
  const names = await store.hgetall('names');
  const devs = await store.hgetall('devs');
  const device = String(body.device || run.device || '').slice(0, 64);
  const alreadyNamed = !!names[key];
  const alreadyDevice = device && !!devs[device];
  const official = !alreadyNamed && !alreadyDevice && Object.keys(board).length < MAX_ENTRIES;

  const feedback = G.feedback(t.success, t.efficiency, t.score);
  const code = id(3).toUpperCase().slice(0, 5);
  const entry = {
    id: id(8),
    name: safeName(name),
    score: t.score,
    success: t.success,
    remaining: t.remaining,
    spent: t.spent,
    ms,
    at: nowMs(),
    code
  };
  run.finished = true;
  run.practice = !official;
  await saveRun(store, run);

  let rank = null, total = 0, qualified = t.success >= G.QUALIFY_SUCCESS;
  if (official) {
    await store.hset('board', entry.id, JSON.stringify(entry));
    await store.hset('names', key, entry.id);
    if (device) await store.hset('devs', device, entry.id);
    await store.incr('plays');
  }
  const rows = Object.values(await store.hgetall('board')).map(x => {
    try { return JSON.parse(x); } catch (e) { return null; }
  }).filter(Boolean).sort(rankSort);
  total = rows.length;
  const found = rows.findIndex(r => r.id === entry.id);
  if (found >= 0) rank = found + 1;

  return json(200, {
    success: t.success,
    spent: t.spent,
    remaining: t.remaining,
    efficiency: t.efficiency,
    score: t.score,
    rank,
    total,
    qualified,
    official,
    code: official ? code : null,
    feedback,
    budget: G.START_BUDGET,
    name: safeName(name),
    alreadyNamed,
    alreadyDevice: !!alreadyDevice
  });
}

function rankSort(a, b) {
  if (b.score !== a.score) return b.score - a.score;
  if (b.success !== a.success) return b.success - a.success;
  if (b.remaining !== a.remaining) return b.remaining - a.remaining;
  return a.ms - b.ms;
}

// Resume support: a phone that slept or lost signal can pick the run back up.
async function actionState(store, body) {
  const run = await loadRun(store, body.runId);
  if (!run) return json(404, { error: 'run_not_found' });
  if (run.token !== body.token) return json(403, { error: 'bad_token' });
  const p = progress(run);
  const out = { ok: true, step: run.step, total: G.CHALLENGES, success: p.success, remaining: p.remaining, spent: p.spent, finished: run.finished, seconds: G.SECONDS_PER_CHALLENGE };
  if (!run.finished && run.step < G.CHALLENGES) out.challenge = G.publicChallenge(run, run.step);
  if (!run.finished && run.step < G.CHALLENGES) out.elapsedMs = nowMs() - run.stepStartedAt;
  return json(200, out);
}

async function actionBoard(store) {
  const raw = await store.hgetall('board');
  const rows = Object.values(raw).map(x => {
    try { return JSON.parse(x); } catch (e) { return null; }
  }).filter(Boolean).sort(rankSort);
  const entries = rows.slice(0, 25).map((r, i) => ({
    rank: i + 1,
    name: r.name,
    score: r.score,
    success: r.success,
    remaining: r.remaining,
    ms: r.ms
  }));
  return cachedJson(5, {
    count: rows.length,
    qualify: G.QUALIFY_SUCCESS,
    entries,
    leader: entries[0] || null
  });
}

async function actionStats(store) {
  const raw = await store.hgetall('board');
  const rows = Object.values(raw).map(x => {
    try { return JSON.parse(x); } catch (e) { return null; }
  }).filter(Boolean).sort(rankSort);
  const n = rows.length;
  const sum = f => rows.reduce((t, r) => t + f(r), 0);
  const bands = { outstanding: 0, smart: 0, promising: 0, needs: 0, rethink: 0 };
  for (const r of rows) {
    if (r.score >= 90) bands.outstanding++;
    else if (r.score >= 75) bands.smart++;
    else if (r.score >= 60) bands.promising++;
    else if (r.score >= 40) bands.needs++;
    else bands.rethink++;
  }
  const recent = rows.slice().sort((a, b) => b.at - a.at).slice(0, 8).map(r => ({
    name: r.name, score: r.score, success: r.success, remaining: r.remaining, at: r.at
  }));
  return cachedJson(6, {
    players: n,
    avgSuccess: n ? G.round1(sum(r => r.success) / n) : 0,
    avgScore: n ? G.round1(sum(r => r.score) / n) : 0,
    avgRemaining: n ? Math.round(sum(r => r.remaining) / n) : 0,
    qualified: rows.filter(r => r.success >= G.QUALIFY_SUCCESS).length,
    budget: G.START_BUDGET,
    bands,
    top: rows.slice(0, 5).map((r, i) => ({ rank: i + 1, name: r.name, score: r.score, success: r.success, remaining: r.remaining })),
    recent,
    updatedAt: nowMs()
  });
}

async function actionAdmin(store, body) {
  if (!ADMIN_KEY) return json(503, { error: 'admin_key_not_configured' });
  if (String(body.key || '') !== ADMIN_KEY) return json(403, { error: 'bad_key' });
  const op = String(body.op || '');
  if (op === 'reset') {
    const board = await store.hgetall('board');
    for (const k of Object.keys(board)) await store.hdel('board', k);
    await store.del('names');
    await store.del('devs');
    await store.set('plays', '0');
    return json(200, { ok: true, cleared: Object.keys(board).length });
  }
  if (op === 'undo') {
    const board = await store.hgetall('board');
    const rows = Object.values(board).map(x => JSON.parse(x)).sort((a, b) => b.at - a.at);
    if (!rows.length) return json(200, { ok: true, removed: null });
    const last = rows[0];
    await store.hdel('board', last.id);
    const names = await store.hgetall('names');
    for (const [k, v] of Object.entries(names)) if (v === last.id) await store.hdel('names', k);
    const devs = await store.hgetall('devs');
    for (const [k, v] of Object.entries(devs)) if (v === last.id) await store.hdel('devs', k);
    return json(200, { ok: true, removed: { name: last.name, score: last.score } });
  }
  if (op === 'delete') {
    const target = String(body.id || '');
    const board = await store.hgetall('board');
    if (!board[target]) return json(404, { error: 'not_found' });
    await store.hdel('board', target);
    const names = await store.hgetall('names');
    for (const [k, v] of Object.entries(names)) if (v === target) await store.hdel('names', k);
    const devs = await store.hgetall('devs');
    for (const [k, v] of Object.entries(devs)) if (v === target) await store.hdel('devs', k);
    return json(200, { ok: true });
  }
  if (op === 'csv') {
    const board = await store.hgetall('board');
    const rows = Object.values(board).map(x => JSON.parse(x)).sort(rankSort);
    const head = 'rank,name,entrepreneur_score,business_success_pct,remaining_egp,spent_egp,seconds,claim_code,finished_at\n';
    const body2 = rows.map((r, i) => [
      i + 1, '"' + String(r.name).replace(/"/g, '""') + '"', r.score, r.success, r.remaining, r.spent,
      Math.round(r.ms / 1000), r.code, new Date(r.at).toISOString()
    ].join(',')).join('\n');
    return {
      status: 200,
      headers: { 'content-type': 'text/csv; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' },
      body: head + body2 + '\n'
    };
  }
  if (op === 'list') {
    const board = await store.hgetall('board');
    const rows = Object.values(board).map(x => JSON.parse(x)).sort((a, b) => b.at - a.at).slice(0, 60);
    return json(200, { ok: true, count: rows.length, rows });
  }
  return json(400, { error: 'unknown_op' });
}

async function handle(store, req) {
  const method = (req.method || 'GET').toUpperCase();
  if (method === 'OPTIONS') return json(204, {});
  let body = {};
  if (method === 'POST') {
    let raw = req.body;
    if (typeof raw === 'string') {
      try { raw = JSON.parse(raw || '{}'); } catch (e) { return json(400, { error: 'bad_json' }); }
    }
    body = raw || {};
  } else {
    body = req.query || {};
  }
  const a = String(body.a || req.query && req.query.a || 'board');
  try {
    switch (a) {
      case 'start': return await actionStart(store, body);
      case 'answer': return await actionAnswer(store, body);
      case 'skip': return await actionSkip(store, body);
      case 'state': return await actionState(store, body);
      case 'finish': return await actionFinish(store, body);
      case 'board': return await actionBoard(store);
      case 'stats': return await actionStats(store);
      case 'admin': return await actionAdmin(store, body);
      case 'ping': return json(200, { ok: true, store: store.kind, t: nowMs() });
      default: return json(400, { error: 'unknown_action' });
    }
  } catch (err) {
    return json(500, { error: 'server_error', detail: String(err && err.message || err).slice(0, 200) });
  }
}



/* ---------------- browser storage (same interface the game core expects) ---------------- */
var PFX = 'sfz:';
function browserStore() {
  function raw(k) { try { return localStorage.getItem(PFX + k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(PFX + k, v); } catch (e) {} }
  return {
    kind: 'browser',
    async get(k) { var v = raw(k); return v === null ? null : JSON.parse(v); },
    async set(k, v) { put(k, JSON.stringify(v)); return true; },
    async del(k) { try { localStorage.removeItem(PFX + k); } catch (e) {} return true; },
    async hgetall(k) {
      var out = {}, pre = PFX + 'h:' + k + ':';
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var key = localStorage.key(i);
          if (key && key.indexOf(pre) === 0) {
            var f = key.slice(pre.length);
            try { out[f] = JSON.parse(localStorage.getItem(key)); } catch (e) {}
          }
        }
      } catch (e) {}
      return out;
    },
    async hset(k, f, v) { put('h:' + k + ':' + f, JSON.stringify(v)); return true; },
    async hdel(k, f) { try { localStorage.removeItem(PFX + 'h:' + k + ':' + f); } catch (e) {} return true; },
    async incr(k) { var n = Number(raw(k) || 0) + 1; put(k, String(n)); return n; }
  };
}
var __st = null;
function store() { if (!__st) __st = browserStore(); return __st; }

/* ---------------- shared leaderboard over a public message channel ---------------- */
var NTFY = 'https://ntfy.sh';
var TOPIC = (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) ? 'sfz-dev-9k2mqx7' : 'sfz-zewailcity-fall26-m4x');
function parseEntry(m) {
  if (!m || m.length > 600) return null;
  try {
    var e = JSON.parse(m);
    if (!e || typeof e.name !== 'string' || typeof e.score !== 'number') return null;
    return {
      id: String(e.id || e.name + ':' + e.at),
      name: String(e.name).slice(0, 18),
      score: Math.max(0, Math.min(100, Math.round(e.score))),
      success: Math.max(0, Math.min(100, Math.round(Number(e.success) || 0))),
      remaining: Math.max(0, Math.round(Number(e.remaining) || 0)),
      spent: Math.max(0, Math.round(Number(e.spent) || 0)),
      ms: Math.max(0, Math.round(Number(e.ms) || 0)),
      at: Number(e.at) || 0,
      code: String(e.code || '').slice(0, 8)
    };
  } catch (err) { return null; }
}
async function ntfyPull() {
  var r = await fetch(NTFY + '/' + TOPIC + '/json?poll=1&since=all', { cache: 'no-store' });
  if (!r.ok) return [];
  var txt = await r.text();
  var out = [];
  txt.split('\n').forEach(function (line) {
    if (!line.trim()) return;
    try { var j = JSON.parse(line); if (j && j.event === 'message') { var e = parseEntry(j.message); if (e) out.push(e); } } catch (err) {}
  });
  return out;
}
async function ntfySync() {
  try {
    var entries = await ntfyPull();
    var have = await store().hgetall('board');
    for (var i = 0; i < entries.length; i++) {
      if (!have[entries[i].id]) await store().hset('board', entries[i].id, JSON.stringify(entries[i]));
    }
  } catch (err) {}
}
async function ntfyPush(entry) {
  await fetch(NTFY + '/' + TOPIC, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(entry)
  });
}

/* ---------------- route the page's API calls into the engine ---------------- */
var origFetch = window.fetch ? window.fetch.bind(window) : null;
window.fetch = function (input, init) {
  var url = (typeof input === 'string') ? input : ((input && input.url) || '');
  var isApi = /(^|\/)api\/?(\?|$)/.test(url) || url === 'api' || url === './api';
  if (!isApi || !origFetch) return origFetch ? origFetch(input, init) : Promise.reject(new Error('offline'));
  var body = {};
  try { body = JSON.parse((init && init.body) || '{}'); } catch (e) {}
  var a = String(body.a || 'board');
  return (async function () {
    if (a === 'board' || a === 'stats' || a === 'admin') await ntfySync();
    var out = await handle(store(), { method: 'POST', body: JSON.stringify(body), query: {} });
    var data = {};
    try { data = JSON.parse(out.body); } catch (e) {}
    if (a === 'finish' && data && typeof data.score === 'number') {
      var entry = null;
      try {
        var lb = await store().hgetall('board');
        var mine = Object.keys(lb).map(function (k) { try { return JSON.parse(lb[k]); } catch (e) { return null; } })
          .filter(function (e) { return e && e.name === data.name && e.score === data.score; })
          .sort(function (x, y) { return (y.at || 0) - (x.at || 0); });
        if (mine.length) entry = mine[0];
      } catch (e) {}
      if (!entry) {
        entry = {
          id: (data.code || 'X') + '-' + Date.now(),
          name: data.name, score: data.score, success: data.success,
          remaining: data.remaining, spent: data.spent, ms: 0, at: Date.now(), code: data.code || ''
        };
      }
      try { await ntfyPush(entry); } catch (e) {}
      try {
        await ntfySync();
        var bd = await handle(store(), { method: 'POST', body: JSON.stringify({ a: 'board' }), query: {} });
        var bj = JSON.parse(bd.body);
        var rows = (bj && bj.entries) || [];
        var idx = rows.findIndex(function (r) { return r.name === entry.name && r.score === entry.score; });
        if (idx >= 0) { data.rank = idx + 1; data.total = bj.count; }
        else { data.total = bj.count; }
      } catch (e) {}
    }
    return {
      ok: out.status >= 200 && out.status < 300,
      status: out.status,
      json: async function () { return data; },
      text: async function () { return out.body; }
    };
  })();
};
window.SFZ = { store: store, sync: ntfySync, topic: TOPIC };
})();

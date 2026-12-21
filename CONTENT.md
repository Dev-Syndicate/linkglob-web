# Linkglob: Existing Website Content (for Next.js redesign)

Scraped from https://www.linkglob.com/ on 2026-12-08. All 8 pages on the site are below.
Copy is **verbatim** from the live site (typos and odd wording included) so nothing is lost; see "Copy issues" at the end before reusing it.

> **Page copy was replaced on 2026-12-16 with the client's approved rewrite of all 9 pages. The approved copy lives in the page files (`src/app/**/page.tsx`).**
> Sections 3, 4, 6 and 7 below are the old site, kept as a record only. Do not reuse their wording. Contact details and FCC identifiers in section 1 are current.

## 0. Client copy rules (December 2026)

- Brand is **LinkGlob** everywhere; the legal entity is **LinkGlob LLC**. Never "Link Glob" or "Linkglob".
- Retired claims, do not bring back: "90%+ CLI routes", "never drop your calls", "goes live instantly", "lowest possible rates", residential service, comparisons with Avaya / Cisco / Microsoft.
- PayPal returns to the footer (client request, December 2026) once the client confirms the account is still verified: PayPal's old "verified" link for billing@linkglob.com now redirects to a generic contact page, so the badge is not linked.
- The office photo (`public/office.webp`) carries a faint watermark. Use confirmed in December 2026.
- No statistics unless the client can substantiate them.
- **Verify before publishing:** exact FCC registration status, filing obligations and any STIR/SHAKEN statement (check official FCC records). The site shows the identifiers only.
- **Needs the client's technical team to confirm first:** geographic redundancy, failover, recording, conferencing, CRM integration, encryption, high availability, automated billing, customer provisioning, white-label dashboards, APIs.
- **Needs facts from the client (second site review, December 2026):** founding year and operating experience; interconnection protocols, codecs and technical requirements; rate-sheet format; what private label includes (portal, rates, customer accounts, billing tools); business VoIP features (IVR, queues, hunt groups, business hours) and supported devices; IP-PBX product, hosted or on-premises, integrations and backup options; response time; a real team or network photo.
- **Needs the client to confirm as currently true:** 24/7 support, portal CDRs and failed-call logs, CLI routes, private-label options.
- **Needs a US telecom attorney:** Terms (prepaid billing, suspension, liability, emergency calling, governing law) and the Privacy Policy.
- The forms open the visitor's email app. If a form backend is added, update the form note, the contact page steps and the Privacy Policy section "Website Enquiry Forms".
- Product screenshots must come from the actual platform. Still to come from the client: reseller dashboard, softphone (desktop and mobile), extension management, and the facts for a deployment options comparison.

---

## 1. Company info

| Field | Value |
|---|---|
| Legal name | LinkGlob LLC |
| Brand | Link Glob / Linkglob |
| Industry | VoIP / telecom carrier (wholesale termination, reseller, business VoIP, call center, IP-PBX) |
| Location | USA |
| Office | 80 Blue Ravine Rd, Ste 105, Folsom, CA 95630-4799 (updated by the client; the old site lists 1425 River Park Drive, Ste 401, Sacramento, CA 95815) |
| Telephone | +1 916 226 6066 |
| Fax | +1 916 290 0606 |
| Sales | sales@linkglob.com |
| Technical (NOC) | noc@linkglob.com |
| Billing | billing@linkglob.com |
| Payments | PayPal (verified badge links to `https://www.paypal.com/us/verified/pal=billing%40linkglob%2ecom`) |
| Copyright | "Copyright © 2022 Linkglob LLC. All rights reserved" (Contact page still says 2017) |

### FCC registrations (public records, via FCC.report; supplied by the client)

| Registration | Value | What it means |
|---|---|---|
| FCC Registration Number (FRN) | 0022325971 | Identifies the company with the FCC |
| FCC Form 499 Filer ID | 834413 | Required for telecom and interconnected VoIP providers operating in the U.S. |
| Robocall Mitigation Database (RMD) ID | RMD0002340 | Certifies STIR/SHAKEN implementation and robocall mitigation compliance |
| Contact number listed | (916) 226-6066 | Same as the main telephone |

---

## 2. Sitemap and suggested Next.js routes

| Old page | Title / H1 | Suggested App Router route |
|---|---|---|
| `index.html` | Welcome to Linkglob | `/` |
| `aboutus.html` | About Us | `/about` |
| `SerWholesale.html` | Wholesale VoIP Termination | `/services/wholesale` |
| `SerReseller.html` | Reseller Programme | `/services/reseller` |
| `SolCorporateBusinessVoip.html` | Corporate Business VOIP Solutions for Your Company | `/solutions/business-voip` |
| `SolCallcenter.html` | Call Center Solution | removed at client request, redirects to `/solutions/business-voip` |
| `SolIPBX.html` | Unified Solution - IPBX | `/solutions/ip-pbx` |
| `Contactus.html` | LinkGlob LLC. (contact) | `/contact` |

Set up 301 redirects from the old `.html` URLs to the new routes in `next.config` so existing links and search rankings carry over.

### Navigation (current)
- Home
- About Us
- Services ▾
  - Wholesale
  - Reseller Programme
- Solutions ▾
  - Corporate Business Voip
  - Callcenter / BPO
  - Unified Solutions – IPBX
- Contact us

### Footer (current)
Links: Home · About Us · Services · Solutions · Contact Us
PayPal seal + PayPal acceptance mark
Copyright line

---

## 3. Global hero slider (shown on every page)

6 slides, images `images/slideriamges/img1a.jpg`, `img2.jpg` … `img6.jpg`. Captions:

1. Offering wide Wholesale voip exposure and we continue to develop
2. We afford consistent service support & solution
3. Our dedication to quality
4. An enhanced way of communicate
5. linkglob is designed for your business
6. Incredible rate benefit from linkglob

---

## 4. Page content

### 4.1 Home (`/`)

**H1: Welcome to Linkglob**

Link Glob is USA based premium-quality VoIP service provider. We bring a tempting blend of aggressive pricing, elevated capacity, and advanced quality, and our customers with the lowest possible call rates to call any destination in the globe through our network.

Link Glob Delivery, all our direct routes recommend the premier level of constancy. And with our global infrastructure, our network provides the extent, efficiency, and modernization you need to carry costs to your clients.

A pacesetter in VoIP deliverance, all our direct routes offer the highest level of stability. And with our worldwide communications, our network provides the scale, efficiency, and innovation you need to deliver value to your customers.

**Section: New Special Offers**

| Card | Text | Image | Links to |
|---|---|---|---|
| Advanced VoIP Solution | Link Glob is the home of the unified communications and collaboration project. | `contentimages/A.png` | `SolIPBX.html` |
| Call Center Solution | Link Glob Call center Solutions focus on providing flexible, high-excellence customer service, with prominence on inbound and outbound technical support. | `contentimages/B.png` | `SolCorporateBusinessVoip.html` (bug: should be Call Center) |
| Wholesale | Link Glob proposes Corporate Business VOIP solutions that are simple to set up and are instantly executed. *(bug: this text belongs to Business VoIP)* | `contentimages/wholesale_home.jpg` | `SerWholesale.html` ("Read more") |
| Reseller Programme | Join the Link Glob resellers plan and determine the control and productivity of the Link Glob VoIP Reseller Program! | `contentimages/resellerhome.bmp` | `SerReseller.html` ("Read more") |

---

### 4.2 About Us (`/about`)

**H1: About Us**
Image: `contentimages/aboutus.jpg`

Link Glob recommends unmatched proficiency in IP and TDM interconnect for high-quality worldwide voice service. We propose international voice termination to carriers and service providers who need broad exposure and least variation in quality metric.

Link Glob also has a retail service that provides both residential and business customer at wholesale prices. If you're gaze to optimize your price while achieving superior levels of route reliability, Link glob is the carrier you've been looking for. We construct on the efficiency of our direct IP routes certain for their steadiness, rate, and voice excellence, increment them with select providers to enlarge code exposure and improve stability.

Link glob utilizes the most excellent up to date technologies to meet customer requirements for excellence voice termination. Our network is supported by a Global Network-Communications routing equipment operate real-time IP excellence monitoring to select the best quality route for every call ensuring the high quality of our service.

---

### 4.3 Services → Wholesale (`/services/wholesale`)

**H1: Wholesale VoIP Termination**
Image: `contentimages/corporate.jpg`

if you are looking for a consistent VoIP provider with high quality provision, aggressive rates pioneering services, and flexibility, you have approach to the correct place at the correct time!

Link Glob is a fast growing telecommunication service provider in US.

We offer more than 90% CLI Routes to carriers, small businesses, call centres, call shops, Pc to phone calling card providers, resellers and other VOIP service providers.

**Starting with us is fast and simple.**
1. Write us an email with a short introduction and your requirements and contact details.
2. We will schedule an interconnection and test account.
3. Make a prepayment and benefit from Link Glob.

Our pay-as-you-go model gives you top-tier1 quality with no volume commitments, complicated agreements or restrictive credit departments.

- Get access to all of the best VoIP carriers for A-Z termination with a single Link Glob VoIP account.
- Benefit from our large volume and purchasing power with low wholesale rates.
- Get trouble resolved fast with 24×7 Extreme Customer Care.
- Access your CDRs and failed call logs in REALTIME with our Customer Portal.
- Replenish your prepaid balance immediately using a PayPal account.
- Choose between Standard and Premium routes, each with a unique prefix.
- Contract with a company that principles honesty and reasonable selling.

**Key facts for the redesign:** 90%+ CLI routes · A-Z termination · pay-as-you-go / prepaid · no volume commitments · 24×7 support · realtime CDR portal · PayPal top-up · Standard & Premium route tiers.

---

### 4.4 Services → Reseller Programme (`/services/reseller`)

**H1: Reseller Programme**
Image: `contentimages/Reseller.jpg`

**Reseller Panel Programme:**

Join the Link Glob resellers plan and determine the control and productivity of the Link Glob VoIP Reseller Program!

Link Glob enables you to sell SIP Termination, SIP Trunking, and other VoIP services. We give you cutting-edge tools and quality so you can sell the private label VoIP service under your own brand name.

Your selling will achieve new heights when you connect the Link Glob LLC. We create it simple intuitive online application, a top-notch system and data center, aggressive reduction, and complete support and get started now with no huge upfront venture.

Please write to us or call us today to know more how we about can bring profitability to your VOIP Business.

**Key facts:** sell SIP termination & SIP trunking · white-label / private label under own brand · online panel · data center · discounts · full support · no big upfront investment.

---

### 4.5 Solutions → Corporate Business VoIP (`/solutions/business-voip`)

**H1: Corporate Business VOIP Solutions for Your Company**
Image: `contentimages/BusinessVOIP.png`

Link Glob proposes Corporate Business VOIP solutions that are simple to set up and are instantly execute. Modify your call forwarding rules with the help of expert customer support team. The visual interface of an online Link Glob account is simple, so adjustment to the phone system can be used quickly and as essential. It is a VoIP system that can be modified to address the exact needs of a particular business, therefore improving the efficiency of business communication not only within the company, but also with customers and clients.

What your business wants out of a phone system provider is an associate, a provider that go more than and beyond to make sure that your business runs as efficiently as you want it to. Link Glob constantly take the time to make sure that your VoIP communication gives you right what you need to make an impact on your own clients and to manage efficiently. It provides you with high-quality assistance on top of its high-quality service.

You can trust Link Glob to certainly not drop your calls, to accurately record all your voicemail, and to forward all your calls to the way you need them forwarded to. It makes sure that you can make more efficient your business communications without any hitches – and that you are authorize to make changes yourself, if necessary.

Link Glob gives you complete control over how your phone system works for you. Call our Sales and Support numbers for any query you may have concerning Link Glob packages and features that can increase the efficiency of your business communications.

**Key facts:** quick setup · custom call-forwarding rules · simple online dashboard · voicemail · customizable per business · self-service changes · expert support.

---

### 4.6 Solutions → Call Center / BPO (`/solutions/call-center`)

**H1: Call Center Solution**
Image: `contentimages/call center.jpg` (filename has a space; rename on migration)

Link Glob Call center Solutions focus on providing flexible, high-excellence customer service, with prominence on inbound and outbound technical support.

We provide services through multiple communication channels. We are a leading supplier of exceptional client experience. Link Glob provides better-quality grades in managing customer care, technical support, and debt collection operation. We develop customer relationship acquisition reliability and create aggressive advantages for our clients.

LinkGlob Call Center Solutions positions clients for success by providing excellent complete services and delivering exceptional grades that agree to focus on their core business while maximizing revenue.

We carry the kind guarantee of our clients by functioning with them to appreciate and apply the knowledge, performance, and principles at the heart of their achievement. Please give us a call or write to us today to find out more about how Link Glob Call Center Solutions can help you make the best use of your resources and develop your results.

**Key facts:** inbound & outbound · technical support · customer care · debt collection · multi-channel.

---

### 4.7 Solutions → Unified Solution – IP-PBX (`/solutions/ip-pbx`)

**H1: Unified Solution - IPBX**
Image: `contentimages/IPBX.jpg`

An IP-PBX is a private branch exchange (telephone switching system within an enterprise) that exchange calls between VoIP (voice over Internet Protocol or IP) users on local lines while permitting all users to share a certain number of external phone lines. The typical IP PBX can also exchange calls between a VoIP user and a usual telephone user, or between two traditional telephone users in the same way that a conventional PBX does. The abbreviation may appear in various texts as IP-PBX, IP/PBX, or IPPBX.

With a conventional PBX, divide networks are essential for voice and data communications. One of the main advantages of an IP PBX is the fact that it utilizes join data and voice networks.

This means that Internet access, as well as VoIP communications and traditional telephone communications, are all likely using a single line for each user. This provides flexibility as an enterprise grows, and can also reduce long-term operation and maintenance costs. Like a traditional PBX, an IP PBX is owned by the enterprise.

Link Glob is the home of the unified communications and collaboration project. If you are looking to replace your aging (IP) PBX with an all-software modern communications solution that scales to mid-size and large ventures and can be set up in the cloud, look no additional. A fast-growing list of large enterprises uses our solution as an alternative to expensive systems from vendors such as Avaya, Cisco, and Microsoft.

If you are an organization with a lot of hundreds or even thousands of branch offices distributed geographically, we can help centralize your communications infrastructure into a data center with geographic redundancy, seamless failover, and a robust and easy to manage a system that scales to your needs

Please give us a call or write to us today to find out more about how Link Glob Unified Communication Solutions can help you maximize your funds and improve your results.

**Key facts:** software / cloud PBX replacement · scales to mid-size & large enterprises · alternative to Avaya, Cisco, Microsoft · multi-branch centralization · geo-redundancy · seamless failover.

---

### 4.8 Contact (`/contact`)

**H1: LinkGlob LLC.**

- **Office:** 80 Blue Ravine Rd, Ste 105, Folsom, CA 95630-4799
- **Telephone:** +1 916 226 6066
- **Fax:** +1 916 290 0606
- **Sales:** sales@linkglob.com
- **Technical:** noc@linkglob.com
- **Billing:** billing@linkglob.com

**Contact Form** (current form has no `action`, so it probably doesn't send anywhere; the new site needs a real handler)

| Field | Type | Required | Validation message |
|---|---|---|---|
| Name | text | yes | "This is not a valid name." |
| Phone | text | yes | "This is not a valid phone number." |
| Email | text | yes | "This is not a valid email address." |
| Message | textarea | yes | "The message is too short." |

Buttons: Submit · Reset
Success message: "Contact form submitted! We will be in touch soon."

---

## 5. Assets (all relative to `https://www.linkglob.com/`)

| Asset | Used on |
|---|---|
| `images/logo.png` | All pages (header) |
| `images/slideriamges/img1a.jpg`, `img2.jpg`–`img6.jpg` | Global hero slider |
| `images/contentimages/A.png` | Home: Advanced VoIP card |
| `images/contentimages/B.png` | Home: Call Center card |
| `images/contentimages/wholesale_home.jpg` | Home: Wholesale card |
| `images/contentimages/resellerhome.bmp` | Home: Reseller card (BMP, convert to WebP) |
| `images/contentimages/aboutus.jpg` | About |
| `images/contentimages/corporate.jpg` | Wholesale |
| `images/contentimages/Reseller.jpg` | Reseller |
| `images/contentimages/BusinessVOIP.png` | Business VoIP |
| `images/contentimages/call center.jpg` | Call Center |
| `images/contentimages/IPBX.jpg` | IP-PBX |
| `images/contentimages/Paypal.gif` | Footer (Official PayPal Seal) |
| `images/contentimages/Paypalsecure.png` | Footer (PayPal Acceptance Mark) |

Almost no images have alt text. Add it in the rebuild.

---

## 6. Current SEO / meta (all placeholders)

- `<title>`: "Linkglob" on **every** page
- `meta description`: "free website template"
- `meta keywords`: "enter your keywords here"

Each new page needs its own title and description (Next.js `metadata` export).

---

## 7. Copy issues to fix in the redesign

- The copy reads like it was machine-reworded throughout ("premier level of constancy", "carry costs to your clients", "If you're gaze to optimize", "principles honesty and reasonable selling"). It needs a full copy rewrite.
- Home paragraphs 2 and 3 say almost the same thing.
- On the Home "Wholesale" card, the text is copied from Business VoIP.
- The Home "Call Center" card links to the Business VoIP page.
- The IP-PBX page is mostly a generic definition of IP-PBX (reads like a dictionary entry); the redesign should focus it on Linkglob's offering.
- Slider caption typos: "An enhanced way of communicate", "developw" (on IPBX page).
- Copyright years don't match (2017 vs 2022).
- Services and Solutions nav items link to `#`; they need landing pages or should only be dropdown triggers.
- No pricing, rates, coverage map, testimonials, certifications, or customer-portal link exist on the current site. Ask the client whether to add them.

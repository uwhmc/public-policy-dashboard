import { useState } from "react";

/* ─── United Way Brand Palette (green-primary per UWHMC request) ─── */
const C = {
  green:      "#00843D",
  greenDark:  "#005C2A",
  greenLight: "#E6F5ED",
  greenMid:   "#4CA771",
  navy:       "#003768",
  navyLight:  "#E8EEF5",
  blue:       "#2B5EA7",
  red:        "#D4202C",
  redLight:   "#FDEAEA",
  gold:       "#F4A81D",
  goldLight:  "#FEF6E0",
  orange:     "#F57814",
  orangeLight:"#FEF0E1",
  text:       "#1E1E1E",
  textMid:    "#4A4A4A",
  textLight:  "#6B7280",
  border:     "#D8DCE5",
  bg:         "#F7F9F8",
  white:      "#FFFFFF",
  grayLight:  "#F0F2F1",
};

/* ─── SVG Icons (line-style, matching Community Conditions Dashboard) ─── */
const Icons = {
  house: (color = C.green, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1z"/><path d="M9 21V14h6v7"/>
    </svg>
  ),
  heart: (color = C.red, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
    </svg>
  ),
  food: (color = C.green, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
    </svg>
  ),
  child: (color = C.blue, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="6" r="3"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M17 10c0 0-1 6-5 8s-5-8-5-8"/><path d="M9 21l3-3 3 3"/>
    </svg>
  ),
  dollar: (color = C.gold, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
    </svg>
  ),
  bus: (color = C.blue, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="14" rx="2"/><path d="M3 9h18"/><path d="M7 17v2"/><path d="M17 17v2"/><circle cx="7" cy="13" r="1.5"/><circle cx="17" cy="13" r="1.5"/>
    </svg>
  ),
  book: (color = C.green, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
    </svg>
  ),
  people: (color = C.green, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>
  ),
  shield: (color = C.green, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  megaphone: (color = C.green, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
    </svg>
  ),
  chart: (color = C.green, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
  mic: (color = C.white, size = 14) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  ),
  pen: (color = C.white, size = 14) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  ),
  link: (color = C.blue, size = 14) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  ),
  play: (color = C.green, size = 14) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>
  ),
  pin: (color = C.textLight, size = 13) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
};

const ICON_MAP = {
  "Food Security & Nutrition": Icons.food,
  "Affordable & Accessible Childcare": Icons.child,
  "Stable Housing for All": Icons.house,
  "Health Equity & Rural Health": Icons.heart,
  "Family Economic Stability": Icons.dollar,
  "Rural Transportation": Icons.bus,
  "Early Literacy & Learning": Icons.book,
  "Volunteer & Civic Engagement": Icons.people,
  "Disaster Relief & Emergency Response": Icons.shield,
};

const CATEGORIES = {
  HOUSING:    { label: "Housing", color: "#00843D", bg: "#E6F5ED", icon: Icons.house },
  FOOD:       { label: "Food Security", color: "#059669", bg: "#D1FAE5", icon: Icons.food },
  HEALTH:     { label: "Health Care", color: "#D4202C", bg: "#FDEAEA", icon: Icons.heart },
  CHILDCARE:  { label: "Child Care", color: "#2B5EA7", bg: "#DBEAFE", icon: Icons.child },
  TAXES:      { label: "Taxes", color: "#F4A81D", bg: "#FEF6E0", icon: Icons.dollar },
  OTHER:      { label: "Other", color: "#6B7280", bg: "#F0F2F1", icon: Icons.chart },
};

/* ─── Data ─── */
const POLICY_AGENDA = [
  { title: "Food Security & Nutrition", focus: ["Healthy Community", "Community Resiliency", "Youth Opportunity"], items: ["SNAP/WIC access and modernization", "Double Up Food Bucks expansion", "Community food systems investment"] },
  { title: "Affordable & Accessible Childcare", focus: ["Youth Opportunity", "Financial Security", "Community Resiliency"], items: ["Increased childcare subsidies and provider reimbursements", "Early childhood infrastructure funding", "Training and family engagement programs"] },
  { title: "Stable Housing for All", focus: ["Financial Security", "Healthy Community", "Community Resiliency"], items: ["Affordable housing development investment", "Eviction prevention and wraparound services", "Renter protections and emergency rental assistance"] },
  { title: "Health Equity & Rural Health", focus: ["Healthy Community", "Financial Security", "Community Resiliency"], items: ["Protect and expand Medicaid access", "Rural transportation and telehealth", "Community health coalitions (Healthy Harvey)"] },
  { title: "Family Economic Stability", focus: ["Financial Security", "Youth Opportunity", "Community Resiliency"], items: ["Strengthen EITC and Child Tax Credit", "Workforce development and adult education", "Resource navigation and integrated services"] },
  { title: "Rural Transportation", focus: ["Healthy Community", "Financial Security", "Youth Opportunity"], items: ["Expand regional and rural transit options", "Medicaid NEMT services support", "Transportation stipends for ALICE households"] },
  { title: "Early Literacy & Learning", focus: ["Youth Opportunity", "Community Resiliency"], items: ["Dolly Parton's Imagination Library expansion", "School-community reading partnerships", "Born Learning Trails and family events"] },
  { title: "Volunteer & Civic Engagement", focus: ["Community Resiliency"], items: ["Rural volunteer recruitment systems", "AmeriCorps/national service expansion", "Civic engagement and leadership building"] },
  { title: "Disaster Relief & Emergency Response", focus: ["Community Resiliency", "Financial Security", "Healthy Community"], items: ["Flexible disaster relief funding for nonprofits", "Formal nonprofit recognition in emergency plans", "Mental health and housing supports post-disaster"] },
];

const TESTIMONY = [
  { bill: "SB 369", title: "Rental Transparency & Late Fee Reform", date: "January 30, 2026", position: "Proponent", type: "Written", committee: "Senate Commerce", category: "HOUSING", agendaLink: "Stable Housing for All", excerpt: "This bill makes the real cost of renting transparent, and it prevents late-fee practices that can quickly become punitive and destabilizing for working Kansans.", keyData: "43.4% of KS residents rent-burdened; Marion Co. 41.2% and Harvey Co. 33.4% below ALICE Survival Budget", status: "Did not advance past committee" },
  { bill: "SB 363", title: "Public Assistance Restrictions (Medicaid/SNAP/TANF)", date: "February 5, 2026", position: "Opponent", type: "Written", committee: "Senate Government Efficiency", category: "HEALTH", agendaLink: "Health Equity & Rural Health", excerpt: "SB 363 moves Kansas in the wrong direction. The most common 'waste' created by bills like this is not fraud. It's eligible people getting cut off because they miss a notice, can't get a document in time, or struggle to navigate complex systems.", keyData: "Marion Co: 16.9% child food insecurity; Harvey Co: 12.1% food insecurity, 18.1% child food insecurity", status: "Contents moved to CCR HB 2731; sent to Governor" },
  { bill: "HB 2768", title: "Multiple Rent Payments & Lawful Income Recognition", date: "February 24, 2026", position: "Proponent", type: "Written", committee: "Senate Commerce", category: "HOUSING", agendaLink: "Stable Housing for All", excerpt: "Even when everyone is working in good faith and the goal is to get the rent paid on time, we have encountered landlords and payment systems that would not accept multiple payments or made third-party payments difficult to process.", keyData: "Companion to HB 2454; addresses real barriers faced in coordinating multi-source rental assistance", status: "Did not advance this session" },
  { bill: "HB 2357", title: "Eviction Record Sealing for Housing Access", date: "March 13, 2026", position: "Proponent", type: "Verbal", committee: "Senate Commerce", category: "HOUSING", agendaLink: "Stable Housing for All", excerpt: "One of the biggest barriers we continue to see is that people are often unable to secure safe, stable housing because of lingering eviction records, even after they have worked to get back on their feet.", keyData: "38% of KS households below ALICE Threshold (12% below FPL + 26% ALICE)", status: "Passed House 107-9; Senate hearing held 3/13; awaiting final disposition", videoUrl: "https://www.youtube.com/live/GUhdwSEYzGU?si=agyQVElBJMS22zvP" },
];

const ACTIVE_BILLS = [
  // HOUSING
  { bill: "Sub. for HB 2357", desc: "Eviction record sealing (amended to 3-year expungement) and mediation requirements. House stripped automatic sealing of initial filings.", impact: "Positive", cat: "HOUSING", status: "Passed House 107-9 on 2/19; Senate hearing 3/13; awaiting final disposition", testified: true },
  { bill: "HB 2454 / HB 2768", desc: "Require landlords to accept partial/multiple payments and count lawful income for housing qualification", impact: "Positive", cat: "HOUSING", status: "Did not advance this session", testified: true },
  { bill: "SB 369", desc: "Amends Landlord-Tenant Act: late fee caps, pre-rental disclosures, grace periods", impact: "Positive", cat: "HOUSING", status: "Did not advance past committee", testified: true },
  { bill: "HB 2634", desc: "Statewide habitability code — default standards for cities/counties lacking a housing code", impact: "Positive", cat: "HOUSING", status: "Stricken from calendar; dead for session" },
  { bill: "HB 2504 / SB 391", desc: "Prevents local governments from requiring landlords to accept housing assistance income (Section 8, SSI, veteran benefits)", impact: "Negative", cat: "HOUSING", status: "Senate Commerce hearing 3/11; check final disposition" },
  { bill: "SB 415", desc: "Strengthens tenant remedies when landlords make units uninhabitable (Consumer Protection Act)", impact: "Positive", cat: "HOUSING", status: "Check final disposition" },
  { bill: "Sen. Sub. for HB 2745", desc: "Property tax funding limit (103% cap with protest petition). Repeals revenue-neutral rate hearings.", impact: "Positive", cat: "HOUSING", status: "Sent to Governor; likely veto — property tax unresolved at first adjournment" },
  { bill: "SB 319", desc: "Property tax rebate when sale price significantly below appraised value", impact: "Positive", cat: "HOUSING", status: "Check final disposition" },
  { bill: "HB 2099", desc: "Periodic inspections of subsidized rental properties for code violations", impact: "Positive", cat: "HOUSING", status: "Check final disposition" },
  { bill: "HB 2619", desc: "Sales tax exemption for manufactured/mobile homes purchased by housing nonprofits", impact: "Positive", cat: "TAXES", status: "Check final disposition" },
  // HEALTH CARE
  { bill: "SB 363 → CCR HB 2731", desc: "Public assistance restrictions: quarterly Medicaid redeterminations, bans self-attestation, codifies federal restrictions. Conference added I/DD continuous eligibility protections.", impact: "Negative", cat: "HEALTH", status: "Sent to Governor Kelly — veto watch; override attempt likely", testified: true },
  { bill: "SB 271", desc: "Fixes CHIP eligibility issue — corrects a 14-year error in state statute that could cause children to lose coverage", impact: "Positive", cat: "HEALTH", status: "Check final disposition (bipartisan priority)" },
  { bill: "SB 257 / HB 2375", desc: "Medicaid Expansion for Kansas adults", impact: "Positive", cat: "HEALTH", status: "Did not advance this session" },
  // FOOD
  { bill: "SB 387", desc: "Requires annual income verification for free school meals; could undermine Community Eligibility Provision (CEP)", impact: "Negative", cat: "FOOD", status: "Check final disposition" },
  { bill: "S. Sub for HB 2004", desc: "Federal data-sharing agreements (OIG/DCF). Now also contains HB 2731 data-sharing provisions.", impact: "Negative", cat: "FOOD", status: "Conference committee; check final disposition" },
  { bill: "HB 2711", desc: "Gradually decreases state-level food sales tax if budget requirements are met", impact: "Positive", cat: "FOOD", status: "House Tax Committee vote 3/17; check final disposition" },
  // CHILD CARE
  { bill: "HB 2237", desc: "Expands employer child care tax credit — KAC-supported vehicle for child care investment", impact: "Positive", cat: "CHILDCARE", status: "KAC testified in support 3/17; check final disposition" },
  { bill: "SB 521", desc: "Tax credits for employer-supported child care contributions", impact: "Positive", cat: "CHILDCARE", status: "Senate Tax hearing 3/9; may be folded into HB 2237" },
  { bill: "SB 513", desc: "Direct child care subsidy payments to providers via new software", impact: "Positive", cat: "CHILDCARE", status: "Senate Ways & Means hearing 3/10; check final disposition" },
  // OTHER / FISCAL
  { bill: "SB 254", desc: "Prohibits undocumented residents from receiving state/local public benefits including in-state tuition", impact: "Negative", cat: "OTHER", status: "Check final disposition" },
  { bill: "SB 304 / HB 2790", desc: "State Treasurer sends new parents info about savings accounts", impact: "Positive", cat: "OTHER", status: "Check final disposition" },
  { bill: "SB 343", desc: "Limits state funding for 'low-earning outcome' postsecondary programs", impact: "Negative", cat: "OTHER", status: "Check final disposition" },
  { bill: "SB 406", desc: "Implements workforce Pell grants with state workforce development board requirements", impact: "Positive", cat: "OTHER", status: "Check final disposition" },
  { bill: "SB 328 / HB 2318", desc: "Flat income tax — single rate for all Kansans. Would limit state revenues for services long-term.", impact: "Negative", cat: "TAXES", status: "Both chambers passed versions; check if sent to Governor" },
];

const COMMUNITY_DATA = [
  { label: "Harvey Co. Below ALICE Threshold", value: "35%", sub: "Marion Co: 39%", icon: Icons.dollar },
  { label: "Harvey Co. Food Insecurity", value: "12.1%", sub: "Child: 18.1%", icon: Icons.food },
  { label: "Harvey Co. Uninsured", value: "11%", sub: "Marion Co: 11.1%", icon: Icons.heart },
  { label: "Child Care Demand Met (Combined)", value: "~27%", sub: "1,613 slots needed", icon: Icons.child },
  { label: "Harvey Co. Renters Cost-Burdened", value: "36.6%", sub: "Spending 30%+ on housing", icon: Icons.house },
  { label: "Marion Co. PCP Ratio", value: "5,856:1", sub: "Harvey Co: 1,353:1", icon: Icons.heart },
];

const RESOURCES = [
  { name: "Kansas Health Institute", desc: "Weekly Health at the Capitol legislative summaries", url: "https://www.khi.org/topics/kansas-legislature/" },
  { name: "Kansas Appleseed", desc: "Legislative testimony and advocacy updates", url: "https://www.kansasappleseed.org/legislative-testimony/" },
  { name: "ALICE Watch (UW Kansas)", desc: "Weekly ALICE-impact bill tracking by KAC", url: "https://www.unitedforalice.org/introducing-ALICE/Kansas" },
  { name: "KanFocus Bill Tracker", desc: "Live updates on tracked legislation", url: "https://kanfocus.com" },
  { name: "KS Legislature", desc: "Official bill text, calendars, and committee info", url: "https://www.kslegislature.gov" },
];

/* ─── Badge Components ─── */
function Badge({ children, color, bg, style = {} }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, color, background: bg, letterSpacing: 0.2, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

function ImpactBadge({ impact }) {
  if (impact === "Positive") return <Badge color={C.greenDark} bg={C.greenLight}>Positive</Badge>;
  return <Badge color={C.red} bg={C.redLight}>Negative</Badge>;
}

function PositionBadge({ position }) {
  if (position === "Proponent") return <Badge color={C.white} bg={C.green}>{Icons.pen(C.white, 11)} Proponent</Badge>;
  return <Badge color={C.white} bg={C.red}>{Icons.pen(C.white, 11)} Opponent</Badge>;
}

function TypeBadge({ type }) {
  const isVerbal = type === "Verbal";
  return <Badge color={C.white} bg={isVerbal ? C.navy : C.textMid}>{isVerbal ? Icons.mic(C.white, 11) : Icons.pen(C.white, 11)} {type}</Badge>;
}

function CategoryTag({ cat }) {
  const c = CATEGORIES[cat];
  return <Badge color={c.color} bg={c.bg}>{c.icon(c.color, 13)} {c.label}</Badge>;
}

/* ─── Layout Components ─── */
function Tab({ label, active, onClick, count }) {
  return (
    <button onClick={onClick} style={{
      padding: "10px 18px", border: "none",
      borderBottom: active ? `3px solid ${C.green}` : "3px solid transparent",
      background: "transparent",
      color: active ? C.greenDark : C.textLight,
      fontWeight: active ? 700 : 500, fontSize: 13.5,
      cursor: "pointer", fontFamily: "var(--body)",
      transition: "all 0.15s", display: "flex", alignItems: "center", gap: 6,
    }}>
      {label}
      {count !== undefined && (
        <span style={{ background: active ? C.green : C.grayLight, color: active ? C.white : C.textLight, fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 999 }}>{count}</span>
      )}
    </button>
  );
}

function Card({ children, style = {} }) {
  return <div style={{ background: C.white, borderRadius: 10, border: `1px solid ${C.border}`, padding: 20, ...style }}>{children}</div>;
}

function SectionHeader({ title, subtitle, icon }) {
  return (
    <div style={{ marginBottom: 18, display: "flex", alignItems: "flex-start", gap: 12 }}>
      {icon && <div style={{ marginTop: 2 }}>{icon}</div>}
      <div>
        <h2 style={{ fontSize: 19, fontWeight: 800, color: C.greenDark, margin: 0, fontFamily: "var(--heading)", letterSpacing: -0.3 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: 12.5, color: C.textLight, margin: "3px 0 0", lineHeight: 1.4 }}>{subtitle}</p>}
      </div>
    </div>
  );
}

/* ─── Sections ─── */
function PolicyAgendaSection() {
  const [expanded, setExpanded] = useState(null);
  return (
    <div>
      <SectionHeader title="2026 Public Policy Agenda" subtitle="Nine priority areas grounded in local needs and the lived experiences of ALICE households" icon={Icons.megaphone(C.green, 24)} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
        {POLICY_AGENDA.map((p, i) => {
          const iconFn = ICON_MAP[p.title];
          return (
            <div key={i} onClick={() => setExpanded(expanded === i ? null : i)} style={{
              background: expanded === i ? C.greenLight : C.white,
              border: expanded === i ? `2px solid ${C.green}` : `1px solid ${C.border}`,
              borderRadius: 10, padding: 14, cursor: "pointer", transition: "all 0.15s",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                {iconFn && iconFn(expanded === i ? C.greenDark : C.green, 22)}
                <span style={{ fontWeight: 700, fontSize: 14, color: C.greenDark, fontFamily: "var(--heading)" }}>{p.title}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: expanded === i ? 10 : 0 }}>
                {p.focus.map((f, j) => (
                  <span key={j} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 999, background: expanded === i ? "rgba(0,132,61,0.1)" : C.grayLight, color: expanded === i ? C.greenDark : C.textLight, fontWeight: 500 }}>{f}</span>
                ))}
              </div>
              {expanded === i && (
                <ul style={{ margin: "6px 0 0", padding: "0 0 0 18px", fontSize: 13, color: C.text, lineHeight: 1.7 }}>
                  {p.items.map((item, j) => <li key={j} style={{ marginBottom: 3 }}>{item}</li>)}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TestimonySection() {
  return (
    <div>
      <SectionHeader title="UWHMC Testimony Record" subtitle="Testimony submitted during the 2026 Kansas Legislative Session" icon={Icons.mic(C.green, 22)} />
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {TESTIMONY.map((t, i) => (
          <Card key={i} style={{ borderLeft: `4px solid ${t.position === "Proponent" ? C.green : C.red}` }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6, marginBottom: 8 }}>
              <span style={{ fontWeight: 800, fontSize: 16, color: C.greenDark, fontFamily: "var(--heading)" }}>{t.bill}</span>
              <PositionBadge position={t.position} />
              <TypeBadge type={t.type} />
              <CategoryTag cat={t.category} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 14, color: C.text, marginBottom: 2 }}>{t.title}</div>
            <div style={{ fontSize: 12, color: C.textLight, marginBottom: 10 }}>
              {t.date} · {t.committee} · Agenda: {t.agendaLink}
            </div>
            <div style={{ background: C.greenLight, borderRadius: 8, padding: 12, marginBottom: 10, borderLeft: `3px solid ${C.greenMid}` }}>
              <p style={{ margin: 0, fontSize: 13, fontStyle: "italic", color: C.text, lineHeight: 1.6 }}>"{t.excerpt}"</p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, fontSize: 12 }}>
              <span style={{ color: C.textLight, display: "flex", alignItems: "center", gap: 4 }}>{Icons.chart(C.textLight, 13)} {t.keyData}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, fontSize: 12, marginTop: 6 }}>
              <span style={{ color: C.textLight, display: "flex", alignItems: "center", gap: 4 }}>{Icons.pin(C.textLight, 13)} {t.status}</span>
              {t.videoUrl && (
                <a href={t.videoUrl} target="_blank" rel="noopener noreferrer" style={{ color: C.green, fontWeight: 700, textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
                  {Icons.play(C.green, 13)} Watch Verbal Testimony
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function BillTrackerSection() {
  const [catFilter, setCatFilter] = useState("ALL");
  const [impactFilter, setImpactFilter] = useState("ALL");
  const cats = ["ALL", ...Object.keys(CATEGORIES)];
  const filtered = ACTIVE_BILLS.filter(b => {
    if (catFilter !== "ALL" && b.cat !== catFilter) return false;
    if (impactFilter !== "ALL" && b.impact !== impactFilter) return false;
    return true;
  });
  const counts = {};
  Object.keys(CATEGORIES).forEach(c => { counts[c] = ACTIVE_BILLS.filter(b => b.cat === c).length; });

  return (
    <div>
      <SectionHeader title="Active Bill Tracker" subtitle={`${ACTIVE_BILLS.length} bills tracked across ${Object.keys(CATEGORIES).length} categories · Data via ALICE Watch (KAC) and KHI`} icon={Icons.chart(C.green, 24)} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
        {cats.map(c => {
          const active = catFilter === c;
          const isAll = c === "ALL";
          const cat = CATEGORIES[c];
          return (
            <button key={c} onClick={() => setCatFilter(c)} style={{
              padding: "5px 14px", borderRadius: 999,
              border: active ? `2px solid ${isAll ? C.green : cat?.color}` : `1px solid ${C.border}`,
              background: active ? (isAll ? C.green : cat?.bg) : C.white,
              color: active ? (isAll ? C.white : cat?.color) : C.textLight,
              fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "var(--body)",
              display: "flex", alignItems: "center", gap: 5,
            }}>
              {!isAll && cat.icon(active ? cat.color : C.textLight, 14)}
              {isAll ? `All (${ACTIVE_BILLS.length})` : `${cat.label} (${counts[c]})`}
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {["ALL", "Positive", "Negative"].map(v => {
          const active = impactFilter === v;
          return (
            <button key={v} onClick={() => setImpactFilter(v)} style={{
              padding: "4px 12px", borderRadius: 999,
              border: active ? "2px solid" : `1px solid ${C.border}`,
              borderColor: active ? (v === "Positive" ? C.green : v === "Negative" ? C.red : C.green) : C.border,
              background: C.white,
              color: v === "ALL" ? C.greenDark : v === "Positive" ? C.greenDark : C.red,
              fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "var(--body)",
            }}>
              {v === "ALL" ? "All Impact" : v}
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {filtered.map((b, i) => (
          <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 8, padding: "12px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: C.greenDark, fontFamily: "var(--heading)" }}>{b.bill}</span>
              <ImpactBadge impact={b.impact} />
              <CategoryTag cat={b.cat} />
              {b.testified && <Badge color={C.gold} bg={C.goldLight} style={{ fontWeight: 800 }}>UWHMC Testified</Badge>}
            </div>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: C.text, lineHeight: 1.5 }}>{b.desc}</p>
            <p style={{ margin: "4px 0 0", fontSize: 11, color: C.textLight, display: "flex", alignItems: "center", gap: 4 }}>{Icons.pin(C.textLight, 12)} {b.status}</p>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 30, color: C.textLight, fontSize: 14 }}>No bills match the current filters.</div>}
      </div>
    </div>
  );
}

function DataSection() {
  return (
    <div>
      <SectionHeader title="Community Data Snapshot" subtitle="Harvey & Marion Counties · Sources: County Health Rankings 2025, ALICE, Child Care Aware KS" icon={Icons.chart(C.green, 24)} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 10 }}>
        {COMMUNITY_DATA.map((d, i) => (
          <div key={i} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 10, padding: 16, textAlign: "center" }}>
            <div style={{ marginBottom: 8, display: "flex", justifyContent: "center" }}>{d.icon(C.green, 26)}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: C.greenDark, lineHeight: 1, fontFamily: "var(--heading)" }}>{d.value}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.text, marginTop: 6, lineHeight: 1.3 }}>{d.label}</div>
            <div style={{ fontSize: 11, color: C.textLight, marginTop: 4 }}>{d.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResourcesSection() {
  return (
    <div>
      <SectionHeader title="External Tracking Resources" subtitle="Monitor Kansas legislative activity across multiple nonpartisan sources" icon={Icons.link(C.green, 22)} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10 }}>
        {RESOURCES.map((r, i) => (
          <a key={i} href={r.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 10, padding: 16, transition: "all 0.15s", cursor: "pointer" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.greenDark, fontFamily: "var(--heading)" }}>{r.name}</div>
              <div style={{ fontSize: 12, color: C.textLight, marginTop: 4, lineHeight: 1.4 }}>{r.desc}</div>
              <div style={{ fontSize: 11, color: C.green, marginTop: 8, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>{Icons.link(C.green, 12)} Visit</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

function SummaryBar() {
  const pos = ACTIVE_BILLS.filter(b => b.impact === "Positive").length;
  const neg = ACTIVE_BILLS.filter(b => b.impact === "Negative").length;
  const stats = [
    { val: ACTIVE_BILLS.length, label: "Bills Tracked", bg: C.green, color: C.white },
    { val: pos, label: "Positive Impact", bg: C.greenMid, color: C.white },
    { val: neg, label: "Negative Impact", bg: C.red, color: C.white },
    { val: TESTIMONY.length, label: "Testimonies Filed", bg: C.gold, color: C.greenDark },
    { val: 9, label: "Policy Priorities", bg: C.navy, color: C.white },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10 }}>
      {stats.map((s, i) => (
        <div key={i} style={{ background: s.bg, borderRadius: 10, padding: "14px 16px", color: s.color }}>
          <div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1, fontFamily: "var(--heading)" }}>{s.val}</div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ─── Main Dashboard ─── */
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "agenda", label: "Policy Agenda" },
    { id: "testimony", label: "Our Testimony", count: TESTIMONY.length },
    { id: "bills", label: "Bill Tracker", count: ACTIVE_BILLS.length },
    { id: "data", label: "Community Data" },
    { id: "resources", label: "Resources" },
  ];

  return (
    <div style={{ fontFamily: "var(--body)", background: C.bg, minHeight: "100vh", color: C.text, "--heading": "'Antonio', 'Oswald', sans-serif", "--body": "'Palanquin', 'Source Sans 3', -apple-system, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Antonio:wght@400;500;600;700&family=Palanquin:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${C.greenDark} 0%, ${C.green} 100%)`, color: C.white, padding: "20px 24px 14px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, marginBottom: 6 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <img src="data:image/png;base64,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" alt="United Way of Harvey and Marion Counties" style={{ height: 44, objectFit: "contain" }} />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, fontFamily: "var(--heading)", letterSpacing: -0.5 }}>PUBLIC POLICY & ADVOCACY DASHBOARD</h1>
            </div>
          </div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>2026 Kansas Legislative Session · First Adjournment Mar 27 · Veto Session Apr 9</div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", overflowX: "auto", padding: "0 24px" }}>
          {tabs.map(t => <Tab key={t.id} label={t.label} active={activeTab === t.id} onClick={() => setActiveTab(t.id)} count={t.count} />)}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: 24 }}>
        {activeTab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <SummaryBar />
            <Card style={{ background: C.greenLight, borderColor: C.greenMid }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.greenDark, marginBottom: 8, fontFamily: "var(--heading)", display: "flex", alignItems: "center", gap: 8 }}>
                {Icons.megaphone(C.green, 20)} POST-SESSION STATUS — VETO WATCH
              </div>
              <ul style={{ margin: 0, padding: "0 0 0 18px", fontSize: 13, color: C.text, lineHeight: 1.9 }}>
                <li><strong>CCR HB 2731 (SB 363 contents)</strong> — Sent to Gov. Kelly. This is the top bill to watch. Would require 142 new DCF positions, $5M/year to implement. Strong veto candidate; override attempt likely. Rally held at Statehouse on 3/13.</li>
                <li><strong>Sub. for HB 2357</strong> — Passed House 107-9. Had Senate Commerce hearing 3/13 (Dalton testified). Amended: expungement at 3 years (not 2), initial sealing removed. Awaiting confirmation of final disposition.</li>
                <li><strong>Sen. Sub. for HB 2745</strong> (property tax) — Sent to Governor on slim margin. Expected veto. Property tax was THE unresolved issue and will return during veto session.</li>
                <li><strong>SB 369 and HB 2454/2768</strong> (rental transparency, multiple payments) — Did not advance past committee. Advocacy continues for next session.</li>
                <li><strong>HB 2237</strong> (child care tax credit expansion) — KAC testified in support. Check final status.</li>
                <li>Legislature adjourned Sine Die. 90+ bills sent to Governor. Line-item budget vetoes expected.</li>
              </ul>
            </Card>
            <TestimonySection />
          </div>
        )}
        {activeTab === "agenda" && <PolicyAgendaSection />}
        {activeTab === "testimony" && <TestimonySection />}
        {activeTab === "bills" && <BillTrackerSection />}
        {activeTab === "data" && <DataSection />}
        {activeTab === "resources" && <ResourcesSection />}
      </div>

      {/* Footer */}
      <div style={{ borderTop: `2px solid ${C.green}`, background: C.white, padding: "18px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 12, color: C.textLight, lineHeight: 1.6 }}>
          <strong style={{ color: C.greenDark }}>United Way of Harvey & Marion Counties</strong> · 204 W 6th St, Newton, KS 67114 · (316) 283-7101 · uwhmc.org
          <br />ALICE impact assessments sourced from Kansas Action for Children ALICE Watch. Health policy tracking via Kansas Health Institute. Additional context from Kansas Appleseed.
        </div>
      </div>
    </div>
  );
}

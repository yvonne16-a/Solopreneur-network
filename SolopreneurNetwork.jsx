import React, { useState } from "react";
import {
  Users, Rocket, FolderOpen, Coins, Award, Calendar,
  CheckCircle2, ArrowRight, Mic, Menu, X, Quote,
} from "lucide-react";

/* ---------- Design tokens ----------
   Forest green  : #1C3B2C
   Deep green    : #16301F
   Accent green  : #2E5E43
   Cream white   : #FAFAF7
   Stone gray    : #6B7268
   Gold (rare)   : #C9A24B
------------------------------------ */

const NAV = [
  "Home", "About", "Community", "Resources", "Funding",
  "Grants", "Events", "Podcast", "Membership",
  "Success Stories", "Partners", "Blog", "Join",
];

function Logo({ light }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${light ? "border-white" : "border-[#1C3B2C]"}`}>
        <div className={`w-3 h-3 rounded-full ${light ? "bg-white" : "bg-[#1C3B2C]"}`} />
      </div>
      <div className="leading-tight">
        <div className={`font-bold text-sm tracking-wide ${light ? "text-white" : "text-[#1C3B2C]"}`}>SOLOPRENEUR</div>
        <div className={`text-[10px] tracking-[0.2em] ${light ? "text-white/70" : "text-[#6B7268]"}`}>NETWORK</div>
      </div>
    </div>
  );
}

function NavBar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => setPage("Home")}><Logo /></button>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#1C3B2C]/80">
          {NAV.slice(0, 8).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`hover:text-[#1C3B2C] transition-colors ${page === n ? "text-[#1C3B2C] font-semibold" : ""}`}
            >
              {n}
            </button>
          ))}
        </nav>
        <button
          onClick={() => setPage("Membership")}
          className="hidden lg:inline-flex bg-[#1C3B2C] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#16301F] transition-colors"
        >
          Join Now
        </button>
        <button className="lg:hidden text-[#1C3B2C]" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-black/5 px-6 py-4 flex flex-col gap-3 bg-white">
          {NAV.map((n) => (
            <button key={n} onClick={() => { setPage(n); setOpen(false); }} className="text-left text-[#1C3B2C] font-medium">
              {n}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function Eyebrow({ children }) {
  return <div className="text-xs font-bold tracking-[0.2em] text-[#2E5E43] mb-3">{children}</div>;
}

function PrimaryBtn({ children, onClick }) {
  return (
    <button onClick={onClick} className="bg-[#1C3B2C] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#16301F] transition-colors inline-flex items-center gap-2">
      {children}
    </button>
  );
}
function GhostBtn({ children, onClick }) {
  return (
    <button onClick={onClick} className="border-2 border-[#1C3B2C] text-[#1C3B2C] font-semibold px-6 py-3 rounded-full hover:bg-[#1C3B2C] hover:text-white transition-colors inline-flex items-center gap-2">
      {children}
    </button>
  );
}

function PhotoBlock({ seed, className = "" }) {
  return (
    <div className={`relative rounded-2xl overflow-hidden ${className}`}>
      <img
        src={`https://picsum.photos/seed/${seed}/900/700`}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#1C3B2C] mix-blend-color opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/30" />
    </div>
  );
}

function StatBar({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-[#F3F1EA] rounded-2xl p-8 -mt-12 relative z-10 mx-6 md:mx-0">
      {stats.map((s) => (
        <div key={s.label} className="text-center">
          <div className="text-2xl md:text-3xl font-extrabold text-[#1C3B2C]">{s.value}</div>
          <div className="text-xs md:text-sm text-[#6B7268] mt-1">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub, center }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""} mb-12`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#1C3B2C] leading-tight">{title}</h2>
      {sub && <p className="text-[#6B7268] mt-4 text-base leading-relaxed">{sub}</p>}
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white border border-black/5 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all">
      <div className="w-11 h-11 rounded-xl bg-[#EFF3EE] text-[#1C3B2C] flex items-center justify-center mb-4">{icon}</div>
      <h3 className="font-bold text-[#1C3B2C] mb-1">{title}</h3>
      <p className="text-sm text-[#6B7268] leading-relaxed">{desc}</p>
    </div>
  );
}

function CTABand({ title, sub, ctaLabel, onClick }) {
  return (
    <div className="bg-[#1C3B2C] rounded-3xl mx-6 lg:mx-auto max-w-6xl px-8 md:px-16 py-14 text-center my-20">
      <h3 className="text-white text-2xl md:text-3xl font-extrabold mb-3">{title}</h3>
      <p className="text-white/70 mb-8 max-w-xl mx-auto">{sub}</p>
      <button onClick={onClick} className="bg-white text-[#1C3B2C] font-semibold px-7 py-3 rounded-full hover:bg-[#F3F1EA] transition-colors">
        {ctaLabel}
      </button>
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="bg-[#11231A] text-white/70 pt-16 pb-8 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div>
          <Logo light />
          <p className="text-sm mt-4 leading-relaxed max-w-xs">
            The world's largest AI-powered growth ecosystem for solopreneurs.
          </p>
        </div>
        {[
          { h: "Explore", items: ["About Us", "Community", "Resources", "Funding"] },
          { h: "Support", items: ["Help Center", "Contact Us", "Membership", "Terms of Use"] },
          { h: "Newsletter", items: ["Join thousands of solopreneurs getting weekly strategies."] },
        ].map((col) => (
          <div key={col.h}>
            <div className="text-white font-semibold mb-4">{col.h}</div>
            <ul className="space-y-2 text-sm">
              {col.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="text-center text-xs text-white/40 mt-12">© 2026 Solopreneur Network. All Rights Reserved.</div>
    </footer>
  );
}

/* ---------------- PAGES ---------------- */

function Home({ setPage }) {
  return (
    <>
      <section className="bg-[#F3F1EA] pt-16 pb-28">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Eyebrow>FOR INDEPENDENT BUSINESS OWNERS</Eyebrow>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#1C3B2C] leading-[1.1]">
              You Don't Have to Build Your Business Alone.
            </h1>
            <p className="text-[#6B7268] mt-5 text-lg max-w-md">
              The world's largest AI-powered growth ecosystem for solopreneurs. Get connected, get educated, get funded, and grow your business faster.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <PrimaryBtn onClick={() => setPage("Membership")}>Join the Network <ArrowRight size={16} /></PrimaryBtn>
              <GhostBtn>Watch Video</GhostBtn>
            </div>
          </div>
          <PhotoBlock seed="desk1" className="h-72 lg:h-96" />
        </div>
      </section>

      <div className="max-w-6xl mx-auto">
        <StatBar stats={[
          { value: "1.57B+", label: "Solopreneurs Worldwide" },
          { value: "30M+", label: "In the U.S. Alone" },
          { value: "$1.7T+", label: "Added to the Global Economy" },
          { value: "80%+", label: "Small Businesses, No Employees" },
        ]} />
      </div>

      <section className="max-w-7xl mx-auto px-6 pt-24">
        <SectionHeading center eyebrow="ALL IN ONE PLACE" title="Everything You Need to Start, Grow & Scale Your Business" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard icon={<Users size={20} />} title="Community" desc="Connect with other solopreneurs walking the same path." />
          <FeatureCard icon={<Rocket size={20} />} title="AI Education" desc="Learn how to leverage AI to grow faster." />
          <FeatureCard icon={<FolderOpen size={20} />} title="Resources" desc="Tools, templates & business solutions." />
          <FeatureCard icon={<Coins size={20} />} title="Funding" desc="Access capital and grow your business." />
          <FeatureCard icon={<Award size={20} />} title="Grants" desc="Find grants and funding opportunities." />
          <FeatureCard icon={<Calendar size={20} />} title="Events" desc="Live events, workshops, and summits." />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
        <PhotoBlock seed="community2" className="h-80" />
        <div>
          <Eyebrow>A COMMUNITY BUILT BY SOLOPRENEURS</Eyebrow>
          <h2 className="text-3xl font-extrabold text-[#1C3B2C] mb-4">For Solopreneurs, by Solopreneurs</h2>
          <p className="text-[#6B7268] mb-6 leading-relaxed">
            Whether you're just starting out or scaling to six figures and beyond, you'll find the support, strategies, and connections you need to win.
          </p>
          <PrimaryBtn onClick={() => setPage("Community")}>Join Now <ArrowRight size={16} /></PrimaryBtn>
        </div>
      </section>

      <section className="bg-[#F3F1EA] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading center title="From Idea to Income. We Help You Get There." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { t: "Start", d: "Launch your business with confidence." },
              { t: "Grow", d: "Get the strategies and support to scale." },
              { t: "Fund", d: "Learn how to access capital and credit." },
              { t: "Thrive", d: "Build freedom, wealth, and a life you love." },
            ].map((s) => (
              <div key={s.t} className="bg-white rounded-2xl p-6 text-center">
                <h3 className="font-bold text-[#1C3B2C] mb-1">{s.t}</h3>
                <p className="text-sm text-[#6B7268]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Ready to Take Your Business to the Next Level?"
        sub="Join today and get instant access to our community, resources, and upcoming events."
        ctaLabel="Join the Network"
        onClick={() => setPage("Membership")}
      />

      <section className="max-w-5xl mx-auto px-6 pb-20">
        <p className="text-center text-xs tracking-[0.2em] text-[#6B7268] font-semibold mb-6">TRUSTED BY SOLOPRENEURS. BACKED BY INDUSTRY LEADERS.</p>
        <div className="flex flex-wrap justify-center gap-10 text-[#1C3B2C]/40 font-bold text-lg">
          <span>Forbes</span><span className="italic">Entrepreneur</span><span className="font-black">Inc.</span><span>yahoo!</span><span>BUSINESS INSIDER</span><span>SUCCESS</span>
        </div>
      </section>
    </>
  );
}

function About({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <Eyebrow>ABOUT US</Eyebrow>
        <h1 className="text-4xl font-extrabold text-[#1C3B2C] mb-5">We Exist to Help Solopreneurs Win.</h1>
        <p className="text-[#6B7268] mb-6 leading-relaxed">
          Solopreneur Network was created to support, educate, and empower independent business owners who are building the future.
        </p>
        <ul className="space-y-3 mb-8">
          {["Real connections", "World-class education", "Funding opportunities", "AI-powered strategies", "Resources that save time and money"].map((i) => (
            <li key={i} className="flex items-center gap-2 text-[#1C3B2C] text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#2E5E43]" /> {i}
            </li>
          ))}
        </ul>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-[#F3F1EA] rounded-xl p-5">
            <div className="font-bold text-[#1C3B2C] mb-1">Our Mission</div>
            <p className="text-sm text-[#6B7268]">To help solopreneurs start, grow, fund, and scale thriving businesses through community, education, technology, and access to capital.</p>
          </div>
          <div className="bg-[#F3F1EA] rounded-xl p-5">
            <div className="font-bold text-[#1C3B2C] mb-1">Our Vision</div>
            <p className="text-sm text-[#6B7268]">A world where every solopreneur has the tools, knowledge, and support to build the life and business they dream of.</p>
          </div>
        </div>
      </div>
      <PhotoBlock seed="team3" className="h-96" />
    </section>
  );
}

function Community({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <Eyebrow>COMMUNITY</Eyebrow>
        <h1 className="text-4xl font-extrabold text-[#1C3B2C] mb-5">You Belong Here.</h1>
        <p className="text-[#6B7268] mb-6 leading-relaxed">Connect. Collaborate. Elevate. Our community is your competitive advantage.</p>
        <ul className="space-y-3 mb-8">
          {["Networking & Referrals", "Accountability & Support", "Mastermind Groups", "Member Directory", "Q&A and Expert Advice", "Local & Global Connections"].map((i) => (
            <li key={i} className="flex items-center gap-2 text-[#1C3B2C] text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#2E5E43]" /> {i}
            </li>
          ))}
        </ul>
        <PrimaryBtn onClick={() => setPage("Membership")}>Join the Community <ArrowRight size={16} /></PrimaryBtn>
      </div>
      <div className="relative">
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
              <img src={`https://picsum.photos/seed/member${i}/200/200`} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#1C3B2C] mix-blend-color opacity-80" />
            </div>
          ))}
        </div>
        <div className="absolute bottom-3 right-3 bg-[#1C3B2C] text-white text-xs font-bold px-4 py-2 rounded-full">25,000+ Members and Growing!</div>
      </div>
    </section>
  );
}

function Resources({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading center eyebrow="RESOURCES" title="Tools, Templates & Training to Save You Time and Money." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { t: "AI Business Tools", icon: <Rocket size={20} /> },
          { t: "Business Plan Templates", icon: <FolderOpen size={20} /> },
          { t: "Marketing Toolbox", icon: <Award size={20} /> },
          { t: "Legal Templates", icon: <CheckCircle2 size={20} /> },
        ].map((r) => (
          <div key={r.t} className="bg-[#1C3B2C] rounded-2xl p-6 text-white">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-4">{r.icon}</div>
            <h3 className="font-bold mb-2">{r.t}</h3>
            <button onClick={() => setPage("Resources")} className="text-xs text-white/70 underline">View Resources</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function Funding({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <Eyebrow>FUNDING</Eyebrow>
        <h1 className="text-4xl font-extrabold text-[#1C3B2C] mb-5">Get Access to the Capital Your Business Deserves.</h1>
        <p className="text-[#6B7268] mb-6 leading-relaxed">We teach you how to fund your business with confidence.</p>
        <ul className="space-y-3 mb-8">
          {["Business Credit Education", "Loan Readiness Training", "Funding Strategies", "Partner Offers"].map((i) => (
            <li key={i} className="flex items-center gap-2 text-[#1C3B2C] text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#2E5E43]" /> {i}
            </li>
          ))}
        </ul>
        <PrimaryBtn onClick={() => setPage("Grants")}>Explore Funding Options <ArrowRight size={16} /></PrimaryBtn>
      </div>
      <PhotoBlock seed="laptop4" className="h-96" />
    </section>
  );
}

function Grants({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <PhotoBlock seed="owner5" className="h-80 order-2 lg:order-1" />
      <div className="order-1 lg:order-2">
        <Eyebrow>GRANTS</Eyebrow>
        <h1 className="text-4xl font-extrabold text-[#1C3B2C] mb-5">Find Grants. Get Funded. Grow Your Impact.</h1>
        <p className="text-[#6B7268] mb-6 leading-relaxed">We make grants simple, accessible, and actionable for solopreneurs.</p>
        <ul className="space-y-3 mb-8">
          {["Grant Opportunities", "Grant Writing Tools", "Grant Readiness Training", "Nonprofit & For-Profit Grants"].map((i) => (
            <li key={i} className="flex items-center gap-2 text-[#1C3B2C] text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#2E5E43]" /> {i}
            </li>
          ))}
        </ul>
        <PrimaryBtn onClick={() => setPage("Grants")}>Find Grant Opportunities <ArrowRight size={16} /></PrimaryBtn>
      </div>
    </section>
  );
}

function Events({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <Eyebrow>EVENTS</Eyebrow>
        <h1 className="text-4xl font-extrabold text-[#1C3B2C] mb-5">Events That Educate, Inspire & Connect.</h1>
        <p className="text-[#6B7268] mb-6 leading-relaxed">From live workshops to our annual summit, there's an event for every stage of your journey.</p>
        <ul className="space-y-3 mb-8">
          {["Live Workshops", "Networking Events", "Expert Panels", "Annual Summit"].map((i) => (
            <li key={i} className="flex items-center gap-2 text-[#1C3B2C] text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#2E5E43]" /> {i}
            </li>
          ))}
        </ul>
        <PrimaryBtn>View Upcoming Events <ArrowRight size={16} /></PrimaryBtn>
      </div>
      <PhotoBlock seed="conference6" className="h-96" />
    </section>
  );
}

function Podcast({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div className="relative bg-[#11231A] rounded-2xl h-80 flex items-center justify-center overflow-hidden">
        <img src="https://picsum.photos/seed/podcastmic/900/700" alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <Mic size={64} className="relative text-white/70" />
      </div>
      <div>
        <Eyebrow>PODCAST</Eyebrow>
        <h1 className="text-4xl font-extrabold text-[#1C3B2C] mb-5">Real Stories. Real Strategies. Real Solopreneurs.</h1>
        <p className="text-[#6B7268] mb-6 leading-relaxed">The Solopreneur Network Podcast delivers weekly episodes to help you grow.</p>
        <ul className="space-y-3 mb-8">
          {["Success Stories", "Expert Interviews", "Business Growth Tips", "AI & Automation"].map((i) => (
            <li key={i} className="flex items-center gap-2 text-[#1C3B2C] text-sm font-medium">
              <CheckCircle2 size={18} className="text-[#2E5E43]" /> {i}
            </li>
          ))}
        </ul>
        <PrimaryBtn>Listen Now <ArrowRight size={16} /></PrimaryBtn>
      </div>
    </section>
  );
}

function Membership() {
  const plans = [
    { name: "Starter", price: "$0", sub: "/month", items: ["Community Access", "Free Resources", "Weekly Newsletter"] },
    { name: "Pro", price: "$29", sub: "/month", popular: true, items: ["Everything in Starter", "Premium Training", "Event Discounts", "Templates & Tools"] },
    { name: "VIP", price: "$99", sub: "/month", items: ["Everything in Pro", "1-on-1 Coaching", "VIP Events", "Done-For-You Support"] },
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading center eyebrow="MEMBERSHIP" title="Unlock Everything. Become a Member." sub="Get unlimited access to our community, resources, events, training, and exclusive content." />
      <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {plans.map((p) => (
          <div key={p.name} className={`rounded-2xl p-6 border ${p.popular ? "border-[#1C3B2C] shadow-xl scale-105 bg-white" : "border-black/10 bg-white"}`}>
            {p.popular && <div className="text-xs font-bold text-[#2E5E43] mb-2">MOST POPULAR</div>}
            <div className="font-bold text-[#1C3B2C] text-lg">{p.name}</div>
            <div className="text-3xl font-extrabold text-[#1C3B2C] mt-2">{p.price}<span className="text-sm text-[#6B7268] font-normal">{p.sub}</span></div>
            <ul className="space-y-2 my-6 text-sm text-[#6B7268]">
              {p.items.map((i) => <li key={i} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#2E5E43]" />{i}</li>)}
            </ul>
            <button className={`w-full py-2.5 rounded-full font-semibold ${p.popular ? "bg-[#1C3B2C] text-white" : "border-2 border-[#1C3B2C] text-[#1C3B2C]"}`}>Choose Plan</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function SuccessStories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <Eyebrow>SUCCESS STORIES</Eyebrow>
        <h1 className="text-4xl font-extrabold text-[#1C3B2C] mb-6">Real Solopreneurs. Real Results.</h1>
        <p className="text-[#6B7268] mb-6 leading-relaxed">See how our members are building businesses and changing lives.</p>
        <div className="bg-[#F3F1EA] rounded-2xl p-6 relative">
          <Quote size={28} className="text-[#2E5E43] mb-3" />
          <p className="text-[#1C3B2C] italic mb-4">"Solopreneur Network gave me the tools, connections, and confidence to scale my business to six figures."</p>
          <div className="font-bold text-[#1C3B2C] text-sm">Jasmine R.</div>
          <div className="text-xs text-[#6B7268]">Marketing Consultant</div>
        </div>
      </div>
      <PhotoBlock seed="jasmine7" className="h-96" />
    </section>
  );
}

function Partners() {
  const brands = ["Stripe", "HubSpot", "QuickBooks", "GoDaddy", "Canva", "Shopify"];
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading center eyebrow="PARTNERS" title="Stronger Together." sub="We partner with industry leaders to bring more value to our members." />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {brands.map((b) => (
          <div key={b} className="bg-[#F3F1EA] rounded-xl py-8 text-center font-bold text-[#1C3B2C]">{b}</div>
        ))}
      </div>
      <div className="text-center mt-10"><PrimaryBtn>Become a Partner</PrimaryBtn></div>
    </section>
  );
}

function Blog() {
  const posts = [
    "10 AI Tools Every Solopreneur Should Be Using",
    "How to Build Business Credit in 2026",
    "5 Ways to Find Grants for Your Business",
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading center eyebrow="BLOG" title="Insights. Strategies. Inspiration." sub="Actionable content to help you grow your life and business." />
      <div className="grid sm:grid-cols-3 gap-6">
        {posts.map((p) => (
          <div key={p} className="bg-white border border-black/5 rounded-2xl overflow-hidden">
            <div className="relative h-36">
              <img src={`https://picsum.photos/seed/blog${posts.indexOf(p)}/400/300`} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#1C3B2C] mix-blend-color opacity-70" />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-[#1C3B2C] mb-2 text-sm">{p}</h3>
              <button className="text-xs text-[#2E5E43] font-semibold">Read More</button>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10"><GhostBtn>View All Articles</GhostBtn></div>
    </section>
  );
}

function Join({ setPage }) {
  return (
    <section className="relative bg-[#11231A] py-28 text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="relative max-w-2xl mx-auto px-6">
        <Eyebrow>JOIN</Eyebrow>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5">Your Next Chapter Starts Now.</h1>
        <p className="text-white/70 mb-8">Join thousands of solopreneurs who are building freedom, impact, and legacy.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <button onClick={() => setPage("Membership")} className="bg-white text-[#1C3B2C] font-semibold px-7 py-3 rounded-full">Start for Free</button>
          <button className="border-2 border-white text-white font-semibold px-7 py-3 rounded-full">Watch Video</button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- APP ---------------- */

export default function App() {
  const [page, setPage] = useState("Home");

  const pages = {
    Home, About, Community, Resources, Funding, Grants, Events, Podcast,
    Membership, "Success Stories": SuccessStories, Partners, Blog, Join,
  };
  const PageComponent = pages[page] || Home;

  return (
    <div className="font-sans bg-white min-h-screen">
      <NavBar page={page} setPage={setPage} />
      <PageComponent setPage={setPage} />
      <Footer setPage={setPage} />
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Menu,
  X,
  Search,
  Phone,
  Mail,
  MapPin,
  Shield,
  Truck,
  Clock,
  Wrench,
  Layers,
  Cog,
  Droplets,
  Send,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Globe2,
  MessageCircle,
  ShieldCheck,
  Sparkle,
  Gauge,
  BadgeCheck,
  Star,
} from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Catalog', href: '#catalog' },
  { label: 'Contact', href: '#contact' },
];

const stats = [
  { label: 'Parts Available', value: '20,000+' },
  { label: 'Support', value: '24/7' },
  { label: 'Shipping', value: 'Global' },
];

const categories = [
  {
    name: 'Engine Parts',
    description: 'Precision-engineered JCB alternative engine components built for uptime.',
    icon: Cog,
    cta: 'Check Availability',
  },
  {
    name: 'Hydraulics',
    description: 'High-pressure hoses, pumps, and cylinders ready for heavy-duty cycles.',
    icon: Droplets,
    cta: 'Get Quote',
  },
  {
    name: 'Transmission',
    description: 'Robust driveline parts that keep your fleet pushing forward.',
    icon: Layers,
    cta: 'Check Availability',
  },
  {
    name: 'Filters',
    description: 'OEM-spec filtration to protect your machines in any environment.',
    icon: Shield,
    cta: 'Get Quote',
  },
];

const contactDetails = [
  { label: 'Call Us', value: '+44 20 7946 0500', icon: Phone },
  { label: 'Email', value: 'support@euroguard.parts', icon: Mail },
  { label: 'Visit', value: '45 Industrial Way, Birmingham, UK', icon: MapPin },
];

const highlights = [
  {
    title: 'Mobile-Ready Experience',
    description: 'Thumb-friendly controls, large tap targets, and compressed layouts that stay readable on site.',
    icon: Sparkles,
  },
  {
    title: 'Global Parts Network',
    description: 'Strategic warehouses across EU + Middle East to deliver JCB alternative parts faster.',
    icon: Globe2,
  },
  {
    title: 'Proactive Support',
    description: 'Engineers on-call 24/7 with VIN/serial verification to avoid wrong picks.',
    icon: MessageCircle,
  },
];

const edgeBenefits = [
  {
    icon: ShieldCheck,
    title: 'Uptime-first DNA',
    detail: 'Zero clutter UI, smarter CTAs, and pre-built shortcuts to get a quote in under 30 seconds.',
  },
  {
    icon: Gauge,
    title: 'Operational clarity',
    detail: 'Live readiness indicators with “optimal / caution” states so your team knows what’s next.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified alternates',
    detail: 'Curated JCB alternative parts backed by ISO9001 assembly partners and lifetime traceability.',
  },
];

const caseStudies = [
  {
    client: 'Nordic Quarry Group',
    result: '37% faster rebuild cycles',
    note: 'On-site WhatsApp triage plus prepacked service kits cut downtime dramatically.',
  },
  {
    client: 'Europort Logistics',
    result: 'Same-day clearance',
    note: 'Express-picking JCB alternative hydraulics with real-time export paperwork updates.',
  },
  {
    client: 'Urban Plant Hire',
    result: '98.6% uptime',
    note: 'Predictive replacement schedule and proactive dispatch for metro fleet.',
  },
];

const workflow = [
  {
    step: '1',
    title: 'Share your machine + part need',
    detail: 'We validate serials and interchangeables instantly.',
  },
  {
    step: '2',
    title: 'Receive options + pricing',
    detail: 'OEM match or performance-upgraded alternatives—your choice.',
  },
  {
    step: '3',
    title: 'Dispatch and status updates',
    detail: 'Tracked shipping with proactive alerts and delivery coordination.',
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-white font-[\'Inter\'] scroll-smooth">
      {/* Announcement */}
      <div className="relative isolate overflow-hidden bg-gradient-to-r from-[#0f1115] via-[#161a22] to-[#0f1115] border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,215,0,0.14),transparent_35%),radial-gradient(circle_at_80%_50%,rgba(27,47,110,0.22),transparent_35%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
          <div className="flex items-center gap-2 text-white/80">
            <Sparkle className="w-4 h-4 text-[#FFD700]" />
            <span className="uppercase tracking-[0.2em] text-xs text-white/60">High Tier Refresh</span>
            <span className="font-semibold text-white">Euroguard 2024 — mobile-first, obsessively crafted.</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <span className="px-3 py-1 rounded-full bg-[#1b2f6e]/20 text-[#8fb2ff] border border-[#1b2f6e]/30">Now with live concierge</span>
            <ArrowRight className="w-4 h-4 text-[#FFD700]" />
          </div>
        </div>
      </div>
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD700] via-[#F4C430] to-[#B88A00] flex items-center justify-center shadow-lg shadow-yellow-500/30">
                <span className="text-xl font-black text-[#0f1115]">E</span>
              </div>
              <div>
                <p className="text-lg font-black tracking-tight">EUROGUARD</p>
                <p className="text-xs text-white/60 uppercase tracking-[0.2em]">The Smart Choice</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <button className="px-4 py-2 rounded-full bg-[#1b2f6e] text-sm font-semibold hover:bg-[#2141a3] transition shadow-lg shadow-blue-600/30 flex items-center gap-2">
                <Truck className="w-4 h-4" />
                Track Orders
              </button>
            </nav>
            <button
              className="md:hidden p-2 rounded-md bg-white/10 hover:bg-white/20"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
          {menuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="w-full text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10"
                >
                  {item.label}
                </button>
              ))}
              <div className="grid grid-cols-2 gap-2">
                <button className="w-full px-4 py-2 rounded-lg bg-[#1b2f6e] font-semibold hover:bg-[#2141a3] transition flex items-center justify-center gap-2">
                  <Truck className="w-4 h-4" />
                  Track Orders
                </button>
                <button className="w-full px-4 py-2 rounded-lg bg-white/5 font-semibold hover:bg-white/15 transition flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  Call
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-28 pb-20 bg-gradient-to-b from-[#0f1115] via-[#0d0f13] to-[#0b0c10] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,215,0,0.08),_transparent_40%),radial-gradient(circle_at_20%_40%,_rgba(33,65,163,0.18),_transparent_30%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1400&q=80')] opacity-10 mix-blend-soft-light bg-cover bg-center" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={containerVariants}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs uppercase tracking-[0.25em] text-white/70">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700]" />
                JCB Alternative Parts / Premium Support
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b2f6e]/10 border border-[#1b2f6e]/30 text-xs font-semibold text-[#9fb8ff]">
                <Sparkles className="w-4 h-4" />
                Designed for operators on the move
              </div>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black leading-tight text-white">
                Keep Moving with Euroguard
              </h1>
              <p className="text-lg text-white/70 max-w-2xl">
                Euroguard delivers intelligent, high-performance JCB alternative parts with the precision, speed, and reliability your fleet deserves.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
                <div className="flex items-center w-full sm:w-auto bg-white/10 border border-white/10 rounded-2xl px-4 py-3 backdrop-blur ring-1 ring-white/5 shadow-lg shadow-black/30">
                  <Search className="w-5 h-5 text-[#FFD700]" />
                  <input
                    type="text"
                    placeholder="Search by part number, model, or keyword"
                    className="bg-transparent ml-3 flex-1 focus:outline-none placeholder-white/50 text-base"
                  />
                  <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1b2f6e] hover:bg-[#2141a3] active:scale-[0.99] transition text-sm font-semibold shadow-lg shadow-blue-600/30">
                    Find Your Part
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <button className="sm:hidden w-full px-4 py-3 rounded-xl bg-[#1b2f6e] hover:bg-[#2141a3] active:scale-[0.99] transition text-sm font-semibold shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2">
                  Find Your Part
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 w-full">
                {['VIN / Serial Check', 'Rapid Quote', 'WhatsApp'].map((action) => (
                  <button
                    key={action}
                    className="flex-1 min-w-[140px] px-4 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-[#1b2f6e]/60 transition text-sm font-semibold text-white/80 flex items-center justify-between"
                  >
                    <span>{action}</span>
                    <ArrowRight className="w-4 h-4 text-[#FFD700]" />
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4 max-w-xl">
                {stats.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={0.1 * idx}
                    variants={containerVariants}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center"
                  >
                    <p className="text-2xl font-black text-[#FFD700]">{item.value}</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.2}
              variants={containerVariants}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-[#12141b] to-[#0b0c12] border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/50 overflow-hidden">
                <div className="absolute -right-12 -top-12 w-64 h-64 bg-[#FFD700]/10 blur-3xl" />
                <div className="absolute -left-10 -bottom-10 w-56 h-56 bg-[#1b2f6e]/20 blur-3xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,215,0,0.14),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(27,47,110,0.22),transparent_30%)]" />
                <div className="relative grid gap-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/60">Fleet Reliability</p>
                      <p className="text-2xl font-black text-white">98.6%</p>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-[#FFD700]/20 text-xs font-semibold text-[#FFD700]">Live</div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {['Torque', 'Hydraulics', 'Diagnostics'].map((label) => (
                      <div key={label} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                        <p className="text-xs text-white/50">{label}</p>
                        <p className="text-xl font-bold text-white">Optimal</p>
                        <div className="mt-2 h-1.5 rounded-full bg-white/10">
                          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#FFD700] to-[#1b2f6e]" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FFD700]/10 border border-[#FFD700]/20">
                    <div>
                      <p className="text-sm text-[#FFD700]/80">Rapid Fulfillment</p>
                      <p className="text-lg font-semibold text-white">Same-day dispatch on core JCB alternative parts</p>
                    </div>
                    <Clock className="w-8 h-8 text-[#FFD700]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3">
                        <Wrench className="w-5 h-5 text-[#FFD700]" />
                        <p className="text-sm text-white/60">Pro Service Kits</p>
                      </div>
                      <p className="mt-2 text-lg font-semibold">Built for field engineers</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3">
                        <Truck className="w-5 h-5 text-[#1b2f6e]" />
                        <p className="text-sm text-white/60">Logistics</p>
                      </div>
                      <p className="mt-2 text-lg font-semibold">Global express shipping</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 grid grid-cols-2 gap-4 items-center">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">Concierge</p>
                      <p className="text-lg font-semibold text-white">Live OEM interchange support</p>
                    </div>
                    <button className="justify-self-end px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-semibold hover:bg-white/15 transition flex items-center gap-2">
                      Start Chat
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-[#0b0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={containerVariants}
              className="space-y-3 max-w-2xl"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700]">Built to feel premium on mobile</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white">Euroguard Experience Upgrades</h2>
              <p className="text-white/60">
                Purpose-built UI for crews on the move—thumb-safe buttons, breathing room, and sharp micro-interactions that keep the brand looking elite.
              </p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.1}
              variants={containerVariants}
              className="px-4 py-3 rounded-full bg-[#1b2f6e] text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-blue-700/30"
            >
              <ShieldCheck className="w-4 h-4" />
              ADA-friendly tap targets & color contrast
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.05 * idx}
                variants={containerVariants}
                className="p-6 rounded-3xl bg-gradient-to-br from-[#11131a] to-[#0b0c12] border border-white/10 shadow-lg shadow-black/40"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 text-[#FFD700] flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/60">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Edge benefits */}
      <section className="py-16 bg-gradient-to-b from-[#0b0c10] via-[#0f1115] to-[#0b0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={containerVariants}
              className="space-y-3 max-w-2xl"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700]">Why Euroguard feels elite</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white">Designed like a flagship product</h2>
              <p className="text-white/60">
                Every surface is tuned for clarity and speed: layered depth, tactile feedback, and legible type scales that hold up outdoors.
              </p>
            </motion.div>
            <div className="flex items-center gap-3 text-white/70">
              <div className="px-4 py-2 rounded-full bg-[#FFD700]/15 text-[#FFD700] font-semibold border border-[#FFD700]/30">Thumb-tested layouts</div>
              <div className="px-4 py-2 rounded-full bg-white/5 text-white font-semibold border border-white/10">Glassmorphism polish</div>
            </div>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {edgeBenefits.map((benefit, idx) => (
              <motion.div
                key={benefit.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.05 * idx}
                variants={containerVariants}
                className="p-6 rounded-3xl bg-[#11131a] border border-white/10 shadow-xl shadow-black/40"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 text-[#FFD700] flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-sm text-white/60">{benefit.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="py-20 bg-[#0b0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={containerVariants}
              className="space-y-3"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700]">The Catalog</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white">Services & Products</h2>
              <p className="text-white/60 max-w-2xl">
                Engineered for uptime: Euroguard sources and manufactures premium JCB alternative parts with precision quality control and rapid availability.
              </p>
            </motion.div>
            <button className="self-start px-5 py-3 rounded-full bg-white/10 border border-white/10 hover:bg-white/15 transition text-sm font-semibold flex items-center gap-2">
              Download Line Card
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, idx) => (
              <motion.div
                key={category.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.05 * idx}
                variants={containerVariants}
                className="group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/0 via-[#FFD700]/0 to-[#FFD700]/10 opacity-0 group-hover:opacity-100 transition" />
                <div className="relative h-full p-6 rounded-3xl bg-[#11131a] border border-white/10 shadow-lg shadow-black/40 transition transform group-hover:-translate-y-2 group-hover:border-[#1b2f6e]/50">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#FFD700]/10 text-[#FFD700] mb-4">
                    <category.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                  <p className="text-sm text-white/60 mb-6">{category.description}</p>
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1b2f6e] hover:bg-[#2141a3] transition text-sm font-semibold shadow-lg shadow-blue-700/30">
                    {category.cta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/40">JCB Alternative Parts</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-16 bg-[#0b0c10] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={containerVariants}
              className="space-y-3"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700]">Proof in the field</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white">Results operators feel immediately</h2>
              <p className="text-white/60 max-w-2xl">High-tier UI is backed by serious delivery—here’s what happens when we pair design with relentless logistics.</p>
            </motion.div>
            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-semibold flex items-center gap-2 text-white/70">
              <Star className="w-4 h-4 text-[#FFD700]" /> 4.9/5 operator satisfaction
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((item, idx) => (
              <motion.div
                key={item.client}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.05 * idx}
                variants={containerVariants}
                className="p-6 rounded-3xl bg-gradient-to-br from-[#11131a] to-[#0b0c12] border border-white/10 shadow-lg shadow-black/40 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">Client</p>
                    <p className="text-lg font-semibold text-white">{item.client}</p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#FFD700]/15 text-[#FFD700] text-xs font-semibold">Verified</div>
                </div>
                <p className="text-2xl font-black text-white">{item.result}</p>
                <p className="text-sm text-white/60">{item.note}</p>
                <button className="mt-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-semibold hover:bg-white/15 transition">
                  View playbook
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-16 bg-gradient-to-b from-[#0b0c10] via-[#0f1115] to-[#0b0c10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={containerVariants}
              className="space-y-3"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700]">Smooth working</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white">How we keep your fleet moving</h2>
              <p className="text-white/60 max-w-2xl">
                A concise 3-step flow with proactive comms, tuned for mobile so you can trigger support while standing next to the machine.
              </p>
            </motion.div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {workflow.map((item, idx) => (
              <motion.div
                key={item.step}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={0.06 * idx}
                variants={containerVariants}
                className="p-6 rounded-3xl bg-[#11131a] border border-white/10 shadow-lg shadow-black/40 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-full bg-[#FFD700]/15 text-[#FFD700] font-black grid place-items-center text-lg">{item.step}</span>
                  <ShieldCheck className="w-5 h-5 text-[#1b2f6e]" />
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-sm text-white/60">{item.detail}</p>
                <div className="h-1 rounded-full bg-white/10">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-[#FFD700] to-[#1b2f6e]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-b from-[#0b0c10] to-[#0f1115]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              variants={containerVariants}
              className="space-y-6"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFD700]">Contact Now</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white">Talk to a Euroguard Specialist</h2>
              <p className="text-white/60">
                We respond fast. Reach out for quotes, availability checks, or technical guidance. Our engineers are on-call to keep your machines moving.
              </p>
              <div className="space-y-4">
                {contactDetails.map((detail, idx) => (
                  <motion.div
                    key={detail.label}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={0.05 * idx}
                    variants={containerVariants}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-[#11131a] border border-white/10"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 text-[#FFD700] flex items-center justify-center">
                      <detail.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/50">{detail.label}</p>
                      <p className="text-lg font-semibold text-white">{detail.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#11131a]">
                <div className="h-48 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center" />
              <div className="p-4 text-sm text-white/60 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#FFD700]" />
                  Map integration placeholder
                </div>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.15}
              variants={containerVariants}
              className="bg-[#11131a] border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/40"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/60">Euroguard Form</p>
                  <h3 className="text-2xl font-bold text-white">Request a Call Back</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FFD700]/20 text-[#FFD700] flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
              </div>
              <form className="space-y-4">
                {['Full Name', 'Work Email', 'Company', 'Part Need / Model'].map((label) => (
                  <div key={label} className="flex flex-col gap-2">
                    <label className="text-sm text-white/60">{label}</label>
                    <input
                      type="text"
                      className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#1b2f6e] focus:ring-2 focus:ring-[#1b2f6e]"
                      placeholder={label}
                    />
                  </div>
                ))}
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-white/60">Message</label>
                  <textarea
                    rows="4"
                    className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[#1b2f6e] focus:ring-2 focus:ring-[#1b2f6e]"
                    placeholder="Tell us about your machine, part number, or maintenance window"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <Shield className="w-4 h-4 text-[#FFD700]" />
                    Secure & confidential
                  </div>
                  <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1b2f6e] hover:bg-[#2141a3] transition font-semibold shadow-lg shadow-blue-700/30">
                    Send Request
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mobile Dock */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md md:hidden">
        <div className="bg-[#0f1115]/90 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/50 rounded-3xl p-3 flex items-center justify-between gap-2">
          {[{ label: 'Search', icon: Search, href: '#home' }, { label: 'Catalog', icon: Layers, href: '#catalog' }, { label: 'Contact', icon: Phone, href: '#contact' }].map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="flex-1 px-3 py-2 rounded-2xl bg-white/5 border border-white/10 text-sm font-semibold flex flex-col items-center gap-1 text-white/80 hover:bg-white/10 active:scale-[0.98]"
            >
              <item.icon className="w-5 h-5 text-[#FFD700]" />
              {item.label}
            </button>
          ))}
          <button className="px-3 py-2 rounded-2xl bg-[#1b2f6e] text-sm font-semibold flex flex-col items-center gap-1 hover:bg-[#2141a3] active:scale-[0.98] shadow-lg shadow-blue-700/30">
            <Send className="w-5 h-5" />
            Quote
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0b0c10] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD700] via-[#F4C430] to-[#B88A00] flex items-center justify-center shadow-lg shadow-yellow-500/30">
                  <span className="text-xl font-black text-[#0f1115]">E</span>
                </div>
                <div>
                  <p className="text-lg font-black tracking-tight">EUROGUARD</p>
                  <p className="text-xs text-white/60 uppercase tracking-[0.2em]">The Smart Choice</p>
                </div>
              </div>
              <p className="text-sm text-white/60 max-w-md">
                Euroguard is the intelligent source for JCB alternative parts, trusted by operators and fleet managers across the globe.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">Quick Links</h4>
                <ul className="space-y-2 text-sm text-white/70">
                  <li><a href="#home" className="hover:text-white">Home</a></li>
                  <li><a href="#catalog" className="hover:text-white">Catalog</a></li>
                  <li><a href="#contact" className="hover:text-white">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">Support</h4>
                <ul className="space-y-2 text-sm text-white/70">
                  <li>Service Kits</li>
                  <li>Logistics</li>
                  <li>Warranty</li>
                </ul>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Phone className="w-4 h-4 text-[#FFD700]" />
                +44 20 7946 0500
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Mail className="w-4 h-4 text-[#FFD700]" />
                support@euroguard.parts
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <MapPin className="w-4 h-4 text-[#FFD700]" />
                45 Industrial Way, Birmingham, UK
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 text-sm text-white/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Euroguard. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-[#FFD700]" /> ISO9001</span>
              <span className="flex items-center gap-2"><Truck className="w-4 h-4 text-[#FFD700]" /> Express Logistics</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

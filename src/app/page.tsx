"use client";

import React, { useState, useEffect } from "react";
import {
  Globe,
  ShieldCheck,
  Sun,
  Zap,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ExternalLink,
  Plus,
  Minus,
  ArrowUp,
  Check,
  Box,
} from "lucide-react";
import {
  siteContent,
  type Lang,
  type ServiceItem,
  type ProjectItem,
} from "@/data/site";

function ServiceIcon({
  icon,
  className = "w-5 h-5",
}: {
  icon: ServiceItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "globe":
      return <Globe className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "sun":
      return <Sun className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "box":
      return <Box className={className} />;
  }
}

const HERO_BACKGROUNDS = [
  {
    src: "/images/hero-kohchang-bg.jpg",
    alt: "Koh Chang & Trat Solar Energy, Ferry, Resorts, Orchards, and Fishing",
  },
  {
    src: "/images/hero-foodtruck-solar.jpg",
    alt: "Suzuki Carry Food Truck and Street Food Stall with Rooftop Solar Panels",
  },
  {
    src: "/images/hero-restaurant-pos.jpg",
    alt: "Modern Restaurant with POS System, Queue Display, and Mobile Ordering",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("th");
  const [heroBgIndex, setHeroBgIndex] = useState(0);

  useEffect(() => {
    setHeroBgIndex(Math.floor(Math.random() * HERO_BACKGROUNDS.length));
  }, []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Interactive sections state
  const [activeDivision, setActiveDivision] = useState<"energy" | "digital" | "all">("energy");
  const [activeWorkflowTab, setActiveWorkflowTab] = useState<"web" | "solar" | "electrical">("solar");
  const [impactDivision, setImpactDivision] = useState<"energy" | "digital">("energy");
  const [trustDivision, setTrustDivision] = useState<"energy" | "digital">("energy");
  const [isAfterMode, setIsAfterMode] = useState(true);
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>("01");

  // Mockup contact form state
  const [formName, setFormName] = useState("");
  const [formContact, setFormContact] = useState("");
  const [formService, setFormService] = useState(siteContent.servicesSection.items[0].id);
  const [formMessage, setFormMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const t = <T extends Record<Lang, string>>(obj: T) => obj[lang];

  const currentWorkflow =
    siteContent.workflowSection.tabs.find((tab) => tab.id === activeWorkflowTab) ??
    siteContent.workflowSection.tabs[0];

  const visibleServices =
    activeDivision === "all"
      ? siteContent.servicesSection.items
      : siteContent.servicesSection.items.filter((s) => s.category === activeDivision);

  const visibleImpactCards =
    impactDivision === "energy"
      ? siteContent.bentoSection.energyCards
      : siteContent.bentoSection.digitalCards;

  const visibleTrustItems =
    trustDivision === "energy"
      ? siteContent.trustSection.energyItems
      : siteContent.trustSection.digitalItems;

  const visibleTrustChips =
    trustDivision === "energy"
      ? siteContent.trustSection.energyChips
      : siteContent.trustSection.digitalChips;

  const jumpToDivision = (div: "energy" | "digital") => {
    setActiveDivision(div);
    setImpactDivision(div);
    setTrustDivision(div);
    setActiveWorkflowTab(div === "energy" ? "solar" : "web");
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleInquireService = (serviceId: string) => {
    setFormService(serviceId);
    setSelectedService(null);
    setFormSubmitted(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Detached 3-Part Floating Pill Navbar (Framo-inspired) */}
      <header className="sticky top-0 z-40 py-1.5 px-4 sm:px-6 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Prominent Brand Logo */}
          <a href="#home" className="flex items-center shrink-0">
            <img
              src={siteContent.brand.logo}
              alt={siteContent.brand.name}
              className="h-16 sm:h-20 w-auto object-contain"
            />
          </a>

          {/* Center: Floating Translucent Pill Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/85 border border-slate-200/70 rounded-full px-2 py-1.5 text-sm font-medium text-slate-600">
            <a
              href="#home"
              className="px-4 py-1.5 rounded-full bg-white text-slate-900 shadow-xs font-semibold transition-colors"
            >
              {t(siteContent.nav.home)}
            </a>
            <a
              href="#services"
              className="px-4 py-1.5 rounded-full hover:text-slate-900 hover:bg-white/60 transition-colors"
            >
              {t(siteContent.nav.services)}
            </a>
            <a
              href="#workflow"
              className="px-4 py-1.5 rounded-full hover:text-slate-900 hover:bg-white/60 transition-colors"
            >
              {t(siteContent.nav.workflow)}
            </a>
            <a
              href="#showcase"
              className="px-4 py-1.5 rounded-full hover:text-slate-900 hover:bg-white/60 transition-colors"
            >
              {t(siteContent.nav.showcase)}
            </a>
            <a
              href="#faq"
              className="px-4 py-1.5 rounded-full hover:text-slate-900 hover:bg-white/60 transition-colors"
            >
              {t(siteContent.nav.faq)}
            </a>
            <a
              href="#contact"
              className="px-4 py-1.5 rounded-full hover:text-slate-900 hover:bg-white/60 transition-colors"
            >
              {t(siteContent.nav.contact)}
            </a>
          </nav>

          {/* Right: Language Toggle + Pill CTA */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <div className="inline-flex rounded-full border border-slate-200 p-0.5 bg-slate-100 text-sm font-semibold">
              <button
                type="button"
                onClick={() => setLang("th")}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  lang === "th"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                TH
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  lang === "en"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="tel:0926971441"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-all shadow-sm hover:shadow"
            >
              <Phone className="w-4 h-4" />
              {t(siteContent.nav.cta)}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "th" ? "en" : "th")}
              className="px-3 py-1.5 rounded-full border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50"
            >
              {lang === "th" ? "EN" : "TH"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white p-4 space-y-2 text-sm font-medium shadow-lg">
            {[
              { href: "#home", label: siteContent.nav.home },
              { href: "#services", label: siteContent.nav.services },
              { href: "#workflow", label: siteContent.nav.workflow },
              { href: "#showcase", label: siteContent.nav.showcase },
              { href: "#faq", label: siteContent.nav.faq },
              { href: "#contact", label: siteContent.nav.contact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-slate-700 hover:bg-slate-50 hover:text-red-600"
              >
                {t(item.label)}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 1. Hero Section with Full-Row Koh Chang Background, Dual-Tone Typography & Layered Stage */}
        <section id="home" className="relative overflow-hidden pt-10 pb-14 lg:pt-16 lg:pb-20 bg-white">
          {/* Full-Row Background Image (Randomized across 3 scenes on load) */}
          <div className="absolute inset-0 pointer-events-none">
            <img
              src={HERO_BACKGROUNDS[heroBgIndex].src}
              alt={HERO_BACKGROUNDS[heroBgIndex].alt}
              className="w-full h-full object-cover object-center transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/25 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent via-15% to-white" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700 text-sm font-semibold">
                  <span className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
                  <span>{t(siteContent.hero.badge)}</span>
                </div>

                {/* Dual-Tone Display Headline (high contrast over scenic background) */}
                <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight leading-[1.18]">
                  <span className="text-slate-950">{t(siteContent.hero.titleDark)} </span>
                  <span className="text-red-600">{t(siteContent.hero.titleMuted)}</span>
                </h1>

                <p className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed">
                  {t(siteContent.hero.description)}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => jumpToDivision("energy")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-all shadow-md shadow-red-600/20"
                  >
                    {t(siteContent.hero.primaryCta)}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToDivision("digital")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-200 hover:border-slate-400 bg-white text-slate-800 font-semibold text-sm transition-colors"
                  >
                    {t(siteContent.hero.secondaryCta)}
                  </button>
                </div>
              </div>

              {/* Right Column: Layered Vibrant Gradient Stage + Sun + QA Card */}
              <div className="lg:col-span-6">
                <div className="relative rounded-3xl p-3 sm:p-4 bg-gradient-to-br from-red-500 via-rose-500 to-indigo-600 shadow-2xl shadow-rose-500/20">
                  {/* Main Photo featuring Sun */}
                  <div className="relative rounded-2xl overflow-hidden bg-white/20 shadow-inner">
                    <img
                      src="/images/hero-sun.jpg"
                      alt="XO Develop Smart Systems & Solar Solutions"
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </div>

                  {/* Overlapping Elevated UI Telemetry Card */}
                  <div className="mt-3 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-lg border border-white/60">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {t(siteContent.hero.liveCard.title)}
                        </div>
                        <div className="text-sm text-slate-500">
                          {t(siteContent.hero.liveCard.subtitle)}
                        </div>
                      </div>
                    </div>

                    <ul className="mt-2.5 space-y-1.5">
                      {siteContent.hero.liveCard.checks[lang].map((chk, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0" />
                          <span>{chk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Bar */}
            <div className="mt-14 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                {t(siteContent.hero.trustStripLabel)}
              </span>
              <div className="flex flex-wrap gap-2">
                {siteContent.hero.trustChips.map((chip, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200/80 text-sm font-medium text-slate-600"
                  >
                    {t(chip)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. What We Build (Division-Separated Rich Service Cards) */}
        <section id="services" className="scroll-mt-24 py-16 lg:py-24 bg-slate-50/70 border-y border-slate-200/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-slate-500 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-red-600 to-rose-400" />
                  {t(siteContent.servicesSection.eyebrow)}
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                  <span className="text-slate-950">{t(siteContent.servicesSection.titleDark)} </span>
                  <span className="text-slate-400">{t(siteContent.servicesSection.titleMuted)}</span>
                </h2>
              </div>

              {/* Division Switcher */}
              <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs self-start">
                {siteContent.servicesSection.divisionTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setActiveDivision(tab.id as "energy" | "digital" | "all")
                    }
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      activeDivision === tab.id
                        ? "bg-red-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {t(tab.label)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {visibleServices.map((service) => {
                const isCrimson = service.theme === "crimson";
                const isSoftBlue = service.theme === "slate";
                const isDark = isCrimson;

                const cardClasses = isCrimson
                  ? "bg-gradient-to-br from-red-600 via-rose-600 to-indigo-600 text-white border-transparent shadow-lg shadow-rose-500/15"
                  : isSoftBlue
                  ? "bg-gradient-to-br from-sky-50 via-indigo-50/70 to-white text-slate-900 border-indigo-100"
                  : service.theme === "rose"
                  ? "bg-gradient-to-br from-white via-rose-50/50 to-orange-50/40 text-slate-900 border-rose-100"
                  : "bg-gradient-to-br from-white to-slate-50/70 text-slate-900 border-slate-200/80";

                return (
                  <div
                    key={service.id}
                    className={`rounded-3xl border p-6 sm:p-8 lg:p-10 shadow-sm hover:shadow-xl transition-all ${cardClasses}`}
                  >
                    <div className="grid lg:grid-cols-12 gap-8 items-center">
                      {/* Left Content */}
                      <div className="lg:col-span-7 space-y-5">
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold tracking-wider ${
                              isDark
                                ? "bg-white/15 text-white border border-white/20"
                                : "bg-red-50 text-red-600 border border-red-100"
                            }`}
                          >
                            <ServiceIcon icon={service.icon} className="w-3.5 h-3.5" />
                            {t(service.tag)}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                            {t(service.title)}
                          </h3>
                          <p
                            className={`mt-3 text-sm sm:text-base leading-relaxed ${
                              isDark ? "text-slate-200" : "text-slate-600"
                            }`}
                          >
                            {t(service.summary)}
                          </p>
                        </div>

                        {/* Capability Pills */}
                        <div className="flex flex-wrap gap-2">
                          {service.pills[lang].map((pill, i) => (
                            <span
                              key={i}
                              className={`px-3 py-1 rounded-full text-sm font-medium ${
                                isDark
                                  ? "bg-white/10 text-white border border-white/15"
                                  : "bg-slate-100 text-slate-700 border border-slate-200/70"
                              }`}
                            >
                              {pill}
                            </span>
                          ))}
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => setSelectedService(service)}
                            className={`inline-flex items-center gap-2 text-sm font-semibold group ${
                              isDark
                                ? "text-white hover:text-rose-200"
                                : "text-red-600 hover:text-red-700"
                            }`}
                          >
                            <span>— {t(siteContent.servicesSection.viewDetails)}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </div>

                      {/* Right Visual + Mini Metric Overlay */}
                      <div className="lg:col-span-5">
                        <div
                          onClick={() => setSelectedService(service)}
                          className="cursor-pointer relative rounded-2xl overflow-hidden shadow-lg group bg-white/80"
                        >
                          <img
                            src={service.image}
                            alt={t(service.title)}
                            className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute bottom-3 right-3 px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur shadow-md text-slate-900">
                            <div className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                              {t(service.metricLabel)}
                            </div>
                            <div className="text-lg font-bold text-red-600 leading-tight">
                              {service.metricValue}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Vibrant Gradient Interactive Workflow Stage (Framo "Agent at Work" style) */}
        <section id="workflow" className="scroll-mt-24 py-16 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-gradient-to-br from-indigo-700 via-rose-600 to-red-600 text-white p-6 sm:p-10 lg:p-12 shadow-2xl shadow-rose-500/20 border border-white/15">
              {/* Top Row: Heading + Segmented Tabs */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
                <div className="space-y-3 max-w-xl">
                  <div className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-rose-100">
                    <span className="w-2.5 h-2.5 rounded-full bg-white" />
                    {t(siteContent.workflowSection.eyebrow)}
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                    <span className="text-white">{t(siteContent.workflowSection.titleDark)} </span>
                    <span className="text-rose-100/80">{t(siteContent.workflowSection.titleMuted)}</span>
                  </h2>
                </div>

                {/* Glassmorphic Segmented Tab Pill */}
                <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 self-start">
                  {siteContent.workflowSection.tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setActiveWorkflowTab(tab.id as "web" | "solar" | "electrical")
                      }
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                        activeWorkflowTab === tab.id
                          ? "bg-white text-slate-950 shadow"
                          : "text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {t(tab.label)}
                    </button>
                  ))}
                </div>
              </div>

              {/* 5-Step Connected Pipeline */}
              <div className="py-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {currentWorkflow.steps[lang].map((step, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl p-4 border backdrop-blur-sm transition-all ${
                      idx === 3
                        ? "bg-white/25 border-white/50 shadow-lg"
                        : "bg-white/10 border-white/20 hover:bg-white/15"
                    }`}
                  >
                    <div className="text-sm font-bold text-rose-100 mb-1.5">
                      {step.title}
                    </div>
                    <div className="text-sm text-white/95 leading-snug">
                      {step.desc}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="pt-6 border-t border-white/15 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {currentWorkflow.telemetry.map((item, idx) => (
                    <div key={idx}>
                      <div className="text-sm font-semibold tracking-wider uppercase text-rose-100/80">
                        {t(item.label)}
                      </div>
                      <div className="text-2xl font-bold text-white mt-1 tabular-nums">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
                {"telemetryNote" in currentWorkflow && currentWorkflow.telemetryNote && (
                  <p className="text-sm text-rose-100/85 leading-relaxed">
                    {t(currentWorkflow.telemetryNote)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Bento Metrics Grid with Interactive Before / After Toggle */}
        <section className="py-16 lg:py-24 bg-slate-50/70 border-y border-slate-200/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-slate-500 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                  {t(siteContent.bentoSection.eyebrow)}
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                  <span className="text-slate-950">{t(siteContent.bentoSection.titleDark)} </span>
                  <span className="text-slate-400">{t(siteContent.bentoSection.titleMuted)}</span>
                </h2>
              </div>

              {/* Division Switcher + Interactive Before / After Toggle */}
              <div className="flex flex-wrap items-center gap-3 self-start">
                <div className="inline-flex bg-white p-1 rounded-full border border-slate-200 shadow-xs">
                  <button
                    type="button"
                    onClick={() => setImpactDivision("energy")}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      impactDivision === "energy"
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {lang === "th" ? "⚡ โซลาร์ & ไฟฟ้า" : "⚡ Solar & Electrical"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setImpactDivision("digital")}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      impactDivision === "digital"
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {lang === "th" ? "🌐 เว็บ & ดิจิทัล" : "🌐 Web & Digital"}
                  </button>
                </div>

                <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-xs">
                  <span
                    className={`text-sm font-semibold ${
                      !isAfterMode ? "text-slate-900" : "text-slate-400"
                    }`}
                  >
                    {t(siteContent.bentoSection.beforeLabel)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAfterMode(!isAfterMode)}
                    aria-label="Toggle Before and After"
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      isAfterMode ? "bg-red-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        isAfterMode ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <span
                    className={`text-sm font-semibold ${
                      isAfterMode ? "text-red-600" : "text-slate-400"
                    }`}
                  >
                    {t(siteContent.bentoSection.afterLabel)}
                  </span>
                </div>
              </div>
            </div>

            {/* Featured Division Visual (switches with impactDivision) */}
            <div className="mb-8 relative rounded-3xl overflow-hidden shadow-lg bg-white">
              <img
                src={
                  impactDivision === "energy"
                    ? "/images/impact-solar-iot.jpg"
                    : "/images/service-web.jpg"
                }
                alt={
                  impactDivision === "energy"
                    ? "Eastern Thailand Smart Orchard Solar & IoT Village"
                    : "Modern Resort & Business Web Systems"
                }
                className="w-full h-56 sm:h-72 lg:h-80 object-cover object-center transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <div className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-sm font-semibold shadow-sm">
                  {impactDivision === "energy"
                    ? lang === "th"
                      ? "พลังงานโซลาร์เซลล์ & IoT เพื่อชุมชนชาวสวนภาคตะวันออก"
                      : "Solar Energy & Smart IoT for Eastern Orchard Communities"
                    : lang === "th"
                    ? "เว็บไซต์ธุรกิจ รีสอร์ท และระบบดิจิทัลที่โหลดไวและปลอดภัย"
                    : "Fast, Secure Resort Websites & Digital Business Systems"}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleImpactCards.map((card, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between min-h-[190px] shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="text-sm font-semibold text-slate-500">
                    {t(card.label)}
                  </div>
                  <div
                    className={`text-4xl font-bold tracking-tight my-3 tabular-nums transition-colors ${
                      isAfterMode ? "text-slate-950" : "text-slate-400"
                    }`}
                  >
                    {isAfterMode ? card.after : card.before}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(card.note)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Expandable Horizontal Accordion Case Studies */}
        <section id="showcase" className="scroll-mt-24 py-16 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <div className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-slate-500 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                {t(siteContent.showcaseSection.eyebrow)}
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                <span className="text-slate-950">{t(siteContent.showcaseSection.titleDark)} </span>
                <span className="text-slate-400">{t(siteContent.showcaseSection.titleMuted)}</span>
              </h2>
            </div>

            {/* Desktop Horizontal Accordion + Mobile Stack */}
            <div className="flex flex-col lg:flex-row gap-4 lg:h-[420px]">
              {siteContent.showcaseSection.items.map((project, idx) => {
                const isActive = idx === activeCaseIndex;
                return (
                  <div
                    key={project.id}
                    onClick={() => setActiveCaseIndex(idx)}
                    className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 shadow-md ${
                      isActive
                        ? "lg:flex-[2.6] min-h-[340px]"
                        : "lg:flex-[1] min-h-[120px] lg:min-h-0"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={t(project.title)}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div
                      className={`absolute inset-0 transition-opacity ${
                        isActive
                          ? "bg-gradient-to-t from-slate-900/85 via-slate-900/40 to-transparent"
                          : "bg-indigo-950/50 hover:bg-indigo-950/40"
                      }`}
                    />

                    <div className="relative h-full p-6 flex flex-col justify-between text-white">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-semibold whitespace-nowrap">
                          {t(project.tag)}
                        </span>
                        {!isActive && (
                          <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-center shrink-0">
                            <Plus className="w-4 h-4" />
                          </span>
                        )}
                      </div>

                      {isActive ? (
                        <div className="space-y-3 max-w-lg">
                          <div className="flex items-baseline gap-3">
                            <span className="text-4xl font-bold text-rose-400">
                              {project.metric}
                            </span>
                            <span className="text-sm text-slate-300">
                              {t(project.metricSub)}
                            </span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                            {t(project.title)}
                          </h3>
                          <p className="text-sm text-slate-200 leading-relaxed">
                            {t(project.description)}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                            }}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-rose-300 pt-1"
                          >
                            <span>
                              — {lang === "th" ? "ดูรายละเอียดผลงาน" : "Read Case Details"}
                            </span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <div className="text-xl font-bold text-rose-300 mb-1">
                            {project.metric}
                          </div>
                          <h3 className="text-sm font-bold leading-snug line-clamp-2">
                            {t(project.title)}
                          </h3>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5.5 Duriland.com Featured Case Study Story Deck (part of Showcase) */}
        <section id="duriland-story" className="relative scroll-mt-24 pt-28 sm:pt-32 lg:pt-36 pb-14 lg:pb-20 my-6">
          {/* Background Image Layer (50% height band at top, isolated so position:sticky keeps working) */}
          <div className="absolute inset-x-0 top-0 h-[50%] overflow-hidden pointer-events-none">
            <img
              src="/images/landing_home.jpeg"
              alt="Duriland Orchard Background"
              className="w-full h-full object-cover object-[68%_0%] opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-transparent via-10% to-white" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/20 to-transparent" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Story Heading with Floating Nong Mon Mascot */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5 rounded-3xl bg-white/95 backdrop-blur-md p-6 sm:p-7 border border-white/80 shadow-lg">
              <div className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                {t(siteContent.durilandSection.eyebrow)}
              </div>

              <div className="flex justify-center py-2">
                <img
                  src="/images/nong-mon-mascot.jpg"
                  alt="น้องหมอน Duriland Mascot"
                  className="w-36 h-36 sm:w-44 sm:h-44 object-contain animate-float mix-blend-multiply"
                />
              </div>

              <p className="font-bold text-slate-900 text-base sm:text-lg leading-relaxed">
                {t(siteContent.durilandSection.description)}
              </p>

              <div className="hidden lg:block pt-3 space-y-2 border-t border-slate-200/80">
                {siteContent.durilandSection.cards.map((c) => (
                  <div key={c.chapter} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <span className="font-bold text-emerald-600">{c.chapter}</span>
                    <span className="truncate">{t(c.title)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sticky Stack Deck Container */}
            <div className="lg:col-span-8 relative space-y-10 pb-16">
              {siteContent.durilandSection.cards.map((card, idx) => {
                const topOffset = 104 + idx * 44;
                const isCrimson = card.theme === "crimson";
                const cardStyle =
                  card.theme === "emerald"
                    ? "bg-gradient-to-br from-emerald-50 via-teal-50 to-white border-emerald-200 text-slate-900"
                    : isCrimson
                    ? "bg-gradient-to-br from-red-600 via-rose-600 to-indigo-600 border-transparent text-white"
                    : card.theme === "indigo"
                    ? "bg-gradient-to-br from-indigo-50 via-sky-50 to-white border-indigo-200 text-slate-900"
                    : "bg-white border-slate-200 text-slate-900";

                return (
                  <div
                    key={card.chapter}
                    style={{ top: `${topOffset}px`, zIndex: 10 + idx }}
                    className={`lg:sticky lg:min-h-[290px] flex flex-col justify-between rounded-3xl border pt-4 px-6 pb-6 sm:pt-5 sm:px-8 sm:pb-8 shadow-xl ${cardStyle}`}
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-bold tracking-wider ${
                            isCrimson
                              ? "bg-white/15 text-white border border-white/20"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {t(card.tag)}
                        </span>
                        <span
                          className={`text-sm font-bold ${
                            isCrimson ? "text-rose-100" : "text-emerald-600"
                          }`}
                        >
                          {card.mockStatValue}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                        {t(card.title)}
                      </h3>

                      <p
                        className={`text-sm sm:text-base leading-relaxed ${
                          isCrimson ? "text-rose-50/95" : "text-slate-600"
                        }`}
                      >
                        {t(card.story)}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {card.pills[lang].map((pill, pIdx) => (
                          <span
                            key={pIdx}
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              isCrimson
                                ? "bg-white/15 text-white border border-white/20"
                                : "bg-white text-slate-700 border border-slate-200/80"
                            }`}
                          >
                            {pill}
                          </span>
                        ))}
                      </div>

                      <div
                        className={`pt-4 border-t flex items-center justify-between text-sm ${
                          isCrimson
                            ? "border-white/20 text-rose-100"
                            : "border-slate-200/70 text-slate-500"
                        }`}
                      >
                        <span>
                          {t(card.mockStatLabel)} · {lang === "th" ? "บทที่" : "Chapter"} {card.chapter}/04
                        </span>
                        {card.chapter === "04" && (
                          <a
                            href="https://duriland.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-red-600 hover:text-red-700"
                          >
                            {t(siteContent.durilandSection.visitCta)}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Trust & Security Crosshair Grid */}
        <section id="why-us" className="scroll-mt-24 py-16 lg:py-24 bg-slate-50/70 border-y border-slate-200/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-slate-500 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                  {t(siteContent.trustSection.eyebrow)}
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
                  <span className="text-slate-950">{t(siteContent.trustSection.titleDark)} </span>
                  <span className="text-slate-400">{t(siteContent.trustSection.titleMuted)}</span>
                </h2>
              </div>

              <div className="flex flex-col items-start md:items-end gap-3">
                <div className="inline-flex bg-white p-1 rounded-full border border-slate-200 shadow-xs">
                  <button
                    type="button"
                    onClick={() => setTrustDivision("energy")}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      trustDivision === "energy"
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {lang === "th" ? "⚡ โซลาร์ & ไฟฟ้า" : "⚡ Solar & Electrical"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrustDivision("digital")}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all ${
                      trustDivision === "digital"
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {lang === "th" ? "🌐 เว็บ & ดิจิทัล" : "🌐 Web & Digital"}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {visibleTrustChips.map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded-full bg-white border border-slate-200 text-sm font-semibold text-slate-700"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 border border-slate-200 bg-white rounded-3xl overflow-hidden">
              {visibleTrustItems.map((item) => (
                <div
                  key={item.index}
                  className="relative p-7 border-b border-r border-slate-200/80 last:border-b-0"
                >
                  <span className="text-sm font-bold text-red-600 tracking-wider">
                    {item.index}
                  </span>
                  <h3 className="text-base font-bold text-slate-950 mt-3 mb-2">
                    {t(item.title)}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(item.desc)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ + Direct Consultation Card */}
        <section id="faq" className="scroll-mt-24 py-16 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-slate-500 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                  {t(siteContent.faqSection.eyebrow)}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  <span className="text-slate-950">{t(siteContent.faqSection.titleDark)} </span>
                  <span className="text-slate-400">{t(siteContent.faqSection.titleMuted)}</span>
                </h2>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 space-y-4">
                <h3 className="text-base font-bold text-slate-900">
                  {t(siteContent.faqSection.cardTitle)}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(siteContent.faqSection.cardDesc)}
                </p>
                <a
                  href="tel:0926971441"
                  className="block w-full py-2.5 text-center rounded-full border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-semibold text-sm transition-colors"
                >
                  {t(siteContent.nav.cta)}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {siteContent.faqSection.items.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="text-sm font-bold text-slate-400">
                          {item.id}
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-slate-900">
                          {t(item.q)}
                        </span>
                      </div>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-red-600 text-white"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 pl-12 text-sm text-slate-600 leading-relaxed">
                        {t(item.a)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Contact Section (Full-Bleed Google Map Background) */}
        <section id="contact" className="relative scroll-mt-24 py-16 lg:py-24 px-4 sm:px-6 overflow-hidden bg-slate-100">
          {/* Live Full-Bleed Google Map Background */}
          <iframe
            title="XO Develop Location Map"
            src={`https://maps.google.com/maps?q=12.25555,102.564336&hl=${lang}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-y-0 -left-[20%] w-[120%] h-full border-0 pointer-events-none"
          />

          <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            <div className="relative z-10 lg:col-span-5 space-y-6 rounded-3xl bg-white/80 backdrop-blur-sm text-slate-900 p-6 sm:p-8 shadow-xl border border-white/80">
              <div>
                <div className="inline-flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-red-600 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                  {t(siteContent.contactSection.eyebrow)}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                  <span className="text-slate-950">{t(siteContent.contactSection.titleDark)} </span>
                  <span className="text-slate-500">{t(siteContent.contactSection.titleMuted)}</span>
                </h2>
                <p className="text-slate-700 mt-3 text-sm sm:text-base leading-relaxed">
                  {t(siteContent.contactSection.description)}
                </p>
              </div>

              <div className="space-y-3.5 pt-2 text-sm text-slate-800">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <a
                    href={siteContent.brand.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex flex-col gap-0.5"
                  >
                    <span>{t(siteContent.brand.location)}</span>
                    <span className="text-red-600 inline-flex items-center gap-1.5 font-semibold">
                      {lang === "th" ? "เปิดแผนที่ Google Maps" : "Open in Google Maps"}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-red-600 shrink-0" />
                  <a href="tel:0926971441" className="hover:underline font-medium">
                    {siteContent.brand.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-red-600 shrink-0" />
                  <span className="font-medium">LINE: {siteContent.brand.lineId}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-red-600 shrink-0" />
                  <a
                    href={`mailto:${siteContent.brand.email}`}
                    className="hover:underline font-medium"
                  >
                    {siteContent.brand.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="relative z-10 lg:col-span-7">
              <div className="rounded-3xl bg-white/95 backdrop-blur-md text-slate-900 p-6 sm:p-8 shadow-2xl">
                <div className="mb-5 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium">
                  {t(siteContent.contactSection.mockupBadge)}
                </div>

                {formSubmitted ? (
                  <div className="py-10 text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                    <h3 className="text-lg font-bold text-slate-900">
                      {t(siteContent.contactSection.form.successTitle)}
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      {t(siteContent.contactSection.form.successBody)}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormName("");
                        setFormContact("");
                        setFormMessage("");
                      }}
                      className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
                    >
                      {t(siteContent.contactSection.form.sendAnother)}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                          {t(siteContent.contactSection.form.name)}
                        </label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder={t(siteContent.contactSection.form.namePlaceholder)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                          {t(siteContent.contactSection.form.contact)}
                        </label>
                        <input
                          type="text"
                          required
                          value={formContact}
                          onChange={(e) => setFormContact(e.target.value)}
                          placeholder={t(siteContent.contactSection.form.contactPlaceholder)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        {t(siteContent.contactSection.form.service)}
                      </label>
                      <select
                        value={formService}
                        onChange={(e) => setFormService(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 focus:bg-white"
                      >
                        {siteContent.servicesSection.items.map((item) => (
                          <option key={item.id} value={item.id}>
                            {t(item.title)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        {t(siteContent.contactSection.form.message)}
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        placeholder={t(siteContent.contactSection.form.messagePlaceholder)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 focus:bg-white"
                      />
                    </div>

                    <a
                      href="tel:0926971441"
                      className="w-full py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-colors shadow-md shadow-red-600/20 inline-flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      {t(siteContent.contactSection.form.submit)}
                    </a>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Contained Rounded Footer Card (Framo-inspired) */}
      <footer className="bg-white py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-br from-white via-rose-50/40 to-indigo-50/60 border border-slate-200/80 p-8 sm:p-10 space-y-8">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-4">
              <img
                src={siteContent.brand.logo}
                alt={siteContent.brand.name}
                className="h-14 w-auto object-contain"
              />
              <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
                {t(siteContent.footer.summary)}
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <div className="font-bold text-slate-900">
                {t(siteContent.footer.quickLinks)}
              </div>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <a href="#home" className="hover:text-red-600">
                    {t(siteContent.nav.home)}
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-red-600">
                    {t(siteContent.nav.services)}
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="hover:text-red-600">
                    {t(siteContent.nav.workflow)}
                  </a>
                </li>
                <li>
                  <a href="#showcase" className="hover:text-red-600">
                    {t(siteContent.nav.showcase)}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <div className="font-bold text-slate-900">
                {t(siteContent.footer.contactTitle)}
              </div>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <a
                    href={siteContent.brand.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-600 inline-flex items-center gap-1"
                  >
                    <span>{t(siteContent.brand.location)}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteContent.brand.email}`}
                    className="hover:text-red-600"
                  >
                    {siteContent.brand.email}
                  </a>
                </li>
                <li>
                  <a href="tel:0926971441" className="hover:text-red-600">
                    {siteContent.brand.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Pill Status Bar */}
          <div className="rounded-full bg-white border border-slate-200 px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2 font-semibold text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>{t(siteContent.footer.statusText)}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-500">
              <span>{t(siteContent.footer.copyright)}</span>
              <a
                href="#home"
                aria-label="Back to top"
                className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 bg-slate-100">
              <img
                src={selectedService.image}
                alt={t(selectedService.title)}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-slate-700 hover:bg-white shadow"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="text-sm font-bold text-red-600">
                  {t(selectedService.subtitle)}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  {t(selectedService.title)}
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  {t(selectedService.summary)}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  {lang === "th" ? "ขอบเขตงานและสิ่งที่ได้รับ" : "Deliverables"}
                </div>
                <ul className="space-y-2">
                  {selectedService.deliverables[lang].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">
                  {lang === "th" ? "เหมาะสำหรับ: " : "Ideal for: "}
                </span>
                {t(selectedService.idealFor)}
              </div>

              <button
                type="button"
                onClick={() => handleInquireService(selectedService.id)}
                className="w-full py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-colors"
              >
                {lang === "th" ? "สอบถามบริการนี้" : "Inquire About This Service"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-100">
              <img
                src={selectedProject.image}
                alt={t(selectedProject.title)}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-slate-700 hover:bg-white shadow"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-semibold mb-2">
                  {t(selectedProject.tag)}
                </span>
                <h3 className="text-xl font-bold text-slate-900">
                  {t(selectedProject.title)}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {t(selectedProject.description)}
                </p>
              </div>

              <ul className="space-y-2 pt-1">
                {selectedProject.highlights[lang].map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700 pt-1"
                >
                  <span>{lang === "th" ? "เปิดดูเว็บไซต์" : "Visit Website"}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

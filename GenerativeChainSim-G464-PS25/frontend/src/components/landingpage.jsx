import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Clean, ultra-smooth vertical scroll landing page for Sim-to-Dec Platform
// Main bg: White, accents: Green (#8cff7a), Dark Green (#00693e), minor blacks for depth

export default function LandingPage() {
  const primary = "#8cff7a";
  const dark = "#00693e";

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased overflow-x-hidden">

      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between sticky top-0 backdrop-blur-sm bg-white/50 z-30">
        <div className="font-bold text-lg">Sim-to-Dec Platform</div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#vision" className="hover:text-green-600 transition">Vision</a>
          <a href="#engine" className="hover:text-green-600 transition">Engine</a>
          <a href="#demo" className="hover:text-green-600 transition">Demo</a>
          <a href="#testimonials" className="hover:text-green-600 transition">Testimonials</a>
          <a href="#contact" className="px-5 py-2 rounded-full font-semibold" style={{ background: `linear-gradient(90deg, ${primary}, ${dark})`, color: '#042914' }}>Try Simulator</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="max-w-7xl mx-auto px-6 py-32 flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <h1 className="text-5xl font-extrabold leading-tight">
            AI-Driven Logistics. <span style={{ background: `linear-gradient(90deg, ${primary}, ${dark})`, WebkitBackgroundClip: 'text', color: 'transparent' }}>Sustainable Decisions.</span>
            <br /> Real-Time Resilience.
          </h1>
          <p className="mt-6 text-gray-600">Convert simulation outcomes into ranked, carbon-aware decisions. Optimize cost, minimize delays, and strengthen resilience from a single intelligent control center.</p>
          <div className="mt-8 flex gap-4">
            {/* Scroll to CTA section */}
            <a href="#contact" className="px-6 py-3 rounded-full font-semibold shadow" style={{ background: `linear-gradient(90deg, ${primary}, ${dark})`, color: '#042914' }}>
              Try the Simulator
            </a>
            <a href="#vision" className="px-4 py-3 rounded-full border border-gray-300 text-sm text-gray-700">View Vision</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="w-full md:w-1/2"
        >
          <div className="rounded-3xl p-6 shadow-2xl border border-gray-100 bg-white">
            <div className="w-full h-64 rounded-lg bg-green-50 flex items-center justify-center text-green-700 font-semibold">Simulation Preview</div>
          </div>
        </motion.div>
      </header>

      {/* VISION */}
      <section id="vision" className="max-w-7xl mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold">Project Summary — Sim-to-Dec Sustainability & Resilience</h2>
          <p className="mt-4 text-gray-600">AI-driven logistics decision-making: optimize delivery modes & costs, minimize delay risk, reduce carbon footprint, and improve resilience during disruptions.</p>
        </motion.div>
      </section>

      {/* ENGINE */}
      <section id="engine" className="max-w-7xl mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="grid md:grid-cols-3 gap-8">
          <EngineCard title="Predictive Simulation" desc="Predicts ETA, Risk, Profit & CO₂" />
          <EngineCard title="Decision Scoring" desc="Score = α×OnTime + β×Profit − γ×CO₂" />
          <EngineCard title="Resilience Engine" desc="Dynamic re-planning & alerts" />
        </motion.div>
      </section>

      {/* DEMO */}
      <section id="demo" className="max-w-7xl mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="rounded-xl p-6 bg-white border border-gray-100 shadow-lg">
          <h3 className="text-xl font-semibold">Interactive Demo</h3>
          <p className="mt-2 text-gray-600">Run a quick simulation and compare delivery modes & CO₂ tradeoffs.</p>
          <div className="mt-4 flex gap-4">
            <input type="number" defaultValue={120} className="px-4 py-3 border rounded-lg w-48" />
            <button className="px-6 py-3 rounded-full font-medium shadow" style={{ background: `linear-gradient(90deg, ${primary}, ${dark})`, color: '#042914' }}>Run Simulation</button>
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6 py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h3 className="text-3xl font-bold">What Our Users Say</h3>
          <p className="mt-2 text-gray-600">Operators and sustainability teams trust Sim-to-Dec to make smarter, greener decisions.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="grid md:grid-cols-3 gap-8">
          <Testimonial quote="Reduced delays by 30% in 3 months." name="Operations Director, EcoShip Logistics" />
          <Testimonial quote="AI that thinks beyond profit and reduces emissions." name="Sustainability Officer, TransLogix" />
          <Testimonial quote="Exec dashboards run smoother and alerts are reliable." name="CTO, MoveSmart" />
        </motion.div>
      </section>

      {/* CTA */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="rounded-2xl p-12" style={{ background: `linear-gradient(90deg, ${dark}, ${primary})`, color: '#eafff0' }}>
          <h4 className="text-2xl font-bold">Get Early Access</h4>
          <p className="mt-2 text-white/90">Start optimizing your logistics and sustainability today.</p>
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <Link to="/signup">
              <button className="px-6 py-3 rounded-full font-semibold shadow" style={{ background: 'rgba(255,255,255,0.08)', color: '#eafff0' }}>Sign Up</button>
            </Link>
            <Link to="/login">
              <button className="px-6 py-3 rounded-full font-semibold shadow" style={{ background: 'rgba(255,255,255,0.08)', color: '#eafff0' }}>Login</button>
            </Link>
            <button className="px-5 py-3 rounded-full border border-white/30 text-white/90">Contact Us</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-6 py-10 border-t border-gray-100 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Sim-to-Dec Platform — All rights reserved.
      </footer>
    </div>
  );
}

function EngineCard({ title, desc }) {
  return (
    <div className="p-6 rounded-xl border border-gray-100 shadow-sm bg-white text-center">
      <div className="font-semibold text-lg">{title}</div>
      <div className="mt-2 text-sm text-gray-600">{desc}</div>
    </div>
  );
}

function Testimonial({ quote, name }) {
  return (
    <blockquote className="p-6 rounded-xl bg-white border border-gray-100 shadow-sm">
      <p className="text-gray-700">“{quote}”</p>
      <div className="mt-4 text-xs text-gray-500">— {name}</div>
    </blockquote>
  );
}

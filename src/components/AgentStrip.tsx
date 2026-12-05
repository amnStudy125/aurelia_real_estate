import { Mail, Phone, Award, MessageSquare } from 'lucide-react';
import { AGENTS } from '../data/listings';
import { Agent } from '../types';

interface AgentStripProps {
  onContactAgent: (agent: Agent) => void;
}

export default function AgentStrip({ onContactAgent }: AgentStripProps) {
  return (
    <section id="agent-advisors" className="theme-bg-page border-t py-24 px-6 md:px-12 relative" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 border rounded-sm mb-4" style={{ borderColor: 'var(--brass-border-alpha)', backgroundColor: 'var(--bg-surface-alt)' }}>
            <Award className="w-3.5 h-3.5 text-brass-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-brass-400 font-bold">
              Advisers Registry
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl theme-text-heading font-light tracking-tight">
            Our Principal <span className="italic text-brass-200">Prestige Advisers</span>
          </h2>
          <p className="mt-4 font-sans theme-text-muted max-w-xl mx-auto text-xs md:text-sm tracking-wide leading-relaxed">
            With unparalleled market discretion and over fifty years of combined transactional excellence, our partners guide your residential decisions safely.
          </p>
        </div>

        {/* Agents Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {AGENTS.map((agent) => (
            <div
              key={agent.id}
              id={`agent-advisor-card-${agent.id}`}
              className="group flex flex-col theme-bg-card border theme-border hover:border-brass-600/40 rounded-sm overflow-hidden transition-all duration-500 theme-shadow-card hover:theme-shadow-elevated"
            >
              {/* Agent Portrait Image */}
              <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                <img
                  src={agent.image}
                  alt={agent.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
                
                {/* Visual Glassmorphic Border */}
                <div className="absolute inset-4 border border-brass-500/20 rounded-xs scale-98 group-hover:scale-100 transition-all duration-500" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />

                {/* Corner details */}
                <div className="absolute top-6 right-6">
                  <span className="block font-mono text-[8px] uppercase tracking-widest text-brass-300 font-semibold px-2 py-1 bg-neutral-950/90 border border-brass-600/20 backdrop-blur">
                    {agent.experience.split(' ')[2]} Yrs EXP
                  </span>
                </div>

                {/* Text Content Overlay on Bottom */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 z-10">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-brass-400 block mb-1">
                    {agent.title}
                  </span>
                  <h3 className="font-serif text-2xl text-stone-100 tracking-tight font-medium">
                    {agent.name}
                  </h3>
                </div>
              </div>

              {/* Informational Bio Panel */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <p className="theme-text-muted text-xs md:text-sm leading-relaxed tracking-wider font-light">
                  {agent.bio}
                </p>

                {/* Interactive contact linkages */}
                <div className="mt-8 pt-6 border-t theme-border flex flex-col gap-3">
                  <a
                    href={`tel:${agent.phone.replace(/\s+/g, '')}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-3 theme-text-secondary hover:text-brass-300 transition-colors text-xs font-mono"
                  >
                    <div className="p-1.5 border theme-border rounded" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                      <Phone className="w-3.5 h-3.5 theme-text-faint" />
                    </div>
                    {agent.phone}
                  </a>

                  <a
                    href={`mailto:${agent.email}`}
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-3 theme-text-secondary hover:text-brass-300 transition-colors text-xs font-mono"
                  >
                    <div className="p-1.5 border theme-border rounded" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                      <Mail className="w-3.5 h-3.5 theme-text-faint" />
                    </div>
                    {agent.email}
                  </a>

                  <button
                    id={`contact-broker-${agent.id}`}
                    onClick={() => onContactAgent(agent)}
                    className="mt-4 w-full py-3 border border-brass-500/30 hover:border-brass-400 text-brass-300 hover:text-neutral-950 hover:bg-brass-400/90 font-mono text-[10px] tracking-widest uppercase transition-all duration-300 rounded-sm cursor-pointer focus:outline-none flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                    Secure Inquire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

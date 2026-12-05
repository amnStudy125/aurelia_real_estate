import { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/listings';

export default function VendorQuotes() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? TESTIMONIALS.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === TESTIMONIALS.length - 1 ? 0 : prevIdx + 1));
  };

  const testimonial = TESTIMONIALS[currentIndex];

  return (
    <section id="vendor-testimonials" className="theme-bg-page border-t py-24 px-6 md:px-12 relative overflow-hidden" style={{ borderColor: 'var(--border-subtle)' }}>
      {/* Decorative large background text or quote mark */}
      <div className="absolute -top-12 -left-12 opacity-[0.03] select-none pointer-events-none theme-text-heading z-0">
        <Quote className="w-96 h-96" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 border rounded-sm mb-4" style={{ borderColor: 'var(--brass-border-alpha)', backgroundColor: 'var(--bg-surface-alt)' }}>
            <MessageCircle className="w-3.5 h-3.5 text-brass-400" />
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-brass-400 font-bold">
              Vendor Statements
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl theme-text-heading font-light tracking-tight">
            Distinguished <span className="italic text-brass-200">Endorsements</span>
          </h2>
        </div>

        {/* Dynamic quote view panel */}
        <div className="min-h-[250px] flex flex-col justify-center items-center text-center px-4 md:px-8">
          {/* Giant Quote Icon */}
          <div className="text-brass-400/80 mb-6">
            <Quote className="w-10 h-10 mx-auto transform flip-x" />
          </div>

          <blockquote className="font-serif text-lg md:text-2xl theme-text-heading tracking-wide leading-relaxed font-light italic max-w-3xl">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>

          <div className="h-[1px] w-12 bg-brass-400/30 my-6" />

          {/* Author descriptor */}
          <cite className="not-italic block">
            <span className="block font-sans text-sm md:text-base theme-text-secondary font-semibold tracking-wide">
              {testimonial.author}
            </span>
            <span className="block font-mono text-[9px] uppercase tracking-[0.25em] text-brass-400 mt-1">
              {testimonial.role} &nbsp;|&nbsp; {testimonial.property}
            </span>
          </cite>
        </div>

        {/* Carousel pagination and controls */}
        <div className="flex items-center justify-between mt-12 max-w-xs mx-auto">
          <button
            onClick={prev}
            className="p-3 border theme-border hover:border-brass-500 rounded text-brass-400 hover:text-brass-300 transition-colors cursor-pointer focus:outline-none"
            style={{ backgroundColor: 'var(--bg-surface-alt)' }}
            aria-label="Previous quote"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Discrete progress dots */}
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={_.id}
                onClick={() => setCurrentIndex(i)}
                className={`h-1 rounded-full transition-all duration-350 cursor-pointer focus:outline-none ${
                  i === currentIndex ? 'w-8 bg-brass-400' : 'w-2'
                }`}
                style={i !== currentIndex ? { backgroundColor: 'var(--border-primary)' } : undefined}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 border theme-border hover:border-brass-500 rounded text-brass-400 hover:text-brass-300 transition-colors cursor-pointer focus:outline-none"
            style={{ backgroundColor: 'var(--bg-surface-alt)' }}
            aria-label="Next quote"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

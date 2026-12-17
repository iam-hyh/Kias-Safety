import React, { useState } from 'react';
import { INSIGHTS, type PageRoute } from '../data/kiasData';
import { RevealBlock, TextReveal } from '../components/Reveal';
import { InsightImage } from '../components/InsightImage';

interface InsightsPageProps {
  onNavigate: (path: PageRoute, hash?: string, servicePreselect?: string) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Lifting Equipment', 'Scaffolding', 'Construction Safety'];

  const filtered =
    selectedCategory === 'All'
      ? INSIGHTS
      : INSIGHTS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <section className="bg-[#101C2C] text-white pt-36 pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <p
            className="text-sm text-[#A9B3BE] mb-5 animate-hero-rise"
            style={{ animationDelay: '30ms' }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white transition-colors"
            >
              Home
            </a>{' '}
            / Insights
          </p>
          <p
            className="text-xs font-bold tracking-[0.14em] uppercase text-[#F28C28] mb-3 animate-hero-rise"
            style={{ animationDelay: '90ms' }}
          >
            Insights &amp; resources
          </p>
          <h1
            className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold text-white mb-6 max-w-[820px] animate-hero-rise"
            style={{ animationDelay: '160ms' }}
          >
            Practical knowledge for safer operations.
          </h1>
          <p
            className="text-lg text-[#C9D0D7] max-w-[660px] animate-hero-rise"
            style={{ animationDelay: '230ms' }}
          >
            Technical guidance covering lifting equipment inspections, scaffold design factors, and
            daily construction safety controls across UAE worksites.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F7F7F4]">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Interactive Category Filter */}
          <RevealBlock className="flex flex-wrap gap-2 mb-12" aria-label="Topic filters">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter insights by topic">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[42px] px-4 py-2 text-sm font-bold border transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#101C2C] text-white border-[#101C2C]'
                        : 'bg-white text-[#252D35] border-[#E3E6E8] hover:border-[#101C2C] hover:-translate-y-[1px]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          <div className="space-y-12">
            {filtered.map((article, idx) => (
              <RevealBlock key={article.slug} delay={idx * 70}>
                <article
                  id={article.slug}
                  className="group bg-white border border-[#E3E6E8] hover:border-[#101C2C] overflow-hidden transition-colors duration-200"
                >
                  <InsightImage
                    slug={article.slug}
                    mode="banner"
                    caption={`${article.category} · ${article.readTime}`}
                    className="w-full h-[220px] sm:h-[300px] lg:h-[360px] border-b border-[#E3E6E8]"
                  />
                  <div className="p-8 sm:p-10">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#64707D] mb-3">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <TextReveal>
                      <h2 className="text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold text-[#101C2C] mb-4 max-w-[820px]">
                        {article.title}
                      </h2>
                    </TextReveal>
                    <p className="text-[17px] text-[#252D35] max-w-[760px] mb-8 font-medium">
                      {article.summary}
                    </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-[#E3E6E8] pt-8">
                    <div className="lg:col-span-8 space-y-6">
                      {article.sections.map((sec) => (
                        <div key={sec.heading}>
                          <h3 className="text-lg font-bold text-[#101C2C] mb-2">{sec.heading}</h3>
                          <p className="text-[15px] text-[#252D35] leading-relaxed">{sec.body}</p>
                        </div>
                      ))}
                    </div>
                    <div className="lg:col-span-4 bg-[#F7F7F4] border border-[#E3E6E8] p-6 self-start">
                      <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#64707D] mb-4">
                        Key operational takeaways
                      </h4>
                      <ul className="space-y-3 text-sm text-[#101C2C] font-semibold list-none p-0">
                        {article.takeaways.map((point) => (
                          <li key={point} className="pb-3 border-b border-[#E3E6E8] last:border-b-0 last:pb-0">
                            {point}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6">
                        <a
                          href="/#inspection-request"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/', 'inspection-request');
                          }}
                          className="inline-flex items-center justify-center w-full min-h-[44px] px-4 py-2 bg-[#F28C28] hover:bg-[#FFA64D] text-[#101C2C] font-bold text-sm transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98]"
                        >
                          Schedule an Inspection
                        </a>
                      </div>
                    </div>
                  </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

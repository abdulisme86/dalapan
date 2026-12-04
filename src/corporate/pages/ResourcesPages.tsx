import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import {
  CORPORATE_ASSETS,
  RESOURCE_CATEGORIES,
  SAMPLE_RESOURCES,
} from '../data/corporateData';
import { CorporatePageId, ResourceCategory } from '../types/corporate';
import { ResilientImage, SketchToReality } from '../components/SketchToReality';

interface ResourcesPageProps {
  onNavigate: (page: CorporatePageId, slug?: string) => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SAMPLE_RESOURCES.filter((article) => {
      const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-white">
      {/* Sketch-to-Reality Header */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
              RESOURCES &amp; KNOWLEDGE CENTER
            </p>
            <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#171717]">
              TECHNICAL GUIDES &amp; BUILDING INSIGHTS.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#444444] leading-relaxed">
              Practical perspectives across construction planning, MEP coordination, interior
              execution, and procurement workflows. Content below represents sample editorial
              articles prepared without fabricated technical claims.
            </p>
          </div>

          <div className="mt-8">
            <SketchToReality
              imageUrl={CORPORATE_ASSETS.solutionInterior}
              imageAlt="Interior workplace concept sketch transforming into completed architectural study room"
              sketchTheme="interior"
              stageLabels
              heightClass="h-[230px] sm:h-[310px] lg:h-[340px]"
            />
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter resources by category">
              {RESOURCE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors border ${
                      active
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-white text-[#444444] border-[#EAEAEA] hover:border-[#171717] hover:text-[#171717]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles & guides..."
                aria-label="Search articles and guides"
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717] placeholder:text-[#777777]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Article Cards */}
      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {filteredArticles.length === 0 ? (
            <div className="border border-[#EAEAEA] bg-[#F2F1ED]/50 p-10 text-center">
              <p className="font-display font-bold text-lg text-[#171717]">
                No matching resources found
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2.5 bg-[#171717] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group border border-[#EAEAEA] hover:border-[#171717] bg-white transition-colors flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('resource-detail', article.slug)}
                    className="text-left flex-1 flex flex-col focus:outline-none"
                  >
                    <div className="aspect-[16/10] border-b border-[#EAEAEA] overflow-hidden bg-[#F2F1ED]">
                      <ResilientImage
                        src={article.imageUrl}
                        alt={article.imageAlt}
                        sketchTheme={article.sketchTheme}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-xs text-[#777777]">
                          <span className="text-[#F07824] font-semibold">{article.category}</span>
                          <span aria-hidden="true" className="mx-2">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h2 className="mt-2 font-display font-bold text-lg text-[#171717] group-hover:text-[#F07824] transition-colors">
                          {article.title}
                        </h2>
                        <p className="mt-2.5 text-sm text-[#444444] leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#171717]">
                        Read Article
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

interface ResourceDetailPageProps {
  slug: string;
  onNavigate: (page: CorporatePageId, slug?: string) => void;
}

export const ResourceDetailPage: React.FC<ResourceDetailPageProps> = ({ slug, onNavigate }) => {
  const article = SAMPLE_RESOURCES.find((r) => r.slug === slug) ?? SAMPLE_RESOURCES[0];

  return (
    <div className="bg-white">
      <section className="border-b border-[#EAEAEA]">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <button
            type="button"
            onClick={() => onNavigate('resources')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#777777] hover:text-[#171717]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Resources
          </button>

          <div className="mt-6">
            <div className="text-xs text-[#777777]">
              <span className="text-[#F07824] font-semibold uppercase tracking-wider">
                {article.category}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-[#171717]">
              {article.title}
            </h1>
            <p className="mt-4 text-lg text-[#444444] leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-8 border border-[#EAEAEA] aspect-[16/9] overflow-hidden bg-[#F2F1ED]">
            <ResilientImage
              src={article.imageUrl}
              alt={article.imageAlt}
              sketchTheme={article.sketchTheme}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-display font-bold text-xl text-[#171717]">
                  {section.heading}
                </h2>
                <p className="text-base text-[#444444] leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#EAEAEA] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F2F1ED] p-6">
            <div>
              <h3 className="font-display font-bold text-base text-[#171717]">
                Need technical clarification on an upcoming project?
              </h3>
              <p className="mt-1 text-sm text-[#444444]">
                Submit your project details or drawings through our quotation inquiry form.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quotation')}
              className="px-5 py-3 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap"
            >
              REQUEST A QUOTATION
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

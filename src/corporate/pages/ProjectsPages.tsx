import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  CORPORATE_ASSETS,
  PROJECT_CATEGORIES,
  SAMPLE_PROJECTS,
} from '../data/corporateData';
import { CorporatePageId, ProjectCategory } from '../types/corporate';
import { ResilientImage, SketchToReality } from '../components/SketchToReality';

interface ProjectsPageProps {
  onNavigate: (page: CorporatePageId, slug?: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return SAMPLE_PROJECTS;
    return SAMPLE_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-white">
      {/* Sketch-to-Reality Header */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
              PROJECTS PORTFOLIO · SAMPLE PROTOTYPE DATA
            </p>
            <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#171717]">
              CONCEPT TO BUILT EXECUTION.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#444444] leading-relaxed">
              Explore how architectural intent, engineering systems, interior development, and
              material delivery come together. All records below are sample prototype entries until
              verified project records are published from DALAPAN OS.
            </p>
          </div>

          <div className="mt-8">
            <SketchToReality
              imageUrl={CORPORATE_ASSETS.heroCommercial}
              imageAlt="Sketch to Reality visual showing structural frame transforming into commercial facade"
              sketchTheme="commercial"
              stageLabels
              heightClass="h-[240px] sm:h-[320px] lg:h-[360px]"
            />
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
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
          <p className="mt-3 text-xs text-[#777777]">
            Sample placeholder portfolio records only — real client projects will populate here once approved.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {filteredProjects.length === 0 ? (
            <div className="border border-[#EAEAEA] bg-[#F2F1ED]/50 p-10 text-center">
              <p className="font-display font-bold text-lg text-[#171717]">
                No sample projects listed under &ldquo;{selectedCategory}&rdquo; yet
              </p>
              <p className="mt-2 text-sm text-[#444444]">
                Switch back to &ldquo;All&rdquo; to inspect the available prototype project records.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-5 px-5 py-2.5 bg-[#171717] text-white text-xs font-semibold uppercase tracking-wider"
              >
                Show All Sample Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group border border-[#EAEAEA] hover:border-[#171717] bg-white transition-colors flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('project-detail', project.slug)}
                    className="text-left flex-1 flex flex-col focus:outline-none"
                  >
                    <div className="aspect-[16/9] border-b border-[#EAEAEA] overflow-hidden bg-[#F2F1ED]">
                      <ResilientImage
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        sketchTheme={project.sketchTheme}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-xs text-[#777777]">
                          <span className="text-[#F07824] font-semibold">{project.category}</span>
                          <span aria-hidden="true" className="mx-2">·</span>
                          <span>{project.locationPlaceholder}</span>
                        </div>
                        <h2 className="mt-2 font-display font-bold text-xl text-[#171717] group-hover:text-[#F07824] transition-colors">
                          {project.name}
                        </h2>
                        <p className="mt-2.5 text-sm text-[#444444] leading-relaxed">
                          {project.shortDescription}
                        </p>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#171717]">
                        View Sample Project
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

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (page: CorporatePageId, slug?: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug, onNavigate }) => {
  const project = SAMPLE_PROJECTS.find((p) => p.slug === slug) ?? SAMPLE_PROJECTS[0];

  return (
    <div className="bg-white">
      <section className="border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#777777] hover:text-[#171717]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Projects Portfolio
          </button>

          <div className="mt-6 max-w-3xl">
            <div className="text-xs font-medium text-[#777777]">
              <span className="text-[#F07824] font-semibold uppercase tracking-wider">
                {project.category}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{project.locationPlaceholder}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Sample Prototype Record</span>
            </div>
            <h1 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl text-[#171717]">
              {project.name}
            </h1>
            <p className="mt-4 text-base text-[#444444] leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="mt-8">
            <SketchToReality
              imageUrl={project.imageUrl}
              imageAlt={project.imageAlt}
              sketchTheme={project.sketchTheme}
              interactiveCompare
              stageLabels
              heightClass="h-[250px] sm:h-[360px] lg:h-[420px]"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 border border-[#EAEAEA] p-7 bg-white">
              <p className="text-xs font-mono font-semibold text-[#F07824] uppercase tracking-wider">
                SAMPLE PROJECT SCOPE
              </p>
              <h2 className="mt-2 font-display font-bold text-xl text-[#171717]">
                Disciplines &amp; Work Summary
              </h2>
              <ul className="mt-5 space-y-3">
                {project.scopeSummary.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#444444]">
                    <Check className="w-4 h-4 text-[#F07824] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 border border-[#EAEAEA] p-7 bg-[#F2F1ED] flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold text-[#F07824] uppercase tracking-wider">
                  PROJECT METADATA (PLACEHOLDER)
                </p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#777777]">Location Field</dt>
                    <dd className="font-semibold text-[#171717]">{project.locationPlaceholder}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#777777]">Solution Alignment</dt>
                    <dd className="font-medium text-[#171717]">
                      {project.solutionTags.join(' / ')}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('quotation', project.category)}
                  className="w-full py-3.5 px-5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                >
                  Discuss a Similar Project
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

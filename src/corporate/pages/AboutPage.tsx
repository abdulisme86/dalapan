import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_PUBLIC_META, CORPORATE_ASSETS } from '../data/corporateData';
import { CorporatePageId } from '../types/corporate';
import { SketchToReality } from '../components/SketchToReality';

interface AboutPageProps {
  onNavigate: (page: CorporatePageId, slug?: string) => void;
}

const CAPABILITY_PILLARS = [
  {
    number: '01',
    title: 'Integrated Multi-Trade Delivery',
    description:
      'Aligning civil structure, MEP infrastructure, interior fit-out, and bespoke furniture under coordinated technical drawings.',
  },
  {
    number: '02',
    title: 'Engineering-Led Scoping',
    description:
      'Evaluating buildability, utility clearances, material tolerances, and execution sequencing before site mobilization.',
  },
  {
    number: '03',
    title: 'Direct Material & Fabrication Alignment',
    description:
      'Connecting project procurement schedules directly with fabrication and field installation timelines.',
  },
  {
    number: '04',
    title: 'Structured Execution Oversight',
    description:
      'Maintaining clear communication channels, safety discipline, and systematic testing prior to handover.',
  },
];

const WHY_DALAPAN = [
  {
    label: 'SINGLE ACCOUNTABILITY',
    title: 'Unified Building Partner',
    text: 'Rather than fragmenting responsibility across disconnected contractors and material brokers, clients engage one accountable coordination team.',
  },
  {
    label: 'TECHNICAL CLARITY',
    title: 'Sketch-to-Reality Discipline',
    text: 'Every architectural or spatial idea is verified against engineering details, equipment clearances, and material realities prior to site build.',
  },
  {
    label: 'PRACTICAL EXECUTION',
    title: 'Built for Real-World Function',
    text: 'We prioritize structural reliability, neat utility routing, maintainable finishes, and straightforward delivery milestones over ornamental complexity.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Sketch-to-Reality Header */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
              ABOUT US
            </p>
            <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#171717]">
              BUILDING SOLUTIONS. ENGINEERING EXCELLENCE.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#444444] leading-relaxed">
              {COMPANY_PUBLIC_META.name} is an Indonesian building solutions company combining
              construction, MEP engineering, interior development, custom furniture, and material
              procurement into one coordinated workflow.
            </p>
          </div>

          <div className="mt-8">
            <SketchToReality
              imageUrl={CORPORATE_ASSETS.projectIndustrial}
              imageAlt="Sketch to Reality visual showing engineering concept transitioning into finished building architecture"
              sketchTheme="civil"
              stageLabels
              heightClass="h-[240px] sm:h-[340px] lg:h-[380px]"
            />
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                COMPANY OVERVIEW
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#171717]">
                From Technical Drawing to Built Space.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4 text-base text-[#444444] leading-relaxed">
              <p>
                Modern commercial, industrial, and residential projects rarely fail for lack of ideas—they
                face friction when design concepts, engineering utilities, material sourcing, and field
                execution operate in disconnected silos.
              </p>
              <p>
                Dalapan Persada is structured around an integrated Total Building Solutions model.
                Whether supporting a targeted technical scope or coordinating a full-cycle build, we
                connect structural work, MEP systems, interior fit-out, custom millwork, and material
                procurement under disciplined technical management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission + Business Philosophy */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-[#EAEAEA] p-7 bg-white">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                VISION
              </p>
              <h2 className="mt-3 font-display font-bold text-xl text-[#171717]">
                Reliable Integrated Delivery
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#444444] leading-relaxed">
                To be a trusted total building solutions partner recognized for engineering
                clarity, accountable project execution, and dependable material delivery across
                every stage of development.
              </p>
            </div>

            <div className="border border-[#EAEAEA] p-7 bg-white">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                MISSION
              </p>
              <h2 className="mt-3 font-display font-bold text-xl text-[#171717]">
                Practical Engineering Execution
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#444444] leading-relaxed">
                <li>• Deliver structured coordination across civil, MEP, interior, furniture, and supply scopes.</li>
                <li>• Uphold transparent technical scoping, build quality, and site safety practices.</li>
                <li>• Integrate modern digital operational discipline for predictable client communication.</li>
              </ul>
            </div>

            <div className="border border-[#EAEAEA] p-7 bg-[#F2F1ED]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
                OUR BUSINESS PHILOSOPHY
              </p>
              <h2 className="mt-3 font-display font-bold text-xl text-[#171717]">
                We Build. We Engineer. We Deliver.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#444444] leading-relaxed">
                Every durable building begins with honest technical planning. Before cutting steel,
                pouring concrete, or fabricating cabinetry, we validate how structure, services,
                materials, and human use fit together in practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Capabilities */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
              CORE STRENGTHS
            </p>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#171717]">
              OUR CAPABILITIES
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITY_PILLARS.map((item) => (
              <div key={item.number} className="border border-[#EAEAEA] p-6 bg-white">
                <div className="font-mono font-bold text-xl text-[#F07824] tabular-nums">
                  {item.number}
                </div>
                <h3 className="mt-3 font-display font-bold text-base text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#444444] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Dalapan Persada */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
              PARTNER VALUE
            </p>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#171717]">
              WHY DALAPAN PERSADA
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_DALAPAN.map((item) => (
              <div key={item.label} className="bg-white border border-[#EAEAEA] p-7">
                <p className="text-xs font-mono font-semibold text-[#F07824]">
                  {item.label}
                </p>
                <h3 className="mt-2.5 font-display font-bold text-lg text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#444444] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('solutions')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#171717] hover:bg-[#444444] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
            >
              Explore Our Five Solutions
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quotation')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
            >
              Request a Quotation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

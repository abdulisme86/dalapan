import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Paperclip, X } from 'lucide-react';
import { COMPANY_PUBLIC_META, CORPORATE_ASSETS } from '../data/corporateData';
import {
  DALAPAN_OS_INTEGRATION_CONTRACTS,
  prepareInquiryPreviewSubmission,
  validateCorporateInquiryForm,
} from '../services/dalapanOsAdapter';
import {
  AdapterPreviewResult,
  CorporateInquiryForm,
  InquiryMode,
} from '../types/corporate';
import { SketchToReality } from '../components/SketchToReality';

interface ContactPageProps {
  initialMode: InquiryMode;
  preselectedCategory?: string;
  preselectedProductName?: string;
}

const INQUIRY_CATEGORIES = [
  'Civil & Construction',
  'Mechanical, Electrical & Plumbing',
  'Interior & Fit-Out',
  'Custom Furniture',
  'Building Materials & Procurement',
  'Integrated Multi-Discipline Project',
  'General Inquiry',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  initialMode,
  preselectedCategory,
  preselectedProductName,
}) => {
  const [mode, setMode] = useState<InquiryMode>(initialMode);
  const [form, setForm] = useState<CorporateInquiryForm>({
    mode: initialMode,
    name: '',
    company: '',
    email: '',
    phone: '',
    projectCategory:
      preselectedCategory ||
      (preselectedProductName ? 'Custom Furniture' : 'Integrated Multi-Discipline Project'),
    projectLocation: '',
    projectDescription: preselectedProductName
      ? `Interior & Furniture Inquiry regarding catalog item: ${preselectedProductName}.`
      : '',
    optionalBudget: '',
    relatedProductName: preselectedProductName,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewResult, setPreviewResult] = useState<AdapterPreviewResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setForm((prev) => ({
      ...prev,
      mode: initialMode,
      projectCategory:
        preselectedCategory ||
        (preselectedProductName ? 'Custom Furniture' : prev.projectCategory),
      relatedProductName: preselectedProductName,
      projectDescription:
        preselectedProductName && !prev.projectDescription.includes(preselectedProductName)
          ? `Interior & Furniture Inquiry regarding catalog item: ${preselectedProductName}.`
          : prev.projectDescription,
    }));
    setPreviewResult(null);
    setErrors({});
  }, [initialMode, preselectedCategory, preselectedProductName]);

  const handleModeChange = (nextMode: InquiryMode) => {
    setMode(nextMode);
    setForm((prev) => ({ ...prev, mode: nextMode }));
    setPreviewResult(null);
    setErrors({});
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm((prev) => ({
      ...prev,
      attachmentName: file.name,
      attachmentSizeBytes: file.size,
    }));
  };

  const clearAttachment = () => {
    setForm((prev) => ({
      ...prev,
      attachmentName: undefined,
      attachmentSizeBytes: undefined,
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCorporateInquiryForm({ ...form, mode });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const result = prepareInquiryPreviewSubmission({ ...form, mode });
    setPreviewResult(result);
  };

  const resetForm = () => {
    setPreviewResult(null);
    setErrors({});
    setForm({
      mode,
      name: '',
      company: '',
      email: '',
      phone: '',
      projectCategory: 'Integrated Multi-Discipline Project',
      projectLocation: '',
      projectDescription: '',
      optionalBudget: '',
      relatedProductName: undefined,
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white">
      {/* Sketch-to-Reality Header */}
      <section className="bg-white border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
              {mode === 'quotation' ? 'REQUEST A QUOTATION' : 'CONTACT US'}
            </p>
            <h1 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#171717]">
              {mode === 'quotation'
                ? 'SCOPE YOUR BUILDING PROJECT.'
                : 'CONNECT WITH OUR ENGINEERING TEAM.'}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#444444] leading-relaxed">
              Share your construction, MEP, interior fit-out, custom furniture, or material
              procurement requirements. Forms below demonstrate structured client-side validation
              ready for future DALAPAN OS API integration.
            </p>
          </div>

          <div className="mt-8">
            <SketchToReality
              imageUrl={CORPORATE_ASSETS.solutionFurniture}
              imageAlt="Sketch to Reality view from custom joinery shop drawing to completed studio interior"
              sketchTheme="furniture"
              stageLabels
              heightClass="h-[230px] sm:h-[300px] lg:h-[330px]"
            />
          </div>
        </div>
      </section>

      {/* Main Contact & Quotation Workspace */}
      <section className="bg-[#F2F1ED] border-b border-[#EAEAEA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Placeholders & Architecture Readiness */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#EAEAEA] p-6 sm:p-7 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F07824]">
                    CORPORATE CHANNELS (PLACEHOLDERS)
                  </p>
                  <h2 className="mt-2 font-display font-bold text-xl text-[#171717]">
                    {COMPANY_PUBLIC_META.name}
                  </h2>
                </div>

                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#777777]">Office Address</dt>
                    <dd className="mt-1 text-[#171717] font-medium">
                      {COMPANY_PUBLIC_META.contactPlaceholders.officeAddress}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#777777]">Telephone</dt>
                    <dd className="mt-1 text-[#171717] font-medium">
                      {COMPANY_PUBLIC_META.contactPlaceholders.telephone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#777777]">Corporate Email</dt>
                    <dd className="mt-1 text-[#171717] font-medium">
                      {COMPANY_PUBLIC_META.contactPlaceholders.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-[#777777]">Business Hours</dt>
                    <dd className="mt-1 text-[#444444]">
                      {COMPANY_PUBLIC_META.contactPlaceholders.operatingHours}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white border border-[#EAEAEA] p-6 space-y-4">
                <div>
                  <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#F07824]">
                    INTEGRATION ARCHITECTURE
                  </p>
                  <h3 className="mt-1.5 font-display font-bold text-base text-[#171717]">
                    DALAPAN OS Readiness Contracts
                  </h3>
                  <p className="mt-1 text-xs text-[#444444] leading-relaxed">
                    Frontend payloads are structured for future secure API submission without
                    exposing private internal operations publicly.
                  </p>
                </div>
                <ul className="space-y-2 border-t border-[#EAEAEA] pt-3">
                  {DALAPAN_OS_INTEGRATION_CONTRACTS.map((contract) => (
                    <li
                      key={contract.id}
                      className="flex items-center justify-between gap-2 text-xs py-1 border-b border-[#EAEAEA]/60 last:border-b-0"
                    >
                      <span className="font-medium text-[#171717]">{contract.websiteFeature}</span>
                      <span className="font-mono text-[#777777] text-[11px] text-right">
                        → {contract.targetOsDomain}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Column: Validated Form */}
            <div className="lg:col-span-8 bg-white border border-[#EAEAEA] p-6 sm:p-10">
              {/* Mode Switcher */}
              <div
                className="inline-flex border border-[#EAEAEA] bg-[#F2F1ED] p-1 mb-8"
                role="tablist"
                aria-label="Inquiry Form Mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'contact'}
                  onClick={() => handleModeChange('contact')}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                    mode === 'contact'
                      ? 'bg-[#171717] text-white'
                      : 'text-[#444444] hover:text-[#171717]'
                  }`}
                >
                  General Contact
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'quotation'}
                  onClick={() => handleModeChange('quotation')}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                    mode === 'quotation'
                      ? 'bg-[#F07824] text-white'
                      : 'text-[#444444] hover:text-[#171717]'
                  }`}
                >
                  Request a Quotation
                </button>
              </div>

              {previewResult ? (
                <div className="space-y-6">
                  <div className="border border-[#171717] bg-[#F2F1ED] p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#F07824] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#F07824]">
                          FRONTEND PROTOTYPE VALIDATION COMPLETE · {previewResult.referencePreviewId}
                        </p>
                        <h2 className="mt-1 font-display font-bold text-xl text-[#171717]">
                          Inquiry Payload Prepared (Not Yet Transmitted)
                        </h2>
                        <p className="mt-2 text-sm text-[#444444] leading-relaxed">
                          {previewResult.integrationNote}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-[#EAEAEA] p-6 space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                      Prepared Payload Summary
                    </h3>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-[#777777]">Target DALAPAN OS Queue</dt>
                        <dd className="font-semibold text-[#171717]">{previewResult.targetOsModule}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#777777]">Contact Name</dt>
                        <dd className="font-medium text-[#171717]">{previewResult.payloadSummary.name}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#777777]">Company</dt>
                        <dd className="text-[#171717]">
                          {previewResult.payloadSummary.company || 'Not specified'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#777777]">Email / Phone</dt>
                        <dd className="text-[#171717]">
                          {previewResult.payloadSummary.email} · {previewResult.payloadSummary.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#777777]">Project Category</dt>
                        <dd className="text-[#171717]">{previewResult.payloadSummary.projectCategory}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#777777]">Project Location</dt>
                        <dd className="text-[#171717]">
                          {previewResult.payloadSummary.projectLocation || 'Not specified'}
                        </dd>
                      </div>
                      {previewResult.payloadSummary.attachmentName && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#777777]">Attached Reference File (Local Preview)</dt>
                          <dd className="font-mono text-xs text-[#171717]">
                            {previewResult.payloadSummary.attachmentName}
                          </dd>
                        </div>
                      )}
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#777777]">Project Description</dt>
                        <dd className="mt-1 text-[#444444]">
                          {previewResult.payloadSummary.projectDescription}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-6 py-3 bg-[#171717] hover:bg-[#444444] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                    >
                      Prepare Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {form.relatedProductName && (
                    <div className="bg-[#F2F1ED] border border-[#EAEAEA] p-4 flex items-center justify-between gap-3">
                      <div className="text-xs sm:text-sm text-[#171717]">
                        <span className="font-semibold text-[#F07824] uppercase tracking-wider mr-2">
                          Product Inquiry:
                        </span>
                        {form.relatedProductName}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, relatedProductName: undefined }))
                        }
                        className="text-[#777777] hover:text-[#171717]"
                        aria-label="Clear selected product"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="dp-name" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                        Name <span className="text-[#F07824]">*</span>
                      </label>
                      <input
                        id="dp-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full Name"
                        className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
                      />
                      {errors.name && <p className="mt-1 text-xs text-[#D96514]">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="dp-company" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                        Company
                      </label>
                      <input
                        id="dp-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Organization / Private Client"
                        className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="dp-email" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                        Email <span className="text-[#F07824]">*</span>
                      </label>
                      <input
                        id="dp-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
                      />
                      {errors.email && <p className="mt-1 text-xs text-[#D96514]">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="dp-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                        Phone <span className="text-[#F07824]">*</span>
                      </label>
                      <input
                        id="dp-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+62 ..."
                        className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
                      />
                      {errors.phone && <p className="mt-1 text-xs text-[#D96514]">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="dp-category" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                        Project Category <span className="text-[#F07824]">*</span>
                      </label>
                      <select
                        id="dp-category"
                        value={form.projectCategory}
                        onChange={(e) => setForm({ ...form, projectCategory: e.target.value })}
                        className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
                      >
                        {INQUIRY_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      {errors.projectCategory && (
                        <p className="mt-1 text-xs text-[#D96514]">{errors.projectCategory}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="dp-location" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                        Project Location {mode === 'quotation' && <span className="text-[#F07824]">*</span>}
                      </label>
                      <input
                        id="dp-location"
                        type="text"
                        value={form.projectLocation}
                        onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                        placeholder="City / Industrial Estate / Site Area"
                        className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
                      />
                      {errors.projectLocation && (
                        <p className="mt-1 text-xs text-[#D96514]">{errors.projectLocation}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="dp-budget" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                        Optional Budget Estimate
                      </label>
                      <input
                        id="dp-budget"
                        type="text"
                        value={form.optionalBudget}
                        onChange={(e) => setForm({ ...form, optionalBudget: e.target.value })}
                        placeholder="Optional indicative budget (IDR)"
                        className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
                      />
                    </div>

                    <div>
                      <label htmlFor="dp-attachment" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                        File Attachment (Drawings / BOQ)
                      </label>
                      <div className="mt-1.5 flex items-center gap-2">
                        <label
                          htmlFor="dp-attachment"
                          className="flex-1 px-3.5 py-2.5 bg-[#F2F1ED] hover:bg-[#EAEAEA] border border-[#EAEAEA] text-xs font-medium text-[#171717] cursor-pointer flex items-center gap-2 truncate transition-colors"
                        >
                          <Paperclip className="w-3.5 h-3.5 text-[#F07824] shrink-0" />
                          <span className="truncate">
                            {form.attachmentName || 'Attach PDF, CAD, or Image (UI Preview)'}
                          </span>
                        </label>
                        <input
                          ref={fileInputRef}
                          id="dp-attachment"
                          type="file"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                        {form.attachmentName && (
                          <button
                            type="button"
                            onClick={clearAttachment}
                            className="p-2.5 border border-[#EAEAEA] hover:border-[#171717] text-[#444444]"
                            aria-label="Remove attached file"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="dp-description" className="block text-xs font-semibold uppercase tracking-wider text-[#171717]">
                      Project Description <span className="text-[#F07824]">*</span>
                    </label>
                    <textarea
                      id="dp-description"
                      rows={5}
                      value={form.projectDescription}
                      onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                      placeholder="Outline your site condition, project scope, target timeline, or material inquiry details..."
                      className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
                    />
                    {errors.projectDescription && (
                      <p className="mt-1 text-xs text-[#D96514]">{errors.projectDescription}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#EAEAEA]">
                    <p className="text-xs text-[#777777]">
                      Prototype validation only — inquiries are not yet persisted until backend DALAPAN OS sync is enabled.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors"
                    >
                      {mode === 'quotation' ? 'SUBMIT QUOTATION PREVIEW' : 'SUBMIT CONTACT PREVIEW'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

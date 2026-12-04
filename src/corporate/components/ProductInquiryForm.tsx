import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Paperclip, RotateCcw, X } from 'lucide-react';
import { PUBLIC_CATALOG_PRODUCTS } from '../data/catalogData';
import {
  prepareProductInquiryPreview,
  validateProductInquiryPayload,
} from '../services/catalogService';
import { ProductInquiryPayload, ProductInquiryPreviewResult } from '../types/catalog';

interface ProductInquiryFormProps {
  initialProductId?: string;
  initialProductName?: string;
  initialRequirements?: string;
  headingTitle?: string;
  headingSubtitle?: string;
}

const CUSTOM_OPTION_ID = 'CUSTOM_INTERIOR_PACKAGE';
const CUSTOM_OPTION_NAME = 'Custom / Bespoke Interior & Furniture Package';

export const ProductInquiryForm: React.FC<ProductInquiryFormProps> = ({
  initialProductId,
  initialProductName,
  initialRequirements,
  headingTitle = 'REQUEST PRODUCT CONSULTATION',
  headingSubtitle = 'Specify your selected furniture item, quantity, room dimensions, or material preferences for review by Dalapan Persada.',
}) => {
  const resolvedProduct =
    PUBLIC_CATALOG_PRODUCTS.find(
      (p) =>
        p.productId === initialProductId ||
        (initialProductName && p.productName === initialProductName)
    ) || null;

  const [payload, setPayload] = useState<ProductInquiryPayload>({
    customerName: '',
    company: '',
    email: '',
    phone: '',
    selectedProductId: resolvedProduct?.productId || CUSTOM_OPTION_ID,
    selectedProductName: resolvedProduct?.productName || initialProductName || CUSTOM_OPTION_NAME,
    quantity: '',
    requiredDimensions: '',
    materialFinishingPreference: '',
    projectLocation: '',
    additionalRequirements: initialRequirements || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewResult, setPreviewResult] = useState<ProductInquiryPreviewResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const match =
      PUBLIC_CATALOG_PRODUCTS.find(
        (p) =>
          p.productId === initialProductId ||
          (initialProductName && p.productName === initialProductName)
      ) || null;

    setPayload((prev) => ({
      ...prev,
      selectedProductId: match?.productId || (initialProductName ? CUSTOM_OPTION_ID : prev.selectedProductId),
      selectedProductName:
        match?.productName || initialProductName || prev.selectedProductName,
      additionalRequirements:
        initialRequirements !== undefined ? initialRequirements : prev.additionalRequirements,
    }));
    setPreviewResult(null);
    setErrors({});
  }, [initialProductId, initialProductName, initialRequirements]);

  const handleProductSelect = (productId: string) => {
    if (productId === CUSTOM_OPTION_ID) {
      setPayload((prev) => ({
        ...prev,
        selectedProductId: CUSTOM_OPTION_ID,
        selectedProductName: CUSTOM_OPTION_NAME,
      }));
      return;
    }
    const found = PUBLIC_CATALOG_PRODUCTS.find((p) => p.productId === productId);
    if (found) {
      setPayload((prev) => ({
        ...prev,
        selectedProductId: found.productId,
        selectedProductName: found.productName,
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPayload((prev) => ({
      ...prev,
      attachmentName: file.name,
      attachmentSizeBytes: file.size,
    }));
  };

  const clearAttachment = () => {
    setPayload((prev) => ({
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
    const validationErrors = validateProductInquiryPayload(payload);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    const preview = prepareProductInquiryPreview(payload);
    setPreviewResult(preview);
  };

  const resetForm = () => {
    setPreviewResult(null);
    setErrors({});
    setPayload({
      customerName: '',
      company: '',
      email: '',
      phone: '',
      selectedProductId: resolvedProduct?.productId || CUSTOM_OPTION_ID,
      selectedProductName: resolvedProduct?.productName || CUSTOM_OPTION_NAME,
      quantity: '',
      requiredDimensions: '',
      materialFinishingPreference: '',
      projectLocation: '',
      additionalRequirements: '',
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white border border-[#EAEAEA] p-6 sm:p-8 lg:p-10">
      <div className="border-b border-[#EAEAEA] pb-6 mb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F07824]">
          INTERIOR &amp; FURNITURE INQUIRY
        </p>
        <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#171717]">
          {headingTitle}
        </h2>
        <p className="mt-2 text-sm text-[#444444] leading-relaxed max-w-2xl">
          {headingSubtitle}
        </p>
      </div>

      {previewResult ? (
        <div className="space-y-6">
          <div className="border border-[#171717] bg-[#F2F1ED] p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#F07824] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#F07824]">
                  INQUIRY PREVIEW PREPARED · {previewResult.referenceId}
                </p>
                <h3 className="mt-1 font-display font-bold text-xl text-[#171717]">
                  Product Inquiry Validated (Frontend Preview Only)
                </h3>
                <p className="mt-2 text-sm text-[#444444] leading-relaxed">
                  {previewResult.prototypeNotice}
                </p>
              </div>
            </div>
          </div>

          <div className="border border-[#EAEAEA] p-6 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
              Prepared Inquiry Record
            </h4>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-[#777777]">Customer Name</dt>
                <dd className="font-medium text-[#171717]">{previewResult.payload.customerName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#777777]">Company</dt>
                <dd className="text-[#171717]">
                  {previewResult.payload.company || 'Private / Individual Client'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#777777]">Email / Phone</dt>
                <dd className="text-[#171717]">
                  {previewResult.payload.email} · {previewResult.payload.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#777777]">Selected Product</dt>
                <dd className="font-medium text-[#171717]">
                  {previewResult.payload.selectedProductName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#777777]">Quantity</dt>
                <dd className="text-[#171717]">{previewResult.payload.quantity}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#777777]">Required Dimensions</dt>
                <dd className="text-[#171717]">
                  {previewResult.payload.requiredDimensions || 'Standard / Site Survey Requested'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#777777]">Material / Finishing Preference</dt>
                <dd className="text-[#171717]">
                  {previewResult.payload.materialFinishingPreference || 'To be discussed'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#777777]">Project Location</dt>
                <dd className="text-[#171717]">
                  {previewResult.payload.projectLocation || 'Not specified'}
                </dd>
              </div>
              {previewResult.payload.attachmentName && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#777777]">Reference Attachment (Local Preview)</dt>
                  <dd className="font-mono text-xs text-[#171717]">
                    {previewResult.payload.attachmentName}
                  </dd>
                </div>
              )}
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#777777]">Additional Requirements</dt>
                <dd className="mt-1 text-[#444444]">
                  {previewResult.payload.additionalRequirements}
                </dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#171717] hover:bg-[#444444] text-white text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Prepare New Product Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="cat-inq-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Customer Name <span className="text-[#F07824]">*</span>
              </label>
              <input
                id="cat-inq-name"
                type="text"
                value={payload.customerName}
                onChange={(e) => setPayload({ ...payload, customerName: e.target.value })}
                placeholder="Full Name"
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-[#D96514]">{errors.customerName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="cat-inq-company"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Company (Optional)
              </label>
              <input
                id="cat-inq-company"
                type="text"
                value={payload.company}
                onChange={(e) => setPayload({ ...payload, company: e.target.value })}
                placeholder="Company or Residence Name"
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="cat-inq-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Email <span className="text-[#F07824]">*</span>
              </label>
              <input
                id="cat-inq-email"
                type="email"
                value={payload.email}
                onChange={(e) => setPayload({ ...payload, email: e.target.value })}
                placeholder="name@company.com"
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
              {errors.email && <p className="mt-1 text-xs text-[#D96514]">{errors.email}</p>}
            </div>

            <div>
              <label
                htmlFor="cat-inq-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Phone / WhatsApp <span className="text-[#F07824]">*</span>
              </label>
              <input
                id="cat-inq-phone"
                type="tel"
                value={payload.phone}
                onChange={(e) => setPayload({ ...payload, phone: e.target.value })}
                placeholder="+62 ..."
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
              {errors.phone && <p className="mt-1 text-xs text-[#D96514]">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="sm:col-span-2">
              <label
                htmlFor="cat-inq-product"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Selected Product <span className="text-[#F07824]">*</span>
              </label>
              <select
                id="cat-inq-product"
                value={payload.selectedProductId}
                onChange={(e) => handleProductSelect(e.target.value)}
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              >
                <option value={CUSTOM_OPTION_ID}>{CUSTOM_OPTION_NAME}</option>
                {PUBLIC_CATALOG_PRODUCTS.map((item) => (
                  <option key={item.productId} value={item.productId}>
                    [{item.categoryName}] {item.productName}
                  </option>
                ))}
              </select>
              {errors.selectedProductId && (
                <p className="mt-1 text-xs text-[#D96514]">{errors.selectedProductId}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="cat-inq-qty"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Quantity <span className="text-[#F07824]">*</span>
              </label>
              <input
                id="cat-inq-qty"
                type="text"
                value={payload.quantity}
                onChange={(e) => setPayload({ ...payload, quantity: e.target.value })}
                placeholder="e.g. 2 Units / 1 Room Set"
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
              {errors.quantity && <p className="mt-1 text-xs text-[#D96514]">{errors.quantity}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label
                htmlFor="cat-inq-dim"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Required Dimensions (Optional)
              </label>
              <input
                id="cat-inq-dim"
                type="text"
                value={payload.requiredDimensions}
                onChange={(e) => setPayload({ ...payload, requiredDimensions: e.target.value })}
                placeholder="e.g. W 220 × D 60 × H 280 cm"
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
            </div>

            <div>
              <label
                htmlFor="cat-inq-finish"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Material / Finishing (Optional)
              </label>
              <input
                id="cat-inq-finish"
                type="text"
                value={payload.materialFinishingPreference}
                onChange={(e) =>
                  setPayload({ ...payload, materialFinishingPreference: e.target.value })
                }
                placeholder="e.g. Oak Veneer / Matte Laminate"
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
            </div>

            <div>
              <label
                htmlFor="cat-inq-loc"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Project Location (Optional)
              </label>
              <input
                id="cat-inq-loc"
                type="text"
                value={payload.projectLocation}
                onChange={(e) => setPayload({ ...payload, projectLocation: e.target.value })}
                placeholder="City / District / Building"
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
            <div className="sm:col-span-2">
              <label
                htmlFor="cat-inq-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Additional Requirements <span className="text-[#F07824]">*</span>
              </label>
              <textarea
                id="cat-inq-notes"
                rows={4}
                value={payload.additionalRequirements}
                onChange={(e) => setPayload({ ...payload, additionalRequirements: e.target.value })}
                placeholder="Share interior style, room usage, ready-product vs custom preference, or target timeline notes..."
                className="mt-1.5 w-full px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717]"
              />
              {errors.additionalRequirements && (
                <p className="mt-1 text-xs text-[#D96514]">{errors.additionalRequirements}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="cat-inq-file"
                className="block text-xs font-semibold uppercase tracking-wider text-[#171717]"
              >
                Attachment (Optional)
              </label>
              <p className="mt-1 text-[11px] text-[#777777]">
                Room floorplan, sketch, or moodboard reference (UI preview).
              </p>
              <div className="mt-2 flex items-center gap-2">
                <label
                  htmlFor="cat-inq-file"
                  className="flex-1 px-3 py-2.5 bg-[#F2F1ED] hover:bg-[#EAEAEA] border border-[#EAEAEA] text-xs font-medium text-[#171717] cursor-pointer flex items-center gap-2 truncate transition-colors"
                >
                  <Paperclip className="w-3.5 h-3.5 text-[#F07824] shrink-0" />
                  <span className="truncate">{payload.attachmentName || 'Attach File'}</span>
                </label>
                <input
                  ref={fileInputRef}
                  id="cat-inq-file"
                  type="file"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                {payload.attachmentName && (
                  <button
                    type="button"
                    onClick={clearAttachment}
                    className="p-2.5 border border-[#EAEAEA] hover:border-[#171717] text-[#444444]"
                    aria-label="Remove attachment"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#EAEAEA]">
            <p className="text-xs text-[#777777]">
              Frontend preview validation only — pricing, specifications, and delivery lead times
              are confirmed directly by our team.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors"
            >
              SUBMIT PRODUCT INQUIRY
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

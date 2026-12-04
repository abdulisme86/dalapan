import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, AlertCircle, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { PUBLIC_CATALOG_PRODUCTS } from '../data/catalogData';
import { askCatalogAssistant } from '../services/catalogService';
import { CatalogAiMessage, PublicCatalogProduct } from '../types/catalog';
import { ResilientImage } from './SketchToReality';

interface CatalogAiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (slug: string) => void;
  onPrepareInquiry: (product: PublicCatalogProduct | null, summary: string) => void;
}

const STARTER_PROMPTS = [
  'I need a modern wardrobe for my bedroom.',
  'Explain Ready Products vs Custom Furniture options.',
  'Show workspace desks and meeting tables for an office.',
  'Recommend curtains, rugs, and lighting for a living room.',
];

export const CatalogAiAssistant: React.FC<CatalogAiAssistantProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onPrepareInquiry,
}) => {
  const [messages, setMessages] = useState<CatalogAiMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Welcome to DALAPAN AI Catalog Assistant. Ask about our 8 interior & furniture categories, ready vs. custom options, or share your room requirements to prepare an inquiry draft.',
      recommendedProductSlugs: [],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || loading) return;

    const userMsg: CatalogAiMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const result = await askCatalogAssistant({
        question: trimmed,
        history: nextHistory
          .filter((m) => !m.isError)
          .map((m) => ({ role: m.role, text: m.text })),
        products: PUBLIC_CATALOG_PRODUCTS,
      });

      const assistantMsg: CatalogAiMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: result.reply,
        recommendedProductSlugs: result.recommendedProductSlugs,
        needsHumanEscalation: result.needsHumanEscalation,
        suggestedInquirySummary: result.suggestedInquirySummary,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errorText =
        err instanceof Error
          ? err.message
          : 'Unable to reach DALAPAN AI Catalog Assistant right now.';
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: errorText,
          isError: true,
          needsHumanEscalation: true,
          suggestedInquirySummary: trimmed,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="DALAPAN AI Catalog Assistant"
      className="fixed inset-0 z-50 flex justify-end bg-[#171717]/40 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-lg bg-white h-full border-l border-[#EAEAEA] flex flex-col justify-between shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#EAEAEA] bg-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 border border-[#171717] flex items-center justify-center bg-[#F2F1ED]">
              <Sparkles className="w-4 h-4 text-[#F07824]" />
            </div>
            <div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#F07824]">
                DALAPAN AI ASSISTANT
              </p>
              <h2 className="font-display font-bold text-base text-[#171717]">
                Interior &amp; Furniture Catalog Guide
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 border border-[#EAEAEA] hover:border-[#171717] flex items-center justify-center text-[#171717]"
            aria-label="Close AI Catalog Assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Strict Grounding Notice */}
        <div className="px-5 py-2.5 bg-[#F2F1ED] border-b border-[#EAEAEA] text-[11px] text-[#444444]">
          Grounded on approved sample catalog items only. Never fabricates pricing, unverified
          stock counts, or missing dimensions.
        </div>

        {/* Conversation Feed */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 bg-white">
          {/* Starter Prompts when initial state */}
          {messages.length === 1 && (
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                Suggested Inquiries
              </p>
              <div className="flex flex-col gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuestion(prompt)}
                    className="text-left px-3.5 py-2.5 border border-[#EAEAEA] hover:border-[#171717] bg-white text-xs text-[#171717] transition-colors flex items-center justify-between gap-2"
                  >
                    <span>{prompt}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F07824] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => {
            const recommended = (msg.recommendedProductSlugs || [])
              .map((slug) => PUBLIC_CATALOG_PRODUCTS.find((p) => p.slug === slug))
              .filter((p): p is PublicCatalogProduct => Boolean(p));

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                } space-y-2.5`}
              >
                <div
                  className={`max-w-[92%] p-3.5 text-sm leading-relaxed border ${
                    msg.role === 'user'
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : msg.isError
                        ? 'bg-[#F2F1ED] text-[#171717] border-[#F07824]'
                        : 'bg-[#F2F1ED]/65 text-[#171717] border-[#EAEAEA]'
                  }`}
                >
                  {msg.isError && (
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F07824] mb-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Service Notice
                    </div>
                  )}
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>

                {/* Matched Public Catalog Recommendations */}
                {recommended.length > 0 && (
                  <div className="w-full space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                      Matched Collection Items
                    </p>
                    <div className="grid grid-cols-1 gap-2.5">
                      {recommended.map((item) => (
                        <div
                          key={item.productId}
                          className="border border-[#EAEAEA] bg-white p-2.5 flex items-center gap-3"
                        >
                          <div className="w-16 h-12 border border-[#EAEAEA] shrink-0 overflow-hidden bg-white">
                            <ResilientImage
                              src={item.productImages[0]}
                              alt={item.imageAlt}
                              sketchTheme={item.sketchTheme}
                              compactFallback
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[10px] font-medium text-[#777777] truncate">
                              {item.categoryName} · {item.commercialType}
                            </div>
                            <div className="font-display font-bold text-xs text-[#171717] truncate">
                              {item.productName}
                            </div>
                            <div className="mt-1.5 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onSelectProduct(item.slug)}
                                className="text-[11px] font-semibold text-[#171717] hover:text-[#F07824] underline underline-offset-2"
                              >
                                View Details
                              </button>
                              <span className="text-[#EAEAEA]">|</span>
                              <button
                                type="button"
                                onClick={() =>
                                  onPrepareInquiry(item, msg.suggestedInquirySummary || '')
                                }
                                className="text-[11px] font-semibold text-[#F07824] hover:text-[#D96514]"
                              >
                                Prepare Inquiry
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Human Consultation Escalation */}
                {msg.role === 'assistant' &&
                  (msg.needsHumanEscalation || msg.suggestedInquirySummary) && (
                    <button
                      type="button"
                      onClick={() =>
                        onPrepareInquiry(
                          recommended[0] || null,
                          msg.suggestedInquirySummary || ''
                        )
                      }
                      className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#F07824] hover:bg-[#D96514] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Transfer Notes to Human Consultation Form
                    </button>
                  )}
              </div>
            );
          })}

          {loading && (
            <div className="text-xs font-mono text-[#777777] py-2">
              Checking DALAPAN Interior &amp; Furniture catalog...
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-[#EAEAEA] bg-white flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about furniture, lighting, or custom wardrobes..."
            aria-label="Ask DALAPAN AI Catalog Assistant"
            disabled={loading}
            className="flex-1 px-3.5 py-2.5 bg-white border border-[#EAEAEA] focus:border-[#F07824] focus:outline-none text-sm text-[#171717] placeholder:text-[#777777]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-4 py-2.5 bg-[#171717] hover:bg-[#F07824] disabled:opacity-40 text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

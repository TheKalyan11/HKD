"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "Why should I donate to Hare Krishna Movement Dehradun ?",
    answer:
      "Your valuable donations support daily Nitya Seva, grand temple construction, free sanctified Annadana meals to thousands of needy people, cow protection (Gau Seva), and spiritual education for children and youth.",
  },
  {
    id: 2,
    question: "How can my donation help the temple ?",
    answer:
      "Every contribution directly funds essential activities such as deity worship, festival celebrations, distributing hot prasadam, maintaining our Gaushala, and spreading divine Krishna consciousness across Uttarakhand.",
  },
  {
    id: 3,
    question: "Is 80G Tax Exemption available for my donation ?",
    answer:
      "Yes! All donations made to Hare Krishna Movement Dehradun are eligible for 80G Tax Exemption under the Income Tax Act. You will receive an official 80G tax-exempt receipt immediately upon donation.",
  },
  {
    id: 4,
    question: "Where is Hare Krishna Mandir Dehradun located ?",
    answer:
      "Hare Krishna Mandir is situated in Dehradun, Uttarakhand. You are warmly welcome to visit for daily darshan, mangala aarti, sanctified prasadam, and inspirational spiritual discourses.",
  },
  {
    id: 5,
    question: "How will I receive the receipt for my online donation ?",
    answer:
      "Instant digital donation receipts are automatically generated and sent to your registered email address and phone number right after a successful transaction.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scrollToCard = useCallback((index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, faqData.length - 1));
    setActiveIndex(clampedIndex);

    const cardEl = cardRefs.current[clampedIndex];
    const containerEl = scrollContainerRef.current;
    if (cardEl && containerEl) {
      if (clampedIndex === 0) {
        containerEl.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      const containerRect = containerEl.getBoundingClientRect();
      const cardRect = cardEl.getBoundingClientRect();
      const paddingLeft =
        parseFloat(getComputedStyle(containerEl).paddingLeft) || 16;
      const offsetLeft =
        cardRect.left -
        containerRect.left +
        containerEl.scrollLeft -
        paddingLeft;
      containerEl.scrollTo({
        left: Math.max(0, offsetLeft),
        behavior: "smooth",
      });
    }
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      const nextIndex = (activeIndex + 1) % faqData.length;
      scrollToCard(nextIndex);
    }, 4000);
    return () => clearTimeout(timer);
  }, [activeIndex, isPaused, scrollToCard]);

  const handlePrev = () => {
    if (activeIndex > 0) {
      scrollToCard(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < faqData.length - 1) {
      scrollToCard(activeIndex + 1);
    }
  };

  const progressPercentage = ((activeIndex + 1) / faqData.length) * 100;

  return (
    <section
      className="bg-[#faf8f5] relative z-10 font-sans overflow-hidden pt-12 pb-6 md:pt-16 md:pb-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Top Header Row */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 mb-10 md:mb-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-12">
          {/* Heading */}
          <div className="md:pl-16 lg:pl-24">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#3b2b2f] leading-[1.15] tracking-tight">
              Frequently
              <br />
              Asked <span className="text-[#d4af37]">Questions</span>
            </h2>
          </div>

          {/* Description, Progress Bar & Navigation Arrows */}
          <div className="flex flex-col items-start max-w-sm w-full md:mr-16 lg:mr-28">
            <p className="text-[#4a4a4a] text-sm sm:text-[15px] leading-relaxed mb-4">
              Find answers to common questions about our temple, donations,
              darshan, and seva.
            </p>

            {/* Progress Bar */}
            <div className="w-48 sm:w-56 h-[3px] bg-[#e5dfd3] rounded-full overflow-hidden mb-5">
              <div
                className="h-full bg-[#d4af37] transition-all duration-300 ease-out rounded-full"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            {/* Arrow Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIndex === 0}
                aria-label="Previous question"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  activeIndex === 0
                    ? "border-[#e5dfd3] text-[#c7bdb6] cursor-not-allowed bg-white/60"
                    : "border-[#072149] text-[#072149] bg-white hover:bg-[#072149] hover:text-white cursor-pointer"
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeIndex === faqData.length - 1}
                aria-label="Next question"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  activeIndex === faqData.length - 1
                    ? "border-[#e5dfd3] text-[#c7bdb6] cursor-not-allowed bg-white/60"
                    : "border-[#072149] text-[#072149] bg-white hover:bg-[#072149] hover:text-white cursor-pointer"
                }`}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Cards Row */}
      <div
        ref={scrollContainerRef}
        className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto px-4 sm:px-8 pb-4 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden max-w-[1600px] mx-auto"
      >
        {faqData.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-pressed={isActive}
              className={`snap-start flex-shrink-0 w-[280px] sm:w-[305px] lg:w-[318px] min-h-[345px] sm:min-h-[375px] rounded-[16px] p-6 sm:p-7 text-left flex flex-col transition-all duration-300 cursor-pointer bg-white ${
                isActive
                  ? "border-[1.5px] border-[#072149] shadow-[0_10px_28px_rgba(7,33,73,0.10)]"
                  : "border border-[#eae4d5] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-[#d4af37]/70 hover:shadow-[0_8px_24px_rgba(7,33,73,0.06)]"
              }`}
            >
              {/* Question Header */}
              <div className="min-h-[115px] sm:min-h-[125px] flex items-start">
                <h3
                  className={`font-sans text-[19px] sm:text-[21px] font-semibold leading-[1.35] transition-colors duration-300 ${
                    isActive ? "text-[#072149]" : "text-[#3b2b2f]"
                  }`}
                >
                  {item.question}
                </h3>
              </div>

              {/* Divider */}
              <div
                className={`w-full h-[1px] my-4 transition-colors duration-300 ${
                  isActive ? "bg-[#d4af37]/60" : "bg-[#eae4d5]"
                }`}
              />

              {/* Answer Body */}
              <p className="text-[14px] sm:text-[15px] text-[#4a4a4a] leading-[1.6] font-normal">
                {item.answer}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

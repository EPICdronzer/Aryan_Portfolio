'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Showcase Presets for Before / After Slider
const SLIDER_PRESETS = [
  {
    id: 'wall-restoration',
    name: 'Wall Restoration & Painting',
    before: '/gradient_change/slider_before.png',
    after: '/gradient_change/slider_after.png',
    tag: 'Architectural Restoration',
    description: 'Raw moldy cinder block wall restored into a clean, bright white finished surface.'
  },
  {
    id: 'color-grading',
    name: 'Color Grading & Lighting',
    before: '/gradient_change/step1.png',
    after: '/gradient_change/step5.png',
    tag: 'Cinema Color Grade',
    description: 'Flat camera log intake elevated to rich contrast and vibrant color tones.'
  },
  {
    id: 'master-polish',
    name: 'Denoise & Master Polish',
    before: '/gradient_change/step2.png',
    after: '/gradient_change/step6.png',
    tag: 'Ultra HD Finishing',
    description: 'Structure artifact cleanup to final cinema 4K master finish.'
  }
];

// 8 Steps Data for Step-by-Step Gradient Showcase
const STEPS = [
  {
    step: 1,
    number: '01',
    title: 'Raw Source',
    subtitle: 'Unprocessed original frame straight out of camera — no adjustments, flat log profile, full exposure and color data intact.',
    image: '/gradient_change/gc_step1.png',
    tag: 'STEP 01 OF 08',
    phase: 'RAW INPUT',
    details: [
      'Unprocessed Camera Original',
      'Flat Log Profile Baseline',
      'Full Dynamic Range Preserved',
      'Zero Adjustments Applied'
    ]
  },
  {
    step: 2,
    number: '02',
    title: 'White Balance & Color Temperature',
    subtitle: 'Color temperature corrected — skin tones neutralized, color cast removed, and ambient warmth balanced for natural accuracy.',
    image: '/gradient_change/gc_step2.png',
    tag: 'STEP 02 OF 08',
    phase: 'WHITE BALANCE',
    details: [
      'Kelvin Temperature Shift',
      'Skin Tone Cast Removal',
      'Tint Magenta / Green Trim',
      'Daylight 5500K Reference'
    ]
  },
  {
    step: 3,
    number: '03',
    title: 'Exposure & Luminance Control',
    subtitle: 'Fine-tuning brightness, shadow recovery, and highlight roll-off to achieve a cinematic dynamic range across the tonal spectrum.',
    image: '/gradient_change/gc_step3.png',
    tag: 'STEP 03 OF 08',
    phase: 'EXPOSURE',
    details: [
      'Master Exposure Lift (+0.6 EV)',
      'Shadow Recovery (+28%)',
      'Highlight Softening Roll-off',
      'Gamma 2.4 Rec.709 Mapping'
    ]
  },
  {
    step: 4,
    number: '04',
    title: 'Secondary Color Adjustments',
    subtitle: 'Isolating and targeting specific color ranges — background teal-blue push, skin hue protection, and selective object grading.',
    image: '/gradient_change/gc_step4.png',
    tag: 'STEP 04 OF 08',
    phase: 'SECONDARIES',
    details: [
      'Selective Hue / Sat Isolation',
      'Background Teal-Blue Push',
      'Skin Tone Vector Guard',
      'Object-Level Color Refinement'
    ]
  },
  {
    step: 5,
    number: '05',
    title: 'Saturation & Vibrance Tuning',
    subtitle: 'Boosting global vibrancy and selectively amplifying individual color channels to achieve rich, intentional tonal palette depth.',
    image: '/gradient_change/gc_step5.png',
    tag: 'STEP 05 OF 08',
    phase: 'SATURATION',
    details: [
      'Global Saturation Boost (+18)',
      'Vibrance Smart Amplification',
      'Per-Channel HSL Curve Edit',
      'Skin Tone Saturation Guard'
    ]
  },
  {
    step: 6,
    number: '06',
    title: 'Contrast & Tonal Depth',
    subtitle: 'Deepening midtone contrast with cinematic S-curve punch, adding shadow density and highlight separation for dramatic depth.',
    image: '/gradient_change/gc_step6.png',
    tag: 'STEP 06 OF 08',
    phase: 'CONTRAST',
    details: [
      'S-Curve Contrast Deepening',
      'Midtone Punch Enhancement',
      'Shadow Density Increase',
      'Highlight Separation Curve'
    ]
  },
  {
    step: 7,
    number: '07',
    title: 'Sharpness & Edge Definition',
    subtitle: 'Precision luma sharpening pass — bringing out edge clarity, skin texture detail and micro-contrast for cinema-ready HD output.',
    image: '/gradient_change/gc_step7.png',
    tag: 'STEP 07 OF 08',
    phase: 'SHARPNESS',
    details: [
      'Luma Sharpening Pass (Fine)',
      'Edge Definition Enhancement',
      'Skin Texture Detail Recovery',
      'Micro-Contrast Emphasis'
    ]
  },
  {
    step: 8,
    number: '08',
    title: 'Cinema Master',
    subtitle: 'The fully graded and finished result — all six grading stages combined into the final cinema-quality master deliverable.',
    image: '/gradient_change/slider_after.png',
    tag: 'STEP 08 OF 08',
    phase: 'FINAL OUTPUT',
    details: [
      'All Grade Stages Combined',
      'DCI-P3 Cinema Color Space',
      'Cinema 4K Master Deliverable',
      '100% Graded & Finished'
    ]
  }
];

export default function GradientChange() {
  // Section GSAP Ref
  const sectionRef = useRef(null);

  // Before / After Slider States
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderContainerRef = useRef(null);

  // Step-by-Step Showcase States
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isFullscreenModalOpen, setIsFullscreenModalOpen] = useState(false);
  const [showMobileDetails, setShowMobileDetails] = useState(false);

  const activeStep = STEPS[activeStepIndex];

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in section header elements
      gsap.fromTo('.gc-header', {
        opacity: 0,
        y: 30,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Reveal Before/After Slider Container
      gsap.fromTo('.gc-slider-card', {
        opacity: 0,
        y: 40,
        scale: 0.97,
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gc-slider-card',
          start: 'top 85%',
          once: true,
        },
      });

      // Reveal 6-Step Section
      gsap.fromTo('.gc-steps-container', {
        opacity: 0,
        y: 40,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gc-steps-container',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Slider Dragging Handlers
  const handleMove = useCallback((clientX) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  // Handle keyboard navigation for slider
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      setSliderPosition((prev) => Math.min(100, prev + 5));
    }
  };

  // Auto-play interval for 8 steps showcase
  useEffect(() => {
    let interval;
    if (isAutoPlaying && !isFullscreenModalOpen) {
      interval = setInterval(() => {
        setActiveStepIndex((prev) => (prev + 1) % STEPS.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, isFullscreenModalOpen]);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white overflow-hidden"
      id="gradient-change"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
        <div className="gc-header inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/70 border border-blue-500/40 text-cyan-300 text-xs font-bold tracking-widest uppercase backdrop-blur-md shadow-[0_0_20px_rgba(0,112,243,0.3)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          GRADIENT CHANGE
        </div>

        <h2 className="gc-header text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
          VISUAL <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(0,112,243,0.5)]">GRADIENT CHANGE</span> <br className="hidden sm:inline" /> &amp; COLOR MASTERY
        </h2>

        <p className="gc-header text-gray-400 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto px-2">
          Experience real-time visual evolution through our interactive Before &amp; After image comparison slider and step-by-step gradient color grading breakdown.
        </p>
      </div>

      {/* ======================================================== */}
      {/* SUB-SECTION 1: BEFORE / AFTER IMAGE COMPARISON SLIDER   */}
      {/* ======================================================== */}
      <div className="mb-20">
        {/* CENTER ALIGNED SUB-SECTION 01 HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-[11px] font-bold tracking-widest text-cyan-400 uppercase">
            ✦ SUB-SECTION 01
          </span>
          <h3 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Interactive Before / After Slider
          </h3>
          <p className="text-xs sm:text-base text-gray-400 max-w-xl mx-auto px-2">
            Drag the handle horizontally to compare raw footage against transformed final output in real time.
          </p>
        </div>

        {/* SLIDER CONTAINER */}
        <div
          ref={sliderContainerRef}
          className="gc-slider-card relative aspect-[4/3] sm:aspect-[16/10] md:h-[540px] w-full rounded-3xl overflow-hidden border border-white/15 bg-black/60 shadow-[0_20px_50px_rgba(0,0,0,0.8)] select-none touch-none cursor-ew-resize group"
          onMouseDown={(e) => {
            setIsDragging(true);
            handleMove(e.clientX);
          }}
          onTouchStart={(e) => {
            setIsDragging(true);
            handleMove(e.touches[0].clientX);
          }}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Before and After Image Comparison Slider"
        >
          {/* BASE / RIGHT IMAGE: BEFORE */}
          <div className="absolute inset-0 w-full h-full pointer-events-none select-none">
            <img
              src="/gradient_change/slider_before.png"
              alt="Before Transformation"
              className="w-full h-full object-cover block pointer-events-none select-none"
            />
            {/* BEFORE BADGE — hidden on mobile */}
            <div className="hidden sm:block absolute top-4 right-4 sm:top-5 sm:right-5 z-10 pointer-events-none">
              <span className="inline-flex items-center px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-black/80 backdrop-blur-md text-white font-black text-[10px] sm:text-xs tracking-widest border border-white/20 shadow-lg">
                BEFORE
              </span>
            </div>
          </div>

          {/* OVERLAY / LEFT IMAGE: AFTER */}
          <div
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img
              src="/gradient_change/slider_after.png"
              alt="After Transformation"
              className="w-full h-full object-cover block pointer-events-none select-none"
            />
            {/* AFTER BADGE — hidden on mobile */}
            <div className="hidden sm:block absolute top-4 left-4 sm:top-5 sm:left-5 z-10 pointer-events-none">
              <span className="inline-flex items-center px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#0070f3] backdrop-blur-md text-white font-black text-[10px] sm:text-xs tracking-widest shadow-[0_0_20px_rgba(0,112,243,0.8)] border border-blue-300/40">
                AFTER
              </span>
            </div>
          </div>

          {/* SLIDER DIVIDER LINE */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] z-20 pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          />

          {/* SLIDER HANDLE BUTTON */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-blue-600 shadow-[0_0_25px_rgba(255,255,255,0.8)] flex items-center justify-center border-2 border-blue-500 transition-transform duration-200 group-hover:scale-110">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" transform="rotate(90 12 12)" />
              </svg>
            </div>
          </div>

          {/* RATIO INDICATOR AT BOTTOM (STYLING MATCHES USER SCREENSHOT) */}
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-xl border border-white/15 px-4 py-1.5 rounded-full text-xs font-mono pointer-events-none z-30 flex items-center gap-2.5 shadow-2xl">
            <span className="text-[#00d8f6] font-extrabold tracking-wider">{Math.round(sliderPosition)}% AFTER</span>
            <span className="text-gray-500 font-light">|</span>
            <span className="text-white font-extrabold tracking-wider">{Math.round(100 - sliderPosition)}% BEFORE</span>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* SUB-SECTION 2: 6-STEP GRADIENT CHANGE SHOWCASE          */}
      {/* ======================================================== */}
      <div className="gc-steps-container">
        {/* CENTER ALIGNED SUB-SECTION 02 HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-2">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-[11px] font-bold tracking-widest text-cyan-400 uppercase">
            ✦ SUB-SECTION 02
          </span>
          <h3 className="text-xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            6-Step Image Transformation Breakdown
          </h3>
          <p className="text-xs sm:text-base text-gray-400 max-w-xl mx-auto px-2">
            Watch the step-by-step gradient evolution in real time or navigate using the controls.
          </p>

          {/* CENTERED AUTO PLAY CONTROL */}
          <div className="flex items-center justify-center pt-1">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all duration-300 border ${
                isAutoPlaying
                  ? 'bg-blue-600/30 text-cyan-300 border-blue-500/50 shadow-[0_0_15px_rgba(0,102,255,0.25)]'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-cyan-400 animate-pulse' : 'bg-gray-500'}`} />
              {isAutoPlaying ? 'Auto Playing (4s)' : 'Pause Auto Steps'}
            </button>
          </div>
        </div>

        {/* MOBILE EXCLUSIVE FUTURISTIC STEP INDICATOR BAR */}
        <div className="flex md:hidden items-center justify-between bg-white/[0.04] border border-white/15 rounded-2xl p-3 mb-6 backdrop-blur-xl shadow-lg">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-xs font-extrabold text-white tracking-wider">
              STEP {activeStep.number} OF 08
            </span>
          </div>

          {/* 8 Interactive Glowing Dots */}
          <div className="flex items-center gap-1.5">
            {STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setActiveStepIndex(i); setIsAutoPlaying(false); }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeStepIndex === i
                    ? 'w-6 bg-cyan-400 shadow-[0_0_10px_#00f0ff]'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Jump to step ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* MAIN DISPLAY AREA: STEP IMAGE & STEP TITLE DETAILS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl border border-white/15 bg-white/[0.02] backdrop-blur-xl p-4 sm:p-6 lg:p-8 shadow-2xl">
          {/* LEFT: STEP IMAGE SHOWCASE (7 COLS ON LARGE SCREENS) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-black/60 aspect-[16/10] group shadow-xl">
              {/* ALL IMAGES PRELOADED & STACKED — instant switch via opacity */}
              {STEPS.map((step) => (
                <img
                  key={step.step}
                  src={step.image}
                  alt={step.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-100 group-hover:scale-105 ${
                    activeStep.step === step.step ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transform: 'scale(1)', transition: 'opacity 100ms ease' }}
                />
              ))}



              {/* FULLSCREEN ZOOM BUTTON */}
              <button
                onClick={() => {
                  setIsFullscreenModalOpen(true);
                  setIsAutoPlaying(false);
                }}
                className="absolute bottom-4 right-4 z-10 p-2.5 rounded-full bg-black/70 text-white border border-white/20 opacity-80 hover:opacity-100 hover:bg-blue-600 transition-all"
                title="View Fullscreen Image"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT: STEP TITLE & DETAILS PANEL (5 COLS ON LARGE SCREENS) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-extrabold text-blue-400 font-block">
                  STEP {activeStep.number}
                </span>
                <div className="h-[2px] flex-1 bg-gradient-to-r from-blue-500/40 to-transparent" />
              </div>

              {/* STEP TITLE (CLEARLY DISPLAYED AS REQUESTED) */}
              <h4 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {activeStep.title}
              </h4>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {activeStep.subtitle}
              </p>

              {/* CHECKLIST DETAILS - COLLAPSIBLE ON MOBILE MODE */}
              <div className="pt-2 space-y-2.5">
                {/* READ MORE TOGGLE BUTTON FOR MOBILE ONLY (ALIGNED LEFT, NO GREY BOX, NO ARROWS) */}
                <div className="lg:hidden flex justify-start pt-1">
                  <button
                    onClick={() => setShowMobileDetails(!showMobileDetails)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-400/30 hover:bg-blue-500/20 transition-all"
                  >
                    {showMobileDetails ? 'Hide Details' : 'Read More'}
                  </button>
                </div>

                {/* PARAMETERS LIST: ALWAYS VISIBLE ON DESKTOP (lg:block), TOGGLED ON MOBILE MODE */}
                <div className={`${showMobileDetails ? 'block animate-fade-in' : 'hidden lg:block'} space-y-2 pt-1`}>
                  <h5 className="hidden lg:block text-xs font-bold uppercase tracking-wider text-gray-400">
                    Key Transformation Parameters:
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {activeStep.details.map((detail, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200 bg-white/5 border border-white/10 px-3 py-2 rounded-xl"
                      >
                        <svg className="w-4 h-4 text-cyan-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* PREVIOUS / NEXT NAVIGATION BUTTONS */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10 gap-3">
              <button
                onClick={() => {
                  setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : STEPS.length - 1));
                  setIsAutoPlaying(false);
                }}
                className="px-4 py-2 rounded-xl bg-white/5 text-gray-300 text-xs font-semibold hover:bg-white/10 hover:text-white border border-white/10 flex items-center gap-2 transition-all"
              >
                ← Prev Step
              </button>

              <div className="text-xs font-mono text-gray-400">
                <span className="text-white font-bold">{activeStep.step}</span> / {STEPS.length}
              </div>

              <button
                onClick={() => {
                  setActiveStepIndex((prev) => (prev + 1) % STEPS.length);
                  setIsAutoPlaying(false);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 shadow-[0_0_15px_rgba(0,102,255,0.4)] flex items-center gap-2 transition-all"
              >
                Next Step →
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP VIEW STEP SELECTOR GRID (PLACED BELOW CONTENT SHOWCASE BOX) */}
        <div className="hidden md:grid grid-cols-4 md:grid-cols-8 gap-2 mt-8">
          {STEPS.map((item, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={item.step}
                onClick={() => {
                  setActiveStepIndex(idx);
                  setIsAutoPlaying(false);
                }}
                className={`relative p-3.5 rounded-2xl text-left transition-all duration-300 flex flex-col justify-between border ${
                  isActive
                    ? 'bg-blue-600/15 border-blue-500 text-white shadow-[0_0_25px_rgba(0,102,255,0.25)] scale-[1.02]'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/25 hover:bg-white/10 hover:text-gray-200'
                }`}
              >
                {/* Active Indicator Top Bar */}
                {isActive && (
                  <div className="absolute top-0 left-3 right-3 h-[2px] bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full shadow-[0_0_8px_#0070f3]" />
                )}

                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-black px-2 py-0.5 rounded-md ${
                    isActive ? 'bg-blue-500 text-white' : 'bg-white/10 text-gray-400'
                  }`}>
                    {item.number}
                  </span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  )}
                </div>

                <p className={`text-xs font-semibold line-clamp-2 leading-snug ${
                  isActive ? 'text-white' : 'text-gray-300'
                }`}>
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* FULLSCREEN IMAGE MODAL */}
      {isFullscreenModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsFullscreenModalOpen(false)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] overflow-hidden rounded-2xl border border-white/20">
            <img
              src={activeStep.image}
              alt={activeStep.title}
              className="w-full h-full object-contain max-h-[85vh] mx-auto"
            />
            <div className="absolute top-4 right-4">
              <button
                onClick={() => setIsFullscreenModalOpen(false)}
                className="p-2 rounded-full bg-black/80 text-white hover:bg-red-600 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="hidden sm:block absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-4 rounded-xl text-center border border-white/10">
              <span className="text-blue-400 text-xs font-bold uppercase tracking-widest">{activeStep.tag}</span>
              <h4 className="text-lg font-bold text-white mt-1">{activeStep.title}</h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

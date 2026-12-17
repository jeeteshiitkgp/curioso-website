import Link from 'next/link';
import ProgramHeader from '@/components/ProgramHeader';

export const metadata = {
  title: "Unified Curriculum for Schools in India",
  description: "A structured curriculum connecting science, math, social sciences, and reasoning around real problems with classroom activities.",
  keywords: [
    "unified curriculum for schools",
    "integrated curriculum india",
    "interdisciplinary school curriculum",
    "nep 2020 integrated curriculum",
    "cross-subject curriculum india",
    "experiential school workbooks india",
  ],
  alternates: {
    canonical: "https://www.curioso.school/programs/unified-curriculum",
  },
  openGraph: {
    title: "Unified Curriculum for Schools in India | Curioso",
    description: "A structured curriculum connecting science, math, social sciences, and reasoning around real problems with classroom activities.",
    url: "https://www.curioso.school/programs/unified-curriculum",
  },
};

export default function UnifiedCurriculumPage() {
  const summaryMetrics = [
    {
      value: "Board-Mapped Units",
      detail: "Aligned to CBSE, ICSE, IB, and IGCSE concepts at your school's pace",
    },
    {
      value: "5 Connected Subjects",
      detail: "Science, math, social sciences, reasoning, and language taught as one thread",
    },
    {
      value: "Workbooks + Activities",
      detail: "Structured student sheets, classroom tasks, and teacher guides included",
    },
  ];

  const comparisonRows = [
    {
      dimension: "How Chapters Work",
      standard: "Separate subjects repeating disconnected facts",
      curioso: "Connected units anchored in one real-world problem",
    },
    {
      dimension: "Student Materials",
      standard: "Dense memorization textbooks and formula sheets",
      curioso: "Structured student workbooks paired with hands-on classroom activities",
    },
    {
      dimension: "Teacher Support",
      standard: "Isolated teachers working in silos",
      curioso: "Unified teacher guides plus weekly prep check-ins",
    },
    {
      dimension: "Board Fit",
      standard: "Rigid chapter pacing built for rote recall",
      curioso: "Mapped directly to CBSE, ICSE, IB, and IGCSE core concepts",
    },
    {
      dimension: "Extra Hardware",
      standard: "Expensive lab add-ons or boxed kits",
      curioso: "Zero extra hardware; runs in regular classrooms with everyday items",
    },
  ];

  const gustavConnections = [
    {
      subject: "Chemistry & Physics",
      focus: "Exothermic displacement (aluminum + iron oxide), intense heat energy vs. explosions, and melting points of structural metals.",
    },
    {
      subject: "Social Sciences",
      focus: "History, geography, civics, and economics: industrial scale, wartime logistics, why brute-force systems fail against asymmetric strategy.",
    },
    {
      subject: "Math & Engineering",
      focus: "Weight and load scale (1,300 tons on twin rail tracks), structural limits, and designing inside extreme physical constraints.",
    },
    {
      subject: "Language & Reasoning",
      focus: "Writing a clear engineering trade-off defense, separating verified facts from wartime claims, and debating design choices.",
    },
  ];

  const connectedTracks = [
    {
      num: "01",
      name: "Quantitative & Computing",
      detail: "Math, visual modeling, logic, and structured reasoning moving from physical action to symbols.",
    },
    {
      num: "02",
      name: "Physical & Living Systems",
      detail: "Physics, chemistry, biology, and real-world engineering practices tied to live observation.",
    },
    {
      num: "03",
      name: "Social Sciences",
      detail: "History, geography, civics, economics, and how societies, trade, and institutions actually work.",
    },
    {
      num: "04",
      name: "Human Behavior & Cognition",
      detail: "Critical thinking, spotting bias, ethics debates, and learning how we reason.",
    },
    {
      num: "05",
      name: "Language, Literature & Expression",
      detail: "Clear writing, reading arguments critically, and defending ideas out loud.",
    },
  ];

  const schoolSteps = [
    {
      step: "01 · Align With Your Syllabus",
      title: "Map to Your Board",
      desc: "We align every connected unit to your school's CBSE, ICSE, IB, or IGCSE syllabus and academic calendar.",
    },
    {
      step: "02 · Workbooks & Activity Guides",
      title: "Equip Regular Classrooms",
      desc: "Your teachers receive structured student workbooks, classroom activity guides, and everyday supply lists.",
    },
    {
      step: "03 · Ongoing Teacher Prep",
      title: "Weekly Check-Ins",
      desc: "Short weekly prep sessions support your faculty as they run connected lessons in regular periods.",
    },
  ];

  const faqs = [
    {
      question: "Does the Unified Curriculum replace our CBSE, ICSE, IB, or IGCSE board syllabus?",
      answer: "No. Every unit is mapped directly to your existing CBSE, ICSE, IB, or IGCSE concepts. Instead of teaching chapters in isolated silos, students learn the same core syllabus through connected real-world units, structured workbooks, and hands-on classroom activities.",
    },
    {
      question: "What do teachers and students actually receive?",
      answer: "Students receive structured printed workbooks combining concept prompts, problem framing, and reflection exercises. Teachers receive step-by-step classroom activity guides, everyday-item supply lists, and weekly prep check-ins with our curriculum team.",
    },
    {
      question: "How does a school implement the Unified Curriculum?",
      answer: "Every school decides its own scope and pace. We map the curriculum units to your board and support your teachers on whatever schedule works for your campus.",
    },
    {
      question: "We already have an ATL, STEM lab, or makerspace. How does this fit?",
      answer: "A lab handles dedicated building sessions. The Unified Curriculum strengthens your regular core classroom periods so science, math, social sciences, reasoning, and language reinforce each other every week, without buying extra lab kits.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-ivory min-h-screen w-full min-w-0 overflow-x-hidden">
        <ProgramHeader
          badge="Unified Curriculum"
          titlePrefix="One Structured,"
          titleHighlight="Unified Curriculum."
          subtitle="Replace isolated subject chapters with structured student workbooks, teacher guides, and hands-on classroom activities built around real-world problems."
          activeSlug="unified-curriculum"
        />

        {/* 3-Metric Summary Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-10 md:mb-14 relative z-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 bg-white rounded-2xl border border-slate-200 shadow-lg divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {summaryMetrics.map((metric) => (
              <div key={metric.value} className="p-5 sm:p-6">
                <p className="text-base sm:text-lg md:text-xl font-extrabold text-space">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24 space-y-10 md:space-y-16">
          {/* Section 1: Siloed Textbooks vs Curioso Unified Curriculum */}
          <section className="py-8 md:py-14 bg-white rounded-2xl sm:rounded-[2.5rem] px-5 sm:px-10 shadow-xl border border-slate-200">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-space tracking-tight leading-tight mb-3">
              Siloed Textbooks vs. Curioso Unified Curriculum
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-3xl mb-6">
              Add-on labs often stay separate from daily academics. Our Unified Curriculum brings structured books and hands-on activities straight into regular subjects so students see how ideas connect across rooms.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-200 bg-slate-50">
                    <th className="p-3 sm:p-4 text-xs sm:text-sm md:text-base font-extrabold text-space">
                      Area
                    </th>
                    <th className="p-3 sm:p-4 text-xs sm:text-sm md:text-base font-extrabold text-space">
                      Standard Siloed Textbooks
                    </th>
                    <th className="p-3 sm:p-4 text-xs sm:text-sm md:text-base font-extrabold text-electric bg-orange-50/70">
                      Curioso Unified Curriculum
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.dimension} className="border-b border-slate-200">
                      <td className="p-3 sm:p-4 text-xs sm:text-sm md:text-base font-bold text-space align-top">
                        {row.dimension}
                      </td>
                      <td className="p-3 sm:p-4 text-xs sm:text-sm md:text-base text-slate-600 font-medium align-top">
                        {row.standard}
                      </td>
                      <td className="p-3 sm:p-4 text-xs sm:text-sm md:text-base text-space font-semibold bg-orange-50/70 align-top">
                        {row.curioso}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Worked Example: The 1,300-Ton Schwerer Gustav Unit */}
          <section className="py-8 md:py-14 bg-white rounded-2xl sm:rounded-[2.5rem] px-5 sm:px-10 shadow-xl border border-slate-200">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-electric text-xs font-black uppercase tracking-wider mb-3">
              Sample Unit Inside the Curriculum
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-space tracking-tight leading-tight mb-6">
              The 1,300-Ton Schwerer Gustav: How One Problem Connects Four Subjects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-8">
              <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-7">
                <p className="text-base sm:text-lg font-extrabold text-space mb-2">
                  How do you stop a machine that is literally too big to be bombed?
                </p>
                <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                  During World War II, the Schwerer Gustav was a 1,300-ton railway gun, four stories tall, run by a crew of over 1,000 soldiers. Precision bombing did not exist yet, so standard airstrikes kept missing. Instead of dropping a bigger bomb, commandos used a simple mixture of two everyday powders: aluminum and iron oxide. No loud explosion to alert anyone. Just a silent, blinding 2,500°C chemical reaction (Thermite) that melted the massive iron gears into a useless block of slag in seconds.
                </p>
              </div>
              <div className="md:col-span-5 rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-950">
                <img
                  src="/images/school/schwerer-gustav-thermite.jpg"
                  alt="Illustration of the 1,300-ton Schwerer Gustav railway gun behind a gloved hand holding aluminum and iron oxide powders"
                  className="w-full aspect-square object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              {gustavConnections.map((item) => (
                <div
                  key={item.subject}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
                >
                  <p className="text-xs font-black uppercase tracking-wider text-electric mb-2">
                    {item.subject}
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-indigo-50/70 border border-indigo-200 p-5 sm:p-6">
              <p className="text-xs font-black uppercase tracking-wider text-indigo-800 mb-1.5">
                Safe Classroom Activity Paired With This Unit
              </p>
              <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                Classrooms never ignite thermite. Instead, the student workbook pairs the Gustav case with safe, everyday-material desk tests on structural load, design constraints, and material limits, followed by structured written defense prompts where students justify their engineering trade-offs.
              </p>
            </div>
          </section>

          {/* Section 3: The 5 Connected Tracks */}
          <section className="py-8 md:py-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-space tracking-tight leading-tight mb-3">
              Five Connected Subject Tracks
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-3xl mb-8">
              Every unit maps board syllabus goals across five connected tracks so concepts reinforce one another instead of living in separate notebooks.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {connectedTracks.map((track) => (
                <div
                  key={track.num}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col"
                >
                  <span className="text-xs font-black uppercase tracking-widest text-electric mb-2">
                    Track {track.num}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-space mb-2">
                    {track.name}
                  </h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                    {track.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: How We Work With Your School */}
          <section className="py-10 md:py-14 bg-space text-white rounded-2xl sm:rounded-[2.5rem] px-6 sm:px-10 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-8">
              How We Work With Your School
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {schoolSteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-indigo-950/50 border border-indigo-500/25 rounded-2xl p-6"
                >
                  <span className="text-xs font-black uppercase tracking-widest text-electric block mb-2">
                    {item.step}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Visible FAQ Section */}
          <section className="py-8 md:py-14 bg-white rounded-2xl sm:rounded-[2.5rem] px-5 sm:px-10 shadow-xl border border-slate-200">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-space tracking-tight leading-tight mb-8">
              Frequently Asked Questions: Unified Curriculum
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question} className="border-b border-slate-200 pb-6 last:border-b-0 last:pb-0">
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-space mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200 flex flex-wrap gap-4 items-center justify-between">
              <Link
                href="/programs/stem-lab"
                className="text-sm sm:text-base font-bold text-indigo-700 hover:text-electric transition-colors"
              >
                Next: STEM &amp; Innovation Lab Setup &rarr;
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-electric text-white font-bold text-sm sm:text-base hover:bg-orange-500 transition-colors shadow-lg"
              >
                Book a Curriculum Walkthrough
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

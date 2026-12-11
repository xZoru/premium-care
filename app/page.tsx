import Header from "@/components/Header";
import Contact from "@/components/Contact";
import ScrollAnimations from "@/components/ScrollAnimations";
import VisitSteps from "@/components/VisitSteps";

const services = [
  ["Consultations and assessments", "Time to explain your concerns, a careful look at your oral health, and a clear conversation about next steps."],
  ["Preventive oral care", "Guidance and preventive services that make everyday oral hygiene simpler to keep up."],
  ["General dental treatment", "Care for common dental needs, always following assessment and a plan you understand."],
  ["Orthodontic assessment", "A discussion of tooth alignment and bite concerns, with honest advice on suitable options."],
  ["Follow-up and referral", "After-care guidance, review appointments, and referrals when you need additional expertise."],
];

const steps: [string, string][] = [
  ["Listen and understand", "You have time to explain your concerns, expectations and history before any options are discussed."],
  ["Assess and explain", "We explain what we find and what we recommend, including purpose, process and follow-up."],
  ["Agree on a plan", "Your plan reflects your assessment and what the clinic is approved and equipped to provide. Questions are welcome."],
  ["Receive care with respect", "A welcoming space with careful attention to privacy, hygiene and comfort."],
  ["Follow up", "After-care information, review guidance, and a referral if your needs fall outside our scope."],
];

const values = [
  ["Patient respect", "Courtesy, dignity and consideration for each person's circumstances."],
  ["Professional practice", "Responsible clinical work, appropriate qualifications and continuing development."],
  ["Clear communication", "Assessments, care, costs and follow-up explained in plain language."],
  ["Safety and cleanliness", "Hygiene, infection prevention and safe handling built into daily operations."],
  ["Integrity", "Honesty about available services, the limits of care, and when to refer elsewhere."],
  ["Community-minded care", "Prevention and oral health education for individuals, families and the wider community."],
];

export default function Home() {
  return (
    <main id="top">
      <ScrollAnimations />
      <Header />

      {/* Hero */}
      <section className="hero-wash relative overflow-hidden">
        <div aria-hidden className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-sky/40 via-sky-soft to-transparent blur-2xl" />
        <div className="hero-text relative mx-auto max-w-6xl px-6 pb-32 pt-44 md:pb-44 md:pt-56">
          <p className="mb-6 text-navy">Dental and Orthodontic Care, Port Moresby</p>
          <h1 className="max-w-3xl font-display text-5xl font-light leading-[1.05] tracking-tight text-navy-deep sm:text-6xl md:text-7xl">
            Good care begins with listening.
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#contact" className="rounded-full bg-sun px-7 py-3.5 font-medium text-navy-deep transition hover:brightness-95">
              Ask about opening
            </a>
            <p className="text-navy">Opening 1 April 2027, subject to approvals.</p>
          </div>
        </div>
      </section>

      {/* Editorial intro */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-12">
        <h2 data-reveal className="font-display text-3xl font-light leading-snug text-navy-deep md:col-span-5 md:text-4xl">
          A dental clinic with a broader care vision.
        </h2>
        <div data-reveal className="max-w-xl space-y-5 text-lg leading-relaxed text-ink/80 md:col-span-6 md:col-start-7">
          <p>Premium Care Services Limited was founded to build healthcare around professional, reliable service, clear communication and a positive patient experience.</p>
          <p>We begin with Bright Smile Dental Clinic, so we can build our clinical service and patient relationships well before we grow. Each service is introduced only when the facilities, people, equipment and approvals are in place.</p>
        </div>
      </section>

      {/* Care: a magazine-style contents list, not cards */}
      <section id="care" className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 data-reveal className="font-display text-4xl font-light text-navy-deep md:text-5xl">What we plan to offer</h2>
          <p data-reveal className="mt-4 max-w-xl text-ink/70">
            The procedures available at opening will depend on clinical capability, equipment and the scope of our approvals.
          </p>
          <ul data-reveal-list className="mt-14 divide-y divide-navy/15 border-y border-navy/15">
            {services.map(([title, text]) => (
              <li key={title} data-reveal className="grid gap-3 py-8 md:grid-cols-12 md:gap-10">
                <h3 className="font-display text-2xl text-navy md:col-span-5">{title}</h3>
                <p className="max-w-xl leading-relaxed text-ink/75 md:col-span-6 md:col-start-7">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach: a real sequence, so numbered */}
      <section id="approach" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 data-reveal className="font-display text-4xl font-light text-navy-deep md:sticky md:top-12 md:text-5xl">
              What a visit looks like
            </h2>
          </div>
          <VisitSteps steps={steps} />
        </div>
      </section>

      {/* Who we serve: full-bleed pull quote */}
      <section className="bg-navy py-24 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-12">
          <p data-reveal className="font-display text-3xl font-light leading-snug md:col-span-7 md:text-5xl">
            For children, young people and adults, with care shaped around age, needs and circumstances.
          </p>
          <p data-reveal className="max-w-md leading-relaxed text-white/80 md:col-span-4 md:col-start-9 md:self-end">
            Routine advice, assessment of a dental concern, orthodontic information, or support through a planned course of treatment. We also want to help our community understand oral hygiene and prevention.
          </p>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="mx-auto max-w-6xl px-6 py-24">
        <h2 data-reveal className="font-display text-4xl font-light text-navy-deep md:text-5xl">How we work</h2>
        <dl data-reveal-list className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {values.map(([t, d]) => (
            <div key={t} data-reveal className="border-l-2 border-sky pl-6">
              <dt className="font-display text-xl text-navy">{t}</dt>
              <dd className="mt-2 max-w-md leading-relaxed text-ink/75">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Growth timeline */}
      <section id="future" className="bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 data-reveal className="font-display text-4xl font-light text-navy-deep md:text-5xl">Growing with care</h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-2">
            <li data-reveal className="border-t-2 border-sun pt-6">
              <p className="text-sm text-navy">1 April 2027</p>
              <h3 className="mt-2 font-display text-2xl text-navy">Bright Smile Dental Clinic</h3>
              <p className="mt-3 max-w-md leading-relaxed text-ink/75">Construction and permits are under way. We will open once the facility is complete and approvals are received.</p>
            </li>
            <li data-reveal className="border-t-2 border-sky pt-6">
              <p className="text-sm text-navy">A later phase</p>
              <h3 className="mt-2 font-display text-2xl text-navy">Medical check-ups and laboratory services</h3>
              <p className="mt-3 max-w-md leading-relaxed text-ink/75">We intend to pursue these only after the required licences are obtained and the facilities, qualified personnel, equipment and quality systems are ready.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden">
        <div aria-hidden className="absolute -bottom-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-sky/40 to-transparent blur-2xl" />
        <div className="relative mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 data-reveal className="font-display text-4xl font-light text-navy-deep md:text-5xl">Say hello</h2>
            <address className="mt-8 space-y-2 not-italic leading-relaxed text-ink/80">
              <p>Portion 00628 Taurama Road<br />Taurama Aquatic &amp; Indoor Centre<br />Port Moresby, NCD</p>
              <p><a className="text-navy underline-offset-4 hover:underline" href="tel:+67572420288">+675 7242 0288</a></p>
              <p><a className="text-navy underline-offset-4 hover:underline" href="mailto:info@premiumcarepng.com">info@premiumcarepng.com</a></p>
            </address>
          </div>
          <div className="md:col-span-6 md:col-start-7"><Contact /></div>
        </div>
      </section>

      <footer className="border-t border-navy/15 py-8 text-sm text-navy">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-6">
          <p>Premium Care Services Limited</p>
          <p>Services are introduced in line with approvals, equipment and qualified personnel.</p>
        </div>
      </footer>
    </main>
  );
}

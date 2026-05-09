import type { CSSProperties } from "react";
import card1 from "@/assets/verse-01-psalm22.webp";
import card2 from "@/assets/verse-02-psalm23.webp";
import card3 from "@/assets/verse-03-psalm118.webp";
import card4 from "@/assets/verse-04-psalm13.webp";
import card5 from "@/assets/verse-05-psalm30.webp";
import { useScrollMotion } from "@/hooks/useScrollMotion";

const TALLY_ID = "EkvQEr";

type CardTile = {
  src: string;
  alt: string;
  plate: string;
  psalm: string;
  top: number;
  left: number;
  width: number;
  rotate: number;
  origin: "left" | "right";
  delay: number;
};

const cards: CardTile[] = [
  {
    src: card5,
    alt: "Psalm 30 — Weeping may stay for the night, but joy comes in the morning.",
    plate: "I",
    psalm: "Ps. 30",
    top: 0,
    left: 0,
    width: 270,
    rotate: -1.2,
    origin: "left",
    delay: 0,
  },
  {
    src: card2,
    alt: "Psalm 23 — He leads me beside quiet waters.",
    plate: "II",
    psalm: "Ps. 23",
    top: 80,
    left: 400,
    width: 230,
    rotate: 2.2,
    origin: "right",
    delay: 80,
  },
  {
    src: card4,
    alt: "Psalm 13 — How long, Lord? Will you forget me forever?",
    plate: "III",
    psalm: "Ps. 13",
    top: 540,
    left: 50,
    width: 320,
    rotate: -0.6,
    origin: "left",
    delay: 160,
  },
  {
    src: card1,
    alt: "Psalm 22 — My God, my God, why have you forsaken me?",
    plate: "IV",
    psalm: "Ps. 22",
    top: 600,
    left: 430,
    width: 210,
    rotate: 1.8,
    origin: "right",
    delay: 240,
  },
  {
    src: card3,
    alt: "Psalm 118 — This is the day the Lord has made.",
    plate: "V",
    psalm: "Ps. 118",
    top: 1180,
    left: 100,
    width: 280,
    rotate: -1.8,
    origin: "left",
    delay: 320,
  },
];

const faqs = [
  {
    q: "What books of the Bible does Verse use?",
    a: "Starting with the Psalms — three thousand years of poetry that name nearly every human emotion. More books will follow.",
  },
  {
    q: "Is this powered by AI?",
    a: "Yes. Verse pairs your sentence with a verse from the corpus. The verses themselves are unchanged. The technology's job is finding, not interpreting.",
  },
  {
    q: "When does it launch?",
    a: "Beta in July 2026. Pre-order grants lifetime access — including all future books and features.",
  },
  {
    q: "Can I get a refund?",
    a: "Yes. Refund anytime, through 30 days after beta launch.",
  },
  {
    q: "Why is it $7 for lifetime?",
    a: "Lifetime access is for the first readers — those who pre-order before beta. After launch, Verse moves to monthly. Lifetime stays lifetime for everyone who joined before.",
  },
];

const Index = () => {
  useScrollMotion();

  return (
    <div className="min-h-screen text-ink font-display">
      {/* MASTHEAD */}
      <header
        data-sticky
        className="sticky top-0 z-40 bg-background border-b border-ink-tertiary/40 transition-[padding] duration-300 data-[scrolled=true]:py-2 data-[scrolled=false]:py-5"
      >
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 flex items-baseline justify-between">
          <a href="#top" className="text-xl tracking-tight italic">Verse</a>
          <span className="meta-label hidden md:inline">Issue 01 · Pre-launch</span>
          <span className="meta-label">madoros studio</span>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="border-b border-ink-tertiary/40">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 pt-20 md:pt-32 pb-20 md:pb-28 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-2">
            <div data-reveal className="meta-label">№ 001</div>
          </div>
          <div className="md:col-span-8">
            <h1 className="font-display text-[44px] md:text-[78px] leading-[1.02] tracking-[-0.015em] text-ink lowercase">
              <span data-reveal className="block">a verse for what</span>
              <span
                data-reveal
                className="block"
                style={{ transitionDelay: "120ms" }}
              >
                you&rsquo;re feeling
              </span>
              <span
                data-reveal
                className="block italic text-ink-secondary"
                style={{ transitionDelay: "240ms" }}
              >
                today.
              </span>
            </h1>
            <p
              data-reveal
              className="mt-10 md:mt-14 text-xl md:text-2xl leading-relaxed text-ink-secondary max-w-[34ch] md:max-w-[42ch]"
              style={{ transitionDelay: "360ms" }}
            >
              Write a sentence. Receive a verse, chosen for you, made into a card.
            </p>
            <div
              data-reveal
              className="mt-12 md:mt-16 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8"
              style={{ transitionDelay: "480ms" }}
            >
              <button
                data-tally-open={TALLY_ID}
                data-tally-layout="modal"
                data-tally-width="480"
                className="inline-flex items-center justify-center border border-ink px-7 py-4 text-lg leading-none text-ink hover:bg-ink hover:text-background transition-colors duration-300 cursor-pointer"
                style={{ borderRadius: 2 }}
              >
                Get lifetime access — $7
              </button>
            </div>
          </div>
          <div className="md:col-span-2 hidden md:flex flex-col items-end justify-end">
            <div data-reveal className="meta-label text-right">A periodical of<br/>received verses</div>
          </div>
        </div>
      </section>

      {/* CARDS COLLECTION */}
      <section className="border-b border-ink-tertiary/40 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="grid md:grid-cols-12 gap-10 mb-16 md:mb-24">
            <div className="md:col-span-3">
              <div data-reveal className="meta-label">Plate I — V</div>
            </div>
            <div className="md:col-span-7">
              <p
                data-reveal
                className="text-2xl md:text-3xl leading-snug italic text-ink-secondary"
                style={{ transitionDelay: "120ms" }}
              >
                Cards Verse makes. Each one a verse that has held humans for three thousand years.
              </p>
            </div>
          </div>

          <div className="relative mx-auto max-w-[680px] flex flex-col gap-12 md:block md:h-[1700px]">
            {cards.map((c, i) => (
              <figure
                key={c.psalm}
                data-reveal
                className="card-tile"
                style={
                  {
                    "--md-top": `${c.top}px`,
                    "--md-left": `${c.left}px`,
                    "--md-width": `${c.width}px`,
                    "--card-rotate": `${c.rotate}deg`,
                    "--enter-x": c.origin === "left" ? "-48px" : "48px",
                    "--enter-y": "56px",
                    transitionDelay: `${c.delay}ms`,
                    zIndex: i,
                  } as CSSProperties
                }
              >
                <img
                  src={c.src}
                  alt={c.alt}
                  className="w-full h-auto block"
                  loading="lazy"
                />
                <figcaption className="meta-label mt-3">
                  Plate {c.plate} · {c.psalm}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="border-b border-ink-tertiary/40">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="grid md:grid-cols-12 gap-10 mb-16 md:mb-20">
            <div className="md:col-span-3">
              <div data-reveal className="meta-label">The method</div>
            </div>
            <div className="md:col-span-7">
              <h2
                data-reveal
                className="text-3xl md:text-5xl leading-tight tracking-tight"
                style={{ transitionDelay: "100ms" }}
              >
                Three steps. <span className="italic text-ink-secondary">No more.</span>
              </h2>
            </div>
          </div>

          <ol className="grid md:grid-cols-3 gap-12 md:gap-16">
            {[
              { n: "I", title: "Tell us how you feel.", body: "A sentence is enough. No filtering." },
              { n: "II", title: "A verse finds you.", body: "From three thousand years of words, one meets where you are now." },
              { n: "III", title: "Keep it as a card.", body: "Save it, share it, return to it." },
            ].map((s, i) => (
              <li
                key={s.n}
                data-reveal
                className="flex flex-col"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="meta-label mb-6">Step {s.n}</div>
                <div className="rule mb-6 w-12" />
                <h3 className="text-2xl md:text-[28px] leading-snug mb-4">{s.title}</h3>
                <p className="text-lg leading-relaxed text-ink-secondary italic">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DIFFERENTIATORS */}
      <section className="border-b border-ink-tertiary/40">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 py-20 md:py-32">
          <div className="grid md:grid-cols-12 gap-10 mb-16 md:mb-24">
            <div className="md:col-span-3">
              <div data-reveal className="meta-label">A note on what this is not</div>
            </div>
            <div className="md:col-span-8">
              <p
                data-reveal
                className="text-2xl md:text-[34px] leading-[1.25] text-ink"
                style={{ transitionDelay: "100ms" }}
              >
                Verse is not a Bible app, not a wellness tool, not a study plan. <span className="italic text-ink-secondary">It sits in its own quiet category.</span>
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-10 md:gap-6">
            {[
              {
                k: "i.",
                t: "One verse.",
                t2: "One moment.",
                b: "Not a feed. Not a study plan. Just what meets you today.",
                mt: "",
              },
              {
                k: "ii.",
                t: "Words that",
                t2: "have lasted.",
                b: "These verses are three thousand years old. They’ve held people through worse.",
                mt: "md:mt-16",
              },
              {
                k: "iii.",
                t: "No fixing.",
                t2: "Just meeting.",
                b: "Verse won’t tell you to cheer up. It will name what you’re already feeling.",
                mt: "md:mt-32",
              },
            ].map((a, i) => (
              <article
                key={a.k}
                data-reveal
                className={`md:col-span-4 ${a.mt}`}
                style={{ transitionDelay: `${i * 140}ms` }}
              >
                <div className="meta-label mb-5">{a.k}</div>
                <h3 className="text-2xl md:text-[26px] leading-snug mb-5">
                  {a.t}<br/>{a.t2}
                </h3>
                <p className="text-lg leading-relaxed text-ink-secondary">{a.b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRE-ORDER */}
      <section className="border-b border-ink-tertiary/40">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 py-20 md:py-32 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <div data-reveal className="meta-label">Pre-order</div>
          </div>
          <div className="md:col-span-7">
            <p
              data-reveal
              className="text-3xl md:text-5xl leading-[1.15] tracking-tight"
            >
              Lifetime access for <span className="italic">$7.</span>
            </p>
            <p
              data-reveal
              className="mt-8 text-xl leading-relaxed text-ink-secondary max-w-[44ch]"
              style={{ transitionDelay: "100ms" }}
            >
              Pay once. Use forever. Includes all future books and features. Refund anytime, through 30 days after beta launch.
            </p>

            <dl
              data-reveal
              className="mt-12 md:mt-16 grid sm:grid-cols-2 gap-8 md:gap-6 max-w-[640px]"
              style={{ transitionDelay: "200ms" }}
            >
              <div>
                <dt className="meta-label mb-2">Beta</dt>
                <dd className="text-xl">July 2026</dd>
              </div>
              <div>
                <dt className="meta-label mb-2">Refund until</dt>
                <dd className="text-xl">30 days after launch</dd>
              </div>
            </dl>

            <button
              data-reveal
              data-tally-open={TALLY_ID}
              data-tally-layout="modal"
              data-tally-width="480"
              className="mt-12 md:mt-16 inline-flex items-center justify-center border border-ink px-8 py-4 text-lg leading-none text-ink hover:bg-ink hover:text-background transition-colors duration-300 cursor-pointer"
              style={{ borderRadius: 2, transitionDelay: "300ms" }}
            >
              Get lifetime access — $7
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-ink-tertiary/40">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 py-20 md:py-32 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <div data-reveal className="meta-label">Questions</div>
          </div>
          <div className="md:col-span-8">
            <dl>
              {faqs.map((f, i) => (
                <div
                  key={f.q}
                  data-reveal
                  className={`py-8 md:py-10 ${i !== 0 ? "border-t border-ink-tertiary/40" : ""}`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <dt className="text-xl md:text-2xl mb-4 leading-snug">{f.q}</dt>
                  <dd className="text-lg leading-relaxed text-ink-secondary italic max-w-[60ch]">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 py-16 flex items-end justify-between">
          <span className="text-2xl italic">Verse</span>
          <div className="flex flex-col items-end gap-2">
            <span className="meta-label">
              Correspondence — <a href="mailto:madoros.studio@gmail.com" className="hover:text-ink transition-colors">madoros.studio@gmail.com</a>
            </span>
            <span className="meta-label">© 2026 madoros studio</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

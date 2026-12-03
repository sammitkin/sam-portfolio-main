import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  DesktopIndex,
  ExternalButton,
  Flow,
  Metrics,
  MobileIndex,
  More,
  NextCase,
  No,
  Pad,
  PhoneRow,
  Points,
  Prose,
  Quote,
  Section,
  SubHeading,
  Table,
  WideImage,
  Yes,
  useActiveSection,
  type SectionDef,
} from "../components/case2/CaseKit";
import { Evidence, Wrap } from "../components/layout/Wrap";
import { Zoomable } from "../components/case2/Lightbox";
import { img, SIZES } from "../data/caseImages";
import { usePageMeta } from "../lib/usePageMeta";

const PROTOTYPE_URL =
  "https://www.figma.com/proto/xxOP7m8bagR3tfM7vdBKXf/End-to-End-Application?node-id=113-49&starting-point-node-id=113-49&scaling=scale-down";

const SECTIONS: SectionDef[] = [
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "branding", label: "Branding" },
  { id: "decision", label: "Key decision" },
  { id: "testing", label: "Testing" },
  { id: "iteration", label: "Iteration" },
  { id: "next", label: "What’s next" },
];
const IDS = SECTIONS.map((s) => s.id);

const LOOP: [string, string][] = [
  ["Overdue", "bg-[#ffd7d0] text-[#9e2f1f]"],
  ["Contacted", "bg-[#e4ded2] text-[#262626]"],
  ["Replied", "bg-[#262626] text-white"],
  ["Rebooked", "bg-[#0b0b0b] text-white"],
  ["Visit logged", "bg-white text-ink"],
  ["✓ On track", "bg-white text-[#067647]"],
];

function Loop({ onPaper = false }: { onPaper?: boolean }) {
  return (
    <ol className="flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-3">
      {LOOP.map(([label, cls]) => (
        <li key={label}>
          <span
            className={`inline-flex rounded-full px-3.5 py-[7px] font-ui text-[13px] font-semibold md:text-[15px] lg:px-5 lg:py-2.5 lg:text-[20px] ${cls} ${onPaper && cls.includes("bg-white") ? "shadow-[inset_0_0_0_1px_var(--color-hair)]" : ""}`}
          >
            {label}
          </span>
        </li>
      ))}
    </ol>
  );
}

const META = [
  ["Role", "Solo UX/UI designer"],
  ["Timeline", "Sep 7 – Oct 11, 2026"],
  ["Context", "Designlab capstone, not a client project"],
  ["Status", "MVP in development, not launched"],
];

const GLANCE: { label: string; kind?: "tested" | "hypothesis"; body: string }[] = [
  { label: "Problem", body: "Barbers keep each client’s rhythm in their head, so they notice a regular is gone weeks too late." },
  { label: "What I did", body: "6 interviews, a competitor review, lo-fi and hi-fi prototypes, two test rounds." },
  { label: "Result, tested", kind: "tested", body: "42 of 45 task attempts without a hint in round two. Average ease 4.6 out of 5." },
  { label: "Open risk, hypothesis", kind: "hypothesis", body: "After texting, the job felt done. New check-ins aim to fix that; they’re not tested yet." },
];

const DECISION = [
  { k: "A", title: "Sort label", body: "“Sorted by weeks past each client’s usual visit.” Added after round one, when nobody knew why Mike was first.", top: "18%", side: "left" },
  { k: "B", title: "Late badge", body: "Weeks past each client’s own rhythm, not a score.", top: "24.8%", side: "right" },
  { k: "C", title: "Rhythm bar", body: "Usual gap against time since the last visit.", top: "28.9%", side: "left" },
  { k: "D", title: "“Why this order?”", body: "Calls the ranking a suggestion. Liam didn’t want the app deciding for him.", top: "75.2%", side: "left" },
];

function Marker({ k, className = "", style }: { k: string; className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden="true"
      style={style}
      className={`flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] font-extrabold text-white md:size-7 md:text-[13px] ${className}`}
    >
      {k}
    </span>
  );
}

export function Frant() {
  usePageMeta({
    title: "Frant Case Study — Sam Mitkin",
    description:
      "Frant: an iOS app that helps independent barbers keep their regulars. Six interviews, two rounds of usability testing, a 22-screen prototype and UI kit.",
    path: "/frant",
  });
  const active = useActiveSection(IDS);

  return (
    <>
      <MobileIndex sections={SECTIONS} active={active} />

      {/* Intro */}
      <Wrap as="header" className="pt-6 md:pt-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:pt-12">
        <p className="text-[14px] font-bold lg:col-span-12 lg:text-[15px]">
          <Link to="/#work" className="pf-link text-graphite hover:text-ink">
            Work
          </Link>{" "}
          <span aria-hidden="true" className="text-graphite">
            /
          </span>{" "}
          Frant
        </p>
        <div className="mt-7 lg:col-span-8 lg:mt-12">
          <p className="flex items-center gap-2.5 text-[15px] font-extrabold md:gap-3 md:text-[17px]">
            <span aria-hidden="true" className="size-3 rounded-full bg-frant md:size-4" />
            Frant, an iOS app designed end to end
          </p>
          <h1 className="mt-4 text-[44px] font-extrabold leading-[0.96] tracking-[-0.055em] md:mt-6 md:text-[64px] lg:text-[clamp(64px,5.85vw,84px)] lg:leading-[0.95]">
            Helping barbers notice when regulars stop coming back.
          </h1>
          <p className="mt-5 max-w-[40em] text-[14px] font-medium leading-[1.5] text-graphite md:text-[15px]">
            I designed a priority list that explains who needs attention, then explored what happens after a message is
            sent.
          </p>
          <ExternalButton href={PROTOTYPE_URL} label="Try the prototype" className="mt-7" />
        </div>
        <dl className="mt-7 border-t-2 border-ink md:grid md:grid-cols-2 md:gap-x-6 lg:col-span-4 lg:mt-0 lg:block">
          {META.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 border-b border-hair py-[11px] lg:gap-4 lg:py-[13px]">
              <dt className="text-[14px] font-medium text-graphite lg:text-[15px]">{k}</dt>
              <dd className="text-right text-[14px] font-extrabold lg:text-[15px]">{v}</dd>
            </div>
          ))}
        </dl>
      </Wrap>

      {/* Product showcase: straight-edged Frant band */}
      <section aria-label="Frant screens" className="mt-10 bg-frant md:mt-14 lg:mt-16">
        <div className="mx-auto grid h-[400px] max-w-[1440px] grid-cols-2 items-start gap-3.5 overflow-hidden px-5 pt-8 md:h-[560px] md:grid-cols-3 md:gap-6 md:px-10 md:pt-12 lg:h-[640px] lg:grid-cols-12 lg:px-[72px] lg:pt-14">
          <img
            src={img("frant/home", "").src}
            srcSet={img("frant/home", "").srcSet}
            sizes={SIZES.band}
            width={440}
            height={956}
            alt="Frant Home: three regulars are past their usual visit"
            fetchPriority="high"
            className="block w-full rounded-t-[26px] md:rounded-t-[36px] lg:col-span-4 lg:max-w-[380px] lg:justify-self-center lg:rounded-t-[44px] lg:shadow-[0_-20px_60px_-30px_rgba(110,24,10,0.6)]"
          />
          <img
            src={img("frant/visit-logged", "").src}
            srcSet={img("frant/visit-logged", "").srcSet}
            sizes={SIZES.band}
            width={440}
            height={956}
            alt="Client profile after a visit is logged: On track"
            className="mt-12 block w-full rounded-t-[26px] md:mt-24 md:rounded-t-[36px] lg:col-span-4 lg:mt-[176px] lg:max-w-[340px] lg:justify-self-center lg:rounded-t-[40px] lg:shadow-[0_-20px_60px_-30px_rgba(110,24,10,0.6)]"
          />
          <div className="hidden md:block md:pt-6 lg:col-span-4 lg:pt-[72px]">
            <p className="mb-5 text-[18px] font-extrabold lg:mb-6 lg:text-[24px]">The loop Frant tracks</p>
            <Loop />
            <p className="mt-7 text-[18px] font-bold leading-[1.45] lg:mt-9 lg:text-[24px] lg:leading-[1.35]">22 hi-fi screens, three linked flows, one UI kit.</p>
          </div>
        </div>
      </section>
      <section aria-label="The loop Frant tracks" className="px-5 pt-6 md:hidden">
        <p className="mb-3 text-[15px] font-extrabold">The loop Frant tracks</p>
        <Loop onPaper />
        <p className="mt-3.5 text-[15px] font-bold leading-[1.45]">22 hi-fi screens, three linked flows, one UI kit.</p>
      </section>

      {/* At a glance */}
      <Wrap as="section" aria-label="At a glance" className="grid gap-5 pt-12 md:grid-cols-2 md:gap-6 md:pt-16 lg:grid-cols-4 lg:pt-20">
        {GLANCE.map((g) => (
          <div key={g.label} className="border-t-2 border-ink pt-4">
            {g.kind ? (
              <Evidence kind={g.kind} className="text-[15px]">
                {g.label}
              </Evidence>
            ) : (
              <p className="text-[15px] font-extrabold">{g.label}</p>
            )}
            <p className="mt-2.5 text-[16px] font-medium leading-[1.5] lg:text-[17px]">{g.body}</p>
          </div>
        ))}
      </Wrap>

      <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-12 lg:gap-x-6 lg:px-[72px]">
        <DesktopIndex sections={SECTIONS} active={active} />
        <div className="min-w-0 lg:col-span-9 lg:col-start-4">
          {/* 1 Problem */}
          <Section id="problem" kicker="Problem">
            <Pad>
              <Quote size="l" by="Mauri, solo barber, one of six interviews">
                Honestly, just memory. I’ve been cutting him forever. There wasn’t anything that told me.
              </Quote>
              <Points
                items={[
                  { title: "They notice too late", body: "Mauri noticed after six weeks, Stacey after four months." },
                  { title: "They can’t tell who’s first", body: "Several late clients, no way to choose." },
                  { title: "Reaching out feels pushy", body: "A text can sound desperate." },
                ]}
              />
              <WideImage
                className="md:max-w-[640px]"
                img={img("frant/affinity", "Affinity map with nine clusters, from noticing happens reactively to business and client data habits, with quotes from each participant")}
                caption="Affinity map: nine clusters from six interviews. Noticing late, no priority order and discomfort with outreach became the three problems Frant had to solve together."
              />
              <More label="More on the interviews">
                <Prose>
                  <p>
                    Frant is an iOS app that helps independent barbers notice when a regular is overdue, see why and reach
                    out in their own words. I’m a working barber, so I started with a question from my own chair: why do
                    regular clients slip away without anyone noticing in time?
                  </p>
                  <p>
                    I interviewed six people: three solo barbers and hairstylists, two shop owners and one commission
                    barber. I wasn’t testing an idea yet. I wanted to see how they notice that a regular has gone quiet.
                  </p>
                  <p>
                    The solo participants knew each client’s rhythm by heart. Mauri knew one regular came every two or
                    three weeks. Liam had a color client who came every four weeks for years. None of it was written down.
                  </p>
                  <p>
                    Because the knowledge lived in memory, people noticed late and by accident. Mauri realized a regular
                    was missing after about six weeks, while looking at a slow week. Stacey only noticed a client was gone
                    when that client messaged her four months later.
                  </p>
                  <p>
                    I grouped the notes into an affinity map with nine clusters. Three problems kept showing up together,
                    and they were linked: a perfect list of overdue clients wouldn’t help if the barber still felt awkward
                    sending the text. Frant had to help with noticing, choosing and reaching out.
                  </p>
                </Prose>
                <Table
                  head={["Item", "Detail"]}
                  rows={[
                    ["Platform", "iOS, mobile first"],
                    ["Timeline", "Sep 7 – Oct 11, 2026 · about 100 hours"],
                    ["Context", "Designlab UX Academy capstone, not a client project"],
                    ["Tools", "Figma, FigJam, Figma mobile app"],
                  ]}
                />
              </More>
            </Pad>
          </Section>

          {/* 2 Research */}
          <Section id="research" kicker="Research" title="What I learned from the barber interviews">
            <Pad>
              <Prose className="mt-6">
                <p>
                  From the six interviews, I learned that independent barbers often remember when their regular clients
                  usually come in, but they don’t always notice when someone stops coming back. Some shop owners already
                  had reports and client data, but that didn’t help them decide who needed attention first. I wanted Frant
                  to make that decision easier by showing which clients were overdue, how late they were compared to their
                  usual schedule, and why they were on the list.
                </p>
              </Prose>
              <Table
                head={["App", "For lapsed clients", "Ranks by each client’s rhythm", "Says why"]}
                rows={[
                  ["SQUIRE", "A count of lapsed clients", <No />, <No />],
                  ["Booksy", "“Slipping Away” group", <No />, <No />],
                  ["Vagaro", "Tags, open-slot promos", <No />, <No />],
                  [
                    <span className="inline-flex items-center gap-2.5 text-[20px] tracking-[-0.03em] md:text-[24px]">
                      <span aria-hidden="true" className="size-3 rounded-full bg-frant" />
                      Frant
                    </span>,
                    "Ranked list of overdue regulars",
                    <Yes />,
                    <Yes />,
                  ],
                ]}
                highlightLast
              />
              <SubHeading>The main user flow</SubHeading>
              <Prose className="mt-4">
                <p>
                  I mapped the core job for Andre, my primary persona, before drawing screens. Two decisions shape the
                  flow: he can stop before reaching out, and a client with no reply stays on the overdue list instead of
                  disappearing.
                </p>
              </Prose>
              <WideImage
                className="md:max-w-[640px]"
                img={img("frant/userflow", "User flow: Andre opens the app, finds overdue clients, reviews a client profile, sends an editable message, and marks the client as rebooked or keeps them on the overdue list")}
                caption="User flow for the core job. Solid arrows are the main path; dashed arrows are alternate paths and loops back."
              />
              <More label="More on research and scope">
                <Prose>
                  <p>
                    The two shop owners challenged my first idea. Jorge already used Vagaro reports and sent filtered
                    campaigns. His problem was too much information, not too little.
                  </p>
                </Prose>
                <Quote by="Jorge, shop owner">You can spend forever looking at reports. I don’t need fifty things.</Quote>
                <Quote by="Cray, shop owner">If somebody showed me one thing and said, ‘This needs attention today,’ maybe.</Quote>
                <Prose className="mt-8">
                  <p>
                    Next I compared SQUIRE, Booksy and Vagaro. All three already group lapsed clients in some way. In my
                    own SQUIRE account, the client screen showed 13 lapsed clients as a number. I couldn’t open that list
                    or sort it by last visit.
                  </p>
                </Prose>
                <Table
                  head={["App", "What it offers for lapsed clients", "Ranks regulars by their own rhythm", "Explains why"]}
                  rows={[
                    ["SQUIRE", "Engage and Smart Rebooking. Lapsed clients shown as a count.", <No />, <No />],
                    ["Booksy", "A “Slipping Away” client group.", <No />, <No />],
                    ["Vagaro", "Client tags and an AI tool that promotes open slots.", <No />, <No />],
                    ["Frant", "A ranked list of overdue regulars, one client at a time.", <Yes />, <Yes />],
                  ]}
                  highlightLast
                  caption="Broad lapsed buckets are common. A ranked, explained list per client was missing. That became the gap: who needs me now, why and what do I do next?"
                />
                <Prose className="mt-8">
                  <p>
                    Owners had staff, tools and a different pain, so I focused on solo and independent barbers. My
                    personas kept every later decision honest about who Frant is for, and who it isn’t for.
                  </p>
                </Prose>
                <Points
                  columns={2}
                  items={[
                    {
                      label: "Primary persona",
                      title: "Andre Ruiz, solo barber",
                      body: "A composite of Mauri, Liam and Stacey. He knows his regulars by heart, notices gaps late, and wants to reach out without sounding like marketing.",
                    },
                    {
                      label: "Secondary persona, MVP boundary",
                      title: "Devon Price, commission barber",
                      body: "Based on one commission barber. His real problem is that the shop owns his client data. Frant doesn’t solve that. My first draft implied it did, so I rewrote it with a clear scope limit.",
                    },
                  ]}
                />
                <SubHeading>The core loop</SubHeading>
                <Prose className="mt-4">
                  <p>
                    I designed one loop and kept everything else light. Frant finds regulars who are past their usual
                    rhythm, explains why, helps the barber reach out and tracks what happens next.
                  </p>
                </Prose>
                <Flow steps={["See who’s overdue", "Understand why", "Reach out", "Track the result"]} caption="The one loop the MVP was built around." />
                <Points
                  items={[
                    {
                      label: "Decision",
                      title: "Frant never sends on its own",
                      body: "It opens iOS Messages with an editable draft. The barber presses Send from his own number. An automatic message would make outreach feel like marketing.",
                    },
                    {
                      label: "Decision",
                      title: "A visible rule over AI",
                      body: "A client is overdue when last visit plus usual rhythm has passed. The barber sets that rhythm and can change it. No black box.",
                    },
                    {
                      label: "Decision",
                      title: "Left out on purpose",
                      body: "Booking, payments and a client marketplace. Booking apps already do those jobs, and competing would have spread 100 hours thin.",
                    },
                  ]}
                />
                <SubHeading>How the scope changed</SubHeading>
                <Prose className="mt-4">
                  <p>
                    My first sitemap had only three screens. My mentor said it was too narrow to read as a real product,
                    so I added client management and onboarding, plus Schedule, Inbox and Billing as light shells.
                  </p>
                  <p>
                    In hi-fi I cut Inbox and Billing. Inbox would copy the Messages app barbers already use. Billing pulled
                    Frant toward a booking and POS product. The product got smaller, and its promise got clearer.
                  </p>
                </Prose>
                <Table
                  head={["Version", "What it covered", "Why it changed"]}
                  rows={[
                    ["Sitemap v1", "Three screens: the retention core only.", "Mentor feedback: too narrow to read as a real product."],
                    ["Sitemap v2", "Added onboarding and client management. Schedule, Inbox and Billing as light shells.", "Showed a full product shell around the same core."],
                    ["Hi-fi", "Three tabs: Home, Clients, Schedule.", "Cut Inbox and Billing. They pulled away from retention."],
                  ]}
                  highlightLast
                />
              </More>
            </Pad>
          </Section>

          {/* Branding */}
          <Section id="branding" kicker="Branding" title="A brand for independent barbers">
            <Pad>
              <Prose className="mt-6">
                <p>
                  I wanted Frant to feel professional but still personal. It should be a tool an independent barber can
                  trust and use between clients, without feeling like complicated business software.
                </p>
                <p>
                  Frant’s brand values are personal, clear, independent, effortless and confident. The lowercase wordmark
                  gives the product a professional base. The coral organic form adds warmth and is the signal people
                  recognize: it works on its own as the app icon when the wordmark is too small to read.
                </p>
              </Prose>
              <WideImage img={img("frant/logo", "Frant logo: the lowercase wordmark frant in black on a soft coral organic shape")} />
              <Prose className="mt-8">
                <p>
                  After mentor feedback I simplified the mark for small sizes. The coral form now stands alone in app
                  icons and compact places, without an “F” or “FR” monogram, and the full wordmark stays primary when
                  there is room.
                </p>
              </Prose>
              <WideImage
                img={img("frant/logo-scale", "Frant logo at four sizes: large, medium, small and the coral form alone as the app icon and favicon")}
                caption="The full wordmark when space allows; the coral form alone in compact places."
              />
              <Points
                items={[
                  { title: "Color", body: "Warm neutrals carry the interface. Coral is kept for primary actions and overdue status." },
                  { title: "Typography", body: "Instrument Sans for headings and buttons, Inter for body text, DM Mono for small labels and dates." },
                  { title: "Contrast", body: "Black labels on coral reach 6.4:1, and colored text uses a deeper coral at 5.2:1." },
                ]}
              />
              <WideImage img={img("frant/kit-color", "Frant color system: brand, neutral and system colors with their uses and contrast ratios")} caption="Color: brand, neutrals and system colors, each with its job and contrast ratio." />
              <WideImage img={img("frant/kit-type", "Frant type scale from Hero to Mono, with Instrument Sans, Inter and DM Mono samples")} caption="Typography: one type scale for every iPhone size." />
            </Pad>
          </Section>

          {/* 3 Key decision */}
          <Section id="decision" kicker="Key decision" title="Overdue clients, ranked by how late they are.">
            <div className="mt-7 bg-frant-tint px-5 py-9 md:mt-10 md:px-10 md:py-12 lg:grid lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start lg:gap-14 lg:p-14">
              <div className="relative mx-auto w-[280px] md:w-[320px] lg:w-[360px]">
                <Zoomable
                  sizes={SIZES.decision}
                  img={img("frant/overdue", "Hi-fi overdue list with a sort label, late badges, rhythm bars and a Why this order note")}
                  className="rounded-[32px] shadow-[0_30px_60px_-32px_rgba(110,24,10,0.45)] lg:rounded-[40px]"
                  imgClassName="block w-full rounded-[32px] lg:rounded-[40px]"
                >
                  {DECISION.map((d) => (
                    <Marker
                      key={d.k}
                      k={d.k}
                      style={{ top: d.top }}
                      className={`absolute shadow-[0_0_0_3px_var(--color-frant-tint)] ${d.side === "left" ? "-left-3 lg:-left-3.5" : "-right-3 lg:-right-3.5"}`}
                    />
                  ))}
                </Zoomable>
              </div>
              <div className="mt-8 lg:mt-0">
                <ol className="flex flex-col gap-5 lg:gap-[26px]">
                  {DECISION.map((d) => (
                    <li key={d.k} className="flex gap-3.5 md:gap-4">
                      <Marker k={d.k} />
                      <div>
                        <b className="text-[18px] font-extrabold tracking-[-0.02em] lg:text-[20px]">{d.title}</b>
                        <p className="mt-1 text-[16px] font-medium leading-[1.5] lg:text-[17px]">{d.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-7 border-t-2 border-ink pt-4 lg:mt-8 lg:pt-[18px]">
                  <Evidence className="text-[14px] lg:text-[15px]">Tested in round two</Evidence>
                  <p className="mt-2.5 text-[18px] font-bold leading-[1.4] tracking-[-0.01em] lg:mt-3 lg:text-[20px]">
                    Ease of choosing who to contact first went from 4.0 to 4.8 out of 5. All 5 testers explained why Mike
                    was first.
                  </p>
                </div>
              </div>
            </div>
            <Pad>
              <div className="mt-8 grid gap-7 md:mt-10 md:grid-cols-2 md:gap-6">
                <div className="border-t-2 border-ink pt-3.5 md:pt-4">
                  <p className="text-[14px] font-extrabold text-graphite md:text-[15px]">Also decided</p>
                  <p className="mt-2 text-[26px] font-extrabold leading-[1.05] tracking-[-0.04em] md:mt-2.5 md:text-[32px]">
                    Frant never sends a message on its own.
                  </p>
                  <p className="mt-2.5 text-[16px] font-medium leading-[1.5] md:mt-3 md:text-[17px]">
                    It opens iOS Messages with an editable draft. “I want it coming from me, not some app.” — Mauri
                  </p>
                </div>
                <div className="border-t-2 border-ink pt-3.5 md:pt-4">
                  <p className="text-[14px] font-extrabold text-graphite md:text-[15px]">The draft, before and after</p>
                  <p className="mt-2 text-[15px] font-medium leading-[1.5] text-graphite line-through md:mt-2.5 md:text-[16px]">
                    “Hey Mike, it’s been a few weeks since your last cut — want me to grab you a spot this week?”
                  </p>
                  <p className="mt-2 text-[15px] font-bold leading-[1.5] md:mt-2.5 md:text-[16px]">
                    “Hey Mike, got a couple openings this week if you’re due for a cut. Want me to save you a spot?”
                  </p>
                  <Evidence className="mt-3 text-[13px] md:mt-3.5 md:text-[14px]">Sent with little or no edit: 0 of 5, then 4 of 5</Evidence>
                </div>
              </div>
              <More label="More on the lo-fi test">
                <Prose>
                  <p>
                    I built a 14-screen lo-fi prototype in Figma and tested it in person on my iPhone. Each person did six
                    tasks and thought aloud. The core flow worked: all five target users finished all six tasks, and only
                    one task needed a hint. The reason box and the handoff to Messages needed no explanation.
                  </p>
                </Prose>
                <Metrics
                  size="m"
                  items={[
                    { value: "14", label: "lo-fi screens" },
                    { value: "5 + 1", label: "target users, plus one commission barber reported separately" },
                    { value: "6", label: "tasks, think-aloud, in person" },
                    { value: "1", label: "task needed a hint" },
                  ]}
                />
                <WideImage
                  img={img("frant/lofi-overview", "The 14 lo-fi screens of Frant, from onboarding to the native SMS composer")}
                  minWidth={900}
                  label="Lo-fi screens overview"
                  caption="The 14-screen lo-fi prototype, from onboarding to the handoff to Messages."
                />
                <SubHeading>1. The ranking needed a reason</SubHeading>
                <Prose className="mt-4">
                  <p>
                    Choosing who to contact first scored lowest, 4.0 out of 5. Everyone read 1, 2 and 3 as a rank, but
                    nobody knew why Mike was first. Mauri said he might text James first if James was a better client.
                  </p>
                </Prose>
                <Quote by="Liam, solo hairstylist">I don’t love the idea that the app decides who I should reach out to first.</Quote>
                <PhoneRow
                  items={[
                    { img: img("frant/lofi-overdue", "Lo-fi overdue list with numbered clients and no explanation of the order"), tag: "Before", label: "Numbered list. No reason for the order." },
                    { img: img("frant/overdue", "Hi-fi overdue list with a sort label, late badges and a Why this order note"), tag: "After", label: "Sort label, late badges and a “Why this order?” note that calls the order a suggestion." },
                  ]}
                  caption="I also found a flaw in my own test: Mike and James were tied in the test data, which made the order look random. I fixed the data for round two."
                />
                <SubHeading>2. The default message didn’t sound like the barber</SubHeading>
                <Prose className="mt-4">
                  <p>
                    All five target users said they’d rewrite the default text. Sophia, one of the testers, said it “sounds like I’m tracking
                    him.” Liam said it felt like “I’ve been watching that you haven’t come back.” The new draft is short,
                    offers a spot this week and never mentions how long it’s been. The barber can still edit every word.
                  </p>
                </Prose>
                <SubHeading>3. Three of five preferred names first</SubHeading>
                <Prose className="mt-4">
                  <p>
                    I tested two Home layouts. One led with numbers: 3 overdue clients and $240 at risk. The other showed
                    names right away. Names won, 3 to 2. The $240 figure raised questions and helped nobody decide, so I
                    removed it. The word “cadence” also made three people pause. It became “usually comes in every.”
                  </p>
                </Prose>
                <PhoneRow
                  items={[
                    { img: img("frant/lofi-home-numbers", "Lo-fi Home option that leads with 3 clients overdue and $240 revenue at risk"), tag: "Numbers first, 2 votes", label: "Big counts: 3 clients overdue, $240 at risk." },
                    { img: img("frant/lofi-home-names", "Lo-fi Home option that lists the clients who need attention by name"), tag: "Names first, 3 votes", label: "The people who need attention, right away." },
                  ]}
                  caption="The two Home options from the lo-fi test. In hi-fi, the $240 figure was removed."
                />
                <Quote by="Mauri, solo barber">If I’m opening this because I’m slow, just show me the people. I don’t need a dashboard.</Quote>
              </More>
            </Pad>
          </Section>

          {/* 4 Testing */}
          <Section id="testing" kicker="Testing" title="What testing showed about updating client information">
            <Pad>
              <Metrics
                items={[
                  { value: "42/45", label: "task attempts without a hint (93%)" },
                  { value: "4.6", label: "average ease across all tasks, out of 5" },
                  { value: "5", label: "testers, same in both rounds" },
                  { value: "2", label: "tasks only met the minimum" },
                ]}
              />
              <Prose className="mt-8 md:mt-9">
                <p>
                  The second round went well overall: participants completed 42 of 45 task attempts without a hint. But
                  two tasks only just met their targets: marking a client as contacted and logging a visit. After sending a
                  message, some barbers felt the work was already done, and they didn’t think about going back to Frant.
                  Some also said they might forget to log visits by hand. People understood the interface, but they might
                  not keep using these features during a normal workday.
                </p>
              </Prose>
              <Quote by="Stacey, solo hairstylist">I already texted him. In my head I’m done.</Quote>
              <More label="More on the hi-fi test">
                <Prose>
                  <p>
                    On October 5 I tested the hi-fi prototype with the same five people, again on my iPhone. There were
                    nine tasks, from sign up to deleting a client. Before the test I set a target for every task: 80% of
                    attempts without a hint and an average ease of 4.5. All targets were met, though two only reached the
                    minimum.
                  </p>
                </Prose>
                <Metrics
                  size="m"
                  items={[
                    { value: "80%", label: "target for attempts without a hint" },
                    { value: "4.5", label: "target for average ease" },
                    { value: "5/5", label: "explained why Mike was first" },
                    { value: "9", label: "tasks, sign up to delete" },
                  ]}
                />
                <Table
                  head={["Task", "Round one", "Round two"]}
                  rows={[
                    ["Choose who to contact first (ease out of 5)", "4.0", "4.8"],
                    ["Send the draft as is or with a small edit", "0 of 5", "4 of 5"],
                    ["Set up and add a client alone", "4 of 5", "5 of 5"],
                    ["Mark contacted without a prompt (new)", "Not tested", "3 of 5, at target"],
                    ["Log a visit alone (new)", "Not tested", "4 of 5, at target"],
                  ]}
                  caption="The round one fixes worked. All five used the sort label, the badges or the “Why this order?” note to explain the ranking."
                />
                <SubHeading>Marking contact and logging visits needed more work</SubHeading>
                <Prose className="mt-4">
                  <p>
                    Both asked the barber to update Frant after something had already happened outside the app. In task 5,
                    two of five didn’t think to mark Mike as contacted. Mauri figured the app would know. In task 7, Mauri
                    and Stacey said they’d forget to log every visit by hand.
                  </p>
                  <p>
                    People understood the buttons, but updating Frant didn’t match what they did after sending a text. Once the real
                    action happened, the job felt finished. If barbers stop updating Frant, the list goes stale and the
                    product loses its value.
                  </p>
                </Prose>
              </More>
            </Pad>
          </Section>

          {/* 5 Iteration */}
          <Section id="iteration" kicker="Iteration" title="Changes I made after the second test">
            <Pad>
              <div className="mt-4 inline-flex min-h-10 items-center rounded-full px-4 shadow-[inset_0_0_0_2px_var(--color-ink)] md:mt-[18px]">
                <Evidence kind="hypothesis" className="text-[14px]">
                  <span className="md:hidden">Hypothesis, not yet tested</span>
                  <span className="hidden md:inline">Hypothesis, designed after the last test, not yet tested</span>
                </Evidence>
              </div>
              <PhoneRow
                items={[
                  { img: img("frant/sent-check", "Sheet asking Did you send it to Mike, with Yes, mark as contacted and Not yet"), tag: "Back from Messages", label: "“Did you send it to Mike?”" },
                  { img: img("frant/visit-check", "Home on the booking day asking Did Mike come in, with Yes, log visit and No-show"), tag: "On the booking day", label: "“Did Mike come in?”" },
                  { img: img("frant/visit-logged", "Client profile showing Visit logged, On track and the next expected visit"), tag: "After logging", label: "On track, next visit expected." },
                ]}
              />
              <More label="More on the iteration">
                <Prose>
                  <p>
                    Instead of adding more instructions, I changed when Frant asks barbers to update a client. When they
                    come back from Messages, Frant asks whether they actually sent the text, because the prototype can’t
                    confirm what happened in Messages. On the booking day, Frant asks whether the client came in, so the
                    barber can log the visit in one tap. After logging, the profile shows “On track” and the next expected
                    visit, so the barber can see the update worked. In the earlier testing, one participant, Stephanie,
                    expected to see this kind of confirmation after logging a visit. These changes came after my last
                    test, so they haven’t been tested yet.
                  </p>
                  <p>
                    I also added a <strong>Replied</strong> state between Contacted and Rebooked, because in both rounds
                    people judged outreach by a reply or a booking. And I changed one onboarding line: “Learns each
                    client’s rhythm” became “Tracks each client’s rhythm.” Sophia pointed out that she sets the rhythm
                    herself. Frant doesn’t learn anything yet, so the old line promised too much.
                  </p>
                </Prose>
              </More>
            </Pad>
          </Section>

          {/* 6 What’s next */}
          <Section id="next" kicker="What’s next">
            <Pad>
              <Points
                columns={2}
                items={[
                  {
                    title: "Limits",
                    body: (
                      <ul>
                        <li>The same five people took both rounds, all from my coworking space.</li>
                        <li>That made comparison easy, but may have made them faster and kinder.</li>
                        <li>Sessions lasted 15 to 20 minutes, so real habits could only be discussed.</li>
                      </ul>
                    ),
                  },
                  {
                    title: "Next",
                    body: (
                      <ul>
                        <li>I’m now building Frant as an MVP, starting from this prototype.</li>
                        <li>Test the check-ins over a real week of work.</li>
                        <li>Recruit barbers outside my coworking space.</li>
                        <li>Measure how often barbers answer the check-ins without a reminder.</li>
                        <li>Explore Archive instead of Delete, and a suggested rhythm update the barber confirms.</li>
                      </ul>
                    ),
                  },
                ]}
              />
              <More label="Final product, reflection and how I used AI">
                <SubHeading>Final screens</SubHeading>
                <Prose className="mt-4">
                  <p>
                    The final prototype covers the full journey from sign up to rebooking, the core retention flow, and
                    the Saturday visit check. Navigation has three tabs. Home shows who needs attention this week. Clients
                    holds the full list and the overdue view. Schedule stays light on purpose.
                  </p>
                </Prose>
                <Flow steps={["Overdue", "Contacted", "Replied", "Rebooked", "Visit logged", "On track"]} caption="The retention loop, as six client states." />
                <PhoneRow
                  items={[
                    { img: img("frant/home", "Frant Home showing three regulars past their usual visit"), tag: "Home", label: "This week’s overdue regulars, names first." },
                    { img: img("frant/message", "Message draft sheet with templates and an Open in Messages button"), tag: "Reach out", label: "An editable draft that opens in iOS Messages." },
                    { img: img("frant/schedule", "Schedule with today’s appointments and an open slot that links to overdue regulars"), tag: "Schedule", label: "A trigger, not a calendar: an open slot links to overdue regulars." },
                  ]}
                  caption="All five testers used the open slot. Most said they wouldn’t keep a second calendar unless it synced with theirs, so Schedule stays light."
                />
                <SubHeading>UI kit</SubHeading>
                <Prose className="mt-4">
                  <p>
                    The kit has 17 color variables, 14 text styles and components for buttons, inputs, status chips,
                    client rows, navigation and feedback. Coral is the brand color, so it was easy to overuse. After a
                    mentor review I kept it for primary actions and priority signals only. Coral buttons use black labels
                    at 6.4:1, and colored text uses a deeper coral at 5.2:1.
                  </p>
                </Prose>
                <WideImage img={img("frant/kit-buttons", "Frant UI kit buttons: primary, dark, secondary, danger and ghost, each in default, pressed and disabled states")} caption="Buttons: five styles, each with default, pressed and disabled states. One primary action per screen at most." />
                <WideImage
                  img={img("frant/kit-status", "Frant UI kit status labels for each step of the retention loop")}
                  caption="Status labels mark each step of the retention loop. Some composite components were built after the hi-fi screens and aren’t in every screen yet."
                />
                <SubHeading>What still needs testing in real use</SubHeading>
                <Prose className="mt-4">
                  <p>
                    The prototype worked in short usability tests, but I still don’t know if barbers will keep updating
                    client information during a busy work week. I need to test that with a working product, not just a
                    prototype.
                  </p>
                  <p>
                    Manual tracking is still the biggest risk. In a native build, the iOS message composer reports whether
                    a text was sent, so Frant could mark a client as contacted on its own. Calendar sync could log visits
                    the same way.
                  </p>
                  <p>
                    Frant hasn’t launched, so I have no retention or revenue results. After launch I’d measure two things:
                    how many overdue clients rebook after outreach, and how often barbers answer the check-ins. The second
                    number would show whether the loop survives real days at the chair.
                  </p>
                </Prose>
                <SubHeading>Reflection</SubHeading>
                <Prose className="mt-4">
                  <p>
                    Being a barber helped: I had easy access to participants and spoke their language. It also gave me a
                    bias. I expected the problem to be missing data. Two shop owners showed me that the real problem was
                    attention.
                  </p>
                  <p>A smaller product was stronger than a broad one. Cutting Inbox and Billing made the retention promise clearer.</p>
                </Prose>
                <SubHeading>How I used AI</SubHeading>
                <Prose className="mt-4">
                  <p>
                    I used ChatGPT and Claude to sort transcripts into patterns, draft reports from my notes and review
                    finished work. I ran every interview and test session myself, checked each claim against the
                    transcripts, rebuilt every screen in Figma, and made the final product decisions. When the two tools
                    disagreed, I went back to the source.
                  </p>
                </Prose>
              </More>
            </Pad>
          </Section>
        </div>
      </div>


      <NextCase to="/tasky" name="Tasky" color="bg-tasky" line="Finding local work people can trust. A client project, rated 5/5." />
    </>
  );
}

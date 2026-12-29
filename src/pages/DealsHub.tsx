import {
  CaseBody,
  CaseIntro,
  DecisionPanel,
  Flow,
  Glance,
  Metrics,
  MobileIndex,
  More,
  NextCase,
  Note,
  Pad,
  PhoneRow,
  Points,
  ProductBand,
  Prose,
  Section,
  Table,
  SubHeading,
  WideImage,
  useActiveSection,
  type SectionDef,
} from "../components/case2/CaseKit";
import { Wrap } from "../components/layout/Wrap";
import { Evidence } from "../components/layout/Wrap";
import { img } from "../data/caseImages";
import { usePageMeta } from "../lib/usePageMeta";

const SECTIONS: SectionDef[] = [
  { id: "gap", label: "The gap" },
  { id: "research", label: "Research" },
  { id: "design", label: "Design" },
  { id: "testing", label: "Key decision" },
  { id: "reflection", label: "Reflection" },
];
const IDS = SECTIONS.map((s) => s.id);
const PROTOTYPE_URL =
  "https://www.figma.com/proto/6keENzTOUKuGbDpB0tDPLS/Deals-Hub?node-id=99-1898&starting-point-node-id=99-1898&scaling=scale-down";

export function DealsHub() {
  usePageMeta({
    title: "Deals Hub Case Study — Sam Mitkin",
    description:
      "Deals Hub: a feature concept that brings Bank of America cash-back deals into one place inside the app. Five interviews and two rounds of usability testing.",
    path: "/deals-hub",
  });
  const active = useActiveSection(IDS);

  return (
    <>
      <MobileIndex sections={SECTIONS} active={active} />

      <CaseIntro
        name="Deals Hub"
        dot="bg-deals"
        kicker="Deals Hub, an iOS feature concept for banking"
        title="Making cash-back deals easier to find, use and track."
        note="Student concept. Not affiliated with Bank of America."
        link={{ href: PROTOTYPE_URL, label: "Try the prototype" }}
        meta={[
          ["Role", "Solo UX/UI designer"],
          ["Timeline", "4 weeks, 75-hour budget, 2026"],
          ["Platform", "iOS"],
          ["Context", "Designlab capstone: Add a Feature"],
        ]}
      />

      <ProductBand
        label="Deals Hub screens"
        bg="bg-deals"
        screens={[
          img("deals/activate", "Starbucks offer with the eligible card and an Activate offer button"),
          img("deals/explore", "Deals Hub Explore tab with cash back earned this year and featured deals"),
          img("deals/offers", "My Offers tab tracking each deal from Activated to Credited"),
        ]}
      />

      <Glance
        items={[
          {
            label: "Problem",
            body: "Deals live in a web view inside the native app. Offer types look identical until you tap one, and total savings are hidden two taps deep.",
          },
          {
            label: "What I did",
            body: "Audited my own account, compared Amex, Chase and Wells Fargo, interviewed five banking app users, and tested a mid-fi and a branded hi-fi prototype.",
          },
          {
            label: "Result, tested",
            kind: "tested",
            body: "In round one, 1 of 5 couldn’t tell which card a Local Deal needed. After the fix, 5 of 5 found the eligible card on every offer type.",
          },
          {
            label: "Open question, to validate",
            kind: "hypothesis",
            body: "How long a pending reward takes is unknown. My Offers says only that timing may vary, until there are real product rules to show.",
          },
        ]}
      />

      <CaseBody sections={SECTIONS} active={active}>
        {/* 1 The gap */}
        <Section id="gap" kicker="The gap" title="A real banking app I use every day.">
          <Pad>
            <Points
              items={[
                { title: "It doesn’t feel native", body: "Offers open in an embedded web view with their own header and navigation." },
                { title: "Offer types look identical", body: "Nothing in the grid tells you what each offer needs you to do before you tap in." },
                { title: "Savings are hidden", body: "Total cash back sits two taps deep, in Earning History." },
              ]}
            />
            <More label="More on the gap and the competitors">
              <Prose>
                <p>
                  BankAmeriDeals hides cash-back offers in an embedded web view, makes different offer types look the
                  same, and buries total savings. For a Designlab capstone, I designed Deals Hub: a native feature for
                  finding, activating and tracking deals inside the Bank of America app.
                </p>
                <p>
                  I use the Bank of America app daily, with a checking account and two credit cards, and I kept running
                  into the same friction in its BankAmeriDeals offers. I explored the feature with my own account and
                  screenshotted the real screens as I went, instead of relying on app store reviews.
                </p>
                <p>
                  To ground this in more than personal frustration, I compared Bank of America with American Express,
                  Chase and Wells Fargo on six criteria: discoverability, visible total savings, tracking of activated
                  offers, consistent activation, catalog navigation and a native feel.
                </p>
              </Prose>
              <Points
                columns={2}
                items={[
                  { label: "Shared across the industry", title: "Weak discoverability" },
                  { label: "Specific to Bank of America", title: "No native feel, and inconsistent activation patterns" },
                ]}
              />
              <Table
                head={["Criteria", "Bank of America", "American Express", "Chase", "Wells Fargo"]}
                rows={[
                  ["Discoverability", "Weakest. Scroll-only entry; opens as a separate branded web experience", "Best. Dedicated tab in the bottom nav", "Medium. Home scroll or menu", "Weak. Scroll only, no menu path"],
                  ["Total savings visible", "No. Two taps deep in Earning History", "Yes, on the Offers tab", "Yes, “Total saved”", "Yes, “Earned To Date”"],
                  ["Activated offer tracking", "Two paths in; the dollar total has only one, via the menu", "Good. One clear view", "Good. Four tabs", "Good. Three tabs"],
                  ["Activation consistency", "Mixed. Some offers activate, others jump to a merchant site", "Deliberate. Add to Card plus a consent line", "Consistent one-tap Activate", "Consistent one-tap Activate"],
                  ["Catalog navigation", "Filters on some categories only; local dining uses a separate filter", "Category chips", "Category chips and search", "Category dropdown"],
                  ["Feels native", "No. Separate visual brand and header", "Yes", "Yes", "Yes"],
                ]}
                caption="Competitive analysis on six criteria. Weak discoverability is shared across the industry; the missing native feel and mixed activation are specific to Bank of America."
              />
              <SubHeading>Why I changed the name to Deals Hub</SubHeading>
              <Prose className="mt-4">
                <p>
                  I started under the working name Rewards Hub. In week one, my mentor pointed out that it read like an
                  enhancement, not a new feature, so we reframed the concept around fixing the fragmentation directly.
                  Later I found that Bank of America already has BofA Rewards, an account tier program unrelated to
                  merchant offers. To avoid confusion, I renamed the feature Deals Hub.
                </p>
              </Prose>
              <Flow steps={["Rewards Hub", "Reframed around fragmentation", "Deals Hub"]} />
              <Note label="Tools">Figma, FigJam.</Note>
            </More>
          </Pad>
        </Section>

        {/* 2 Research */}
        <Section id="research" kicker="Research" title="Deals were found by chance, and their status got lost.">
          <Pad>
            <Points
              columns={2}
              items={[
                { title: "Finding deals", body: "In interviews, people described checking deals depending on the situation, rather than as part of a regular routine." },
                { title: "Understanding different offers", body: "Not every offer worked the same way, and some participants weren’t sure what they needed to do." },
                {
                  title: "Tracking offers",
                  body: "People had trouble keeping track of offers after activating them. One participant saved screenshots as proof, and another activated a local deal and couldn’t find it again.",
                },
                {
                  title: "Users need different levels of control",
                  body: "Casual users wanted cash back applied automatically. Engaged users checked dates, minimum spend and terms before adding an offer.",
                },
              ]}
            />
            <WideImage
              className="md:max-w-[640px]"
              img={img("deals/affinity", "Affinity map with four clusters: discovery is contextual, offer mechanics create uncertainty, status visibility gaps, and different levels of control, plus open questions")}
              caption="Affinity map: four clusters from five interviews, color coded by participant, plus two open questions for the next round."
            />
            <More label="More on the interviews and personas">
              <Prose>
                <p>
                  I interviewed five people who use banking apps with cash back or rewards, from a barber who barely opens
                  his offers to an analytical entrepreneur who reads every term before acting. A peer and my mentor
                  reviewed my interview guide, and I rewrote the leading and closed questions before the first session.
                </p>
                <p>I grouped the notes into an affinity map in FigJam, color coded by participant.</p>
              </Prose>
              <Points
                columns={2}
                items={[
                  {
                    label: "Persona, The Quick Saver",
                    title: "Marcus Chen, 29",
                    body: (
                      <>
                        <p>Event coordinator. A casual, low-effort user who wants convenience.</p>
                        <p className="font-bold">“I just want the discount to show up. I’m not going to hunt for it.”</p>
                      </>
                    ),
                  },
                  {
                    label: "Persona, The Careful Optimizer",
                    title: "Diane Whitfield, 52",
                    body: (
                      <>
                        <p>Independent business owner. An analytical user who wants proof and control.</p>
                        <p className="font-bold">“I don’t trust the interface alone. If the app can’t show me proof, I’ll go find it myself.”</p>
                      </>
                    ),
                  },
                ]}
              />
              <Note label="Method">Both personas are composites built from the five interviews.</Note>
            </More>
          </Pad>
        </Section>

        {/* 3 Design */}
        <Section id="design" kicker="Design" title="Designing the three offer types">
          <Pad>
            <Prose className="mt-6">
              <p>
                There were three types of deals, and each one worked differently. Some needed activation, some opened an
                online store, and others were used in person. I wanted people to understand what to do before they opened
                an offer. I kept one place to find all the deals, made the action clear for each type, and gave each type
                its own accent color.
              </p>
              <p>
                I added tracking for offers that users activate. They can check whether a purchase was detected, whether
                cash back is pending or credited, and report a missing reward if needed.
              </p>
            </Prose>
            <WideImage
              className="md:max-w-[560px]"
              img={img("deals/userflow", "User flow: open the app, tap Deals Hub, select an offer, then branch by offer type. Activated offers move to My Offers; if a purchase isn’t matched, the user can report a missing reward")}
              caption="User flow: discover, activate and track an offer. Ovals mark start and end points, diamonds mark decisions."
            />
            <SubHeading>Two lo-fi directions. I kept the one closest to the real app.</SubHeading>
            <Prose className="mt-4">
              <p>
                I sketched the same six screens in two directions. In version 2 I tried a different layout for the same content:
                a list instead of a grid, an inline savings total instead of a boxed one, and Activate combined with the
                eligible card. I moved forward with version 1 because it stays closest to the existing Bank of America app
                structure. The feature had to work inside the current design system without adding a pattern users don’t know.
              </p>
            </Prose>
            <WideImage img={img("deals/lofi-v1", "Lo-fi version 1, hand-drawn: entry point, Deals Hub home, activate offer, shop through link, local deal and my activated offers")} caption="Lo-fi, version 1, the direction I chose. Click to zoom in." />
            <WideImage img={img("deals/lofi-v2", "Lo-fi version 2, an alternative direction: the same six screens with a list layout, Activate next to the eligible card and a single progress bar")} caption="Lo-fi, version 2, the alternative I set aside. Click to zoom in." />
            <SubHeading>How I narrowed it down.</SubHeading>
            <Points
              columns={2}
              items={[
                {
                  title: "One entry point, on Accounts",
                  body: "A Deals Hub card under BofA Rewards. I dropped an entry in the hamburger menu after my mentor’s review: “It’s not gonna get used.” A fifth tab would have changed the app’s main navigation for a single feature.",
                },
                {
                  title: "All three offer types, not one",
                  body: "Two of five participants confused offer types, so one simplified offer would hide the real problem. My mentor agreed: “it’ll be too simple if you just prototype one.”",
                },
                {
                  title: "The exact eligible card",
                  body: "In interviews, one participant wasn’t sure which of his cards an offer worked with. So every offer names the card right above the action.",
                },
                {
                  title: "A four-step tracker",
                  body: "Today, an activated offer shows only a checkmark. Participants described the stages on their own, from activated to paid, so My Offers tracks Activated, Purchase detected, Pending and Credited.",
                },
              ]}
            />
            <PhoneRow
              items={[
                { img: img("deals/activate", "Starbucks offer with the eligible card and an Activate offer button"), tag: "Activate", label: "One tap adds the offer to the eligible card." },
                { img: img("deals/shop", "Nike offer with a Shop online button and a note that it opens in the default browser"), tag: "Shop online", label: "Says up front that it opens in your browser." },
                { img: img("deals/local", "Chevron Local Deal with the eligible card, a map preview and View on Map"), tag: "Local Deal", label: "Map, expiry and how cash back is applied in store." },
              ]}
              caption="The three offer mechanics in hi-fi. Same structure, different action and accent color."
            />
            <More label="More on the mid-fi and the native feel">
              <Prose>
                <p>
                  I sketched two versions of the lo-fi flow, then built a clickable mid-fi prototype in Figma. I kept all
                  three offer mechanics in it, Activate, Shop online and Local Deal, because a single simplified offer
                  wouldn’t test the real source of confusion.
                </p>
              </Prose>
              <WideImage
                img={img("deals/midfi-overview", "Mid-fi Deals Hub screens: entry point, Explore, Activate, Shop online, Local Deal and My Offers")}
                minWidth={900}
                label="Mid-fi screens overview"
                caption="The mid-fi prototype used in round one, from the Accounts entry point to My Offers."
              />
              <SubHeading>Adding Deals Hub to the Accounts screen</SubHeading>
              <Prose className="mt-4">
                <p>
                  Before polishing any new screens, I rebuilt the Bank of America Accounts home screen at high fidelity,
                  since it holds the entry point to Deals Hub. It took longer than any other screen. I also checked the
                  typography instead of guessing: I tested a font called Connections, compared it with screenshots of the
                  live app, and found SF Pro was the closer match.
                </p>
              </Prose>
              <PhoneRow
                items={[
                  { img: img("deals/entry", "Bank of America Accounts screen with a Deals Hub row under BofA Rewards"), tag: "Entry point", label: "Deals Hub sits on the Accounts screen, next to BofA Rewards." },
                  { img: img("deals/explore", "Deals Hub Explore tab with cash back earned this year and featured deals"), tag: "Explore", label: "Cash back earned is the first thing you see. Each deal shows its action." },
                  { img: img("deals/offers", "My Offers tab tracking each deal from Activated to Credited"), tag: "My Offers", label: "Every activated deal shows where it is: Activated, Purchase detected, Pending, Credited." },
                ]}
              />
            </More>
          </Pad>
        </Section>

        {/* 4 Key decision / testing */}
        <Section id="testing" kicker="Key decision" title="Showing the eligible card on every offer">
          <DecisionPanel tint="bg-deals-tint">
            <Prose>
              <p>
                In the first round of testing, one participant couldn’t tell which of his cards to use for a Local Deal. I
                had shown the eligible card on Activate offers, but not on every offer type. That matters, because someone
                could pay with the wrong card and miss the cash back. I added the exact eligible card next to the action on
                every offer. In the second round, all five participants found the right card.
              </p>
            </Prose>
            <PhoneRow
              items={[
                { img: img("deals/mid-chevron", "Mid-fi Chevron Local Deal that mentions an eligible card without saying which card"), tag: "Round 1, mid-fi", label: "“Use your eligible card,” but which one?" },
                { img: img("deals/local", "Hi-fi Chevron Local Deal with an Eligible card row showing the exact card"), tag: "Round 2, hi-fi", label: "The exact card, on every offer type." },
              ]}
            />
            <div className="mt-8 max-w-[44em] border-t-2 border-ink pt-4">
              <Evidence className="text-[14px] lg:text-[15px]">Tested, same 5 participants in both rounds</Evidence>
              <p className="mt-2.5 text-[18px] font-bold leading-[1.4] lg:text-[20px]">
                1 of 5 couldn’t identify the card for a Local Deal in round one. In round two, 5 of 5 found the eligible
                card on every offer type.
              </p>
            </div>
          </DecisionPanel>
          <Pad>
            <Metrics
              items={[
                { value: "1/5", label: "couldn’t identify the card for a Local Deal in round one" },
                { value: "5/5", label: "found the eligible card on every offer type in round two" },
                { value: "5", label: "same participants in both rounds" },
                { value: "4", label: "targeted iterations after round two" },
              ]}
            />
            <More label="More on testing and the four iterations">
              <Prose>
                <p>
                  I ran round one on the mid-fi prototype with five participants. Each got specific tasks instead of open
                  questions, so I could watch where they hesitated or guessed wrong.
                </p>
                <p>
                  Round two used the same five participants on the branded hi-fi prototype, so I could compare reactions
                  directly. Everyone, including the participant who struggled with Chevron, found the right card on all
                  three offer types. Reusing people likely made round two easier for them, since they already knew the
                  structure.
                </p>
              </Prose>
              <SubHeading>Changing the activated button to a status</SubHeading>
              <Prose className="mt-4">
                <p>
                  When I walked my mentor through the prototype, he pointed out that the activated state still looked
                  pressable. A completed offer can’t be undone, so I turned it into a status.
                </p>
              </Prose>
              <PhoneRow
                items={[
                  { img: img("deals/activate", "Starbucks offer before activation, with an Activate offer button"), tag: "Before activation", label: "One clear action." },
                  { img: img("deals/activated", "Starbucks offer after activation, showing 5% cash back added to card as a status"), tag: "After", label: "“5% cash back added to card,” shown as a status." },
                ]}
              />
              <SubHeading>Four small iterations after round two.</SubHeading>
              <Points
                columns={2}
                items={[
                  { title: "Entry point icon", body: "A small icon next to Deals Hub on the Accounts screen, for discoverability." },
                  { title: "Purchase detection copy", body: "Local Deals explain that cash back is applied automatically with the eligible card." },
                  { title: "Browser behavior", body: "Shop online offers say they open in the default browser." },
                  { title: "Processing status copy", body: "My Offers explains that cash back is being processed without showing an unverified time estimate." },
                ]}
              />
              <Note label="Open question, to validate" kind="hypothesis">
                How long a pending reward takes to process is still unknown, so My Offers says timing may vary instead of
                showing a number.
              </Note>
            </More>
          </Pad>
        </Section>

        {/* 5 Reflection */}
        <Section id="reflection" kicker="Reflection" title="What I learned from the second round">
          <Pad>
            <Prose className="mt-6">
              <p>
                I tested the same five people in both rounds because I wanted to see whether my changes helped. The results
                improved, especially when participants needed to find the right card. But they already knew the app from the
                first round. If I continued this project, I would test the new design with people opening Deals Hub for the
                first time.
              </p>
            </Prose>
            <SubHeading>Next steps</SubHeading>
            <Points
              items={[
                { title: "Show a real processing time once the product rules are known", body: "Add a specific estimate only after confirming how long processing actually takes." },
                { title: "Test with new people", body: "The same five participants knew the flow by round two. Fresh users would show first-time friction." },
                { title: "Close two open questions", body: "Whether people trust the savings total, and whether offers should be personalized." },
              ]}
            />
            <More label="More on the prototype and how I used AI">
              <Prose>
                <p>
                  I connected every key screen into one clickable Figma prototype, from the entry point through
                  activation, redirect and tracking. A few interactions, like the merchant redirect, are intentional dead
                  ends because in a real product they leave the app. I documented them so they wouldn’t read as errors.
                </p>
              </Prose>
              <SubHeading>How I used AI</SubHeading>
              <Prose className="mt-4">
                <p>
                  I used Claude to structure interview notes and to check my writing for overclaiming. It caught places
                  where I had generalized one participant’s comment as if it applied to everyone. I used an AI image tool
                  for early hi-fi concepts, then rebuilt every screen in Figma by hand. The research findings and design
                  decisions were mine.
                </p>
              </Prose>
            </More>
          </Pad>
        </Section>
      </CaseBody>


      <Wrap className="pt-10 md:pt-12">
        <p className="max-w-[40em] text-[14px] font-medium leading-[1.5] text-graphite">
          Student concept project. Not affiliated with or endorsed by Bank of America. Merchant names and logos belong to
          their owners. Account balances shown are fictional.
        </p>
      </Wrap>

      <NextCase
        to="/moveease"
        name="MoveEase"
        color="bg-move"
        line="Staying ahead of the admin after a move. Testing led to two fixes."
      />

    </>
  );
}


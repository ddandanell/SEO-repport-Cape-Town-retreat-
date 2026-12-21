import {
  ANCHORS,
  DESK_ADDRESS,
  EMAIL,
  LOCALES,
  MAIL_HREF,
  PHONE,
  TEL_HREF,
  buildStructuredData,
  formatInlineHtml,
  groupBlocksByH3,
  images,
  markSvgRaw,
  parseTimelineItem,
  routes,
  routesId,
  sectionOrder,
  storyImageIndex,
  urlForCta,
  waHrefFor,
  type ContentBlock,
  type Lang,
} from "@/lib/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroCinematic } from "@/components/HeroCinematic";
import { JumpGuideAndMarquee } from "@/components/JumpGuideAndMarquee";
import { PathsShowcase } from "@/components/PathsShowcase";
import { BlueprintStudio } from "@/components/BlueprintStudio";
import { AuthorityLede } from "@/components/AuthorityLede";
import { PinnedStorySection } from "@/components/PinnedStorySection";
import { CorporateDayTabs } from "@/components/CorporateDayTabs";
import { LocationsBentoSection, ScopeBentoSection } from "@/components/BentoSections";
import { CompareSection, FaqSection, SampleDaySection } from "@/components/CompareSampleFaq";
import { ClosingCta } from "@/components/ClosingCta";
import { ConceptStoriesSection } from "@/components/ConceptStoriesSection";
import { WhiteLabelTermsSection } from "@/components/WhiteLabelTermsSection";
import { QuickReachDock, SiteFooter } from "@/components/SiteFooterAndDock";
import { VillaPicture } from "@/components/VillaPicture";
import { InlineHtml, SectionEyebrow } from "@/components/BrandPrimitives";
import { cn } from "@/lib/utils";

function renderBlocks(
  blocks: ContentBlock[],
  pageIndex: number,
  sectionIndex: number,
  lang: Lang,
  isDark: boolean
) {
  let h3Counter = 0;
  return blocks.map((b, idx) => {
    if (b.type === "p") {
      return (
        <InlineHtml
          key={idx}
          as="p"
          html={formatInlineHtml(b.text || "", pageIndex, lang)}
        />
      );
    }
    if (b.type === "h3") {
      const h3Id =
        pageIndex === 4 && sectionIndex === 1
          ? ["yoga", "fitness", "team-building", "nutrition"][h3Counter++]
          : undefined;
      return (
        <div key={idx} className="pt-4">
          {h3Id === "nutrition" && <span id="chef" />}
          <InlineHtml
            as="h3"
            html={formatInlineHtml(b.text || "", pageIndex, lang)}
            className={cn(
              "text-[24px] leading-[1.18] sm:text-[28px]",
              isDark ? "text-[#f6f2ea]" : "text-[#11241d]"
            )}
            {...(h3Id ? { id: h3Id } : {})}
          />
        </div>
      );
    }
    if (b.type === "ul") {
      return (
        <ul
          key={idx}
          className={cn(
            "divide-y border-t",
            isDark ? "divide-[#f2ede4]/16 border-[#f2ede4]/16" : "divide-[#11241d]/14 border-[#11241d]/14"
          )}
        >
          {(b.items || []).map((item, liIdx) => {
            if (pageIndex === 4 && sectionIndex === 0) {
              const parsed = parseTimelineItem(item);
              if (parsed) {
                const rowId = liIdx === 0 ? "coordination" : liIdx === 6 ? "recovery" : undefined;
                return (
                  <li
                    key={liIdx}
                    id={rowId}
                    data-story-step=""
                    className="grid gap-1.5 py-4 sm:grid-cols-[112px_1fr] sm:gap-5"
                  >
                    <span
                      className={cn(
                        "font-mono text-[13px] font-semibold tracking-[0.04em] tabular-nums",
                        isDark ? "text-[#d6e69c]" : "text-[#224e3e]"
                      )}
                    >
                      {parsed.time}
                    </span>
                    <div>
                      <strong className="block font-serif text-[21px] leading-[1.2] font-normal">
                        {parsed.title}
                      </strong>
                      <InlineHtml
                        as="p"
                        html={formatInlineHtml(parsed.body, pageIndex, lang)}
                        className="mt-1.5 text-[15.5px] leading-[1.58] opacity-90"
                      />
                    </div>
                  </li>
                );
              }
            }
            return (
              <li
                key={liIdx}
                data-story-step=""
                className="relative py-4 pl-6"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-[25px] h-1.5 w-1.5 rotate-45",
                    isDark ? "bg-[#d6e69c]" : "bg-[#11241d]"
                  )}
                />
                <InlineHtml html={formatInlineHtml(item, pageIndex, lang)} />
              </li>
            );
          })}
        </ul>
      );
    }
    if (b.type === "ol") {
      return (
        <ol
          key={idx}
          className={cn(
            "divide-y border-t",
            isDark ? "divide-[#f2ede4]/16 border-[#f2ede4]/16" : "divide-[#11241d]/14 border-[#11241d]/14"
          )}
        >
          {(b.items || []).map((item, liIdx) => (
            <li
              key={liIdx}
              data-story-step=""
              className="grid grid-cols-[40px_1fr] items-baseline gap-3 py-4"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "font-serif text-[22px] leading-none italic tabular-nums",
                  isDark ? "text-[#d6e69c]" : "text-[#224e3e]"
                )}
              >
                0{liIdx + 1}
              </span>
              <InlineHtml html={formatInlineHtml(item, pageIndex, lang)} />
            </li>
          ))}
        </ol>
      );
    }
    return null;
  });
}

import { ContactForm } from "@/components/ContactForm";

export function RetreatPage({ pageIndex, lang }: { pageIndex: number; lang: Lang }) {
  const L = LOCALES[lang];
  const p = L.pages[pageIndex];
  const homeHref = L.prefix ? `${L.prefix}/` : "/";
  const ctaHref = urlForCta(pageIndex, lang);
  const waHref = waHrefFor(lang);
  const enHref = routes[pageIndex];
  const idHref = routesId[pageIndex];
  const structured = JSON.stringify(buildStructuredData(pageIndex, lang)).replaceAll("<", "\\u003c");
  const [titleA, titleB] = L.titles[pageIndex];
  const ord = sectionOrder(pageIndex);

  const jumps =
    pageIndex === 0
      ? [
          { href: `#${ANCHORS[0][1]}`, label: L.jumps[0][1] },
          { href: `#${ANCHORS[0][2]}`, label: L.jumps[0][2] },
          { href: `#${ANCHORS[0][0]}`, label: L.jumps[0][0] },
          { href: "#concepts", label: lang === "id" ? "Konsep" : "Concepts" },
          { href: "#scope", label: L.ui.pricing },
          { href: `#${ANCHORS[0][3]}`, label: L.jumps[0][3] },
          { href: "#blueprint", label: L.ui.bpJump },
          { href: "#questions", label: L.ui.faq },
        ]
      : [
          ...(pageIndex === 6 ? [{ href: "#brief", label: L.ui.send }] : []),
          ...ord.map((j) => ({ href: `#${ANCHORS[pageIndex][j]}`, label: L.jumps[pageIndex][j] })),
          ...(pageIndex === 4 ? [{ href: "#blueprint", label: L.ui.bpJump }] : []),
          ...(pageIndex === 1
            ? [{ href: "#commercial-terms", label: lang === "id" ? "Syarat white-label" : "White-label terms" }]
            : []),
          { href: "#questions", label: L.ui.faq },
        ];

  const renderStorySection = (j: number, orderIdx?: number) => {
    const s = p.sections[j];
    // Homepage Paths Showcase (j === 1)
    if (pageIndex === 0 && j === 1) {
      const [lead, ...choices] = groupBlocksByH3(s.blocks);
      return (
        <PathsShowcase
          key="paths"
          eyebrow={L.ui.find}
          title={s.title}
          leadHtmls={lead.map((b) => formatInlineHtml(b.text || "", pageIndex, lang))}
          items={choices.map(([titleBlock, ...bs], k) => ({
            indexLabel: `0${k + 1}`,
            tag: L.tags[k + 1],
            name: L.names[k + 1],
            href: L.routes[k + 1],
            titleHtml: formatInlineHtml(titleBlock.text || "", pageIndex, lang),
            bodyHtmls: bs.map((b) => formatInlineHtml(b.text || "", pageIndex, lang)),
            image: (
              <VillaPicture
                shot={images[0][k + 1]}
                pageIndex={0}
                shotIndex={k + 1}
                lang={lang}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            ),
          }))}
        />
      );
    }

    // Homepage Bali Locations Grid (j === 3)
    if (pageIndex === 0 && j === 3) {
      const leadBlock = s.blocks.find((b) => b.type === "p");
      const listBlock = s.blocks.find((b) => b.type === "ul");
      const outroBlock = [...s.blocks].reverse().find((b) => b.type === "p");
      return (
        <LocationsBentoSection
          key="locations"
          eyebrow={L.jumps[0][3]}
          title={s.title}
          leadHtml={formatInlineHtml(leadBlock?.text || "", pageIndex, lang)}
          regionsHtml={(listBlock?.items || []).map((it) => formatInlineHtml(it, pageIndex, lang))}
          outroHtml={formatInlineHtml(outroBlock?.text || "", pageIndex, lang)}
        />
      );
    }

    const imgIdx = storyImageIndex(pageIndex, j);
    const subpageThemes: readonly ("linen" | "obsidian" | "ivory")[] =
      pageIndex === 4 ? ["ivory", "obsidian", "linen"] : ["linen", "obsidian", "ivory"];
    const theme: "obsidian" | "linen" | "ivory" =
      pageIndex === 0
        ? j === 2
          ? "obsidian"
          : "ivory"
        : subpageThemes[(orderIdx ?? j) % subpageThemes.length];
    const isDark = theme === "obsidian";

    // Corporate Retreats 3-day Agenda Tabs (pageIndex === 2, j === 1)
    if (pageIndex === 2 && j === 1) {
      const [lead, ...daysRaw] = groupBlocksByH3(s.blocks);
      const days = daysRaw.map(([tBlock, listBlock], dIdx) => ({
        id: `day${dIdx}`,
        label: `${L.ui.day} ${dIdx + 1}`,
        titleHtml: formatInlineHtml(tBlock.text || "", pageIndex, lang),
        items: (listBlock?.items || [])
          .map((item) => {
            const parsed = parseTimelineItem(item);
            return parsed
              ? {
                  time: parsed.time,
                  title: parsed.title,
                  bodyHtml: formatInlineHtml(parsed.body, pageIndex, lang),
                }
              : null;
          })
          .filter((x): x is { time: string; title: string; bodyHtml: string } => Boolean(x)),
      }));
      return (
        <PinnedStorySection
          key={j}
          id={ANCHORS[pageIndex][j]}
          eyebrow={L.jumps[pageIndex][j]}
          title={s.title}
          theme={theme}
          reverse={imgIdx === 2}
          media={
            imgIdx > 0 ? (
              <VillaPicture
                shot={images[pageIndex][imgIdx]}
                pageIndex={pageIndex}
                shotIndex={imgIdx}
                lang={lang}
                sizes="(max-width: 1024px) 100vw, 44vw"
              />
            ) : undefined
          }
        >
          <CorporateDayTabs
            ariaLabel={L.ui.days}
            leadHtmls={lead.map((b) => formatInlineHtml(b.text || "", pageIndex, lang))}
            days={days}
            isDark={isDark}
          />
        </PinnedStorySection>
      );
    }

    return (
      <PinnedStorySection
        key={j}
        id={ANCHORS[pageIndex][j]}
        eyebrow={L.jumps[pageIndex][j]}
        title={s.title}
        theme={theme}
        reverse={imgIdx === 2}
        media={
          imgIdx > 0 ? (
            <VillaPicture
              shot={images[pageIndex][imgIdx]}
              pageIndex={pageIndex}
              shotIndex={imgIdx}
              lang={lang}
              sizes="(max-width: 1024px) 100vw, 44vw"
            />
          ) : undefined
        }
      >
        {renderBlocks(s.blocks, pageIndex, j, lang, isDark)}
      </PinnedStorySection>
    );
  };

  const faqTitleHtml = p.faqTitle ? p.faqTitle : `${L.ui.faqTitle} <em>${L.ui.faqTitleEm}</em>`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structured }}
      />

      <SiteHeader
        pageIndex={pageIndex}
        lang={lang}
        homeHref={homeHref}
        ctaHref={ctaHref}
        enHref={enHref}
        idHref={idHref}
        waHref={waHref}
        telHref={TEL_HREF}
        phone={PHONE}
        markSvg={markSvgRaw}
        names={L.names}
        routes={L.routes}
        ui={{
          skip: L.ui.skip,
          menu: L.ui.menu,
          open: L.ui.open,
          close: L.ui.close,
          touch: L.ui.touch,
          lang: L.ui.lang,
          waUs: L.ui.waUs,
          call: L.ui.call,
          office: L.ui.office,
          place: L.ui.place,
        }}
      />

      <main id="main">
        <HeroCinematic
          pageIndex={pageIndex}
          lang={lang}
          tag={L.tags[pageIndex]}
          titleLineA={titleA}
          titleLineB={titleB}
          introHtml={formatInlineHtml(p.intro[0], pageIndex, lang)}
          ctaLabel={p.cta}
          ctaHref={ctaHref}
          secondaryLabel={pageIndex === 0 ? L.ui.villaManagers : L.ui.seeHowItWorks}
          secondaryHref={pageIndex === 0 ? `${L.prefix || ""}/villa-partners/` : pageIndex === 6 ? "#brief" : "#overview"}
          exploreLabel={`${L.ui.explore} ${pageIndex ? L.ui.exploreGuide : L.ui.exploreRetreats}`}
          exploreHref={pageIndex === 6 ? "#brief" : "#overview"}
          coords={L.ui.coords}
          place={L.ui.place}
          highlights={L.ui.heroHighlights}
          shot={images[pageIndex][0]}
        />

        {pageIndex === 6 && (
          <section id="brief" className="bg-[#f6f2ea] rp-wrap grid items-start gap-9 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-20">
            <div>
              <SectionEyebrow ruled>{L.tags[6]}</SectionEyebrow>
              <h2 className="font-serif text-[clamp(32px,4.4vw,56px)] leading-[1.02] font-[360] tracking-[-0.035em] text-[#11241d]">
                {L.ui.send}
              </h2>
              <InlineHtml
                as="p"
                html={formatInlineHtml(p.intro[1] || p.intro[0], pageIndex, lang)}
                className="rp-prose mt-5 max-w-[44ch] text-[16.5px] leading-[1.6] text-[#2c3f37]"
              />
              <div className="mt-7 max-w-[48ch] border-t border-[#11241d]/18 pt-5">
                <p className="rp-label text-[10.5px] text-[#224e3e]">
                  {lang === "id" ? "Yang perlu diceritakan" : "What to tell us"}
                </p>
                <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#2c3f37]">
                  {lang === "id"
                    ? "Kami bekerja white-label di bawah nama Anda untuk retreat perusahaan, mastermind, yoga, fitness, kesehatan, dan grup pribadi di Bali. Bagikan tamu berbayar, staf yang ikut, status vila, kebutuhan mobil atau laptop/AV, dan target budget makan, staf, atau total Anda. Kami menghitung paket terbaik sesuai angka itu lengkap dengan PM khusus dan laporan tertulis."
                    : "We work white-label under your brand for company, mastermind, yoga, fitness, health and private retreats in Bali. Share paying guests, staff headcount, villa status, car or laptop/AV needs, and your target food, staff or total budget. We calculate the strongest package inside those numbers, backed by a dedicated project manager and written reporting."}
                </p>
              </div>
              <div className="mt-6 max-w-[48ch] border-t border-[#11241d]/14 pt-5 text-[14.5px] leading-[1.6] text-[#2c3f37]">
                <p className="font-semibold text-[#11241d]">
                  {lang === "id" ? "Retreat Partners, Denpasar, Bali" : "Retreat Partners, Denpasar, Bali"}
                </p>
                <p className="mt-1">
                  Jl. Tukad Barito Timur III No.16, Panjer, Denpasar Selatan, Kota Denpasar, Bali 80226
                </p>
                <p className="mt-1">
                  {lang === "id" ? "WhatsApp atau telepon " : "WhatsApp or phone "}
                  <a href={TEL_HREF} className="font-semibold text-[#11241d] underline">
                    {PHONE}
                  </a>
                  {lang === "id" ? ". Email " : ". Email "}
                  <a href={MAIL_HREF} className="font-semibold text-[#11241d] underline">
                    {EMAIL}
                  </a>
                  {lang === "id"
                    ? ". Kami membalas dalam bahasa Inggris dan Indonesia."
                    : ". We reply in English and Indonesian."}
                </p>
              </div>
            </div>

            <ContactForm
              lang={lang}
              telHref={TEL_HREF}
              phone={PHONE}
              mailHref={MAIL_HREF}
              email={EMAIL}
              waHref={waHref}
              waChat={L.ui.waChat}
              ui={L.ui}
            />
          </section>
        )}

        <JumpGuideAndMarquee
          pageIndex={pageIndex}
          lang={lang}
          homeHref={homeHref}
          homeLabel={L.ui.home}
          pageName={L.names[pageIndex]}
          crumbAria={L.ui.crumb}
          onThisPageAria={L.ui.onThisPage}
          jumps={jumps}
        />

        {pageIndex === 0 ? (
          <>
            <AuthorityLede
              pageIndex={0}
              lang={lang}
              eyebrow={L.ui.gather}
              markSvg={markSvgRaw}
              paragraphsHtml={p.intro.slice(1).map((t) => formatInlineHtml(t, 0, lang))}
            />
            {renderStorySection(1)}
            {renderStorySection(2)}
            {p.sampleDay && <SampleDaySection data={p.sampleDay} />}
            {renderStorySection(0)}
            {p.compare && (
              <CompareSection
                eyebrow={L.ui.compare}
                data={p.compare}
                noteHtml={formatInlineHtml(p.compare.note, 0, lang)}
              />
            )}
            <ConceptStoriesSection lang={lang} />
            {p.scope && (
              <ScopeBentoSection
                eyebrow={p.scope.title}
                title={p.scope.title}
                intro={p.scope.intro}
                itemsHtml={p.scope.items.map((it) => formatInlineHtml(it, 0, lang))}
                outro={p.scope.outro}
              />
            )}
            {renderStorySection(3)}
            <BlueprintStudio lang={lang} contactHref={ctaHref} />
          </>
        ) : (
          <>
            <AuthorityLede
              pageIndex={pageIndex}
              lang={lang}
              eyebrow="Retreat Partners"
              markSvg={markSvgRaw}
              paragraphsHtml={p.intro.slice(1).map((t) => formatInlineHtml(t, pageIndex, lang))}
            />
            {pageIndex === 4 && <BlueprintStudio lang={lang} contactHref={ctaHref} />}
            {ord.map((j, idx) => renderStorySection(j, idx))}
            {pageIndex === 1 && <WhiteLabelTermsSection lang={lang} />}
          </>
        )}

        <FaqSection
          eyebrow={L.ui.faqLabel}
          titleHtml={faqTitleHtml}
          items={p.faq.map((f) => ({
            qHtml: formatInlineHtml(f.q, pageIndex, lang),
            aHtml: formatInlineHtml(f.a, pageIndex, lang),
          }))}
        />

        <ClosingCta
          markSvg={markSvgRaw}
          coords={L.ui.coords}
          place={L.ui.place}
          title={p.closing.title}
          textHtml={formatInlineHtml(p.closing.text, pageIndex, lang)}
          ctaLabel={p.cta}
          ctaHref={ctaHref}
        />
      </main>

      <SiteFooter
        markSvg={markSvgRaw}
        homeHref={homeHref}
        footerLine={L.ui.footerLine}
        footerNavAria={L.ui.footerNav}
        names={L.names}
        routes={L.routes}
        pageIndex={pageIndex}
        officeLabel={L.ui.office}
        deskAddress={DESK_ADDRESS}
        phone={PHONE}
        telHref={TEL_HREF}
        waHref={waHref}
        waChatLabel={L.ui.waChat}
        email={EMAIL}
        mailHref={MAIL_HREF}
        privacyLabel={L.ui.privacy}
        privacyTextHtml={L.ui.privacyText}
        topLabel={L.ui.top}
      />

      <QuickReachDock
        pageIndex={pageIndex}
        reachAria={L.ui.reach}
        waHref={waHref}
        waAria={L.ui.waAria}
        waUs={L.ui.waUs}
        telHref={TEL_HREF}
        callAria={`${L.ui.callAria}${PHONE}`}
        phone={PHONE}
        callShort={L.ui.call}
      />
    </>
  );
}

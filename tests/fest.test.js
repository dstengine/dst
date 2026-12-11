// fest.one's own rules: the ones a guide can break in its data and no other
// suite reads. Every guide is written from a scout's fact sheet, every
// figure on it carries the key of the sheet entry it came from, and each
// entry was read on a day; the cases below hold the copy to those readings,
// to the day its prices stop being true, and to where its links may lead.
// The rest read the built pages: what a reader and a crawler get.
//
//   npm run build:fest && npm run test:fest
//
// No case reaches the network unless FEST_ONLINE=1 is set: a suite that
// needs fest.one to be up would fail for reasons that are not the code's.
// FEST_TODAY=YYYY-MM-DD runs the clock-driven case as of another day.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

// The app's TypeScript imports its neighbours without an extension, as Vite
// allows and Node does not: retry a relative specifier that fails as
// written with ".ts", the same hook tools/lastmod.mjs registers.
registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context);
    } catch (err) {
      if (!specifier.startsWith(".") || path.extname(specifier)) throw err;
      return nextResolve(`${specifier}.ts`, context);
    }
  },
});

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(REPO, "apps/fest");
const DIST = path.join(APP, "dist");

const { events, guides } = await import("../apps/fest/src/data/events/index.ts");
const copy = await import("../apps/fest/src/copy.ts");
const rules = await import("../apps/fest/src/rules.ts");
const cover = await import("../apps/fest/src/cover.ts");
const routes = await import("../apps/fest/src/routes.ts");
const { chrome, keywords, langOf } = await import("../apps/fest/src/site.config.ts");
const { hub } = await import("../apps/fest/src/hub.ts");
const { legacyPages } = await import("../apps/fest/src/legacy.ts");
const nyeMod = await import("../apps/fest/src/nye.ts");
const { wordsOf } = await import("../tools/text-dupes.mjs");

const DAY = 86_400_000;
const isoDay = (iso) => iso.slice(0, 10);
const daysBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / DAY);
const newest = (...dates) => dates.sort((a, b) => Date.parse(b) - Date.parse(a))[0];

/** The guides the hub's cards were built on (the front-page card of 23 Oct
    2026), and what each card's meta line says: Intl's dates in the guide's
    language, compared with any run of spaces as one (U+2009 and U+202F
    vary with the ICU that builds), the place, the language's name. */
const HUB_CARDS = {
  "/creamfields-chile/": { when: "14 – 15 de nov de 2026", place: "Santiago, Chile", label: "Español (Chile)" },
  "/wonderfruit/": { when: "3–7 ธ.ค. 2026", place: "พัทยา, ไทย", label: "ภาษาไทย" },
  "/primavera-sound-sao-paulo/": { when: "5 – 6 de dez. de 2026", place: "São Paulo, Brasil", label: "Português (Brasil)" },
  "/beyond-the-valley/": { when: "28 Dec 2026 – 1 Jan 2027", place: "Barunah Plains, Victoria, Australia", label: "English (Australia)" },
  "/zamna-tulum/": { when: "31 de dic de 2026 – 10 de ene de 2027", place: "Tulum, México", label: "Español (México)" },
  "/field-day/": { when: "1 Jan 2027", place: "Sydney, Australia", label: "English (Australia)" },
  "/igloofest/": { when: "14 janv. – 13 mars 2027", place: "Montréal, Gatineau, Québec, Edmonton", label: "Français (Canada)" },
};
const HUB_SEVEN = new Set(Object.keys(HUB_CARDS));

/** The day every span has expired by: what a page holds once its prices
    have all come off. */
const END_OF_TIME = "9999-12-31";

/** Every string of a guide that reaches a reader, with the page it is on
    (none for the guide's own blurb, which the hub prints) and the date that
    page claims for itself. */
function strings(guide) {
  const main = rules.mainPage(guide);
  const out = [{ where: `${guide.event}/${guide.slug} hubBlurb`, text: guide.hubBlurb, dated: guide.updatedAt }];
  // The place on the guide's hub card, where the guide gives its own.
  if (guide.hubPlace !== undefined) out.push({ where: `${guide.event}/${guide.slug} hubPlace`, text: guide.hubPlace, dated: guide.updatedAt });
  for (const page of guide.pages) {
    const dated = page === main ? newest(page.updatedAt, guide.updatedAt) : page.updatedAt;
    const at = (field) => `${page.slug} ${field}`;
    const add = (field, text) => text !== undefined && out.push({ where: at(field), text, dated, page });
    add("title", page.title);
    add("description", page.description);
    add("h1", page.h1);
    add("lede", page.lede);
    // The facts at a glance and the page's own jump labels print too
    // (Creamfields Chile's main page), so their tags and words are held to
    // the same rules.
    add("glanceHeading", page.glanceHeading);
    page.glance?.forEach((g, i) => {
      add(`glance.${i}.label`, g.label);
      add(`glance.${i}.value`, g.value);
    });
    // The line under them, and the one under the Sources heading
    // (Primavera Sound São Paulo's): copy like the rest.
    add("glanceNote", page.glanceNote);
    // The seller's line under the ticket button (UNTOLD Dubai's tickets
    // page), which prints as words with its tags left out.
    add("cta.seller", page.cta?.seller);
    page.jumps?.forEach((j, i) => add(`jumps.${i}`, j.label));
    page.sections.forEach((s) => {
      add(`sections.${s.id}.heading`, s.heading);
      add(`sections.${s.id}`, s.body);
    });
    page.faq.forEach((row, i) => {
      add(`faq.${i}.q`, row.q);
      add(`faq.${i}.a`, row.a);
    });
    add("sourcesNote", page.sourcesNote);
    add("sources", page.sources);
    add("links", page.links);
    add("foot", page.foot);
  }
  return out;
}

const all = guides.flatMap((guide) => {
  const event = rules.eventOf(events, guide);
  return strings(guide).map((s) => ({ ...s, guide, event }));
});

// ------------------------------------------------------------- the data

describe("the copy and its sheet", () => {
  test("every [key] names an entry of the sheet", () => {
    const missing = [];
    for (const { where, text, event } of all)
      for (const key of copy.tags(text)) if (copy.resolve(event.sheet, key) === undefined) missing.push(`${where}: [${key}]`);
    assert.deepEqual(missing, [], "a tag that resolves to nothing cites nothing");
  });

  // A range mark ("[reread.prices.0-3]") is no tag to TAG, which stops at
  // the hyphen: it would print as text, so marks() stops the build on it
  // (the CTO's gate-3 note 3, Wonderfruit's English twin).
  test("a key-like mark the tag pattern cannot read stops the build", () => {
    const event = events.find((e) => e.slug === "wonderfruit");
    const guide = guides.find((g) => g.event === "wonderfruit" && g.lang === "en");
    const ctx = { event, guide, today: "2026-10-24", where: "fixture" };
    assert.throws(() => copy.inline("The door price is THB 20,000 [prices.1] [reread.prices.0-3].", ctx), /\[reread\.prices\.0-3\] is a mark the tag pattern cannot read/);
    assert.ok(!copy.inline("The door price is THB 20,000 [prices.1].", ctx).includes("["));
  });

  // A card separates its copy blocks with a "---" line, and EDC México's
  // four Fuentes strings shipped with it as their last line: it printed as
  // a lone "---" on the page and in its .md twin, and no other suite saw it
  // (QA round 1, case 18).
  test("no guide string carries a card's '---' separator line", () => {
    const strays = all.filter(({ text }) => /(^|\n)[ \t]*-{3,}[ \t]*(\n|$)/.test(text)).map(({ guide, where }) => `${guide.event}/${guide.slug}: ${where}`);
    assert.deepEqual(strays, [], "a '---' line is the card's, not the page's");
  });

  test("every cited fact has a read date", () => {
    const undated = [];
    for (const { where, text, event } of all)
      for (const key of copy.tags(text))
        if (!copy.isUndated(key) && !copy.readOn(event, key)) undated.push(`${where}: [${key}]`);
    assert.deepEqual(undated, [], "write the reading on the sheet entry, or a readOverrides line with its reason");
  });

  // Measured against the date the page claims, never the clock: a page
  // committed with a fortnight-old reading fails on the day it is
  // committed, and nothing later turns it red. This is what makes "ship by
  // the fourteenth day after the scout read it" a test and not a note.
  test("a reading is at most 14 days older than its page, 42 for prices and fees", () => {
    const stale = [];
    for (const { where, text, dated, event, guide } of all) {
      const outside = new Set(copy.tags(copy.applySpans(text, guide, END_OF_TIME, where)));
      for (const key of copy.tags(text)) {
        if (copy.isUndated(key)) continue;
        const read = copy.readOn(event, key);
        if (!read) continue;
        // A figure that expires in the build has a longer life: its span
        // takes it off the page on the day the guide's `expires` names.
        const limit = key.startsWith("prices") || !outside.has(key) ? 42 : 14;
        const age = daysBetween(read, isoDay(dated));
        if (age > limit) stale.push(`${where}: [${key}] read ${read}, ${age} days before ${isoDay(dated)} (limit ${limit})`);
      }
    }
    assert.deepEqual(stale, [], "re-read these at the source, or do not move the page's updatedAt past them");
  });

  test("a span expires no later than 42 days after the oldest reading inside it", () => {
    const late = [];
    for (const guide of guides) {
      const event = rules.eventOf(events, guide);
      for (const [key, from] of Object.entries(guide.expires)) {
        const reads = strings(guide)
          .flatMap(({ text }) => [...text.matchAll(/\{\{until ([A-Za-z]+)\}\}([\s\S]*?)\{\{\/until\}\}/g)])
          .filter((m) => m[1] === key)
          .flatMap((m) => copy.tags(m[2]))
          .filter((k) => !copy.isUndated(k))
          .map((k) => copy.readOn(event, k))
          .filter(Boolean)
          .sort();
        if (!reads.length) continue;
        const limit = new Date(Date.parse(reads[0]) + 42 * DAY).toISOString().slice(0, 10);
        if (from > limit) late.push(`${guide.event}/${guide.slug}: expires.${key} is ${from}, the oldest reading in its spans is ${reads[0]} (latest allowed ${limit})`);
      }
    }
    assert.deepEqual(late, []);
  });

  // A figure in dollars, reais or baht outside a span would outlive its
  // reading: the build could never take it down. So would one written
  // with its currency code after it, as Mexico writes dollars ("90 USD",
  // Zamna Tulum), which the sign's pattern does not see, or with its sign
  // after it, as Quebec does (« 49,00 $ », « 39 $ », Igloofest), or with
  // its code before it, as Creamfields Chile's English guide writes pesos
  // ("CLP 98,000"), or the dirham, as UNTOLD Dubai's guide writes it
  // ("AED 350"), or the rupee, as Lollapalooza India's writes it ("₹4,499",
  // or with its code), or the euro after its figure, as France writes it
  // (« 735 € », Tomorrowland Winter), or the word after its figure, as
  // Italy writes it (« 139 euro », Nameless; its copy never puts the sign
  // first). Not the cap the organiser's terms put on a cash
  // refund ("capped at AED 1,500"), which is a rule of the terms and no
  // price. The stylised "¥ØU$UK€ ¥UK1MAT$U", an act's name, has no digit
  // after its signs and is none either.
  test("every price sits in an expiry span", () => {
    const loose = [];
    for (const { where, text, guide } of all) {
      const left = copy.applySpans(text, guide, END_OF_TIME, where);
      const hit = left.match(/[^\s]*\$\s?\d[\d,.]*|\d[\d,]*\s?\$(?!\s?\d)|\d[\d,]*\s?บาท|\d[\d,.]*\s?(?:USD|MXN|BRL|CLP|THB|CAD|EUR)\b|\bCLP\s?\d[\d,.]*|(?<!capped at )\bAED\s?\d[\d,.]*|₹\s?\d[\d,]*|\bINR\s?\d[\d,]*|\d[\d,]*\s?INR\b|\d[\d,.]*\s?€|\d[\d.,]*\s?euro\b/g);
      if (hit) loose.push(`${where}: ${hit.join(", ")}`);
    }
    assert.deepEqual(loose, [], "wrap the sentence in {{until prices}}…{{/until}} (or the key its expiry has)");
  });

  // A price table's cells print a figure with neither sign nor code
  // ("128,000", Creamfields Chile's English tables), which no pattern above
  // can tell from a count; in a section of kind "table", any grouped
  // figure or sign left once every span is gone is a price that would
  // outlive its reading (the CTO, gate 3 of that guide).
  // A wide table (scroll) is a section of kind "table" too, so the guard
  // reads Groove Cruise's 34-row grid with no case of its own; the fixture
  // below proves it sees a scrolling table (the CTO, gate 3 of that guide).
  const looseFigures = (guide, page, s) => {
    const where = `${page.slug} sections.${s.id}`;
    const hit = copy.applySpans(s.body, guide, END_OF_TIME, where).match(/\d{1,3}(?:,\d{3})+|\$\d/g);
    return hit ? `${where}: ${hit.join(", ")}` : undefined;
  };
  test("every figure in a price table sits in an expiry span", () => {
    const loose = [];
    for (const guide of guides)
      for (const page of guide.pages)
        for (const s of page.sections.filter((x) => x.kind === "table")) {
          const hit = looseFigures(guide, page, s);
          if (hit) loose.push(hit);
        }
    assert.deepEqual(loose, [], "wrap the row, the caption or the table in {{until prices}}…{{/until}}");
  });
  test("the price-table guard reads a wide table: an unspanned cell in a scroll table is found", () => {
    const guide = guides.find((g) => g.event === "groove-cruise");
    const page = guide.pages.find((p) => p.kind === "pricing");
    const fixture = { id: "fixture", heading: "Fixture", kind: "table", scroll: true, body: "| Stateroom | 4 |\n|---|---|\n| Interior 4V | $1,049 |" };
    assert.match(looseFigures(guide, page, fixture) ?? "", /\$1/);
    assert.equal(looseFigures(guide, page, page.sections.find((x) => x.id === "grid")), undefined);
  });

  // Clock-driven by design: from the day `expires` names, the build drops
  // the spans, and the page is left with the sentences around them. The
  // take-down commit replaces them; until it is made this stays red, so the
  // routine that runs the suites cannot miss the day.
  test("no span names a key that has expired", () => {
    const day = rules.today();
    const due = [];
    for (const guide of guides) {
      for (const [key, from] of Object.entries(guide.expires)) {
        if (day < from) continue;
        const pages = [...new Set(strings(guide)
          .filter(({ text }) => copy.spanKeys(text).includes(key))
          .map(({ page }) => (page ? `/${page.slug}/` : "the hub blurb")))];
        if (pages.length)
          due.push(
            `${guide.event}/${guide.slug}: {{until ${key}}} expired on ${from}, and its spans are still on ${pages.join(", ")}. ` +
              `Make the take-down commit: the writer's replacement sentences in place of each span, the key out of "expires", ` +
              `updatedAt moved to now on each page it touched (the event's task card, "Read-date limits"). ` +
              `To run the suites as of an earlier day meanwhile: FEST_TODAY=YYYY-MM-DD.`,
          );
      }
    }
    assert.deepEqual(due, []);
  });

  test("routes: no two pages at one address, none on a reserved one", () => {
    assert.doesNotThrow(() => routes.assertRoutesAreUnique());
  });

  test("hub order: the next edition first, ended ones last, most recent first", () => {
    const ev = (slug, start, end) => ({ slug, name: slug, edition: { start, end } });
    const g = (event) => ({ slug: "en", event });
    const evs = [ev("a", "2027-03-01"), ev("b", "2026-12-28", "2027-01-01"), ev("c", "2026-06-01", "2026-06-03"), ev("d", "2026-08-01")];
    const order = rules.hubOrder(evs.map((e) => g(e.slug)), evs, "2026-10-22").map((x) => x.event);
    assert.deepEqual(order, ["b", "a", "d", "c"]);
    // On the edition's last day it is still on, and still first.
    assert.equal(rules.hubOrder([g("b"), g("a")], evs, "2027-01-01")[0].event, "b");
  });

  // The hub's months, cards and jump list (the front-page card of 23 Oct
  // 2026). The weekday routine adds a guide a day, so each case reads only
  // the seven guides this card was built on: a new guide is never a red
  // test here for being true.
  test("hub sections: by the month the edition starts, then the past ones under one heading", () => {
    const at = (day) =>
      rules.hubSections(guides, events, day)
        .map((s) => ({ id: s.id, heading: s.heading, events: s.guides.filter((g) => HUB_SEVEN.has(g.path)).map((g) => g.event) }))
        .filter((s) => s.events.length);
    assert.deepEqual(at("2026-10-24"), [
      { id: "m-2026-11", heading: "November 2026", events: ["creamfields-chile"] },
      { id: "m-2026-12", heading: "December 2026", events: ["wonderfruit", "primavera-sound-sao-paulo", "beyond-the-valley", "zamna-tulum"] },
      { id: "m-2027-01", heading: "January 2027", events: ["field-day", "igloofest"] },
    ]);
    // hubOrder breaks the tie on one last day (1 January 2027) by name.
    assert.deepEqual(at("2027-02-01"), [
      { id: "m-2027-01", heading: "January 2027", events: ["igloofest"] },
      { id: "past", heading: "Past editions", events: ["zamna-tulum", "beyond-the-valley", "field-day", "wonderfruit", "primavera-sound-sao-paulo", "creamfields-chile"] },
    ]);
  });

  test("hub jump list: one item per section in order, each title more than its label", () => {
    const ev = (slug, start, end) => ({ slug, name: slug, edition: { start, end } });
    const g = (event) => ({ slug: "en", event });
    const evs = [ev("a", "2026-11-14"), ev("b", "2026-12-05"), ev("c", "2027-01-14"), ev("d", "2027-02-20"), ev("e", "2027-03-06"), ev("z", "2026-06-01", "2026-06-03")];
    const items = rules.hubJumps(rules.hubSections(evs.map((e) => g(e.slug)), evs, "2026-10-24"));
    assert.deepEqual(items.map((i) => i.id), ["m-2026-11", "m-2026-12", "m-2027-01", "m-2027-02", "m-2027-03", "past"]);
    assert.equal(items[0].label, "November 2026");
    assert.equal(items[0].title, "Festival guides for November 2026");
    assert.equal(items.at(-1).title, "Festival guides for past editions");
    for (const i of items) assert.notEqual(i.title.toLowerCase(), i.label.toLowerCase());
  });

  test("hub cards: each guide's dates, place, language and cover", () => {
    const got = {};
    for (const guide of guides.filter((g) => HUB_SEVEN.has(g.path))) {
      const c = rules.hubCard(rules.eventOf(events, guide), guide, "2026-10-24", "fest.one", rules.twinsOf(guides, guide));
      const { start, end } = rules.eventOf(events, guide).edition;
      got[guide.path] = { when: c.when?.text.replace(/\s+/g, " "), place: c.place, label: c.label };
      assert.equal(c.dates.datetime, end && end !== start ? `${start}/${end}` : start, guide.path);
      assert.equal(c.dates.ends[0].datetime, start, guide.path);
      assert.equal(c.dates.ends.at(-1).datetime, end ?? start, guide.path);
      assert.equal(c.label, guide.hubLabel);
      assert.equal(c.onCover, false, guide.path);
      const slug = guide.cover.replace(/^\/covers\/|\.jpg$/g, "");
      for (const want of ["--cover-narrow: image-set(", "--cover-wide: image-set(", `/covers/${slug}-480.avif`, `/covers/${slug}-768.avif`])
        assert.ok(c.coverStyle.includes(want), `${guide.path}: the cover style lacks ${want}`);
    }
    assert.deepEqual(got, HUB_CARDS);
    // Gregorian, not the Buddhist era a Thai date takes by default.
    assert.ok(got["/wonderfruit/"].when.includes("2026") && !got["/wonderfruit/"].when.includes("2569"));
  });

  test("hub card without a cover: the dates go on the panel, and the meta line has no <time>", () => {
    const guide = guides.find((g) => g.path === "/beyond-the-valley/");
    const event = rules.eventOf(events, guide);
    const c = rules.hubCard(event, { ...guide, cover: undefined }, "2026-10-24", "fest.one", []);
    assert.equal(c.onCover, true);
    assert.equal(c.when, undefined);
    assert.equal(c.coverStyle, undefined);
    assert.equal(c.dates.text.replace(/\s+/g, " "), "28 Dec 2026 – 1 Jan 2027");
  });

  // Moved out of GuidePage.astro into cover.ts for the hub's cards: the
  // string /beyond-the-valley/ printed before the move, as the fixture.
  test("cover style: the guide page's image-sets, unchanged by the move to cover.ts", () => {
    const set = (a, b) =>
      `image-set(url(/covers/beyond-the-valley-${a}.avif) type('image/avif') 1x, url(/covers/beyond-the-valley-${b}.avif) type('image/avif') 2x, url(/covers/beyond-the-valley-${a}.webp) type('image/webp') 1x, url(/covers/beyond-the-valley-${b}.webp) type('image/webp') 2x, url(/covers/beyond-the-valley.jpg) type('image/jpeg') 1x)`;
    assert.equal(cover.coverStyle("/covers/beyond-the-valley.jpg", "fest.one"), `--cover-narrow: ${set(480, 768)}; --cover-wide: ${set(768, 1024)}`);
  });

  test("the event's markup drops its prices with the span, and its offers with the edition", () => {
    for (const guide of guides) {
      const event = rules.eventOf(events, guide);
      const main = rules.mainPage(guide);
      if (!guide.expires.prices) continue;
      // The day before the figures come off, or before the first sale an
      // offer names the end of (Wonderfruit's 9 November), whichever comes
      // first: the last day every offer prints.
      const ends = (Array.isArray(event.markup.offers) ? event.markup.offers : []).map((o) => o.priceValidUntil).filter(Boolean);
      const eve = [new Date(Date.parse(guide.expires.prices) - DAY).toISOString().slice(0, 10), ...ends].sort()[0];
      const before = rules.musicEvent(event, guide, main, eve);
      const after = rules.musicEvent(event, guide, main, guide.expires.prices);
      // A list of channels (Primavera Sound São Paulo's) prices only an
      // offer that names a sheet figure, and its stock status perishes with
      // the prices: printed the day before, gone on the day.
      const channels = Array.isArray(event.markup.offers) ? event.markup.offers : undefined;
      before.offers.forEach((o, i) =>
        assert.equal(typeof o.price === "number", channels ? !!channels[i].price : true, "offers carry a price while the reading holds"),
      );
      assert.ok(after.offers?.every((o) => !("price" in o) && !("priceCurrency" in o)) ?? true, "no price once expired");
      if (channels) {
        before.offers.forEach((o, i) =>
          assert.equal(o.availability, channels[i].availability && `https://schema.org/${channels[i].availability}`, "a channel's stock status while the prices hold"),
        );
        assert.ok(after.offers?.every((o) => !("availability" in o)) ?? true, "no stock status once the prices have expired");
      }
      const end = new Date(Date.parse(event.edition.end ?? event.edition.start) + DAY).toISOString().slice(0, 10);
      assert.equal(rules.musicEvent(event, guide, main, end).offers, undefined, "no offers once the edition has ended");
    }
  });

  // An offer whose source names the last day of its sale (Wonderfruit's
  // November Sale, 9 November) prints that day as priceValidUntil, beside
  // the day the sale opened, and is gone the day after; once every offer's
  // sale has ended the event has none (the SEO lead's gate-3 conditions 3
  // and 4 on Wonderfruit: no offer on the 10 November build).
  test("an offer's own end of sale prints, and the offer goes the day after", () => {
    let seen = 0;
    for (const guide of guides) {
      const event = rules.eventOf(events, guide);
      const offers = Array.isArray(event.markup.offers) ? event.markup.offers : [];
      const ends = [...new Set(offers.map((o) => o.priceValidUntil).filter(Boolean))].sort();
      if (!ends.length) continue;
      seen++;
      const main = rules.mainPage(guide);
      const next = (d) => new Date(Date.parse(d) + DAY).toISOString().slice(0, 10);
      for (const until of ends) {
        const on = rules.musicEvent(event, guide, main, until).offers ?? [];
        const ending = on.filter((o) => o.priceValidUntil === until);
        assert.equal(ending.length, offers.filter((o) => o.priceValidUntil === until).length, `${event.slug}: the offers that end on ${until} print that day`);
        for (const o of ending) assert.ok(o.validFrom && typeof o.price === "number", `${event.slug}: an offer with its end of sale has its start and its price`);
        const after = rules.musicEvent(event, guide, main, next(until)).offers ?? [];
        assert.ok(after.every((o) => o.priceValidUntil !== until), `${event.slug}: an offer that ends on ${until} is gone on ${next(until)}`);
      }
      if (offers.every((o) => o.priceValidUntil))
        assert.equal(rules.musicEvent(event, guide, main, next(ends.at(-1))).offers, undefined, `${event.slug}: no offer once every sale has ended`);
    }
    assert.ok(seen > 0, "no guide's offers name an end of sale");
  });

  // Thai lines that state a price, the state of a sale, the gates' hours,
  // a transport or a hotel fact print the day those facts were read: in
  // their own words ("อ่านวันที่ 22 ตุลาคม"), or through {{read}} (the
  // session after Wonderfruit's gate 2, item 4). Every insertion is printed
  // here for the native reader, and each has a day, a month in full and a
  // Gregorian year: a bare th-TH locale prints 2569.
  const READ_CLASS = /^(prices\.|editions\.\d+\.(salesPhases|hours)|transport\.|sellers\.0(\.|$))/;
  const READ_DATED = /อ่านเมื่อ|อ่านวันที่|ณ วันที่|เมื่อ(วันที่)? ?\d{1,2}(–\d{1,2})? (ตุลาคม|กันยายน|พฤศจิกายน)/;
  const THAI_MONTH = /(มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม)/;
  test("a Thai line with a price, a sale state, hours or a fare says when it was read", (t) => {
    const bare = [];
    const printed = [];
    for (const { where, text, guide, event, page } of all) {
      if (!guide.lang.startsWith("th")) continue;
      const unspanned = text.replace(/\{\{until \w+\}\}|\{\{\/until\}\}/g, "");
      for (const line of unspanned.split("\n"))
        if (copy.tags(line).some((k) => READ_CLASS.test(k)) && !READ_DATED.test(line) && !line.includes("{{read}}"))
          bare.push(`${where}: ${line.slice(0, 80)}`);
      if (!text.includes("{{read}}")) continue;
      for (const [field, words] of [["title", page?.title], ["description", page?.description], ["h1", page?.h1]])
        assert.ok(!words?.includes("{{read}}"), `${where}: {{read}} in the ${field}`);
      const ctx = { event, guide, page, today: isoDay(guide.createdAt), where };
      const html = copy.inline(text, ctx).replace(/<span class="nowrap">([^<]*)<\/span>/g, "$1").replace(/\u00a0/g, " ");
      for (const m of html.matchAll(/<span class="read">([^<]*)<\/span>/g)) {
        printed.push(`${where}: ${m[1]}`);
        assert.match(m[1], /^อ่านเมื่อ \d{1,2}(–\d{1,2})? /, `${where}: "${m[1]}" opens with its day`);
        assert.match(m[1], THAI_MONTH, `${where}: "${m[1]}" has no month in full`);
        assert.match(m[1], /\b20\d\d$/, `${where}: "${m[1]}" has no Gregorian year`);
      }
    }
    for (const line of printed) t.diagnostic(line);
    assert.deepEqual(bare, [], "date the line in its words, or put {{read}} before its tags");
    for (const guide of guides.filter((g) => g.lang.startsWith("th"))) {
      assert.ok(printed.length > 0, `${guide.event}/${guide.slug}: no {{read}} printed`);
      assert.ok(!guide.hubBlurb.includes("{{read}}"), `${guide.event}/${guide.slug}: {{read}} in the hub's blurb`);
      for (const page of guide.pages) for (const g of page.glance ?? []) assert.ok(!g.value.includes("{{read}}"), `${page.slug}: {{read}} in the glance`);
      const main = rules.mainPage(guide);
      assert.doesNotMatch(JSON.stringify(rules.musicEvent(rules.eventOf(events, guide), guide, main, isoDay(guide.createdAt))), /อ่านเมื่อ/, "no read date in the markup");
    }
  });

  // The glance's "checked on" is the span of the readings behind the main
  // page's own words, not a date written once and left.
  test("a Thai glance's reading date is the span of its page's readings", () => {
    for (const guide of guides.filter((g) => g.lang.startsWith("th"))) {
      const event = rules.eventOf(events, guide);
      const main = rules.mainPage(guide);
      const row = main.glance?.find((g) => g.label === "ตรวจสอบเมื่อ");
      if (!row) continue;
      const days = all
        .filter((s) => s.guide === guide && s.page === main)
        .flatMap((s) => copy.tags(s.text))
        .filter((k) => !copy.isUndated(k))
        .map((k) => copy.readOn(event, k))
        .filter(Boolean)
        .sort();
      const [y1, m1, d1] = days[0].split("-").map(Number);
      const [y2, m2, d2] = days.at(-1).split("-").map(Number);
      const month = (n) => THAI_MONTH.source.slice(1, -1).split("|")[n - 1];
      const want = days[0] === days.at(-1) ? `${d1} ${month(m1)} ${y1}` : y1 === y2 && m1 === m2 ? `${d1}–${d2} ${month(m1)} ${y1}` : `${d1} ${month(m1)} – ${d2} ${month(m2)} ${y2}`;
      assert.equal(row.value.replace(/\u00a0/g, " ").replace(/\u2060/g, ""), want, `${main.slug}: the glance's reading date`);
    }
  });

  // "Sold out" is a fact of one camping tier on the stay page, never of the
  // event: not in a title, a summary, an h1 or a lede, and no offer says it.
  test("a Thai guide says sold out only where the copy does", () => {
    for (const guide of guides.filter((g) => g.lang.startsWith("th"))) {
      for (const page of guide.pages)
        for (const field of ["title", "description", "h1", "lede"])
          assert.doesNotMatch(page[field], /sold out|SoldOut|ขายหมด/i, `${page.slug}: ${field}`);
      const main = rules.mainPage(guide);
      const markup = JSON.stringify(rules.musicEvent(rules.eventOf(events, guide), guide, main, isoDay(guide.createdAt)));
      assert.doesNotMatch(markup, /SoldOut/, `${guide.event}/${guide.slug}: an offer marked sold out`);
    }
  });
});

// ------------------------------------------------------------ the links

/** Hosts no page of the network names: Russian outlets, shops and
    platforms (~/dst rules: no Russian source or link anywhere). */
const RUSSIAN = /(^|\.)(ru|su|xn--p1ai|xn--d1acj3b)$|(^|\.)(vk\.com|ok\.ru|yandex\.[a-z]+|ya\.ru|dzen\.ru|rutube\.ru|mail\.ru)$/;
const hostOf = (url) => new URL(url).hostname.toLowerCase();

/** A hop traces to the sheet entry it was read from, on that entry's own
    host, whole hostname: a source in `sources`; for a maps search, the
    sheet key of the organiser's instruction it follows; for an organiser's
    form the sheet holds as an official seller with its own URL and reading
    (Field Day's MobTix form), that seller's key, "sellers.N" (the fest
    director's gate-3 condition 6). Nothing else is accepted. */
function assertTraced(event, key, go) {
  // A seller's document (Primavera Sound São Paulo's two Drive files): the
  // link the seller's page gives to it, on the sheet, is the hop's URL less
  // its query, and the file is on Drive.
  if (go.kind === "seller-document") {
    const link = copy.resolve(event.sheet, go.source);
    assert.ok(typeof link?.url === "string", `go.${key}: ${go.source} names no link with a url on the sheet`);
    assert.equal(link.url.split("?")[0], go.url, `go.${key}: not the url of ${go.source}, less its query`);
    assert.equal(hostOf(go.url), "drive.google.com", `go.${key}: a seller's document is a Drive file`);
    return;
  }
  if (go.kind === "maps") {
    assert.ok(copy.resolve(event.sheet, go.source) !== undefined, `go.${key}: source "${go.source}" names nothing on the sheet`);
    assert.match(go.url, /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/, `go.${key}: a maps hop is a plain maps search`);
    return;
  }
  if (/^sellers\.\d+$/.test(go.source)) {
    const seller = copy.resolve(event.sheet, go.source);
    assert.ok(seller?.official === true && seller.url && seller.readOn, `go.${key}: ${go.source} is not an official seller with its own url and readOn`);
    assert.equal(hostOf(go.url), hostOf(seller.url), `go.${key}: leads to another host than its seller ${go.source}`);
    return;
  }
  const source = (event.sheet.sources ?? {})[go.source];
  assert.ok(source, `go.${key}: source "${go.source}" is not in the sheet's sources`);
  assert.equal(hostOf(go.url), hostOf(source.url), `go.${key}: leads to another host than its source ${go.source}`);
}

// /new-years-eve/ (apps/fest/src/nye.ts): its words name the festivals the
// data puts over New Year, and a day after the season never stops a build.
describe("the New Year page", () => {
  test("the copy names the English guides the data puts over New Year, today", () => {
    const page = nyeMod.nye(rules.today());
    assert.ok(page.current, `${page.path}: the data gives ${page.guides.map((g) => g.event).join(", ")}, the copy names ${page.events.join(", ")}; rewrite the copy in src/nye.ts`);
  });
  test("every member is an English guide, and the line goes on its main page only", () => {
    const day = rules.today();
    for (const g of nyeMod.nye(day).guides) assert.match(g.lang, /^en\b/, g.slug);
    for (const g of guides) if (!/^en\b/.test(g.lang)) assert.equal(nyeMod.linksNye(g, day), false, `${g.event}/${g.slug}`);
  });
  test("a build after New Year, or in the next season, still has the page", () => {
    for (const day of ["2026-12-31", "2027-01-01", "2027-01-02", "2027-01-11", "2027-03-01", "2027-06-30", "2027-07-01", "2027-12-01"]) {
      const page = nyeMod.nye(day);
      assert.equal(page.year, 2026, day);
      assert.deepEqual(page.guides.map((g) => g.event).sort(), [...page.events].sort(), day);
    }
  });
  test("an edition counts when it runs over the night of 31 December or on 1 January", () => {
    const over = (start, end) => nyeMod.overNewYear({ start, end }, 2026);
    assert.equal(over("2026-12-28T08:00:00+11:00", "2027-01-01T18:00:00+11:00"), true);
    assert.equal(over("2027-01-01T12:00:00+11:00", "2027-01-01T23:00:00+11:00"), true);
    assert.equal(over("2026-12-31T22:00:00-05:00", "2027-01-10"), true);
    assert.equal(over("2026-12-03T16:00:00+07:00", "2026-12-07T12:00:00+07:00"), false);
    assert.equal(over("2027-01-14T19:30", "2027-02-07T00:30"), false);
  });
});

describe("where a guide's links lead", () => {
  const KINDS = ["organiser", "seller", "resale", "venue", "public-body", "press", "seller-document", "maps"];

  for (const event of events) {
    const sources = event.sheet.sources ?? {};
    test(`${event.slug}: every hop is of a known kind and traces to its source`, () => {
      for (const [key, go] of Object.entries(event.go)) {
        assert.ok(KINDS.includes(go.kind), `go.${key}: kind "${go.kind}"`);
        assert.ok(go.title && go.title.trim(), `go.${key}: a hop's anchor needs a title`);
        assertTraced(event, key, go);
      }
    });

    test(`${event.slug}: no Russian host, in the hops or the sources`, () => {
      const urls = [...Object.values(event.go).map((g) => g.url), ...Object.values(sources).map((s) => s.url).filter(Boolean)];
      assert.deepEqual(urls.filter((u) => RUSSIAN.test(hostOf(u))), []);
    });

    // A resale market is linked only when the organiser names it as the
    // official one, in its own pages: rule 5 of the event-page pipeline.
    test(`${event.slug}: a resale hop is the one the organiser names`, () => {
      for (const [key, go] of Object.entries(event.go).filter(([, g]) => g.kind === "resale")) {
        assert.ok(go.namedBy?.length, `go.${key}: a resale hop says which of the organiser's sources name it`);
        for (const s of go.namedBy) assert.equal(sources[s]?.kind, "organiser", `go.${key}: namedBy ${s} is not the organiser's`);
        const seller = (event.sheet.sellers ?? []).find((x) => x.url === go.url);
        assert.ok(seller?.official, `go.${key}: the sheet's sellers do not list ${go.url} as official`);
      }
      if (event.slug === "beyond-the-valley") {
        const resale = Object.values(event.go).filter((g) => g.kind === "resale");
        assert.deepEqual(resale.map((g) => [g.source, g.namedBy]), [["s11", ["s2", "s6"]]], "Tixel, s11, named by s2 and s6, and nothing else");
      }
    });

    test(`${event.slug}: a seller's document is a plain Drive file view`, () => {
      for (const [key, go] of Object.entries(event.go).filter(([, g]) => g.kind === "seller-document"))
        assert.match(go.url, /^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/view$/, `go.${key}`);
    });
  }

  // The seller branch is the one loosening of the rule, so it is shown to
  // hold on a sheet of its own: the seller's host and no other, and only a
  // seller that is official, with its own URL and reading.
  test("a seller's key traces a hop only to that seller's own host", () => {
    const form = "https://docs.google.com/forms/d/e/fixture/viewform";
    const event = {
      sheet: {
        sources: {},
        sellers: [
          { official: true, url: form, readOn: "2026-10-21" },
          { official: false, url: "https://example.org/", readOn: "2026-10-21" },
          { official: true, url: "https://example.net/" },
        ],
      },
    };
    const hop = (source, url) => ({ kind: "organiser", source, url, title: "fixture" });
    assert.doesNotThrow(() => assertTraced(event, "form", hop("sellers.0", form)));
    assert.throws(() => assertTraced(event, "form", hop("sellers.0", "https://forms.example.com/viewform")), /another host/);
    assert.throws(() => assertTraced(event, "form", hop("sellers.0", "https://www.docs.google.com/forms/")), /another host/);
    assert.throws(() => assertTraced(event, "form", hop("sellers.1", "https://example.org/")), /not an official seller/);
    assert.throws(() => assertTraced(event, "form", hop("sellers.2", "https://example.net/")), /not an official seller/);
    assert.throws(() => assertTraced(event, "form", hop("sellers.9", form)), /not an official seller/);
  });

  // An event in two languages (Zamna Tulum: es-MX, then its English twin)
  // has one set of hops. Each hop's `title` is in the language of the first
  // guide that links it (titleLang, set by the loader), and every other
  // guide that links it reads its own entry of `titles`; an entry for a
  // language that does not link the hop, or for the hop's own language, is
  // a tooltip nobody reads or a second one for the same page.
  const linked = (guide) => {
    const keys = new Set();
    const walk = (v) => {
      if (typeof v === "string") copy.goKeysIn(v, guide.event).forEach((k) => keys.add(k));
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(guide);
    return keys;
  };
  test("a hop has a title in the language of every guide that links it, and titles holds no other", () => {
    const bad = [];
    for (const event of events) {
      const own = guides.filter((g) => g.event === event.slug);
      const links = new Map(own.map((g) => [g, linked(g)]));
      for (const [key, go] of Object.entries(event.go)) {
        const first = own.find((g) => links.get(g).has(key)) ?? own[0];
        if (go.titleLang !== first?.lang) bad.push(`${event.slug} go.${key}: titleLang ${go.titleLang}, the first guide linking it is ${first?.lang}`);
        for (const g of own.filter((x) => links.get(x).has(key)))
          if (g.lang !== go.titleLang && !go.titles?.[g.lang]) bad.push(`${event.slug} go.${key}: no title in ${g.lang}, which links it`);
        for (const lang of Object.keys(go.titles ?? {})) {
          if (lang === go.titleLang) bad.push(`${event.slug} go.${key}: titles.${lang} is the hop's own language`);
          else if (!own.some((g) => g.lang === lang && links.get(g).has(key))) bad.push(`${event.slug} go.${key}: titles.${lang}, and no ${lang} guide links it`);
        }
      }
    }
    assert.deepEqual(bad, []);
  });

  // A hop written for the twin alone, which the first guide then links too,
  // takes the first guide's language: the twin's page fails the build until
  // the hop has a title in English, rather than print the Spanish one.
  test("a twin-only hop the first guide comes to link fails the twin's page until titles has it", () => {
    const event = events.find((e) => e.slug === "zamna-tulum");
    const [es, en] = guides.filter((g) => g.event === "zamna-tulum");
    const esLinking = { ...es, hubBlurb: `${es.hubBlurb} [Zamna](/go/zamna-tulum-official/)` };
    const langs = copy.hopLanguages(event, [esLinking, en]);
    assert.equal(langs.official, "es-MX");
    assert.equal(copy.hopLanguages(event, [es, en]).official, "en");
    const fixture = { ...event, go: Object.fromEntries(Object.entries(event.go).map(([k, t]) => [k, { ...t, titleLang: langs[k] }])) };
    const ctx = { event: fixture, guide: en, today: "2026-10-24", where: "fixture" };
    assert.throws(() => copy.inline("The [organiser's listing](/go/zamna-tulum-official/).", ctx), /\/go\/zamna-tulum-official\/ has no title in en/);
    const titled = { ...fixture, go: { ...fixture.go, official: { ...fixture.go.official, titles: { en: "Zamna Tulum's event listing" } } } };
    assert.match(copy.inline("The [organiser's listing](/go/zamna-tulum-official/).", { ...ctx, event: titled }), /title="Zamna Tulum&#39;s event listing"|title="Zamna Tulum's event listing"/);
  });

  // An offer as another guide's copy gives it (Offer.perGuide), and a day
  // (a subEvents item's perGuide, its name): keyed by the language of one
  // of the event's guides, never the first guide's, whose words the shared
  // fields already are.
  test("an offer's or a day's perGuide names another guide of its event, never the first", () => {
    const bad = [];
    for (const event of events) {
      const own = guides.filter((g) => g.event === event.slug);
      const offers = [...(Array.isArray(event.markup.offers) ? event.markup.offers : []), ...(event.markup.subEvents ?? []).flatMap((d) => d.offers ?? [])];
      for (const o of [...offers, ...(event.markup.subEvents ?? [])])
        for (const [lang, over] of Object.entries(o.perGuide ?? {})) {
          if (!own.some((g) => g.lang === lang)) bad.push(`${event.slug}: perGuide.${lang}, and no ${lang} guide`);
          if (lang === own[0].lang) bad.push(`${event.slug}: perGuide.${lang} is the first guide's`);
          if (over.go && !event.go[over.go]) bad.push(`${event.slug}: perGuide.${lang}.go "${over.go}" is no hop`);
        }
    }
    assert.deepEqual(bad, []);
  });

  // The markup's own perGuide (an address in a later guide's language) is
  // keyed as an offer's is: by the lang of one of the event's guides, never
  // the first's, whose words the address already is.
  test("the markup's perGuide names another guide of its event, never the first", () => {
    const bad = [];
    for (const event of events) {
      const own = guides.filter((g) => g.event === event.slug);
      for (const lang of Object.keys(event.markup.perGuide ?? {})) {
        if (!own.some((g) => g.lang === lang)) bad.push(`${event.slug}: markup.perGuide.${lang}, and no ${lang} guide`);
        if (lang === own[0].lang) bad.push(`${event.slug}: markup.perGuide.${lang} is the first guide's`);
      }
    }
    assert.deepEqual(bad, []);
  });

  // Wonderfruit's English MusicEvent gives the place as its page does, in
  // English; the Thai one keeps the Thai guide's words (the SEO lead's
  // note 12).
  test("Wonderfruit's English MusicEvent is in Pattaya, Chonburi; the Thai one as before", () => {
    const event = events.find((e) => e.slug === "wonderfruit");
    const address = (lang) => {
      const guide = guides.find((g) => g.event === "wonderfruit" && g.lang === lang);
      return JSON.stringify(rules.musicEvent(event, guide, rules.mainPage(guide), "2026-10-24").location.address);
    };
    assert.equal(address("en"), JSON.stringify({ "@type": "PostalAddress", addressLocality: "Pattaya", addressRegion: "Chonburi", addressCountry: "TH" }));
    assert.equal(address("th-TH"), JSON.stringify({ "@type": "PostalAddress", addressLocality: "พัทยา", addressRegion: "ชลบุรี", addressCountry: "TH" }));
  });

  // Primavera Sound São Paulo's English MusicEvent names its two days and
  // the box office as its page does (subEvents[].perGuide, Offer.perGuide);
  // the Portuguese one keeps the Portuguese guide's words (gate 3, CTO 2).
  test("Primavera Sound São Paulo's English MusicEvent names its days and the box office in English; the Portuguese one as before", () => {
    const event = events.find((e) => e.slug === "primavera-sound-sao-paulo");
    const node = (lang) => {
      const guide = guides.find((g) => g.event === event.slug && g.lang === lang);
      return rules.musicEvent(event, guide, rules.mainPage(guide), "2026-10-24");
    };
    const en = node("en");
    const pt = node("pt-BR");
    assert.deepEqual(en.subEvent.map((d) => d.name), ["Saturday 5 December", "Sunday 6 December"]);
    assert.deepEqual(pt.subEvent.map((d) => d.name), ["Sábado, 5 de dezembro", "Domingo, 6 de dezembro"]);
    assert.deepEqual(en.offers.map((o) => o.seller.name), ["Ingresse", "Working Title box office"]);
    assert.deepEqual(pt.offers.map((o) => o.seller.name), ["Ingresse", "Bilheteria oficial (Working Title)"]);
  });

  // UNTOLD Dubai's organiser moved the edition from 5 November 2026 to
  // 19 March 2027 (markup.previousStartDate), so its MusicEvent says so; no
  // other guide's changes (the SEO lead's gate-1 note 11 on that card). Its
  // four offers name no priceValidUntil, as no source gives an end of sale
  // (gate 3, item 13): from the take-down they keep their seller and hop
  // and lose the price, and after the edition there are none.
  test("UNTOLD Dubai's MusicEvent is rescheduled from 5 November 2026, every other guide's scheduled, and its offers name no end of sale", () => {
    const node = (g, day) => rules.musicEvent(events.find((e) => e.slug === g.event), g, rules.mainPage(g), day);
    for (const g of guides) {
      const n = node(g, "2026-11-06");
      if (g.event === "untold-dubai") {
        assert.equal(n.eventStatus, "https://schema.org/EventRescheduled");
        assert.equal(n.previousStartDate, "2026-11-05");
        assert.equal(n.startDate, "2027-03-19T18:00:00+04:00");
        assert.equal(n.endDate, "2027-03-21");
        assert.deepEqual(n.offers.map((o) => [o.seller.name, o.price, o.priceCurrency, o.url]), [
          ["UNTOLD Dubai", 350, "AED", "https://fest.one/go/untold-dubai-tickets/"],
          ["UNTOLD Dubai", 900, "AED", "https://fest.one/go/untold-dubai-tickets/"],
          ["District by Zomato", 350, "AED", "https://fest.one/go/untold-dubai-district/"],
          ["District by Zomato", 900, "AED", "https://fest.one/go/untold-dubai-district/"],
        ]);
        for (const o of n.offers) assert.ok(!("priceValidUntil" in o) && !("validFrom" in o), JSON.stringify(o));
        const down = node(g, "2026-12-18");
        assert.equal(down.offers.length, 4);
        for (const o of down.offers) assert.ok(!("price" in o) && !("availability" in o), JSON.stringify(o));
        assert.ok(!("offers" in node(g, "2027-03-22")));
      } else {
        assert.equal(n.eventStatus, "https://schema.org/EventScheduled", `${g.event}/${g.slug}`);
        assert.ok(!("previousStartDate" in n), `${g.event}/${g.slug}`);
      }
    }
  });

  // Lollapalooza India's MusicEvent (the SEO lead's gate-1 note 9 and gate-3
  // notes 4 and 5): the organiser's dates, days only, scheduled, its three
  // organisers, the fourteen acts of the organiser's own text in order as
  // PerformingGroups, and one offer, BookMyShow's floor from the general
  // sale, InStock as read, with no tier name and no end of sale. From the
  // take-down it keeps its seller and hop and loses price and availability,
  // and after the edition there is none. No other guide's root event names
  // a performer: the line-ups by day print theirs inside each subEvent (the
  // CTO's gate-3 note 2), so the pin reads the root node only.
  test("Lollapalooza India's MusicEvent names its organisers, its fourteen acts and BookMyShow's floor, and no other root event a performer", () => {
    const node = (g, day) => rules.musicEvent(events.find((e) => e.slug === g.event), g, rules.mainPage(g), day);
    for (const g of guides) {
      const n = node(g, "2026-11-09");
      if (g.event !== "lollapalooza-india") {
        // EDC México names its own three, Tomorrowland Winter its
        // forty-seven, Nameless its one and Pa'l Norte its three, each
        // pinned in its own test.
        if (g.event !== "edc-mexico" && g.event !== "tomorrowland-winter" && g.event !== "nameless" && g.event !== "pal-norte") assert.ok(!("performer" in n), `${g.event}/${g.slug}`);
        continue;
      }
      assert.equal(n.eventStatus, "https://schema.org/EventScheduled");
      assert.equal(n.startDate, "2027-01-23");
      assert.equal(n.endDate, "2027-01-24");
      assert.deepEqual(n.organizer, [
        { "@type": "Organization", name: "Lollapalooza, LLC", sameAs: "https://www.lollaindia.com/" },
        { "@type": "Organization", name: "C3 Presents" },
        { "@type": "Organization", name: "BookMyShow Live" },
      ]);
      assert.deepEqual(n.performer.map((p) => [p["@type"], p.name]), [
        "Olivia Dean", "Limp Bizkit", "KATSEYE", "Fontaines D.C.",
        "5 Seconds of Summer", "St. Vincent", "Steve Angello", "¥ØU$UK€ ¥UK1MAT$U", "Stewart Copeland and Ricky Kej", "Rachel Chinouriri", "Ecca Vandal", "Alain Johannes",
        "Scribe", "Noni-Mouse",
      ].map((name) => ["PerformingGroup", name]));
      assert.deepEqual(n.offers, [{
        "@type": "Offer", price: 4499, priceCurrency: "INR", availability: "https://schema.org/InStock", validFrom: "2026-09-03",
        url: "https://fest.one/go/lollapalooza-india-tickets/", seller: { "@type": "Organization", name: "BookMyShow" },
      }]);
      assert.deepEqual(node(g, "2026-12-21").offers, [{
        "@type": "Offer", validFrom: "2026-09-03",
        url: "https://fest.one/go/lollapalooza-india-tickets/", seller: { "@type": "Organization", name: "BookMyShow" },
      }]);
      assert.ok(!("offers" in node(g, "2027-01-25")));
    }
  });

  // EDC México's MusicEvent (the SEO lead's gate-1 note 5 and gate-3 notes 2
  // and 3; the fest director's gate-3 term 4): Friday's doors to Monday's
  // 02:00 close, Mexico City time with the offset its zone gives in
  // February, scheduled; its two organisers; the three acts the press put
  // at the front, each in the organiser's own list; and two offers with no
  // price, availability or end of sale, Ticketmaster's from its general
  // sale. The markup never carries a price: on 10 November nothing could be
  // bought, and from 12 November the Wise Owl figure may be a closed
  // phase's. The take-down of the prices changes nothing, and after the
  // edition there is no offer.
  test("EDC México's MusicEvent names its organisers and three headliners, and offers Ticketmaster and Front Gate with no price", () => {
    const ev = events.find((e) => e.slug === "edc-mexico");
    const g = guides.find((x) => x.event === "edc-mexico");
    const node = (day) => rules.musicEvent(ev, g, rules.mainPage(g), day);
    const n = node("2026-11-10");
    assert.equal(n.eventStatus, "https://schema.org/EventScheduled");
    assert.equal(n.startDate, "2027-02-19T16:00:00-06:00");
    assert.equal(n.endDate, "2027-02-22T02:00:00-06:00");
    assert.deepEqual(n.organizer, [
      { "@type": "Organization", name: "Insomniac Events", sameAs: "https://mexico.edc.com/" },
      { "@type": "Organization", name: "OCESA" },
    ]);
    const acts = ev.sheet.lineup.acts;
    assert.deepEqual(n.performer.map((p) => [p["@type"], p.name]), ["Martin Garrix", "Tiësto", "Fatboy Slim"].map((name) => ["PerformingGroup", name]));
    for (const p of n.performer) assert.ok(acts.includes(p.name), `${p.name} is not in the organiser's list`);
    const offers = [
      { "@type": "Offer", validFrom: "2026-11-13T14:00:00-06:00", url: "https://fest.one/go/edc-mexico-ticketmaster/", seller: { "@type": "Organization", name: "Ticketmaster México" } },
      { "@type": "Offer", url: "https://fest.one/go/edc-mexico-frontgate/", seller: { "@type": "Organization", name: "Front Gate Tickets" } },
    ];
    assert.deepEqual(n.offers, offers);
    assert.deepEqual(node("2026-12-22").offers, offers);
    assert.ok(!("offers" in node("2027-02-22")));
  });

  // Pa'l Norte's MusicEvent (card 2026-12-08-pal-norte-es, the SEO lead's
  // gate-1 note 6 and gate-3 notes 1 and 2): the organiser's three days,
  // dates only, scheduled; Parque Fundidora at the organiser's own 2026
  // point; Apodaca Group with no sameAs; the three headliners, one a day,
  // each the organiser's (lineup.headliners); and the passes on sale on 11
  // December at Ticketmaster México, each at the organiser's price and in
  // stock: three three-day passes through their own hops, and one two-day
  // pass a tier through the organiser's tickets page, where the days are
  // picked (the SEO lead's round-4 ruling 3, after the critic). From the
  // take-down (expires.prices, 22 January 2027) each offer keeps its name,
  // hop and seller and loses price, currency and availability, and after the
  // edition there is none.
  test("Pa'l Norte's MusicEvent names its three headliners and offers seven priced passes until the take-down", () => {
    const ev = events.find((e) => e.slug === "pal-norte");
    const g = guides.find((x) => x.event === "pal-norte");
    const node = (day) => rules.musicEvent(ev, g, rules.mainPage(g), day);
    const n = node("2026-12-11");
    assert.equal(n.name, "Tecate Pa'l Norte 2027");
    assert.equal(n.eventStatus, "https://schema.org/EventScheduled");
    assert.equal(n.startDate, "2027-03-26");
    assert.equal(n.endDate, "2027-03-28");
    assert.deepEqual(n.location.geo, { "@type": "GeoCoordinates", latitude: 25.678225, longitude: -100.289574 });
    assert.equal(n.location.name, "Parque Fundidora");
    assert.equal(n.location.address.postalCode, "64010");
    assert.deepEqual(n.organizer, { "@type": "Organization", name: "Apodaca Group" });
    const heads = ev.sheet.lineup.headliners;
    assert.deepEqual(n.performer.map((p) => [p["@type"], p.name]), ["Travis Scott", "Post Malone", "Charli XCX"].map((name) => ["PerformingGroup", name]));
    for (const p of n.performer) assert.ok(Object.values(heads).includes(p.name), `${p.name} is not one of the organiser's headliners`);
    const offer = (go, name, price) => ({
      "@type": "Offer", name,
      ...(price ? { price, priceCurrency: "MXN", availability: "https://schema.org/InStock" } : {}),
      url: `https://fest.one/go/pal-norte-${go}/`, seller: { "@type": "Organization", name: "Ticketmaster México" },
    });
    assert.deepEqual(n.offers, [
      offer("ticketmaster-general", "Abono General, 3 días", 5590),
      offer("ticketmaster-general-plus", "Abono General Plus, 3 días", 6375),
      offer("ticketmaster-hospitality", "Abono Hospitality, 3 días", 26165),
      offer("tickets", "Abono General, 2 días", 4110),
      offer("tickets", "Abono General Plus, 2 días", 4445),
      offer("tickets", "Abono Ascendente, 2 días", 7080),
      offer("tickets", "Abono VIP, 2 días", 9490),
    ]);
    assert.deepEqual(node("2027-01-21").offers, n.offers);
    assert.deepEqual(node("2027-01-22").offers, [
      offer("ticketmaster-general", "Abono General, 3 días"),
      offer("ticketmaster-general-plus", "Abono General Plus, 3 días"),
      offer("ticketmaster-hospitality", "Abono Hospitality, 3 días"),
      offer("tickets", "Abono General, 2 días"),
      offer("tickets", "Abono General Plus, 2 días"),
      offer("tickets", "Abono Ascendente, 2 días"),
      offer("tickets", "Abono VIP, 2 días"),
    ]);
    assert.ok(!("offers" in node("2027-03-29")));
  });

  // Tomorrowland Winter's MusicEvent (card 2026-11-16, CTO gate 3): the
  // week from the first evening at 19:00 to the last night's 01:30, Paris
  // winter time; the resort as the Place, its geo and no street (the
  // open-air stage has none); seven priced Tickets Festival, the
  // organiser's two packages sold out with no price, Sunweb's with none;
  // from the take-down (expires.prices) every offer keeps its name, hop
  // and seller and loses its price and state, and the offers go with the
  // edition. The forty-seven acts are the organiser's.
  test("Tomorrowland Winter's MusicEvent: the week, the resort, seven prices, two sold-out packages and Sunweb's", () => {
    const ev = events.find((e) => e.slug === "tomorrowland-winter");
    const g = guides.find((x) => x.event === "tomorrowland-winter");
    const node = (day) => rules.musicEvent(ev, g, rules.mainPage(g), day);
    const n = node("2026-11-17");
    assert.equal(n.startDate, "2027-03-20T19:00:00+01:00");
    assert.equal(n.endDate, "2027-03-27T01:30:00+01:00");
    assert.equal(n.location.name, "L'Alpe d'Huez");
    assert.ok(n.location.geo && !("streetAddress" in n.location.address), "the Place");
    assert.equal(n.location.address.addressCountry, "FR");
    const priced = n.offers.filter((o) => "price" in o);
    assert.deepEqual(priced.map((o) => [o.price, o.priceCurrency]), [735, 1125, 560, 950, 190, 340, 130].map((p) => [p, "EUR"]));
    assert.deepEqual(n.offers.filter((o) => "availability" in o).map((o) => [o.name, o.availability, "price" in o]), [
      ["Package Festival 7 jours", "https://schema.org/SoldOut", false],
      ["Package Festival 4 jours", "https://schema.org/SoldOut", false],
    ]);
    const sunweb = n.offers.at(-1);
    assert.deepEqual([sunweb.name, sunweb.url, sunweb.seller.name, "price" in sunweb], ["Package Sunweb, Auris-en-Oisans ou Vaujany", "https://fest.one/go/tomorrowland-winter-sunweb/", "Sunweb", false]);
    assert.equal(n.offers.length, 10);
    for (const o of n.offers) assert.ok(o.url.startsWith("https://fest.one/go/tomorrowland-winter-") && !("priceValidUntil" in o), o.name);
    const down = node(g.expires.prices);
    assert.deepEqual(down.offers.map((o) => o.name), n.offers.map((o) => o.name));
    for (const o of down.offers) assert.ok(!("price" in o) && !("priceCurrency" in o) && !("availability" in o), o.name);
    assert.ok(!("offers" in node("2027-03-28")));
    assert.equal(n.performer.length, 47);
    for (const p of n.performer) assert.ok(ev.sheet.lineup.acts.includes(p.name), `${p.name} is not in the organiser's list`);
  });

  // A question's own anchor (FaqRow.id) is a slug, and no other target of
  // its page has its name: not a section, not the template's own ids (the
  // CTO's gate-3 note 2 on UNTOLD Dubai: an empty id would print id="").
  test("a FAQ row's id is a slug and names nothing else on its page", () => {
    const bad = [];
    for (const g of guides)
      for (const page of g.pages) {
        const taken = new Set([...page.sections.map((s) => s.id), "questions", "sources", "glance", "content", "main", ...(page.h1Id ? [page.h1Id] : [])]);
        const ids = page.faq.filter((r) => r.id !== undefined).map((r) => r.id);
        for (const id of ids) {
          if (!/^[a-z][a-z0-9-]*$/.test(id)) bad.push(`${page.slug}: row id "${id}" is not a slug`);
          if (taken.has(id)) bad.push(`${page.slug}: row id "${id}" is taken on its page`);
          if (ids.indexOf(id) !== ids.lastIndexOf(id)) bad.push(`${page.slug}: row id "${id}" twice`);
        }
      }
    assert.deepEqual(bad, []);
  });

  // The house's English ("en") keeps its tokens and dates together and
  // glues them in a long run; en-AU, Beyond The Valley's and Field Day's,
  // is set as it was before "en" took them.
  test("an English twin's tokens keep together, and en-AU is set as before", () => {
    const zamna = events.find((e) => e.slug === "zamna-tulum");
    const en = guides.find((g) => g.event === "zamna-tulum" && g.lang === "en");
    const btv = guides.find((g) => g.lang === "en-AU");
    const short = "Mr Nice VIP sells it at 2,196 USD until 3:00 a.m. in its 4th release.";
    const long = `${"A season of single nights in the jungle at Tulum, with doors at ten and the last set at dawn, sold night by night. ".repeat(2)}Read on 24 October 2026, from Mr Nice VIP at 2,196 USD.`;
    const at = (guide, event, text) => copy.inline(text, { event, guide, today: "2026-10-24", where: "fixture" });
    const twin = at(en, zamna, short);
    for (const token of ["Mr Nice VIP", "2,196 USD", "3:00 a.m.", "4th release"]) assert.ok(twin.includes(`<span class="nowrap">${token}</span>`), token);
    // A day with its month glued, its year left free (copy.ts, GLUE_EN).
    assert.ok(at(en, zamna, long).includes("24\u00a0October 2026") && at(en, zamna, long).includes("Mr\u00a0Nice\u00a0VIP") && at(en, zamna, long).includes("2,196\u00a0USD"));
    const btvEvent = rules.eventOf(events, btv);
    assert.equal(at(btv, btvEvent, short), short);
    assert.equal(at(btv, btvEvent, long), long);
    // Creamfields Chile's forms, on its own twin: a code before its sum,
    // and the club's phone; en-AU leaves them as they were.
    const cream = events.find((e) => e.slug === "creamfields-chile");
    const cen = guides.find((g) => g.event === "creamfields-chile" && g.lang === "en");
    const chile = "From CLP 98,000 a day, USD 46 a day by the travel advice, and the club on +56 2 2693 9600.";
    const set = at(cen, cream, chile);
    for (const token of ["CLP 98,000", "USD 46", "+56 2 2693 9600"]) assert.ok(set.includes(`<span class="nowrap">${token}</span>`), token);
    assert.equal(at(btv, btvEvent, chile), chile);
    // Wonderfruit's baht, its code before the sum, held as Chile's pesos
    // are, and with the word that says what it prices.
    const wf = events.find((e) => e.slug === "wonderfruit");
    const wen = guides.find((g) => g.event === "wonderfruit" && g.lang === "en");
    const baht = "The 5-Day Full Pass costs THB 12,900 and the Weekend Pass THB 11,500.";
    assert.ok(at(wen, wf, baht).includes('<span class="nowrap">THB 12,900</span>'));
    assert.ok(at(wen, wf, "Daily breakfast for the whole stay: THB 1,700 a guest.").includes('<span class="nowrap">THB 1,700 a</span>'));
    // A shared three-bed tent stranded its "bed" at 320 px (copy.ts,
    // EN_TOKENS); the critic's round 1 found the token unpinned.
    assert.ok(at(wen, wf, "A shared three-bed tent.").includes('<span class="nowrap">three-bed</span>'));
    // A sum ends on its digit: the comma after it stays outside the span
    // (the critic's round 1 found "THB 9,500," seven times).
    assert.ok(at(wen, wf, "The Weekend Pass is THB 9,500, a little less.").includes('<span class="nowrap">THB 9,500</span>, a little less.'));
    assert.equal(at(btv, btvEvent, baht), baht);
    // The bonus scale's items keep the word with its figure (QA round 1).
    const scale = "CLP 50,000 loaded: CLP 5,000 bonus";
    assert.ok(at(cen, cream, scale).includes('<span class="nowrap">CLP 5,000 bonus</span>'));
    assert.equal(at(btv, btvEvent, scale), scale);
    // And what its line-break sweep found split (copy.ts, EN_TOKENS): a
    // size with its unit, a phase with its number, a share with its word,
    // an ordinal with its noun, a quoted age with its word, and "line-up"
    // whole in a short run; in a long one, the same pairs and a count of
    // artists by no-break spaces.
    const sweep = "On 5,000 m², Venta 3 at 20% off, the 20th anniversary, \"mayores de 18 años\", and the line-up page.";
    const swept = at(cen, cream, sweep);
    for (const token of ["5,000 m²", "Venta 3", "20% off", "20th anniversary", "18 años", "line-up"]) assert.ok(swept.includes(`<span class="nowrap">${token}</span>`), token);
    const prose = `${"Two days at the Club Hípico, six stages a day, every name in the order of the seller's own pictures. ".repeat(2)}It counts 85 artists, a zone of 5.000 m², Venta 3 at 20% off, the 20th anniversary and "mayores de 18 años".`;
    const glued = at(cen, cream, prose);
    for (const pair of ["85\u00a0artists", "5.000\u00a0m²", "Venta\u00a03", "20%\u00a0off", "20th\u00a0anniversary", "18\u00a0años"]) assert.ok(glued.includes(pair), pair);
    assert.equal(at(btv, btvEvent, sweep), sweep);
    assert.equal(at(btv, btvEvent, prose), prose);
    // Primavera Sound São Paulo's forms, the Portuguese row's as its English
    // copy quotes them: a law's number, the circuit's phone, the bag size.
    // A short run holds each in a span, a long one by no-break spaces; en-AU
    // leaves them as they were.
    const psp = events.find((e) => e.slug === "primavera-sound-sao-paulo");
    const pen = guides.find((g) => g.event === "primavera-sound-sao-paulo" && g.lang === "en");
    const brazil = "Under Lei nº 12.933/2013, call (11) 5666-8822, and bring a bag up to 20 × 30 cm.";
    const kept = at(pen, psp, brazil);
    for (const token of ["nº 12.933/2013", "(11) 5666-8822", "20 × 30 cm"]) assert.ok(kept.includes(`<span class="nowrap">${token}</span>`), token);
    const para = `${"Two days at the Autódromo de Interlagos, gates at half past twelve, and every rule in the promoter's own terms. ".repeat(2)}${brazil}`;
    const held = at(pen, psp, para);
    for (const pair of ["nº\u00a012.933/2013", "(11)\u00a05666-8822", "20\u00a0×\u00a030\u00a0cm"]) assert.ok(held.includes(pair), pair);
    assert.equal(at(btv, btvEvent, brazil), brazil);
    assert.equal(at(btv, btvEvent, para), para);
    // A railway line keeps its number and colour (QA round 1), and a count
    // its "acts": one span in a short run, glued in a long one, and en-AU
    // leaves them as they were.
    const rail = "Change at Pinheiros to Line 9-Esmeralda, or take Line 13 from the airport, for 40 acts.";
    const railKept = at(pen, psp, rail);
    for (const token of ["Line 9-Esmeralda", "Line 13", "40 acts"]) assert.ok(railKept.includes(`<span class="nowrap">${token}</span>`), token);
    const railPara = `${"Two days at the Autódromo de Interlagos, gates at half past twelve, and every rule in the promoter's own terms. ".repeat(2)}${rail}`;
    const railHeld = at(pen, psp, railPara);
    for (const pair of ["Line\u00a09-Esmeralda", "Line\u00a013", "40\u00a0acts"]) assert.ok(railHeld.includes(pair), pair);
    assert.equal(at(btv, btvEvent, rail), rail);
    assert.equal(at(btv, btvEvent, railPara), railPara);
  });

  // An English heading keeps a day with its month and a share with its
  // word ("Saturday 14 | November: six stages" and "20% | off" broke in
  // Creamfields Chile's sweep); en-AU's headings are set as they were.
  test("an English heading keeps a day with its month, and en-AU's is unchanged", () => {
    assert.equal(copy.headingHtml("Saturday 14 November: six stages", "en"), 'Saturday <span class="nowrap">14 November:</span> six stages');
    assert.equal(copy.headingHtml("Banco de Chile: 20% off and instalments, for its cardholders", "en"), 'Banco de Chile: <span class="nowrap">20% off</span> and instalments, for its cardholders');
    assert.equal(copy.headingHtml("Monday 28 December", "en-AU"), "Monday 28 December");
    assert.equal(copy.headingHtml("What the tables showed on 24 October 2026", "en"), 'What the tables showed on 24 <span class="nowrap">October 2026</span>');
  });

  // A month with its year wider than the column at 320 px is a keep-date in
  // an English heading, not a nowrap: "December 2026" pushed Primavera Sound
  // São Paulo's English line-up page sideways. A narrower month keeps its
  // nowrap and en-AU's headings are set as they were. "line-up came out"
  // holds the word and the verb apart, and an h1 holds the runs its page
  // names (h1Keep), escaped as Astro escapes the text it prints.
  test("an English heading's wide month is a keep-date, and an h1 keeps the runs its page names", () => {
    assert.equal(copy.headingHtml("Saturday 5 December 2026", "en"), 'Saturday 5 <span class="keep-date">December 2026</span>');
    assert.equal(copy.headingHtml("Weekend 4: 4–6 February 2027", "en"), 'Weekend 4: <span class="nowrap">4–6</span> <span class="nowrap">February 2027</span>');
    assert.equal(copy.headingHtml("Saturday 5 December 2026", "en-AU"), 'Saturday 5 <span class="nowrap">December 2026</span>');
    assert.equal(copy.headingHtml("When the line-up came out", "en"), 'When the <span class="nowrap">line-up</span> <span class="nowrap">came out</span>');
    assert.equal(copy.headingHtml("Questions about the line-up", "en"), "Questions about the line-up");
    assert.equal(copy.h1Html("Primavera Sound São Paulo 2026 line-up by day", ["line-up", "by day"]), 'Primavera Sound São Paulo 2026 <span class="nowrap">line-up</span> <span class="nowrap">by day</span>');
    assert.equal(copy.h1Html(`Montreal's "Igloofest" & more`), "Montreal&#39;s &quot;Igloofest&quot; &amp; more");
    assert.throws(() => copy.h1Html("Igloofest 2027 line-up", ["by day"]), /not once/);
  });

  // A heading's longest unbreakable run (copy.ts, longestRun), which holds
  // an h1 over 11 characters to its column (theme.css, .long-run): a
  // no-break space joins ("Programmation\u00a0:" is one run, where a split
  // on \s made it two: QA and the critic, round 1, 24 October 2026), a dash
  // breaks unless a word joiner follows it, and Thai and CJK letters break
  // as spaces do, so only the Latin words of such a heading count. The
  // dash fixtures each have their longest run across the dash, so each
  // rule decides one (the critic, round 2: the first ones held either way).
  // A free hyphen shortens "Jacques-Cartier", a joiner lengthens it, the
  // dash or slash counts with the word before it, and a hyphen-minus before
  // a digit joins where U+2010 does not (UAX #14).
  test("a heading's run joins at a no-break space, breaks after a free dash, and counts no Thai or CJK", () => {
    assert.equal(copy.longestRun("Programmation Igloofest 2027"), 13);
    assert.equal(copy.longestRun("Wonderfruit 2026 accommodation and travel"), 13);
    assert.equal(copy.longestRun("Programmation\u00a0: la soirée"), 15);
    assert.equal(copy.longestRun("Billets\u202f: 49\u2007$"), 9);
    assert.equal(copy.longestRun("The three $99.90 tickets: 18–25s, MobTix"), 8);
    assert.equal(copy.longestRun("21–\u206024 octobre"), 7);
    assert.equal(copy.longestRun("Le Quai Jacques-Cartier"), 8);
    assert.equal(copy.longestRun("Le Quai Jacques-\u2060Cartier"), 15);
    assert.equal(copy.longestRun("Wonderfruit 2026 accommodation–and travel"), 14);
    assert.equal(copy.longestRun("accommodation—and travel"), 14);
    assert.equal(copy.longestRun("accommodation/travel"), 14);
    assert.equal(copy.longestRun("Covid-19 rules"), 8);
    assert.equal(copy.longestRun("Wonderfruit-2026"), 16);
    assert.equal(copy.longestRun("Wonderfruit\u20102026"), 12);
    assert.equal(copy.longestRun("Wonderfruit 2026 ที่พักและการเดินทาง"), 11);
    assert.equal(copy.longestRun("Wonderfruit 2026 音樂節指南"), 11);
    assert.equal(copy.longestRun("ワンダーフルーツ はじめての"), 0);
  });

  // A struck price prints its strike and its word, in the language of its
  // guide: the Spanish tables' "$128.000 (tachado)" and the English twin's
  // "128,000 (crossed out)" (Creamfields Chile). An open price is plain,
  // and a word of the other language is a fault the build stops on.
  test("a struck price is struck in Spanish and in English, an open one plain", () => {
    const event = events.find((e) => e.slug === "creamfields-chile");
    const table = (lang, rows) => {
      const guide = guides.find((g) => g.event === "creamfields-chile" && g.lang === lang);
      return copy.blocks(rows, { event, guide, today: "2026-10-24", where: "fixture" }, "table");
    };
    const es = table("es-CL", "| Fase | Precio normal |\n|---|---|\n| Venta 3 | $128.000 (tachado) |\n| Venta 4 | $160.000 |");
    assert.ok(es.includes('<td role="cell" data-label="Precio normal" class="struck"><span class="nowrap"><s>$128.000</s> (tachado)</span></td>'), es);
    assert.ok(es.includes('<td role="cell" data-label="Precio normal">$160.000</td>'), es);
    const en = table("en", "| Phase | Normal price |\n|---|---|\n| Venta 3 | 128,000 (crossed out) |\n| Venta 4 | 160,000 |");
    assert.ok(en.includes('<td role="cell" data-label="Normal price" class="struck"><span class="nowrap"><s>128,000</s> (crossed out)</span></td>'), en);
    assert.ok(en.includes('<td role="cell" data-label="Normal price">160,000</td>'), en);
    assert.throws(() => table("en", "| Phase | Normal price |\n|---|---|\n| Venta 3 | 128,000 (tachado) |"), /a struck price says "\(tachado\)" on a guide in en/);
    assert.throws(() => table("es-CL", "| Fase | Precio normal |\n|---|---|\n| Venta 3 | $128.000 (crossed out) |"), /a struck price says "\(crossed out\)" on a guide in es-CL/);
  });
});

// ------------------------------------------------------- the built site

const built = existsSync(DIST);

/** Every HTML page in dist, by its path: "/beyond-the-valley/tickets/". */
function pages() {
  const out = new Map();
  (function walk(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === "index.html") {
        const rel = path.relative(DIST, path.dirname(full)).split(path.sep).join("/");
        out.set(rel ? `/${rel}/` : "/", readFileSync(full, "utf8"));
      }
    }
  })(DIST);
  return out;
}

// The words a reader sees: tags out, entities back, and the word joiner a
// Thai range carries after its dash (copy.ts, GLUE.th) taken out, as it has
// no width and no sound.
const decode = (s) =>
  s.replace(/<[^>]+>/g, "").replace(/\u2060/g, "").replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/** The anchors of a page: href, title and the text a reader sees. */
const anchors = (html) =>
  [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map((m) => ({
    href: m[1].match(/\shref="([^"]*)"/)?.[1],
    title: m[1].match(/\stitle="([^"]*)"/)?.[1],
    rel: m[1].match(/\srel="([^"]*)"/)?.[1] ?? "",
    // Text a screen reader hears too, the visually hidden part included.
    text: decode(m[2]),
  }));

describe("the built pages", { skip: built ? false : "apps/fest/dist is missing: npm run build:fest first" }, () => {
  const html = built ? pages() : new Map();
  const content = [...html].filter(([p]) => !p.startsWith("/go/"));
  // The archive of the old festival site, whose pages are the app's since
  // 23 Oct 2026 and keep the archive's body as written: held to what every
  // page of the site is (titles, hops, ids), not to what a guide's linking
  // is, which was built for the guides.
  const LEGACY = new Set(legacyPages.map((p) => p.path));

  // The New Year's Eve page (apps/fest/src/nye.ts) is the one page that is
  // neither the hub, a guide's nor the archive's.
  test("the hub, the New Year's Eve page and every guide page, and no other content page", () => {
    const expected = ["/", "/new-years-eve/", ...guides.flatMap((g) => g.pages.map((p) => `/${p.slug}/`)), ...LEGACY].sort();
    assert.deepEqual(content.map(([p]) => p).sort(), expected);
  });

  // An h1 whose longest run is over 11 characters carries .long-run and
  // its run, and theme.css holds it to that run on a phone, never below
  // --step-2, hyphenated below it (the fest director's ruling at QA, 24
  // October 2026). These are the pages that carry it: one more is a title
  // edit that changed a page's h1 size, and must be seen. Lollapalooza
  // India's five h1s open on "Lollapalooza", twelve letters, from the day
  // the guide was built (9 November 2026). Groove Cruise's itinerary h1
  // holds "2028 itinerary" by a no-break space, a run of 14, which broke
  // "2028 | itinerary" from 300 to 340 px and at 1280 (the line-break
  // sweep, 7 December 2026). No h2 carries it yet: the h2s' hyphenation
  // moves eight pages and is a card of its own.
  test("exactly thirteen h1s carry long-run, each with its own run, and no h2 does", () => {
    const raw = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, "\u00a0").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    const h1s = {}, h2s = [], missed = [];
    for (const [p, h] of content) {
      for (const m of h.matchAll(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/g)) {
        const run = copy.longestRun(raw(m[2]));
        if (/\bclass="[^"]*\blong-run\b/.test(m[1])) {
          h1s[p] = Number(m[1].match(/style="--h1-run: (\d+)"/)?.[1]);
          assert.equal(h1s[p], run, `${p}: --h1-run is not the h1's run`);
        } else if (run > 11 && h.includes('<article class="container guide">')) missed.push(`${p}: ${run}`);
      }
      for (const m of h.matchAll(/<h2\b([^>]*)>/g)) if (/\blong-run\b/.test(m[1])) h2s.push(p);
    }
    assert.deepEqual(h1s, {
      "/groove-cruise/itinerary/": 14,
      "/igloofest/programmation/": 13,
      "/lollapalooza-india/": 12,
      "/lollapalooza-india/faq/": 12,
      "/lollapalooza-india/lineup/": 12,
      "/lollapalooza-india/location/": 12,
      "/lollapalooza-india/tickets/": 12,
      "/tomorrowland-winter/": 12,
      "/tomorrowland-winter/billets/": 12,
      "/tomorrowland-winter/comment-y-aller/": 12,
      "/tomorrowland-winter/dates-lieu/": 12,
      "/tomorrowland-winter/programmation/": 13,
      "/wonderfruit/en/stay/": 13,
    });
    assert.deepEqual(missed, []);
    assert.deepEqual(h2s, []);
  });

  // The hub is the root since 23 Oct 2026, and /festivals/, where it was
  // while the archive kept /, is a redirect: nothing links to the redirect
  // (the wordmark, the root crumb and the footer link lead to /), and
  // nothing links to a fragment of the root, which has none.
  test('nothing links to the hub\'s old address: no href="/festivals/" or "/#"', () => {
    const found = [];
    for (const [p, h] of html)
      for (const bad of ['href="/festivals/"', 'href="/festivals"', 'href="https://fest.one/festivals/"', 'href="/#'])
        if (h.includes(bad)) found.push(`${p}: ${bad}`);
    assert.deepEqual(found, []);
    assert.ok(html.get("/").includes('class="site-name" href="/"'), "the wordmark does not lead to /");
  });

  // A tooltip that reads the label back spends the attribute on nothing
  // (LOCAL.md); it is the rule the shared chrome had to learn for this
  // site: the intermediate crumb, the jump list, the footer link.
  test("no anchor's title is its own text", () => {
    const same = [];
    for (const [p, h] of html)
      for (const a of anchors(h))
        if (a.title !== undefined && decode(a.title).toLowerCase() === a.text.toLowerCase()) same.push(`${p}: "${a.text}" -> ${a.href}`);
    assert.deepEqual(same, []);
  });

  test("every hop out is nofollow and goes through /go/", () => {
    const loose = [];
    for (const [p, h] of content)
      for (const a of anchors(h)) {
        if (!a.href) continue;
        if (a.href.startsWith("/go/") && !/\bnofollow\b/.test(a.rel)) loose.push(`${p}: ${a.href} without rel="nofollow"`);
        if (/^https?:/.test(a.href) && !a.href.startsWith("https://fest.one/")) loose.push(`${p}: ${a.href} links out directly`);
      }
    assert.deepEqual(loose, []);
  });

  test("every page has at least three other pages linking to it", () => {
    const inbound = new Map(content.filter(([p]) => !LEGACY.has(p)).map(([p]) => [p, new Set()]));
    for (const [from, h] of content)
      for (const a of anchors(h)) {
        const to = a.href?.replace(/^https:\/\/fest\.one/, "").replace(/#.*$/, "");
        if (to && to !== from && inbound.has(to)) inbound.get(to).add(from);
      }
    const thin = [...inbound].filter(([, s]) => s.size < 3).map(([p, s]) => `${p}: ${s.size}`);
    assert.deepEqual(thin, []);
  });

  test("titles: at most 60 code points, with the keyword; a guide's with the event and its year", () => {
    // The SEO lead's ruling on Beyond The Valley's location page (gate 2,
    // note 6): its title is the entity and the venue, and the year that
    // says the venue is current is in its description.
    // The SEO lead's ruling on UNTOLD Dubai's (gate 3, item 14) is a
    // second such page, whose description carries no year either: the
    // query it serves is the place, "where is untold dubai", and a year
    // would make it compete with the main page's. Its year is held to the
    // page's first lede paragraph instead ("UNTOLD Dubai 2027 is at Dubai
    // Parks and Resorts…"), so the entry is no blanket waiver.
    const YEARLESS = {
      "/beyond-the-valley/location/": "the place outlives the edition; the year is in the description",
      "/untold-dubai/location/": "the query is the place, not the edition; the year is in the lede (SEO gate 3, item 14)",
    };
    const YEAR_IN_LEDE = new Set(["/untold-dubai/location/"]);
    const bad = [];
    const routesByPath = new Map(routes.guideRoutes().map((r) => [r.path, r]));
    for (const [p, h] of content) {
      const title = decode(h.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
      const lang = (h.match(/<html\b[^>]*\slang="([^"]*)"/)?.[1] ?? "en").slice(0, 2);
      const keyword = keywords[lang] ?? keywords.en;
      if ([...title].length > 60) bad.push(`${p}: ${[...title].length} code points`);
      if (!title.toLowerCase().includes(keyword.toLowerCase())) bad.push(`${p}: no "${keyword}"`);
      const r = routesByPath.get(p);
      if (!r) continue;
      // Case aside: the organiser writes "UNTOLD Dubai", and the titles
      // the form people type, "Untold Dubai" (the SEO lead's gate-1 note 2
      // on that card). Every other guide's title has its name's case.
      if (!title.toLowerCase().includes(r.event.name.toLowerCase())) bad.push(`${p}: no "${r.event.name}"`);
      // The edition's year as its name carries it: the year it starts, or
      // the year it ends where it runs across New Year and the organiser
      // names it by that (Zamna Tulum 2027, from 31 December 2026; the CTO's
      // Z6). No other year.
      const years = [...new Set([r.event.edition.start, r.event.edition.end ?? r.event.edition.start].map((d) => d.slice(0, 4)))];
      const description = decode(h.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
      const lede = decode(h.match(/<p class="lede">([\s\S]*?)<\/p>/)?.[1] ?? "");
      if (!years.some((y) => title.includes(y) || (YEARLESS[p] && (YEAR_IN_LEDE.has(p) ? lede : description).includes(y)))) bad.push(`${p}: no ${years.join(" or ")}`);
    }
    assert.deepEqual(bad, []);
    assert.equal(decode(html.get("/").match(/<title>([\s\S]*?)<\/title>/)[1]), hub.title);
  });

  // The trail a reader sees and the one the BreadcrumbList gives a search
  // engine say the same names in the same order (the CTO's gate-3 item 3
  // on Primavera Sound São Paulo, whose crumbs are the guide's own words).
  test("the visible trail equals the BreadcrumbList names on every guide page", () => {
    const bad = [];
    const graph = (node, into = []) => {
      if (Array.isArray(node)) node.forEach((n) => graph(n, into));
      else if (node && typeof node === "object") {
        if (node["@type"] === "BreadcrumbList") into.push(node);
        Object.values(node).forEach((v) => graph(v, into));
      }
      return into;
    };
    for (const route of routes.guideRoutes()) {
      const h = html.get(route.path) ?? "";
      const nav = h.match(/<nav class="crumbs"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
      const seen = [...nav.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => decode(m[1]));
      const lists = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => graph(JSON.parse(m[1])));
      if (lists.length !== 1) { bad.push(`${route.path}: ${lists.length} BreadcrumbLists`); continue; }
      const named = lists[0].itemListElement.map((i) => i.name);
      if (!seen.length || JSON.stringify(seen) !== JSON.stringify(named)) bad.push(`${route.path}: "${seen.join(" › ")}" against "${named.join(" › ")}"`);
      // And the same addresses: each crumb's link made absolute, the last
      // the page's canonical. Every item is the hub or a page of this
      // guide, so a guide in a second language (/zamna-tulum/en/) cannot
      // send its trail through the first guide's page or a crumb "En".
      const hrefs = [...nav.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1].match(/<a href="([^"]+)"/)?.[1]);
      const canonical = h.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      const seenUrls = hrefs.map((href, i) => (i === hrefs.length - 1 ? canonical : href && `https://fest.one${href}`));
      const urls = lists[0].itemListElement.map((i) => i.item);
      if (JSON.stringify(seenUrls) !== JSON.stringify(urls)) bad.push(`${route.path}: ${seenUrls.join(" › ")} against ${urls.join(" › ")}`);
      const own = new Set(["https://fest.one/", ...route.guide.pages.map((p) => `https://fest.one/${p.slug}/`)]);
      for (const u of urls) if (!own.has(u)) bad.push(`${route.path}: the BreadcrumbList names ${u}, not the hub or a page of this guide`);
    }
    assert.deepEqual(bad, []);
  });

  // Each hop's tooltip on a guide's page is its title in that guide's
  // language: the hop's own where the guide is its titleLang, else the
  // guide's entry in `titles` (copy.ts).
  test("a hop's tooltip on a guide page is in that guide's language", () => {
    const bad = [];
    for (const route of routes.guideRoutes()) {
      for (const a of anchors(html.get(route.path) ?? "").filter((x) => x.href?.startsWith(`/go/${route.event.slug}-`))) {
        const go = route.event.go[a.href.slice(`/go/${route.event.slug}-`.length, -1)];
        const want = route.guide.lang === go.titleLang ? go.title : go.titles?.[route.guide.lang];
        // The ticket button and its second link carry the titles the copy
        // gives them (Slots.cta: UNTOLD Dubai's "The organiser's own
        // checkout for the UNTOLD Dubai 2027 passes"), in the guide's
        // language as the copy is.
        const cta = route.page.cta;
        const own = cta && [[cta.href, cta.title], ...(cta.secondary ? [[cta.secondary.href, cta.secondary.title]] : [])].some(([href, title]) => href === a.href && decode(title) === decode(a.title ?? ""));
        if (!own && decode(a.title ?? "") !== decode(want ?? "")) bad.push(`${route.path}: ${a.href} titled "${a.title}", not "${want}"`);
      }
    }
    assert.deepEqual(bad, []);
  });

  // A hop's page speaks the language its title is written in, where that
  // language's chrome has the hop's words (fr: Igloofest's twenty); every
  // other hop is Redirect's English page with no link back (Zamna Tulum's
  // fourteen English-only hops among them, and Igloofest's seventeen
  // English ones, as en has no hop row).
  test("a hop's page speaks its titleLang guide's language, or is the English redirect", () => {
    const bad = [];
    const count = {};
    for (const event of events)
      for (const [key, go] of Object.entries(event.go)) {
        const p = `/go/${event.slug}-${key}/`;
        const h = html.get(p) ?? "";
        const guide = guides.find((g) => g.event === event.slug && g.lang === go.titleLang);
        const words = guide && chrome[langOf(guide.lang)].hop;
        const lang = h.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
        if (words) {
          if (lang !== guide.lang) bad.push(`${p}: <html lang="${lang}">, not ${guide.lang}`);
          if (!anchors(h).some((a) => a.href === guide.path)) bad.push(`${p}: no link back to ${guide.path}`);
        } else {
          if (lang !== "en") bad.push(`${p}: <html lang="${lang}">, not Redirect's en`);
          if (anchors(h).some((a) => guides.some((g) => g.path === a.href))) bad.push(`${p}: a link back on Redirect's English page`);
        }
        const tag = `${event.slug}:${go.titleLang}:${words ? "own" : "en"}`;
        count[tag] = (count[tag] ?? 0) + 1;
      }
    assert.deepEqual(bad, []);
    assert.equal(count["igloofest:fr-CA:own"], 20);
    assert.equal(count["igloofest:en:en"], 17);
    assert.equal(count["zamna-tulum:en:en"], 14);
    assert.equal(count["wonderfruit:en:en"], 6);
    assert.equal(count["primavera-sound-sao-paulo:en:en"], 13);
  });

  // An event in two languages: every page names each of its event's
  // guides' page of the same kind, and x-default is the first guide's.
  test("an event in two languages: hreflang to each guide's page of the kind, x-default the first", () => {
    const bad = [];
    for (const route of routes.guideRoutes()) {
      const own = guides.filter((g) => g.event === route.event.slug);
      if (own.length < 2) continue;
      const want = own.flatMap((g) => g.pages.filter((p) => p.kind === route.page.kind).map((p) => `${g.lang} https://fest.one/${p.slug}/`));
      const first = own[0].pages.find((p) => p.kind === route.page.kind);
      if (first) want.push(`x-default https://fest.one/${first.slug}/`);
      const got = [...(html.get(route.path) ?? "").matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map((m) => `${m[1]} ${m[2]}`);
      if (JSON.stringify(got) !== JSON.stringify(want)) bad.push(`${route.path}: ${got.join(", ")}`);
    }
    assert.deepEqual(bad, []);
  });

  // A guide's MusicEvent sells only through hops its own pages link (the
  // SEO lead's note 2 on the English twin): an offer's url is one of the
  // /go/ links of that guide's pages, its twin's not counted.
  const musicEvents = (h) => {
    const out = [];
    const walk = (n) => {
      if (Array.isArray(n)) n.forEach(walk);
      else if (n && typeof n === "object") {
        if (n["@type"] === "MusicEvent") out.push(n);
        Object.values(n).forEach(walk);
      }
    };
    for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) walk(JSON.parse(m[1]));
    return out;
  };
  test("a guide's MusicEvent offers lead through hops that guide's pages link", () => {
    const bad = [];
    for (const guide of guides) {
      const hrefs = new Set(guide.pages.flatMap((p) => anchors(html.get(`/${p.slug}/`) ?? "").map((a) => a.href)));
      for (const page of guide.pages)
        for (const me of musicEvents(html.get(`/${page.slug}/`) ?? ""))
          for (const o of me.offers ?? []) {
            const at = o.url.replace(/^https:\/\/fest\.one/, "");
            if (!at.startsWith("/go/") || !hrefs.has(at)) bad.push(`/${page.slug}/: ${me.name} offers through ${o.url}, which no page of the guide links`);
          }
    }
    assert.deepEqual(bad, []);
  });

  test("Zamna Tulum's English MusicEvent sells through its own hops and names its tiers; the Spanish one as before", () => {
    const offers = (p) => musicEvents(html.get(p) ?? "").flatMap((me) => (me.offers ?? []).map((o) => ({ event: me.name, name: o.name, seller: o.seller.name, url: o.url.replace("https://fest.one/go/zamna-tulum-", "").replace(/\/$/, "") })));
    const en = offers("/zamna-tulum/en/");
    const es = offers("/zamna-tulum/");
    // Once the edition has ended neither page offers anything (musicEvent).
    if (rules.today() > events.find((e) => e.slug === "zamna-tulum").edition.end) {
      assert.deepEqual([en, es], [[], []]);
      return;
    }
    const multipass = (list, seller) => list.filter((o) => o.event === "Zamna Tulum 2027" && o.seller === seller).map((o) => o.url);
    assert.deepEqual(multipass(en, "Mr Nice VIP"), ["multipass-en", "multipass-en"]);
    assert.deepEqual(multipass(en, "Tixr"), ["tixr-multipass", "tixr-multipass"]);
    assert.deepEqual(multipass(es, "Mr Nice VIP"), ["multipass", "multipass"]);
    assert.deepEqual(multipass(es, "Tixr"), ["tixr", "tixr"]);
    const general = (list) => list.find((o) => o.event.startsWith("ANYMA") && o.name.startsWith("General"))?.name;
    assert.equal(general(en), "General 1st release");
    assert.equal(general(es), "General 1.er release");
  });

  test("an id appears once on a page, and a section's is not one the page keeps", () => {
    const twice = [];
    for (const [p, h] of content) {
      const ids = [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
      ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => twice.push(`${p}: #${id}`));
    }
    assert.deepEqual(twice, []);
    for (const g of guides)
      for (const page of g.pages)
        for (const s of page.sections)
          assert.ok(!["questions", "sources", "content", "main"].includes(s.id), `${page.slug}: section id "${s.id}" is the template's`);
  });

  // The questions UNTOLD Dubai's other pages link to carry their ids on its
  // FAQ page, and Lollapalooza India's FAQ page carries the four its copy
  // gives (#age, which its tickets page links, and #bags, #reentry and
  // #access, which no link names yet): each link titled by its question, and
  // landing on a row of its own guide. No other row on the site prints an id
  // (Faq.astro prints none where the data gives none), and no page of the
  // dist, hops included, repeats one.
  test("the FAQ rows with ids are UNTOLD Dubai's and Lollapalooza India's, each link titled by its question", () => {
    const rowIds = (h) => [...h.matchAll(/<details class="faq-item" id="([^"]*)"/g)].map((m) => m[1]);
    const ROWS = { "/untold-dubai/faq/": ["age", "times", "items"], "/lollapalooza-india/faq/": ["age", "bags", "reentry", "access"] };
    const LINKED = { "/untold-dubai/faq/": ["age", "items", "times"], "/lollapalooza-india/faq/": ["age"] };
    for (const [path, ids] of Object.entries(ROWS)) assert.deepEqual(rowIds(html.get(path)), ids, path);
    const others = [...html].filter(([p, h]) => !(p in ROWS) && rowIds(h).length).map(([p]) => p);
    assert.deepEqual(others, []);
    for (const [path, ids] of Object.entries(LINKED)) {
      const faqPage = guides.flatMap((g) => g.pages).find((p) => `/${p.slug}/` === path);
      const linked = new Map();
      for (const [p, h] of content)
        for (const a of anchors(h).filter((x) => x.href?.startsWith(`${path}#`))) {
          const id = a.href.split("#")[1];
          linked.set(id, (linked.get(id) ?? 0) + 1);
          assert.equal(decode(a.title ?? ""), faqPage.faq.find((r) => r.id === id)?.q, `${p}: ${a.href}`);
        }
      assert.deepEqual([...linked.keys()].sort(), ids, path);
    }
    const twice = [];
    for (const [p, h] of html) {
      const ids = [...h.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1]);
      ids.filter((id, i) => ids.indexOf(id) !== i).forEach((id) => twice.push(`${p}: #${id}`));
    }
    assert.deepEqual(twice, []);
  });

  test("the go hops: every one built, none indexable, none in the sitemap", () => {
    const hops = [...html.keys()].filter((p) => p.startsWith("/go/")).sort();
    const expected = events.flatMap((e) => Object.keys(e.go).map((k) => `/go/${e.slug}-${k}/`)).sort();
    assert.deepEqual(hops, expected);
    for (const p of hops) assert.match(html.get(p), /<meta name="robots" content="noindex, ?nofollow"/, p);
    assert.doesNotMatch(readFileSync(path.join(DIST, "sitemap-0.xml"), "utf8"), /\/go\//);
  });

  // The FAQPage markup is read off the page, where a link relative to it
  // points nowhere and a span is not a tag an answer may carry; the answers
  // there are words alone. The accordion on the page keeps both, and says
  // the same words: each answer in the markup equals its accordion answer
  // with the tags taken out.
  test("an FAQPage answer is plain text, and the accordion's words", () => {
    const fold = (s) => s.replace(/\u2060/g, "").replace(/\s+/g, " ").trim();
    const bad = [];
    let answers = 0;
    for (const [p, h] of content) {
      const printed = new Map(
        [...h.matchAll(/<details class="faq-item"[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>\s*<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => [decode(m[1]), decode(m[2])]),
      );
      for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        const block = JSON.parse(m[1]);
        if (block["@type"] !== "FAQPage") continue;
        for (const q of block.mainEntity) {
          answers++;
          const text = q.acceptedAnswer.text;
          // No "<" at all, and no "[" that opens one of the copy's marks: a
          // [key] tag after a space or a [label](href) link. A bracket inside
          // a word is a quotation's own ("strongly discourage[s]", on Beyond
          // The Valley's tickets page) and stays.
          if (text.includes("<") || /(^|\s)\[[A-Za-z_][\w.]*\]|\[[^\]\n]*\]\(/.test(text))
            bad.push(`${p}: a tag or a mark in the answer to "${q.name}"`);
          // The comparison is of words: decode() folds every space, the no-
          // break ones French typography puts before « : » and inside « 19 h »
          // included, so the markup's text is folded the same way here. The
          // markup keeps its no-break spaces; the typography walk of the
          // French guide reads them there. The word joiner that holds
          // "single-\u2060day" whole in Lollapalooza India's question goes
          // too, as decode() drops it from the accordion: no width, no sound.
          else if (printed.get(fold(q.name)) !== fold(text)) bad.push(`${p}: the answer to "${q.name}" is not the accordion's`);
        }
      }
    }
    assert.ok(answers > 0, "no FAQPage answer was read");
    assert.deepEqual(bad, []);
  });

  // Faq.astro writes the rows not marked generic into FAQPage, and no block
  // at all when every row is: so a page's markup holds exactly its live
  // questions of its own, and a page whose rows are all generic (Field
  // Day's main page, whose six are the FAQ page's in short) holds none.
  test("each page's FAQPage holds its own live questions, and only those", () => {
    const day = rules.today();
    const bad = [];
    for (const guide of guides) {
      const event = rules.eventOf(events, guide);
      for (const page of guide.pages) {
        const p = `/${page.slug}/`;
        const ctx = { event, guide, page, today: day, where: p };
        const own = page.faq.filter((row) => !row.generic && copy.inline(row.a, ctx)).length;
        const blocks = [...(html.get(p) ?? "").matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
          .map((m) => JSON.parse(m[1]))
          .filter((b) => b["@type"] === "FAQPage");
        const got = JSON.stringify(blocks.map((b) => b.mainEntity.length));
        const want = JSON.stringify(own ? [own] : []);
        if (got !== want) bad.push(`${p}: FAQPage question counts ${got}, its own live rows ${want}`);
      }
    }
    assert.deepEqual(bad, []);
  });

  // Every price table built: one a "|" block of its table sections' live
  // copy, and one struck cell a struck word of its guide's language, which
  // tableHtml prints struck; a word it missed would print as an open price
  // (Creamfields Chile's English "(crossed out)", 24 Oct 2026). The twin's
  // tickets page carries the Spanish one's twelve tables until the 16th.
  test("each price table and each struck cell the copy holds is built", () => {
    const day = rules.today();
    const WORD = { es: "(tachado)", en: "(crossed out)" };
    const bad = [];
    for (const guide of guides)
      for (const page of guide.pages) {
        const live = page.sections.filter((x) => x.kind === "table").map((x) => copy.applySpans(x.body, guide, day, page.slug)).join("\n\n");
        const p = `/${page.slug}/`;
        const got = html.get(p) ?? "";
        const tables = live.split(/\n{2,}/).filter((b) => b.split("\n").every((l) => /^\|.*\|$/.test(l.trim())) && b.trim()).length;
        const word = WORD[guide.lang.split("-")[0]];
        const cellsStruck = word ? live.split(` ${word} |`).length - 1 : 0;
        // A wide table's class list is "price-table price-table-wide".
        const builtTables = (got.match(/<table class="price-table[" ]/g) ?? []).length;
        const wide = page.sections.filter((x) => x.kind === "table" && x.scroll).map((x) => copy.applySpans(x.body, guide, day, page.slug)).join("\n\n")
          .split(/\n{2,}/).filter((b) => b.split("\n").every((l) => /^\|.*\|$/.test(l.trim())) && b.trim()).length;
        if ((got.match(/price-table-wide/g) ?? []).length !== wide) bad.push(`${p}: ${(got.match(/price-table-wide/g) ?? []).length} wide tables built, the copy's ${wide}`);
        const builtStruck = got.split('class="struck"').length - 1;
        if (builtTables !== tables || builtStruck !== cellsStruck) bad.push(`${p}: ${builtTables} tables and ${builtStruck} struck cells built, the copy's ${tables} and ${cellsStruck}`);
      }
    assert.deepEqual(bad, []);
    const twin = guides.find((g) => g.event === "creamfields-chile" && g.lang === "en");
    if (day < twin.expires.prices) assert.equal((html.get("/creamfields-chile/en/tickets/") ?? "").split('<table class="price-table"').length - 1, 12);
  });
});

// ----------------------------------------------------- a Thai guide's pages

// The hub's built page (the front-page card of 23 Oct 2026): its months as
// the data gives them on the build's day, each of the seven guides' cards
// with its dates, place and cover, and one line to the archive.
describe("the hub's built page", { skip: built ? false : "apps/fest/dist is missing: npm run build:fest first" }, () => {
  const h = built ? readFileSync(path.join(DIST, "index.html"), "utf8") : "";
  const cards = [...h.matchAll(/<article class="hub-card">([\s\S]*?)<\/article>/g)].map((m) => m[1]);
  const cardOf = (href) => cards.find((c) => c.includes(`<h3><a href="${href}"`));

  test("its months are the data's, in order, and the jump list shows from five", () => {
    const sections = rules.hubSections(guides, events, rules.today());
    const printed = [...h.matchAll(/<section class="hub-month" aria-labelledby="([^"]+)"> <h2 id="\1">([^<]*)<\/h2>/g)].map((m) => [m[1], m[2]]);
    assert.deepEqual(printed, sections.map((s) => [s.id, s.heading]));
    // One card per event: a guide's twins are chips on its card.
    assert.equal(cards.length, rules.firstGuides(guides).length);
    assert.equal(h.includes('<nav class="on-this-page"'), sections.length >= 5);
  });

  test("each card: the name's link first, the cover hidden, the dates in <time>s, the place", () => {
    const bad = [];
    for (const [href, want] of Object.entries(HUB_CARDS)) {
      const c = cardOf(href);
      if (!c) { bad.push(`${href}: no card`); continue; }
      const guide = guides.find((g) => g.path === href);
      const { start, end } = rules.eventOf(events, guide).edition;
      const name = c.indexOf(`<h3><a href="${href}"`);
      const coverAt = c.indexOf('class="hub-card-cover"');
      if (!(name >= 0 && name < coverAt)) bad.push(`${href}: the cover's link comes before the name's`);
      const coverTag = c.slice(c.lastIndexOf("<a", coverAt), c.indexOf(">", coverAt));
      const slug = guide.cover.replace(/^\/covers\/|\.jpg$/g, "");
      for (const want of ['aria-hidden="true"', 'tabindex="-1"', " title=", "--cover-narrow", "--cover-wide", "image-set(", `/covers/${slug}-480.avif`, `/covers/${slug}-768.avif`])
        if (!coverTag.includes(want)) bad.push(`${href}: the cover lacks ${want}`);
      const when = c.match(/<span class="hub-card-when">([\s\S]*?)<\/span><\/span>(?= <span class="hub-card-where">)/)?.[0] ?? "";
      if (decode(when) !== want.when) bad.push(`${href}: dates "${decode(when)}"`);
      const times = [...when.matchAll(/<time datetime="([^"]+)">/g)].map((m) => m[1]);
      if (times[0] !== start || times.at(-1) !== (end ?? start)) bad.push(`${href}: <time>s ${times.join(", ")}`);
      const place = decode(c.match(/<span class="hub-card-where">([\s\S]*?)<\/span>/)?.[1] ?? "");
      if (place !== want.place) bad.push(`${href}: place "${place}"`);
    }
    assert.deepEqual(bad, []);
  });

  // A guide in a further language of an event is a chip, the last of its
  // event's card's row, in its own language, and has no card of its own;
  // the Markdown twin lists it after its first guide's pages, and llms.txt
  // gives it its own section right after its first guide's.
  test("a twin is the last chip of its event's card, in its own language, and has no card", () => {
    const bad = [];
    let twins = 0;
    for (const first of rules.firstGuides(guides)) {
      const event = rules.eventOf(events, first);
      const c = cardOf(first.path) ?? "";
      const chips = [...(c.match(/<ul class="hub-pages"[^>]*>([\s\S]*?)<\/ul>/)?.[1] ?? "").matchAll(/<li>\s*(<a\b[\s\S]*?<\/a>)\s*<\/li>/g)].map((m) => m[1]);
      const own = rules.twinsOf(guides, first);
      own.forEach((twin, i) => {
        twins++;
        const chip = chips.at(i - own.length) ?? "";
        const main = rules.mainPage(twin);
        const title = main.linkTitle ?? copy.withoutSuffix(main.title);
        const joint = chrome[langOf(twin.lang)].rowJoint ?? " ";
        const want = `<a href="${twin.path}" lang="${twin.lang}" hreflang="${twin.lang}" title="${title}">${twin.hubLabel}<span class="visually-hidden">${joint}${twin.name ?? event.name}</span></a>`;
        if (chip !== want) bad.push(`${first.path}: chip ${chip}`);
        if (cards.some((x) => x.includes(`<h3><a href="${twin.path}"`))) bad.push(`${twin.path}: a card of its own`);
      });
    }
    assert.ok(twins > 0, "no twin on the hub");
    assert.deepEqual(bad, []);
  });

  test("index.md lists a twin after its first guide's pages, and llms.txt right after its section", () => {
    const md = readFileSync(path.join(DIST, "index.md"), "utf8");
    const llms = readFileSync(path.join(DIST, "llms.txt"), "utf8");
    for (const first of rules.firstGuides(guides)) {
      const event = rules.eventOf(events, first);
      let section = `## ${first.name ?? event.name}, ${first.hubLabel}\n`;
      for (const twin of rules.twinsOf(guides, first)) {
        const main = rules.mainPage(twin);
        const line = `- [${twin.hubLabel}](https://fest.one${twin.path.replace(/\/$/, "")}.md): ${main.description}`;
        assert.ok(md.includes(line), `index.md lacks ${line}`);
        const next = `## ${twin.name ?? event.name}, ${twin.hubLabel}\n`;
        const at = llms.indexOf(section);
        const after = llms.indexOf("\n## ", at + 1);
        assert.ok(at >= 0 && llms.slice(after + 1).startsWith(next), `llms.txt: "${next.trim()}" does not follow "${section.trim()}"`);
        section = next;
      }
    }
  });

  test("one link to the archive, none to its other fronts; the Markdown twin keeps all three", () => {
    assert.equal(h.split('href="/archive/"').length - 1, 1);
    assert.ok(!h.includes('href="/concert/"') && !h.includes('href="/sensation2015/"'));
    const md = readFileSync(path.join(DIST, "index.md"), "utf8");
    for (const p of ["/archive/", "/concert/", "/sensation2015/"]) assert.ok(md.includes(`(https://fest.one${p})`), `index.md lacks ${p}`);
    // A cover is a background: the page's pictures are the chrome's two.
    assert.equal(h.split("<img").length - 1, 2);
  });
});

describe("a Thai guide's built pages", { skip: built ? false : "apps/fest/dist is missing: npm run build:fest first" }, () => {
  const html = built ? pages() : new Map();
  const content = [...html].filter(([p]) => !p.startsWith("/go/"));
  const thai = ([, h]) => /<html[^>]*\slang="th/.test(h);

  // Its face is preloaded where its letters are, and nowhere else: every
  // other page would fetch 27 kB it never paints.
  test("Noto Sans Thai is preloaded on the Thai pages, and only there", () => {
    const wrong = content
      .filter((e) => /noto-sans-thai-v29-thai\.woff2" as="font"/.test(e[1]) !== thai(e))
      .map(([p]) => p);
    assert.deepEqual(wrong, []);
    assert.ok(content.some(thai), "no Thai page was built");
  });

  // A page of a guide is a page to read: the main text of each Thai page
  // holds at least 400 Thai words, counted as Thai splits them.
  test("each Thai page holds at least 400 words", () => {
    const seg = new Intl.Segmenter("th", { granularity: "word" });
    const short = [];
    for (const [p, h] of content.filter(thai)) {
      const main = /<main\b[^>]*>([\s\S]*?)<\/main>/.exec(h)?.[1] ?? "";
      const text = decode(main.replace(/<script\b[\s\S]*?<\/script>/g, ""));
      const n = [...seg.segment(text)].filter((s) => s.isWordLike).length;
      if (n < 400) short.push(`${p}: ${n} words`);
    }
    assert.deepEqual(short, []);
  });

  // A sum, a time or a date is one token in Thai, where a line breaks at
  // any space: "12,900 | บาท" leaves a figure without its unit. Each one in
  // the main text is in a no-break span or joined by no-break spaces
  // (copy.ts, KEEP_TH and its glue; a heading's keep-date span), never by a
  // plain space, and a range's dash is joined to the figure after it.
  test("a Thai sum, time or date never breaks at its space", () => {
    const split = [];
    const TOKEN = /\d–(?!\u2060)\d|\d[\d,]*(?:–\d[\d,]*)? บาท|\d{1,2}[:.]\d{2} น\.|\d{1,2}(?:–\d{1,2})? (?:มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม)/g;
    for (const [p, h] of content.filter(thai)) {
      const main = (/<main\b[^>]*>([\s\S]*?)<\/main>/.exec(h)?.[1] ?? "")
        .replace(/<script\b[\s\S]*?<\/script>/g, "")
        .replace(/<span class="(nowrap|keep-date)">[^<]*<\/span>/g, "");
      for (const run of main.split(/<[^>]*>/))
        for (const m of run.matchAll(TOKEN)) split.push(`${p}: "${m[0]}"`);
    }
    assert.deepEqual(split, []);
  });

  // The button says what the copy says, once, where the copy puts it.
  test("the ticket button is the copy's, once a page", () => {
    const bad = [];
    for (const guide of guides.filter((g) => g.lang.startsWith("th")))
      for (const page of guide.pages) {
        const h = html.get(`/${page.slug}/`) ?? "";
        const buttons = [...h.matchAll(/<a class="button"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => decode(m[1]));
        const want = page.cta ? [page.cta.label] : [];
        if (JSON.stringify(buttons) !== JSON.stringify(want)) bad.push(`/${page.slug}/: ${JSON.stringify(buttons)}, the copy's ${JSON.stringify(want)}`);
      }
    assert.deepEqual(bad, []);
  });

  // Every name a landmark points at is on the page: a FAQ block labelled
  // by its h1 (Wonderfruit's), each section by its heading.
  test("every aria-labelledby names an id on its page", () => {
    const loose = [];
    for (const [p, h] of content) {
      const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
      for (const m of h.matchAll(/\saria-labelledby="([^"]+)"/g))
        for (const id of m[1].split(/\s+/)) if (!ids.has(id)) loose.push(`${p}: #${id}`);
    }
    assert.deepEqual(loose, []);
  });
});

// ----------------------------------------------------- scripts and words

/** Text files of the app: its sources and what it builds. */
// ------------------------------------------------------- a French guide

// Igloofest's guide in Quebec French: the OQLF's spaces set by copy.ts
// (oqlf) as the guide is loaded, its night cards, its arrows and the words
// its reviewers held it to (the card's plan 5.5 and 5.9.5; gate 3).
const NB = " ";
const frenchGuides = guides.filter((g) => copy.isFrench(g.lang));

describe("a French guide's copy", () => {
  test("oqlf sets each of the OQLF's spaces, one rule at a time", () => {
    const cases = [
      ["Vraiment ? Oui ! Non ; peut-être.", "Vraiment? Oui! Non; peut-être."],
      ["Billets : prix", `Billets${NB}: prix`],
      ["« Complet »", `«${NB}Complet${NB}»`],
      ["49,00 $ et 12 %", `49,00${NB}$ et 12${NB}%`],
      ["19 h 30, 11 h et 0 h 51", `19${NB}h${NB}30, 11${NB}h et 0${NB}h${NB}51`],
      ["18 000 festivaliers", `18${NB}000 festivaliers`],
      // A whole grouped figure only, never across a date (gate 3, note 6).
      ["au 2 000 2026", `au 2${NB}000 2026`],
      ["35 cm × 15,25 cm", `35${NB}cm × 15,25${NB}cm`],
      ["la 18e édition, le 1er mars", `la 18e${NB}édition, le 1er${NB}mars`],
      ["BUNT. et Steve Aoki", `BUNT.${NB}et Steve Aoki`],
    ];
    for (const [was, now] of cases) assert.equal(copy.oqlf(was), now, was);
  });

  // France's row (card 2026-11-16, CTO gate 3): a space before « ; ? ! »
  // as well, and between a figure and « € », « km », « m », « min »;
  // never in « 20 mars », whose « m » begins a word. What it cannot do is
  // add a space the copy never had: « Vraiment? » is the page test's.
  test("oqlf in fr-FR sets France's spaces too, one rule at a time", () => {
    const cases = [
      ["Vraiment ? Oui ! Non ; peut-être.", `Vraiment${NB}? Oui${NB}! Non${NB}; peut-être.`],
      ["Billets : prix", `Billets${NB}: prix`],
      ["« Complet »", `«${NB}Complet${NB}»`],
      ["735 € et 12 %", `735${NB}€ et 12${NB}%`],
      ["à 250 km, 1 860 m d'altitude", `à 250${NB}km, 1${NB}860${NB}m d'altitude`],
      ["le 20 mars, en 5 min", `le 20 mars, en 5${NB}min`],
      ["19 h 30", `19${NB}h${NB}30`],
      ["le 1er mars", `le 1er${NB}mars`],
    ];
    for (const [was, now] of cases) assert.equal(copy.oqlf(was, "fr-FR"), now, was);
    for (const s of ["fraude@tomorrowland.com", "→ /tomorrowland-winter/billets/", "https://x.fr/?a=1", "{{until prices}}"]) assert.equal(copy.oqlf(s, "fr-FR"), s, s);
  });

  // Quebec's row is what it was: the locale's default is fr-CA, and France's
  // rules never reach an Igloofest string.
  test("oqlf without a locale is fr-CA's", () => {
    for (const s of ["Vraiment ? Oui ! Non ; peut-être.", "735 € et 12 %", "à 250 km, 1 860 m", "19 h 30, 18 000 festivaliers"])
      assert.equal(copy.oqlf(s), copy.oqlf(s, "fr-CA"), s);
    assert.equal(copy.oqlf("Vraiment ? 250 km"), "Vraiment? 250 km");
  });

  test("oqlf leaves marks, paths, URLs and addresses as they are", () => {
    for (const s of ["[prices[AG]] [editions[Gatineau 2027].note]", "→ /igloofest/billets/", "{{until prices}}", "https://igloofest.ca/fr?a=1", "info@igloofest.ca", "billets.igloofest.ca"])
      assert.equal(copy.oqlf(s), s, s);
    assert.equal(copy.oqlf("[« Passes et billets »](/go/igloofest-billets/)"), `[«${NB}Passes et billets${NB}»](/go/igloofest-billets/)`);
  });

  // The CTO's gate-3 bound (a): a value that is a path, a date or a
  // machine string of the markup never takes a no-break space.
  test("a French guide's machine values are as the data file wrote them", () => {
    for (const guide of frenchGuides) {
      assert.equal(guide.path, `/${guide.event}/`);
      for (const page of guide.pages) {
        assert.doesNotMatch(page.slug, / /);
        for (const a of page.anchors ?? []) assert.doesNotMatch(a.target, / /);
        if (page.markup) assert.doesNotMatch(JSON.stringify({ s: page.markup.startDate, e: page.markup.endDate }), / /);
      }
      const event = rules.eventOf(events, guide);
      assert.doesNotMatch(JSON.stringify(event.markup), / /);
      for (const go of Object.values(event.go)) assert.doesNotMatch(go.url, / /);
    }
  });

  test("a selector names its item by key, and an index by its place", () => {
    const sheet = events.find((e) => e.slug === "igloofest").sheet;
    assert.equal(copy.resolve(sheet, "editions[Gatineau 2027]").start, "2027-02-11");
    assert.equal(copy.resolve(sheet, "editions[Québec 2027].start"), "2027-03-04");
    assert.equal(copy.resolve(sheet, "venues[v1].lat"), 45.5073);
    assert.equal(copy.resolve(sheet, "sellers[0]"), sheet.sellers[0]);
    assert.equal(copy.resolve(sheet, "prices[AG]").amount, 49);
  });

  // Each of the twelve nights reads back as the copy wrote it, and its
  // card holds the line's words and no others, set time first.
  test("a night line parses and reads back, twelve of twelve, and its card says the same", () => {
    let n = 0;
    for (const guide of frenchGuides) {
      const event = rules.eventOf(events, guide);
      for (const page of guide.pages)
        for (const s of page.sections.filter((x) => x.kind === "nights")) {
          const ctx = { event, guide, page, today: rules.today(), where: s.id };
          const cards = copy.blocks(s.body, ctx, s.kind).split("<li><h3>").slice(1).map((c) => c.split("</ul></li></ul>")[0]);
          const lines = s.body.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2).replace(/(\s+\[[^\]]*(?:\[[^\]]*\][^\]]*)?\])+$/, ""));
          const words = (t) => t.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").match(/[\p{L}\p{N}]+/gu).sort();
          lines.forEach((line, i) => {
            const night = copy.parseNight(line);
            assert.ok(night, `${s.id}: "${line}" is not a night`);
            assert.equal(copy.formatNight(night), line);
            assert.deepEqual(words(cards[i] ?? ""), words(line), `${s.id}: the card of "${night.day}"`);
            n++;
          });
          assert.equal(cards.length, 3, `${s.id}: three cards`);
        }
    }
    assert.equal(n, 12);
  });

  // The arrows: Montréal's row links its own head word (nth 1), and the
  // one group whose sentence names none of its targets prints them after
  // it, the arrows hidden from a screen reader, the Markdown keeping them
  // (the fest director's gate-3 condition 4).
  test("arrows link their phrase, the nth where asked, and the one group shown", () => {
    const guide = frenchGuides[0];
    const event = rules.eventOf(events, guide);
    const day = rules.today();
    const ctxOf = (page) => ({ event, guide, page, today: day, where: page.slug });
    const main = guide.pages.find((p) => p.slug === "igloofest");
    const saison = copy.blocks(main.sections.find((s) => s.id === "saison-2027").body, ctxOf(main));
    assert.match(saison, /^<ul><li><a href="\/igloofest\/montreal\/" title="[^"]+">Montréal<\/a> :/);
    const billets = guide.pages.find((p) => p.slug === "igloofest/billets");
    const s = billets.sections.find((x) => x.id === "gatineau-quebec");
    assert.match(
      copy.blocks(s.body, ctxOf(billets)),
      /sur sa page\. <span class="arrow-links"><span aria-hidden="true">→ <\/span><a href="\/igloofest\/gatineau\/" title="Igloofest Gatineau 2027[^"]*">Gatineau<\/a><span aria-hidden="true"> · <\/span><span aria-hidden="true">→ <\/span><a href="\/igloofest\/quebec\/" title="Igloofest Québec 2027[^"]*">Québec<\/a><\/span>/,
    );
    assert.match(copy.blocksMd(s.body, ctxOf(billets)), /sur sa page\. → \[Gatineau\]\(https:\/\/fest\.one\/igloofest\/gatineau\/\) · → \[Québec\]\(https:\/\/fest\.one\/igloofest\/quebec\/\)/);
    // Any other arrow without a phrase stops the build.
    assert.throws(() => copy.inline("Voir ailleurs. → /igloofest/billets/", ctxOf({ ...billets, anchors: [] })), /has no anchor/);
  });

  // « Complet » is the word the organiser printed on 21 October for a pass
  // that was on sale the next day: the guide never says it of a ticket.
  test("a French guide's strings never say « Complet », and say « complet » once, of that day", () => {
    const found = [];
    for (const { where, text, guide } of all.filter((s) => copy.isFrench(s.guide.lang))) {
      if (/\bComplet\b|SoldOut/.test(text)) found.push(`${where}: Complet`);
      // Tomorrowland Winter's « complet » is a whole line-up's and the
      // word Sunweb's page did not print (card 2026-11-16, copy round 3).
      if (guide.event !== "igloofest") continue;
      for (const m of text.matchAll(/\bcomplet\b/g))
        if (!text.slice(m.index - 40, m.index + 30).includes("n'était affiché complet ce jour-là")) found.push(`${where}: complet`);
    }
    assert.deepEqual(found, []);
  });
});

// ------------------------------------------------- a French guide's pages

describe("a French guide's built pages", { skip: built ? false : "apps/fest/dist is missing: npm run build:fest first" }, () => {
  const html = built ? pages() : new Map();
  const french = [...html].filter(([, h]) => /<html[^>]*\slang="fr/.test(h));
  const content = french.filter(([p]) => !p.startsWith("/go/"));
  const day = rules.today();
  // The words as a reader gets them, the no-break spaces kept.
  const words = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, NB).replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/[ \t\n\r]+/g, " ");
  const jsonLd = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

  // Igloofest's seven and twenty (fr-CA), Tomorrowland Winter's five and
  // twelve (fr-FR, card 2026-11-16).
  test("seven and five French pages, twenty and twelve French hops", () => {
    const of = (slug) => french.filter(([p]) => p.startsWith(`/${slug}/`) || p.startsWith(`/go/${slug}-`));
    const count = (slug) => [of(slug).filter(([p]) => !p.startsWith("/go/")).length, of(slug).filter(([p]) => p.startsWith("/go/")).length];
    assert.deepEqual(count("igloofest"), [7, 20]);
    assert.deepEqual(count("tomorrowland-winter"), [5, 12]);
    assert.equal(french.length, 44);
  });

  // What test:fest fails on, after the transform (plan 5.5.2): a plain
  // space before « ; ? ! : » » or after « « », between a figure and « $ »
  // or « % », on either side of the « h » of an hour, inside a grouped
  // figure, after « BUNT. ». Read in the text, in the words a reader or a
  // search engine meets in attributes, in the JSON-LD's words and in the
  // Markdown twin; never in an href, a datetime or a machine string (the
  // CTO's gate-3 bound (c)).
  const FAULTS = [/ [;?!:»]/, /« /, /\d [$%]/, /\d h(?![\p{L}\d])/u, /\d\u00a0h \d/, /(?<!\d)\d{1,3} \d{3}(?!\d)/, /BUNT\. /];
  const MACHINE_LD = new Set(["@context", "@type", "@id", "url", "item", "sameAs", "startDate", "endDate", "validFrom", "price", "priceCurrency", "latitude", "longitude", "image", "inLanguage"]);
  function ldWords(v, key = "", out = []) {
    if (MACHINE_LD.has(key)) return out;
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach((x) => ldWords(x, "", out));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) ldWords(x, k, out);
    return out;
  }
  // France sets a space before « ; ? ! » too, and between a figure and
  // « € », « km », « m » or « min » (card 2026-11-16, CTO gate 3): a
  // fr-FR page fails on the bare mark as well (an entity's own « ; », as
  // in « &copy; », is markup, not a mark).
  const FR_FR_FAULTS = [/(?<!&#?\w*)[^\u00a0][?!;]/, /\d €/, /\d (?:km|m|min)(?!\p{L})/u];
  test("a French page sets the OQLF's spaces everywhere a reader or a search engine reads it", () => {
    const bad = [];
    for (const [p, h] of french) {
      const faults = /<html[^>]*\slang="fr-FR"/.test(h) ? [...FAULTS, ...FR_FR_FAULTS] : FAULTS;
      const body = /<body\b[^>]*>([\s\S]*)<\/body>/.exec(h)?.[1] ?? "";
      const texts = [
        ["title", words(/<title>([\s\S]*?)<\/title>/.exec(h)?.[1] ?? "")],
        ["text", words(body.replace(/<script\b[\s\S]*?<\/script>/g, " ").replace(/<style\b[\s\S]*?<\/style>/g, " "))],
        ...[...h.matchAll(/\s(?:title|aria-label|alt)="([^"]*)"/g)].map((m) => ["attribute", words(m[1])]),
        ...[...h.matchAll(/<meta (?:name|property)="(?:description|og:title|og:description|twitter:title|twitter:description)" content="([^"]*)"/g)].map((m) => ["meta", words(m[1])]),
        ...jsonLd(h).flatMap((b) => ldWords(b)).map((s) => ["JSON-LD", s]),
      ];
      const md = path.join(DIST, `${p.replace(/\/$/, "")}.md`);
      if (!p.startsWith("/go/") && existsSync(md))
        texts.push(["md", readFileSync(md, "utf8").replace(/\]\([^)\s]+\)/g, "]").replace(/https?:\/\/\S+/g, "")]);
      for (const [where, t] of texts)
        for (const re of faults) {
          const m = re.exec(t);
          if (m) bad.push(`${p} ${where}: "${t.slice(Math.max(0, m.index - 25), m.index + 15)}"`);
        }
    }
    assert.deepEqual(bad, []);
  });

  // The suffix is the one the site row gives, its dash between plain
  // spaces, so withoutSuffix still cuts it (SEO gate 3, condition 3); the
  // length test above holds the 60 code points.
  test("a French title ends on « — guide du festival », and its crumb is the title less it", () => {
    for (const [p, h] of content) {
      const title = words(/<title>([\s\S]*?)<\/title>/.exec(h)[1]);
      assert.match(title, / — guide du festival$/, p);
      assert.ok([...title].length <= 60, `${p}: ${[...title].length}`);
      assert.equal(copy.withoutSuffix(title) + " — guide du festival", title, p);
    }
  });

  // Director's gate-3 condition 1 (the French card, 21–22 October 2026,
  // when the pass was on sale): the capitalised word nowhere in the app's
  // output, its Markdown, llms.txt and hop pages included; the lower-case
  // one only in the approved sentence. The schema's sold-out term is no
  // longer banned but pinned, since the English twin's gate 3 (SEO 8b, 24
  // October 2026): the 2027 Igloopass is sold out on the shop and on both
  // FAQs read that day, so each main page's pass offer says so, once,
  // while the prices hold, and no other Igloofest file says it, from the
  // take-down day none at all. Another guide's own pages are its own:
  // Beyond The Valley and Field Day mark tiers that did sell out with
  // SoldOut, which is true there.
  test("« Complet » nowhere in dist, and SoldOut only in the two Igloopass offers while prices hold", () => {
    const others = events.map((e) => e.slug).filter((s) => s !== "igloofest");
    const theirs = (rel) => others.some((s) => rel.startsWith(`${s}/`) || rel === `${s}.md` || rel.startsWith(`go/${s}-`));
    const ours = textFiles(DIST).filter((f) => !theirs(path.relative(DIST, f)));
    const holding = (re) => ours.filter((f) => re.test(readFileSync(f, "utf8"))).map((f) => path.relative(DIST, f)).sort();
    assert.deepEqual(holding(/\bComplet\b/), []);
    const sold = day < frenchGuides[0].expires.prices ? ["igloofest/en/index.html", "igloofest/index.html"] : [];
    assert.deepEqual(holding(/SoldOut/), sold);
    for (const rel of sold) {
      const h = readFileSync(path.join(DIST, rel), "utf8");
      assert.equal(h.match(/SoldOut/g).length, 1, rel);
      const offers = jsonLd(h).find((b) => b["@type"] === "MusicEvent").offers;
      const pass = rel.startsWith("igloofest/en/") ? "Igloopass" : "Igloopasse";
      assert.deepEqual(offers.filter((o) => "availability" in o).map((o) => [o.name, o.availability]), [[pass, "https://schema.org/SoldOut"]], rel);
    }
    for (const [p, h] of content.filter(([q]) => q.startsWith("/igloofest/")))
      for (const m of words(h).matchAll(/\bcomplet\b/g)) {
        const around = words(h).slice(m.index - 30, m.index + 20);
        assert.ok(around.includes("n'était affiché complet ce jour-là"), `${p}: "${around}"`);
      }
  });

  // The addresses are text a reader copies, never a link (the gate-2
  // carry, b). The shop's host is text on the guide pages and a link on
  // one page only, the English twin's hop to the shop, /go/igloofest-shop/
  // (noindex, nofollow), whose link is the hop's own target: the session's
  // ruling 1b and SEO 3 on card 2026-10-24-igloofest-en, 24 October 2026.
  // The French cards' rule of 21–22 October holds on every other page, the
  // French guide's twenty hops included. groupe@igloofest.ca no longer
  // prints: the French F-list of 24 October keeps one bottle-service
  // address, groupe@multicolore.ca.
  test("the e-mail addresses print as text, and billets.igloofest.ca is linked by its hop alone", () => {
    const text = content.map(([, h]) => words(h)).join(" ");
    for (const s of ["groupe@multicolore.ca", "info@igloofest.ca", "info@gestev.com", "info@Igloofestgatineau.net", "billets.igloofest.ca"])
      assert.ok(text.includes(s), `${s} is not on any page`);
    assert.ok(!text.includes("groupe@igloofest.ca"), "groupe@igloofest.ca prints again");
    const shop = events.find((e) => e.slug === "igloofest").go.shop.url;
    assert.match(shop, /^https:\/\/billets\.igloofest\.ca\//);
    const linking = [];
    for (const [p, h] of html)
      for (const a of anchors(h)) {
        assert.ok(!/@|^mailto:/.test(a.href ?? ""), `${p}: a link to ${a.href}`);
        if (/billets\.igloofest\.ca/.test(a.href ?? "")) linking.push([p, a.href.replace(/&amp;/g, "&"), /nofollow/.test(a.rel)]);
      }
    // The hop leaves with the UTM tags every box office's hop carries (@dst/ui/utm).
    const tagged = `${shop}${shop.includes("?") ? "&" : "?"}utm_source=fest.one&utm_medium=referral&utm_campaign=igloofest-shop`;
    assert.deepEqual(linking, [["/go/igloofest-shop/", tagged, true]]);
    assert.match(html.get("/go/igloofest-shop/"), /<meta name="robots" content="noindex, ?nofollow"/);
  });

  // Three MusicEvents, each its own edition at its own place, the offset
  // from the zone; Montréal's three Offers, priced while their span lasts.
  // From the take-down day (expires.prices) each Offer keeps its name, its
  // hop, its seller and its validFrom and loses its price and currency, as
  // Beyond The Valley's, Field Day's and Zamna Tulum's do (the session's
  // ruling on QA case 13b, 22 October 2026; the priceless Offer is a
  // question for the network, written on Zamna Tulum's card).
  test("the three MusicEvents: names, offsets, places and Montréal's three offers", () => {
    const ev = (p) => jsonLd(html.get(p) ?? "").find((b) => b["@type"] === "MusicEvent");
    const h1 = (p) => words(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html.get(p))[1]).trim();
    const description = (p) => words(/<meta name="description" content="([^"]*)"/.exec(html.get(p))[1]);
    const main = ev("/igloofest/");
    assert.equal(main.name, "Igloofest Montréal 2027");
    assert.equal(main.startDate, "2027-01-14T19:30:00-05:00");
    // The last night ends at 00:30 on the Sunday (hours_montreal, the
    // English twin's card, 24 October 2026).
    assert.equal(main.endDate, "2027-02-07T00:30:00-05:00");
    const quebec = ev("/igloofest/quebec/");
    assert.equal(quebec.name, h1("/igloofest/quebec/"));
    assert.equal(quebec.description, description("/igloofest/quebec/"));
    assert.equal(quebec.startDate, "2027-03-04T19:00:00-05:00");
    const gatineau = ev("/igloofest/gatineau/");
    assert.equal(gatineau.name, h1("/igloofest/gatineau/"));
    assert.equal(gatineau.description, description("/igloofest/gatineau/"));
    assert.equal(gatineau.startDate, "2027-02-11T19:00:00-05:00");
    assert.equal(gatineau.endDate, "2027-02-13T23:00:00-05:00");
    assert.equal(gatineau.organizer, undefined);
    assert.equal(gatineau.location.address.postalCode, undefined);
    assert.equal(quebec.offers, undefined);
    assert.equal(gatineau.offers, undefined);
    const guide = frenchGuides[0];
    if (day < guide.expires.prices) {
      // The pass sold out while the prices hold (SEO 8b, 24 October 2026).
      assert.deepEqual(main.offers.map((o) => [o["@type"], o.price, o.priceCurrency, o.validFrom, o.url, o.availability]), [
        ["Offer", 49, "CAD", "2026-10-23T11:00:00-04:00", "https://fest.one/go/igloofest-billets/", undefined],
        ["Offer", 99, "CAD", "2026-10-23T11:00:00-04:00", "https://fest.one/go/igloofest-billets/", undefined],
        ["Offer", 234, "CAD", "2026-10-23T11:00:00-04:00", "https://fest.one/go/igloofest-billets/", "https://schema.org/SoldOut"],
      ]);
    } else {
      assert.deepEqual(main.offers.map((o) => [o["@type"], o.name, o.validFrom, o.url, o.seller?.name]), [
        ["Offer", "Admission générale", "2026-10-23T11:00:00-04:00", "https://fest.one/go/igloofest-billets/", "Billetterie Igloofest"],
        ["Offer", "Terrasse VIP", "2026-10-23T11:00:00-04:00", "https://fest.one/go/igloofest-billets/", "Billetterie Igloofest"],
        ["Offer", "Igloopasse", "2026-10-23T11:00:00-04:00", "https://fest.one/go/igloofest-billets/", "Billetterie Igloofest"],
      ]);
      for (const o of main.offers) assert.ok(!("price" in o) && !("priceCurrency" in o) && !("availability" in o), "a price or a state after the take-down");
    }
    for (const o of main.offers) assert.ok(!("priceValidUntil" in o), "an offer with an end");
    for (const p of ["/igloofest/billets/", "/igloofest/programmation/", "/igloofest/montreal/", "/igloofest/habillement/"]) assert.equal(ev(p), undefined, p);
  });

  test("FAQPage: six, six, none, two, two, one and two questions, the prices' row leaving with its span", () => {
    const want = { "/igloofest/": 6, "/igloofest/billets/": day < frenchGuides[0].expires.prices ? 6 : 5, "/igloofest/programmation/": 0, "/igloofest/montreal/": 2, "/igloofest/habillement/": 2, "/igloofest/quebec/": 1, "/igloofest/gatineau/": 2 };
    for (const [p, n] of Object.entries(want)) {
      const blocks = jsonLd(html.get(p)).filter((b) => b["@type"] === "FAQPage");
      assert.deepEqual(blocks.map((b) => b.mainEntity.length), n ? [n] : [], p);
    }
    assert.doesNotMatch(html.get("/igloofest/programmation/"), /Questions fréquentes/);
  });

  // Tomorrowland Winter's addresses are text a reader copies, never a link
  // (card 2026-11-16, plan P2): each prints, and no anchor holds one.
  test("Tomorrowland Winter's e-mail addresses print as text", () => {
    const tw = content.filter(([p]) => p.startsWith("/tomorrowland-winter/"));
    const text = tw.map(([, h]) => words(h)).join(" ");
    for (const s of ["fraude@tomorrowland.com", "tomorrowlandwinter@sunweb.com", "ambassadeur@tomorrowlandwinter.com"]) {
      assert.ok(text.includes(s), `${s} is not on any page`);
      for (const [p, h] of tw) assert.ok(!h.includes(`mailto:${s}`) && !anchors(h).some((a) => a.text.includes(s)), `${p}: ${s} is a link`);
    }
  });

  // The main page's FAQPage: fifteen questions, thirteen once the prices'
  // two rows leave with their spans; each name ends on France's « ? ».
  test("Tomorrowland Winter's FAQPage: fifteen questions, thirteen from the take-down", () => {
    const g = frenchGuides.find((x) => x.event === "tomorrowland-winter");
    const blocks = jsonLd(html.get("/tomorrowland-winter/")).filter((b) => b["@type"] === "FAQPage");
    assert.deepEqual(blocks.map((b) => b.mainEntity.length), [day < g.expires.prices ? 15 : 13]);
    for (const q of blocks[0].mainEntity) assert.match(q.name, /\u00a0\?$/, q.name);
    for (const p of ["/tomorrowland-winter/billets/", "/tomorrowland-winter/dates-lieu/", "/tomorrowland-winter/programmation/", "/tomorrowland-winter/comment-y-aller/"])
      assert.deepEqual(jsonLd(html.get(p)).filter((b) => b["@type"] === "FAQPage"), [], p);
  });

  // « Mis à jour le » says the day the sitemap gives the page.
  test("each page's « Mis à jour le » is its sitemap lastmod", () => {
    const maps = readdirSync(DIST).filter((f) => /^sitemap.*\.xml$/.test(f)).map((f) => readFileSync(path.join(DIST, f), "utf8")).join("");
    for (const [p, h] of content) {
      const shown = /<p class="guide-updated">Mis à jour le <time datetime="(\d{4}-\d{2}-\d{2})">([^<]+)<\/time><\/p>/.exec(h);
      assert.ok(shown, `${p}: no « Mis à jour le »`);
      const entry = new RegExp(`<loc>https://fest\\.one${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>[\\s\\S]*?<lastmod>([^<]+)</lastmod>`).exec(maps);
      assert.ok(entry, `${p}: not in the sitemap`);
      assert.equal(entry[1].slice(0, 10), shown[1], p);
      assert.equal(shown[2], copy.longDate(shown[1], "fr"), p);
    }
  });

  test("each French page holds at least 400 French words", () => {
    const short = [];
    for (const [p, h] of content) {
      const main = /<main\b[^>]*>([\s\S]*?)<\/main>/.exec(h)?.[1] ?? "";
      const n = wordsOf(decode(main.replace(/<script\b[\s\S]*?<\/script>/g, "")), "fr-ca").length;
      if (n < 400) short.push(`${p}: ${n} words`);
    }
    assert.deepEqual(short, []);
  });

  // The hop speaks French where the redirect does not fire, through
  // Redirect's lang, title and slot (the CTO's gate-3 item 4): « Continuer »
  // to the target and « Retour au guide » to the guide, each titled with
  // where it goes, never its own words (SEO gate 3, condition 5).
  test("a French hop: its language, its title and its two links", () => {
    for (const [p, h] of french.filter(([q]) => q.startsWith("/go/"))) {
      // Each hop speaks its own guide's French: Igloofest's fr-CA,
      // Tomorrowland Winter's fr-FR (card 2026-11-16).
      const guide = frenchGuides.find((g) => p.startsWith(`/go/${g.event}-`));
      assert.ok(guide, `${p}: no French guide`);
      const name = rules.eventOf(events, guide).name;
      assert.match(h, new RegExp(`<html[^>]*\\slang="${guide.lang}"`), p);
      assert.equal(words(/<title>([\s\S]*?)<\/title>/.exec(h)[1]), `Vous quittez fest.one — guide du festival ${name}`, p);
      assert.match(h, /<meta name="robots" content="noindex, ?nofollow"/, p);
      // « … pour igloofest.ca. », « … pour Google Maps. »: one space, never
      // glued (the first build printed « pourigloofest.ca »).
      const target = /-maps(?:-|\/$)/.test(p) ? "Google Maps" : "[a-z0-9.-]+\\.[a-z]+";
      assert.match(words(/<body\b[^>]*>([\s\S]*?)<\/p>/.exec(h)[1]).trim(), new RegExp(`^Vous quittez fest\\.one pour ${target}\\.$`), p);
      const links = anchors(h);
      const go = links.find((a) => a.text === "Continuer");
      const back = links.find((a) => a.text === "Retour au guide");
      assert.ok(go && back, `${p}: the two links`);
      assert.equal(back.href, guide.path);
      assert.match(go.rel, /nofollow/);
      assert.ok(go.title && go.title !== go.text && back.title && back.title !== back.text, `${p}: titles`);
    }
  });
});

// ------------------------------------------- Igloofest's English twin

// Igloofest's guide in English (card 2026-10-24-igloofest-en), the second
// beside the French one, at /igloofest/en/: its night lines read in
// English, its two markups shared with the French pages, its tokens, its
// updated line, and its seven pages as built.
const igloofestData = await import("../apps/fest/src/data/events/igloofest.ts");
const igloofestEn = guides.find((g) => g.event === "igloofest" && g.lang === "en");
const igloofestFr = guides.find((g) => g.event === "igloofest" && g.lang === "fr-CA");

describe("Igloofest's English guide", () => {
  // The English row of the night grammar (copy.ts, NIGHT_GRAMMAR): each of
  // the twelve lines reads back as written, never reads as French, and its
  // card holds its words, each start at Montréal's winter offset.
  test("an English night line parses and reads back, twelve of twelve, and its card says the same", () => {
    const event = rules.eventOf(events, igloofestEn);
    const words = (t) => t.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").match(/[\p{L}\p{N}]+/gu).sort();
    let n = 0;
    for (const page of igloofestEn.pages)
      for (const s of page.sections.filter((x) => x.kind === "nights")) {
        const ctx = { event, guide: igloofestEn, page, today: rules.today(), where: s.id };
        const cards = copy.blocks(s.body, ctx, s.kind).split("<li><h3>").slice(1).map((c) => c.split("</ul></li></ul>")[0]);
        const lines = s.body.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2).replace(/(\s+\[[^\]]*(?:\[[^\]]*\][^\]]*)?\])+$/, ""));
        lines.forEach((line, i) => {
          const night = copy.parseNight(line, "en");
          assert.ok(night, `${s.id}: "${line}" is not a night`);
          assert.equal(copy.formatNight(night, "en"), line);
          assert.equal(copy.parseNight(line), undefined, `${s.id}: "${night.day}" reads as French`);
          assert.deepEqual(words(cards[i] ?? ""), words(line), `${s.id}: the card of "${night.day}"`);
          const starts = [...(cards[i] ?? "").matchAll(/<time datetime="([^"]+T[^"]+)">(\d{2}:\d{2})<\/time>/g)];
          assert.equal(starts.length, night.stages.flatMap((x) => x.sets).length, `${s.id}: a start per set`);
          for (const [, at, shown] of starts) assert.equal(at, `${night.date}T${shown}:00-05:00`, `${s.id}: ${night.day}`);
          n++;
        });
        assert.equal(cards.length, 3, `${s.id}: three cards`);
      }
    assert.equal(n, 12);
  });

  // The nights guard (copy.ts, nights, the CTO's gate-3 item 2): a list in
  // a nights section is nights in its guide's language, or the build
  // stops, naming the section and the line. A nights section with no list
  // stops it too, and a language with no grammar row never reads as French.
  test("a nights section holds nights in its guide's language, or the build stops", () => {
    const event = rules.eventOf(events, igloofestEn);
    const at = (guide, text) => copy.blocks(text, { event, guide, today: "2026-10-24", where: "fixture" }, "nights");
    const en = "- Thursday 14 January 2027 — Sapporo Stage: Taima 19:30 · KAYTRANADA 22:00.";
    const fr = "- Jeudi 14 janvier 2027 — Scène Sapporo\u00a0: Taima 19\u00a0h\u00a030.";
    assert.match(at(igloofestEn, en), /^<ul class="nights"><li><h3><time datetime="2027-01-14">/);
    assert.match(at(igloofestFr, fr), /^<ul class="nights"><li><h3><time datetime="2027-01-14">/);
    assert.throws(() => at(igloofestEn, `${en}\n${fr}`), /^Error: fixture: a nights section holds a line that is not a night in en: "Jeudi 14 janvier 2027/);
    assert.throws(() => at(igloofestFr, en), /fixture: a nights section holds a line that is not a night in fr-CA: "Thursday 14 January 2027/);
    assert.throws(() => at(igloofestEn, "Thursday 14 January 2027, the Sapporo Stage: Taima at 19:30."), /fixture: a nights section with no night list/);
    assert.throws(() => at(igloofestEn, "- Friday 14 January 2027 — Sapporo Stage: Taima 19:30."), /fixture: 2027-01-14 is not a Friday/);
    assert.throws(() => copy.parseNight(en.slice(2), "pt-BR"), /copy\.ts reads no nights in "pt-BR"/);
  });

  // Commit-day forms of the updated line (copy.ts, LONG_DATE.en).
  test("an English updated line writes the day as a British reader does", () => {
    assert.equal(copy.longDate("2026-10-24T12:00:00+04:00", "en"), "24 October 2026");
    assert.equal(copy.longDate("2026-11-01", "en"), "1 November 2026");
  });

  // Two EN_TOKENS forms (copy.ts): a run that is a short weekday date and
  // nothing else ("| Thu 14 Jan |", the prices by night) is one span, where
  // a date inside a longer run is left to the forms before; a Canadian sum
  // is one span in a short run and glued in a long one; en-AU is set as
  // before.
  test("an English Igloofest table keeps its weekday dates and its Canadian sums together; en-AU as before", () => {
    const event = rules.eventOf(events, igloofestEn);
    const ctx = { event, guide: igloofestEn, today: "2026-10-24", where: "fixture" };
    const table = copy.blocks("| Night | General admission |\n|---|---|\n| Thu 14 Jan | 89.00 |", ctx, "table");
    assert.ok(table.includes('<th scope="row" role="rowheader"><span class="nowrap">Thu 14 Jan</span></th>'), table);
    assert.equal(copy.inline("On Thu 14 Jan the doors open.", ctx), 'On Thu <span class="nowrap">14 Jan</span> the doors open.');
    const wf = events.find((e) => e.slug === "wonderfruit");
    const wen = guides.find((g) => g.event === "wonderfruit" && g.lang === "en");
    assert.equal(copy.inline("Sat 5 – Mon 7 Dec", { event: wf, guide: wen, today: "2026-10-24", where: "fixture" }), 'Sat 5 – Mon <span class="nowrap">7 Dec</span>');
    const sums = "The VIP areas went up to CAD 166.75, general admission from CAD 49.00, the shuttle CAD 15.";
    const set = copy.inline(sums, ctx);
    for (const token of ["CAD 166.75", "CAD 49.00", "CAD 15"]) assert.ok(set.includes(`<span class="nowrap">${token}</span>`), token);
    const long = `${"Twelve nights on the quay in the Old Port, two stages, the cold and the crowd, every set at its own start. ".repeat(2)}Across the nine nights the VIP areas went up to CAD 166.75.`;
    assert.ok(copy.inline(long, ctx).includes("CAD\u00a0166.75"));
    const btv = guides.find((g) => g.lang === "en-AU");
    const btvCtx = { event: rules.eventOf(events, btv), guide: btv, today: "2026-10-24", where: "fixture" };
    assert.equal(copy.inline(sums, btvCtx), sums);
    // en-AU holds the day with its month, as it did, and the run no more.
    assert.equal(copy.inline("Thu 14 Jan", btvCtx), 'Thu <span class="nowrap">14 Jan</span>');
  });

  // The cards' hidden names (copy.ts, guideCard; the en-GB reader on the
  // executor's strings, note 1): a section whose leads say whom each card
  // is for joins the name with ", for", and a link that already ends on
  // its card's name gets nothing more. Zamna Tulum's cards keep their
  // ": " and their names, and a guide not in English cannot ask for ", for".
  test("the abroad cards' links are named for whom each card is, and once", () => {
    const event = rules.eventOf(events, igloofestEn);
    const main = igloofestEn.pages.find((p) => p.kind === "main");
    const s = main.sections.find((x) => x.id === "abroad");
    const html = copy.blocks(s.body, { event, guide: igloofestEn, page: main, today: rules.today(), where: s.id }, s.kind);
    assert.deepEqual([...html.matchAll(/<span class="card-link"><a\b[^>]*>([\s\S]*?)<\/a><\/span>/g)].map((m) => decode(m[1])), [
      "GOV.UK: Canada entry requirements, for British citizens",
      "Government of Canada: the eTA",
      "Government of Canada: who can apply for an eTA, for US citizens",
      "Government of Canada: what you need to enter Canada, for US permanent residents",
    ]);
    for (const g of guides.filter((x) => x.event === "zamna-tulum"))
      for (const p of g.pages)
        for (const x of p.sections.filter((y) => y.kind === "cards")) {
          const h = copy.blocks(x.body, { event: rules.eventOf(events, g), guide: g, page: p, today: "2026-10-24", where: x.id }, x.kind);
          assert.equal((h.match(/<span class="visually-hidden">: /g) ?? []).length, (h.match(/<span class="card-link">/g) ?? []).length, `${g.lang} ${x.id}`);
        }
    const body = "- **Les Britanniques.** Un passeport valide. [La page des billets](/go/igloofest-billets/)";
    const page = { ...igloofestFr.pages[0], sections: [{ id: "fixture", heading: "Fixture", kind: "cards", cardsFor: true, body }] };
    assert.throws(() => copy.blocks(body, { event, guide: igloofestFr, page, today: "2026-10-24", where: "fixture" }, "cards"), /fixture: cardsFor joins a card's name with ", for", which is English, and this guide is in fr-CA/);
  });

  // The Quebec City and Gatineau MusicEvents are one value each, held by
  // both guides' pages (igloofest.ts, QUEBEC_MARKUP and GATINEAU_MARKUP;
  // typographed hands markup back by reference), and frozen to the last
  // object, so a write anywhere throws (the CTO's gate-3 item 7).
  test("the Quebec City and Gatineau markups: one frozen object, held by both guides", () => {
    for (const [kind, markup] of [["quebec", igloofestData.QUEBEC_MARKUP], ["gatineau", igloofestData.GATINEAU_MARKUP]]) {
      const held = [igloofestFr, igloofestEn].map((g) => g.pages.find((p) => p.kind === kind)?.markup);
      assert.deepEqual(held.map((m) => m === markup), [true, true], kind);
      const unfrozen = [];
      (function walk(v, at) {
        if (!v || typeof v !== "object") return;
        if (!Object.isFrozen(v)) unfrozen.push(at || "(root)");
        for (const [k, x] of Object.entries(v)) walk(x, `${at}.${k}`);
      })(markup, "");
      assert.deepEqual(unfrozen, [], kind);
      assert.throws(() => { markup.address.streetAddress = "x"; }, TypeError, kind);
    }
  });
});

describe("Igloofest's English built pages", { skip: built ? false : "apps/fest/dist is missing: npm run build:fest first" }, () => {
  const html = built ? pages() : new Map();
  const english = [...html].filter(([p, h]) => (p.startsWith("/igloofest/en/") || p.startsWith("/go/igloofest-")) && /<html[^>]*\slang="en"/.test(h));
  const content = english.filter(([p]) => !p.startsWith("/go/"));
  const day = rules.today();
  const prices = day < igloofestEn.expires.prices;
  const words = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, "\u00a0").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/[ \t\n\r]+/g, " ");
  const jsonLd = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const ev = (p) => jsonLd(html.get(p) ?? "").find((b) => b["@type"] === "MusicEvent");
  const mdOf = (p) => {
    const f = path.join(DIST, `${p.replace(/\/$/, "")}.md`);
    return existsSync(f) ? readFileSync(f, "utf8") : undefined;
  };

  test("seven English pages and seventeen English hops", () => {
    assert.deepEqual(content.map(([p]) => p).sort(), igloofestEn.pages.map((pg) => `/${pg.slug}/`).sort());
    assert.equal(content.length, 7);
    assert.equal(english.filter(([p]) => p.startsWith("/go/")).length, 17);
  });

  // The OQLF's spaces are the French guide's (copy.ts, oqlf): none reaches
  // an English page, in its text, its attributes, its JSON-LD or its
  // Markdown (the brief: "must not touch the English guide"). Two things
  // are exempt, and only these (the CTO's gate-3 item 6): the links to the
  // French page that languagesFor (routes.ts) gives every guide page, which
  // carry lang="fr-CA" and the French page's title, and the PostalAddress
  // the guides share, the organiser's French address by ruling (item 5),
  // which must equal the French page's. There are two such links, the
  // header's switch and the language row's, each to the French page that
  // pairs with this one and titled with that page's own title: a third, or
  // one to anywhere else, is not exempt.
  test("the OQLF's spaces never reach an English Igloofest page", () => {
    const FAULTS = [/\u00a0[:;?!»]/, /«/, /\d[\u00a0 ]h(?:[\u00a0 ]\d{2})?(?![\p{L}\d])/u];
    const bad = [];
    for (const [p, h] of english) {
      const french = [...h.matchAll(/<a\b[^>]*\slang="fr-CA"[^>]*>[\s\S]*?<\/a>/g)].map((m) => m[0]);
      assert.equal(french.length, p.startsWith("/go/") ? 0 : 2, `${p}: the header's switch and the language row's French link`);
      if (french.length) {
        assert.equal(french.filter((a) => a.startsWith('<a class="lang-switch"')).length, 1, `${p}: one header switch`);
        // Astro writes an apostrophe as &#39; in a <title> and as itself in
        // an attribute: both are read back to text before they are compared.
        const unescape = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
        const attr = (a, k) => unescape(new RegExp(`\\s${k}="([^"]*)"`).exec(a)?.[1] ?? "");
        const theirs = unescape(/<title>([^<]*)<\/title>/.exec(html.get(frenchOf(p)) ?? "")?.[1] ?? "");
        for (const a of french) {
          assert.equal(attr(a, "href"), frenchOf(p), `${p}: a French link to another page`);
          assert.ok(theirs.startsWith(`${attr(a, "title")} \u2014 `), `${p}: a French link title that is not the French page's`);
        }
      }
      const rest = french.reduce((s, a) => s.replace(a, " "), h);
      const addresses = [];
      const strip = (v) => {
        if (Array.isArray(v)) return v.map(strip);
        if (!v || typeof v !== "object") return v;
        if (v["@type"] === "PostalAddress") return addresses.push(v), undefined;
        return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, strip(x)]));
      };
      const ld = jsonLd(rest).map(strip);
      if (addresses.length) {
        const theirs = [];
        (function walk(v) {
          if (Array.isArray(v)) v.forEach(walk);
          else if (v && typeof v === "object") v["@type"] === "PostalAddress" ? theirs.push(v) : Object.values(v).forEach(walk);
        })(jsonLd(html.get(frenchOf(p)) ?? ""));
        assert.deepEqual(addresses, theirs, `${p}: an address that is not the French page's`);
      }
      const body = /<body\b[^>]*>([\s\S]*)<\/body>/.exec(rest)?.[1] ?? "";
      const texts = [
        ["title", words(/<title>([\s\S]*?)<\/title>/.exec(rest)?.[1] ?? "")],
        ["text", words(body.replace(/<script\b[\s\S]*?<\/script>/g, " ").replace(/<style\b[\s\S]*?<\/style>/g, " "))],
        ...[...rest.matchAll(/\s(?:title|aria-label|alt|content)="([^"]*)"/g)].map((m) => ["attribute", words(m[1])]),
        ["JSON-LD", JSON.stringify(ld)],
      ];
      const md = p.startsWith("/go/") ? undefined : mdOf(p);
      if (md !== undefined) texts.push(["md", md]);
      for (const [where, t] of texts)
        for (const re of FAULTS) {
          const m = re.exec(t);
          if (m) bad.push(`${p} ${where}: "${t.slice(Math.max(0, m.index - 25), m.index + 15)}"`);
        }
    }
    assert.deepEqual(bad, []);
  });

  // The Montréal edition's MusicEvent on the English main page: the shared
  // name, start and end (the last night ends at 00:30, hours_montreal),
  // and three offers named in English through the English hop to the shop,
  // the pass sold out while the prices hold (SEO 8a to 8c), priceless and
  // stateless from the take-down. Quebec City's and Gatineau's are named
  // and described by their English pages, at the French pages' place.
  test("the English MusicEvents: Montréal's three offers through the shop's hop, and the other two named by their pages", () => {
    const h1 = (p) => words(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html.get(p))[1]).trim();
    const description = (p) => words(/<meta name="description" content="([^"]*)"/.exec(html.get(p))[1]);
    const main = ev("/igloofest/en/");
    assert.equal(main.name, "Igloofest Montréal 2027");
    assert.equal(main.startDate, "2027-01-14T19:30:00-05:00");
    assert.equal(main.endDate, "2027-02-07T00:30:00-05:00");
    const shop = "https://fest.one/go/igloofest-shop/";
    if (prices)
      assert.deepEqual(main.offers.map((o) => [o["@type"], o.name, o.price, o.priceCurrency, o.url, o.availability, o.seller?.name]), [
        ["Offer", "General admission", 49, "CAD", shop, undefined, "Billetterie Igloofest"],
        ["Offer", "VIP terrace", 99, "CAD", shop, undefined, "Billetterie Igloofest"],
        ["Offer", "Igloopass", 234, "CAD", shop, "https://schema.org/SoldOut", "Billetterie Igloofest"],
      ]);
    else {
      assert.deepEqual(main.offers.map((o) => [o["@type"], o.name, o.url, o.seller?.name]), [
        ["Offer", "General admission", shop, "Billetterie Igloofest"],
        ["Offer", "VIP terrace", shop, "Billetterie Igloofest"],
        ["Offer", "Igloopass", shop, "Billetterie Igloofest"],
      ]);
      for (const o of main.offers) assert.ok(!("price" in o) && !("priceCurrency" in o) && !("availability" in o), "a price or a state after the take-down");
    }
    for (const o of main.offers) assert.ok(!("priceValidUntil" in o), "an offer with an end");
    for (const [en, fr] of [["/igloofest/en/quebec-city/", "/igloofest/quebec/"], ["/igloofest/en/gatineau/", "/igloofest/gatineau/"]]) {
      const mine = ev(en);
      const theirs = ev(fr);
      assert.equal(mine.name, h1(en), en);
      assert.equal(mine.description, description(en), en);
      for (const k of ["startDate", "endDate", "location", "organizer", "offers"]) assert.deepEqual(mine[k], theirs[k], `${en}: ${k}`);
    }
    for (const p of ["/igloofest/en/tickets/", "/igloofest/en/lineup/", "/igloofest/en/montreal/", "/igloofest/en/what-to-wear/"]) assert.equal(ev(p), undefined, p);
  });

  // Every English page's questions are its own (Faq.astro), and no row is
  // in a span: the counts hold at every clock.
  test("FAQPage: six, six, one, three, four, three and two questions, at every clock", () => {
    const want = { "/igloofest/en/": 6, "/igloofest/en/tickets/": 6, "/igloofest/en/lineup/": 1, "/igloofest/en/montreal/": 3, "/igloofest/en/what-to-wear/": 4, "/igloofest/en/quebec-city/": 3, "/igloofest/en/gatineau/": 2 };
    for (const [p, n] of Object.entries(want))
      assert.deepEqual(jsonLd(html.get(p)).filter((b) => b["@type"] === "FAQPage").map((b) => b.mainEntity.length), [n], p);
  });

  // "Updated" says the day the sitemap gives the page, in English.
  test("each English page's updated line is its sitemap lastmod", () => {
    const maps = readdirSync(DIST).filter((f) => /^sitemap.*\.xml$/.test(f)).map((f) => readFileSync(path.join(DIST, f), "utf8")).join("");
    for (const [p, h] of content) {
      const shown = /<p class="guide-updated">Updated <time datetime="(\d{4}-\d{2}-\d{2})">([^<]+)<\/time><\/p>/.exec(h);
      assert.ok(shown, `${p}: no updated line`);
      const entry = new RegExp(`<loc>https://fest\\.one${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>[\\s\\S]*?<lastmod>([^<]+)</lastmod>`).exec(maps);
      assert.ok(entry, `${p}: not in the sitemap`);
      assert.equal(entry[1].slice(0, 10), shown[1], p);
      assert.equal(shown[2], copy.longDate(shown[1], "en"), p);
    }
  });

  // The take-down (expires.prices): the tickets page's prices section and
  // its chip go with their span (SEO 2, item 19), and no English page, its
  // markup and its Markdown included, prints a Canadian price (SEO 5).
  test("from the take-down, no prices section, no chip to it, and no Canadian price on an English page", () => {
    const tickets = html.get("/igloofest/en/tickets/");
    assert.equal(/href="#prices"/.test(tickets), prices, "the chip to #prices");
    assert.equal(/\sid="prices"/.test(tickets), prices, "the prices section");
    if (prices) return;
    const PRICE = /CAD \d|CAN\$\s?\d|(?<![A-Z])\$\s?\d/;
    const bad = [];
    for (const [p, h] of content) {
      const body = /<body\b[^>]*>([\s\S]*)<\/body>/.exec(h)?.[1] ?? "";
      for (const [where, t] of [["text", words(body.replace(/<script\b[\s\S]*?<\/script>/g, " "))], ["JSON-LD", JSON.stringify(jsonLd(h))], ["md", mdOf(p) ?? ""]]) {
        const m = PRICE.exec(t);
        if (m) bad.push(`${p} ${where}: "${t.slice(Math.max(0, m.index - 25), m.index + 15)}"`);
      }
    }
    assert.deepEqual(bad, []);
  });

  // No English h1 has a run over 11 characters (copy.ts, longestRun), so
  // none carries .long-run or a style of its own (the session's ruling 2).
  test("no English Igloofest h1 carries long-run or a style", () => {
    for (const [p, h] of content) assert.doesNotMatch(/<h1\b[^>]*>/.exec(h)[0], /\s(?:class|style)=/, p);
  });
});

// Beyond Wonderland (card 2026-11-18-beyond-wonderland-en): one guide of
// five pages for three festivals in three states. Each edition's Event is
// on its own page (markup.onPage for SoCal, a page markup for Midwest and
// the Gorge), and each edition's offers end with that edition's own days
// (markup.run), not with the last of the three.
const bwEvent = events.find((e) => e.slug === "beyond-wonderland");
const bwGuide = guides.find((g) => g.event === "beyond-wonderland");

describe("Beyond Wonderland's data", () => {
  const page = (kind) => bwGuide.pages.find((p) => p.kind === kind);
  const next = (d) => new Date(Date.parse(d) + DAY).toISOString().slice(0, 10);

  // Gate 3, the CTO's note 2: offers on an edition's last day, none the day
  // after; the sheet's ends are 2027-03-27, 2027-06-13 and 2027-06-27.
  test("each edition's offers end on its own last day, the sheet's", () => {
    const ends = { socal: "2027-03-27", midwest: "2027-06-13", gorge: "2027-06-27" };
    for (const [kind, end] of Object.entries(ends)) {
      const pg = page(kind);
      const on = rules.musicEvent(bwEvent, bwGuide, pg, end).offers;
      assert.equal(on?.length, 3, `${kind}: three offers on ${end}`);
      assert.equal(rules.musicEvent(bwEvent, bwGuide, pg, next(end)).offers, undefined, `${kind}: no offer on ${next(end)}`);
    }
  });

  // The CTO's note 1: a kind no page has stops the build, and the default
  // without onPage is the main page, as for every other guide.
  test("onPage names a page the guide has, or the build stops", () => {
    const fake = { ...bwEvent, markup: { ...bwEvent.markup, onPage: "nowhere" } };
    assert.throws(() => rules.eventPages(fake, bwGuide), /names the kind "nowhere"/);
    const plain = { ...bwEvent, markup: { ...bwEvent.markup, onPage: undefined } };
    assert.deepEqual(rules.eventPages(plain, bwGuide).map((p) => p.kind).sort(), [rules.mainPage(bwGuide).kind, "gorge", "midwest"].sort());
    assert.deepEqual(rules.eventPages(bwEvent, bwGuide).map((p) => p.kind).sort(), ["gorge", "midwest", "socal"]);
    for (const guide of guides.filter((g) => g !== bwGuide))
      assert.deepEqual(rules.eventPages(rules.eventOf(events, guide), guide)[0], rules.mainPage(guide), `${guide.event}/${guide.lang}`);
  });

  // en-US writes its dates month first, its times with AM and PM and its
  // sizes in feet and inches (copy.ts, KEEP_EN_US and GLUE_EN_US): a short
  // run holds each in a span, a long one by no-break spaces. The other
  // English guides set the same text as before en-US came.
  test("an en-US guide keeps its dates, times and sizes together; the other English guides as before", () => {
    const at = (guide, text) => copy.inline(text, { event: rules.eventOf(events, guide), guide, today: "2026-11-18", where: "fixture" });
    const short = "Gates open at 3 PM PT on March 26–28, 2027; a bag up to 12 x 6 x 12 inches, 2 miles away on 120 acres, at 4:30 PM CT.";
    const long = `${"Three festivals in three states, each with its own gates, its own buses and its own rules on bags. ".repeat(2)}${short}`;
    const kept = at(bwGuide, short);
    for (const token of ["3 PM PT", "March 26–28, 2027", "12 x 6 x 12 inches", "2 miles", "120 acres", "4:30 PM CT"]) assert.ok(kept.includes(`<span class="nowrap">${token}</span>`), token);
    const glued = at(bwGuide, long);
    for (const pair of ["3\u00a0PM\u00a0PT", "March\u00a026–\u206028,\u00a02027", "12\u00a0x\u00a06\u00a0x\u00a012\u00a0inches", "2\u00a0miles", "120\u00a0acres", "4:30\u00a0PM\u00a0CT"]) assert.ok(glued.includes(pair), pair);
    for (const lang of ["en", "en-AE", "en-IN", "en-AU"]) {
      const guide = guides.find((g) => g.lang === lang);
      assert.equal(at(guide, short), short.replace("March 26", '<span class="nowrap">March 26</span>'), lang);
      assert.equal(at(guide, long), long, lang);
    }
    // Its sweep's short runs: a count keeps its word, a hyphen its short
    // tail, a date its year; a long run holds a range's dash by a word joiner.
    const counts = "At 18 gets in, a single-day pass, March 27, 2027 and 68.2 and on.";
    for (const token of ["18 gets", "single-day", "March 27, 2027", "68.2 and"]) assert.ok(at(bwGuide, counts).includes(`<span class="nowrap">${token}</span>`), token);
    assert.ok(at(bwGuide, `${long} June 11–13, 2027.`).includes("June\u00a011–\u206013,\u00a02027"));
    for (const lang of ["en", "en-AE", "en-IN", "en-AU"])
      for (const token of ["18 gets", "68.2 and"]) assert.ok(!at(guides.find((g) => g.lang === lang), counts).includes(`<span class="nowrap">${token}</span>`), `${lang}: ${token}`);
    assert.equal(copy.headingHtml("Lineup: 2026 as it was, 2027 still to come", "en-US"), 'Lineup: <span class="nowrap">2026 as</span> it was, <span class="nowrap">2027 still</span> to come');
    assert.equal(copy.headingHtml("Lineup: 2026 as it was, 2027 still to come", "en"), "Lineup: 2026 as it was, 2027 still to come");
    assert.equal(copy.headingHtml("Friday March 26–Saturday March 27", "en-US"), 'Friday <span class="nowrap">March 26</span>–Saturday <span class="nowrap">March 27</span>');
    assert.equal(copy.headingHtml("Friday March 26–Saturday March 27", "en"), "Friday March 26–Saturday March 27");
  });
});

describe("Beyond Wonderland's built pages", { skip: built ? false : "apps/fest/dist is missing: npm run build:fest first" }, () => {
  const html = built ? pages() : new Map();
  const mine = [...html].filter(([p]) => p.startsWith("/beyond-wonderland/"));
  const day = rules.today();
  const prices = day < bwGuide.expires.prices;
  const words = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, "\u00a0").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/[ \t\n\r]+/g, " ");
  const jsonLd = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const events_ = (h) => jsonLd(h).filter((b) => /Event$/.test(b["@type"] ?? ""));

  test("five pages", () => {
    assert.deepEqual(mine.map(([p]) => p).sort(), bwGuide.pages.map((pg) => `/${pg.slug}/`).sort());
    assert.equal(mine.length, 5);
  });

  // The SEO lead's gate-3 note 2: tools/seo-ignore.json takes the main page
  // out of npm run seo for its h1, the event's name; this case holds what
  // the exemption would otherwise let go.
  test("Beyond Wonderland main page: festival in its title and summary, its name as its h1", () => {
    const h = html.get("/beyond-wonderland/");
    assert.match(words(/<title>([\s\S]*?)<\/title>/.exec(h)[1]), /festival/i, "title");
    assert.match(words(/<meta name="description" content="([^"]*)"/.exec(h)[1]), /festival/i, "description");
    assert.equal(words(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(h)[1]).trim(), bwGuide.name);
  });

  // The CTO's note 2: at most one Event a page and three in all, on the
  // editions' pages; each named by its h1, at its own offset and place,
  // its offers through its own store hop, priced until the take-down, and
  // with no performer (none is announced).
  test("three MusicEvents on the three editions' pages, one each", () => {
    for (const [p, h] of mine) assert.ok(events_(h).length <= 1, `${p}: more than one Event`);
    assert.equal(mine.reduce((n, [, h]) => n + events_(h).length, 0), 3);
    const want = {
      socal: ["T15:00:00-07:00", "NOS Events Center (National Orange Show Events Center)", "2027-03-27"],
      midwest: ["T16:00:00-05:00", "Chicagoland Speedway", "2027-06-13"],
      gorge: ["T15:00:00-07:00", "Gorge Amphitheatre", "2027-06-27"],
    };
    for (const [kind, [offset, place, end]] of Object.entries(want)) {
      const p = `/beyond-wonderland/${kind}/`;
      const [ev] = events_(html.get(p));
      assert.ok(ev, `${p}: no Event`);
      assert.equal(ev.name, words(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html.get(p))[1]).trim(), p);
      assert.ok(ev.startDate.endsWith(offset), `${p}: ${ev.startDate}`);
      assert.equal(ev.location.name, place, p);
      assert.ok(!("performer" in ev), `${p}: a performer`);
      if (day > end) { assert.equal(ev.offers, undefined, p); continue; }
      assert.equal(ev.offers.length, 3, p);
      for (const o of ev.offers) {
        assert.equal(o["@type"], "Offer", p);
        assert.equal(o.url, `https://fest.one/go/beyond-wonderland-${kind}-tickets/`, p);
        assert.equal(typeof o.price === "number", prices, `${p}: ${o.name} priced ${prices ? "until" : "from"} the take-down`);
        assert.ok(!("priceValidUntil" in o), `${p}: an end of sale`);
        assert.equal("validFrom" in o, kind !== "socal", `${p}: validFrom`);
      }
    }
    for (const p of ["/beyond-wonderland/", "/beyond-wonderland/tickets/"]) assert.deepEqual(events_(html.get(p)), [], p);
  });

  // No sheet tag, no copy mark and no arrow left in what a reader or a
  // crawler gets.
  test("no tag, mark or arrow left on a Beyond Wonderland page", () => {
    const bad = [];
    for (const [p, h] of mine) {
      const body = words(/<body\b[^>]*>([\s\S]*)<\/body>/.exec(h)[1].replace(/<script\b[\s\S]*?<\/script>/g, " "));
      // The markup's strings, each on its own: its JSON closes on "}}".
      const strings = [];
      (function walk(v) { if (typeof v === "string") strings.push(v); else if (v && typeof v === "object") Object.values(v).forEach(walk); })(jsonLd(h));
      for (const t of [body, ...strings]) {
        const m = /\[[a-z_]+(?:\.[\w-]+)+\]|\{\{|\}\}|→ \//.exec(t);
        if (m) bad.push(`${p}: "${t.slice(Math.max(0, m.index - 20), m.index + 30)}"`);
      }
    }
    assert.deepEqual(bad, []);
  });
});

// Nameless (card 2026-11-19, it-IT): two events under one name, each with
// its own MusicEvent; Italian typesetting; the hub's range without a
// padded day; a performer named by its own string in the sheet.
const nmGuide = guides.find((g) => g.event === "nameless");
const nmEvent = events.find((e) => e.slug === "nameless");

describe("Nameless's data", () => {
  const winter = nmGuide.pages.find((p) => p.kind === "winter");
  const node = (page, day) => rules.musicEvent(nmEvent, nmGuide, page, day);

  // The CTO's gate-3 note 1: Intl pads an Italian range's days on Node 24
  // («13 feb – 06 giu 2027»); the card prints them as a single date does.
  test("the hub prints an Italian range with no padded day", () => {
    const one = (s) => s.replace(/\s+/g, " ");
    const wide = rules.hubDates({ start: "2027-02-13", end: "2027-06-06" }, "it-IT");
    assert.equal(one(wide.text), "13 feb – 6 giu 2027");
    assert.deepEqual(wide.ends.map((e) => [one(e.text), e.datetime]), [["13 feb", "2027-02-13"], ["6 giu 2027", "2027-06-06"]]);
    assert.equal(wide.datetime, "2027-02-13/2027-06-06");
    const close = rules.hubDates({ start: "2027-06-04", end: "2027-06-06" }, "it-IT");
    assert.equal(one(close.text), "4–6 giu 2027");
    assert.deepEqual(close.ends.map((e) => e.text), ["4", "6 giu 2027"]);
    assert.equal(close.datetime, "2027-06-04/2027-06-06");
  });

  // The CTO's gate-3 note 2: { key, name } prints the name, and only where
  // the sheet's string is the name or the name and a bracket after it.
  test("a { key, name } performer prints its name, held to the sheet's string", () => {
    assert.deepEqual(node(rules.mainPage(nmGuide), "2026-11-19").performer, [{ "@type": "PerformingGroup", name: "David Guetta" }]);
    const withActs = (performers) => ({ ...nmEvent, markup: { ...nmEvent.markup, performers } });
    const run = (performers) => rules.musicEvent(withActs(performers), nmGuide, rules.mainPage(nmGuide), "2026-11-19");
    assert.throws(() => run([{ key: "lineup.0.acts.0", name: "David Guettaxx" }]), /does not name/);
    assert.throws(() => run([{ key: "lineup.0.acts.0", name: "David" }]), /does not name/);
    assert.throws(() => run([{ key: "lineup.0.acts", name: "David Guetta" }]), /not an act's name/);
    assert.throws(() => run([{ key: "lineup.0.acts.0", name: "David Guetta" }, { key: "lineup.0.acts.0", name: "David Guetta" }]), /names an act twice/);
    // A string keeps its meaning, a key to a list of acts.
    assert.deepEqual(run(["lineup.0.acts"]).performer.map((p) => p.name), ["David Guetta (domenica 6 giugno 2027)"]);
  });

  // The SEO lead's gate-3 note 4: June's event on the main page at +02:00
  // with David Guetta, Winter's on its page at +01:00 with no performer;
  // Ciaotickets' passes only, priced until the take-down and gone after
  // each event's own last day; neither the Forever Pass nor the residents'
  // form is an offer.
  test("June's and Winter's MusicEvents: their offsets, their acts, their offers", () => {
    const june = node(rules.mainPage(nmGuide), "2026-11-19");
    assert.deepEqual([june.name, june.startDate, june.endDate, june.location.name], ["Nameless Festival 2027", "2027-06-04T14:00:00+02:00", "2027-06-06T23:00:00+02:00", "Area del Bione"]);
    assert.deepEqual(june.offers.map((o) => [o.price, o.priceCurrency, o.url, o.seller.name]), [139, 349, 79].map((p) => [p, "EUR", "https://fest.one/go/nameless-ciaotickets/", "Ciaotickets"]));
    const feb = node(winter, "2026-11-19");
    assert.deepEqual([feb.name, feb.startDate, feb.endDate, feb.location.name], ["Nameless Winter 2027", "2027-02-13T14:00:00+01:00", "2027-02-14T23:00:00+01:00", "Barzio"]);
    assert.ok(!("performer" in feb), "a performer on Winter");
    assert.deepEqual(feb.offers.map((o) => o.price), [59, 199]);
    for (const o of [...june.offers, ...feb.offers]) {
      assert.ok(!/forever|residen/i.test(`${o.name} ${o.url}`), o.name);
      assert.ok(!("validFrom" in o) && !("priceValidUntil" in o), o.name);
    }
    for (const n of [node(rules.mainPage(nmGuide), nmGuide.expires.prices), node(winter, nmGuide.expires.prices)])
      for (const o of n.offers) assert.ok(!("price" in o) && !("priceCurrency" in o), `${o.name} priced after the take-down`);
    assert.equal(node(winter, "2027-02-14").offers.length, 2);
    assert.ok(!("offers" in node(winter, "2027-02-15")), "Winter offers after 14 February");
    assert.equal(node(rules.mainPage(nmGuide), "2027-02-15").offers.length, 3);
    assert.ok(!("offers" in node(rules.mainPage(nmGuide), "2027-06-07")), "June offers after 6 June");
  });

  // The SEO lead's gate-3 condition 5: markup = visible also holds when
  // both are empty, so every question keeps an answer at today and on the
  // take-down day, and the count is the same at both.
  test("every FAQ answer has text, today and on the take-down day, and none drops out", () => {
    const counts = [];
    for (const day of [rules.today(), nmGuide.expires.prices]) {
      let n = 0;
      for (const page of nmGuide.pages)
        for (const row of page.faq) {
          const a = copy.inline(row.a, { event: nmEvent, guide: nmGuide, page, today: day, where: `/${page.slug}/` });
          assert.ok(a.replace(/<[^>]+>/g, "").trim().length > 20, `${day} /${page.slug}/: "${row.q}" has no answer`);
          n += 1;
        }
      counts.push(n);
    }
    assert.deepEqual(counts, [12, 12]);
  });

  test("an Italian guide keeps its dates, counts and number together; the other guides as before", () => {
    const at = (guide, text) => copy.inline(text, { event: rules.eventOf(events, guide), guide, today: "2026-11-19", where: "fixture" });
    const short = "Da venerdì 4 a domenica 6 giugno 2027, dal 4 al 6 giugno, alle 23:59, 139 euro, 18 anni, la line-up.";
    assert.ok([...short].length <= 160);
    const kept = at(nmGuide, short);
    for (const token of ["venerdì 4", "domenica 6 giugno", "dal 4 al 6 giugno", "alle 23:59", "139 euro", "18 anni", "line-up"]) assert.ok(kept.includes(`<span class="nowrap">${token}</span>`), token);
    const more = "Il 19 novembre 2026, il 1° giugno, 13 e 14 febbraio, 4-6 giugno, il 5 o il 6 giugno, 100.000 presenze, +39 392 027 7000.";
    for (const token of ["19 novembre 2026", "1° giugno", "13 e 14 febbraio", "4-6 giugno", "5 o il 6 giugno", "100.000 presenze", "+39 392 027 7000"]) assert.ok(at(nmGuide, more).includes(`<span class="nowrap">${token}</span>`), token);
    const long = `${"Due eventi con lo stesso nome, ognuno con le sue date, il suo luogo e i suoi biglietti. ".repeat(2)}${short}`;
    const glued = at(nmGuide, long);
    for (const pair of ["venerdì 4", "domenica 6 giugno", "dal 4 al 6 giugno", "alle 23:59", "139 euro", "18 anni", "line-⁠up"]) assert.ok(glued.includes(pair), pair);
    // The year stays off a weekday's run.
    assert.ok(glued.includes("giugno 2027"), "a weekday's run glued to its year");
    // English holds "line-up" already, and en-US a count with the word
    // after it, by their own rules; the Italian forms move no other
    // guide's text.
    const plain = short.replace(", la line-up", "");
    for (const lang of ["en", "es-CL", "pt-BR", "fr-CA", "fr-FR"]) {
      const guide = guides.find((g) => g.lang === lang);
      assert.equal(at(guide, plain), plain, lang);
    }
    assert.equal(copy.headingHtml("I pass del festival di giugno, prezzi al 19 novembre 2026", "it-IT"), 'I pass del festival di giugno, prezzi al <span class="keep-date">19\u00a0novembre 2026</span>');
    assert.equal(copy.headingHtml("Date 2027 e il ritorno a Lecco", "it-IT"), 'Date <span class="keep-date">2027\u00a0e</span> il ritorno a Lecco');
    assert.equal(copy.headingHtml("Line-up 2027", "it-IT"), "Line-up 2027");
  });
});

describe("Nameless's built pages", { skip: built ? false : "apps/fest/dist is missing: npm run build:fest first" }, () => {
  const html = built ? pages() : new Map();
  const mine = [...html].filter(([p]) => p.startsWith("/nameless/"));
  const words = (s) => s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/[ \t\n\r]+/g, " ");
  const jsonLd = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const events_ = (h) => jsonLd(h).filter((b) => /Event$/.test(b["@type"] ?? ""));

  test("four pages, two MusicEvents: June's on the main page, Winter's on its own", () => {
    assert.deepEqual(mine.map(([p]) => p).sort(), nmGuide.pages.map((pg) => `/${pg.slug}/`).sort());
    const want = { "/nameless/": ["+02:00", true], "/nameless/winter/": ["+01:00", false] };
    for (const [p, h] of mine) {
      const evs = events_(h);
      if (!want[p]) { assert.deepEqual(evs, [], p); continue; }
      assert.equal(evs.length, 1, p);
      assert.equal(evs[0].name, words(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(h)[1]).trim(), p);
      assert.ok(evs[0].startDate.endsWith(want[p][0]), `${p}: ${evs[0].startDate}`);
      assert.equal("performer" in evs[0], want[p][1], `${p}: performer`);
    }
    assert.deepEqual(events_(html.get("/nameless/"))[0].performer.map((x) => x.name), ["David Guetta"]);
  });

  test("each FAQPage answer on a Nameless page has text", () => {
    for (const [p, h] of mine)
      for (const b of jsonLd(h).filter((x) => x["@type"] === "FAQPage"))
        for (const q of b.mainEntity) assert.ok(q.name.trim() && q.acceptedAnswer.text.trim().length > 20, `${p}: ${q.name}`);
    assert.equal(jsonLd(html.get("/nameless/")).find((b) => b["@type"] === "FAQPage").mainEntity.length, 12);
  });

  test("no tag, mark or arrow left on a Nameless page", () => {
    const bad = [];
    for (const [p, h] of mine) {
      const body = words(/<body\b[^>]*>([\s\S]*)<\/body>/.exec(h)[1].replace(/<script\b[\s\S]*?<\/script>/g, " "));
      const strings = [];
      (function walk(v) { if (typeof v === "string") strings.push(v); else if (v && typeof v === "object") Object.values(v).forEach(walk); })(jsonLd(h));
      for (const t of [body, ...strings]) {
        const m = /\[[a-z_]+(?:\.[\w-]+)+\]|\{\{|\}\}|→ \//.exec(t);
        if (m) bad.push(`${p}: "${t.slice(Math.max(0, m.index - 20), m.index + 30)}"`);
      }
    }
    assert.deepEqual(bad, []);
  });
});

/** The French page of an English Igloofest page's kind. */
function frenchOf(p) {
  const kind = igloofestEn.pages.find((pg) => `/${pg.slug}/` === p)?.kind;
  const page = igloofestFr.pages.find((pg) => pg.kind === kind);
  return page ? `/${page.slug}/` : p;
}

function textFiles(dir, into = []) {
  if (!existsSync(dir)) return into;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules" && entry.name !== ".astro") textFiles(full, into);
    } else if (/\.(ts|astro|css|mjs|js|json|md|txt|html|xml)$/.test(entry.name)) into.push(full);
  }
  return into;
}

// The archive of the old festival site is content of this app since 23 Oct
// 2026 (card 2026-10-23-fest-one-new-engine), and its text is the Russian
// it was written in. The session's ruling on that card makes it the one
// exemption from the two script cases below, and scopes it: the imported
// records (legacy/), the archive's two feeds and its pictures copied as
// they are, and in dist the folder of each legacy page, read from the
// records and never listed by hand. Everything else in the app, the hub,
// the chrome and every guide's dist included, is held to both cases as
// before.
const LEGACY_DIST = new Set(legacyPages.map((p) => path.join(DIST, p.path, "index.html")));
const LEGACY_FEEDS = ["rss.xml", path.join("sensation2015", "rss.xml")];
const isArchive = (file) =>
  file.startsWith(path.join(APP, "legacy") + path.sep) ||
  LEGACY_FEEDS.some((feed) => file === path.join(APP, "public", feed) || file === path.join(DIST, feed)) ||
  file.startsWith(path.join(APP, "public", "_assets") + path.sep) ||
  file.startsWith(path.join(DIST, "_assets") + path.sep) ||
  LEGACY_DIST.has(file);
const appText = () => textFiles(APP).filter((f) => !isArchive(f));

/** Languages written in Cyrillic. None of the guides is, yet. */
const CYRILLIC_LANGS = ["uk", "be", "bg", "sr", "mk", "kk", "ky", "mn", "tg"];

describe("scripts", () => {
  // Three letters Russian writes and Ukrainian and Bulgarian do not (yery,
  // e, yo: U+044B, U+044D, U+0451): the cheapest sign that Russian got into
  // a page. Belarusian has them too, so a Belarusian guide retires this test.
  // Escaped, so this file carries no Cyrillic of its own.
  test("no yery, e or yo (U+044B, U+044D, U+0451) anywhere in apps/fest", () => {
    if (guides.some((g) => g.lang.slice(0, 2) === "be")) return;
    const hits = appText().filter((f) => /[\u044B\u044D\u0451]/.test(readFileSync(f, "utf8")));
    assert.deepEqual(hits.map((f) => path.relative(REPO, f)), []);
  });

  test("no Cyrillic at all while no guide is in a Cyrillic script", () => {
    if (guides.some((g) => CYRILLIC_LANGS.includes(g.lang.slice(0, 2)))) return;
    const hits = appText().filter((f) => /[\u0400-\u04FF]/.test(readFileSync(f, "utf8")));
    assert.deepEqual(hits.map((f) => path.relative(REPO, f)), []);
  });

  // tools/text-dupes.mjs counts a page's words to score its boilerplate.
  // Thai has no spaces between words: the platform's word breaker finds
  // them, and every other language keeps the tokeniser it always had.
  test("text-dupes counts Thai words, and English as before", () => {
    const thai = wordsOf("ที่พักและการเดินทาง", "th");
    assert.ok(thai.length >= 3, `a Thai label of several words reads as ${thai.length}`);
    assert.ok(thai.includes("และ"), "the conjunction is a word of its own");
    assert.deepEqual(wordsOf("Camping and tents, from $385!", "en-au"), ["camping", "and", "tents", "from", "385"]);
    assert.deepEqual(wordsOf("Camping and tents", ""), ["camping", "and", "tents"]);
  });

  // Spanish and Armenian are spaced as English is, with letters outside
  // a–z: an accent or an ñ keeps its word whole, an accent typed as a
  // separate mark stays with its letter, and an Armenian page has words.
  test("text-dupes keeps Spanish words whole and counts Armenian", () => {
    assert.deepEqual(wordsOf("Dos días: ñandú, ¡12,5%!", "es-cl"), ["dos", "días", "ñandú", "12", "5"]);
    assert.deepEqual(wordsOf("Dos días", "es"), ["dos", "días"]);
    assert.deepEqual(wordsOf("Երևանի համերգներ", "hy"), ["երևանի", "համերգներ"]);
    assert.deepEqual(wordsOf("Perché è più vicino: l'area del Bione", "it-it"), ["perché", "è", "più", "vicino", "l", "area", "del", "bione"]);
  });

  // French is in the same set, and the no-break spaces oqlf sets
  // (copy.ts) split words as a space does (the CTO's gate-3 bound (c)).
  test("text-dupes reads a French no-break space as a space", () => {
    assert.deepEqual(wordsOf(`Mis à jour le 22${NB}octobre, 19${NB}h${NB}30${NB}: «${NB}S'habiller${NB}», 18${NB}000`, "fr-ca"), ["mis", "à", "jour", "le", "22", "octobre", "19", "h", "30", "s", "habiller", "18", "000"]);
  });
});

// Groove Cruise (card 2026-12-06-groove-cruise-en): one guide of three
// pages for a festival at sea. The pricing page's 34-row grid is the one
// wide table (Section.scroll), and three spans move marks around approved
// words so that nothing reads false once the prices come off on 17 January
// 2027 (gate 3: the fest director's notes 5 and 6, the SEO lead's note 3).
const gcEvent = events.find((e) => e.slug === "groove-cruise");
const gcGuide = guides.find((g) => g.event === "groove-cruise");

describe("Groove Cruise's data", () => {
  const page = (kind) => gcGuide.pages.find((p) => p.kind === kind);
  const TODAY = "2026-12-07";
  const OFF = gcGuide.expires.prices;
  const ctx = (pg, today) => ({ event: gcEvent, guide: gcGuide, page: pg, today, where: `/${pg.slug}/` });
  const section = (kind, id) => page(kind).sections.find((s) => s.id === id);
  const both = (kind, id, today) => {
    const s = section(kind, id);
    return { html: copy.blocks(s.body, ctx(page(kind), today), s.kind), md: copy.blocksMd(s.body, ctx(page(kind), today), s.kind) };
  };
  const text = (h) => h.replace(/<[^>]+>/g, "");
  const tidy = (label, o) => {
    for (const [k, v] of Object.entries(o)) {
      assert.ok(!/ {2}/.test(text(v)), `${label} ${k}: a double space`);
      assert.ok(!/ [.,]/.test(text(v)), `${label} ${k}: a space before a stop`);
    }
  };

  test("prices come off on the reading of 6 December 2026 and 42 days", () => {
    assert.equal(OFF, "2027-01-17");
  });

  test("main, booking: the full grid leaves the pointer, the link to the pricing page stays", () => {
    const now = both("main", "booking", TODAY);
    assert.ok(text(now.html).includes("The full grid, the plans and what the fare covers are on"));
    assert.equal(now.html.split('<a href="/groove-cruise/pricing/"').length - 1, 1);
    const off = both("main", "booking", OFF);
    assert.ok(text(off.html).includes("The plans and what the fare covers are on the pricing page."));
    assert.ok(!text(off.html).includes("full grid"));
    assert.equal(off.html.split('<a href="/groove-cruise/pricing/"').length - 1, 1);
    assert.ok(off.md.includes("The plans and what the fare covers are on the [pricing page]") || off.md.includes("The plans and what the fare covers are on [the pricing page]"), off.md.slice(-300));
    tidy("now", now); tidy("off", off);
  });

  test("itinerary, ship: the fares sentence and its link leave with the prices, and nothing throws", () => {
    const now = both("itinerary", "ship", TODAY);
    assert.ok(text(now.html).includes("Their fares are on the pricing page."));
    assert.ok(now.html.includes('href="/groove-cruise/pricing/"'));
    assert.ok(now.md.includes("Their fares are on"));
    const off = both("itinerary", "ship", OFF);
    assert.ok(!off.html.includes('href="/groove-cruise/pricing/"'));
    assert.ok(!off.html.includes("Their fares"));
    assert.ok(off.html.includes("Boardwalk view balconies.</p>"));
    assert.ok(/Boardwalk view balconies\.$/m.test(off.md), "the .md paragraph ends at balconies.");
    tidy("now", now); tidy("off", off);
  });

  test("pricing, sharing: the teaser goes with the figure behind it", () => {
    const now = both("pricing", "occupancy", TODAY);
    assert.ok(text(now.html).includes("A view can cost less than you'd think."));
    const off = both("pricing", "occupancy", OFF);
    assert.ok(!text(off.html).includes("A view can cost less"));
    assert.ok(/<p>The category names say/.test(off.html), "the paragraph opens on the category names");
    tidy("now", now); tidy("off", off);
  });

  test("the grid is one wide table today and gone on the take-down day, its jump with it", () => {
    const now = both("pricing", "grid", TODAY);
    assert.equal(now.html.split('<div class="table-scroll"').length - 1, 1);
    assert.equal(now.html.split('role="rowheader"').length - 1, 34);
    assert.ok(now.html.startsWith('<p class="table-caption" id="grid-caption">'));
    assert.ok(!now.html.includes("<caption>"));
    assert.equal(both("pricing", "grid", OFF).html, "");
    const chip = page("pricing").jumps.find((j) => j.id === "grid");
    assert.equal(copy.applySpans(chip.label, gcGuide, OFF, "jump").trim(), "");
  });

  test("a scroll section that is not a table, or holds two tables, stops the build", () => {
    const pg = page("pricing");
    const prose = { id: "x", heading: "X", scroll: true, body: "Words." };
    assert.throws(() => copy.blocks(prose.body, ctx({ ...pg, sections: [prose] }, TODAY), "prose"), /only a section of kind "table"/);
    const two = { id: "y", heading: "Y", kind: "table", scroll: true, body: "One\n\n| A | B |\n|---|---|\n| a | b |\n\nTwo\n\n| A | B |\n|---|---|\n| c | d |" };
    assert.throws(() => copy.blocks(two.body, ctx({ ...pg, sections: [two] }, TODAY), "table"), /more than one table/);
  });

  test("the MusicEvent: -05:00, PortMiami with geo, Whet Travel, one Offer at $849 until the take-down", () => {
    const main = rules.mainPage(gcGuide);
    const now = rules.musicEvent(gcEvent, gcGuide, main, TODAY);
    assert.equal(now.startDate, "2028-01-20T16:30:00-05:00");
    assert.equal(now.endDate, "2028-01-24T07:00:00-05:00");
    assert.equal(now.location.name, "PortMiami");
    assert.deepEqual([now.location.geo.latitude, now.location.geo.longitude], [25.7786, -80.178]);
    assert.equal(now.organizer.name, "Whet Travel");
    assert.ok(!("url" in now.organizer));
    assert.ok(!("performer" in now));
    assert.equal(now.offers.length, 1);
    const [o] = now.offers;
    assert.equal(o["@type"], "Offer");
    assert.equal(o.price, 849);
    assert.equal(o.priceCurrency, "USD");
    assert.equal(o.validFrom, "2026-12-15T15:00:00-05:00");
    assert.ok(!("availability" in o) && !("priceValidUntil" in o));
    assert.ok(!JSON.stringify(now).includes("AggregateOffer"));
    const off = rules.musicEvent(gcEvent, gcGuide, main, OFF);
    assert.equal(off.offers.length, 1);
    assert.ok(!("price" in off.offers[0]));
    assert.equal(rules.musicEvent(gcEvent, gcGuide, main, "2028-01-25").offers, undefined);
  });

  test("the FAQ answers with prices lose their dollars on the take-down day, in the page and the markup alike", () => {
    const rows = [["main", 3], ["pricing", 0], ["pricing", 1]];
    for (const [kind, i] of rows) {
      const pg = page(kind);
      const a = pg.faq[i].a;
      assert.ok(copy.inlineText(a, ctx(pg, TODAY)).includes("$"), `${kind} faq ${i} today`);
      const off = copy.inlineText(a, ctx(pg, OFF));
      assert.ok(!off.includes("$"), `${kind} faq ${i} at ${OFF}`);
      assert.ok(off.trim().length > 40, `${kind} faq ${i} keeps an answer`);
    }
  });

  test("every hop leads to the organiser, the port or a map, and the maps hop searches the address its title gives", () => {
    for (const [k, t] of Object.entries(gcEvent.go)) assert.ok(["organiser", "venue", "maps"].includes(t.kind), k);
    assert.equal(Object.keys(gcEvent.go).length, 13);
    assert.equal(decodeURIComponent(new URL(gcEvent.go.maps.url).searchParams.get("query")), gcEvent.go.maps.title);
  });
});

describe("Groove Cruise's built pages", { skip: built ? false : "apps/fest/dist is missing: npm run build:fest first" }, () => {
  const html = built ? pages() : new Map();
  const mine = [...html].filter(([p]) => p.startsWith("/groove-cruise/"));
  const day = rules.today();
  const prices = day < gcGuide.expires.prices;
  const jsonLd = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const events_ = (h) => jsonLd(h).filter((b) => /Event$/.test(b["@type"] ?? ""));

  test("three pages, one MusicEvent, on the main page", () => {
    assert.deepEqual(mine.map(([p]) => p).sort(), ["/groove-cruise/", "/groove-cruise/itinerary/", "/groove-cruise/pricing/"]);
    for (const [p, h] of mine) assert.equal(events_(h).length, p === "/groove-cruise/" ? 1 : 0, p);
  });

  test("the one wide table on the site is the pricing page's, while its prices hold, labelled by the caption above it", () => {
    const wide = [...html].filter(([, h]) => h.includes('<div class="table-scroll"')).map(([p]) => p);
    assert.deepEqual(wide, prices ? ["/groove-cruise/pricing/"] : []);
    if (!prices) return;
    const h = html.get("/groove-cruise/pricing/");
    assert.ok(h.includes('<p class="table-caption" id="grid-caption">'));
    assert.ok(h.includes('<div class="table-scroll" role="region" tabindex="0" aria-labelledby="grid-caption">'));
    assert.ok(h.includes('<table class="price-table price-table-wide" role="table" aria-labelledby="grid-caption">'));
    assert.equal(h.split('role="rowheader"').length - 1, 34);
  });

  test("no tag, mark or arrow left on a Groove Cruise page", () => {
    for (const [p, h] of mine) {
      const body = /<body\b[^>]*>([\s\S]*)<\/body>/.exec(h)[1].replace(/<script\b[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
      const m = /\[[a-z_]+(?:\.[\w-]+)+\]|\{\{|\}\}|→ \//.exec(body);
      assert.equal(m, null, `${p}: ${m?.[0]}`);
    }
  });
});

// ------------------------------------------------------------ online

// Where the archive meets the app. fest.one serves the old festival site at
// every path it has and hands the rest to this app, so a guide path, a hop
// or a file name the archive already uses would be the archive's, not ours.
const ONLINE = process.env.FEST_ONLINE === "1";
describe("against fest.one", { skip: ONLINE ? false : "FEST_ONLINE=1 to fetch the archive's sitemap and ask for each path" }, () => {
  const paths = [
    "/festivals/",
    ...routes.guideRoutes().map((r) => r.path),
    ...events.flatMap((e) => Object.keys(e.go).map((k) => `/go/${e.slug}-${k}/`)),
    "/sitemap-index.xml",
    "/sitemap-0.xml",
    "/llms.txt",
    "/festivals.md",
    ...routes.guideRoutes().map((r) => `/${r.page.slug}.md`),
  ];

  test("the archive's sitemap names none of our paths", async () => {
    const xml = await (await fetch("https://fest.one/sitemap.xml")).text();
    const locs = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
    assert.ok(locs.size > 0, "the archive's sitemap has no <loc>");
    assert.deepEqual(paths.filter((p) => locs.has(p)), []);
  });

  // Before the archive hands these paths to the app (BOOTSTRAP step 4)
  // each answers 404; after, each is the app's own page.
  test("each path is free, or ours", async () => {
    const wrong = [];
    for (const p of paths) {
      const res = await fetch(`https://fest.one${p}`, { redirect: "manual" });
      if (res.status === 404) continue;
      const body = await res.text();
      const ours = p.startsWith("/go/")
        ? /<meta name="robots" content="noindex, ?nofollow"/.test(body)
        : res.status === 200 && (!p.endsWith("/") || body.includes(`<link rel="canonical" href="https://fest.one${p}"`));
      if (!ours) wrong.push(`${p}: ${res.status}`);
    }
    assert.deepEqual(wrong, []);
  });
});

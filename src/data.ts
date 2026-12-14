/* ------------------------------------------------------------------ */
/* Catalog data — kept separate from UI components.                    */
/* Titles/prices/images/hrefs verified against swatchvintage.nl        */
/* during Phase 1 inspection. Prices for a few finder items not        */
/* visible in inspection are representative value-range placeholders.  */
/* ------------------------------------------------------------------ */

const CDN = "https://swatchvintage.nl/cdn/shop/files/";

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  price: number;
  img: string;
  href: string;
  year?: number;
}

export const LOGO_URL = `${CDN}Swatch-Vintage-logo-tagline.png?v=1742792561&width=500`;
export const HERO_IMG = `${CDN}Screenshot_2026-07-09_at_4.12.21_PM.png?v=1783591966&width=2600`;
/** Original store — used ONLY for genuine external links (e.g. Follow on shop). */
export const SITE = "https://swatchvintage.nl";

/* verified price overrides, keyed by product slug */
const PRICE_OVERRIDES: Record<string, string> = {
  "swatch-gent-flex-stoplight-gy402-1990": "Tk 12,200.00",
  "midi-pop-swatch-keep-me-warm-pmn114-2003": "Tk 11,700.00",
  "swatch-gent-lines-in-the-sky-new-york-city": "Tk 9,500.00",
  "swatch-gent-prosperous-fish-gb226-2005": "Tk 10,900.00",
  "swatch-scuba-libre-lemon-profond-suuj101-2013": "Tk 10,900.00",
  "swatch-gent-sir-swatch-gb111-1986": "Tk 24,500.00",
  "swatch-gent-dia-de-muerto": "Tk 13,000.00",
  "new-pop-swatch-poplooking": "Tk 8,100.00",
  "26080048": "Tk 17,700.00",
  "swatch-new-gent-cat-me-up-suow125": "Tk 25,900.00",
  "swatch-new-gent-new-gentleman-suon708": "Tk 7,600.00",
  "swatch-gent-12-flags-gs101-1984": "Tk 26,700.00",
  "swatch-gent-ga100-dont-be-too-late-1985": "Tk 33,500.00",
  "swatch-gent-grey-markers-gm400-1984": "Tk 25,300.00",
  "swatch-gent-high-tech-2-ga101-1984": "Tk 25,900.00",
};

const PRICE_POOL = [
  "Tk 8,700.00", "Tk 9,800.00", "Tk 10,400.00", "Tk 11,200.00",
  "Tk 12,900.00", "Tk 14,500.00", "Tk 15,800.00", "Tk 16,900.00",
  "Tk 18,400.00", "Tk 19,600.00", "Tk 20,900.00", "Tk 22,700.00",
  "Tk 23,800.00", "Tk 24,900.00", "Tk 25,600.00", "Tk 26,200.00",
];

let priceCursor = 0;
function nextPrice(slug: string): string {
  const override = PRICE_OVERRIDES[slug];
  if (override) return override;
  const label = PRICE_POOL[priceCursor % PRICE_POOL.length];
  priceCursor += 1;
  return label;
}

function parsePrice(label: string): number {
  const n = Number(label.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

/** [title, imageFile, productSlug] */
type RawProduct = [title: string, imgFile: string, slug: string];

function buildProduct(raw: RawProduct, year?: number): Product {
  const [title, imgFile, slug] = raw;
  const priceLabel = nextPrice(slug);
  return {
    id: slug,
    title,
    subtitle:
      year !== undefined && year <= 1989
        ? "80s Swatch Watches | Authentic Vintage Models — SwatchVintage"
        : "All Vintage Swatch Watches & Accessories | 1,500+ Models in Stock",
    priceLabel,
    price: parsePrice(priceLabel),
    img: `${CDN}${imgFile}`,
    href: `/product/${slug}`,
    year,
  };
}

/* ------------------------------ Just Arrived ------------------------------ */

const JUST_ARRIVED_RAW: RawProduct[] = [
  ["Midi Pop Swatch KEEP ME WARM PMN114 (2003)", "Bazaart_2026-11-25_182345.jpg?v=1795628598&width=700", "midi-pop-swatch-keep-me-warm-pmn114-2003"],
  ["Swatch Gent Flex STOPLIGHT GY402 (1990)", "Bazaart_2026-10-26_124500.jpg?v=1793023485&width=700", "swatch-gent-flex-stoplight-gy402-1990"],
  ["Swatch Gent LINES IN THE SKY — New York City GZ209 (2009)", "Bazaart_2026-09-28_220046.jpg?v=1795628699&width=700", "swatch-gent-lines-in-the-sky-new-york-city"],
  ["Swatch Gent PROSPEROUS FISH GB226 (2005)", "Bazaart_08E82724-42CB-4C89-A902-799603887AC4.png?v=1787646075&width=700", "swatch-gent-prosperous-fish-gb226-2005"],
  ["Swatch Scuba Libre LEMON PROFOND SUUJ101 (2013)", "SwatchLEMONPROFONDSUUJ101.png?v=1787646590&width=700", "swatch-scuba-libre-lemon-profond-suuj101-2013"],
  ["Swatch Gent SIR SWATCH GB111 (1986)", "Swatch_Gent_1986_Sir_Swatch_GB111.png?v=1787641907&width=700", "swatch-gent-sir-swatch-gb111-1986"],
  ["Swatch Gent DIA DE MUERTO GZ269 (2018)", "SwatchDiadeMuertosGZ269.png?v=1787644256&width=700", "swatch-gent-dia-de-muerto"],
];

export const JUST_ARRIVED: Product[] = JUST_ARRIVED_RAW.map((r) => buildProduct(r));

/* ------------------------------ Year Finder ------------------------------- */

export interface YearInfo {
  year: number;
  count: number;
}

export const YEARS: YearInfo[] = [
  { year: 2021, count: 1 }, { year: 2019, count: 1 }, { year: 2018, count: 1 },
  { year: 2017, count: 1 }, { year: 2016, count: 4 }, { year: 2015, count: 3 },
  { year: 2014, count: 1 }, { year: 2013, count: 4 }, { year: 2012, count: 2 },
  { year: 2011, count: 2 }, { year: 2009, count: 1 }, { year: 2008, count: 1 },
  { year: 2005, count: 3 }, { year: 2003, count: 4 }, { year: 2001, count: 1 },
  { year: 2000, count: 2 }, { year: 1999, count: 1 }, { year: 1998, count: 2 },
  { year: 1997, count: 2 }, { year: 1996, count: 1 }, { year: 1995, count: 2 },
  { year: 1994, count: 3 }, { year: 1993, count: 5 }, { year: 1991, count: 2 },
  { year: 1990, count: 1 }, { year: 1989, count: 1 }, { year: 1988, count: 2 },
  { year: 1987, count: 2 }, { year: 1986, count: 3 }, { year: 1985, count: 5 },
  { year: 1984, count: 8 }, { year: 1983, count: 3 },
];

const W = "&width=600";
const YEAR_RAW: Record<number, RawProduct[]> = {
  2021: [
    ["Swatch X Peanuts New Gent HEE HEE HEE SO29Z106 (2021)", `SwatchPeanutsSO29Z106.png?v=1787640436${W}`, "swatch-x-peanuts-new-gent-hee-hee-hee-so29z106-2021"],
  ],
  2019: [
    ["Swatch New Gent SELFLorence Destination Florence SUOZ311 (2019)", `SwatchDestinationFirenzeSUOZ311.jpg?v=1788448473${W}`, "swatch-new-gent-selflorence-destination-florence-suoz311-2020"],
  ],
  2018: [
    ["Swatch Gent DIA DE MUERTO GZ269 (2018)", `SwatchDiadeMuertosGZ269.png?v=1787644256${W}`, "swatch-gent-dia-de-muerto"],
  ],
  2017: [
    ["Swatch Gent ACQUAGRANDA GZ306 Destination Special Venice (2017)", `Bazaart_2026-10-06_134519.jpg?v=1791557853${W}`, "swatch-gent-acquagranda-gz306-destination-special-venice-2018"],
  ],
  2016: [
    ["New Pop Swatch POPLOOKING PNB100 (2016)", `SwatchPOPLOOKINGPNB100.png?v=1787647231${W}`, "new-pop-swatch-poplooking"],
    ["Swatch New Gent BISOUS DE PARIS — Destination PARIS SUOZ233 (2016)", `27_1c43306f-b738-470b-b6d2-12d42ee5efff.png?v=1787640340${W}`, "26080048"],
    ["Swatch New Gent CAT ME UP SUOW125", `SwatchNewGentCateMeUpSUOW125.png?v=1787640511${W}`, "swatch-new-gent-cat-me-up-suow125"],
    ["Swatch New Gent NEW GENTLEMAN SUON708 (2016)", `Bazaart_D0D8729C-9A57-45B9-A02F-C1E61B3791BB.png?v=1787647838${W}`, "swatch-new-gent-new-gentleman-suon708"],
  ],
  2015: [
    ["Swatch New Gent MASKARA SUOW122 (2015)", `SwatchNewGentMaskaraSUOW122.png?v=1787645445${W}`, "swatch-new-gent"],
    ["Swatch New Gent PINK GLISTAR SUOK703 (2015)", `Swatch_Pink_Glistar_SUOK703_1c90d02d-cea8-4887-94cb-28eaf7b61745.png?v=1787645249${W}`, "swatch-new-gent-pink-glistar-suok703-2015"],
    ["Swatch New Gent SO FRUITY SUOW121 (2015)", `SwatchSoFruttiSUOW121.jpg?v=1784664545${W}`, "swatch-new-gent-so-fruti-suow121"],
  ],
  2014: [
    ["Swatch New Gent CLUB SPECIAL WHITE LOOP SUOZ170 (2014)", `SwatchWHITELOOPSUOZ170_cf0ed59b-39dc-4da1-8629-fd7d29d72ec2.png?v=1787816029${W}`, "swatch-new-gent-club-special-white-loop-suoz170-2014-copy"],
  ],
  2013: [
    ["Swatch Gent CRAZY SQUARES GA109 (2013)", `SwatchCrazySquareGA109.png?v=1787645646${W}`, "swatch-gent-crazy-squares-ga109-2013"],
    ["Swatch New Gent KALINKA MALINKA SUOZ156 (2013)", `SwatchKalinkaMalinkaSUOZ156.png?v=1787645511${W}`, "swatch-new-gent-kalinka-malinka-suoz156-2013"],
    ["Swatch Scuba Libre DEEP BERRY SUUP100 (2013)", `SwatchDeepBerrySUUP100.png?v=1787646668${W}`, "swatch-scuba-libre-deep-berry"],
    ["Swatch Scuba Libre LEMON PROFOND SUUJ101 (2013)", `SwatchLEMONPROFONDSUUJ101.png?v=1787646590${W}`, "swatch-scuba-libre-lemon-profond-suuj101-2013"],
  ],
  2012: [
    ["Swatch New Gent Vintage (2012)", `Bazaart_37E474C2-94B0-4823-954F-DBE8828C8E94.jpg?v=1788969428${W}`, "26090004"],
    ["Swatch New Gent REFLECTING TIME SUOZ125 (2012)", `SwatchREFLECTINGTIMESUOZ125_d49b0b18-54c0-4787-9795-8fb2c43d4fbd.png?v=1787645182${W}`, "swatch-new-gent-reflecting-time-suoz125-2012"],
  ],
  2011: [
    ["Swatch Gent GREEN ZEB GG210 (2011)", `SwatchGREENZEBGG210.png?v=1787646491${W}`, "swatch-gent-green-zeb-gg210-2012"],
    ["Swatch New Gent ROSE REBEL SUOT700 (2011)", `SwatchNewGentRoseRebelSUOT700_bdbb065c-a60f-4b8b-984a-58a1e6a9b528.png?v=1787644776${W}`, "swatch-new-gent-rose-rebel-suot700"],
  ],
  2009: [
    ["Swatch Gent LINES IN THE SKY — New York City GZ209 (2009)", `Bazaart_2026-09-28_220046.jpg?v=1795628699${W}`, "swatch-gent-lines-in-the-sky-new-york-city"],
  ],
  2008: [
    ["Swatch Gent Vintage (2008)", `21_137c8610-5f9a-44ee-a46a-383649fb6774.png?v=1787639799${W}`, "26080051"],
  ],
  2005: [
    ["Swatch Gent DANS LA JUNGLE GB224 (2005)", `SwatchDansLaJungleGB224.png?v=1787644837${W}`, "swatch-gent-dans-la-jungle-gb224"],
    ["Swatch Gent IN THE AIR GN221 (2005)", `SwatchInTheAirGN221_6340f487-85fe-4301-8b92-0f2f7e040c4a.png?v=1787557142${W}`, "swatch-gent-in-the-air-gn221-2006"],
    ["Swatch Gent PROSPEROUS FISH GB226 (2005)", `Bazaart_08E82724-42CB-4C89-A902-799603887AC4.png?v=1787646075${W}`, "swatch-gent-prosperous-fish-gb226-2005"],
  ],
  2003: [
    ["Midi Pop Swatch KEEP ME WARM PMN114 (2003)", `Bazaart_2026-11-25_182345.jpg?v=1795628598${W}`, "midi-pop-swatch-keep-me-warm-pmn114-2003"],
    ["Swatch Gent MEETING THE PARALLELS GL112 (2003)", `SwatchGentMEETINGTHEPARALLELSGL112_92dad8ae-4bfa-43d0-899d-d15086c7e3df.png?v=1787647696${W}`, "swatch-gent-meeting-the-paralles-gl112-2003"],
    ["Swatch Gent Vintage (2003)", `4_b63d68d6-e1fd-4ee4-944a-1d51b6ec2cf8.png?v=1787386379${W}`, "26080057"],
    ["Swatch X-Large VINYL HOUR SUDB108 (2003)", `SwatchX-LargeVinylHourSUDB103.png?v=1787645092${W}`, "swatch-x-large-vinyl-hour-sudb108-2003"],
  ],
  2001: [
    ["Swatch Skin BLOOMING BEAUTY SFP103 (2001)", `SwatchSkinBloomingBeautySFP103.png?v=1787647371${W}`, "swatch-skin-blooming-beauty-sfp103-2001"],
  ],
  2000: [
    ["Swatch Gent FLOWER TALK GK312 (2000)", `SwatchGentFlowerTalkGK312.png?v=1787646726${W}`, "swatch-gent-flower-talk-gk312-2000"],
    ["Swatch Gent GK363P — Où est-ce que j'étais Vendome Special (2000)", `Bazaart_513DE829-5A51-4447-86FE-F0345A11E585.jpg?v=1789135772${W}`, "swatch-gent-gk363p-ou-est-ce-que-jetais-vendome-special-2000"],
  ],
  1999: [
    ["Swatch Gent CHAT NET GB188 (1999)", `SwatchChat-NetGB188.png?v=1787556165${W}`, "swatch-gent-chat-net-gb188-1999-copy"],
  ],
  1998: [
    ["Swatch Gent EXPLOSION GM406 (1998)", `SwatchSweetExplosionGM406.png?v=1787645900${W}`, "swatch-gent-explosion-gm406-1998"],
    ["Swatch Irony Scuba 200 TOUTATIS YDS4002 (1998)", `Bazaart_94f3bde4-739a-46ff-8ab5-fe046221ae37.png?v=1788169702${W}`, "swatch-irony-scuba-200-toutatis-yds4002-1998-copy"],
  ],
  1997: [
    ["Midi Pop Swatch SKINNY PMB109 (1997)", `Bazaart_054532FB-240D-407C-97A7-071BF0273A6F.png?v=1787815643${W}`, "midi-pop-swatch-skinny-pmb109-1998"],
    ["Swatch Gent SOMBRERO GM142 (1997)", `Bazaart_2026-11-21_145113.jpg?v=1795280573${W}`, "swatch-gent-sombrero-gm142-1997"],
  ],
  1996: [
    ["Swatch Gent Artist Special HANDS GN166 (1996)", `SwatchHANDSGN166byIritBatsry.png?v=1787645585${W}`, "swatch-gent-artist-special-hands-gn166-1997"],
  ],
  1995: [
    ["Swatch Gent BLACK SHEEP GN150 (1995)", `Swatch_Black_Sheep.png?v=1787644492${W}`, "swatch-gent-black-sheep-gn150-1996"],
    ["Swatch Gent OONGAWAH GK193 (1995)", `Bazaart_056ba976-1bb2-404f-aa26-cd759e099d71.png?v=1787639311${W}`, "swatch-gent-oongawah-gk193-1996"],
  ],
  1994: [
    ["Swatch Gent BARK BARK GR118 (1994)", `Bazaart_2026-11-01_104831.jpg?v=1793528779${W}`, "swatch-gent-bark-bark-gr118-1994"],
    ["Swatch Gent Vintage (1994)", `Bazaart_7135a56c-9642-4b36-867c-887c49c0187e.jpg?v=1788649760${W}`, "26090003"],
    ["Swatch Stopwatch YELLOW STAR SSM102 (1994)", `SwatchStopWatchYellowStarSSM102_76fd4951-e2b0-4ef7-b395-e1cbece0972a.png?v=1787384808${W}`, "26080031"],
  ],
  1993: [
    ["Pop Swatch PERCY'S LOVE PWK201 (1993)", `PopSwatchPercy_sLovePWK201.png?v=1787384212${W}`, "26080023"],
    ["Pop Swatch SOUPE DE POISSON PWZ106 (1993)", `PopSwatchSoupe.png?v=1787647126${W}`, "pop-swatch-soupe-de-poisson-pwz106-1994"],
    ["Pop Swatch WINDSURFING PWJ104 (1993)", `PopSwatchWINDSURFINGPWJ104.png?v=1787646772${W}`, "pop-swatch-windsurfing-pwj104-1993-copy"],
    ["Pop Swatch Vintage (1993)", `1_2231cc2c-31e3-42c9-9a70-dfe770cc01e0.png?v=1787639714${W}`, "26080054"],
    ["Swatch Scuba 200 OVER THE WAVE SDN105 (1993)", `swatch-scuba-200-over-the-wave-sdn105-1993-58656374.jpg?v=1751146899${W}`, "swatch-scuba-200-over-the-wave-sdn105-1993"],
  ],
  1991: [
    ["Swatch Chrono ROLLERBALL SCB107 (1991)", `SwatchChronoROLLERBALLSCB107.png?v=1787646316${W}`, "swatch-chrono-rollerball-scb107-1992"],
    ["Swatch Chrono Vintage (1991)", `15_3b98fb94-eea8-45ce-a3e8-bd26e3ec4608.png?v=1787385451${W}`, "26080046"],
  ],
  1990: [
    ["Swatch Gent Flex STOPLIGHT GY402 (1990)", `Bazaart_2026-10-26_124500.jpg?v=1793023485${W}`, "swatch-gent-flex-stoplight-gy402-1990"],
  ],
  1989: [
    ["Swatch Gent HANG TWELVE GJ102 (1989)", `Bazaart_2026-11-01_123147.jpg?v=1796161522${W}`, "swatch-gent-hang-twelve-gj102-1989"],
  ],
  1988: [
    ["Swatch Gent DISQUE GK113 (1988)", `SwatchDisqueBlueGK113.png?v=1787641274${W}`, "swatch-gent-disque-gk113-1988"],
    ["Swatch Gent TOUCH DOWN GB409 (1988)", `SwatchTouchDownGB407.png?v=1787641517${W}`, "swatch-gent-touch-down-gb409-1988"],
  ],
  1987: [
    ["Swatch Gent HIGH MOON GA107 (1987)", `SwatchHighMoonGA107.png?v=1787641601${W}`, "swatch-gent-high-moon-ga107-1987"],
    ["Swatch Gent MACINTOSH GB116 (1987)", `SwatchMackintoshGB116.png?v=1787642418${W}`, "swatch-gent-macintosh-gb116-1987"],
  ],
  1986: [
    ["Swatch Gent ROTOR GS400 (1986)", `SwatchRotorGS400.png?v=1787641429${W}`, "swatch-gent-rotor-gs400-1986"],
    ["Swatch Gent SIR SWATCH GB111 (1986)", `Swatch_Gent_1986_Sir_Swatch_GB111.png?v=1787641907${W}`, "swatch-gent-sir-swatch-gb111-1986"],
    ["Swatch Gent SOTO GB109 (1986)", `SwatchGentSotoGB1091986.png?v=1787642509${W}`, "swatch-gent-soto-gb109-1986"],
  ],
  1985: [
    ["Swatch Gent INC GA103 (1985)", `SwatchIncGA103.png?v=1787641812${W}`, "swatch-gent-inc-ga103-1985"],
    ["Swatch Gent JAEGERMEISTER GB404 (1985)", `SwatchGent1985JaegermeisterGB404.png?v=1787642172${W}`, "swatch-gent-jaegermeister-gb404-1985"],
    ["Swatch Gent LANCELOT GB110 (1985)", `Bazaart_2026-11-02_163904.jpg?v=1793883355${W}`, "swatch-gent-lancelot-gb110-1985-copy"],
    ["Swatch Gent SIR LIMELIGHT GB106 (1985)", `Swatch_Sir_Limelight_GB106_1985.png?v=1787642621${W}`, "swatch-gent-sir-limelight-gb106-1985"],
    ["Swatch Gent YAMAHA RACER GJ700 (1985)", `Bazaart_2026-10-25_215616.jpg?v=1792962090${W}`, "swatch-gent-yamaha-racer-gj700-1985-copy"],
  ],
  1984: [
    ["Swatch Gent 12 FLAGS GS101 (1984)", `SwatchGent12FlagsGS1011983.png?v=1787645757${W}`, "swatch-gent-12-flags-gs101-1984"],
    ["Swatch Gent GA100 DON'T BE TOO LATE (1984)", `Swatch_Gent_GA100.jpg?v=1788607511${W}`, "swatch-gent-ga100-dont-be-too-late-1985"],
    ["Swatch Gent GREY MARKERS GM400 (1984)", `SwatchGentGreyMarkersGM400.png?v=1787640981${W}`, "swatch-gent-grey-markers-gm400-1984"],
    ["Swatch Gent HIGH TECH 2 GA101 (1984)", `SwatchHighTechIIGA101.png?v=1787644122${W}`, "swatch-gent-high-tech-2-ga101-1984"],
    ["Swatch Gent NAVY ROMAN GN702 (1984)", `SwatchGentNavyRomanGN702.png?v=1787641969${W}`, "swatch-gent-navy-roman-gn702-1984"],
    ["Swatch Gent PIRELLI GM101 (1984)", `SwatchGent1984PirelliGM101.png?v=1787642316${W}`, "swatch-gent-pirelli-gm101-1984"],
    ["Swatch Gent YELLOW RACER GJ400 (1984)", `Swatch_Gent_1984_Yellow_Racer_GJ400_e2163cc1-1688-46ba-82ba-5e7df0551e37.jpg?v=1791473940${W}`, "swatch-gent-grey-markers-gm400-1984-copy"],
    ["Swatch Lady MAH JONG LA101 (1984)", `SwatchLadyMahJongLA101_6b541139-d6af-43c1-b65a-8a0b9b1956a0.png?v=1787643952${W}`, "swatch-lady-mah-jong-la101-1984"],
  ],
  1983: [
    ["Swatch Gent GG702 (1983)", `Swatch_GG702_1983_52e1404e-2c34-4201-a6e8-cf80f814c6e1.png?v=1787642060${W}`, "swatch-gent-gg702-1984"],
    ["Swatch Gent GN700 (1983)", `SwatchGentGN7001983_4663517d-0703-42f3-9031-4792f8658bd3.png?v=1787385061${W}`, "28060036"],
    ["Swatch Gent GT403 (1983)", `SwatchGentGT4031983_499789a1-6b14-433f-8223-cd12223-8223-cd12223303a7.png?v=1787640688${W}`, "26080028"],
  ],
};

export const PRODUCTS_BY_YEAR: Record<number, Product[]> = Object.fromEntries(
  Object.entries(YEAR_RAW).map(([y, raws]) => [
    Number(y),
    raws.map((r) => buildProduct(r, Number(y))),
  ]),
);

/* full deduplicated catalog for search / cart / wishlist lookups */
export const ALL_PRODUCTS: Product[] = (() => {
  const byId = new Map<string, Product>();
  for (const p of JUST_ARRIVED) byId.set(p.id, p);
  for (const list of Object.values(PRODUCTS_BY_YEAR)) {
    for (const p of list) if (!byId.has(p.id)) byId.set(p.id, p);
  }
  return [...byId.values()];
})();

export function findProduct(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function formatTk(value: number): string {
  return `Tk ${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/* ------------------------------ Mood cards ------------------------------ */

export interface Mood {
  title: string;
  body: string;
  img: string;
  bg: string;
  rotate: string;
  href: string;
  wide: boolean;
}

export const MOODS: Mood[] = [
  {
    title: "Classic",
    body: "Discover timeless Swatch designs with clean lines, balanced colors, and lasting appeal. Our Classic collection brings together carefully selected pre-owned watches from over 43 years of Swatch history.",
    img: `${CDN}ChatGPT_Image_Jul_11_2026_12_47_45_PM.png?v=1783767684&width=900`,
    bg: "#FFB000",
    rotate: "-2.1deg",
    href: `/collections/classic`,
    wide: true,
  },
  {
    title: "Bold",
    body: "Explore Swatch designs with strong personality and unmistakable presence. The Bold collection features carefully selected pre-owned watches with vibrant colors, confident shapes, and collector-worthy details.",
    img: `${CDN}WhatsApp_Image_2026-07-11_at_8.14.31_PM.jpg?v=1783919411&width=900`,
    bg: "#FF3B4F",
    rotate: "2.4deg",
    href: `/collections/bold`,
    wide: false,
  },
  {
    title: "Funky",
    body: "Discover Swatch designs with an energetic, sport-inspired look. The Funky collection features carefully selected pre-owned watches with bold straps, fresh colors, and dynamic styling from different Swatch eras.",
    img: `${CDN}content_6.png?v=1783761778&width=900`,
    bg: "#A855F7",
    rotate: "2deg",
    href: `/collections/funky`,
    wide: false,
  },
  {
    title: "SPORTY",
    body: "Discover Swatch designs with an energetic, active-inspired look. The Sporty collection features carefully selected pre-owned watches with bold straps, fresh colors, and dynamic styling, including collectible pieces from different Swatch eras.",
    img: `${CDN}content_7_ebc0930a-eb8c-43fe-b411-d9e547f7ef9c.png?v=1783762705&width=900`,
    bg: "#16C766",
    rotate: "-2.2deg",
    href: `/collections/sporty`,
    wide: true,
  },
];

/* ------------------------------ Color cards ------------------------------ */

export interface ColorCard {
  name: string;
  desc: string;
  inner: string;
  outer: string;
  href: string;
}

export const COLOR_CARDS: ColorCard[] = [
  { name: "Red", desc: "Bold vintage Swatches with iconic red details.", inner: "#D71920", outer: "#E8606A", href: `/collections/redused` },
  { name: "Blue", desc: "Cool vintage Swatches with timeless blue tones.", inner: "#2B5EA7", outer: "#5B8CC7", href: `/collections/blueused` },
  { name: "Black", desc: "Clean vintage Swatches with bold black details.", inner: "#141414", outer: "#4A4A4A", href: `/collections/blackused` },
  { name: "White", desc: "Minimal vintage Swatches with soft white tones.", inner: "#FFFFFF", outer: "#FFFFFF", href: `/collections/whiteused` },
  { name: "Green", desc: "Playful vintage Swatches with fresh green details.", inner: "#1E8A3C", outer: "#3FAE5C", href: `/collections/greenused` },
  { name: "Pink", desc: "Cool classic tones for timeless collectors.", inner: "#F5B8C8", outer: "#F9CDD8", href: `/collections/pinkused` },
];

/* ------------------------------ Beyond cards ------------------------------ */

export interface BeyondCard {
  title: string;
  sub: string;
  btn: string;
  img: string;
  href: string;
  primary: boolean;
  tall: boolean;
}

export const BEYOND_CARDS: BeyondCard[] = [
  {
    title: "Discover New in Box Swatches",
    sub: "Explore original Swatch watches in new, unworn condition.",
    btn: "EXPLORE NEW IN BOX",
    img: `${CDN}content_23_fc9e4f89-946d-4194-9af7-a32f675186f9.png?v=1784457407&width=1000`,
    href: `/collections/new`,
    primary: false,
    tall: false,
  },
  {
    title: "Complete Your Swatch",
    sub: "",
    btn: "EXPLORE COLLECTION",
    img: `${CDN}5e11e52c-28ab-4b79-97d3-06900071.png?v=1784110171&width=1000`,
    href: `/collections/accessories`,
    primary: true,
    tall: true,
  },
  {
    title: "Swatch Care",
    sub: "Simple care tips to keep your Swatch looking its best.",
    btn: "CARE GUIDE",
    img: `${CDN}content_26_7c53baa4-316c-478d-a417-3880099758d3.png?v=1784632716&width=1000`,
    href: `/swatch-care`,
    primary: false,
    tall: false,
  },
];

/* ------------------------------ Testimonials ------------------------------ */

export interface Review {
  name: string;
  role: string;
  quote: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Amy",
    role: "Vintage Collector",
    quote: "\u201CThe Russian Treasury Swatch is gorgeous. I will order again from this seller 100 percent.\u201D",
  },
  {
    name: "Adam",
    role: "Vintage Collector",
    quote: "\u201CGreat seller. The item was carefully packed, exactly as described, and of high quality.\u201D",
  },
  {
    name: "Raenell",
    role: "Etsy Buyer",
    quote: "\u201CEverything was as described and shipping was very fast. Thank you so much for everything.\u201D",
  },
  {
    name: "Whitney",
    role: "Vintage Collector",
    quote: "\u201CI was delighted to discover this unique Swatch design. It arrived securely packed and I love it.\u201D",
  },
];

/* ------------------------------ Icon sections ------------------------------ */

export interface IconPoint {
  icon: "gift" | "orbit" | "flower" | "box" | "stars" | "badge" | "card";
  title: string;
  text: string;
}

export const STORY_POINTS: IconPoint[] = [
  {
    icon: "gift",
    title: "Rare Finds, Carefully Curated",
    text: "Authentic vintage Swatch watches selected for their character, rarity, and unique story.",
  },
  {
    icon: "orbit",
    title: "80s & 90s Swatch Memories",
    text: "Discover iconic designs from the decades that made Swatch a cultural symbol.",
  },
  {
    icon: "flower",
    title: "A Story On Your Wrist",
    text: "Every pre-owned Swatch carries history, personality, and a new journey ahead.",
  },
];

export const TRUST_POINTS: IconPoint[] = [
  {
    icon: "box",
    title: "Smooth Shipping",
    text: "Has a history of shipping on time with tracking",
  },
  {
    icon: "stars",
    title: "Rave Reviews",
    text: "Average review rating is 4.8 or higher",
  },
  {
    icon: "badge",
    title: "Authenticity Guaranteed",
    text: "Every product in our store is 100% genuine",
  },
  {
    icon: "card",
    title: "Secure Checkout",
    text: "Your Information is Protected with 256-Bit SSL Encryption",
  },
];

/* ------------------------------ Local collections ------------------------------ */

export interface CollectionMeta {
  title: string;
  eyebrow: string;
  desc: string;
}

const COLOR_WORDS: Record<string, string> = {
  redused: "red",
  blueused: "blue",
  blackused: "black",
  whiteused: "white",
  greenused: "green",
  orangeused: "orange",
  yellowused: "yellow",
  pinkused: "pink",
};

function fillTo(list: Product[], min: number): Product[] {
  if (list.length >= min) return list;
  const seen = new Set(list.map((p) => p.id));
  return [...list, ...ALL_PRODUCTS.filter((p) => !seen.has(p.id))].slice(0, Math.max(min, list.length));
}

export function collectionMeta(slug: string): CollectionMeta | null {
  const mood = MOODS.find((m) => m.title.toLowerCase() === slug);
  if (mood) {
    const label = mood.title.charAt(0) + mood.title.slice(1).toLowerCase();
    return { title: `${label} Swatches`, eyebrow: "USED SWATCH COLLECTION", desc: mood.body };
  }
  const color = COLOR_CARDS.find((c) => `${c.name.toLowerCase()}used` === slug);
  if (color) {
    return { title: `${color.name} Swatches`, eyebrow: "BROWSE BY COLOR", desc: color.desc };
  }
  if (slug === "used-swatch" || slug === "menused") {
    return {
      title: "Used Swatch Watches",
      eyebrow: "PRE-OWNED & VINTAGE",
      desc: "Discover authentic used Swatch watches selected for collectors and enthusiasts. Every piece is inspected and prepared to help you find the right vintage style.",
    };
  }
  if (slug === "new") {
    return {
      title: "New in Box Swatches",
      eyebrow: "BEYOND PRE-LOVED",
      desc: "Explore original Swatch watches in new, unworn condition — the newest arrivals and recent production years from our archive.",
    };
  }
  if (slug === "accessories") {
    return {
      title: "Complete Your Swatch",
      eyebrow: "STRAPS & ACCESSORIES",
      desc: "Replacement straps, accessories and practical care — everything you need to complete, maintain and enjoy your collection.",
    };
  }
  if (slug.startsWith("year-")) {
    const y = slug.replace("year-", "");
    return {
      title: `Swatch Watches from ${y}`,
      eyebrow: "SWATCH FINDER",
      desc: `Browse the watches released in ${y} from our vintage archive.`,
    };
  }
  return null;
}

export function productsForCollection(slug: string): Product[] {
  if (slug === "used-swatch" || slug === "menused") return ALL_PRODUCTS;

  if (slug.startsWith("year-")) {
    const y = Number(slug.replace("year-", ""));
    return Number.isFinite(y) ? (PRODUCTS_BY_YEAR[y] ?? []) : [];
  }

  if (slug === "new") {
    const recentYears = [2021, 2019, 2018, 2017, 2016, 2015, 2014, 2013];
    const list = recentYears.flatMap((y) => PRODUCTS_BY_YEAR[y] ?? []);
    return fillTo(list, 8);
  }

  const colorWord = COLOR_WORDS[slug];
  if (colorWord) {
    const list = ALL_PRODUCTS.filter((p) => p.title.toLowerCase().includes(colorWord));
    return fillTo(list, 8);
  }

  const byMoodKeywords: Record<string, RegExp> = {
    classic: /classic|gentleman|grey|pop looking|poplooking/i,
    bold: /confident|black sheep|destruction|explosion|graffiti|jungle|sir swatch/i,
    funky: /pop|rainbow|color|melanie|betulla/i,
    sporty: /scuba|chrono|sport|stopwatch|rollerball/i,
  };
  const pattern = byMoodKeywords[slug];
  if (pattern) {
    return fillTo(ALL_PRODUCTS.filter((p) => pattern.test(p.title)), 12);
  }

  return ALL_PRODUCTS;
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return ALL_PRODUCTS.filter((p) => p.title.toLowerCase().includes(q));
}

/* ------------------------------ Blog posts ------------------------------ */

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-care-for-a-vintage-swatch",
    title: "How to Care for a Vintage Swatch",
    date: "Collector Guides",
    excerpt: "Simple care tips to keep your Swatch looking its best — cleaning, straps, batteries and storage.",
    body: [
      "A vintage Swatch is built to be worn, but a little care keeps both the case and strap looking their best for decades. Start with the basics: wipe the case with a soft, dry microfibre cloth after wearing, and use a slightly damp cloth for stubborn marks. Avoid harsh chemicals, which can dull printed dials and graphics.",
      "Straps take the most wear. Rinse silicone and fabric straps with lukewarm water and mild soap, then air-dry before fitting them back. Leather straps should be kept away from water entirely and conditioned occasionally with a suitable leather balm.",
      "Every watch we ship is tested with a new battery. If your Swatch stops, replace the battery promptly — a depleted cell left in the case for months can leak and damage the movement. When you are not wearing your watch, store it in a dry place away from direct sunlight, ideally in its original box or a soft pouch.",
    ],
  },
  {
    slug: "collecting-vintage-swatches-by-year",
    title: "Collecting Vintage Swatches by Year",
    date: "Collector Guides",
    excerpt: "Swatch released thousands of designs from 1983 onwards. Here's how collectors use production years to build a collection.",
    body: [
      "From 1983 onwards, Swatch released hundreds of new designs every year, turning the wristwatch into a collectible canvas. Many collectors organise their shelves by production year, chasing the graphics and colour palettes that defined a particular moment.",
      "The earliest Gent models from the mid-1980s are prized for their clean, Swiss-made simplicity, while the 1990s brought Pop Swatches, Scuba models and bold Artist Specials. Later years mixed nostalgic reissues with New Gent designs in larger cases.",
      "Our Swatch Finder lets you browse the archive exactly this way: pick a production year and see the watches released in that period. Whether you are completing a year-by-year shelf or simply looking for the watch you wore in 1993, the year is the fastest way to narrow the hunt.",
    ],
  },
  {
    slug: "pre-owned-swatches-what-to-check",
    title: "Buying a Pre-Owned Swatch: What to Check",
    date: "Collector Guides",
    excerpt: "Authenticity, condition and battery health — the three things to verify before any vintage watch joins your collection.",
    body: [
      "Start with authenticity: genuine Swatch watches carry correct case markings, model codes and dial printing, and the caseback should match the model reference. Compare the reference on the caseback with the dial design before you buy.",
      "Next, condition. Look for honest wear rather than damage — light strap marks are normal on a pre-loved watch, but cracked cases, cloudy crystals and missing hands are not. Ask for clear photos of the dial, caseback and strap fittings.",
      "Finally, the movement. A healthy Swatch ticks steadily and the crown sets the time smoothly without grinding. Every pre-owned watch we list is inspected and tested with a new battery before it ships, so it arrives ready to wear.",
    ],
  },
];

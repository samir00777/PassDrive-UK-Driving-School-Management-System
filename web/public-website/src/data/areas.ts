import { extractOutwardCode } from "@/lib/validation";

export interface CoverageRegion {
  region: string;
  outwardCodes: string[];
  testCentres: string;
}

export const COVERAGE_REGIONS: CoverageRegion[] = [
  {
    region: "Central & West London",
    outwardCodes: ["SW1A", "SW1Y", "SW1E", "SW1H", "W1K", "W1J", "W2", "NW1"],
    testCentres: "Hendon, Mill Hill, Acton",
  },
  {
    region: "South West London & Surrey",
    outwardCodes: ["KT1", "KT2", "KT3", "TW9", "TW10", "SW15", "SW14", "SM1"],
    testCentres: "Tolworth, Isleworth, Morden",
  },
  {
    region: "South East London & Kent Borders",
    outwardCodes: ["SE10", "SE3", "SE13", "BR1", "BR2", "DA1"],
    testCentres: "Hither Green, Sidcup, Bromley",
  },
  {
    region: "East & North London",
    outwardCodes: ["E14", "E1", "E2", "N1", "N4", "EC1", "EC2"],
    testCentres: "Goodmayes, Wanstead, Wood Green",
  },
];

export const COVERED_OUTWARD_CODE_MAP: Map<string, CoverageRegion> = new Map(
  COVERAGE_REGIONS.flatMap((region) =>
    region.outwardCodes.map((code) => [code.toUpperCase(), region] as const)
  )
);

export interface PostcodeCheckResult {
  outwardCode: string;
  covered: boolean;
  region?: CoverageRegion;
}

/**
 * Checks whether a full UK postcode (e.g. "SW1A 1AA") or outward code ("SW1A")
 * falls inside our current PassDrive UK instructor coverage map.
 */
export function checkPostcodeCoverage(input: string): PostcodeCheckResult | null {
  const outwardCode = extractOutwardCode(input);
  if (!outwardCode || !/^[A-Z]{1,2}\d[A-Z\d]?$/i.test(outwardCode)) {
    return null;
  }

  const region = COVERED_OUTWARD_CODE_MAP.get(outwardCode);
  return {
    outwardCode,
    covered: Boolean(region),
    region,
  };
}

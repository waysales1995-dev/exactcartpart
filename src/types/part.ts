export type Brand = "Club Car" | "EZGO" | "Yamaha" | "Star EV" | "Cushman" | "Tomberlin";
export type Powertrain = "36V Electric" | "48V Electric" | "AC Drive" | "Gas" | "Gas / Electric variants";
export type PartCategory = "drive-belt" | "starter-generator-belt" | "solenoid" | "brake-shoes" | "voltage-regulator" | "forward-reverse-switch" | "oil-filter" | "air-filter" | "battery-cable";

export interface CrossReference {
  brand: string;
  number: string;
  note?: string | null;
  sourceUrl?: string | null;
}

export interface SerialBreak {
  label: string;
  prefix: string;
  year?: string | null;
  note?: string | null;
  sourceUrl?: string | null;
}

export interface WheelSpec {
  boltPattern?: string | null;
  hubBore?: string | null;
  factoryTire?: string | null;
  lugThread?: string | null;
  sourceUrl?: string | null;
}

export interface BeltRoutingInfo {
  driveBelt?: string | null;
  starterGeneratorBelt?: string | null;
  note?: string | null;
  sourceUrl?: string | null;
}

export interface CartModelRecord {
  slug: string;
  brand: Brand;
  model: string;
  years: string;
  powertrain: Powertrain[];
  voltage: string;
  controllerFamily?: string | null;
  engine?: string | null;
  serialLocation: string;
  summary: string;
  sourceUrls: string[];
  confirmedSerialPrefixes?: string[];
  serialNote?: string | null;
  wheel?: WheelSpec | null;
  belt?: BeltRoutingInfo | null;
  commonPartSlugs: string[];
  knownPartsNote?: string | null;
}

export interface PartRecord {
  slug: string;
  category: PartCategory;
  name: string;
  oemPartNumber: string;
  brand: Brand | "Multiple";
  dimensions?: string | null;
  voltage?: string | null;
  terminals?: string | null;
  currentRating?: string | null;
  notes: string;
  crossReferences: CrossReference[];
  compatibleCartSlugs: string[];
  fitmentNote?: string | null;
  sourceUrls: string[];
  affiliateQuery?: string | null;
  amazonAsin?: string | null;
  amazonDirectUrl?: string | null;
  verified: boolean;
}

export interface BatterySpec {
  slug: string;
  name: string;
  nominalPackVoltage: string;
  commonLayouts: string[];
  note: string;
  sourceUrls: string[];
}

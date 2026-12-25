import cartsRaw from "@/data/carts.json";
import partsRaw from "@/data/parts.json";
import batteriesRaw from "@/data/batteries.json";
import serialPrefixesRaw from "@/data/serial-prefixes.json";
import type { BatterySpec, CartModelRecord, PartRecord, SerialBreak } from "@/types/part";

export type { BatterySpec, BeltRoutingInfo, CartModelRecord, CrossReference, PartCategory, PartRecord, Powertrain, SerialBreak, WheelSpec } from "@/types/part";

function normalizeText<T extends object>(record: T): T {
  return Object.fromEntries(Object.entries(record).map(([key, value]) => [key, value === null ? undefined : value])) as T;
}

export const carts: CartModelRecord[] = (cartsRaw as unknown as CartModelRecord[]).map((item) => normalizeText(item));
export const parts: PartRecord[] = (partsRaw as unknown as PartRecord[]).map((item) => normalizeText(item));
export const batteries: BatterySpec[] = (batteriesRaw as unknown as BatterySpec[]).map((item) => normalizeText(item));
export type SerialPrefixRecord = {
  brand: string; prefix: string; model: string; powertrain: string; notes: string;
  sourceUrl: string; cartSlug: string | null; codeType?: string;
};
export const serialPrefixes: SerialPrefixRecord[] = (serialPrefixesRaw as unknown as SerialPrefixRecord[]).map((item) => normalizeText(item));

export function getCartBySlug(slug: string): CartModelRecord | undefined {
  return carts.find((item) => item.slug === slug);
}

export function getPartBySlug(slug: string): PartRecord | undefined {
  return parts.find((item) => item.slug === slug);
}

export function getPartByOem(oem: string): PartRecord | undefined {
  const code = compact(oem);
  return parts.find((item) => compact(item.oemPartNumber) === code || item.crossReferences.some((cross) => compact(cross.number) === code));
}

export function hasRealValue(value: unknown): value is string | number {
  return (typeof value === "string" && value.trim().length > 0) || (typeof value === "number" && Number.isFinite(value));
}

export function formatSpecValue(value: unknown, fallback = "Verify on cart"): string {
  return hasRealValue(value) ? String(value) : fallback;
}

function compact(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function getCompatibleParts(cart: CartModelRecord): PartRecord[] {
  return cart.commonPartSlugs.map((slug) => getPartBySlug(slug)).filter((part): part is PartRecord => Boolean(part));
}

export function getCartsForPart(part: PartRecord): CartModelRecord[] {
  return part.compatibleCartSlugs.map((slug) => getCartBySlug(slug)).filter((cart): cart is CartModelRecord => Boolean(cart));
}

export function getAllSerialBreaks(): SerialBreak[] {
  return serialPrefixes.map((record) => ({ label: record.model, prefix: record.prefix || "—", year: null, note: record.notes, sourceUrl: record.sourceUrl }));
}

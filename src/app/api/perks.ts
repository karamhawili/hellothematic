import { request } from "./api";

export async function getPerks(): Promise<Perk[]> {
  const data = await request<Perks>("/perks");
  return data.items;
}

interface Perks {
  items: Perk[];
  extra_data: ExtraData;
  current_count: number;
  total: number;
  limit: number;
  offset: number;
}

export interface Perk {
  id: number;
  company_id: number;
  title: string;
  offer: string;
  description: null | string;
  access_count: number;
  created_at: Date;
  updated_at: Date;
  access_tier: AccessTier;
  created_at_formatted: string;
  updated_at_formatted: UpdatedAtFormatted;
  class_name: ClassName;
  can: Can;
  company_name: string;
  image_url: string;
  perk_rules: PerkRule[];
  perks_allowed_countries: any[];
}

interface ExtraData {}

type AccessTier = "free" | "pro" | "premium";

interface Can {
  edit: boolean;
  delete: boolean;
}

type ClassName = "Perk";

interface PerkRule {
  id: number;
  perk_id: number;
  rule_type: string;
  rule_value: string;
  created_at: Date;
  updated_at: Date;
}

type UpdatedAtFormatted = "about 1 year" | "about 2 months" | "6 months";

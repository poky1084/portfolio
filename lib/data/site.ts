import { site as staticSite } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { SiteSettingsData } from "@/lib/types/cms";

function getStaticSiteSettings(): SiteSettingsData {
  return JSON.parse(JSON.stringify(staticSite)) as SiteSettingsData;
}

export async function getSiteSettings(): Promise<SiteSettingsData> {
  if (!isSupabaseConfigured()) {
    return getStaticSiteSettings();
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("data")
      .eq("id", 1)
      .single();

    if (error || !data?.data) {
      return getStaticSiteSettings();
    }

    return data.data as SiteSettingsData;
  } catch {
    return getStaticSiteSettings();
  }
}

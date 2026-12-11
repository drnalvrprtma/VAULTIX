import AdminShell from "@/components/admin/AdminShell";
import FeatureManager from "@/components/admin/FeatureManager";
import { createClient } from "@/lib/supabase/server";
import { getFeatures } from "@/services/features.service";

export default async function FeaturesPage() {
  const items = await getFeatures(await createClient());
  return (
    <AdminShell title="Feature management">
      <FeatureManager items={items} />
    </AdminShell>
  );
}

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const { entities } = await req.json();
  if (!entities?.length) return new Response("entities required", { status: 400 });

  const results = [];

  for (const entity_name of entities) {
    const res = await fetch("https://api.opensanctions.org/match/default", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(Deno.env.get("OPENSANCTIONS_API_KEY")
          ? { Authorization: `ApiKey ${Deno.env.get("OPENSANCTIONS_API_KEY")}` }
          : {}),
      },
      body: JSON.stringify({
        queries: { q: { schema: "Thing", properties: { name: [entity_name] } } },
      }),
    });

    const data = await res.json();
    const hits = data?.responses?.q?.results ?? [];
    const match_score = hits[0]?.score ?? 0;
    const lists_matched = hits.flatMap((h: any) => h.datasets ?? []);

    const record = { entity_name, match_score, lists_matched, raw_response: data };
    await supabase.from("sanctions_checks").insert(record);

    // Log to audit_log
    await supabase.from("audit_log").insert({
      agent: "Sanctions Agent",
      action: "entity_screened",
      decision: `${entity_name}: score=${(match_score * 100).toFixed(0)}%`,
      output_data: record,
      solana_tx_hash: null,
    });

    results.push(record);
  }

  return Response.json({ screened: results.length, results });
});

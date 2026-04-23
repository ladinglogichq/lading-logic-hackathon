import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

/**
 * Compliance Agent Edge Function
 * Fetches regulatory text from official sources, calls OpenAI to extract
 * structured compliance objects, saves to compliance_policies table.
 */

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

const SOURCES = [
  { jurisdiction: "Indonesia", pillar: "Pillar 6", url: "https://jdih.kominfo.go.id" },
  { jurisdiction: "Singapore", pillar: "Pillar 6", url: "https://www.pdpc.gov.sg/news-and-events" },
  { jurisdiction: "Hong Kong", pillar: "Pillar 6", url: "https://www.elegislation.gov.hk" },
];

const EXTRACTION_PROMPT = `You are a legal compliance analyst. Extract compliance data from the regulatory text and return ONLY valid JSON with these fields:
jurisdiction, pillar, effective_date, affected_data_type (array), transfer_restriction,
transfer_mechanisms_allowed (array), localization_requirement (bool), consent_required (bool), penalty, source_url`;

serve(async () => {
  const extracted = [];

  for (const source of SOURCES) {
    try {
      // Fetch page text
      const pageRes = await fetch(source.url);
      const html = await pageRes.text();
      // Naive text extraction — strip tags
      const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 3000);

      // Call OpenAI
      const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Deno.env.get("OPENAI_API_KEY")}`,
        },
        body: JSON.stringify({
          model: "gpt-4o",
          temperature: 0,
          messages: [
            { role: "system", content: EXTRACTION_PROMPT },
            { role: "user", content: `Jurisdiction: ${source.jurisdiction}\nPillar: ${source.pillar}\nSource: ${source.url}\n\nText:\n${text}` },
          ],
        }),
      });

      const aiData = await aiRes.json();
      const content = aiData.choices?.[0]?.message?.content ?? "";
      const policy = JSON.parse(content);

      await supabase.from("compliance_policies").upsert(policy);
      await supabase.from("audit_log").insert({
        agent: "Compliance Agent",
        action: "policy_extracted",
        decision: `Extracted policy for ${source.jurisdiction} ${source.pillar}`,
        output_data: policy,
        solana_tx_hash: null,
      });

      extracted.push(policy);
    } catch (e) {
      console.error(`Failed for ${source.jurisdiction}:`, e);
    }
  }

  return Response.json({ extracted: extracted.length, policies: extracted });
});

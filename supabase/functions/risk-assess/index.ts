import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async () => {
  // Fetch all corridors with jurisdiction scores
  const { data: corridors } = await supabase
    .from("trade_corridors")
    .select("*, src:source_jurisdiction, dst:destination_jurisdiction");

  const { data: jurisdictions } = await supabase
    .from("jurisdictions")
    .select("name, pillar6_score, pillar7_score");

  const scoreMap = Object.fromEntries(
    (jurisdictions ?? []).map((j: any) => [j.name, j])
  );

  const assessments = [];

  for (const corridor of corridors ?? []) {
    const src = scoreMap[corridor.source_jurisdiction];
    const dst = scoreMap[corridor.destination_jurisdiction];
    const p6 = dst?.pillar6_score ?? 0;
    const p7 = dst?.pillar7_score ?? 0;

    let risk_level: string;
    let recommendation: string;

    if (p6 >= 0.7) {
      risk_level = "HIGH";
      recommendation = "Use Standard Contractual Clauses (SCCs) or obtain explicit user consent.";
    } else if (p6 >= 0.5 || p7 >= 0.6) {
      risk_level = "MEDIUM";
      recommendation = "Review transfer mechanisms; consider adequacy assessment.";
    } else {
      risk_level = "LOW";
      recommendation = "No additional safeguards required. Log rationale for audit.";
    }

    const assessment = { corridor_id: corridor.id, risk_level, recommendation };
    await supabase.from("risk_assessments").insert(assessment);
    await supabase.from("audit_log").insert({
      agent: "Risk Agent",
      action: "risk_assessed",
      decision: `${corridor.source_jurisdiction}→${corridor.destination_jurisdiction}: ${risk_level}`,
      output_data: assessment,
      solana_tx_hash: null,
    });

    assessments.push(assessment);
  }

  return Response.json({ assessed: assessments.length, assessments });
});

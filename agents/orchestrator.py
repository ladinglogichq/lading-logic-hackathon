"""
Orchestrator — routes tasks to specialized agents and logs all decisions to Supabase audit_log.
"""
import hashlib
import json
from datetime import datetime
from shared.supabase_client import get_supabase
from compliance_agent import build_compliance_agent, SOURCES
from risk_agent import build_risk_agent
from sanctions_agent import build_sanctions_agent


def log_decision(agent: str, action: str, decision: str, output: dict):
    """Hash decision and persist to audit_log."""
    db = get_supabase()
    payload = json.dumps({"agent": agent, "action": action, "decision": decision, "output": output, "ts": datetime.utcnow().isoformat()})
    tx_hash = hashlib.sha256(payload.encode()).hexdigest()[:16]  # placeholder; replace with Solana tx hash
    db.table("audit_log").insert({
        "agent": agent,
        "action": action,
        "decision": decision,
        "output_data": output,
        "solana_tx_hash": tx_hash,
    }).execute()
    return tx_hash


def run_pipeline(entities_to_screen: list[str] | None = None):
    print("=== Lading Logic Agent Pipeline ===")

    # 1. Compliance Agent
    print("\n[1/3] Running Compliance Agent...")
    compliance = build_compliance_agent()
    c_result = compliance.invoke({"sources": SOURCES, "scraped": [], "extracted": [], "saved": False})
    log_decision("Compliance Agent", "policy_extracted", f"Extracted {len(c_result['extracted'])} policies", c_result)
    print(f"  ✓ {len(c_result['extracted'])} policies extracted")

    # 2. Risk Agent
    print("\n[2/3] Running Risk Agent...")
    db = get_supabase()
    corridors = db.table("trade_corridors").select("*").execute().data
    risk = build_risk_agent()
    r_result = risk.invoke({"corridors": corridors, "assessments": []})
    log_decision("Risk Agent", "risk_assessed", f"Assessed {len(r_result['assessments'])} corridors", r_result)
    print(f"  ✓ {len(r_result['assessments'])} corridors assessed")

    # 3. Sanctions Agent
    if entities_to_screen:
        print("\n[3/3] Running Sanctions Agent...")
        sanctions = build_sanctions_agent()
        s_result = sanctions.invoke({"entities": entities_to_screen, "results": []})
        log_decision("Sanctions Agent", "entity_screened", f"Screened {len(s_result['results'])} entities", s_result)
        print(f"  ✓ {len(s_result['results'])} entities screened")

    print("\n=== Pipeline complete ===")


if __name__ == "__main__":
    run_pipeline(entities_to_screen=["Horizon Shipping Ltd", "PT Maju Bersama"])

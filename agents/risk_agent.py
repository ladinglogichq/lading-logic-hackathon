"""
Risk Agent — ingests RDTII scores, applies rule-based logic to generate risk levels,
triggers compliance recommendations for trade corridors.
"""
from typing import TypedDict
from langgraph.graph import StateGraph, END
from shared.supabase_client import get_supabase


class RiskState(TypedDict):
    corridors: list
    assessments: list


def assess_node(state: RiskState) -> RiskState:
    """Apply RDTII-based risk rules to each corridor."""
    assessments = []
    for corridor in state["corridors"]:
        p6 = corridor.get("p6_score", 0)
        p7 = corridor.get("p7_score", 0)
        data_type = corridor.get("data_type", "commercial")

        if p6 >= 0.7 and data_type == "personal":
            risk_level = "HIGH"
            recommendation = "Use Standard Contractual Clauses (SCCs) or obtain explicit user consent."
        elif p6 >= 0.5 or p7 >= 0.6:
            risk_level = "MEDIUM"
            recommendation = "Review transfer mechanisms; consider adequacy assessment."
        else:
            risk_level = "LOW"
            recommendation = "No additional safeguards required. Log rationale for audit."

        assessments.append({
            "corridor_id": corridor["id"],
            "risk_level": risk_level,
            "recommendation": recommendation,
        })
    return {**state, "assessments": assessments}


def save_node(state: RiskState) -> RiskState:
    db = get_supabase()
    for assessment in state["assessments"]:
        db.table("risk_assessments").insert(assessment).execute()
    return state


def build_risk_agent():
    graph = StateGraph(RiskState)
    graph.add_node("assess", assess_node)
    graph.add_node("save", save_node)
    graph.set_entry_point("assess")
    graph.add_edge("assess", "save")
    graph.add_edge("save", END)
    return graph.compile()


if __name__ == "__main__":
    db = get_supabase()
    corridors = db.table("trade_corridors").select("*").execute().data
    agent = build_risk_agent()
    result = agent.invoke({"corridors": corridors, "assessments": []})
    print(f"Assessed {len(result['assessments'])} corridors")

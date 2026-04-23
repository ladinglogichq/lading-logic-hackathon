"""
Sanctions Agent — screens entities against OpenSanctions API.
Prototype: OpenSanctions Direct API. Scale: swap for Motiva or Watchman.
"""
import os
import requests
from typing import TypedDict
from langgraph.graph import StateGraph, END
from shared.supabase_client import get_supabase

OPENSANCTIONS_API = "https://api.opensanctions.org/match/default"


class SanctionsState(TypedDict):
    entities: list[str]
    results: list


def screen_node(state: SanctionsState) -> SanctionsState:
    """Screen each entity against OpenSanctions."""
    api_key = os.environ.get("OPENSANCTIONS_API_KEY", "")
    headers = {"Authorization": f"ApiKey {api_key}"} if api_key else {}
    results = []

    for entity_name in state["entities"]:
        try:
            resp = requests.post(
                OPENSANCTIONS_API,
                json={"queries": {"q": {"schema": "Thing", "properties": {"name": [entity_name]}}}},
                headers=headers,
                timeout=10,
            )
            data = resp.json()
            responses = data.get("responses", {}).get("q", {}).get("results", [])
            match_score = responses[0]["score"] if responses else 0.0
            lists_matched = [r.get("datasets", []) for r in responses[:3]] if responses else []

            results.append({
                "entity_name": entity_name,
                "match_score": match_score,
                "lists_matched": [item for sublist in lists_matched for item in sublist],
                "raw_response": data,
            })
        except Exception as e:
            results.append({"entity_name": entity_name, "match_score": 0.0, "lists_matched": [], "error": str(e)})

    return {**state, "results": results}


def save_node(state: SanctionsState) -> SanctionsState:
    db = get_supabase()
    for result in state["results"]:
        db.table("sanctions_checks").insert({
            "entity_name": result["entity_name"],
            "match_score": result["match_score"],
            "lists_matched": result["lists_matched"],
            "raw_response": result.get("raw_response"),
        }).execute()
    return state


def build_sanctions_agent():
    graph = StateGraph(SanctionsState)
    graph.add_node("screen", screen_node)
    graph.add_node("save", save_node)
    graph.set_entry_point("screen")
    graph.add_edge("screen", "save")
    graph.add_edge("save", END)
    return graph.compile()


if __name__ == "__main__":
    agent = build_sanctions_agent()
    result = agent.invoke({"entities": ["Horizon Shipping Ltd", "PT Maju Bersama"], "results": []})
    for r in result["results"]:
        print(f"{r['entity_name']}: score={r['match_score']:.2f}, lists={r['lists_matched']}")

"""
Compliance Agent — scrapes official portals, extracts structured compliance objects via LLM.
Tracks Pillar 6 (cross-border data policies) and Pillar 7 (domestic data protection).
"""
import json
from typing import TypedDict
from langgraph.graph import StateGraph, END
from langchain_openai import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from shared.supabase_client import get_supabase

SOURCES = [
    {"jurisdiction": "Indonesia", "url": "https://jdih.kominfo.go.id", "pillar": "Pillar 6"},
    {"jurisdiction": "Singapore", "url": "https://www.pdpc.gov.sg/news-and-events", "pillar": "Pillar 6"},
    {"jurisdiction": "Hong Kong", "url": "https://www.elegislation.gov.hk", "pillar": "Pillar 6"},
]

EXTRACTION_PROMPT = ChatPromptTemplate.from_messages([
    ("system", "You are a legal compliance analyst. Extract structured compliance data from regulatory text."),
    ("human", """Extract compliance information from this regulatory text and return valid JSON only.

Text: {text}
Jurisdiction: {jurisdiction}
Pillar: {pillar}

Return JSON with these fields:
- jurisdiction, pillar, effective_date, affected_data_type (array),
- transfer_restriction, transfer_mechanisms_allowed (array),
- localization_requirement (bool), consent_required (bool), penalty, source_url"""),
])


class ComplianceState(TypedDict):
    sources: list
    scraped: list
    extracted: list
    saved: bool


def scrape_node(state: ComplianceState) -> ComplianceState:
    """Scrape regulatory sources. Replace with real scraping logic."""
    import requests
    from bs4 import BeautifulSoup

    scraped = []
    for source in state["sources"]:
        try:
            resp = requests.get(source["url"], timeout=10)
            soup = BeautifulSoup(resp.text, "html.parser")
            text = " ".join(p.get_text() for p in soup.find_all("p")[:20])
            scraped.append({**source, "text": text[:3000]})
        except Exception as e:
            scraped.append({**source, "text": "", "error": str(e)})
    return {**state, "scraped": scraped}


def extract_node(state: ComplianceState) -> ComplianceState:
    """Use LLM to extract structured compliance objects."""
    llm = ChatOpenAI(model="gpt-4o", temperature=0)
    chain = EXTRACTION_PROMPT | llm

    extracted = []
    for item in state["scraped"]:
        if not item.get("text"):
            continue
        try:
            result = chain.invoke({"text": item["text"], "jurisdiction": item["jurisdiction"], "pillar": item["pillar"]})
            data = json.loads(result.content)
            extracted.append(data)
        except Exception:
            pass
    return {**state, "extracted": extracted}


def save_node(state: ComplianceState) -> ComplianceState:
    """Persist extracted policies to Supabase."""
    db = get_supabase()
    for policy in state["extracted"]:
        db.table("compliance_policies").upsert(policy).execute()
    return {**state, "saved": True}


def build_compliance_agent():
    graph = StateGraph(ComplianceState)
    graph.add_node("scrape", scrape_node)
    graph.add_node("extract", extract_node)
    graph.add_node("save", save_node)
    graph.set_entry_point("scrape")
    graph.add_edge("scrape", "extract")
    graph.add_edge("extract", "save")
    graph.add_edge("save", END)
    return graph.compile()


if __name__ == "__main__":
    agent = build_compliance_agent()
    result = agent.invoke({"sources": SOURCES, "scraped": [], "extracted": [], "saved": False})
    print(f"Extracted {len(result['extracted'])} policies")

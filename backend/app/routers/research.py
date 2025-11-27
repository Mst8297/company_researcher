from fastapi import APIRouter,HTTPException
from app.services.wikipedia import get_wikipedia_page_summary
from app.services.openai_client import compose_short_description

router = APIRouter()


@router.get("/research/{company_name}")
async def research_company(company_name: str):
    wiki_result = get_wikipedia_page_summary(company_name)

    if not wiki_result["found"]:
        raise HTTPException(
            status_code=404,
            detail="No Wikipedia page found for this name."
        )

    categories = [c.lower() for c in wiki_result["categories"]]

    COMPANY_KEYWORDS = [
        "companies",
        "company",
        "technology companies",
        "software companies",
        "manufacturing companies",
        "multinational companies",
        "corporations"
    ]

    is_company = any(
        any(keyword in cat for keyword in COMPANY_KEYWORDS)
        for cat in categories
    )

    if not is_company:
        raise HTTPException(
            status_code=400,
            detail="The Wikipedia page exists but does not describe a company."
        )
    
    openai_result = compose_short_description(company_name, wiki_result["summary"])
    return {
        "company": wiki_result["title"],
        "summary": wiki_result["summary"],
        "openai_response": openai_result,
        "categories": wiki_result["categories"]
    }



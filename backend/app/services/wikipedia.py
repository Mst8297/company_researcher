import wikipediaapi

wiki_wiki = wikipediaapi.Wikipedia('CompanyResearcher', 'en', extract_format=wikipediaapi.ExtractFormat.WIKI)

def get_wikipedia_page_summary(company_name: str) -> str:
    page = wiki_wiki.page(company_name)
    if not page.exists():
        return {
            "found": False,
            "title": None,
            "summary": None,
            "categories": []
        }

    # Convert categories from dict → list of names
    categories = [cat for cat in page.categories.keys()]

    return {
        "found": True,
        "title": page.title,
        "summary": page.summary,
        "categories": categories
    }
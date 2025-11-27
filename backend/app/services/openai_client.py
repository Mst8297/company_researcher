import openai
from app import config

def compose_short_description(company: str, wiki_text: str) -> str:
    prompt = f"Write a short description for the company '{company}' based on the following context: '{wiki_text}'"

    response = openai.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": prompt}
        ],
        max_tokens=400,
    )
    return response.choices[0].message.content

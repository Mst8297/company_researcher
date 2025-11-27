from pydantic import BaseModel

class ResearchResponse(BaseModel):
    company_name: str
    summery : str



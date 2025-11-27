from dotenv import load_dotenv
import os
from pathlib import Path

project_root = Path(__file__).resolve().parent.parent
env_path = project_root / '.env'

load_dotenv(dotenv_path=env_path)
openai_api_key = os.getenv("OPENAI_API_KEY")

if not openai_api_key:
    raise RuntimeError(f"OPENAI_API_KEY not found. Checked: {env_path}")

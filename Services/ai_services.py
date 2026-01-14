import os
import re
import json
import base64
from google.genai import Client
from dotenv import load_dotenv

load_dotenv()
client = Client(api_key=os.getenv("GEMINI_API_KEY"))



# -----------------------------
# Helpers
# -----------------------------
def strip_markdown_fences(code: str) -> str:
    """Remove Markdown fences from AI output"""
    code = re.sub(r"^```[a-zA-Z]*", "", code.strip())
    code = re.sub(r"```$", "", code.strip())
    return code.strip()

def extract_json(text: str):
    """Extract JSON object from AI output"""
    start = text.find("{")
    if start == -1:
        raise Exception("No JSON object found in AI output")

    stack = 0
    for i in range(start, len(text)):
        if text[i] == "{":
            stack += 1
        elif text[i] == "}":
            stack -= 1
            if stack == 0:
                try:
                    return json.loads(text[start:i+1])
                except Exception as e:
                    raise Exception(f"Failed to parse JSON: {str(e)}")
    raise Exception("Incomplete JSON object")

def reject_encoded_output(code: str):
    if re.search(r"\b[a-zA-Z0-9+/]{8,}={0,2}\b", code):
        raise Exception("Encoded / Base64-like content detected")

def sanitize_jsx(code: str) -> str:
    # Normalize encoding
    code = code.encode("utf-8", "ignore").decode("utf-8").strip()

    # Must contain export
    if "export default function" not in code:
        raise Exception("No export default function found")

    # Trim junk BEFORE first import/export
    match = re.search(r"(import\s.+?;\s*)*export default function", code, re.S)
    if not match:
        raise Exception("Invalid JSX structure")

    code = code[match.start():]

    # Trim junk AFTER last }
    last = code.rfind("}")
    if last == -1:
        raise Exception("Missing closing brace")

    return code[:last + 1].strip()


def validate_jsx(name, code):
    if not code.startswith("export default function"):
        raise Exception(f"{name} invalid start")
    if not code.rstrip().endswith("}"):
        raise Exception(f"{name} invalid end")

# -----------------------------
# Main function
# -----------------------------
def generate_code(layout: dict, framework: str):
    if framework != "react":
        raise ValueError("Only React multi-page is supported right now")

    prompt = """
You are a compiler that outputs ONLY valid React JSX files.

FAIL CONDITIONS (ANY = INVALID):
- Any character before `export`
- Any text outside JSX
- Markdown, titles, explanations
- Quoted JSX strings
- HTML-only syntax
- Invalid JavaScript

ABSOLUTE FILE RULES:
1. File MUST start at column 1 with:
   export default function ComponentName() {

2. File MUST end with:
   }

3. JSX MUST be wrapped in ONE root <div>

4. Use:
   - className (NOT class)
   - camelCase props
   - Valid JSX only

5. NO:
   - console.log
   - comments
   - imports unless required
   - React.FC
   - arrow functions

6. Every page must compile independently

ABSOLUTE BAN:
- Do NOT Base64 encode
- Do NOT hex encode
- Do NOT escape
- Do NOT compress
- Output RAW JSX ONLY

CRITICAL OUTPUT RULES:
- Output RAW UTF-8 TEXT ONLY
- NEVER Base64 encode any file
- NEVER transform or encode text
- JSX must be human-readable

ALLOWED:
- import React from "react";
- other imports ONLY if required

ABSOLUTE BAN:
- Do NOT Base64 encode any part of the output
- Do NOT encode words, lines, or files
- Do NOT obfuscate JavaScript
- Output plain human-readable JSX only

OUTPUT FORMAT (JSON ON- No quotes around JSX
LY — NO EXTRA TEXT):
{
  "App.jsx": "VALID JSX FILE",
  "pages": {
    "Home.jsx": "VALID JSX FILE",
    "About.jsx": "VALID JSX FILE"
  }
}

CRITICAL:
- FIRST character of every file = 'e'
- LAST character of every file = '}'
- No newline before export
- No quotes around JSX
- End response with __END_JSON__

INPUT LAYOUT:
{layout}
"""

    for attempt in range(3):  # retry 3 times
        response = client.models.generate_content(
            model="gemini-2.5-flash-lite",
            contents=prompt
        )

        raw = response.text
        cleaned = strip_markdown_fences(raw)

        # Save raw AI output for debugging
        os.makedirs("logs", exist_ok=True)
        with open(f"logs/ai_raw_output_attempt_{attempt+1}.txt", "w", encoding="utf-8") as f:
            f.write(cleaned)

        try:
            output_json = extract_json(cleaned)

# ---- App.jsx ----
            reject_encoded_output(output_json["App.jsx"])
            output_json["App.jsx"] = sanitize_jsx(output_json["App.jsx"])
            validate_jsx("App.jsx", output_json["App.jsx"])

            # ---- Pages ----
            for page in output_json["pages"]:
                reject_encoded_output(output_json["pages"][page])
                output_json["pages"][page] = sanitize_jsx(
                    output_json["pages"][page]
                )
                validate_jsx(page, output_json["pages"][page])



            return output_json
            # Verify keys
            if "App.jsx" not in output_json or "pages" not in output_json:
                raise Exception("Missing required keys in AI output")
            return output_json
        except Exception as e:
            last_error = e
            continue

    raise Exception(f"AI output invalid or truncated after retries. Last error: {last_error}")

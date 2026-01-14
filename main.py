from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from models import ConvertRequest
from Services.figma_service import get_figma_file
from Services.layout_parser import parse_figma_layout
from Services.ai_services import generate_code
from storedb import save_figma_file, get_cached_figma
import os
import shutil
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for dev, "*" is fine. For production, use your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# Helpers
# -----------------------------
def write_file(file_path: str, content: str):
    os.makedirs(os.path.dirname(file_path), exist_ok=True)
    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content)


# -----------------------------
# Endpoints
# -----------------------------
@app.get("/")
def root():
    return {"message": "welcome to figma to code"}


@app.post("/convert")
def convert_design(req: ConvertRequest):
    try:
        figma_url = str(req.figma_url)

        # ---------- 1. Check cache ----------
        cached = get_cached_figma(figma_url, req.framework)
        if cached:
            code = cached["code"]
            layout = cached.get("layout")
        else:
            # ---------- 2. Fetch and parse Figma ----------
            figma_json = get_figma_file(figma_url)
            layout = parse_figma_layout(figma_json)
            code = generate_code(layout, req.framework)

            # ---------- 3. Save to MongoDB ----------
            save_figma_file(
                figma_url=figma_url,
                figma_json=figma_json,
                layout=layout,
                code=code,
                framework=req.framework
            )

            if req.framework == "react" and not isinstance(code, dict):
                raise HTTPException(
                    status_code=500,
                    detail=f"React code must be dict, got {type(code)}"
                )

        # ---------- 4. Return downloadable file ----------
        if req.framework == "html-tailwind":
            file_path = "index.html"
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(code)
            return FileResponse(
                path=file_path,
                media_type="text/html",
                filename="index.html"
            )

        elif req.framework == "react":
            ROOT_DIR = "react_app"
            SRC_DIR = f"{ROOT_DIR}/src"

            os.makedirs(f"{SRC_DIR}/pages", exist_ok=True)

            # Write App.jsx
            write_file(f"{SRC_DIR}/App.jsx", code["App.jsx"])

            # Write pages
            for filename, content in code["pages"].items():
                write_file(f"{SRC_DIR}/pages/{filename}", content)

            # Zip the app
            shutil.make_archive("react_app", "zip", ROOT_DIR)

            return FileResponse(
                path="react_app.zip",
                media_type="application/zip",
                filename="react_app.zip"
            )


        return {"status": "success"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

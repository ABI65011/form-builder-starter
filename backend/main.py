from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
from pydantic import BaseModel
import json, pathlib
app = FastAPI(title="Form-Builder API")
---------- simple in-memory store ----------
forms_db: dict[str, dict] = {}
---------- static react build ----------
build_dir = pathlib.Path(file).parent / "static"
if build_dir.exists():
app.mount("/", StaticFiles(directory=build_dir, html=True), name="static")
---------- API ----------
class FormModel(BaseModel):
id: str
title: str
schema: dict
@app.post("/api/forms")
def save_form(form: FormModel):
forms_db[form.id] = form.dict()
return {"ok": True}
@app.get("/api/forms/{form_id}")
def load_form(form_id: str):
form = forms_db.get(form_id)
if not form:
return JSONResponse(status_code=404, content={"error": "not found"})
return form
@app.post("/api/submit")
async def submit(req: Request):
data = await req.json()
print("received answers:", data)  # TODO: store in DB
return {"ok": True}

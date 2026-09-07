from fastapi import FastAPI

from app.routes.project import router as project_router
# from app.routes.api 
from app.routes.m3 import router as m3_router

app=FastAPI(
    title="Multi-Agent API Integration & Validation Platform",
    version="1.0.0"
)

app.include_router(project_router)
app.include_router(m3_router)


@app.get("/")
def root():
    return {"message":"Multi-Agent API Platform Backend Running"}
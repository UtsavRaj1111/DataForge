from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import upload, clean, summary, chart

from app.routes import upload, clean, summary
from app.routes import dashboard

app = FastAPI(title="Data Analytics Backend")


# ✅ CORS (important for frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Routes
app.include_router(upload.router, prefix="/upload", tags=["Upload"])
app.include_router(clean.router, prefix="/clean", tags=["Cleaning"])
app.include_router(summary.router, prefix="/summary", tags=["Summary"])
app.include_router(chart.router, prefix="/chart", tags=["Chart"])
app.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])


# ✅ Health check
@app.get("/")
def health():
    return {"status": "Backend running"}
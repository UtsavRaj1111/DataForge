from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any

from app.storage.dashboard_store import save_dashboard, get_dashboard

router = APIRouter()


class DashboardRequest(BaseModel):
    sheets: List[Dict[str, Any]]


@router.post("/save")
def save(req: DashboardRequest):
    dashboard_id = save_dashboard(req.sheets)

    return {
        "dashboard_id": dashboard_id
    }


@router.get("/{dashboard_id}")
def load(dashboard_id: str):
    dashboard = get_dashboard(dashboard_id)

    if not dashboard:
        raise HTTPException(status_code=404, detail="Dashboard not found")

    return dashboard
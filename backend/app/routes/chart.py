from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.storage.data_store import get_dataframe
from app.services.chart_services import generate_bar_chart, generate_line_chart

router = APIRouter()


class ChartRequest(BaseModel):
    dataset_id: str
    x_column: str
    y_column: str


@router.post("/bar")
def bar_chart(req: ChartRequest):
    df = get_dataframe(req.dataset_id)

    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    if req.x_column not in df.columns or req.y_column not in df.columns:
        raise HTTPException(status_code=400, detail="Invalid columns")

    result = generate_bar_chart(df, req.x_column, req.y_column)

    return result


@router.post("/line")
def line_chart(req: ChartRequest):
    df = get_dataframe(req.dataset_id)

    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    if req.x_column not in df.columns or req.y_column not in df.columns:
        raise HTTPException(status_code=400, detail="Invalid columns")

    result = generate_line_chart(df, req.x_column, req.y_column)

    return result
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.storage.data_store import get_dataframe, update_dataframe
from app.services.cleaning import (
    remove_nulls,
    fill_nulls,
    remove_duplicates,
    drop_column,
    rename_column
)

router = APIRouter()


class DatasetRequest(BaseModel):
    dataset_id: str
    column: str | None = None
    new_name: str | None = None
    value: float | None = None


@router.post("/remove-null")
def remove_null(req: DatasetRequest):
    df = get_dataframe(req.dataset_id)
    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    df = remove_nulls(df)
    update_dataframe(req.dataset_id, df)

    return {"message": "Null values removed"}


@router.post("/fill-null")
def fill_null(req: DatasetRequest):
    df = get_dataframe(req.dataset_id)
    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    df = fill_nulls(df, req.column, req.value)
    update_dataframe(req.dataset_id, df)

    return {"message": "Null values filled"}


@router.post("/remove-duplicates")
def remove_dupes(req: DatasetRequest):
    df = get_dataframe(req.dataset_id)
    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    df = remove_duplicates(df)
    update_dataframe(req.dataset_id, df)

    return {"message": "Duplicates removed"}


@router.post("/drop-column")
def drop_col(req: DatasetRequest):
    df = get_dataframe(req.dataset_id)
    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    df = drop_column(df, req.column)
    update_dataframe(req.dataset_id, df)

    return {"message": "Column dropped"}


@router.post("/rename-column")
def rename_col(req: DatasetRequest):
    df = get_dataframe(req.dataset_id)
    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    df = rename_column(df, req.column, req.new_name)
    update_dataframe(req.dataset_id, df)

    return {"message": "Column renamed"}
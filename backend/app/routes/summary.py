from fastapi import APIRouter, HTTPException
from app.storage.data_store import get_dataframe

router = APIRouter()


@router.get("/{dataset_id}")
def get_summary(dataset_id: str):
    df = get_dataframe(dataset_id)

    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    return {
        "columns": df.columns.tolist(),
        "shape": df.shape,
        "null_counts": df.isnull().sum().to_dict(),
        "dtypes": df.dtypes.astype(str).to_dict()
    }
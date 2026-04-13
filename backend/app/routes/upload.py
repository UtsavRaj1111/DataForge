from fastapi import APIRouter, UploadFile, File, HTTPException
import logging

from app.services.data_loader import load_csv
from app.storage.data_store import save_dataframe, get_dataframe

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/")
async def upload_file(file: UploadFile = File(...)):
    # ✅ Validate filename
    if not file.filename or not file.filename.lower().endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files allowed")

    # ✅ Validate type
    if file.content_type not in [
    "text/csv",
    "application/vnd.ms-excel",
    "application/octet-stream"
]:
     raise HTTPException(status_code=400, detail="Invalid file type")
        
         

    try:
        df = load_csv(file)

        dataset_id = save_dataframe(df)

        return {
            "dataset_id": dataset_id,
            "columns": df.columns.tolist(),
            "preview": df.head(20).to_dict(orient="records")
        }

    except Exception as e:
        logger.error(f"Upload failed: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{dataset_id}")
def get_data(dataset_id: str):
    df = get_dataframe(dataset_id)

    if df is None:
        raise HTTPException(status_code=404, detail="Dataset not found")

    return {
        "columns": df.columns.tolist(),
        "data": df.head(1000).to_dict(orient="records")
    }
# This stores datasets in memory (Phase 1)

from typing import Dict
import pandas as pd
import uuid

data_store: Dict[str, pd.DataFrame] = {}

def save_dataframe(df: pd.DataFrame) -> str:
    dataset_id = str(uuid.uuid4())
    data_store[dataset_id] = df
    return dataset_id

def get_dataframe(dataset_id: str) -> pd.DataFrame:
    return data_store.get(dataset_id)

def update_dataframe(dataset_id: str, df: pd.DataFrame):
    data_store[dataset_id] = df
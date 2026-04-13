import pandas as pd
from fastapi import UploadFile

def load_csv(file: UploadFile) -> pd.DataFrame:
    try:
        # Try normal read
        df = pd.read_csv(file.file)
        return df

    except Exception:
        file.file.seek(0)

        try:
            # Try different encoding
            df = pd.read_csv(file.file, encoding="latin1")
            return df

        except Exception:
            file.file.seek(0)

            # Try different separator
            df = pd.read_csv(file.file, sep=";")
            return df
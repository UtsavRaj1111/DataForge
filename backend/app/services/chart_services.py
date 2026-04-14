import pandas as pd


def generate_bar_chart(df: pd.DataFrame, x_col: str, y_col: str):
    try:
        grouped = df.groupby(x_col)[y_col].sum().reset_index()

        return {
            "labels": grouped[x_col].astype(str).tolist(),
            "values": grouped[y_col].tolist()
        }

    except Exception:
        return {
            "labels": [],
            "values": []
        }


def generate_line_chart(df: pd.DataFrame, x_col: str, y_col: str):
    try:
        sorted_df = df.sort_values(by=x_col)

        return {
            "labels": sorted_df[x_col].astype(str).tolist(),
            "values": sorted_df[y_col].tolist()
        }

    except Exception:
        return {
            "labels": [],
            "values": []
        }
import pandas as pd


def remove_nulls(df: pd.DataFrame) -> pd.DataFrame:
    return df.dropna()


def fill_nulls(df: pd.DataFrame, column: str, value) -> pd.DataFrame:
    if column and column in df.columns:
        df[column] = df[column].fillna(value)
    return df


def remove_duplicates(df: pd.DataFrame) -> pd.DataFrame:
    return df.drop_duplicates()


def drop_column(df: pd.DataFrame, column: str) -> pd.DataFrame:
    if column in df.columns:
        return df.drop(columns=[column])
    return df


def rename_column(df: pd.DataFrame, old_name: str, new_name: str) -> pd.DataFrame:
    if old_name in df.columns and new_name:
        return df.rename(columns={old_name: new_name})
    return df
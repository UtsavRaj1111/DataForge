def get_summary(df):
    return {
        "columns": list(df.columns),
        "shape": df.shape,
        "null_counts": df.isnull().sum().to_dict()
    }
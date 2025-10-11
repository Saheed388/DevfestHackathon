import pandas as pd
import numpy as np

def clean_and_transform_health_data(df: pd.DataFrame) -> pd.DataFrame:
    # Define numeric columns and their desired types
    int_columns = [
        'beds', 'doctors', 'pharmacists', 'pharmacy_technicians', 'dentist',
        'Dental_Technicians', 'nurses', 'midwifes', 'nurse_midwife',
        'Lab_Technicians', 'Health_Records/HIM_Officers', 'community_health_officer',
        'Health_extension_worker', 'J_comm_health_worker', 'enviromental_health_worker',
        'health_attendance_assist', 'lab_scientists'
    ]
    float_columns = ['Longitude', 'latitude']

    # Clean integer columns
    for col in int_columns:
        if col in df.columns:
            df[col] = (
                df[col]
                .replace(' ', '0')
                .apply(lambda x: pd.to_numeric(x, errors='coerce'))
                .astype('Int32')
                .fillna(0)
            )

    # Clean float columns
    for col in float_columns:
        if col in df.columns:
            df[col] = (
                df[col]
                .replace(' ', '0')
                .apply(lambda x: pd.to_numeric(x, errors='coerce'))
                .astype(float)
                .fillna(0.0)
            )

    # Export cleaned data
    df.to_csv("real_health_datas.csv", index=False)

    print("✅ Transformation completed and saved as 'real_health_datas.csv'")
    return df


# Example usage
n_health_data = clean_and_transform_health_data(n_health_data)

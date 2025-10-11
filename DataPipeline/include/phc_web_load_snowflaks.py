def load_to_snowflake(csv_path, snowflake_conn_id='snowflakes_con'):
    
    import logging
    import pandas as pd
    import os
    from airflow.providers.snowflake.hooks.snowflake import SnowflakeHook
    from airflow.models import Connection

    logger = logging.getLogger(__name__)

    if not isinstance(snowflake_conn_id, str):
        raise ValueError(f"snowflake_conn_id must be a string, got {type(snowflake_conn_id)}: {snowflake_conn_id}")

    # Validate file path
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f" Csv file not found: {csv_path}")

    # Read transformed data
    print(f" Reading transformed CSV file: {csv_path}")
    df = pd.read_csv(csv_path)

    # Initialize SnowflakeHook
    hook = SnowflakeHook(snowflake_conn_id=snowflake_conn_id)

    # Retrieve connection parameters for context/logging
    conn = Connection.get_connection_from_secrets(snowflake_conn_id)
    conn_params = conn.extra_dejson
    database = conn_params.get("database", conn.schema or "HEALTH_DATA")
    schema = conn_params.get("schema", "PUBLIC")
    table_name = f"{database}.{schema}.N_HEALTH_DATA"

    try:
        conn = hook.get_conn()
        cursor = conn.cursor()

        logger.info(f" Connected to Snowflake: {database}.{schema}")

        # Create table dynamically based on DataFrame columns
        create_table_query = f"""
        CREATE TABLE IF NOT EXISTS {table_name} (
            {', '.join([f'"{col}" STRING' for col in df.columns])}
        )
        """
        cursor.execute(create_table_query)
        logger.info(f"Table {table_name} created or verified.")

        # Write data in batches using PUT + COPY or INSERT
        temp_csv = "temp_upload.csv"
        df.to_csv(temp_csv, index=False)

        stage_name = "TEMP_HEALTH_STAGE"
        logger.info(f" Creating temporary stage: {stage_name}")
        cursor.execute(f"CREATE OR REPLACE TEMPORARY STAGE {stage_name}")

        logger.info(f" Uploading CSV to Snowflake stage...")
        cursor.execute(f"PUT file://{os.path.abspath(temp_csv)} @{stage_name} AUTO_COMPRESS=TRUE")

        logger.info(f"Copying data from stage to {table_name}")
        copy_query = f"""
        COPY INTO {table_name}
        FROM @{stage_name}
        FILE_FORMAT = (TYPE = CSV FIELD_OPTIONALLY_ENCLOSED_BY='"' SKIP_HEADER=1)
        MATCH_BY_COLUMN_NAME = CASE_INSENSITIVE
        """
        cursor.execute(copy_query)

        # Verify the load
        cursor.execute(f"SELECT COUNT(*) FROM {table_name}")
        row_count = cursor.fetchone()[0]
        print(f" Successfully loaded {row_count} rows into {table_name}")

        # Clean up
        cursor.execute(f"DROP STAGE {stage_name}")
        cursor.close()
        conn.close()

        os.remove(temp_csv)
        print("Temporary files cleaned up")

    except Exception as e:
        logger.error(f" Error loading to Snowflake: {str(e)}", exc_info=True)
        raise

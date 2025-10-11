from datetime import timedelta, datetime
import pendulum
from airflow import DAG
from airflow.operators.python import PythonOperator
import os
import sys
import logging
from dotenv import load_dotenv
from include.dbt_trigger import trigger_dbt_job

# --------------------------
# Logging setup
# --------------------------
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S',
    handlers=[logging.StreamHandler()]
)
logger = logging.getLogger(__name__)

# --------------------------
# __________________Environment and paths_________________________________
# --------------------------
load_dotenv()
include_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'include'))
sys.path.append(include_path)
logger.info(f"Added include path: {include_path}")

# --------------------------
# ________________________________Python callables___________________
# --------------------------

def run_extract(**context):
    try:
        import phc_web_scraper as scraper
        logger.info("Starting PHC web scraping...")
        data_path = scraper.extract_phc_data()
        logger.info(f"Scraping completed.  saved to: {data_path}")
        return data_path
    except Exception as e:
        logger.error(f" Error during extraction: {str(e)}")
        raise

def run_transform(**context):
    try:
        import phc_web_transformation as transformer
        logger.info("Starting PHC data transformation...")
        raw_data_path = context['task_instance'].xcom_pull(task_ids='extract_phc_data')
        transformed_csv = transformer.clean_and_transform(raw_data_path)
        logger.info(f" Transformation completed. Cleaned CSV: {transformed_csv}")
        return transformed_csv
    except Exception as e:
        logger.error(f" Error during transformation: {str(e)}")
        raise

def run_load(**context):
    try:
        import phc_web_load_snowflaks as loader
        logger.info(" Loading transformed data to Snowflake...")
        csv_path = context['task_instance'].xcom_pull(task_ids='transform_phc_data')
        loader.load_to_snowflake(csv_path, snowflake_conn_id='snowflakes_con')
        logger.info(" Data successfully loaded to Snowflake.")
    except Exception as e:
        logger.error(f" Error during Snowflake load: {str(e)}")
        raise

def run_notify_dag_start(**context):
    try:
        from notifications import notify_dag_start
        notify_dag_start()
        logger.info(" DAG start notification sent.")
    except ImportError:
        logger.warning(" notifications.py not found — skipping DAG start notification.")

def run_notify_dag_complete(**context):
    try:
        from notifications import notify_dag_complete
        notify_dag_complete(context)
        logger.info(" DAG completion notification sent.")
    except ImportError:
        logger.warning(" notifications.py not found — skipping DAG completion notification.")

def notify_failure(context):
    try:
        from notifications import notify_task_failure
        notify_task_failure(context)
    except ImportError:
        logger.warning("notifications.py not found — skipping failure notification.")

def notify_success(context):
    try:
        from notifications import notify_task_success
        notify_task_success(context)
    except ImportError:
        logger.warning(" notifications.py not found — skipping success notification.")

# --------------------------
# Default DAG arguments
# --------------------------
default_args = {
    'owner': 'airflow',
    'retries': 2,
    'retry_delay': timedelta(minutes=5),
    'on_failure_callback': notify_failure,
    'on_success_callback': notify_success,
}

# --------------------------
# Define DAG
# --------------------------
with DAG(
    dag_id='phc_web_etl_dag',
    default_args=default_args,
    description='ETL pipeline for PHC healthcare data',
    schedule='0 6 * * *',  # Runs every day at 6 AM
    start_date=datetime(2025, 10, 10),
    catchup=False,
    tags=['phc', 'healthcare', 'snowflake', 'etl'],
    max_active_runs=1,
) as dag:



    notify_start = PythonOperator(
        task_id='notify_dag_start',
        python_callable=run_notify_dag_start
    )

    extract_task = PythonOperator(
        task_id='extract_phc_data',
        python_callable=run_extract
    )

    transform_task = PythonOperator(
        task_id='transform_phc_data',
        python_callable=run_transform
    )

    load_task = PythonOperator(
        task_id='load_to_snowflake',
        python_callable=run_load
    )

    

    notify_end = PythonOperator(
        task_id='notify_dag_complete',
        python_callable=run_notify_dag_complete
    )

    # --------------------------
    # DAG Dependency Flow
    # --------------------------
    notify_start >> extract_task >> transform_task >> load_task >> trigger_dbt >> notify_end

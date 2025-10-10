# from airflow import DAG
# from airflow.operators.bash import BashOperator
# from datetime import datetime, timedelta

# default_args = {
#     'owner': 'airflow',
#     'email': ['saheedjimoh338@gmail.com'],
#     'email_on_failure': True,
#     'email_on_retry': True,
#     'retries': 1,
#     'retry_delay': timedelta(minutes=1),
# }

# with DAG(
#     dag_id='test_email_notification_dag',
#     default_args=default_args,
#     start_date=datetime(2023, 1, 1),
#     schedule_interval=None,  # Trigger manually
#     catchup=False,
#     tags=['test']
# ) as dag:

#     test_fail = BashOperator(
#         task_id='fail_task',
#         bash_command='shs',  # This will fail and trigger the email
#     )

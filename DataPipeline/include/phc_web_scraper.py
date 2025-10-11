import time
import logging
import pandas as pd
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By

def scrape_health_facilities(**kwargs):
    """
    Scrapes Nigeria's Ministry of Health facility data from the HFR portal.
    Saves data incrementally to a CSV file.
    Designed to be used inside an Airflow DAG as a PythonOperator.
    """
    logging.info(" Starting Selenium web scraping job...")

    # Setup WebDriver (ensure ChromeDriver is installed and in path)
    service = Service(r"C:\webdrivers\chromedriver.exe")  # adjust if needed
    driver = webdriver.Chrome(service=service)
    driver.get('https://www.hfr.health.gov.ng/facilities/hospitals-list/')
    driver.maximize_window()
    time.sleep(3)

    start_page = 1
    end_page = 2100
    output_file = 'N_ministry_of_health_dataset_updated.csv'

    with open(output_file, 'a', newline="", encoding='utf-8') as dataset:
        for page in range(start_page, end_page + 1):
            logging.info(f" Scraping page {page}...")

            for i in range(1, 21):
                try:
                    info = driver.find_element(By.XPATH, f'//*[@id="hosp"]/tbody/tr[{i}]/td[9]/a/button')
                    info.click()
                    time.sleep(1)

                    # Extract attributes safely
                    def get_attr(attr):
                        try:
                            return info.get_attribute(attr) or ""
                        except:
                            return ""

                    # Gather all attributes
                    fields = [
                        get_attr("data-id"),
                        get_attr("data-unique_id"),
                        get_attr("data-state"),
                        get_attr("data-lga"),
                        get_attr("data-facility_name"),
                        get_attr("data-ward"),
                        get_attr("data-ownership"),
                        get_attr("data-operational_hours"),
                        get_attr("data-facility_level"),
                        get_attr("data-longitude"),
                        get_attr("data-latitude"),
                        get_attr("data-operation_status"),
                        get_attr("data-registration_status"),
                        get_attr("data-license_status"),
                        get_attr("data-doctors"),
                        get_attr("data-pharmacists"),
                        get_attr("data-dentist"),
                        get_attr("data-pharmacy_technicians"),
                        get_attr("data-nurses"),
                        get_attr("data-lab_scientists"),
                        get_attr("data-midwifes"),
                        get_attr("data-nurse_midwife"),
                        get_attr("data-beds"),
                        get_attr("data-physical_location"),
                        get_attr("data-facility_level_option"),
                        get_attr("data-jun_community_extension_worker"),
                        get_attr("data-dental_technicians"),
                        get_attr("data-community_health_officer"),
                        get_attr("data-community_extension_workers"),
                        get_attr("data-env_health_officers"),
                        get_attr("data-him_officers"),
                        get_attr("data-attendants"),
                        get_attr("data-start_date"),
                    ]

                    dataset.write(";".join(fields) + "\n")

                    # Close popup
                    close = driver.find_element(By.XPATH, '//*[@id="view_details"]/div/div/div[2]/div[2]/button')
                    close.click()
                    time.sleep(1)

                except Exception as e:
                    logging.warning(f" Skipped row {i} due to error: {e}")
                    continue

            # Go to next page
            try:
                next_btn = driver.find_element(By.LINK_TEXT, "›")
                next_btn.click()
                time.sleep(2)
            except Exception:
                logging.info(" No more pages available. Exiting loop.")
                break

    driver.quit()
    logging.info(f" Scraping completed. Data saved to {output_file}")

FROM apache/airflow:2.9.0

USER root
RUN apt-get update && apt-get install -y \
    wget gnupg unzip curl \
    libnss3 libatk-bridge2.0-0 libxss1 libasound2 \
    libxshmfence1 libgtk-3-0 libdrm2 libgbm1 \
    libxcomposite1 libxdamage1 libxrandr2 \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Switch to airflow before installing Python dependencies
USER airflow

# Copy and install Python requirements
COPY requirements.txt /tmp/requirements.txt
RUN pip install --no-cache-dir -r /tmp/requirements.txt

# Install Playwright and its browser (still as airflow user)
# Install dependencies
RUN apt-get update && apt-get install -y \
    wget \
    unzip \
    chromium \
    chromium-driver \
    && rm -rf /var/lib/apt/lists/*

# Install Selenium
RUN pip install --no-cache-dir selenium


# Copy your project include files
COPY --chown=airflow:root include/ /opt/airflow/include/

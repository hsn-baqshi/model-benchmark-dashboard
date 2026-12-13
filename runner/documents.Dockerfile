FROM python:3.13-slim
RUN pip install --no-cache-dir reportlab==5.1.3 python-docx==1.2.0 openpyxl==3.1.5 xlsxwriter==3.3.6
WORKDIR /work
USER 65534

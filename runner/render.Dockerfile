FROM bench-docs
USER root
RUN apt-get update && apt-get install -y --no-install-recommends libreoffice-writer libreoffice-calc fonts-liberation && rm -rf /var/lib/apt/lists/*
USER 65534

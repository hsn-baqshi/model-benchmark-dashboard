# Minimal isolated environment for running a coding agent.
# Build:  docker build -t bench-agent ./runner
# Run:    ./runner/run-model.ps1 ... -Docker -Image bench-agent -Command "..."
FROM node:22-bookworm

RUN apt-get update \
 && apt-get install -y --no-install-recommends git ripgrep jq ca-certificates curl \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /work

# The container mounts only /work. No network is attached at run time.
# Install your agent CLI into the image (or invoke it with npx) as needed.

# Vaksetu — Voice-First Civic Assistance Platform
# Single-stage image: official PowerShell 7 on Debian-slim
FROM mcr.microsoft.com/powershell:7.4-debian-12-slim

WORKDIR /app

# Copy all project files
COPY backend/ ./backend/
COPY data/    ./data/
COPY frontend/ ./frontend/

# Expose HTTP port
EXPOSE 8080

# VAKSETU_HOST=0.0.0.0 makes the server bind to all interfaces inside the container
ENV PORT=8080
ENV VAKSETU_HOST=0.0.0.0

CMD ["pwsh", "-NoProfile", "-ExecutionPolicy", "Bypass", \
     "-File", "/app/backend/server.ps1", \
     "-Port", "8080", "-BindHost", "0.0.0.0"]

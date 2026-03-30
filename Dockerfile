FROM node:20-slim AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package.json .
RUN npm install
COPY frontend/ .
RUN npm run build

FROM python:3.10-slim
WORKDIR /app

COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ .
COPY --from=frontend-builder /app/frontend/dist ./static
COPY data/ ../data/

# Serve React build from FastAPI
RUN echo "from fastapi.staticfiles import StaticFiles\nimport os\n" >> _patch.py

# Patch main.py to serve static files
RUN python -c "
content = open('main.py').read()
patch = '''
import os
from fastapi.responses import FileResponse

@app.get('/{full_path:path}')
def serve_spa(full_path: str):
    static_path = f'static/{full_path}'
    if os.path.exists(static_path):
        return FileResponse(static_path)
    return FileResponse('static/index.html')
'''
open('main.py', 'a').write(patch)
"

EXPOSE 7860
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "7860"]

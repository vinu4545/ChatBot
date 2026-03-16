#!/bin/bash

mkdir -p app/routes frontend

touch app/__init__.py
touch app/main.py
touch app/config.py
touch app/gemini_client.py
touch app/schemas.py

touch app/routes/__init__.py
touch app/routes/chat.py

touch frontend/index.html
touch frontend/script.js
touch frontend/style.css

touch .env
touch requirements.txt
touch run.py

echo "Directory structure created successfully!"
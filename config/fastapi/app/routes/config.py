import os
from sqlalchemy import create_engine


db_name = os.getenv("POSTGRES_DB")
db_user = os.getenv("POSTGRES_USER")
db_password = os.getenv("POSTGRES_PASSWORD")

db_connection = create_engine(f"postgresql+psycopg2://{db_user}:{db_password}@postgis:5432/{db_name}")
import os

from fastapi import APIRouter
from sqlalchemy import create_engine, text

db_name = os.getenv("POSTGRES_DB")
db_user = os.getenv("POSTGRES_USER")
db_password = os.getenv("POSTGRES_PASSWORD")

db_connection = create_engine(f"postgresql+psycopg2://{db_user}:{db_password}@postgis:5432/{db_name}")

router_db = APIRouter()


@router_db.get("/db/tables")
def list_spatial_tables():
    try:
        sql_query = text('SELECT * FROM public.users;')
        with engine.connect() as connection:
            rows = connection.execute(text(
                "SELECT f_table_name AS tabela, type AS geometria, srid "
                "FROM geometry_columns ORDER BY f_table_name"
            ))
            return [dict(row._mapping) for row in rows]
    except Exception as e:
        return {"error": str(e)}
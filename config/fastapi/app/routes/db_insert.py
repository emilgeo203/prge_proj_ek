import os

from fastapi import APIRouter
from sqlalchemy import create_engine, text

db_name = os.getenv("POSTGRES_DB")
db_user = os.getenv("POSTGRES_USER")
db_password = os.getenv("POSTGRES_PASSWORD")

db_connection = create_engine(f"postgresql+psycopg2://{db_user}:{db_password}@postgis:5432/{db_name}")

router_insert = APIRouter()

router_insert = APIRouter()

@router_insert.post('/insert_user')
async def insert_user():
    try:

        sql_query = text ('''
                        INSERT INTO users (name,posts, location)
                        VALUES ('John Doe,12,Warszawa');
                        ''')



        with db_conntection.connect() as connection:
            result = connection.execute(sql_query)
            connection.commit()
            print(result)

    except Exception as e:
        return {"error": str(e)}


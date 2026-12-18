from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.static_content import router_get_users
from app.routes.dynamic_content import router_get_users_from_database
from app.routes.db_insert import router_insert

app = FastAPI()

# frontend (React na localhost:3000) musi moc wolac API z innego portu
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


app = FastAPI()

app_add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "ok"}


app.include_router(router_get_users, prefix="/app")
app.include_router(router_get_users_from_database, prefix="/app")
app.include_router(router_insert, prefix="/app")

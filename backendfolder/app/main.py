from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from rag_pipeline import rag
from twilio.twiml.messaging_response import MessagingResponse

app = FastAPI(title="Health FAQ RAG API")

# Allow both local and deployed frontend
origins = [
     "https://data-grind.vercel.app",
    # "http://localhost:5173"       # local dev
    # deployed frontend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          # required
    allow_credentials=True,
    allow_methods=["*"],            # allows OPTIONS, GET, POST, etc.
    allow_headers=["*"],            # allows Content-Type etc.
)

# Request model
class QueryRequest(BaseModel):
    query: str

@app.get("/")
async def root():
    return {"message": "Health FAQ RAG API is running."}

@app.post("/search")
async def search_endpoint(request: QueryRequest):
    answer = rag(request.query)
    return {"query": request.query, "answer": answer}

@app.post("/whatsapp-webhook")
async def whatsapp_webhook(request: Request):
    form = await request.form()
    incoming_msg = form.get("Body")
    sender = form.get("From")
    print(f"Received from {sender}: {incoming_msg}")

    answer = rag(incoming_msg)
    response = MessagingResponse()
    response.message(answer)
    return Response(content=str(response), media_type="application/xml")

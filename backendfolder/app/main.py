from fastapi import FastAPI, Request, Response
from pydantic import BaseModel
from rag_pipeline import rag
from twilio.twiml.messaging_response import MessagingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


app = FastAPI(title="Health FAQ RAG API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # your Vite dev server
        "https://your-frontend-domain.vercel.app",  # your deployed site
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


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

    # Process message through your AI (RAG pipeline)
    answer = rag(incoming_msg)

    # Build a Twilio XML (TwiML) response
    response = MessagingResponse()
    response.message(answer)

    return Response(content=str(response), media_type="application/xml")
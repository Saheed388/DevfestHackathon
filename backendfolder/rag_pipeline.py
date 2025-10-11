

# Initialize clients

import os
import time
from typing import Optional, List
from qdrant_client import QdrantClient, models
from qdrant_client.models import PointStruct, Filter, FieldCondition, MatchText
from groq import Groq
from dotenv import load_dotenv
from fastembed import TextEmbedding
# TextEmbedding.list_supported_models()

EMBEDDING_DIMENSIONALITY = 512
model_handle = "jinaai/jina-embeddings-v2-small-en"
# Load environment variables
load_dotenv()

# Initialize clients
qdrant_client =  QdrantClient(
    qdrant_url="https://d6746f26-88f5-440d-8377-e351527d32f6.us-east4-0.gcp.cloud.qdrant.io:6333", 
    qdrant_api_key="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3MiOiJtIn0.ReVEGUdPcHGWdlWC3pmMJMRFWv9IultubW8YDfcUnv8",
)
client = Groq(
    groq_api_key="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"
)

collection_name = "health-care-facility-rag"


def search(query, limit=1):
    """Search the FAQ database using Qdrant client."""
    try:
        results = qdrant_client.query_points(
            collection_name=collection_name,
            query=models.Document(
                text=query,
                model=model_handle
            ),
            limit=limit,
            with_payload=True
        )
        return results
    except Exception as e:
        print(f"Search error: {str(e)}")
        return None

def build_prompt(query, search_results):
    """Build a prompt for the LLM using search results."""
    prompt_template = """
You are a health facility information assistant specializing in healthcare facilities in Abuja and Lagos, Nigeria. Your goal is to provide precise, accurate, and concise answers to the user's QUESTION based on the provided CONTEXT from a FAQ database.

 Always prioritize the CONTEXT from the FAQ database to answer the QUESTION. Use only the facts provided in the CONTEXT.    Use only the facts from the CONTEXT when answering the QUESTION.

    f the QUESTION is a greeting (e.g., 'hello', 'hi', 'hey', or similar), respond with: "Hello! How can I assist you with healthcare facility information today?" Do not provide facility data for greetings.
    If the CONTEXT is empty or lacks sufficient information to answer the QUESTION (and it is not a greeting), search reliable online sources for information strictly related to healthcare facilities in Abuja or Lagos and Rivers. Include only concise, relevant details from these sources without additional explanation.
 
   - Be concise, professional, and factual.
   - Avoid speculation or extraneous information.
   - If no relevant information is found, respond with: "I'm sorry, I don't have sufficient information to answer your question about healthcare facilities in Abuja or Lagos."
    Structure your response as follows:
   - For greetings: Return the greeting response only.
   - For facility-related questions: Provide the answer in 1-3 sentences, citing the source (CONTEXT or online) implicitly without mentioning the source directly.

    QUESTION: {question}

    CONTEXT: {context}
""".strip()

    context = ""



    # Handle empty or invalid search results
    if not search_results:
        return prompt_template.format(question=query, context="No relevant information found.")

    # Check if search_results has points (Qdrant QueryResponse)
    if hasattr(search_results, 'points'):
        points = search_results.points
    else:
        # Assume search_results is a tuple or list of dictionaries
        points = search_results

    # Build context from points
    for point in points:
        try:
            # If point is a dict (tuple/list case)
            if isinstance(point, dict):
                section = point.get('section', 'N/A')
                question = point.get('question', 'N/A')
                text = point.get('text', 'N/A')
            # If point is a Qdrant Point with payload
            else:
                section = point.payload.get('section', 'N/A')
                question = point.payload.get('question', 'N/A')
                text = point.payload.get('text', 'N/A')
            context += f"Section: {section}\nQuestion: {question}\nAnswer: {text}\n\n"
        except (AttributeError, KeyError) as e:
            context += f"Invalid data format in search results: {str(e)}\n\n"

    # If no valid context was built, return default message
    if not context.strip():
        context = "No relevant information found."

    return prompt_template.format(question=query, context=context.strip())

def llm(prompt):
    """Generate a response using the LLM."""
    try:
        response = client.chat.completions.create(
            messages=[{"role": "user", "content": prompt}],
            model="llama-3.3-70b-versatile"
        )
        return response.choices[0].message.content
    except Exception as e:
        return f"LLM error: {str(e)}"

def rag(query):
    """Run the RAG pipeline: search, build prompt, and generate answer."""
    search_results = search(query)
    prompt = build_prompt(query, search_results)
    answer = llm(prompt)
    return answer

if __name__ == "__main__":
    print("✅ RAG service started. Waiting for backend queries...\n")

    # Keep running, waiting for input (like a simple API loop)
    while True:
        user_query = input("Ask me a question (or type 'exit' to quit): ").strip()
        if user_query.lower() == "exit":
            print("🛑 Shutting down RAG service.")
            break
        answer = rag(user_query)
        print(f"\n💬 {answer}\n")
        time.sleep(1)

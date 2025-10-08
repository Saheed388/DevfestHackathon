from qdrant_client import QdrantClient, models

q_client = QdrantClient(
   url="https://d6746f26-88f5-440d-8377-e351527d32f6.us-east4-0.gcp.cloud.qdrant.io:6333", 
    api_key="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhY2Nlc3MiOiJtIn0.ReVEGUdPcHGWdlWC3pmMJMRFWv9IultubW8YDfcUnv8"
)

collection_name = "health-care-facility-rag"

q_client.create_payload_index(
    collection_name=collection_name,
    field_name="text",
    field_schema=models.PayloadSchemaType.TEXT
)

print("✅ Text index successfully created on field: 'text'")

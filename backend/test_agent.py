from complaint_agent import complaint_agent


complaint = """
Dear Quality Team,

We received a complaint from ABC Pharmaceuticals regarding
Paracetamol API 500 mg, Batch BATCH-2026-001.

The customer reports discoloration in the received product.
Approximately 25 kg of material is affected.

The product was manufactured on July 1, 2026 and expires
on June 30, 2028.

Please investigate this issue urgently.
"""


result = complaint_agent.invoke({
    "complaint_text": complaint,
    "extracted_data": {}
})


print("\nEXTRACTED COMPLAINT:\n")

print(result["extracted_data"])
"""Chat Completions and Responses with the official openai SDK.

pip install -r requirements.txt
export AI_FROM_U_API_KEY="your-key"
python chat.py
"""
import os

from openai import OpenAI

client = OpenAI(
    base_url="https://api.aifromu.com/v1",
    api_key=os.environ["AI_FROM_U_API_KEY"],
)

# Chat Completions
chat = client.chat.completions.create(
    model="sol-6.2",
    messages=[{"role": "user", "content": "Write a haiku about clean code."}],
)
print(chat.choices[0].message.content)

# Responses API, with a reasoning effort
resp = client.responses.create(
    model="sol-6.2",
    input="In one sentence: what does a code review look for first?",
    reasoning={"effort": "medium"},
)
print(resp.output_text)

# The models on your plan
print([m.id for m in client.models.list().data])

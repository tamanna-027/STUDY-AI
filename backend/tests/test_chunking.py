from langchain_text_splitters import RecursiveCharacterTextSplitter

text = """
Artificial Intelligence is transforming education.

AI-powered learning platforms can help students understand
complex topics, generate summaries, create quizzes, and answer
questions based on study material.

LangChain helps us build applications that work with language models.
"""

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=100,
    chunk_overlap=20,
)

chunks = text_splitter.split_text(text)

for index, chunk in enumerate(chunks, start=1):
    print(f"\n--- Chunk {index} ---")
    print(chunk)
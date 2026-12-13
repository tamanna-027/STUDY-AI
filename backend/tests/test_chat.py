from app.services.chat_service import create_chat_model


chat_model = create_chat_model()

response = chat_model.invoke(
    "Explain gradient descent in simple terms."
)

print(response.content)
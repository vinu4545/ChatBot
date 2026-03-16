from fastapi import APIRouter
from app.schemas import ChatRequest, ChatResponse
from app.gemini_client import get_gemini_response

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
def chat_with_gemini(request: ChatRequest):
    
    user_message = request.message

    gemini_reply = get_gemini_response(user_message)

    return ChatResponse(response=gemini_reply)
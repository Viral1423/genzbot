from fastapi import FastAPI
from be.schemas import ChatRequest
from be.services.prompt_buider import get_prompt
from be.ai import generate_response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.templating import Jinja2Templates


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins =["*"],
    allow_credentials = True,
    allow_methods =["*"],
    allow_headers= ["*"]
)



@app.get("/")
def root():
    return{
        "message": "GenZ Bot Backend Running"
    }


@app.post("/chat")
def chat(request: ChatRequest):
    system_prompt = get_prompt(request.mode)
    reply = generate_response(request.message, system_prompt)
    return{
        "reply": reply
    }
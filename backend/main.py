from fastapi import FastAPI

app = FastAPI(title="ComplyFlow API")


@app.get("/")
def home():
    return {
        "message": "ComplyFlow backend is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }
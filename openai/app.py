from flask import Flask, request

app = Flask("Q&A Arquivos")

active_sessions = {}


# TODO: Define some way to define an user to each topic required
@app.post("/openai/topic")
def topic():
    data = request.get_json()


@app.post("/openai/qa")
def openai():
    data = request.get_json()


# TODO: Maybe provide an ID in the topic creation that will be retrieved when performing the logout 
@app.post("/openai/logout")
def logout():
    pass
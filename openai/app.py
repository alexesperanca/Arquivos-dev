import yaml
from flask import Flask, request
from utils.data_mining import website_data

app = Flask("Q&A Arquivos")
yaml_data = yaml.safe_load(open("config.yaml", "r"))

active_sessions = {}


# TODO: Define some way to define an user to each topic required
@app.post("/openai/topic")
def topic():
    data = request.get_json()
    print(data)
    website_data(data["nutrient"], yaml_data, data["year"], data["globalSearch"])


@app.post("/openai/qa")
def openai():
    data = request.get_json()


# TODO: Maybe provide an ID in the topic creation that will be retrieved when performing the logout
@app.post("/openai/logout")
def logout():
    pass


if __name__ == "__main__":
    app.run(host="localhost", port=8080, debug=True)

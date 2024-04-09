import yaml
from flask import Flask, request, make_response
from utils.data_mining import website_data
from utils import common
from utils.user import User

app = Flask("Q&A Arquivos")
yaml_data = yaml.safe_load(open("config.yaml", "r"))

users = {}


# TODO: Get some way to define an user to each topic required
@app.post("/openai/topic")
def topic():
    data = request.get_json()
    user_id = common.get_new_user_id(users)
    pages = website_data(data["topic"], yaml_data, data["years"], data["globalSearch"], 2)
    user_obj = User(user_id, data["topic"], pages)
    users[user_id] = user_obj
    return make_response({"response": "Success", "user_id": user_id}, 200)


# TODO: Service which will obtain the question from the user and provide an answer
@app.get("/openai/qa")
def openai():
    data = request.get_json()


# TODO: Maybe provide an ID in the topic creation that will be retrieved when performing the logout
@app.post("/openai/logout")
def logout():
    pass


if __name__ == "__main__":
    app.run(host="localhost", port=8080, debug=True)

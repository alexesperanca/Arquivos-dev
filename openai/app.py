import yaml, logging
from flask import Flask, request, make_response
from utils.data_mining import website_data
from utils import common
from utils.user import User

logging.basicConfig(filename="error.log", level=logging.ERROR)
app = Flask("Q&A Arquivos")
yaml_data = yaml.safe_load(open("config.yaml", "r"))

users = {}


# TODO: IDEA TO REDUCE ARQUIVOS REQUESTS: Verify the topic in all the users and not only on its own
@app.post("/openai/topic")
def topic():
    data = request.get_json()
    if data["user_id"]:
        user_obj = users[user_id]
        if user_obj.verify_topic_exists(data["topic"]):
            make_response(
                {"response": "Topic already exists, please use the chat history!"}, 409
            )
        user_obj.add_new_topic(
            data["topic"],
            website_data(
                data["topic"], yaml_data, data["years"], data["globalSearch"], 2
            ),
        )
    else:
        user_id = common.get_new_user_id(users)
        user_obj = User(
            user_id,
            data["topic"],
            website_data(
                data["topic"], yaml_data, data["years"], data["globalSearch"], 2
            ),
        )
        users[user_id] = user_obj
    return make_response(
        {"response": "Success", "topic_id": user_obj.get_topic_id()}, 200
    )


@app.get("/openai/qa")
def openai():
    data = request.get_json()
    user_obj = users[data["user_id"]]
    answer = user_obj.question(data["topic_id"], data["question"])
    return make_response({"response": "Success", "answer": answer}, 200)


@app.post("/openai/logout")
def logout():
    pass


if __name__ == "__main__":
    app.run(host="localhost", port=8080, debug=True)

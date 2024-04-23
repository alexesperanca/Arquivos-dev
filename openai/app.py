import yaml, logging
from flask import Flask, request, make_response
from utils.data_mining import website_data
from utils import common
from utils.user import User

logging.basicConfig(filename="error.log", level=logging.ERROR)
app = Flask("Q&A Arquivos")
yaml_data = yaml.safe_load(open("config.yaml", "r"))
NO_DATA_RESPONSE = {
    "response": "No data obtained from the Arquivo API. Please try another topic or change the input parameters.",
}

users = {}


# TODO: IDEA TO REDUCE ARQUIVOS REQUESTS: Verify the topic in all the users and not only on its own
@app.post("/openai/topic/init")
def topic():
    data = request.get_json()
    user_id = data["userId"]
    if user_id:
        user_obj = users[user_id]
        if user_obj.verify_topic_exists(data["topic"]):
            make_response(
                {"response": "Topic already exists, please use the chat history!"}, 409
            )
        try:
            user_obj.add_new_topic(
                data["topic"],
                website_data(
                    data["topic"], yaml_data, data["years"], data["globalSearch"], 2
                ),
            )
        except ValueError:
            return make_response(NO_DATA_RESPONSE, 204)
    else:
        user_id = common.get_new_user_id(users)
        try:
            user_obj = User(
                user_id,
                data["topic"],
                website_data(
                    data["topic"], yaml_data, data["years"], data["globalSearch"], 2
                ),
            )
        except ValueError:
            return make_response(NO_DATA_RESPONSE, 204)
        users[user_id] = user_obj
    return make_response(
        {
            "response": "Success",
            "topicId": user_obj.get_topic_id(),
            "userId": user_id,
        },
        200,
    )


@app.get("/openai/qa")
def openai():
    data = request.get_json()
    user_obj = users[data["userId"]]
    answer = user_obj.question(data["topicId"], data["question"])
    return make_response({"response": "Success", "answer": answer}, 200)


@app.get("/openai/topic/all/<userId>")
def get_topics(user_id):
    user_obj = users[user_id]
    topics = {key: value["topic"] for key, value in user_obj.get_chat_history().items()}
    return make_response({"response": "Success", "data": topics}, 200)


@app.get("/openai/topic/details")
def topic_details():
    data = request.get_json()
    user_obj = users[data["userId"]]
    topic_details = user_obj.get_topic(data["topicId"])
    response = {
        "topic": topic_details["topic"],
        "files": topic_details["openai"].get_files(),
    }
    return make_response(response, 200)


@app.post("/openai/logout")
def logout():
    pass


if __name__ == "__main__":
    app.run(host="localhost", port=8080, debug=True)

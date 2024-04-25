import yaml, logging
from flask import Flask, request, make_response
from flask_cors import CORS, cross_origin
from utils.data_mining import website_data
from utils import common
from utils.user import User

logging.basicConfig(filename="error.log", level=logging.ERROR)
app = Flask("Q&A Arquivos")
cors = CORS(app)
app.config["CORS_HEADERS"] = "Content-Type"
yaml_data = yaml.safe_load(open("config.yaml", "r"))
NO_DATA_RESPONSE = {
    "response": "No data obtained from the Arquivo API. Please try another topic or change the input parameters.",
}

users = {}


# TODO: IDEA TO REDUCE ARQUIVOS REQUESTS: Verify the topic in all the users and not only on its own
@app.post("/openai/topic/init")
@cross_origin()
def topic():
    data = request.get_json()
    user_id = data["userId"]
    if user_id:
        user_obj = users[int(user_id)]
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
                data["years"],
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
                data["years"],
            )
        except ValueError:
            return make_response(NO_DATA_RESPONSE, 204)
        users[user_id] = user_obj
    return make_response(
        {
            "topicId": user_obj.get_topic_id(),
            "userId": user_id,
        },
        200,
    )


@app.get("/openai/qa")
@cross_origin()
def openai():
    data = request.get_json()
    user_obj = users[data["userId"]]
    answer = user_obj.question(data["topicId"], data["question"])
    return make_response({"answer": answer}, 200)


@app.get("/openai/topic/all/<user_id>")
@cross_origin()
def get_topics(user_id):
    if user_id == "null":
        return make_response([], 200)
    user_id = int(user_id)
    user_obj = users[user_id]
    topics = [
        {"id": key, "label": value["topic"]}
        for key, value in user_obj.get_chat_history().items()
    ]
    return make_response(topics, 200)


@app.get("/openai/topic/details")
@cross_origin()
def topic_details():
    data = request.get_json()
    user_obj = users[data["userId"]]
    topic_details = user_obj.get_topic(data["topicId"])
    response = {
        "topic": topic_details["topic"],
        "files": topic_details["openai"].get_files(),
    }
    return make_response(response, 200)


@app.get("/openai/topic/chat")
@cross_origin()
def get_chat_history():
    args = request.args.to_dict()
    user_id, topic_id = (int(args["userId"]), int(args["topicId"]))
    if not user_id or not topic_id:
        return make_response({"chat": [], "years": []}, 200)
    user_obj = users[user_id]
    topic_details = user_obj.get_topic(topic_id)
    topic_history = topic_details["openai"].get_historic()
    chat_messages = []
    for entry in topic_history:
        chat_messages.append({"text": entry["question"], "sender": "user"})
        chat_messages.append({"text": entry["answer_obj"], "sender": "bot"})
    return make_response({"chat": chat_messages, "years": topic_details["years"]}, 200)


@app.post("/openai/logout")
@cross_origin()
def logout():
    pass


if __name__ == "__main__":
    app.run(host="localhost", port=8080, debug=True)

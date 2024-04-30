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

users = {}


@app.post("/openai/topic/init")
@cross_origin()
def topic():
    data = request.get_json()
    user_id = int(data.get("userId", 0))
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
                    data["topic"], yaml_data, data["years"], data["globalSearch"]
                ),
                data["years"],
            )
        except ValueError as error:
            logging.error(error)
            return yaml_data["noApiData"], 204
    else:
        user_id = common.get_new_user_id(users)
        try:
            user_obj = User(
                user_id,
                data["topic"],
                website_data(
                    data["topic"], yaml_data, data["years"], data["globalSearch"]
                ),
                data["years"],
            )
        except ValueError as error:
            logging.error(error)
            return yaml_data["noApiData"], 204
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
    data = request.args.to_dict()
    user_obj = users[int(data["userId"])]
    answer = user_obj.question(int(data["topicId"]), data["question"])
    return make_response(
        {"answer": answer},
        200,
    )


@app.get("/openai/topic/all/<user_id>")
@cross_origin()
def get_topics(user_id: str):
    user_obj = users.get(int(user_id), None)
    if not user_obj:
        return make_response([], 200)
    topics = [
        {"id": key, "label": value["topic"], "years": value["years"]}
        for key, value in user_obj.get_chat_history().items()
    ]
    return make_response(topics, 200)


@app.get("/openai/topic/documents")
@cross_origin()
def topic_documents():
    data = request.args.to_dict()
    user_id, topic_id = (int(data["userId"]), int(data["topicId"]))
    user_obj = users.get(user_id, None)
    if not user_obj or not topic_id:
        return make_response([], 200)
    topic_details = user_obj.get_topic(int(data["topicId"]))
    response = topic_details["openai"].get_files()
    return make_response(response["response_items"], 200)


@app.get("/openai/topic/chat")
@cross_origin()
def get_chat_history():
    args = request.args.to_dict()
    user_id, topic_id = (int(args["userId"]), int(args["topicId"]))
    user_obj = users.get(user_id, None)
    if not user_obj or not topic_id:
        return make_response([], 200)

    topic_details = user_obj.get_topic(topic_id)
    if not topic_details:
        return make_response([], 200)

    topic_history = topic_details["openai"].get_historic()
    chat_messages = [
        {
            "text": yaml_data["startChatMessage"],
            "position": "left",
            "type": "text",
            "avatar": yaml_data["botAvatarImgPath"],
        }
    ]
    for entry in topic_history:
        chat_messages.append(
            {
                "text": entry["question"],
                "position": "right",
                "type": "text",
                "date": entry["date"],
                "avatar": yaml_data["userAvatarImgPath"],
            }
        )
        chat_messages.append(
            {
                "text": entry["answer_obj"],
                "position": "left",
                "type": "text",
                "date": entry["date"],
                "avatar": yaml_data["botAvatarImgPath"],
            }
        )
    return make_response(chat_messages, 200)


@app.post("/openai/user/validation/<user_id>")
@cross_origin()
def verify_if_user_valid(user_id: str):
    user_obj = users.get(int(user_id), None)
    if not user_obj and int(user_id) != 0:
        return make_response(
            {
                "response": "Invalid user ID.",
            },
            410,
        )
    return make_response({}, 200)


@app.post("/openai/topic/remove")
@cross_origin()
def remove_topic():
    data = request.args.to_dict()
    user_id, topic_id = (int(data["userId"]), int(data["topicId"]))
    user_obj = users.get(user_id, None)
    user_obj.remove_topic_id(topic_id)
    return make_response({}, 200)


@app.post("/openai/logout/<user_id>")
@cross_origin()
def logout(user_id: str):
    if not user_id and int(user_id) not in users.keys():
        return make_response(
            {
                "response": "User ID does not exist.",
            },
            204,
        )
    del users[int(user_id)]
    return make_response(
        {"response": "User logged out!"},
        200,
    )


if __name__ == "__main__":
    app.run(debug=True)

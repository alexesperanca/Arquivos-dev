import yaml, logging
from flask import Flask, request, make_response
from flask_cors import CORS, cross_origin
from utils.openai import SingleOpenAi

logging.basicConfig(filename="error.log", level=logging.ERROR)
app = Flask("Q&A Arquivos")
cors = CORS(app)
app.config["CORS_HEADERS"] = "Content-Type"
yaml_data = yaml.safe_load(open("config.yaml", "r"))

bot = SingleOpenAi()


@app.get("/openai/qa")
@cross_origin()
def openai():
    data = request.args.to_dict()
    answer = bot.question(data["question"])
    return make_response(
        {"answer": answer},
        200,
    )


if __name__ == "__main__":
    app.run(debug=True)

from utils.openai import SingleOpenAi

class User:
    def __init__(self, user_id: int, topic: str, files: dict) -> None:
        self.id = user_id
        self.topic_id = 1
        self.files = files
        self.status = "Active"
        self.chat_history = {self.topic_id: {"topic": topic, "openai": SingleOpenAi(topic, files)}}

    def __str__(self):
        return f"{self.id} with status {self.status}"

    def get_files(self) -> dict:
        return self.files

    def add_new_topic(self, topic: str, files: dict) -> int:
        self.topic_id += 1 
        self.chat_history[self.topic_id] = {"topic": topic, "openai": SingleOpenAi(topic, files)}
        return self.topic_id

    def verify_topic_exists(self, topic: str):
        return topic in [value["topic"] for _, value in self.chat_history]
    
    def question(self, topic_id: int, question: str):
        data = self.chat_history[topic_id]
        return data["openai"].question(question)

    def get_topic_id(self) -> int:
        return self.topic_id
class User:
    def __init__(self, user_id: int, topic: str, pages: list) -> None:
        self.id = user_id
        self.topic = topic
        self.pages = pages
        self.status = "Active"

    def __str__(self):
        return f"{self.id} with status {self.status}"

    def get_topic(self):
        return self.topic

    def get_pages(self):
        return self.pages

from data_mining import json_search


class SingleOpenAi:
    def __init__(self, nutrient: str, topic: dict) -> None:
        self.nutrient = nutrient
        self.topic = topic
        self.documents = {}

    def __str__(self) -> str:
        pass

    def documents_extract(self):
        pass

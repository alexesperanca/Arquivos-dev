from utils.openai import SingleOpenAi


class User:
    """User class that creates an instance to store all the chat history requested by the user.\n
    Here, a SingleOpenAI object is instantiated at each new topic inputted.
    """

    def __init__(self, user_id: int, topic: str, files: dict, years: list):
        """Class initialization defining the status, files, and chat history of the user.

        Args:
            user_id (int): User ID.
            topic (str): Topic initialized.
            files (dict): Files extracted from the topic.
            years (list): Years interval for the files retrieval query.
        """
        self.id = user_id
        self.topic_id = 1
        self.status = "Active"
        self.chat_history = {
            self.topic_id: {
                "topic": topic,
                "openai": SingleOpenAi(topic, files),
                "years": years,
            }
        }

    def __str__(self) -> str:
        """Method that indicates the current status of the user.

        Returns:
            str: Id and status of the user.
        """
        return f"{self.id} with status {self.status}"

    def get_chat_history(self) -> dict:
        """Method to obtain the chat history of the user.

        Returns:
            dict: Chat history.
        """
        return self.chat_history

    def get_topic(self, topic_id: int) -> dict:
        """Method to get the details about a topic ID.

        Args:
            topic_id (int): Topic ID.

        Returns:
            dict: Return the topic string inputted and the OpenAI object contructed.
        """
        return self.chat_history.get(topic_id, None)

    def add_new_topic(self, topic: str, files: dict, years: list):
        """Creation of a new topic from the user.

        Args:
            topic (str): New topic.
            files (dict): Files obtained from the new topic.
            years (list): Years interval for the files retrieval query.
        """
        self.topic_id += 1
        self.chat_history[self.topic_id] = {
            "topic": topic,
            "openai": SingleOpenAi(topic, files),
            "years": years,
        }

    def verify_topic_exists(self, topic: str) -> bool:
        """Method that verifies if a topic is already instantiated in the user scope.

        Args:
            topic (str): Topic string.

        Returns:
            bool: True if instantiated, False otherwise.
        """
        return topic in [value["topic"] for _, value in self.chat_history.items()]

    def question(self, topic_id: int, question: str) -> str:
        """Method that receives a question of a specific topic ID and retrieves the OpenAI answer.

        Args:
            topic_id (int): Topic ID.
            question (str): Question input.

        Returns:
            str: OpenAI answer to the question.
        """
        data = self.chat_history[topic_id]
        return data["openai"].question(question)

    def get_topic_id(self) -> int:
        """Method to get the current topic ID.

        Returns:
            int: Topic ID.
        """
        return self.topic_id

    def remove_topic_id(self, topic_id: int):
        """Method to remove a specific topic ID.

        Args:
            topic_id (int): Topic ID to remove.
        """
        del self.chat_history[topic_id]

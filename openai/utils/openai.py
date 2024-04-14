import os, openai
from dotenv import load_dotenv
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain.text_splitter import CharacterTextSplitter
from langchain.chains import RetrievalQA
from langchain_openai import OpenAI

load_dotenv()
os.environ["OPENAI_API_KEY"] = os.getenv("OPENAI_API_KEY")


class SingleOpenAi:
    """Single OpenAI class represents an unique instance of a OpenAI Question-Answer chain.\n
    Here, the questions are solely answered considering the input files.
    """

    def __init__(self, topic: dict, files: dict):
        """Class initialization receiving the important details for the OpenAI Q&A chain construction.

        Args:
            topic (dict): Topic inputted by the user.
            files (dict): Files extracted from the OpenAI, considering the topic inputted.
        """
        self.topic = topic
        self.files = files
        self.texts = [value for _, value in files.items()]
        self.qa_chain = None
        self.historic = []
        self.__init_openai()

    def __str__(self) -> str:
        pass

    def __init_openai(self):
        """Method to construct the OpenAI Question-Answer chain with the extracted texts as embeddings."""
        text_splitter = CharacterTextSplitter(chunk_size=200, chunk_overlap=0, separator=". ")
        text_list = []
        for text in self.texts:
            text_list = text_list + text_splitter.split_text(text)
        print("Text Size:", len(text_list))
        print("TEXT LENS:", [len(text) for text in text_list])

        vectordb = Chroma.from_texts(
            [text_list[1][:2]],
            embedding=OpenAIEmbeddings(),
            persist_directory="./data",
        )
        vectordb.persist()

        # Execute the question
        self.qa_chain = RetrievalQA.from_chain_type(
            llm=OpenAI(),
            retriever=vectordb.as_retriever(search_kwargs={"k": 7}),
            return_source_documents=True,
        )
        print("QA-Chain:", self.qa_chain)

    def question(self, question: str) -> str:
        """Method that receives a question and retrieves the OpenAI answer.

        Args:
            question (str): Question input.

        Returns:
            str: OpenAI answer to the question.
        """
        result = self.qa_chain.invoke({"query": "Who is the CV about?"})
        print("Answer:", result["result"])
        self.historic.append({"question": question, "answer_obj": result})
        return result["result"]
    

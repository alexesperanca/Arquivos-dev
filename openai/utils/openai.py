import os, datetime, chromadb
from dotenv import load_dotenv
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain.text_splitter import CharacterTextSplitter
from langchain.chains import RetrievalQA
from langchain_openai import ChatOpenAI
from utils.common import get_content_arquivos
from langchain_core.prompts.prompt import PromptTemplate


load_dotenv()
os.environ["OPENAI_API_KEY"] = os.getenv("OPENAI_API_KEY")

PROMPT_TEMPLATE = """
Se tu não sabes a resposta, apenas diz que não sabes.
Não tentes inventar uma resposta.
{context}

Pergunta: {question}
Resposta:
"""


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
        self.texts = get_content_arquivos(files)
        self.qa_chain = None
        self.historic = []
        self.__init_openai()

    def __init_openai(self):
        """Method to construct the OpenAI Question-Answer chain with the extracted texts as embeddings."""
        text_splitter = CharacterTextSplitter(
            chunk_size=516, chunk_overlap=0, separator=". "
        )
        text_list = []
        for text in self.texts:
            text_list = text_list + text_splitter.split_text(text)

        vectordb = Chroma.from_texts(
            text_list,
            embedding=OpenAIEmbeddings(),
        )
        vectordb.persist()
        prompt = PromptTemplate(
            template=PROMPT_TEMPLATE,
            input_variables=[
                "context",
                "question",
            ],
        )

        # Execute the question
        self.qa_chain = RetrievalQA.from_chain_type(
            llm=ChatOpenAI(temperature=0, model_name="gpt-3.5-turbo"),
            retriever=vectordb.as_retriever(search_kwargs={"k": 7}),
            return_source_documents=True,
            chain_type_kwargs={"prompt": prompt},
        )

    def question(self, question: str) -> str:
        """Method that receives a question and retrieves the OpenAI answer.

        Args:
            question (str): Question input.

        Returns:
            str: OpenAI answer to the question.
        """
        result = self.qa_chain.invoke({"query": question})
        self.historic.append(
            {
                "question": question,
                "answer_obj": result["result"],
                "date": datetime.datetime.now(),
            }
        )
        return result["result"]

    def get_historic(self) -> list[dict]:
        """Method to obtain the historic of question and answers of the OpenAI object.

        Returns:
            list[dict]: History of question and answers inputted to the OpenAI topic.
        """
        return self.historic

    def get_files(self) -> tuple:
        """Method to return the files used for the OpenAI initialization.

        Returns:
            tuple: Files url.
        """
        return self.files

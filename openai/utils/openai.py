import os, openai
from dotenv import load_dotenv
from langchain_community.embeddings import OpenAIEmbeddings
from langchain_community.vectorstores import Chroma
from langchain.text_splitter import CharacterTextSplitter
from langchain.chains import RetrievalQA
from langchain_openai import OpenAI

load_dotenv()
os.environ["OPENAI_API_KEY"] = os.getenv('OPENAI_KEY')

class SingleOpenAi:
    def __init__(self, topic: dict, files: dict) -> None:
        self.topic = topic
        self.files = files
        self.texts = [value for _, value in files]
        self.qa_chain = None
        self.historic = []
        self.__init_openai()

    def __str__(self) -> str:
        pass

    def __init_openai(self):
        text_splitter = CharacterTextSplitter(chunk_size=512, chunk_overlap=0)
        text_list = []
        for text in self.texts:
            text_list.append(text_splitter.split_text(text))
        print("Text Size:", len(text_list))

        vectordb = Chroma.from_documents(
            text_list,
            OpenAIEmbeddings(),
            persist_directory="./data",
            )
        vectordb.persist()

        # Execute the question
        self.qa_chain = RetrievalQA.from_chain_type(
            llm=OpenAI(),
            retriever=vectordb.as_retriever(search_kwargs={"k": 7}),
            return_source_documents=True
        )
        print("QA-Chain:", self.qa_chain)

    def question(self, question: str):
        result = self.qa_chain.invoke({"query": "Who is the CV about?"})
        print("Answer:", result["result"])
        self.historic.append({"question": question, "answer_obj": result})
        return result["result"]
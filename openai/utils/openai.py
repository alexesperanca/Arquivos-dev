import os
from dotenv import load_dotenv
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma
from langchain.text_splitter import CharacterTextSplitter
from chromadb.config import Settings
from langchain.chains import RetrievalQAWithSourcesChain
from langchain.chat_models import ChatOpenAI


class SingleOpenAi:
    def __init__(self, topic: dict, pages: list) -> None:
        self.topic = topic
        self.pages = pages
        self.__init_openai()

    def __str__(self) -> str:
        pass

    def get_pages(self):
        pass

    def __init_openai(self):
        pass


def testing():
    # TODO: Verify if this may be used to string text
    text_splitter = CharacterTextSplitter(chunk_size=512, chunk_overlap=0)
    # split_docs = text_splitter.split_documents(document)

    openai_embeddings = OpenAIEmbeddings()
    # configure our database
    client_settings = Settings(
        chroma_db_impl="duckdb+parquet",  # we'll store as parquet files/DuckDB
        persist_directory=DB_DIR,  # location to store
        anonymized_telemetry=False,  # optional but showing how to toggle telemetry
    )

    # create a class level variable for the vector store

    vector_store = None

    # check if the database exists already
    # if not, create it, otherwise read from the database
    if not os.path.exists(DB_DIR):
        # Create the database from the document(s) above and use the OpenAI embeddings for the word to vector conversions. We also pass the "persist_directory" parameter which means this won't be a transient database, it will be stored on the hard drive at the DB_DIR location. We also pass the settings we created earlier and give the collection a name
        vector_store = Chroma.from_documents(
            texts,
            embeddings,
            persist_directory=DB_DIR,
            client_settings=client_settings,
            collection_name="Transcripts_Store",
        )

        # It's key to called the persist() method otherwise it won't be saved
        vector_store.persist()
    else:
        # As the database already exists, load the collection from there
        vector_store = Chroma(
            collection_name="Transcripts_Store",
            persist_directory=DB_DIR,
            embedding_function=embeddings,
            client_settings=client_settings,
        )

    # Execute the question
    qa_with_source = RetrievalQAWithSourcesChain.from_chain_type(
        llm=ChatOpenAI(temperature=0, model_name="gpt-3.5-turbo"),
        chain_type="stuff",
        retriever=vector_store.as_retriever(),
    )
    return

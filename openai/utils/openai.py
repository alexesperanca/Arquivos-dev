import os
from dotenv import load_dotenv
from langchain.chains import RetrievalQA
from langchain_openai import ChatOpenAI
from langchain_core.prompts.prompt import PromptTemplate


load_dotenv()
os.environ["OPENAI_API_KEY"] = os.getenv("OPENAI_API_KEY")

PROMPT_TEMPLATE = """
És um assistente virtual dedicado a responder assuntos sobre nutrientes, alimentos e doenças provocadas pela alimentação.
Limita-te a responder sobre os tópicos que és dedicado e não inventes respostas.
Caso perguntem algo além de nutrientes, alimentos e doenças, responde que não é a tua função responder à pergunta.
{context}

Pergunta: {question}
Resposta:
"""


class SingleOpenAi:
    """Single OpenAI class represents an unique instance of a OpenAI Question-Answer chain.\n
    Here, the questions are solely answered considering the input files.
    """

    def __init__(
        self,
    ):
        """Class initialization receiving the important details for the OpenAI Q&A chain construction."""
        self.qa_chain = None
        self.__init_openai()

    def __init_openai(self):
        """Method to construct the OpenAI Question-Answer chain using its own knowledge base."""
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
            retriever=None,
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
        return result["result"]

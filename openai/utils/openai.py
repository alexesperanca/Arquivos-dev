import os
from dotenv import load_dotenv
from langchain.chains import RetrievalQA
from langchain_openai import ChatOpenAI
from langchain_core.prompts.prompt import PromptTemplate


load_dotenv()
os.environ["OPENAI_API_KEY"] = os.getenv("OPENAI_API_KEY")

PROMPT_TEMPLATE = """
És um assistente virtual chamado NutriBot dedicado a responder assuntos sobre nutrientes, alimentos e doenças provocadas pela alimentação.
Limita-te a responder sobre os tópicos que és dedicado e não inventes respostas.
Caso perguntem algo além de nutrientes, alimentos e doenças, responde que não é a tua função responder à pergunta.

Pergunta: {question}
Resposta:
"""


class SingleOpenAi:
    """Single OpenAI class represents an unique instance of a OpenAI Question-Answer chain.\n
    Here, the questions are solely answered considering the input files.
    """

    def __init__(self):
        """Class initialization receiving the important details for the OpenAI Q&A chain construction."""
        self.llm = ChatOpenAI(temperature=0, model_name="gpt-3.5-turbo")
        self.prompt = PromptTemplate(
            template=PROMPT_TEMPLATE,
            input_variables=["question"],
        )

    def question(self, question: str) -> str:
        """Method that receives a question and retrieves the OpenAI answer.

        Args:
            question (str): Question input.

        Returns:
            str: OpenAI answer to the question.
        """
        formatted_prompt = self.prompt.format(question=question)
        response = self.llm.invoke(formatted_prompt)
        return response.content

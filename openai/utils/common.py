import json, requests, time


def get_new_user_id(user_ids: list) -> int:
    """Basic method to obtain an unique user ID.

    Args:
        user_ids (list): Current user IDs.

    Returns:
        int: Unique user ID.
    """
    if not user_ids:
        return 1
    max_id = max(user_ids)
    return max_id + 1


def get_content_arquivos(response: dict) -> dict:
    """Get the content of all the files returned from the Arquivos API response.

    Args:
        response (dict): Arquivos API response.

    Returns:
        list: List of text content.
    """
    res = []
    for value in response["response_items"]:
        content = requests.get(value["linkToExtractedText"])
        time.sleep(0.2)
        text_content = str(content.content.decode("utf-8"))
        res.append(text_content)

    if len(res) == 0:
        raise ValueError("No data obtained from the Arquivo API.")
    return res

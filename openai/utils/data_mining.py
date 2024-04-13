import json
from urllib.request import urlopen
import urllib.parse
from utils.common import get_content_arquivos


def website_data(
    keyword: list,
    yaml_data: dict,
    years: list = [2022, 2023],
    global_search: bool = False,
    ret_max: int = 10,
) -> dict:
    """JSON data search for the keyword, websites, and years passed on the API URL given.

    Args:
        keyword (list): Keyword to search for.
        yaml_data (dict): YAML data.
        years (list, optional): Years to specify the analysis from. Defaults to [2022, 2023].
        global_search (bool, optional): Defines if the search should be general or use scientific magazines only. Defaults to False.
        ret_max (int, optional): Number of searches retrieved. Defaults to 50.

    Returns:
        dict: Dictionary with each website and text content.
    """
    website = "" if global_search else yaml_data["articles_url"]
    keyword = format_keyword(keyword)
    files = response_api(yaml_data["api_url_text"], keyword, website, ret_max, years)
    return get_content_arquivos(files)


def response_api(
    api_url: str, keyword: str, website: str, ret_max: int, years: list
) -> str:
    """API response data obtainment and storage.

    Args:
        api_url (str): API URL to use for the data searching.
        keyword (str): Keyword to search in the API.
        website (str): Website to search for.
        ret_max (int): Number of searches retrieved
        years (list): Years to specify the analysis from.

    Returns:
        str: File directory saved.
    """
    try:
        # Construct the general url
        url = f"{api_url}?q={keyword}&maxItems={ret_max}"
        if website:
            url += f"&siteSearch={website}"

        # Add to the url the passed year, if exists
        url += f"&from={years[0]}&to={years[1]}"

        # Get the response
        response = urlopen(url)
    except:
        # Format keyword and url in case of error
        query = "%s" % (urllib.parse.quote(keyword),)
        url_divided = url.split(keyword)
        new_url = url_divided[0] + query + url_divided[1]
        response = urlopen(new_url)

    # Read Response Data to dictionary
    data_json = json.loads(response.read().decode("utf-8"))
    final_data = json.dumps(data_json, indent=4)
    return str(final_data)


def format_keyword(keyword: str) -> str:
    """Format the keyword for correct url search.

    Args:
        keyword (str): Keyword to format.

    Returns:
        str: Final keyword formatted.
    """
    if '"' not in keyword:
        return keyword

    return keyword.replace('"', "").replace('"', "%27").replace(" ", "%20")

import json, requests, time, glob, os
from os import walk
from urllib.request import urlopen
import urllib.parse
from unidecode import unidecode

API_URL = None


def json_search(
    keywords: list,
    config_level_dict: dict,
    api_url: str,
    writing_dir: str,
    init_year: int = 0,
    end_year: int = 0,
    search_level: int = 3,
    ret_max: int = 50,
) -> list:
    """JSON data search for the keyword, websites, and years passed on the API URL given.

    Args:
        keywords (list): Keyword to search for.
        config_level_dict (dict): Website searching through level configuration.
        api_url (str): API URL to use for the data searching.
        writing_dir (str): Directory to write the data in.
        init_year (int, optional): Initial year. Defaults to 0.
        end_year (int, optional): Final year. Defaults to 0.
        search_level (int, optional): Searching level. Defaults to 3.
        ret_max (int, optional): Number of searches retrieved. Defaults to 50.

    Returns:
        list: List of file directories constructed.
    """
    # Assert defining
    assert search_level in [1, 2, 3], "Search level must be an integer between 1 and 3!"
    assert (
        type(init_year) == int and type(end_year) == int
    ), "Initial and final year passed must be Integers!"
    assert (
        end_year >= init_year
    ), "Final year must be greater or equal than the initial year!"

    # Attribute the url to the global variable to avoid unnecessary parameter passing
    global API_URL
    API_URL = api_url

    # Get list for the defined year
    search_list = config_level_dict[search_level]

    # Range year usage defining
    use_years = init_year != 0 and end_year != 0

    # Clear the data from the directory
    clean_directory_files(writing_dir)

    list_files = []
    for website in search_list:
        for keyword in keywords:
            print("Searching for:", keyword)
            # Format the keyword
            keyword = format_keyword(keyword)

            # If no year condition, normal search
            if not use_years:
                time.sleep(0.2)
                file = check_file_exists(keyword, website, ret_max, writing_dir)
                if not file:
                    file = response_api(keyword, website, ret_max, writing_dir)
                list_files.append(file)
                continue

            # If year searching passed, search for all individually
            year = init_year
            while year != end_year + 1:
                print("\tYear:", year)
                time.sleep(0.2)
                file = check_file_exists(keyword, website, ret_max, writing_dir, year)
                if not file:
                    file = response_api(keyword, website, ret_max, writing_dir, year)
                list_files.append(file)
                year += 1

    return list_files


# FIXME: Possibly exists a library that does this automatically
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


def check_file_exists(
    keyword: str, website: str, writing_dir: str, year: int = None
) -> str:
    """Get the constructed URL to verify if already exists

    Args:
        keyword (str): Keyword to search in the API.
        website (str): Website to search for.
        writing_dir (str): Directory to write the data.
        year (int, optional): Year to search the data from. Defaults to None.

    Returns:
        str: File directory name.
    """
    # Save the JSON data in the directory defined
    directory = f"{writing_dir}\\{keyword}"

    if year:
        directory += f"_{year}"

    if website:
        # Get only the website name. 0 and 1 value is to avoid the "www" access
        split_value = 1 if "www" in website else 0
        website_def = website.split("//")[1].split(".")[split_value]
        directory += f"_{website_def}"

    directory += ".json"
    filenamess = next(walk("./data/json_files/correlation"), (None, None, []))[2]
    filenames = [unidecode(file) for file in filenamess]
    if unidecode(directory.split("/")[-1]) in filenames:
        print("Exists", directory)
        return directory
    return None


def response_api(
    keyword: str, website: str, ret_max: int, writing_dir: str, year: int = None
) -> str:
    """API response data obtainment and storage.

    Args:
        keyword (str): Keyword to search in the API.
        website (str): Website to search for.
        ret_max (int): Number of searches retrieved
        writing_dir (str): Directory to write the data.
        year (int, optional): Year to search the data from. Defaults to None.

    Returns:
        str: File directory saved.
    """
    try:
        # Construct the general url
        url = f"{API_URL}?q={keyword}&maxItems={ret_max}"
        if website:
            url += "&siteSearch={website}"

        # Add to the url the passed year, if exists
        if year:
            url += f"&from={year}&to={year + 1}"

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

    # Save the JSON data in the directory defined
    directory = f"{writing_dir}\\{keyword}"

    if year:
        directory += f"_{year}"

    if website:
        # Get only the website name. 0 and 1 value is to avoid the "www" access
        split_value = 1 if "www" in website else 0
        website_def = website.split("//")[1].split(".")[split_value]
        directory += f"_{website_def}"

    directory += ".json"
    save_file_data(str(final_data), directory, "w")
    return directory


def save_file_data(data: dict, file_dir: str, write_type: str = "w"):
    """Save the data in the desired directory.

    Args:
        data (dict): Data to save.
        file_dir (str): Directory to save the data.
        write_type (str, optional): Writing type, must be writing or append. Defaults to "w".
    """
    assert write_type in ["w", "a"], "Writing type defined invalid."
    file = open(file_dir, write_type)
    file.write(str(data))
    file.close()


def get_content(file: str) -> dict:
    """Get dictionary of all the websites obtained through the

    Args:
        file (str): File to retrieve all the websites and content from.

    Returns:
        dict: Dictionary with each website and text content.
    """
    dic = json.load(open(file))
    data = dic["response_items"]
    res = {}
    for value in data:
        content = requests.get(value["linkToExtractedText"])
        time.sleep(0.2)
        text_content = str(content.content.decode("utf-8"))
        res[(value["title"], value["linkToArchive"])] = text_content
    return res


def get_number_searches(file: str) -> int:
    """Get the number of searches of the given file.

    Args:
        file (str): File to retrieve all the websites and content from.

    Returns:
        int: Number of searches of the given file.
    """
    dic = json.load(open(file))
    return dic["estimated_nr_results"]


def clean_directory_files(directory: str):
    """Method to clear the directory where the data is being written.

    Args:
        directory (str): Directory to alter.
    """
    files = glob.glob(f"{directory}/*.json")
    for f in files:
        os.remove(f)

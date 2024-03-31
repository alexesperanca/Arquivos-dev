import json
from typing import Callable

JSON_SEARCH_FUNC = None
NUMBER_SEARCHES_FUNC = None
API_URL = None
DIRECTORY = None
SEARCH_LEVELS = None


def get_overall_results(*args):
    global JSON_SEARCH_FUNC, NUMBER_SEARCHES_FUNC, API_URL, DIRECTORY, SEARCH_LEVELS

    (
        api_url,
        ret_max,
        search_levels,
        directory,
        regions,
        nutrients_pt,
        nutrients_en,
        diseases_pt,
        diseases_en,
        json_search_func,
        get_number_searches_func,
    ) = args

    JSON_SEARCH_FUNC, NUMBER_SEARCHES_FUNC, API_URL, DIRECTORY, SEARCH_LEVELS = (
        json_search_func,
        get_number_searches_func,
        api_url,
        directory + "/overall",
        search_levels,
    )
    
    nutrients = list(zip(nutrients_pt, nutrients_en))
    diseases = list(zip(diseases_pt, diseases_en))

    res = {}
    res["regions"] = get_regions_overall(regions, nutrients)
    res["countries"] = get_countries_overall()
    res["nutrients"] = get_nutrients_overall(nutrients)
    res["diseases"] = get_diseases_overall(diseases)
    return res


def get_regions_overall(regions: list, nutrients: list) -> dict:
    """Get the value of searches from each region.

    Args:
        regions (list): Regions list.
        nutrients (list): Nutrients list.

    Returns:
        dict: Dictionary with each region and value.
    """
    res = {}
    for region in regions:
        print("----------", region, "----------")
        keywords = []
        for nutrient in nutrients: 
            for nutrient_lg in nutrient:
                keywords.append(f"{region} {nutrient_lg}")
        files = JSON_SEARCH_FUNC(
            keywords,
            SEARCH_LEVELS,
            API_URL,
            DIRECTORY,
            search_level = 3
        )
        res[region] = sum([NUMBER_SEARCHES_FUNC(file) for file in files])
    return res


def get_countries_overall() -> dict:
    """Get the value of searches from each region.

    Returns:
        dict: Dictionary with each country alpha2 code and value.
    """
    file = open(r"data\countries\countries_pt.json", "r", encoding="utf8")
    countries = json.load(file)
    file.close()
    
    # Values are decimal cause they were normalized by the number of times in a website the country is mentioned
    file = open(r"data\output\nutrients\nutrient_countries_code_values.json", "r", encoding="utf8")
    data = json.load(file)
    file.close()
    
    res = {}
    for entry in countries:
        code = entry["alpha2"]
        print("----------", code, "----------")
        value = 0
        for _, dict_values in data.items():
            value += dict_values.get(code, 0)
        if value != 0: res[code] = round(value)
    return res


def get_nutrients_overall(nutrients_list: list) -> dict:
    """Get the value of searches of each nutrient.

    Args:
        nutrients (list): Nutrients list.

    Returns:
        dict: Dictionary with each nutrient search value.
    """
    res = {}
    for nutrients in nutrients_list:
        print("----------", nutrients, "----------")
        files = JSON_SEARCH_FUNC(
            nutrients,
            SEARCH_LEVELS,
            API_URL,
            DIRECTORY,
            search_level = 3
        )
        res[nutrients[0]] = sum([NUMBER_SEARCHES_FUNC(file) for file in files])
    print(res)
    return res


def get_diseases_overall(diseases_list):
    """Get the value of searches of each disease.

    Args:
        diseases (list): Diseases list.

    Returns:
        dict: Dictionary with each disease search value.
    """
    res = {}
    for diseases in diseases_list:
        print("----------", diseases, "----------")
        files = JSON_SEARCH_FUNC(
            diseases,
            SEARCH_LEVELS,
            API_URL,
            DIRECTORY,
            search_level = 3
        )
        res[diseases[0]] = sum([NUMBER_SEARCHES_FUNC(file) for file in files])
    print(res)
    return res

import json
from unidecode import unidecode


def run_search_nutrients(*args) -> dict:
    """Get countries and wordcloud data of all the nutrients.

    Returns:
        dict: Dictionary with the words recurrence of each nutrient.
    """
    (
        api_url,
        ret_max,
        search_levels,
        directory,
        search_level,
        nutrients_pt,
        nutrients_en,
        json_search_func,
        get_content_func,
        get_recurrent_words_func,
        use_countries,
    ) = args

    countries = None
    res_size = 40
    if use_countries:
        res_size = 10
        countries = []
        for country_file in [
            "data\countries\countries_en.json",
            "data\countries\countries_pt.json",
        ]:
            file = open(country_file, "r", encoding="utf8")
            data = json.load(file)
            file.close()
            for entry in data:
                countries.append(unidecode(entry["name"].lower()))

    res = {}
    for idx, nutrient_pt in enumerate(nutrients_pt):
        files = json_search_func(
            [nutrient_pt, nutrients_en[idx]],
            search_levels,
            api_url,
            directory + f"/nutrients/",
            search_level=search_level,
            ret_max=ret_max,
        )

        res[nutrient_pt] = get_recurrent_words_func(files, get_content_func, countries, res_size)
    return res

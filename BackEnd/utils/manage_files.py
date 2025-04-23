import json


OUTPUT_FOLDER_PATH = r"data\output"


def save_dict_to_json(data: dict, filename: str):
    """Method to save a dictionary to a JSON file in the constant output folder.

    Args:
        data (dict): Dictionary with the correlation data.
        filename (str): Filename to write the content in.
    """
    file = open(rf"{OUTPUT_FOLDER_PATH}\{filename}", "w") 
    json.dump(data, file, indent=4, ensure_ascii=False)
    file.close()


def compute_correlation_relative_values(data: dict) -> dict:
    """Method to compute the relative values of the given dictionary.

    Args:
        data (dict): Dictionary with the correlation data.

    Returns:
        dict: Dictionary with the relative values.
    """
    res = {}
    for nut, regions in data.items():
        new_data = {}
        for year in regions[list(regions.keys())[0]]:
            year_data = {}
            for region in regions.keys():
                year_data[region] = regions[region][year]
            new_data[year] = year_data
        res[nut] = new_data

    for nut, nut_dict in res.items():
        for year, year_dict in nut_dict.items():
            values = list(year_dict.values())
            tenth = 10 ** (len(str(int(max(values)))))
            for region, value in year_dict.items():
                year_dict[region] = value / tenth
    return res


def fix_search_levels_values(data: dict) -> dict:
    """Method to fix the search levels data organization.

    Args:
        data (dict): Dictionary with the search levels data.

    Returns:
        dict: Dictionary with the fixed values.
    """
    res = {}
    for nut, _ in data[list(data.keys())[0]].items():
        new_dict = {}
        for level, level_dict in data.items():
            new_dict[level] = level_dict[nut]
        res[nut] = new_dict
    return res
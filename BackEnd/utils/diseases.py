import re, pprint
from os import walk
from typing import Callable


def search_diseases(*args) -> dict:
    """Method to search for the relevance of each nutrient to the given diseases.

    Returns:
        dict: Values of relevance of each nutrient in the given diseases.
    """
    (
        api_url,
        ret_max,
        search_levels,
        directory,
        search_level,
        nutrients_pt,
        nutrients_en,
        diseases_pt,
        diseases_en,
        init_year,
        end_year,
        json_search_func,
        get_content_func,
    ) = args

    keywords = diseases_pt + diseases_en

    # # FIXME: REMOVE THIS
    # path = r"C:\Users\alexa\Desktop\FACULDADE\Arquivos-dev\BackEnd\data\json_files\diseases"
    # filenames = next(walk(path), (None, None, []))[2]
    # files = [f"{path}\{file}" for file in filenames]

    # Get JSON data
    files = json_search_func(
        keywords,
        search_levels,
        api_url,
        directory + "/diseases",
        init_year,
        end_year,
        search_level=search_level,
        ret_max=ret_max,
    )

    # Group the data
    diseases = list(zip(diseases_pt, diseases_en))
    nutrients = list(zip(nutrients_pt, nutrients_en))

    res = {}
    for disease in diseases:
        # Define parameter year for while cycle
        year = init_year if init_year and end_year else None
        if year:
            year = init_year
            year_dict = {}
            while year <= end_year:
                # Get the files for the diseases
                disease_files = list(
                    filter(lambda file: valid_file(file, disease, str(year)), files)
                )
                print(year, "-", disease[0])
                year_dict[year] = get_nut_occurrences(
                    disease_files, nutrients, get_content_func
                )
                year += 1
            res[disease[0]] = year_dict
        else:
            # Get the files for the diseases
            disease_files = list(filter(lambda file: valid_file(file, disease), files))
            print(disease[0])
            res[disease[0]] = get_nut_occurrences(
                disease_files, nutrients, get_content_func
            )
    pprint.pprint(res)
    return res


def valid_file(file: str, disease: tuple, year: str = None) -> bool:
    """Method to validate if a file is valid.

    Args:
        file (str): File to validate.
        disease (tuple): Disease in analysis.
        year (int): Year in analysis. Defaults to None.

    Returns:
        bool: If the file is valid or not.
    """
    if year:
        return any(disease_lg in file and year in file for disease_lg in disease)
    return any(disease_lg in file for disease_lg in disease)


def get_nut_occurrences(
    files: list, nutrients: list, get_content_func: Callable
) -> dict:
    """Method that obtains the content of the files given and obtains the occurrences of each nutrient.
    The formula (Occurrences/N. searches) * Sites Occurrences is used for a better value analysis and avoid websites with various nutrient mentions.

    Args:
        files (list): File searches obtained.
        nutrients (list): Nutrients searched.
        get_content_func (Callable): Function to obtain the content from each website in the files.

    Returns:
        dict: Values of relevance of each nutrient in the given diseases.
    """
    res = {}
    for nutrient_lg in nutrients:
        value = 0
        # Split languages
        for idx, nutrient in enumerate(nutrient_lg):
            file = files[0] if idx == 0 else files[1]

            # Get all the websites from the file
            websites = get_content_func(file)
            occurrences = 0
            sites_appearances = 0
            for _, text in websites.items():
                matches = len(re.findall(nutrient, text, flags=re.I))
                if not matches:
                    continue
                occurrences += matches
                sites_appearances += 1

            # Method used to calculate the final value
            value += (occurrences / len(websites) + 1) * sites_appearances
        res[nutrient_lg[0]] = value
    pprint.pprint(res)
    return res

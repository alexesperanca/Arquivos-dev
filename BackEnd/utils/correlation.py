from typing import Callable
from os import walk
import pprint, os


def run_correlation(nutrient_type_search: str, *args) -> dict:
    """Correlation main method to obtain the values of each nutrient, region, and year.

    Args:
        nutrient_type_search (str): Nutrient type of analysis to search.

    Returns:
        dict: Correlation values between all the nutrients.
    """
    assert nutrient_type_search in [
        "E",
        "D",
        None,
    ], "Nutrient Type of Search must be 'E', 'D' or None, representing Excess, Deficiency or Nothing."

    (
        api_url,
        ret_max,
        search_levels,
        directory,
        search_level,
        regions,
        nutrients_pt,
        nutrients_en,
        init_year,
        end_year,
        json_search_func,
        get_number_searches_func,
    ) = args

    # Create the keywords by the construction of the nutrient with every city
    if nutrient_type_search == "E":
        pt_keyword, en_keyword = ("excesso", "excess")
    elif nutrient_type_search == "D":
        pt_keyword, en_keyword = ("deficiência", "deficiency")
    else:
        pt_keyword, en_keyword = None

    pt_keywords = [
        f"{region} {pt_keyword} {nutrient}"
        for region in regions
        for nutrient in nutrients_pt
    ]
    en_keywords = [
        f"{region} {en_keyword} {nutrient}"
        for region in regions
        for nutrient in nutrients_en
    ]
    keywords = pt_keywords + en_keywords

    # # FIXME: REMOVE THIS
    # path = r"C:\Users\alexa\Desktop\FACULDADE\Arquivos-dev\BackEnd\data\json_files\correlation"
    # filenames = next(walk(path), (None, None, []))[2]
    # files = [f"{path}\{file}" for file in filenames]

    # Get the correct directory
    directory = (
        f"{directory}/correlation/{pt_keyword}"
        if pt_keyword
        else f"{directory}/correlation/any"
    )

    # Get JSON data
    files = json_search_func(
        keywords,
        search_levels,
        api_url,
        directory + "/correlation",
        init_year,
        end_year,
        search_level,
        ret_max,
    )

    # Group the nutrients
    nutrients = list(zip(nutrients_pt, nutrients_en))

    return nutrient_region_correlation(
        files, regions, nutrients, get_number_searches_func, init_year, end_year
    )


def nutrient_region_correlation(
    files: list,
    regions: list,
    nutrients: list,
    get_number_searches: Callable,
    init_year: int = None,
    final_year: int = None,
) -> dict:
    """Construct the dictionary that correlates each nutrient, region and year given.

    Args:
        files (list): File searches obtained.
        regions (list): Regions searched.
        nutrients (list): Nutrients searched.
        get_number_searches (Callable): Function to obtain the number of searches from the file.
        init_year (int, optional): Initial year to search for. Defaults to None.
        final_year (int, optional): Final year to search for. Defaults to None.

    Returns:
        dict: Correlation values between all the nutrients.
    """
    res = {}

    for nutrient in nutrients:
        region_dict = {}
        for region in regions:
            # Define parameter year for while cycle
            year = init_year if init_year and final_year else None
            if year:
                year_dict = {}

                while year <= final_year:
                    # Get a list with the files that contain the year, the region, and the searching nutrient in the list
                    n_nut_region_year = get_value_searches(
                        files, [str(year), region, nutrient], get_number_searches
                    )

                    # Get the total of files in the year of the region, so we get the relative value according to the region (Avoid the influence of big regions)
                    n_region_year = get_value_searches(
                        files, [str(year), region], get_number_searches
                    )

                    # Calculate the number of relative searches associated with the size of the region data
                    value = (
                        0
                        if not n_nut_region_year
                        else (n_nut_region_year / n_region_year) * 100
                    )
                    year_dict[year] = value
                    year += 1

                region_dict[region] = year_dict
            else:
                # Get a list with the region and the searching nutrient in the list
                n_nutrient_region = get_value_searches(
                    files, [region, nutrient], get_number_searches
                )

                # Get the total of files in the year of the region, so we get the relative value according to the region (Avoid the influence of big regions)
                n_region = get_value_searches(files, [region], get_number_searches)

                # Calculate the number of relative searches associated with the size of the region data
                value = (
                    0 if not n_nutrient_region else (n_nutrient_region / n_region) * 100
                )
                region_dict[region] = value
            res[nutrient[0]] = region_dict
    pprint.pprint(res)
    return res


def get_value_searches(
    files: list,
    conditions: list,
    get_number_searches: Callable,
) -> int:
    """Get the total of searches from the desired conditions in all the files.

    Args:
        files (list): File searches obtained.
        conditions (list): Conditions passed to filter the files.
        get_number_searches (Callable): Function to obtain the number of searches from the file.

    Returns:
        int: Number of total searches from the files that pass in the conditions.
    """
    res = 0
    for file in files:
        # Condition to verify if we should count the file
        add = True
        for condition in conditions:
            if type(condition) == tuple:
                if not any(nut_lg in file for nut_lg in condition):
                    add = False
            else:
                if condition not in file:
                    add = False

        # If all the conditions are verified, we add its value
        if add:
            res += get_number_searches(file)

    return res

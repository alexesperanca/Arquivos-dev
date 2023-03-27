import os, pprint, re
from typing import Callable


def run_nutritional_issues(*args) -> dict:
    """Main method to verify the year correlation in the mention of each issue with nutritional problems.

    Returns:
        dict: Year correlation of each nutrient number of mentions to relevant issues.
    """
    (
        api_url,
        ret_max,
        search_levels,
        directory,
        level,
        nutrients_pt,
        nutrients_en,
        issues_pt,
        issues_en,
        init_year,
        end_year,
        json_search_func,
        get_content_func,
    ) = args

    # Get the correct subdirectory
    directory = directory + "/nutritional_issues"

    # Group the data
    nutrients = list(zip(nutrients_pt, nutrients_en))
    issues = list(zip(issues_pt, issues_en))

    res = {}
    for nutrient in nutrients:
        # Create folder to write the content
        subdirectory = directory + f"/{nutrient[0]}"
        if not os.path.exists(subdirectory):
            os.makedirs(subdirectory)

        # Get the correct keywords
        keywords = ["problemas " + nutrient[0], nutrient[1] + " problems"]

        # Get JSON data
        files = json_search_func(
            keywords,
            search_levels,
            api_url,
            subdirectory,
            init_year,
            end_year,
            search_level=level,
            ret_max=ret_max,
        )

        year = init_year
        year_dict = {}
        while year <= end_year:
            # Get the files for the current year
            year_searches = list(filter(lambda file: str(year) in file, files))

            # Get the number of mentions of each issue and the number of websites analyzed
            values = get_mentions_searches(year_searches, issues, get_content_func)

            year_dict[year] = values
            year += 1
        pprint.pprint(year_dict)
        res[nutrient[0]] = year_dict
    pprint.pprint(res)
    return res


def get_mentions_searches(
    files: list, issues: list, get_content_func: Callable
) -> dict:
    """Method to obtain from certain files the relative value of matches for the issues given.

    Args:
        files (list): Files with websites to search for the issues.
        issues (list): Issues to obtain the number of matches.
        get_content_func (Callable): Function to obtain the content from a website.

    Returns:
        dict: Issues relative matches.
    """
    # Initialize the important variables
    n_websites = 0
    issues_matches = {issue[0]: 0 for issue in issues}
    issues_sites = {issue[0]: 0 for issue in issues}

    for file in files:
        # Get the websites and the content
        websites = get_content_func(file)
        n_websites += len(websites) + 1

        # Iterate through all the websites and issues
        for _, text in websites.items():
            for issue in issues:
                # Construct the regex expression and search in the text the incidence. Division of the regex due to issue with adding both words.
                n_pt_matches = re.findall(issue[0], text.lower())
                n_en_matches = re.findall(issue[1], text.lower())
                n_matches = n_pt_matches + n_en_matches

                if not n_matches:
                    continue

                issues_matches[issue[0]] += len(n_matches) + 1
                issues_sites[issue[0]] += 1

    # Modify the matches to its relative values
    return dict(
        map(
            lambda item: (item[0], (item[1] / n_websites) * issues_sites[item[0]]),
            issues_matches.items(),
        )
    )

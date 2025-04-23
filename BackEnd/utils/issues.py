import os, json, re, pprint
from unidecode import unidecode
from itertools import islice
from typing import Callable


JSON_STOPWORDS_PATH = "data\stopwords\stopwords.json"
MONTHS = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
]


def run_issues(*args) -> dict:
    """Main method to obtain the most recurrent words in when searching for global and local issues.

    Returns:
        dict: _description_
    """
    (
        api_url,
        ret_max,
        search_levels,
        directory,
        level,
        issues_pt,
        issues_en,
        init_year,
        end_year,
        json_search_func,
        get_content_func,
    ) = args

    # Group the issues
    issues = []
    for idx, issue in enumerate(issues_pt):
        issues.append(issue)
        issues.append(issues_en[idx])

    # Get the correct subdirectory
    directory = directory + "/issues"

    res = {}
    for issue in issues:
        subdirectory = directory + f"/{issue}"

        # Create folder to write the content
        if not os.path.exists(subdirectory):
            os.makedirs(subdirectory)

        # Define parameter year for while cycle
        year = init_year if init_year and end_year else None
        if year:
            # Get JSON data
            files = json_search_func(
                [issue],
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
                # Get the files for the diseases
                search_files = list(filter(lambda file: str(year) in file, files))

                # Get the most recurrent words in the obtained files for each issue
                year_dict[year] = get_recurrent_words(search_files, get_content_func)
                year += 1
            res[issue] = year_dict
        else:
            # Get JSON data
            files = json_search_func(
                [issue],
                search_levels,
                api_url,
                subdirectory,
                search_level=level,
                ret_max=ret_max,
            )

            # Get the most recurrent words in the obtained files for each issue
            res[issue] = get_recurrent_words(files, get_content_func)

    pprint.pprint(res)
    return res


def get_recurrent_words(
    files: list, get_content_func: Callable, words_to_search: list = None, result_size: int = 40
) -> dict:
    """Method to obtain the most recurrent words of each file, filtering the stopwords and words under 4 characters length.

    Args:
        files (list): Files to retain the most recurrent words.
        get_content_func (Callable): Function to obtain the content from each website in the files.
        words_to_search (list): Search specific words in the text. Defaults to None
        result_size (int): Search specific words in the text. Defaults to None

    Returns:
        dict: Dictionary with the top 20 words most mentioned in the websites.
    """
    # Get the stopwords
    with open(JSON_STOPWORDS_PATH, "r", encoding="utf-8") as stopwords_file:
        stopwords = json.load(stopwords_file)

    all_words = {}
    for file in files:
        # Get the websites and the content
        websites = get_content_func(file)
        n_websites = len(websites) + 1

        words = {}
        for _, text in websites.items():
            matches = re.findall("\w+", text.lower())

            if words_to_search:
                matches_filtered = list(
                    filter(
                        lambda match: unidecode(match.lower()) in words_to_search,
                        matches,
                    )
                )
            else:
                # Match must not be a stopword, lower than 4 characters, a number, or a month
                matches_filtered = list(
                    filter(
                        lambda match: match not in stopwords
                        and len(match) >= 4
                        and not match.isdigit()
                        and match not in MONTHS,
                        matches,
                    )
                )
            set_matches = list(set(matches_filtered))
            for match in set_matches:
                # Number of matches of the match
                occurrences_match = matches_filtered.count(match)
                if match in words:
                    occurrences, sites_appearances = words[match]

                    # Increase the occurrences and sites appearances
                    occurrences += occurrences_match
                    sites_appearances += 1
                    words[match] = (occurrences, sites_appearances)
                else:
                    words[match] = (occurrences_match, 1)

        # Get the final and correct value
        words = dict(
            map(
                lambda item: (item[0], _calculate_final_value(item[1], n_websites)),
                words.items(),
            )
        )

        # Join the dictionaries
        all_words = all_words | words

    # Order the dictionary and return the 10 most
    sorted_dict = dict(
        sorted(all_words.items(), key=lambda item: item[1], reverse=True)
    )
    return dict(islice(sorted_dict.items(), result_size))


def _calculate_final_value(item: tuple, total_sites: int) -> int:
    """Calculate the relative value using the keyword occurrences, websites appearances, and total websites analyzed.
    The formula consists in: (keyword occurrences / total websites analyzed) * websites appearances.

    Args:
        item (tuple): Item matches and websites appearances.
        total_sites (int): Total number of websites analyzed.

    Returns:
        int: Final relative value.
    """
    matches, sites_appearances = item
    return (matches / total_sites) * sites_appearances

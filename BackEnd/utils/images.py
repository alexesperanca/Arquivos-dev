import json


def run_search_images(*args) -> dict:
    """Get the images of the parameters passed.

    Returns:
        dict: Dictionary with the nutrients and 20 principal images.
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
    ) = args

    files = json_search_func(
        nutrients_en,
        search_levels,
        api_url,
        directory + f"/images/",
        search_level=search_level,
        ret_max=ret_max,
    )

    res = {}
    for idx, file in enumerate(files):
        with open(file, "r") as file:
            file_data = json.load(file)["responseItems"]
        res[nutrients_pt[idx]] = [details["imgLinkToArchive"] for details in file_data]

    return res

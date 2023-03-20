from typing import Callable
import pprint

# FIXME: Not needed for the correlation, but possibly for other cases
def get_data(files: list, get_content_function: Callable) -> dict:
    """Retrieve data from the files path passed.

    Args:
        files (list): File path list.
        get_content_function (Callable): Function to retrieve the data.
        year (int): Year to retrieve the data from.

    Returns:
        dict: Data obtained from the files.
    """
    res = {}
    for file in files:
        res |= get_content_function(file)
    return res


def nutrient_region_correlation(
    files: list,
    regions: list,
    nutrients: list,
    init_year: int = None,
    final_year: int = None,
):
    year = init_year if init_year else None
    res = {}

    for nutrient in nutrients:
        nut_dict = {}
        for region in regions:
            region_dict = {}
            if year:
                year_dict = {}

                while year <= final_year:
                    # Get a list with the files that contain the year, the region, and the searching nutrient in the list
                    n_final_files = len(
                        [
                            file
                            for file in files
                            if str(year) in file
                            and region in file
                            and any(nut_lg in file for nut_lg in nutrient)
                        ]
                    )

                    # Get the total of files in the year of the region, so we get the relative value according to the region (Avoid the influence of big regions)
                    n_files_region_year = len(
                        [file for file in files if str(year) in file and region in file]
                    )

                    # Calculate the number of relative files associated with the size of the region data
                    value = 0 if not n_files_region_year else (n_final_files / n_files_region_year) * 100
                    year_dict[year] = value
                    year += 1

                region_dict[region] = year_dict
            else:
                # Get a list with the region and the searching nutrient in the list
                files_region = len(
                    [
                        file
                        for file in files
                        if region in file and any(nut_lg in file for nut_lg in nutrient)
                    ]
                )

                # Get the total of files in the year of the region, so we get the relative value according to the region (Avoid the influence of big regions)
                n_files_region = len([file for file in files if region in file])

                # Add the number of files identified with the respective region and constraints
                value = 0 if not n_files_region else (files_region / n_files_region) * 100
                region_dict[region] = value

        res[nutrient[0]] = nut_dict
    
    pprint.pprint(res)
    return res

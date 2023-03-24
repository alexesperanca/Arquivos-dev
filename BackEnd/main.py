from os import walk
import yaml
from utils import data_mining, correlation


def run_correlation(nutrient_type_search: str, *args):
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
    ) = args

    # Create the keywords by the construction of the nutrient with every city
    if nutrient_type_search == "E":
        pt_keyword, en_keyword = ("excesso", "excess")
    elif nutrient_type_search == "D":
        pt_keyword, en_keyword = ("deficiência", "deficiency")
    else:
        pt_keyword, en_keyword = None

    pt_keywords = [f"{region} {pt_keyword} {nutrient}" for region in regions for nutrient in nutrients_pt]
    en_keywords = [f"{region} {en_keyword} {nutrient}" for region in regions for nutrient in nutrients_en]
    keywords = pt_keywords + en_keywords

    # FIXME: REMOVE THIS
    path = r"C:\Users\alexa\Desktop\FACULDADE\Arquivos-dev\BackEnd\data\json_files"
    filenames = next(walk(path), (None, None, []))[2]
    files = [f"{path}\{file}" for file in filenames]

    # Get JSON data
    # files = data_mining.json_search(
    #     keywords,
    #     search_levels,
    #     api_url,
    #     directory,
    #     init_year,
    #     end_year,
    #     search_level,
    #     ret_max,
    # )

    # Group the nutrients
    nutrients = list(zip(nutrients_pt, nutrients_en))
    
    data = correlation.nutrient_region_correlation(
        files, regions, nutrients, data_mining.get_number_searches, init_year, end_year
    )
    return data


def main():
    # Read YAML file to get the configurations
    with open("config.yaml", "r") as file:
        config = yaml.safe_load(file)

    search_config = config["search"]
    (
        api_url,
        ret_max,
        keywords,
        years,
        search_levels,
        directory,
        search_level,
        regions,
        nutrients_pt,
        nutrients_en,
    ) = (
        config["api_url"],
        config["ret_max"],
        search_config["keywords"],
        search_config["years"],
        search_config["levels"],
        search_config["directory"],
        search_config["search_level"],
        search_config["regions"],
        search_config["nutrients_pt"],
        search_config["nutrients_en"],
    )

    # Year split
    init_year, end_year = (years[0], years[1])

    # Get the correlation content
    run_correlation(
        "E",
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
    )


if __name__ == "__main__":
    main()

import yaml
from utils import (
    data_mining,
    correlation,
    issues,
    manage_files,
    diseases,
    search_levels,
    nutritional_issues
)


FUNC_JSON_SEARCH = data_mining.json_search


def main():
    # Read YAML file to get the configurations
    with open("config.yaml", "r") as file:
        config = yaml.safe_load(file)

    search_config = config["search"]
    (
        api_url,
        ret_max,
        years,
        search_levels_dict,
        directory,
        search_level,
        regions,
        nutrients_pt,
        nutrients_en,
        diseases_pt,
        diseases_en,
        issues_pt,
        issues_en,
    ) = (
        config["api_url"],
        config["ret_max"],
        search_config["years"],
        search_config["levels"],
        search_config["directory"],
        search_config["search_level"],
        search_config["regions"],
        search_config["nutrients_pt"],
        search_config["nutrients_en"],
        search_config["diseases_pt"],
        search_config["diseases_en"],
        search_config["issues_pt"],
        search_config["issues_en"],
    )

    # Year split
    init_year, end_year = (years[0], years[1])

    # Get the correlation content
    # correlation_data = correlation.run_correlation(
    #     "D",
    #     api_url,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     regions,
    #     nutrients_pt,
    #     nutrients_en,
    #     init_year,
    #     end_year,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_number_searches
    # )

    # manage_files.save_dict_to_json(correlation_data, "./correlation/deficiency_correlation_values")

    # # Get the correlation content
    # correlation_data = correlation.run_correlation(
    #     "E",
    #     api_url,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     regions,
    #     nutrients_pt,
    #     nutrients_en,
    #     init_year,
    #     end_year,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_number_searches
    # )

    # manage_files.save_dict_to_json(correlation_data, "./correlation/excess_correlation_values")

    # # Get the correlation content
    # correlation_data = correlation.run_correlation(
    #     None,
    #     api_url,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     regions,
    #     nutrients_pt,
    #     nutrients_en,
    #     init_year,
    #     end_year,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_number_searches
    # )

    # manage_files.save_dict_to_json(correlation_data, "./correlation/any_correlation_values")

    # Get the correlation content
    # correlation_data = correlation.run_correlation(
    #     None,
    #     api_url,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     regions,
    #     nutrients_pt,
    #     nutrients_en,
    #     None,
    #     None,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_number_searches
    # )

    # manage_files.save_dict_to_json(correlation_data, "./correlation/correlation_values") #TODO: DONE

    # Get the diseases content
    diseases_data = diseases.search_diseases(
        api_url,
        ret_max,
        search_levels_dict,
        directory,
        search_level,
        nutrients_pt,
        nutrients_en,
        diseases_pt,
        diseases_en,
        init_year,
        end_year,
        FUNC_JSON_SEARCH,
        data_mining.get_content,
    )

    manage_files.save_dict_to_json(diseases_data, "./diseases/diseases_year_values")

    # Get the diseases content
    diseases_data = diseases.search_diseases(
        api_url,
        ret_max,
        search_levels_dict,
        directory,
        search_level,
        nutrients_pt,
        nutrients_en,
        diseases_pt,
        diseases_en,
        None,
        None,
        FUNC_JSON_SEARCH,
        data_mining.get_content,
    )

    manage_files.save_dict_to_json(diseases_data, "./diseases/diseases_values")

    # Get the search levels difference
    search_levels_data = search_levels.run_search_by_levels(
        api_url,
        ret_max,
        search_levels_dict,
        directory,
        nutrients_pt,
        nutrients_en,
        init_year,
        end_year,
        FUNC_JSON_SEARCH,
        data_mining.get_number_searches
    )

    manage_files.save_dict_to_json(search_levels_data, "./search_levels/search_level_values")

    # Get the search of local and worldwide issues
    issues_data = issues.run_issues(
        api_url,
        ret_max,
        search_levels_dict,
        directory,
        search_level,
        issues_pt,
        issues_en,
        init_year,
        end_year,
        FUNC_JSON_SEARCH,
        data_mining.get_content,
    )

    manage_files.save_dict_to_json(issues_data, "./issues/issues_year_values")

    # Get the search of local and worldwide issues
    issues_data = issues.run_issues(
        api_url,
        ret_max,
        search_levels_dict,
        directory,
        search_level,
        issues_pt,
        issues_en,
        None,
        None,
        FUNC_JSON_SEARCH,
        data_mining.get_content,
    )

    manage_files.save_dict_to_json(issues_data, "./issues/issues_values")

    # Get the search of local and worldwide issues
    nutritional_issues_data = nutritional_issues.run_nutritional_issues(
        api_url,
        ret_max,
        search_levels_dict,
        directory,
        search_level,
        nutrients_pt,
        nutrients_en,
        issues_pt,
        issues_en,
        init_year,
        end_year,
        FUNC_JSON_SEARCH,
        data_mining.get_content,
        main_search = "nutrients"
    )

    manage_files.save_dict_to_json(nutritional_issues_data, "./nutrients_issues/nutrients_of_issues_values")

    # Get the search of local and worldwide issues
    nutritional_issues_data = nutritional_issues.run_nutritional_issues(
        api_url,
        ret_max,
        search_levels_dict,
        directory,
        search_level,
        nutrients_pt,
        nutrients_en,
        issues_pt,
        issues_en,
        init_year,
        end_year,
        FUNC_JSON_SEARCH,
        data_mining.get_content,
        main_search = "issues"
    )

    manage_files.save_dict_to_json(nutritional_issues_data, "./nutrients_issues/issues_of_nutrients_values")


if __name__ == "__main__":
    main()

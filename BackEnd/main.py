import yaml
from utils import (
    data_mining,
    correlation,
    issues,
    manage_files,
    diseases,
    search_levels,
    nutritional_issues,
    images,
    nutrients,
    overall_results
)


FUNC_JSON_SEARCH = data_mining.json_search


def main():
    # Read YAML file to get the configurations
    with open("config.yaml", "r") as file:
        config = yaml.safe_load(file)

    search_config = config["search"]
    (
        api_url_text,
        api_url_images,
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
        config["api_url_text"],
        config["api_url_images"],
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
    
    overall_res = overall_results.get_overall_results(
        api_url_text,
        ret_max,
        search_levels_dict,
        directory,
        regions,
        nutrients_pt,
        nutrients_en,
        diseases_pt,
        diseases_en,
        FUNC_JSON_SEARCH,
        data_mining.get_number_searches
    )
    
    manage_files.save_dict_to_json(overall_res, "./overall/overall_values.json")
    
    # files = data_mining.json_search(
    #     ["aliment"],
    #     search_levels_dict,
    #     api_url_images,
    #     directory + f"/images/",
    #     search_level=3,
    #     ret_max=20,
    # )
    # import json, requests, shutil 
    # for file in files:
    #     with open(file, "r") as file:
    #         file_data = json.load(file)["responseItems"]
        
    #     image_n = 1
    #     for image in file_data:
    #         try:
    #             res = requests.get(image["imgLinkToArchive"], stream = True)
    #             if res.status_code == 200:
    #                 fileopen = f"data\output\image_{image_n}.png"
    #                 with open(fileopen,'wb') as f:
    #                     shutil.copyfileobj(res.raw, f)
    #                 print('Image sucessfully Downloaded: ',fileopen)
    #             else:
    #                 print('Image Couldn\'t be retrieved')
    #             image_n += 1
    #         except:
    #             continue
    
    # images_data = images.run_search_images(
    #     api_url_images,
    #     20,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     nutrients_pt,
    #     nutrients_en,
    #     FUNC_JSON_SEARCH
    # )
    
    # manage_files.save_dict_to_json(images_data, "./images/nutrient_images")
    
    # images_data = images.run_search_images(
    #     api_url_images,
    #     20,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     diseases_pt,
    #     diseases_en,
    #     FUNC_JSON_SEARCH
    # )
    
    # manage_files.save_dict_to_json(images_data, "./images/diseases_images")
    
    # nutrients_wordcloud = nutrients.run_search_nutrients(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     nutrients_pt,
    #     nutrients_en,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_content,
    #     issues.get_recurrent_words,
    #     False
    # )
    
    # manage_files.save_dict_to_json(nutrients_wordcloud, "./nutrients/nutrient_wordcloud")
    
    # nutrient_countries = nutrients.run_search_nutrients(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     nutrients_pt,
    #     nutrients_en,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_content,
    #     issues.get_recurrent_words,
    #     True
    # )
    
    # manage_files.save_dict_to_json(nutrient_countries, "./nutrients/nutrient_countries")

    # Get the correlation content
    # correlation_data = correlation.run_correlation(
    #     "D",
    #     api_url_text,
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
    #     api_url_text,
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
    #     api_url_text,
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
    #     api_url_text,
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

    # manage_files.save_dict_to_json(correlation_data, "./correlation/correlation_values")

    # Get the diseases content
    # diseases_data = diseases.search_diseases(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     nutrients_pt,
    #     nutrients_en,
    #     diseases_pt,
    #     diseases_en,
    #     init_year,
    #     end_year,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_content,
    # )

    # manage_files.save_dict_to_json(diseases_data, "./diseases/diseases_year_values")

    # Get the diseases content
    # diseases_data = diseases.search_diseases(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     nutrients_pt,
    #     nutrients_en,
    #     diseases_pt,
    #     diseases_en,
    #     None,
    #     None,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_content,
    # )

    # manage_files.save_dict_to_json(diseases_data, "./diseases/diseases_values")

    # Get the search levels difference
    # search_levels_data = search_levels.run_search_by_levels(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     nutrients_pt,
    #     nutrients_en,
    #     init_year,
    #     end_year,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_number_searches
    # )

    # manage_files.save_dict_to_json(search_levels_data, "./search_levels/search_level_values")

    # Get the search of local and worldwide issues
    # issues_data = issues.run_issues(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     issues_pt,
    #     issues_en,
    #     init_year,
    #     end_year,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_content,
    # )

    # manage_files.save_dict_to_json(issues_data, "./issues/issues_year_values")

    # Get the search of local and worldwide issues
    # issues_data = issues.run_issues(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     issues_pt,
    #     issues_en,
    #     None,
    #     None,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_content,
    # )

    # manage_files.save_dict_to_json(issues_data, "./issues/issues_values")

    # Get the search of local and worldwide issues
    # nutritional_issues_data = nutritional_issues.run_nutritional_issues(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     nutrients_pt,
    #     nutrients_en,
    #     issues_pt,
    #     issues_en,
    #     init_year,
    #     end_year,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_content,
    #     main_search = "nutrients"
    # )

    # manage_files.save_dict_to_json(nutritional_issues_data, "./nutrients_issues/nutrients_of_issues_values")

    # Get the search of local and worldwide issues
    # nutritional_issues_data = nutritional_issues.run_nutritional_issues(
    #     api_url_text,
    #     ret_max,
    #     search_levels_dict,
    #     directory,
    #     search_level,
    #     nutrients_pt,
    #     nutrients_en,
    #     issues_pt,
    #     issues_en,
    #     init_year,
    #     end_year,
    #     FUNC_JSON_SEARCH,
    #     data_mining.get_content,
    #     main_search = "issues"
    # )

    # manage_files.save_dict_to_json(nutritional_issues_data, "./nutrients_issues/issues_of_nutrients_values")


if __name__ == "__main__":
    main()
    import json, pprint
    from unidecode import unidecode
    
    # for filename in ["any_correlation_values", "deficiency_correlation_values", "excess_correlation_values"]:
    #     with open(f"data\output\correlation\{filename}.json", "r") as file:
    #         data = json.load(file)
        
    #     res = {}
    #     for nut, regions in data.items():
    #         new_data = {}
    #         for year in regions[list(regions.keys())[0]]:
    #             year_data = {}
    #             for region in regions.keys():
    #                 year_data[region] = regions[region][year]
    #             new_data[year] = year_data
    #         res[nut] = new_data
        
    #     for nut, nut_dict in res.items():
    #         for year, year_dict in nut_dict.items():
    #             values = list(year_dict.values())
    #             tenth = 10 ** (len(str(int(max(values)))))
    #             for region, value in year_dict.items():
    #                 year_dict[region] = value/tenth
        
    #     manage_files.save_dict_to_json(res, f"./correlation/new_{filename}_v02")
    
    # # -----------------------------------------------------------------------------------------------------------
    
    # with open(r"data\output\nutrients\nutrient_countries.json", "r") as file:
    #         data = json.load(file)
    
    # with open(r"data\countries\countries_pt.json", "r", encoding="utf-8") as countries_file:
    #         countries = json.load(countries_file)
    
    # countries_code = {unidecode(country["name"].lower()) : country["alpha2"] for country in countries}
    
    # for nut, nut_dict in data.items():
    #     new_values = {}
    #     for country, value in nut_dict.items():
    #         new_values[countries_code[country]] = value
    #     data[nut] = new_values
    
    # manage_files.save_dict_to_json(data, f"./nutrients/new_nutrient_countries")
    
    # # -----------------------------------------------------------------------------------------------------------

    # with open(r"data\output\search_levels\search_level_values.json", "r") as file:
    #     data = json.load(file)

    # res = {}
    # for nut, nut_dict in data[list(data.keys())[0]].items():
    #     new_dict = {}
    #     for level, level_dict in data.items():
    #         new_dict[level] = level_dict[nut]
    #     res[nut] = new_dict
    
    # manage_files.save_dict_to_json(res, f"./search_levels/new_search_level_values_v02")
    
    # # -----------------------------------------------------------------------------------------------------------

    # with open(r"data\output\diseases\diseases_values.json", "r") as file:
    #     data = json.load(file)

    # res = {}
    # for disease in data[list(data.keys())[0]].keys():
    #     new_dict = {}
    #     for nut in data.keys():
    #         new_dict[nut] = data[nut][disease]
    #     res[disease] = new_dict
    
    # manage_files.save_dict_to_json(res, "new_diseases_values.json")
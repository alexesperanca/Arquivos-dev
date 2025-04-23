def run_search_by_levels(*args) -> dict:
    """Get the number of searches of each nutrient in the possible levels of investigation and years passed.

    Returns:
        dict: Dictionary with the number of nutrient searches in each level and year.
    """
    (
        api_url,
        ret_max,
        search_levels,
        directory,
        nutrients_pt,
        nutrients_en,
        init_year,
        end_year,
        json_search_func,
        get_number_searches_func,
    ) = args

    # Group the nutrients
    nutrients = list(zip(nutrients_pt, nutrients_en))

    res = {}
    for level in search_levels.keys():
        nutrient_dict = {}
        for nutrient in nutrients:
            # Get JSON data
            files = json_search_func(
                nutrient,
                search_levels,
                api_url,
                directory + f"/search_levels/{level}",
                init_year,
                end_year,
                search_level=level,
                ret_max=ret_max,
            )
            
            year = init_year
            year_dict = {}
            total_searches = 0
            while year <= end_year:
                # Filter the files of the year and get the number of websites in that file 
                year_files = list(filter(lambda file: str(year) in file, files))
                value = sum([get_number_searches_func(file) for file in year_files])
                total_searches += value
                year_dict[year] = value
                year += 1
                
            # Relativize the values obtained by the total number of searches
            print(year_dict)
            final_year_dict = {}
            if total_searches > 0:
                final_year_dict = {key: (value/total_searches) * 100 for key, value in year_dict.items()}
            nutrient_dict[nutrient[0]] = final_year_dict
        res[level] = nutrient_dict
    return res

import json


OUTPUT_FOLDER_PATH = "data\output"


def save_dict_to_json(data: dict, filename: str):
    """Method to save a dictionary to a JSON file in the constant output folder.

    Args:
        data (dict): Dictionary with the correlation data.
        filename (str): Filename to write the content in.
    """
    file = open(f"{OUTPUT_FOLDER_PATH}\{filename}", "w") 
    json.dump(data, file, indent=4, ensure_ascii=False)
    file.close()

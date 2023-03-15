from typing import Callable

def get_data(files: list, get_content: Callable):
    res = {}
    for file in files:
        res |= get_content(file)
    print(res.keys())
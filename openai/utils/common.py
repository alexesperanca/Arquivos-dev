def get_new_user_id(user_ids: list) -> int:
    """Basic method to obtain an unique user ID.

    Args:
        user_ids (list): Current user IDs.

    Returns:
        int: Unique user ID.
    """
    if not user_ids:
        return 1
    max_id = max(user_ids)
    return max_id + 1

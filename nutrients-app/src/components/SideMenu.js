import { Link } from 'react-router-dom';
import { Menu } from 'antd';

import navigation from '../json/navigation.json';

const SideMenu = () => {
  const getLink = (route, label) => {
    return (
      <Link to={route}>
        <span>{label}</span>
      </Link>
    );
  };

  const getItems = (items) => {
    return items.map((entry) => ({
      key: entry.key,
      ...(entry.route ? { label: getLink(entry.route, entry.label) } : { label: entry.label }),
      ...(entry.children && { children: getItems(entry.children) }),
    }));
  };

  const items = getItems(navigation);

  return (
    <Menu
      theme="dark"
      mode="inline"
      items={items}></Menu>
  );
};

export default SideMenu;

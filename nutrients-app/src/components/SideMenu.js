import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'antd';

import navigation from '../json/navigation.json';

const SideMenu = () => {
  const getLink = (label) => {
    const route = label.replace(/\s+/g, '-').toLowerCase();

    return (
      <Link to={route}>
        <span>{label}</span>
      </Link>
    );
  };
  

  const getItems = (items) => {
    return items.map((entry) => ({
      key: entry.label.replace(/\s+/g, '-').toLowerCase(),
      ...(entry.route ? { label: getLink(entry.label) } : { label: entry.label }),
      ...(entry.children && { children: getItems(entry.children) }),
    }));
  };

  const items = getItems(navigation);

  return (
    <Menu
      theme="light"
      mode="inline"
      items={items}></Menu>
  );
};

export default SideMenu;

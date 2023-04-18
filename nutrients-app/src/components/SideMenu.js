import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'antd';

import navigation from '../json/navigation.json';

const SideMenu = () => {
  const getLink = (route, label) => {
    return (
      <Link key={route} to={route}>
        <span>{label}</span>
      </Link>
    );
  };

  const getItems = (items) => {
    return items.map((entry) => ({
      key: `${entry.key}`,
      ...(entry.route ? { label: getLink(entry.key, entry.label) } : { label: entry.label }),
      ...(entry.children && { children: getItems(entry.children) }),
    }));
  };

  const items = getItems(navigation);

  console.log(items);

  console.log(useLocation());
  return (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[useLocation().pathname]}
      items={items}></Menu>
  );
};

export default SideMenu;

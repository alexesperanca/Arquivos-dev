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
      ...(entry.parent ? { style: { fontWeight: 'bold' } } : { style: { fontWeight: 'normal' } }),
    }));
  };

  const items = getItems(navigation);

  return (
    <Menu
      mode="inline"
      style={{ backgroundColor: '#b8b7a3' }}
      selectedKeys={[useLocation().pathname]}
      items={items}></Menu>
  );
};

export default SideMenu;

import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'antd';
import styles from "./MainMenu.module.css"
import navigation from '../json/navigation.json';

const MainMenu = () => {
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
      ...(entry.parent ? { style: { fontWeight: 'normal', fontSize: '1.25em' } } : { style: { fontWeight: 'normal', fontSize:'1em' } }),
    }));
  };

  const items = getItems(navigation);

  return (
    <Menu
      mode="horizontal"
      className={styles.menu}
      selectedKeys={[useLocation().pathname]}
      items={items}></Menu>
  );
};

export default MainMenu;

import { Link, useLocation } from 'react-router-dom';
import { Flex, Menu } from 'antd';
import styles from "./MainMenu.module.css"
import navigation from '../json/navigation.json';

const MainMenu = () => {
  const getLink = (route, label, color) => {
    return (
      <Link key={route} to={route} onClick={changeBgColor.bind(this, color)}>
        <span>{label}</span>
      </Link>
    );
  };

  const changeBgColor = color => {
    console.log(color);
    document.body.style.backgroundColor = color;
  }

  const getItems = (items) => {
    return items.map((entry) => ({
      key: `${entry.key}`,
      ...(entry.route ? { label: getLink(entry.key, entry.label, entry.bgColor) } : { label: entry.label }),
      ...(entry.children && { children: getItems(entry.children) }),
      ...(entry.parent ? { style: { fontWeight: 'normal', fontSize: '1.25em' } } : { style: { fontWeight: 'normal', fontSize:'1em' } }),
    }));
  };

  const items = getItems(navigation);

  return (
    <>
      <Flex justify='space-between' align='center'>
        <Menu
          mode="horizontal"
          className={styles.menu}
          selectedKeys={[useLocation().pathname]}
          items={items} />
        <img src='logo-small.png' style={{height:'100px'}}/>
      </Flex>
    </>
  );
};

export default MainMenu;

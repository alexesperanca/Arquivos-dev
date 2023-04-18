import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import styles from './App.module.css';

import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

import { SlideMenu } from 'primereact/slidemenu';

import { ThemeProvider } from '@material-tailwind/react';

import { Breadcrumb, Layout, Menu, theme } from 'antd';
import menu from './json/navigation.json';
import TabBar from './components/TabBar';
import TabMap from './components/TabMap';
import Page from './components/Page';
const { Header, Content, Sider } = Layout;

function App() {
  const [tabIndex, setTabIndex] = useState(0);
  const { t } = useTranslation();

  const handleTabChange = (index) => {
    setTabIndex(index);
  };

  const { token } = theme.useToken();

  return (
    <Router>
      <Layout style={{ height: '100vh' }}>
        <Sider
          breakpoint="lg"
          collapsedWidth="0"
          width="20em"
          style={{
            background: token['blue-3'],
          }}>
          <Menu
            theme="light"
            mode="inline"
            style={{ height: '100vh', background: token['blue-2'], padding: '1em' }}>
            {menu.map((entry) => (
              <Menu.Item key={entry.route}>
                <Link to={entry.route}>
                  <span>{entry.route}</span>
                </Link>
              </Menu.Item>
            ))}
          </Menu>
        </Sider>
        <Layout
          style={{
            padding: '0 24px 24px',
            background: token['blue-1'],
          }}>
          <Content>
            <Routes>
              {menu.map((entry) => (
                <Route
                  path={entry.route}
                  key={entry.route}
                  element={
                    <Page
                      key={entry.route}
                      {...entry}></Page>
                  }
                />
              ))}
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
}

export default App;

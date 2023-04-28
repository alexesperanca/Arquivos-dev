import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainMenu from './components/MainMenu';
import { Layout, Affix, ConfigProvider } from 'antd';
import styles from './App.module.css';
import navigation from './json/navigation.json';
import Nutrient from './components/Nutrients/Nutrient';
import Disease from './components/Disease';
import Home from './components/Home';
import { Footer } from 'antd/es/layout/layout';

const { Header, Content, Sider } = Layout;

const components = {
  Nutrient: Nutrient,
  Disease: Disease,
  Home: Home,
};

function App() {
  const getRoutes = (entries = navigation) => {
    let routes = [];

    for (const entry of entries) {
      if (entry.route) {
        const Component = components[entry.component];
        routes.push(
          <Route
            path={entry.key}
            key={entry.key}
            element={
              <Component
                key={`${entry.key}`}
                {...entry}></Component>
            }
          />
        );
      }
      if (entry.children) {
        routes = routes.concat(getRoutes(entry.children));
      }
    }
    return routes;
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#ab8d79',
          colorPrimaryBg: '#6b705c',
          colorBorderSecondary: '#ffe7d6',
          colorBgElevated: '#ececec',
          fontFamily: 'Bahnschrift',
        },
      }}>
      <Router>
        <Layout>
          <Affix>
            <MainMenu></MainMenu>
          </Affix>
          <Layout>
            <Content>
              <Routes>{getRoutes()}</Routes>
            </Content>
          </Layout>
        </Layout>
      </Router>
    </ConfigProvider>
  );
}

export default App;

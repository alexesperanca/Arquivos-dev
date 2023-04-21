import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SideMenu from './components/SideMenu';
import { Card, Layout, Affix, ConfigProvider } from 'antd';
import styles from './App.module.css';
import navigation from './json/navigation.json';
import Nutrient from './components/Nutrient';
import Disease from './components/Disease';

const { Header, Content, Sider } = Layout;

const components = {
  Nutrient: Nutrient,
  Disease: Disease,
};
function App() {
  const getRoutes = (entries = navigation) => {
    let routes = [];

    for (const entry of entries) {
      if (entry.route) {
        const Component = components[entry.component];
        console.log(Component);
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
          "colorPrimary": "#ab8d79",
          "colorPrimaryBg": "#6b705c",
          "colorBorderSecondary": "#ffe7d6",
          "colorBgElevated": "#ffe7d6",
          "fontFamily": 'Didact Gothic'
        },
      }}>
      <Router>
        <Layout>
          <Affix>
            <Sider
              breakpoint="lg"
              collapsedWidth="0"
              className='full-height'
              style={{'backgroundColor': '#dcdbd1'}}>
              <SideMenu></SideMenu>
            </Sider>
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

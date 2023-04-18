import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SideMenu from './components/SideMenu';
import { Layout } from 'antd';
import styles from './App.module.css';
import navigation from './json/navigation.json';
import Nutrient from './components/Nutrient';

const { Header, Content, Sider } = Layout;

function App() {
  const getRoutes = (entries = navigation) => {
    let routes = [];

    for (const entry of entries) {
      if (entry.route) {
        console.log(entry.key);
        routes.push(
          <Route
            path={entry.key}
            key={entry.key}
            element={<Nutrient key={`${entry.key}`}></Nutrient>}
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
    <Router>
      <Layout>
        <Sider className={styles.sider}>
          <SideMenu></SideMenu>
        </Sider>
        <Layout>
          <Content>
            <Routes>{getRoutes()}</Routes>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
}

export default App;

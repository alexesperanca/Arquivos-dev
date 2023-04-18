import { BrowserRouter as Router } from 'react-router-dom';
import SideMenu from './components/SideMenu';
import { Layout } from 'antd';
import styles from './App.module.css';

const { Header, Content, Sider } = Layout;

function App() {
  return (
    <Router>
      <Layout>
        <Sider className={styles.sider}>
          <SideMenu></SideMenu>
        </Sider>
      </Layout>
    </Router>
  );
}

export default App;

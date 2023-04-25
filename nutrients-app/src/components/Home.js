import { Card, Typography } from 'antd';
import styles from './Home.module.css';

const Home = () => {
  return (
    <>
      <Card className={styles.wrap}>
        <img
          className={styles['bg-image']}
          src="/fruits.png"></img>
        <Typography.Title className={styles.title}>NutriArquivo</Typography.Title>
      </Card>

        <img src="/diagram.png"></img>  
    </>
  );
};

export default Home;

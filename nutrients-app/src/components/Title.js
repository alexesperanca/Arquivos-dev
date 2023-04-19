import { Affix, Typography, Card, Collapse } from 'antd';
import styles from './Title.module.css';

const {Panel} = Collapse;

const Title = (props) => {
  return (
    <Affix>
      <Typography.Title className={styles.title}>{props.label}</Typography.Title>
    </Affix>
  );
};

export default Title;

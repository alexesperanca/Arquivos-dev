import { Affix, Typography, Card, Collapse, Divider } from 'antd';
import styles from './Title.module.css';

const { Panel } = Collapse;

const Title = (props) => {
  return (
    <Divider
      orientation="left"
      orientationMargin="0">
      <Typography.Title className={styles.title}>{props.label}</Typography.Title>
    </Divider>
  );
};

export default Title;

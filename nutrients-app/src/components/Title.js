import { Affix, Typography, Card, Collapse, Divider } from 'antd';
import styles from './Title.module.css';

const { Panel } = Collapse;

const Title = (props) => {
  return <Typography.Title className={`${styles.title} ${!props.isHome ? styles['not-home'] : ''}`} style={props.style}>{props.label}</Typography.Title>;
};

export default Title;

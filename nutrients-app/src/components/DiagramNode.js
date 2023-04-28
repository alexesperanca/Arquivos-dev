import { Card } from 'antd';
import styles from './DiagramNode.module.css';

import * as icons from '@ant-design/icons';

const DiagramNode = (props) => {
  console.log(icons);
  const Icon = icons[props.icon];
  console.log(Icon);
  return (
    <Card className={styles.node} size='small'>
      <Card.Meta
        title={
          <span class={styles['node-title']}>
            {props.title} <Icon />
          </span>
        }
        description={<span className={styles['node-description']}>{props.description}</span>}></Card.Meta>
    </Card>
  );
};

export default DiagramNode;

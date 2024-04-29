import { Card } from 'antd';
import styles from './DiagramNode.module.css';

import * as icons from '@ant-design/icons';

const DiagramNode = (props) => {
  console.log(icons);
  const Icon = icons[props.icon];
  console.log(Icon);
  return (
    <>
    <Card className={styles.node}>
      <Card.Meta
        title={
          <span class={styles['node-title']}>
            {props.title} 
          </span>
        }
        description={<span className={styles['node-description']}>{props.description}</span>}>
        </Card.Meta>
        <p className={styles.dot}>&#x25CF;</p>
    </Card>
    </>
  );
};

export default DiagramNode;

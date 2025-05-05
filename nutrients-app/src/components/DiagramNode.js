import { Card } from 'antd';
import styles from './DiagramNode.module.css';

const DiagramNode = (props) => {
  return (
    <>
      <Card className={styles.node}>
        <Card.Meta
          title={<span className={styles['node-title']}>{props.title}</span>}
          description={
            <span
              className={styles['node-description']}
              style={{ display: 'inline-block', maxWidth: '14vw' }}
            >
              {props.description}
            </span>
          }
        ></Card.Meta>
      </Card>
    </>
  );
};

export default DiagramNode;

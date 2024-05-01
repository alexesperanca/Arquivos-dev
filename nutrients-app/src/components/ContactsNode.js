import { Card } from 'antd';
// import styles from './ContactsNode.module.css';

import * as icons from '@ant-design/icons';

const ContactsNode = (props) => {
  const Icon = icons[props.icon];
  return (
    <>
      {/* <Card className={styles.node}>
        <Card.Meta
          title={<span class={styles['node-title']}>{props.title}</span>}
          description={<span className={styles['node-description']}>{props.description}</span>}></Card.Meta>
      </Card>
      <p className={styles.dot}>&#x25CF;</p> */}
    </>
  );
};

export default ContactsNode;

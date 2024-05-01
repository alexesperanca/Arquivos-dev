import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Card, Col, Row, Flex } from 'antd';
import ContactsNode from './ContactsNode';
import Title from './Title';

const Contacts = (props) => {
  return (
    <Card style={{ marginBottom: '1em' }} size='small'>
      <Title label={props.title}></Title>
      {/* <Row>
        <Flex>
          {props.nodes.map((node, index) => {
            return (
              <>
                <Col span={4}>
                  <ContactsNode
                    title={node.title}
                    description={node.description}
                    icon={node.icon}
                    isHome={true}
                  />
                </Col>
              </>
            );
          })}
        </Flex>
      </Row> */}
    </Card>
  );
};

export default Contacts;

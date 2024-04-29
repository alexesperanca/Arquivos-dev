import { Card, Col, Flex, Typography } from 'antd';
import styles from './Home.module.css';
import Diagram from './Diagram';
import diagram from '../json/diagram.json';

const { Text } = Typography;

const Home = () => {
  return (
    <>
        <div className={styles['title-container']}>
          <img src='nutriarquivo.svg'/>
        </div>
        <Flex gap={'large'}>
          <Col span={12} style={{textAlign: 'justify'}}>
            <Text style={{ fontSize: '24px', paddingRight: '20px'}}>
              Os micronutrientes, geralmente subdivididos em vitaminas e minerais, são moléculas absolutamente
              essenciais ao funcionamento dos organismos vivos. Apesar do nome indicar micro, a sua função e importância
              nada têm de pequenas. O nome advém das quantidades necessárias serem menores que os ditos macronutrientes.
              A deficiência de cada micronutriente, não podendo ser substituído por nenhum outro elemento, leva a
              consequências drásticas como doenças severas ou, em casos extremos, à morte.
            </Text>
          </Col>
          <Col span={12} style={{textAlign: 'justify', paddingLeft: '20px'}}>
            <Text style={{ fontSize: '24px' }}>
              O projeto NutriArquivo surgiu de uma parceria entre um investigador em biologia molecular envolvido
              na área da nutrição e de (bio)informáticos com o intuito de esmiuçar o Arquivo.pt de forma a trazer
              informação sobre micronutrientes de uma forma acessível a todos. A missão será, desta forma, informar de
              maneira intuitiva o público em geral sobre os micronutrientes, doenças associadas, bem como correlações
              com fenómenos sociais e culturais. Não se pretende substituir o aconselhamento por especialistas de saúde,
              mas sim ajudar as mentes mais curiosas a explorar o fascinante e complexo tema da nutrição. Temos como
              mote, uma sociedade mais informada será uma sociedade certamente mais consciente e saudável.
            </Text>
          </Col>
        </Flex>
        {diagram.map((parent) => {
          return (
            <Diagram
              key={parent.title}
              title={parent.title}
              nodes={parent.nodes}
              order={parent.order}></Diagram>
          );
        })}
    </>
  );
};

export default Home;

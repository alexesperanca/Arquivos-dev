import { Card, Typography } from 'antd';
import styles from './Home.module.css';

const { Text } = Typography;

const Home = () => {
  //FIXME: Missing border coloring
  return (
    <Card className="full-height">
      <Card className={styles.wrap} style={{ marginBottom: '1em' }}>
        <img className={styles['bg-image']} src="/fruits.png"></img>
        <span></span>
        <Typography.Title className={styles.title} strong>
          NutriArquivo
        </Typography.Title>
      </Card>

      <Card className="bg-alt-1" style={{ marginBottom: '1em' }}>
        <Text style={{ marginBottom: '1em', fontSize: '18px' }}>
          Os <b>micronutrientes</b>, geralmente subdivididos em vitaminas e minerais, são moléculas absolutamente
          essenciais ao funcionamento dos organismos vivos. Apesar do nome indicar micro, a sua função e importância não
          têm nada de pequenas. O nome advém das quantidades necessárias serem menores que os ditos macronutrientes. A
          deficiência de cada micronutriente, não podendo ser substituído por nenhum outro elemento, leva a
          consequências drásticas como doenças severas ou, em casos extremos, à morte.
        </Text>
      </Card>

      <Card className="bg-alt-1">
        <Text style={{ fontSize: '18px' }}>
          O <b>projeto NutriArquivo</b> surgiu de uma parceria entre um investigador em biologia molecular envolvido na
          área da nutrição e de (bio)informáticos com o intuito de esmiuçar o Arquivo.pt de forma a trazer informação
          sobre micronutrientes de uma forma acessível a todos. A missão será, desta forma, informar de maneira
          intuitiva o público em geral sobre os micronutrientes, doenças associadas, bem como correlações com fenómenos
          sociais e culturais. Não se pretende substituir o aconselhamento por especialistas de saúde, mas sim ajudar as
          mentes mais curiosas a explorar o fascinante e complexo tema da nutrição. Temos como mote, uma sociedade mais
          informada será uma sociedade certamente mais consciente e saudável.
        </Text>
      </Card>
      <img src="/diagram.png"></img>
    </Card>
  );
};

export default Home;

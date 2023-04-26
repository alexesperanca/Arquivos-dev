import { Card, Skeleton, Typography } from 'antd';
import { useState, useEffect } from 'react';

const { Paragraph, Text } = Typography;

const Description = (props) => {
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  //https://pt.wikipedia.org/w/api.php?format=json&action=query&prop=extracts&exintro=1&explaintext=1&titles=C%C3%A1lcio
  useEffect(() => {
    fetch(
      `https://pt.wikipedia.org/w/api.php?format=json&action=query&origin=*&prop=extracts&indexpageids&exintro=1&explaintext=1&titles=${props.label}`,
      {
        headers: { 'Content-Type': 'application/json' },
      }
    )
      .then((response) => response.json())
      .then((responseJson) => {
        setDescription(responseJson.query.pages[responseJson.query.pageids[0]].extract);
        setIsLoading(false);
      });
  }, [description, setDescription]);

  if (description.length > 0 && isLoading) {
    setIsLoading(false);
  }

  return (
    <Card
      style={props.style}
      className={props.className}>
      {isLoading ? (
        <Skeleton></Skeleton>
      ) : (
        <Paragraph style={props.style} ellipsis={{ rows: 5, expandable: true, symbol: 'Ler mais...' }}> {description} </Paragraph>
      )}
    </Card>
  );
};

export default Description;

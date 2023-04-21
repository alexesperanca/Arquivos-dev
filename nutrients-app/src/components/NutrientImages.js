import { Card, Carousel, Col, Image, Row } from 'antd';
import { useEffect, useState } from 'react';

const NutrientImages = (props) => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('data/images/nutrient_images.json')
      .then((response) => response.json())
      .then((json) =>
        setImages(
          json[props.label.toLowerCase()].reduce((resultArray, item, index) => {
            const chunkIndex = Math.floor(index / 5);

            if (!resultArray[chunkIndex]) {
              resultArray[chunkIndex] = [];
            }

            resultArray[chunkIndex].push(item);

            return resultArray;
          }, [])
        )
      )
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  console.log(images);

  return (
    <Card
      style={props.style}
      className={props.className}>
      <Carousel
        autoplay
        dots={false}>
        {images.map((chunk) => {
          return (
            <div key={chunk}>
              <Row justify="space-around">
                {chunk.map((image) => {
                  return (
                    <Col
                      span={4}
                      key={image}>
                      <Card>
                        <Image
                          height={150}
                          src={image}
                        />
                      </Card>
                    </Col>
                  );
                })}
              </Row>
            </div>
          );
        })}
      </Carousel>
    </Card>
  );
};

export default NutrientImages;

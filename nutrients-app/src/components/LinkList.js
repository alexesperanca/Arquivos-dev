import { Carousel, Col, Empty, Image, Row, Skeleton, Spin, Tooltip } from 'antd';
import { useEffect, useState } from 'react';

const LinkList = (props) => {
  const [links, setLinks] = useState([]);
  const [isLoading, setIsLoading ] = useState(false);

  useEffect(() => {
    asyncFetch();
  }, [props.usePublico]);

  const asyncFetch = () => {
    setIsLoading(true);
    setLinks([]);
    let fetchUrl = `https://arquivo.pt/textsearch?q=${props.label}&prettyPrint=true&dedupValue=1&dedupField=site`;
    if (props.usePublico) fetchUrl += `&siteSearch=http://www.publico.pt`;

    fetch(fetchUrl)
      .then((response) => response.json())
      .then((json) => {
        setLinks(
          json.response_items.reduce((resultArray, item, index) => {
            const chunkIndex = Math.floor(index / 5);

            if (!resultArray[chunkIndex]) {
              resultArray[chunkIndex] = [];
            }

            resultArray[chunkIndex].push(item);

            return resultArray;
          }, [])
        );
        setIsLoading(false);
      })
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  return (
    <>
      {isLoading && <Spin />}
      {!isLoading && links.length === 0 && <Empty />}

      {!isLoading && links.length > 0 && (
        <Carousel
          autoplay
          dots={false}>
          {links.map((chunk, chunkIndex) => {
            return (
              <div key={chunk}>
                <Row justify="space-around">
                  {chunk.map((link, linkIndex) => {
                    return (
                      <Col
                        span={4}
                        key={link.title}>
                        <Tooltip title={link.originalURL}>
                          <Image
                            width={150}
                            height={150}
                            src={link.linkToScreenshot}
                            placeholder={
                              <Skeleton.Image
                                active={true}
                                style={{ width: '150px', height: '150px' }}
                              />
                            }
                          />
                        </Tooltip>
                      </Col>
                    );
                  })}
                </Row>
              </div>
            );
          })}
        </Carousel>
      )}
    </>
  );
};

export default LinkList;

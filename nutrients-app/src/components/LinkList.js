import { Empty, Spin } from 'antd';
import { useEffect, useRef, useState } from 'react';
import ImageCarousel from './ImageCarousel';

const LinkList = (props) => {
  const [links, setLinks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const carouselRef = useRef(null);

  useEffect(() => {
    asyncFetch();
  }, [props.usePublico]);

  const asyncFetch = () => {
    setIsLoading(true);
    setLinks([]);
    let fetchUrl = `https://arquivo.pt/textsearch?q=${props.label}&prettyPrint=true&dedupField=site`;
    props.usePublico ? (fetchUrl += '&dedupValue=10&siteSearch=http://www.publico.pt') : (fetchUrl += '&dedupValue=1');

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

  const handleLeftArrow = () => {
    carouselRef.current.prev();
  };

  const handleRightArrow = () => {
    carouselRef.current.next();
  };

  return (
    <>
      {isLoading && <Spin />}
      {!isLoading && links.length === 0 && <Empty />}

      {!isLoading && links.length > 0 && <ImageCarousel images={links} />}
    </>
  );
};

export default LinkList;

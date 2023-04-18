import { useEffect, useState } from 'react';
import TabBar from './TabBar';
import TabMap from './TabMap';
import TabGroupedBar from './TabGroupedBar';
import TabWordcloud from './TabWordcloud';
import TabGroupedLine from './TabGroupedLine';

const components = {
  TabBar: TabBar,
  TabMap: TabMap,
  TabGroupedBar: TabGroupedBar,
  TabWordcloud: TabWordcloud,
  TabGroupedLine: TabGroupedLine
};

const Page = (props) => {


  const Component = components[props.component];
  console.log(props.component);
  return <Component {...props}></Component>;
};

export default Page;

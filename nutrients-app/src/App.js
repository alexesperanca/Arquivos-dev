import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import styles from './App.module.css';
import NutrientsDistrictCorrelation from './components/NutrientsDistrictCorrelation';

import { ThemeProvider } from '@material-tailwind/react';

function App() {
  const [tabIndex, setTabIndex] = useState(0);
  const { t } = useTranslation();

  const handleTabChange = (index) => {
    setTabIndex(index);
  };

  return (
    <ThemeProvider>
      <div
        className={`${styles['background-gradient']} content-center`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
        }}>
        <div style={{ height: '80vh', width: '80vw', position: 'relative' }}>
          <NutrientsDistrictCorrelation />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;

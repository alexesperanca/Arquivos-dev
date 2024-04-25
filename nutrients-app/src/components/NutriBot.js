import styles from './Home.module.css';
import { initTopicRequest, getTopics, getAnswer, getChatHistory } from '../services/NutriBotServices';
import { Layout, Menu, Input, Button, Modal, Form, DatePicker, Switch } from 'antd';
import React, { useState, useEffect, useRef } from 'react';
import { PlusCircleOutlined } from '@ant-design/icons';
import textData from '../json/text.json';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

const { RangePicker } = DatePicker;
const { Sider, Content } = Layout;
const { TextArea } = Input;

const NutriBot = () => {
  const [topics, setTopics] = useState([]);
  const [currentTopicId, setCurrentTopic] = useState(null);
  const [messages, setMessages] = useState([
    { text: 'Olá olá', sender: 'bot' },
    { text: 'Aiaiaiaiai', sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  // ----------------------------------
  // -------- Define Variable ---------
  // ----------------------------------

  const { modalTitle, insertTextPlaceholder, startChatMessage } = textData.pages.NutriBot.text;
  const { topicLabel, globalSearchLabel, rangePickerLabel, cancelButtonLabel, startButtonLabel, pleaseInsertLabel } =
    textData.pages.NutriBot.label;

  // ----------------------------------
  // -------- Modal/Form Func ---------
  // ----------------------------------

  const dateFormat = 'YYYY';
  const [open, setOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [topicValue, setTopicValue] = useState('');
  const [yearsRangeArray, setYearsRangeArray] = useState([]);
  const [globalSearchBool, setGlobalSearch] = useState(false);

  const formItemLayout = {
    wrapperCol: {
      xs: { span: 24 },
      sm: { span: 17 },
    },
  };

  const showModal = () => {
    setOpen(true);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  const initTopic = async () => {
    setConfirmLoading(true);
    let userId = localStorage.getItem('userId');
    userId = userId === 'undefined' ? null : userId;
    let data;
    try {
      console.log(yearsRangeArray);
      data = await initTopicRequest(topicValue, yearsRangeArray, userId, globalSearchBool);
    } catch (error) {
      // TODO: Define an action to execute when this provides an error.
    }
    const newTopics = [...topics, { id: data.topicId, label: topicValue }];
    if (!userId) localStorage.setItem('userId', data.userId);
    // FIXME: Should I place in the Local or in SessionStorage? Ask Ricardo
    setTopics(newTopics);
    setOpen(false);
    setConfirmLoading(false);
  };

  const onSwitcherChange = (checked) => {
    setGlobalSearch(checked);
  };

  const onYearsRangeChange = (_, dateStrings) => {
    setYearsRangeArray(dateStrings);
  };

  // ----------------------------------
  // ------------ Others --------------
  // ----------------------------------

  /**
   * Method to load the initial user topics if any instanciated.
   */
  useEffect(() => {
    async function getUserTopics() {
      let data;
      try {
        data = await getTopics(localStorage.getItem('userId'));
      } catch (error) {
        // TODO: define exception for service error
      }
      setTopics(data);
      if (!data.length) {
        showModal();
        return;
      }
      setCurrentTopic(data[0].key);
    }
    getUserTopics();
  }, []);

  useEffect(() => {
    // Scroll to the bottom of the chat container every time messages update
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    async function getChatOfTopic() {
      let data;
      let userId = localStorage.getItem('userId');
      userId = userId ? userId : 0;
      const topicId = currentTopicId ? currentTopicId : 0;
      try {
        data = await getChatHistory(userId, topicId);
      } catch (error) {
        // TODO: define exception for service error
      }
      setMessages([{ text: startChatMessage, sender: 'bot' }, ...data]);
    }
    getChatOfTopic();
  }, [currentTopicId, startChatMessage]);

  const handleMenuClick = (e) => {
    setCurrentTopic(e.key);
    // Fetch messages for the selected topic here
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  /**
   * Method to handle the question inputted by the user and request the API the response.
   */
  const handleSubmit = async () => {
    if (input) {
      setMessages([...messages, { text: input, sender: 'user' }]);
      setInput('');
      let answer;
      try {
        answer = await getAnswer(input);
      } catch (error) {
        answer = 'Impossível obter uma resposta, por favor tente mais tarde.';
      }
      setMessages([...messages, { text: answer, sender: 'bot' }]);
    }
  };

  const renderMessages = () => {
    return [...messages].map((message, index) => (
      <div key={index} className={`${styles.message} ${message.sender === 'user' ? styles.user : styles.bot}`}>
        {message.text}
      </div>
    ));
  };

  return (
    <>
      <Layout style={{ height: '95vh' }}>
        <Sider theme="light" collapsed="true">
          <Menu mode="inline" selectedKeys={[currentTopicId]} onClick={handleMenuClick}>
            {topics.map((topicObj) => (
              <Menu.Item key={topicObj.id}>{topicObj.label}</Menu.Item>
            ))}
          </Menu>
          <Button
            type="dashed"
            size="large"
            onClick={showModal}
            icon={<PlusCircleOutlined />}
            style={{ width: '100%' }}></Button>
        </Sider>
        <Layout style={{ display: 'flex', flexDirection: 'column' }}>
          <Content
            style={{
              flex: 1,
              padding: '24px',
              backgroundColor: 'white',
              overflow: 'auto',
              display: 'flex',
              flexDirection: 'column-reverse',
            }}>
            <div className={styles['chat-container']} ref={messagesEndRef}>
              {renderMessages()}
            </div>
          </Content>
          <div className={styles['input-container']} style={{ padding: '24px', backgroundColor: 'white' }}>
            <TextArea rows={4} value={input} onChange={handleInputChange} placeholder="Type your message here..." />
            <Button type="primary" onClick={handleSubmit}>
              Enviar
            </Button>
          </div>
        </Layout>
      </Layout>
      <Modal
        title={modalTitle}
        open={open}
        onOk={initTopic}
        confirmLoading={confirmLoading}
        onCancel={handleCancel}
        centered
        footer={[
          <Button key="back" onClick={handleCancel}>
            {cancelButtonLabel}
          </Button>,
          <Button key="submit" type="primary" loading={confirmLoading} onClick={initTopic}>
            {startButtonLabel}
          </Button>,
        ]}>
        <Form {...formItemLayout} variant="filled">
          <Form.Item label={topicLabel} name={topicLabel} rules={[{ required: true, message: insertTextPlaceholder }]}>
            <TextArea value={topicValue} onChange={(e) => setTopicValue(e.target.value)} autoSize />
          </Form.Item>
          <Form.Item
            label={rangePickerLabel}
            name={rangePickerLabel}
            rules={[{ required: true, message: pleaseInsertLabel }]}>
            <RangePicker
              picker="year"
              id={{
                start: 'startInput',
                end: 'endInput',
              }}
              onChange={onYearsRangeChange}
              minDate={dayjs('2000', dateFormat)}
              maxDate={dayjs(new Date().getFullYear().toString(), dateFormat)}
            />
          </Form.Item>
          <Form.Item label={globalSearchLabel} valuePropName="checked">
            <Switch onChange={onSwitcherChange} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default NutriBot;

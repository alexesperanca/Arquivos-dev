import styles from './Home.module.css';
import { initTopicRequest, getTopics, getAnswer } from '../services/ChatBotServices';
import { Layout, Menu, Input, Button } from 'antd';
import React, { useState, useEffect, useRef } from 'react';
import { PlusCircleOutlined } from '@ant-design/icons';

const { Sider, Content } = Layout;
const { TextArea } = Input;

// FIXME: Change this hardcoded value
const userId = 1;

const ChatBot = () => {
  const [topics, setTopics] = useState([]);
  const [currentTopic, setCurrentTopic] = useState('general');
  const [messages, setMessages] = useState([
    { text: 'Olá olá', sender: 'bot' },
    { text: 'Aiaiaiaiai', sender: 'bot' },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const initTopic = async (topic, years, userId, globalSearch) => {
    let data;
    try {
      data = initTopicRequest(topic, years, userId, globalSearch);
    } catch (error) {
      // TODO: Define an action to execute when this provides an error.
    }
    const newTopics = [...topics, { id: data.topicId, label: topic }];
    setTopics(newTopics);
  };

  /**
   * Method to load the initial user topics if any instanciated.
   */
  useEffect(() => {
    async function getUserTopics() {
      let data;
      try {
        data = await getTopics(userId);
      } catch (error) {
        data = [
          { id: 1, label: 'Test1' },
          { id: 2, label: 'Test2' },
          { id: 3, label: 'Test3' },
        ];
      }
      setTopics(data);
    }
    getUserTopics();
  }, []);

  useEffect(() => {
    // Scroll to the bottom of the chat container every time messages update
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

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

  const handleNewTopicButtonPress = () => {
    //TODO: Add the new topic pop-up display -> initTopic general function usage
  };

  return (
    <Layout style={{ height: '95vh' }}>
      <Sider theme="light" collapsed="true">
        <Menu mode="inline" selectedKeys={[currentTopic]} onClick={handleMenuClick}>
          {topics.map((topicObj) => (
            <Menu.Item key={topicObj.id}>{topicObj.label}</Menu.Item>
          ))}
        </Menu>
        <Button
          type="dashed"
          size="large"
          onClick={handleNewTopicButtonPress}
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
  );
};

export default ChatBot;

import axios from 'axios';
import styles from './Home.module.css';
import { Layout, Menu, Input, Button } from 'antd';
import React, { useState, useEffect, useRef } from 'react';

const { Sider, Content } = Layout;
const { TextArea } = Input;

const ChatBot = () => {
  const [topics, setTopics] = useState(['Test1', 'Test2', 'Test3']);
  const [currentTopic, setCurrentTopic] = useState('general');
  const [messages, setMessages] = useState([{ text: 'Olá olá', sender: 'bot' }, { text: 'Aiaiaiaiai', sender: 'bot' }]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Fetch topics from your data service
    axios
      .get('your-data-service-url')
      .then((response) => {
        setTopics(response.data);
      })
      .catch((error) => {
        console.error('There was an error fetching the topics!', error);
      });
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

  const handleSubmit = () => {
    if (input) {
      // Add new message and clear input field
      setMessages([...messages, { text: input, sender: 'user' }]);
      setInput('');
      // Send input to your bot service and receive a response here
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
    <Layout style={{ height: '95vh' }}>
      <Sider theme="light">
        <Menu mode="inline" selectedKeys={[currentTopic]} onClick={handleMenuClick}>
          {topics.map((topic) => (
            <Menu.Item key={topic}>{topic}</Menu.Item>
          ))}
        </Menu>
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
            Send
          </Button>
        </div>
      </Layout>
    </Layout>
  );
};

export default ChatBot;

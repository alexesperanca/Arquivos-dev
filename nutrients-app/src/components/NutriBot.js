import styles from './NutriBot.module.css';
import 'react-chat-elements/dist/main.css';
import { getAnswer } from '../services/NutriBotServices';
import React, { useState, useEffect, useRef } from 'react';
import { MessageList } from 'react-chat-elements';
import { Button, Input, Space, Layout } from 'antd';
import { SendOutlined } from '@ant-design/icons';

const { Content } = Layout;
const { TextArea } = Input;
let insertTextPlaceholder, userAvatar, botAvatar;

fetch('data/nutribot/text.json')
  .then((response) => response.json())
  .then((json) => {
    ({ insertTextPlaceholder } = json.pages.NutriBot.text);
    ({ botAvatar, userAvatar } = json.images);
  })
  .catch((error) => {
    console.log('fetch data failed', error);
  });

const NutriBot = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isSubmitButtonDisabled, setSubmitButtonDisabled] = useState(false);
  let messageListReferance = React.createRef();

  /**
   * Method to update the input message variable when a new input is given to the text area.
   * @param {object} e Click Event.
   */
  const handleInputChange = (e) => {
    setInputMessage(e.target.value);
  };

  /**
   * Method to handle the question inputted by the user and request the API the response.
   */
  const handleSubmit = async () => {
    if (inputMessage) {
      setSubmitButtonDisabled(true);
      const userMessageObj = {
        text: inputMessage,
        position: 'right',
        type: 'text',
        date: new Date(),
        avatar: userAvatar,
      };
      setMessages([...messages, userMessageObj]);
      setInputMessage('');
      let answer;
      try {
        //FIXME: Change to only inputMessage
        // const data = await getAnswer(userId, currentTopicId, inputMessage);
        // answer = data.answer;
        answer = 'Teste do aço';
      } catch (error) {
        answer = 'Impossível obter uma resposta, por favor tente mais tarde.';
      }
      setMessages([
        ...messages,
        userMessageObj,
        {
          text: answer,
          position: 'left',
          type: 'text',
          date: new Date(),
          avatar: botAvatar,
        },
      ]);
      setSubmitButtonDisabled(false);
    }
  };

  return (
    <Layout style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Content
        style={{
          flex: 1,
          padding: '24px',
          backgroundColor: document.body.style.backgroundColor,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}>
        <MessageList
          referance={messageListReferance}
          className={styles['message-list']}
          lockable={true}
          toBottomHeight={'100%'}
          dataSource={messages}
        />
      </Content>
      <div
        className={styles['input-container']}
        style={{
          padding: '24px',
          paddingBottom: '3vh',
          position: 'sticky',
          bottom: 0,
          backgroundColor: document.body.style.backgroundColor,
        }}>
        <Space.Compact style={{ width: '100%' }}>
          <TextArea
            rows={4}
            value={inputMessage}
            onChange={handleInputChange}
            placeholder={insertTextPlaceholder}
            variant="filled"
            autoSize={{ minRows: 3, maxRows: 5 }}
          />
          <Button
            onClick={handleSubmit}
            disabled={isSubmitButtonDisabled}
            icon={<SendOutlined style={{ fontSize: '1.5em' }} />}
            size="large"
            style={{ height: 'auto' }}></Button>
        </Space.Compact>
      </div>
    </Layout>
  );
};

export default NutriBot;

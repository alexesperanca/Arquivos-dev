import styles from './NutriBot.module.css';
import 'react-chat-elements/dist/main.css';
import {
  initTopicRequest,
  getTopics,
  getAnswer,
  getChatHistory,
  verifyUser,
  getTopicDocuments,
  removeTopic,
} from '../services/NutriBotServices';
import { TinyColor } from '@ctrl/tinycolor';
import {
  Layout,
  Menu,
  Input,
  Button,
  Modal,
  Form,
  DatePicker,
  Switch,
  Typography,
  message,
  ConfigProvider,
  Empty,
  Spin,
  Tooltip,
  Space,
  Flex,
  Row,
  theme 
} from 'antd';
import React, { useState, useEffect, useRef } from 'react';
import { PlusCircleOutlined, SendOutlined, CloseCircleOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { MessageList } from 'react-chat-elements';
import ImageCarousel from './ImageCarousel';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);

const { Title } = Typography;
const { RangePicker } = DatePicker;
const { Sider, Content, Header } = Layout;
const { TextArea } = Input;

let formModalTitle,
  insertTextPlaceholder,
  noApiDataMessage,
  removeTopicText,
  topicLabel,
  globalSearchLabel,
  rangePickerLabel,
  cancelButtonLabel,
  startButtonLabel,
  pleaseInsertLabel,
  seeExtractedPagesLabel,
  confirmRemoveTopicLabel,
  confirmButtonLabel,
  botAvatar,
  userAvatar;
await fetch('data/nutribot/text.json')
  .then((response) => response.json())
  .then((json) => {
    ({ formModalTitle, insertTextPlaceholder, noApiDataMessage, removeTopicText } = json.pages.NutriBot.text);
    ({
      topicLabel,
      globalSearchLabel,
      rangePickerLabel,
      cancelButtonLabel,
      startButtonLabel,
      pleaseInsertLabel,
      seeExtractedPagesLabel,
      confirmRemoveTopicLabel,
      confirmButtonLabel,
    } = json.pages.NutriBot.label);
    ({ botAvatar, userAvatar } = json.images);
  })
  .catch((error) => {
    console.log('fetch data failed', error);
  });

const NutriBot = () => {
  const [topics, setTopics] = useState([]);
  const [currentTopicId, setCurrentTopic] = useState(0);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [inputDateRange, setInputDateRange] = useState([]);
  const [inputTopicTitle, setInputTopicTitle] = useState('');
  const [isSubmitButtonDisabled, setSubmitButtonDisabled] = useState(true);
  const [messageApi, contextHolder] = message.useMessage();
  const messagesEndRef = useRef(null);
  let messageListReferance = React.createRef();

  // ----------------------------------
  // ---------- Verify User -----------
  // ----------------------------------

  let userId = ['undefined', null, 'null'].includes(localStorage.getItem('userId'))
    ? 0
    : localStorage.getItem('userId');

  useEffect(() => {
    const verifyUserExists = async () => {
      try {
        await verifyUser(userId);
      } catch (error) {
        console.error('Error verifying the user:', error);
      }
    };
    verifyUserExists();
  }, [userId]);

  // ----------------------------------
  // ----------- Documents ------------
  // ----------------------------------

  const [openDocumentsModal, setOpenDocumentsModal] = useState(false);
  const [isDocumentsLoading, setIsDocumentsLoading] = useState(false);
  const [isDocumentsButtonDisabled, setIsDocumentsButtonDisabled] = useState(true);
  const [documents, setDocuments] = useState([]);

  /**
   * Method to load the documents obtained to construct the OpenAI to the respective topic.
   */
  const showDocumentsModal = () => {
    setIsDocumentsLoading(true);
    setOpenDocumentsModal(true);
    getTopicDocuments(userId, currentTopicId).then((data) => {
      let keyNum = 1;
      data.map((obj) => {
        obj.title = keyNum;
        keyNum++;
        return obj;
      });
      setDocuments(
        data.reduce((resultArray, item, index) => {
          const chunkIndex = Math.floor(index / 5);

          if (!resultArray[chunkIndex]) {
            resultArray[chunkIndex] = [];
          }

          resultArray[chunkIndex].push(item);
          return resultArray;
        }, [])
      );
      setIsDocumentsLoading(false);
    });
  };

  const handleDocumentModalCancel = () => {
    setOpenDocumentsModal(false);
  };

  // ----------------------------------
  // ---------- Remove Topic ----------
  // ----------------------------------

  const [openRemoveTopicModal, setOpenRemoveTopicModal] = useState(false);
  const [isRemoveTopicButtonDisabled, setIsRemoveTopicButtonDisabled] = useState(true);

  /**
   * Method to load the documents obtained to construct the OpenAI to the respective topic.
   */
  const showRemoveTopicModal = () => {
    setOpenRemoveTopicModal(true);
  };

  const handleRemoveTopicModalCancel = () => {
    setOpenRemoveTopicModal(false);
  };

  /**
   * Method to confirm the removal of a topic.
   */
  const confirmRemoveTopicAction = () => {
    setSubmitButtonDisabled(true);
    setIsRemoveTopicButtonDisabled(true);
    setIsDocumentsButtonDisabled(true);
    removeTopic(userId, currentTopicId).then(() => {
      const newTopics = topics.filter((obj) => {
        return obj.id !== currentTopicId;
      });
      setTopics(newTopics);

      if (!newTopics.length) {
        setCurrentTopic(0);
        setInputTopicTitle('');
        setInputDateRange([]);
        showFormModal();
        return;
      }

      const selectedTopic = newTopics[newTopics.length - 1];
      setCurrentTopic(selectedTopic.id);
      setInputTopicTitle(selectedTopic.label);
      setInputDateRange(selectedTopic.years);
      setSubmitButtonDisabled(false);
      setIsRemoveTopicButtonDisabled(false);
      setIsDocumentsButtonDisabled(false);
    });
    handleRemoveTopicModalCancel();
  };

  // ----------------------------------
  // -------- Modal/Form Func ---------
  // ----------------------------------

  const dateFormat = 'YYYY';
  const [openFormModal, setOpenFormModal] = useState(false);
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

  const showFormModal = () => {
    setOpenFormModal(true);
  };

  const handleFormModalCancel = () => {
    setOpenFormModal(false);
  };

  /**
   * Method to initialize a new topic with the inputted data on the form layout.
   */
  const initTopic = async () => {
    setConfirmLoading(true);
    let response;
    try {
      response = await initTopicRequest(topicValue, yearsRangeArray, userId, globalSearchBool);
    } catch (error) {
      window.location.reload();
    }

    if (response.status === 200) {
      const data = response.data;
      const newTopics = [...topics, { id: data.topicId, label: topicValue, years: yearsRangeArray }];
      if (!userId) {
        userId = data.userId;
        localStorage.setItem('userId', data.userId);
      }
      setTopics(newTopics);
      setCurrentTopic(data.topicId);
      setInputTopicTitle(topicValue);
      setInputDateRange(yearsRangeArray);
      setOpenFormModal(false);
    } else if (response.status === 204) apiErrorMessage();

    setSubmitButtonDisabled(false);
    setIsRemoveTopicButtonDisabled(false);
    setIsDocumentsButtonDisabled(false);
    setConfirmLoading(false);
  };

  const onSwitcherChange = (checked) => {
    setGlobalSearch(checked);
  };

  const onYearsRangeChange = (_, dateStrings) => {
    setYearsRangeArray(dateStrings);
  };

  // ----------------------------------
  // -------- Effect Functions --------
  // ----------------------------------

  /**
   * Method to load the initial user topics if any instanciated.
   */
  useEffect(() => {
    async function getUserTopics() {
      let data;
      try {
        data = await getTopics(userId);
      } catch (error) {
        console.error(error);
        showFormModal();
        return;
      }
      if (!data.length) {
        showFormModal();
        return;
      }
      setTopics(data);
      const selectedTopic = data[data.length - 1];
      setCurrentTopic(selectedTopic.id);
      setInputTopicTitle(selectedTopic.label);
      setInputDateRange(selectedTopic.years);
      setSubmitButtonDisabled(false);
      setIsRemoveTopicButtonDisabled(false);
      setIsDocumentsButtonDisabled(false);
    }
    getUserTopics();
  }, [userId]);

  /**
   * Method to scroll to the bottom of the chat container every time messages update.
   */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /**
   * Method to get the chat history everytime that the topic is changed.
   */
  useEffect(() => {
    async function getTopicChat() {
      let data;
      try {
        data = await getChatHistory(userId, currentTopicId);
      } catch (error) {
        console.error(error);
      }
      setMessages(data);
    }
    getTopicChat();
  }, [currentTopicId, userId]);

  // ----------------------------------
  // ------------ Others --------------
  // ----------------------------------

  /**
   * Method to execute the update of the input values when a new topic is selected.
   * @param {object} e Click Event.
   */
  const handleTopicListClick = (e) => {
    const topicEntry = topics.find((obj) => {
      return obj.id.toString() === e.key;
    });
    setCurrentTopic(topicEntry.id);
    setInputTopicTitle(topicEntry.label);
    setInputDateRange(topicEntry.years);
    setSubmitButtonDisabled(false);
  };

  /**
   * Method to update the input message variable when a new input is given to the text area.
   * @param {object} e Click Event.
   */
  const handleInputChange = (e) => {
    setInputMessage(e.target.value);
  };

  const gradientColors = ['#fc6076', '#ff9a44', '#ef9d43', '#e75516'];
  const getHoverColors = (colors) => colors.map((color) => new TinyColor(color).lighten(5).toString());
  const getActiveColors = (colors) => colors.map((color) => new TinyColor(color).darken(5).toString());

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
        const data = await getAnswer(userId, currentTopicId, inputMessage);
        answer = data.answer;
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

  const apiErrorMessage = () => {
    messageApi.open({
      type: 'error',
      content: noApiDataMessage,
    });
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Input: {
            activeBg: 'rgba(255, 255, 255, 0.12)',
          },
          Button: {
            defaultActiveBg: 'rgba(255, 255, 255, 0.12)',
          },
          Menu: {
            itemActiveBg: '#fff',
            itemSelectedBg: '#fff',
          },
        },
      }}
    >
      <Layout style={{ height: window.innerHeight - 210 }}>
        {contextHolder}
        <Sider
          theme="light"
          collapsed="true"
          style={{ borderRight: '1px solid #fff', paddingRight: '10px' }}
        >
          <Menu
            mode="inline"
            selectedKeys={[currentTopicId]}
            onClick={handleTopicListClick}
            style={{ maxHeight: '95%', overflow: 'auto' }}
          >
            {topics.map((topicObj) => (
              <Menu.Item
                key={topicObj.id}
                style={{ border: 'rgba(255, 255, 255, 0.5) solid 1px' }}
              >
                {topicObj.label}
              </Menu.Item>
            ))}
          </Menu>
          <Button
            type="dashed"
            size="large"
            onClick={showFormModal}
            icon={<PlusCircleOutlined />}
            style={{ width: '100%' }}
          ></Button>
        </Sider>
        <Layout>
          <Flex justify='space-between'>
            <div style={{paddingLeft: '24px'}}>
              <Title level={2}>{inputTopicTitle}</Title>
              <Title level={5}>{!inputDateRange.length ? '' : `${inputDateRange[0]} - ${inputDateRange[1]}`}</Title>
            </div>
            <div style={{paddingTop: '24px'}}>
              <Row>
                <Tooltip title={confirmRemoveTopicLabel}>
                  <Button
                    type="primary"
                    danger
                    onClick={showRemoveTopicModal}
                    icon={<CloseCircleOutlined />}
                    style={{marginBottom: '10px', marginLeft: 'auto'}}
                    disabled={isRemoveTopicButtonDisabled}
                  ></Button>
                </Tooltip>
              </Row>
              <Row>
                <ConfigProvider
                  token={{
                    components: {
                      Button: {
                        colorPrimary: `linear-gradient(90deg,  ${gradientColors.join(', ')})`,
                        colorPrimaryHover: `linear-gradient(90deg, ${getHoverColors(gradientColors).join(', ')})`,
                        colorPrimaryActive: `linear-gradient(90deg, ${getActiveColors(gradientColors).join(', ')})`,
                        lineWidth: 0,
                      },
                    },
                  }}
                >
                  <Button
                    type="primary"
                    size="large"
                    onClick={showDocumentsModal}
                    disabled={isDocumentsButtonDisabled}
                    style={{color: '#000'}}
                  >
                    {seeExtractedPagesLabel}
                  </Button>
                </ConfigProvider>
              </Row>
            </div>
          </Flex>

          <Content
            style={{
              flex: 1,
              padding: '24px',
              backgroundColor: document.body.style.backgroundColor,
              overflow: 'auto',
              display: 'flex',
              flexDirection: 'column-reverse',
            }}
          >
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
            style={{ padding: '24px', paddingBottom: 0 }}
          >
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
                style={{ height: 'auto' }}
              ></Button>
            </Space.Compact>
          </div>
        </Layout>
      </Layout>
      <Modal
        title={formModalTitle}
        open={openFormModal}
        onOk={initTopic}
        confirmLoading={confirmLoading}
        onCancel={handleFormModalCancel}
        centered
        footer={[
          <Button
            key="back"
            onClick={handleFormModalCancel}
          >
            {cancelButtonLabel}
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={confirmLoading}
            onClick={initTopic}
          >
            {startButtonLabel}
          </Button>,
        ]}
      >
        <Form
          {...formItemLayout}
          variant="filled"
        >
          <Form.Item
            label={topicLabel}
            name={topicLabel}
            rules={[{ required: true, message: insertTextPlaceholder }]}
          >
            <TextArea
              value={topicValue}
              onChange={(e) => setTopicValue(e.target.value)}
              autoSize
            />
          </Form.Item>
          <Form.Item
            label={rangePickerLabel}
            name={rangePickerLabel}
            rules={[{ required: true, message: pleaseInsertLabel }]}
          >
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
          <Form.Item
            label={globalSearchLabel}
            valuePropName="checked"
          >
            <Switch onChange={onSwitcherChange} />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        title={seeExtractedPagesLabel}
        open={openDocumentsModal}
        centered
        onCancel={handleDocumentModalCancel}
        width={'85%'}
        footer=""
      >
        <div style={{ padding: '24px' }}>
          {isDocumentsLoading && <Spin />}
          {!isDocumentsLoading && documents.length === 0 && <Empty />}
          {!isDocumentsLoading && documents.length > 0 && <ImageCarousel images={documents} />}
        </div>
      </Modal>
      <Modal
        title={confirmRemoveTopicLabel}
        open={openRemoveTopicModal}
        centered
        onCancel={handleRemoveTopicModalCancel}
        width={'40%'}
        footer={[
          <Button
            key="back"
            onClick={handleRemoveTopicModalCancel}
          >
            {cancelButtonLabel}
          </Button>,
          <Button
            key="submit"
            type="primary"
            loading={confirmLoading}
            onClick={confirmRemoveTopicAction}
          >
            {confirmButtonLabel}
          </Button>,
        ]}
      >
        <Title
          style={{ paddingBottom: '10px' }}
          level={5}
        >
          {removeTopicText}
        </Title>
      </Modal>
    </ConfigProvider>
  );
};

export default NutriBot;

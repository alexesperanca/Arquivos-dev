import axios from 'axios';
import config from '../json/config.json';

const API_BASE_URL = config.apiUrl;

/**
 * Method to call the POST method that stats the topic and creates the openAI singleton for the respective details.
 * @param {String} topic Topic to search for.
 * @param {Array} years Years of searching.
 * @param {Number | null} userId user Id.
 * @param {Boolean} globalSearch If we are search all the pages or only in scientific magazines.
 * @returns Data of the request with the user and topic ID.
 */
export const initTopicRequest = async (topic, years, userId, globalSearch) => {
  const url = API_BASE_URL + config.endpoints.initTopic;
  const body = {
    topic: topic,
    years: years,
    userId: userId,
    globalSearch: globalSearch,
  };
  try {
    const response = await axios.post(url, body);
    return response.data;
  } catch (error) {
    console.error('Error starting topic:', error);
    throw error;
  }
};

/**
 * Method to retrieve the OpenAI answer to the user question.
 * @param {Number} userId User ID.
 * @param {Number} topicId Topic ID.
 * @param {String} question Question for OpenAI prompt.
 * @returns Response with the OpenAI answer.
 */
export const getAnswer = async (userId, topicId, question) => {
  const url = API_BASE_URL + config.endpoints.qa;
  const body = {
    userId: userId,
    topicId: topicId,
    question: question,
  };
  try {
    console.log('Start Answer Request');
    const response = await axios.get(url, body);
    console.log('Get Answer Response:');
    console.log(response);
    return response.data;
  } catch (error) {
    console.error('Error fetching the answer:', error);
    throw error;
  }
};

/**
 * Method to retrieve the topics instantiated by the user.
 * @param {Number} userId User ID.
 * @returns Response with the topics details.
 */
export const getTopics = async (userId) => {
  const url = API_BASE_URL + config.endpoints.topics + '/' + userId;
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching the answer:', error);
    throw error;
  }
};

/**
 * Method to retrieve the details used for the topic OpenAI Singleton construction.
 * @param {Number} userId User ID.
 * @param {Number} topicId Topic ID.
 * @returns Topic details, including the files used for its analysis.
 */
export const getTopicDetails = async (userId, topicId) => {
  const url = API_BASE_URL + config.endpoints.topicDetails;
  const body = {
    userId: userId,
    topicId: topicId,
  };
  try {
    console.log('Start Topic Details Request');
    const response = await axios.get(url, body);
    console.log('Get Topic Details Response:');
    console.log(response);
    return response.data;
  } catch (error) {
    console.error('Error fetching the topic details:', error);
    throw error;
  }
};

/**
 * Method to retrieve the topics instantiated by the user.
 * @param {Number} userId User ID.
 * @param {Number} topicId Topic ID.
 * @returns Response with the topics details.
 */
export const getChatHistory = async (userId, topicId) => {
  const url = API_BASE_URL + config.endpoints.chatHistory + '/' + userId + '/' + topicId;
  try {
    const response = await axios.get(url);
    console.log(response);
    return response.data;
  } catch (error) {
    console.error('Error fetching the answer:', error);
    throw error;
  }
};

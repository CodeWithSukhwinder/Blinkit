import axios from 'axios';
import {BASE_URL} from './config';

export const getAllCategories = async () => {
  console.log('BASE_URL:', BASE_URL);

  try {
    const response = await axios.get(`${BASE_URL}/categories/login`);

    console.log('Response:', response);
    return response.data;
  } catch (error) {
    console.log('error fetching categories', error);
    console.log('message');
    return [];
  }
};

export const getProductsByCategoryId = async (id: String) => {
  try {
    const resposne = await axios.get(`${BASE_URL}/products/${id}`);
    return resposne.data;
  } catch (error) {
    console.log('error fetching categories', error);
    console.log('message');
    return [];
  }
};

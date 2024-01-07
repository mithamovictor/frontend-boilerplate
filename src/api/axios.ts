import axios, { AxiosInstance } from 'axios';

const _axios: AxiosInstance = axios.create({
  baseURL: 'http://localhost:4000/v1',
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*/*',
  },
});

export { _axios };

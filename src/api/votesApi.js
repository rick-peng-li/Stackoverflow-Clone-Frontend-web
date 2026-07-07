import axios from 'axios';

import { votePost as _votePost, voteAnswer as _voteAnswer } from './urls';

export const votePost = (id, voteType) => {
  const config_headers = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const body = JSON.stringify({ voteType });

  return axios.post(_votePost.replace('{id}', id), body, config_headers);
}

export const voteAnswer = (id, voteType) => {
  const config_headers = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const body = JSON.stringify({ voteType });

  return axios.post(_voteAnswer.replace('{id}', id), body, config_headers);
}
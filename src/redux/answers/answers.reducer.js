import {
  GET_ANSWERS,
  ANSWER_ERROR,
  ADD_ANSWER,
  DELETE_ANSWER,
  UPVOTE_ANSWER,
  DOWNVOTE_ANSWER,
} from './answers.types';

const initialState = {
  answers: [],
  loading: true,
  error: {},
};

export default function answers(state = initialState, action) {
  switch (action.type) {
    case GET_ANSWERS:
      return {
        ...state,
        answers: action.payload,
        loading: false,
      };
    case ADD_ANSWER:
      return {
        ...state,
        answers: [...state.answers, action.payload],
        loading: false,
      };
    case DELETE_ANSWER:
      return {
        ...state,
        answers: state.answers.filter((answer) => answer.id !== action.payload),
        loading: false,
      };
    case UPVOTE_ANSWER:
      return {
        ...state,
        answers: state.answers.map((answer) =>
          answer.id === action.payload
            ? { ...answer, votes: answer.votes + 1 }
            : answer
        ),
        loading: false,
      };
    case DOWNVOTE_ANSWER:
      return {
        ...state,
        answers: state.answers.map((answer) =>
          answer.id === action.payload
            ? { ...answer, votes: answer.votes - 1 }
            : answer
        ),
        loading: false,
      };
    case ANSWER_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    default:
      return state;
  }
}

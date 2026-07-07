import React, {Fragment, useState, useEffect} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import { getAnswers } from '@/store/slices/answersSlice';
import handleSorting from '@/utils/handleSorting';

import AnswerItem from './AnswerItem/AnswerItem.component';
import Spinner from '@/components/molecules/Spinner/Spinner.component';
import AnswerForm from './AnswerForm/AnswerForm.component';
import ButtonGroup from '@/components/molecules/ButtonGroup/ButtonGroup.component';

import './AnswerSection.styles.scss';

const AnswerSection = ({getAnswers, answers, posts: {post}}) => {
  useEffect(() => {
    getAnswers(post.id);
    // eslint-disable-next-line
  }, [getAnswers]);

  const [sortType, setSortType] = useState('Newest');

  return (
    <Fragment>
      <div className='answer'>
        <div className='answer-header fc-black-800'>
          <div className='answer-sub-header'>
            <div className='answer-headline'>
              <h2>Answers</h2>
            </div>
            <ButtonGroup
              buttons={['Newest', 'Oldest']}
              selected={sortType}
              setSelected={setSortType}
            />
          </div>
        </div>
        {answers.loading === null ? (
          <Spinner width='25px' height='25px' />
        ) : (
          [...(answers.answers || [])].sort(handleSorting(sortType)).map((answer, index) => (
            <div key={index} className='answers'>
              <AnswerItem answer={answer}/>
            </div>
          ))
        )}
        <div className='add-answer'>
          <AnswerForm/>
        </div>
      </div>
    </Fragment>
  );
};

AnswerSection.propTypes = {
  getAnswers: PropTypes.func.isRequired,
  answers: PropTypes.object.isRequired,
  posts: PropTypes.object.isRequired,
};

const mapStateToProps = (state) => ({
  answers: state.answers,
  posts: state.posts,
});

export default connect(mapStateToProps, {getAnswers})(AnswerSection);

import React, {Fragment} from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { upvotePost, downvotePost } from '../../../../redux/posts/posts.actions';

import { ReactComponent as UpVote } from '../../../../assets/ArrowUpLg.svg';
import { ReactComponent as DownVote } from '../../../../assets/ArrowDownLg.svg';

import './VoteCell.styles.scss';

const VoteCell = ({
  upvotePost,
  downvotePost,
  post: { post },
  answerCount,
  commentCount,
  tagCount,
}) => {
  const votes = post?.votes || 0;
  const id = post?.id || 0;

  return (
    <Fragment>
      <div className='vote-cell fc-black-800'>
        <div className='vote-container'>
          <button
            className="vote-up"
            title="This question is useful (click again to undo)"
            onClick={(e) => {
              e.preventDefault();
              upvotePost(id);
            }}
          >
            <UpVote className="icon" />
          </button>
          <div className="vote-count fc-black-500">{votes}</div>
          <button
            className="vote-down"
            title="This question is not useful (click again to undo)"
            onClick={(e) => {
              e.preventDefault();
              downvotePost(id);
            }}
          >
            <DownVote className="icon" />
          </button>
        </div>
        <div className='stats'>
          <div className='vote'>
            <span className='vote-count'>{answerCount}</span>
            <div className='count-text'>answers</div>
          </div>
          <div className='vote'>
            <span className='vote-count'>{commentCount}</span>
            <div className='count-text'>comments</div>
          </div>
          <div className='vote'>
            <span className='vote-count'>{tagCount}</span>
            <div className='count-text'>tags</div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

VoteCell.propTypes = {
  post: PropTypes.object.isRequired,
  upvotePost: PropTypes.func.isRequired,
  downvotePost: PropTypes.func.isRequired,
  answerCount: PropTypes.number,
  commentCount: PropTypes.number,
  tagCount: PropTypes.number,
};

const mapStateToProps = (state) => ({
  post: state.post,
});

export default connect(mapStateToProps, { upvotePost, downvotePost })(VoteCell);
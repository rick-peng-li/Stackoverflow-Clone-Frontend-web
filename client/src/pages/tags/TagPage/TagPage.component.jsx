import React, {useEffect, Fragment, useState} from 'react';
import {connect} from 'react-redux';
import {Redirect, useParams} from 'react-router-dom';
import PropTypes from 'prop-types';
import { getTagPosts } from '../../../store/slices/postsSlice';
import { getTag } from '../../../store/slices/tagsSlice';
import handleSorting from '../../../utils/handleSorting';

import LinkButton from '../../../components/molecules/LinkButton/LinkButton.component';
import PostItem from '../../../components/molecules/PostItem/PostItem.component';
import Spinner from '../../../components/molecules/Spinner/Spinner.component';
import ButtonGroup from '../../../components/molecules/ButtonGroup/ButtonGroup.component';

import './TagPage.styles.scss';

const TagPage = ({getTag, getTagPosts, tags, post: {posts, loading}}) => {
  const { tagname } = useParams();

  useEffect(() => {
    getTagPosts(tagname);
    getTag(tagname);
    // eslint-disable-next-line
  }, [getTag, getTagPosts]);

  const [sortType, setSortType] = useState('Newest');

  if (tags.redirect) {
    return <Redirect to='/tags' />;
  }

  return tags.tag === null || tags.loading || loading ? (
    <Spinner type='page' width='75px' height='200px' />
  ) : (
    <Fragment>
      <div id='mainbar' className='questions-page fc-black-800'>
        <div className='questions-grid'>
          <h3 className='questions-headline'>
            Questions tagged [{tags.tag.tagname}]
          </h3>
          <div className='questions-btn'>
            <LinkButton
              text={'Ask Question'}
              link={'/add/question'}
              type={'s-btn__primary'}
            />
          </div>
        </div>
        <p
          className='fs-body'
          dangerouslySetInnerHTML={{__html: tags.tag.description}}
        />
        <div className='questions-tabs'>
          <span>
            {new Intl.NumberFormat('en-IN').format(tags.tag.posts_count)}{' '}
            {tags.tag.posts_count === 1 ? 'question' : 'questions'}
          </span>
          <ButtonGroup
            buttons={['Newest', 'Top', 'Views', 'Oldest']}
            selected={sortType}
            setSelected={setSortType}
          />
        </div>
        <div className='questions'>
          {tags.tag.posts_count === 0 ? (
            <h4 style={{margin: '30px 30px'}}>
              There are no questions from this tag
            </h4>
          ) : (
            [...posts]
              .sort(handleSorting(sortType))
              .map((post, index) => <PostItem key={index} post={post} />)
          )}
        </div>
      </div>
    </Fragment>
  );
};

TagPage.propTypes = {
  getTag: PropTypes.func.isRequired,
  getTagPosts: PropTypes.func.isRequired,
  post: PropTypes.object.isRequired,
  tags: PropTypes.object.isRequired,
};

const mapStateToProps = (state) => ({
  post: state.posts,
  tags: state.tags,
});

export default connect(mapStateToProps, {getTagPosts, getTag})(TagPage);

import React, { Fragment } from 'react';
import { NavLink } from 'react-router-dom';

import { ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';

import './SideBar.styles.scss';

const SideBarItem = ({ link, icon, text, isHome = false }) => {
  return (
    <Fragment>
      {isHome ?
        <HomeItem
          link={link}
          text={text}
        /> :
        <DefaultItem
          link={link}
          icon={icon}
          text={text}
        />
      }
    </Fragment>
  )
};

const HomeItem = ({ link, text }) => (
  <NavLink
    className={({ isActive }) => isActive ? 'home-link nav-link active' : 'home-link nav-link'}
    to={link}
  >
    <ListItem disablePadding>
      <ListItemButton style={{ paddingLeft: '8px' }}>
        <ListItemText className='menu-list-text' primary={text} />
      </ListItemButton>
    </ListItem>
  </NavLink>
)

const DefaultItem = ({ link, icon, text }) => (
  <NavLink
    className={({ isActive }) => isActive ? 'icon-link nav-link active' : 'icon-link nav-link'}
    to={link}
  >
    <ListItem disablePadding>
      <ListItemButton className='menu-list-btn'>
        <ListItemIcon className='menu-list-icon'>
          {icon}
        </ListItemIcon>
        <ListItemText className='menu-list-text' primary={text}/>
      </ListItemButton>
    </ListItem>
  </NavLink>
)

export default SideBarItem;

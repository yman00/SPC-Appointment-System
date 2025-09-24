import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import listPlugin from '@fullcalendar/list';
import { useState, useRef } from 'react';
import { Menu, MenuItem } from '@mui/material';
import { useMediaQuery } from '@mui/material';
import { NextPlan } from '@mui/icons-material';

const Calendar = ({ events, select, eventContent, validRange, eventClick }) => {
  const isMobile = useMediaQuery('(max-width:768px)');
  const calendarRef = useRef(null);

  const [anchorElLeft, setAnchorElLeft] = useState(null);
  const [anchorElRight, setAnchorElRight] = useState(null);

  const handleMenuOpen = (setAnchor) => (event) => {
    setAnchor(event.currentTarget);
  };

  const handleMenuClose = (setAnchor) => () => {
    setAnchor(null);
  };

  const customButtons = {
    mobileLeftMenu: {
       text: '< >',
      click: handleMenuOpen(setAnchorElLeft),
    },
    mobileRightMenu: {
      text: '🗓️',
      click: handleMenuOpen(setAnchorElRight),
    },
  };

  const headerToolbar = isMobile
    ? {
        left: 'mobileLeftMenu',
        center: 'title',
        right: 'mobileRightMenu',
      }
    : {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth',
      };

  return (
    <>
      <FullCalendar
        ref={calendarRef}
        height="100%"
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
        initialView="dayGridMonth"
        events={events}
        eventColor="#347433"
        eventContent={eventContent}
        select={select}
        selectable={true}
        validRange={validRange}
        allDaySlot={true}
        eventClick={eventClick}
        customButtons={customButtons}
        headerToolbar={headerToolbar}
      />

      {/* Left Menu: prev, next, today */}
      <Menu
        anchorEl={anchorElLeft}
        open={Boolean(anchorElLeft)}
        onClose={handleMenuClose(setAnchorElLeft)}
      >
        <MenuItem
          onClick={() => {
            calendarRef.current.getApi().prev();
            setAnchorElLeft(null);
          }}
        >
          Prev
        </MenuItem>
        <MenuItem
          onClick={() => {
            calendarRef.current.getApi().next();
            setAnchorElLeft(null);
          }}
        >
          Next
        </MenuItem>
        <MenuItem
          onClick={() => {
            calendarRef.current.getApi().today();
            setAnchorElLeft(null);
          }}
        >
          Today
        </MenuItem>
      </Menu>

      {/* Right Menu: views */}
      <Menu
        anchorEl={anchorElRight}
        open={Boolean(anchorElRight)}
        onClose={handleMenuClose(setAnchorElRight)}
      >
        <MenuItem
          onClick={() => {
            calendarRef.current.getApi().changeView('dayGridMonth');
            setAnchorElRight(null);
          }}
        >
          Month
        </MenuItem>
        <MenuItem
          onClick={() => {
            calendarRef.current.getApi().changeView('timeGridWeek');
            setAnchorElRight(null);
          }}
        >
          Week
        </MenuItem>
        <MenuItem
          onClick={() => {
            calendarRef.current.getApi().changeView('timeGridDay');
            setAnchorElRight(null);
          }}
        >
          Day
        </MenuItem>
        <MenuItem
          onClick={() => {
            calendarRef.current.getApi().changeView('listMonth');
            setAnchorElRight(null);
          }}
        >
          List
        </MenuItem>
      </Menu>
    </>
  );
};

export default Calendar;

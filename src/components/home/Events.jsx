import SectionTitle from '../ui/SectionTitle';
import { useEffect, useState } from 'react';
import { events as fallbackEvents } from '../../data/events';
import { calendarUrl } from '../../utils/calendar';

export default function Events() {
  const [events, setEvents] = useState(fallbackEvents);
  useEffect(() => {
    fetch('/api/content').then((r) => r.ok ? r.json() : null).then((data) => {
      if (data?.events) setEvents(data.events);
    }).catch(() => {});
  }, []);
  return (
    <div className="w sec">
      <SectionTitle after={null}>Upcoming <span className="u">Events</span></SectionTitle>
      <div className="evs">
        {events.map((e) => (
          <div className="ev" key={e.id}>
            <img src={e.image} alt="" />
            <div>
              <small style={{ margin: 0 }}>{e.nameLabel}</small>
              <b>{e.name}</b>
              <small>Venue</small>{e.venue}
              <small>Date</small>{e.date}
              <small>Host</small>{e.host}
              <a href={calendarUrl(e)} target="_blank" rel="noopener noreferrer">+ Add to calendar</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

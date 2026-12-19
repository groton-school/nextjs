import { URLString } from '@battis/descriptive-types';
import Image from 'next/image';
import pillar from './pillar.png';

interface Item {
  name: string;
  glyph?: string;
  url: URLString | URL;
  target?: string;
}

export type Props = {
  portal: {
    school: string;
    name: string;
    url: URLString | URL;
    color?: string;
    calendar?: 'faculty' | 'household' | 'student';
    items?: Item[];
  };
};

export function Nav({
  portal: { name, url, school = 'Groton School', color, calendar, items }
}: Props) {
  const messagesUrl = `${url}/messages`;
  const calendarUrl = `${url}/calendar/${
    calendar || new URL(url).pathname.split('/').pop()
  }`;
  return (
    <>
      <style>
        {`
      .vx-nav, .vx-nav-center__portal, .vx-nav-center__portals-button { background: ${color}; }
      .vx-nav-center__portal::before, .vx-nav-center__portal::after { border-bottom: 35px solid ${color}; }
      .vx-nav-center__triangle-right::after { border-color: transparent transparent transparent ${color}; }
      .vx-nav-center__triangle-left::after { border-color: transparent ${color} transparent transparent; }
      .vx-portal-nav__item:hover.vx-portal-nav__item-link, .vx-portal-nav__item-link:hover, .vx-portal-nav__item-link:focus { color: ${color} !important; }
      `}
      </style>
      <nav className="vx-nav">
        <div className="vx-system-nav">
          <div className="vx-mobile-menu">
            Menu<span></span>
          </div>
          <div className="vx-nav-school">{school}</div>
          <div className="vx-nav-center">
            <a className="vx-nav-center__portal" href={url.toString()}>
              <i className="nc-icon-glyph ui-1_home-simple"></i>
              {name}
            </a>
            <div className="vx-nav-center__portals-button">
              <div className="vx-nav-center__triangle-left"></div>
              <Image
                className="vx-nav-center__pillar-icon"
                height={18.41860465}
                src={pillar}
                alt={''}
              />
              <i className="nc-icon-glyph arrows-3_small-down"></i>
              <div className="vx-nav-center__triangle-right"></div>
            </div>{' '}
          </div>
          <div className="vx-nav-right">
            <a href={messagesUrl} className="vx-nav-button">
              <i className="nc-icon-glyph ui-1_email-85 vx-nav-button__inbox-icon"></i>{' '}
              Messages
            </a>
            <a href={calendarUrl} className="vx-nav-button">
              <i className="nc-icon-glyph ui-1_calendar-grid-61"></i> My
              Calendar
            </a>
          </div>
          <div className="vx-nav__portal-selection">
            <Image height={20.93023256} src={pillar} alt={''} />
          </div>
        </div>

        <ul className="vx-portal-nav">
          <div className="vx-portal-nav__messages-and-calendar">
            <a href={messagesUrl} className="vx-nav-button">
              <i className="nc-icon-glyph ui-1_email-85 vx-nav-button__inbox-icon"></i>
              Messages
            </a>
            <a href={calendarUrl} className="vx-nav-button">
              <i className="nc-icon-glyph ui-1_calendar-grid-61"></i> My
              Calendar
            </a>
          </div>
          {items?.map(({ name, glyph, target, url }, i) => (
            <li className="vx-portal-nav__item" key={i}>
              <a
                className="vx-portal-nav__item-link"
                target={target || '_top'}
                href={url.toString()}
              >
                {glyph ? <i className={`nc-icon-glyph ${glyph}`}></i> : null}
                {name}
              </a>
            </li>
          )) || null}
        </ul>
      </nav>
    </>
  );
}

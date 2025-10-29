import React from "react";
import "./App.scss";
import {
  MenuOutlined,
  SearchOutlined,
  MessageOutlined,
  QuestionCircleOutlined,
  AppstoreOutlined,
  PlayCircleOutlined,
  UnorderedListOutlined,
  BarChartOutlined,
  CommentOutlined,
  FileTextOutlined,
  CopyrightOutlined,
  DollarOutlined,
  SettingOutlined,
} from "@ant-design/icons";

interface NavItem {
  key: string;
  label: string;
  icon: React.ReactNode;
}
const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: <AppstoreOutlined /> },
  { key: "content", label: "Content", icon: <PlayCircleOutlined /> },
  { key: "playlists", label: "Playlists", icon: <UnorderedListOutlined /> },
  { key: "analytics", label: "Analytics", icon: <BarChartOutlined /> },
  { key: "comments", label: "Comments", icon: <CommentOutlined /> },
  { key: "subtitles", label: "Subtitles", icon: <FileTextOutlined /> },
  { key: "copyright", label: "Copyright", icon: <CopyrightOutlined /> },
  { key: "monetization", label: "Monetization", icon: <DollarOutlined /> },
  { key: "settings", label: "Settings", icon: <SettingOutlined /> },
  { key: "send-feedback", label: "Send feedback", icon: <CommentOutlined /> },
];

const LEFT_RAIL_WIDTH = 240;
const HEADER_HEIGHT = 56;

const App: React.FC = () => {
  const activeKey = "dashboard";

  return (
    <div className="youtube-studio">
      {/* TOPBAR (fixed) */}
      <header className="topbar" role="banner">
        <div className="topbar-left">
          <button className="hamburger" aria-label="Open menu">
            <MenuOutlined />
          </button>

          {/* YouTube play icon then "Studio" text */}
          <div className="brand">
            <div className="yt-play" aria-hidden>
              <svg
                width="34"
                height="24"
                viewBox="0 0 34 24"
                xmlns="http://www.w3.org/2000/svg"
                className="yt-svg"
                aria-hidden
              >
                <rect rx="5" width="34" height="24" fill="#FF0000" />
                <path d="M13 7L22 12L13 17V7Z" fill="white" />
              </svg>
            </div>
            <div className="studio-text">Studio</div>
          </div>
        </div>

        <div className="topbar-center">
          <div className="search-wrap" role="search">
            <SearchOutlined className="search-icon" />
            <input
              className="search-input"
              placeholder="Search across your channel"
              aria-label="Search across your channel"
            />
          </div>
        </div>

        <div className="topbar-right">
          <button
            className="square-icon"
            aria-label="Messages"
            title="Messages"
          >
            <MessageOutlined />
          </button>

          <button className="square-icon" aria-label="Help" title="Help">
            <QuestionCircleOutlined />
          </button>

          <button className="create-btn" aria-label="Create" title="Create">
            <span className="create-icon" aria-hidden>
              {/* camera icon with white plus */}
              <svg
                width="22"
                height="18"
                viewBox="0 0 22 18"
                xmlns="http://www.w3.org/2000/svg"
                className="create-svg"
              >
                <rect
                  x="1"
                  y="3"
                  width="16"
                  height="12"
                  rx="2"
                  fill="#ff0000"
                />
                <path d="M17 6L21 9L17 12V6Z" fill="#ff0000" />
                <path
                  d="M9 7V11M7 9H11"
                  stroke="#fff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="create-text">CREATE</span>
          </button>

          <div className="profile" title="Account" aria-label="Account">
            <img
              src="https://i.pravatar.cc/40?img=3"
              alt="User profile"
              className="profile-img"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://ui-avatars.com/api/?name=User&background=ddd&color=555";
              }}
            />
          </div>
        </div>
      </header>

      {/* LEFT NAVIGATION RAIL */}
      <aside
        className="left-rail"
        style={{ width: LEFT_RAIL_WIDTH }}
        aria-label="Left navigation"
      >
        <div className="channel-area">
          <div className="channel-avatar">
            <img
              src="https://i.pravatar.cc/100?img=3"
              alt="Channel avatar"
              className="channel-avatar-img"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://ui-avatars.com/api/?name=Channel&background=ddd&color=555";
              }}
            />
          </div>

          <div className="channel-label">Your channel</div>
        </div>

        <nav className="nav-list" aria-label="Primary navigation">
          {NAV_ITEMS.map((it) => {
            const isActive = it.key === activeKey;
            return (
              <div
                key={it.key}
                className={`nav-item ${isActive ? "active" : ""}`}
                role="button"
                tabIndex={0}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && <div className="accent" aria-hidden />}
                <div className={`nav-icon ${isActive ? "active" : ""}`}>
                  {it.icon}
                </div>
                <div className={`nav-text ${isActive ? "active" : ""}`}>
                  {it.label}
                </div>
              </div>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT (to the right of rail and under header) */}
      <main
        className="main-content"
        style={{ marginLeft: LEFT_RAIL_WIDTH, marginTop: HEADER_HEIGHT }}
      >
        <div className="page-inner">
          <h1 className="page-title">Channel dashboard</h1>

          {/* 3-column responsive grid */}
          <section className="grid-wrap">
            <div className="col left-col">
              {/* Latest video performance card */}
              <article className="card video-performance">
                <h3 className="card-title">Latest video performance</h3>

                <div className="thumbnail" />

                <p className="muted small">
                  First 1 day 5 hours compared to your typical performance:
                </p>

                <div className="metric-list">
                  <div className="metric-row">
                    <div className="metric-label">Ranking by views</div>
                    <div className="metric-value">
                      3 of 10 <span className="chevron">›</span>
                    </div>
                  </div>

                  <div className="metric-row">
                    <div className="metric-label">Views</div>
                    <div className="metric-value">
                      171 <span className="indicator up" />
                    </div>
                  </div>

                  <div className="metric-row">
                    <div className="metric-label">
                      Impressions click-through rate
                    </div>
                    <div className="metric-value">
                      11.9% <span className="indicator up" />
                    </div>
                  </div>

                  <div className="metric-row">
                    <div className="metric-label">Average view duration</div>
                    <div className="metric-value">
                      3:25 <span className="indicator up" />
                    </div>
                  </div>
                </div>

                <div className="action-links">
                  <a href="#" className="blue-link">
                    GO TO VIDEO ANALYTICS
                  </a>
                  <a href="#" className="blue-link">
                    SEE COMMENTS (12)
                  </a>
                </div>
              </article>
            </div>

            <div className="col mid-col">
              {/* New achievement card */}
              <article className="card achievement-card">
                <div className="card-header">
                  <h3 className="card-title">New achievement</h3>
                </div>

                <div className="achievement-content">
                  <div className="left">
                    <div className="icon">🎉</div>
                  </div>

                  <div className="right">
                    <div className="headline">2000 subscribers</div>
                    <div className="subtext muted">
                      3 weeks ago • More and more people are loving your channel
                    </div>

                    <div className="action-row">
                      <a href="#" className="blue-link">
                        VIEW ANALYTICS
                      </a>
                      <span className="ellipsis" title="More options">
                        ⋮
                      </span>
                    </div>
                  </div>
                </div>
              </article>

              {/* Channel analytics card */}
              <article className="card mt-20 analytics-card">
                <h3 className="card-title small-title">Channel analytics</h3>

                <div className="subscribers-block">
                  <div className="label muted small">Current subscribers</div>
                  <div className="number">2,099</div>
                  <div className="delta positive">+116 in last 28 days</div>
                </div>

                <div className="divider" />

                <div className="summary-block">
                  <div className="summary-title muted small">
                    Summary · Last 28 days
                  </div>

                  <div className="summary-row">
                    <div className="label">Views</div>
                    <div className="value">
                      8.5K <span className="check positive">✔</span>
                    </div>
                  </div>

                  <div className="summary-row">
                    <div className="label">Watch time (hours)</div>
                    <div className="value">
                      435.8 <span className="check positive">✔</span>
                    </div>
                  </div>

                  <div className="summary-row">
                    <div className="label">Your estimated revenue</div>
                    <div className="value">
                      $14.73 <span className="check neutral">–</span>
                    </div>
                  </div>
                </div>

                <div className="divider" />

                <div className="top-videos">
                  <div className="muted small">
                    Top videos — Last 48 hours · Views
                  </div>
                </div>
              </article>
            </div>

            <div className="col right-col">
              {/* NEWS CARD */}
              <article className="card news-card">
                <div className="card-header">
                  <h3 className="card-title">News</h3>
                  <div className="pager">
                    <span className="chevron">‹</span>
                    <span className="page-num">1 / 4</span>
                    <span className="chevron">›</span>
                  </div>
                </div>

                <div className="news-body">
                  <div className="news-image">
                    <div className="image-placeholder" />
                  </div>
                  <div className="text-area">
                    <div className="headline">More videos, less effort</div>
                    <p className="description">
                      Free up more time for creativity — learn how to create
                      more content without increasing your workload with these 4
                      tips!
                    </p>
                    <a href="#" className="blue-link">
                      DISCOVER HOW
                    </a>
                  </div>
                </div>
              </article>

              {/* IDEAS FOR YOU CARD */}
              <article className="card mt-20 ideas-card">
                <div className="card-header">
                  <h3 className="card-title">Ideas for you</h3>
                </div>
                <div className="ideas-body">
                  <div className="left">
                    <div className="subtitle">
                      Learn about ad-friendly guidelines
                    </div>
                    <p className="description">
                      Discover how to make your videos advertiser-friendly and
                      increase monetization opportunities.
                    </p>
                    <a href="#" className="blue-link">
                      LEARN MORE
                    </a>
                  </div>
                  <div className="right">
                    <div className="image-placeholder small" />
                  </div>
                </div>
              </article>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;

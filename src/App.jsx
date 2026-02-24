import "./index.css";

const notices = [
  {
    date: "Feb 24, Tuesday",
    items: [
      {
        title: "RE-APPEAR RESULT OF BCA BATCH 2023",
        desc: "The REAPPEAR result(s) of the following programs have been declared.1. BCA BATCH 2023 1ST SEM RE APPEAR DECEMBER 2025  2. BCA BATCH 2023 2ND SEM RE APPE...",
      },
      {
        title: "Seating Plan 25.02.2026 & 26.02.2026 Morning & Evening Session",
        desc: "Seating Plan 25.02.2026 & 26.02.2026 Morning & Evening Session",
      },
      {
        title: "REGULAR RESULT OF BE MCE BATCH 2022 7TH SEM",
        desc: "The Regular result(s) of the following program has been declared.1. BE MCE BATCH 2022 7TH SEMESTER REGULAR DECEMBER 2025",
      },
      {
        title: "REGULAR RESULT OF BE EE BATCH 2022 7TH SEM",
        desc: "The Regular result(s) of the following program has been declared.1. BE EE BATCH 2022 7TH SEMESTER REGULAR DECEMBER 2025",
      },
    ],
  },
  {
    date: "Feb 21, Saturday",
    items: [
      {
        title: "REGULAR RESULT OF BE CSE BATCH 2022 7TH SEM",
        desc: "The Regular result(s) of the following program has been declared.1. BE CSE BATCH 2022 7TH SEMESTER REGULAR DECEMBER 2025",
      },
      {
        title: "Mindclash™ University Quiz Champion Level 1 Result Announcement",
        desc: "This is to inform all participants that the results for Mindclash – University Quiz Champion Level 1 have been officially declared.We congratulate all qual...",
      },
      {
        title: "REGULAR RESULT OF BE CSE BATCH 2023(FULL STACK) 5TH SEM",
        desc: "The Regular result(s) of the following program has been declared.1. BE CSE (FULL STACK) BATCH 2023 5TH SEMESTER REGULAR DECEMBER 2025",
      },
    ],
  },
  {
    date: "Feb 20, Friday",
    items: [
      {
        title: "REGULAR RESULT OF BE SOFTWARE ENGG AND SOFTWARE ENGG (AI & ML) 1ST SEM",
        desc: "The  Regular result(s) of the following program has been declared;1. BE SOFTWARE ENGG BATCH 2025 1ST SEMESTER REGULAR DECEMBER 2025  2.  BE SOFTWARE ENGG...",
        unread: true,
      },
    ],
  },
  {
    date: "Feb 19, Thursday",
    items: [
      {
        title: "REGULAR RESULT OF BE CSE BATCH 2023 5TH SEM",
        desc: "The  Regular result(s) of the following program has been declared;1. BE CSE BATCH 2023 5TH SEMESTER  CYBER SECURITY, IOS ,GAME DESIGN AND UCA GROUP. REGUL...",
        unread: true,
      },
      {
        title: "Seating Plan 21.02.2026 Morning Session",
        desc: "Seating Plan 21.02.2026 Morning Session",
        unread: true,
      },
    ],
  },
  {
    date: "Feb 18, Wednesday",
    items: [
      {
        title: "REGULAR RESULT OF BE ECE BATCH 2024 AND 2025",
        desc: "The  Regular result(s) of the following program has been declared;1. BE ECE BATCH 2025 1ST SEMESTER REGULAR DECEMBER 2025  2. BE ECE  BATCH 2024 3RD SEMES...",
        unread: true,
      },
      {
        title: "NOTICE - International Mother Language Day",
        desc: "NOTICE - International Mother Language Day  Register now via the link below: Registration Link: https://forms.gle/UMewSaKXGzt113X78",
        unread: true,
      },
      {
        title: "Herbovive Reel Making Challenge \" Win Cash & Certificate!",
        desc: "Dear Student,Herbovive Private Limited, a startup of Chitkara University, is organizing a Reel Making Challenge to unleash your creativity. Participate indiv...",
        unread: true,
      },
    ],
  },
  {
    date: "Feb 17, Tuesday",
    items: [
      {
        title: "Budgeted Semester Exchange Opportunity:- Providence University, Taiwan",
        desc: "Dear Engineering Students,Back by popular demand and with very limited seats available we are thrilled to announce the highly budgeted semester exchange prog...",
        unread: true,
      },
    ],
  },
  {
    date: "Feb 14, Saturday",
    items: [
      {
        title: "CSE Batch 2022 Sem 8_Zero Attendence_Notice No. 31 Date 14-02-2026",
        desc: "  Dear Students Kindly see the Attach Notice Regarding Zero Attendance till date CSE Batch 2022 Semester 8.",
      },
    ],
  },
];

export default function App() {
  return (
    <>
      {/* Top Blue Session Bar - outside container so gray gap shows below */}
      <div className="session-bar">
        <div className="session-actions">
          <span className="session-label">Session</span>
          <div className="session-dropdown">
            <span>JanJun2026</span>
            <span className="chevron">▼</span>
          </div>

          {/* Bell */}
          <div className="session-icon-wrap">
            <svg className="s-icon" viewBox="0 0 24 24" fill="white" width="20" height="20">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6V11c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
            </svg>
            <span className="s-badge">85</span>
          </div>

          {/* Mail */}
          <div className="session-icon-wrap">
            <svg className="s-icon" viewBox="0 0 24 24" fill="white" width="20" height="20">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            <span className="s-badge">3</span>
          </div>

          {/* Gear */}
          <div className="session-icon-wrap gear">
            <svg className="s-icon" viewBox="0 0 24 24" fill="white" width="20" height="20">
              <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
            </svg>
            <span className="chevron-sm">▼</span>
          </div>

          {/* Logout */}
          <button className="logout-btn">
            <svg viewBox="0 0 24 24" fill="white" width="18" height="18">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
            </svg>
            Logout
          </button>
        </div>
      </div>

      <div className="container">
      {/* Header */}
      <header className="header">
        <div className="brand">
          <img src="/logo_373.png" alt="Chitkara University" className="logo-img" />
        </div>
        <div className="profile-section">
          <div className="profile-avatar">
            <img src="/WhatsApp Image 2026-02-25 at 3.34.14 AM.jpeg" alt="Profile" className="profile-photo" />
          </div>
          <div className="profile-info">
            <div className="profile-name">CHAITANYA KALRA</div>
            <div className="profile-detail roll-no">Roll No: 2310994517</div>
            <div className="profile-detail mentor-info">Mentor Name:</div>
            <div className="profile-detail mentor-info">Mentor Email:</div>
            <div className="profile-detail mentor-info">Mentor Mobile No.:</div>
          </div>
        </div>
      </header>

      {/* Secondary Bar */}
      <div className="secondary-bar">
        <div className="calendar-label">
          <span className="cal-icon">📅</span>
          <span>My Calendar</span>
        </div>
        <div className="menu-lookup">
          <span className="lookup-label">Menu Option Lookup</span>
          <input className="lookup-input" type="text" placeholder="Type here to find menu opti..." />
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        {["Home","My Info","Communication","Performance","Image Gallery","Student Grievance Form","Change Password","LMS"].map((item) => (
          <button key={item} className="nav-btn">{item}</button>
        ))}
      </nav>

      {/* Main */}
      <main className="main">

        {/* Timeline Section */}
        <section className="timeline-section">
          <div className="timeline-header">
            <span className="tl-icon">☰</span>
            <span>My Timeline</span>
          </div>

          <div className="timeline-body">
            {notices.map((group, gi) => (
              <div key={gi}>
                <div className="date-label">{group.date}</div>
                {group.items.map((item, ii) => (
                  <div className="card" key={ii}>
                    <div className="card-label">
                      <span>Circular</span>
                      <span className="connector">
                        <span className="connector-dot"></span>
                        <span className="arrow"></span>
                      </span>
                    </div>
                    <div className="card-node">
                      <div className="teal-circle">
                        <svg width="15" height="18" viewBox="0 0 15 18" fill="none">
                          <path d="M2 1h7l4 4v12H2V1z" fill="white" stroke="white" strokeWidth="1.3"/>
                          <path d="M9 1v4h4" stroke="#2aa198" strokeWidth="1.3" fill="none"/>
                          <line x1="4" y1="8" x2="11" y2="8" stroke="#2aa198" strokeWidth="1.2"/>
                          <line x1="4" y1="11" x2="11" y2="11" stroke="#2aa198" strokeWidth="1.2"/>
                          <line x1="4" y1="14" x2="8.5" y2="14" stroke="#2aa198" strokeWidth="1.2"/>
                        </svg>
                      </div>
                    </div>
                    <div className="card-content">
                      <div className="card-top">
                        <span className="card-title">{item.title}</span>
                        {item.unread && <span className="unread">Unread</span>}
                      </div>
                      <p className="card-desc">{item.desc} <span className="more">More</span></p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="get-more-wrap">
            <button className="get-more-btn">Get More Items</button>
          </div>
          <div className="powered-by">
            <span className="powered-label">Powered by</span>
            <img src="/image.png" alt="Code" className="powered-logo" />
          </div>
        </section>

        {/* Sidebar */}
        <aside className="sidebar">
          {[
            { title: "Integrations", links: ["Access UHostel", "Access UBus"], color: "#2f5f9f", icon: "funnel" },
            { title: "Payment Link(s)", links: ["Fee For Fine/Activity", "Apply For Reappear"], badges: [true, true], color: "#e87722", icon: "link" },
            { title: "Links", links: ["Book Counselling Session"], badges: [true], color: "#2aa198", icon: "link" },
            { title: "Links", links: ["Access LMS"], color: "#2f5f9f", icon: "link" },
            { title: "Filters", links: [], filter: true, color: "#2aa198", icon: "funnel" },
          ].map((section, i) => (
            <div className="sidebar-box" key={i}>
              <div className="sidebar-heading">
                <span className="sidebar-toggle" style={{background: section.color}}>
                  {section.icon === "funnel" ? (
                    <svg viewBox="0 0 24 24" width="10" height="10" fill="white">
                      <path d="M10 18h4v-2h-4v2zm-7-10v2h18V8H3zm3 7h12v-2H6v2z"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="10" height="10" fill="white">
                      <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>
                    </svg>
                  )}
                </span>
                <span>{section.title}</span>
              </div>
              {section.links.map((link, j) => (
                <div className="sidebar-link" key={j}>
                  <a href="#">{link}</a>
                  {section.badges && section.badges[j] && <span className="badge">new</span>}
                </div>
              ))}
              {section.filter && (
                <div className="sidebar-link">
                  Circulars <span className="count red">90</span>
                </div>
              )}
            </div>
          ))}
        </aside>

      </main>
      </div>
    </>
  );
}

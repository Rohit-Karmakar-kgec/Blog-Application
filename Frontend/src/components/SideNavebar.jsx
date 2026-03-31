import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth_Service";
import { useDispatch, useSelector } from "react-redux";

export default function SideNavbar() {
  const user = useSelector((state) => state.auth.userData)

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const NAV_TOP = [
    {
      id: "create",
      label: "Create",
      navigateTo: "create",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      ),
      accent: true,
    },
    {
      id: "home",
      label: "Home",
      navigateTo: "",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
          <path d="M9 21V12h6v9" />
        </svg>
      ),
    },
    {
      id: "search",
      label: "Search",
      navigateTo: "search",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
    },
    {
      id: "myblogs",
      label: "My Blogs",
      navigateTo: "myBlogs",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
  ];

  const NAV_BOTTOM = [
    {
      id: "notifications",
      label: "Notifications",
      navigateTo: "",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
      badge: 3,
    },
    {
      id: "profile",
      label: user.fullname,
      navigateTo: "myProfile",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      id: "logout",
      label: "Logout",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      ),
      danger: true,
      onClick: async (params) => {
        await logoutUser();
        dispatch(logout());
        navigate("/");
      },
    },
  ];
  const [open, setOpen] = useState(true);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("home");

  const theme = {
    bg: dark ? "bg-[#0f1117]" : "bg-[#f7f5f0]",
    nav: dark ? "bg-[#16191f] border-[#2a2d36]" : "bg-white border-[#e8e4dd]",
    text: dark ? "text-[#e8e6e1]" : "text-[#1a1814]",
    sub: dark ? "text-[#6b7280]" : "text-[#9ca3af]",
    hover: dark
      ? "hover:bg-[#1e2130] hover:text-[#f3f1ec]"
      : "hover:bg-[#f0ece5] hover:text-[#1a1814]",
    activeItem: dark
      ? "bg-[#1e2130] text-[#f3f1ec]"
      : "bg-[#ede9e2] text-[#1a1814]",
    activeDot: dark ? "bg-amber-400" : "bg-amber-500",
    divider: dark ? "border-[#2a2d36]" : "border-[#e8e4dd]",
    toggle: dark
      ? "bg-[#2a2d36] text-[#9ca3af] hover:text-[#e8e6e1]"
      : "bg-[#f0ece5] text-[#9ca3af] hover:text-[#1a1814]",
    createBtn: dark
      ? "bg-amber-400 text-[#0f1117] hover:bg-amber-300"
      : "bg-amber-500 text-white hover:bg-amber-600",
    logoutHover: "hover:bg-red-500/10 hover:text-red-500",
    page: dark ? "text-[#6b7280]" : "text-[#9ca3af]",
  };

  return (
    <div
      className={`min-h-screen w-auto flex ${theme.bg} transition-colors duration-300`}
      style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >
      {/* Sidebar */}
      <aside
        className={`
          flex flex-col h-screen sticky top-0
          border-r transition-all duration-300 ease-in-out
          ${theme.nav} ${theme.text}
          ${open ? "w-56" : "w-[68px]"}
        `}
        style={{ borderRight: `1px solid` }}
      >
        {/* Top section */}
        <div className="flex flex-col gap-1 p-3">
          {/* Toggle + Dark mode row */}
          <div
            className={`flex items-center mb-2 ${open ? "justify-between" : "justify-center"}`}
          >
            {open && (
              <span
                className={`text-xs font-semibold tracking-widest uppercase ${theme.sub}`}
              >
                Inkwell
              </span>
            )}
            <div className="flex items-center gap-1">
              {/* Dark mode toggle */}
              {open && (
                <button
                  onClick={() => setDark(!dark)}
                  className={`p-1.5 rounded-lg transition-all duration-200 ${theme.toggle}`}
                  title={dark ? "Light mode" : "Dark mode"}
                >
                  {dark ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <circle cx="12" cy="12" r="5" />
                      <line x1="12" y1="1" x2="12" y2="3" />
                      <line x1="12" y1="21" x2="12" y2="23" />
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                      <line x1="1" y1="12" x2="3" y2="12" />
                      <line x1="21" y1="12" x2="23" y2="12" />
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                </button>
              )}
              {/* Sidebar open/close toggle */}
              <button
                onClick={() => setOpen(!open)}
                className={`p-1.5 rounded-lg transition-all duration-200 ${theme.toggle}`}
                title={open ? "Collapse" : "Expand"}
              >
                {open ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* When collapsed, show dark mode icon separately */}
          {!open && (
            <button
              onClick={() => setDark(!dark)}
              className={`p-2 rounded-lg transition-all duration-200 mx-auto ${theme.toggle}`}
              title={dark ? "Light mode" : "Dark mode"}
            >
              {dark ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          )}

          {/* Divider */}
          <div className={`border-t ${theme.divider} my-1`} />

          {/* Nav items */}
          {NAV_TOP.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              open={open}
              active={active === item.id}
              theme={theme}
              onClick={() => setActive(item.id)}
            />
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom section */}
        <div className="flex flex-col gap-1 p-3">
          <div className={`border-t ${theme.divider} mb-2`} />
          {NAV_BOTTOM.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              open={open}
              active={active === item.id}
              theme={theme}
              onClick={() => setActive(item.id)}
            />
          ))}
        </div>
      </aside>

      {/* Page content placeholder
      <main className={`flex-1 flex flex-col items-center justify-center ${theme.page}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 mb-3 opacity-30">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
        <p className="text-sm font-medium opacity-40">Your content goes here</p>
      </main> */}
    </div>
  );
}

function NavItem({ item, open, active, theme, onClick }) {
  const isLogout = item.id === "logout";
  const isCreate = item.accent;

  const baseClass = `
    flex items-center gap-3 rounded-xl px-2.5 py-2.5
    cursor-pointer transition-all duration-200 relative select-none
    ${open ? "" : "justify-center"}
    ${
      isCreate
        ? `${theme.createBtn} font-semibold shadow-sm`
        : isLogout
          ? `${theme.text} ${theme.logoutHover}`
          : active
            ? theme.activeItem
            : `${theme.text} ${theme.hover}`
    }
  `;

  return (
    <Link to={`${item.navigateTo}`}>
      <div
        className={baseClass}
        onClick={onClick}
        title={!open ? item.label : undefined}
      >
        {/* Active indicator bar */}
        {active && !isCreate && (
          <span
            className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full ${theme.activeDot}`}
          />
        )}

        {/* Icon */}
        <span className="flex-shrink-0 relative">
          {item.icon}
          {item.badge && !open && (
            <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
              {item.badge}
            </span>
          )}
        </span>

        {/* Label */}
        {open && (
          <span
            className={`text-sm font-medium whitespace-nowrap transition-opacity duration-200 ${isCreate ? "" : ""}`}
          >
            {item.label}
          </span>
        )}

        {/* Badge (expanded) */}
        {open && item.badge && (
          <span className="ml-auto bg-amber-500 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
            {item.badge}
          </span>
        )}
      </div>
    </Link>
  );
}

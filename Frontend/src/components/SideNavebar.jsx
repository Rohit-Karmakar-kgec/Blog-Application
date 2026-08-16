import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/authSlice";
import { logoutUser } from "../api/auth_Service";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/layoutSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-regular-svg-icons";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

export default function SideNavbar() {
  const user = useSelector((state) => state.auth.userData);
  const mode = useSelector((state) => state.layout.mode);
  const theme = useSelector((state) => state.layout.theme);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleModeToggle = () => {
    dispatch(toggleTheme());
  };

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
    {
      id: "draft",
      label: "Drafts",
      navigateTo: "drafts",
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
        </svg>
      ),
    }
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
      icon: user ? (
        <img src={user.avatar} className="w-5 h-5 rounded-full" />
      ) : (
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
      action: async () => {
        await logoutUser();
        dispatch(logout());
        navigate("/");
      },
    },
  ];
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState("home");

  return (
    <div
      className={`min-h-screen w-auto flex transition-colors duration-300`}
      style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >
      {/* Sidebar */}
      <aside
        className={`
          flex flex-col h-screen sticky top-0
          border-r transition-all duration-300 ease-in-out
          ${open ? "w-56" : "w-[68px]"}
        `}
        style={{
          borderRight: `1px solid`,
          background: theme.bg,
          color: theme.text,
        }}
      >
        {/* Top section */}
        <div className="flex flex-col gap-1 p-3">
          {/* Toggle + Dark mode row */}
          <div
            className={`flex items-center mb-2 ${open ? "justify-between" : "justify-center"}`}
          >
            {open && (
              <span
                className={`text-xs font-semibold tracking-widest uppercase `}
                style={{ color: theme.chipText }}
              >
                Inkwell
              </span>
            )}
            <div className="flex items-center gap-1">
              {/* Dark mode toggle */}
              {open && (
                <button
                  onClick={handleModeToggle}
                  className={`p-1.5 rounded-lg transition-all duration-200 ${theme.toggle}`}
                  title={`${mode} mode`}
                >
                  {mode === "dark" ? (
                    <FontAwesomeIcon icon={faMoon} />
                  ) : (
                    <FontAwesomeIcon icon={faSun} />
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
                  <FontAwesomeIcon icon={faChevronLeft} />
                ) : (
                  <FontAwesomeIcon icon={faChevronRight} />
                )}
              </button>
            </div>
          </div>

          {/* When collapsed, show dark mode icon separately */}
          {!open && (
            <button
              onClick={handleModeToggle}
              className={`p-1.5 rounded-lg transition-all duration-200 ${theme.toggle}`}
              title={`${mode} mode`}
            >
              {mode === "dark" ? (
                <FontAwesomeIcon icon={faMoon} />
              ) : (
                <FontAwesomeIcon icon={faSun} />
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
          <div className={`border-t ${theme.border} mb-2`} />
          {NAV_BOTTOM.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              open={open}
              active={active === item.id}
              theme={theme}
              onClick={() => {
                item.action ? item.action() : setActive(item.id);
              }}
            />
          ))}
        </div>
      </aside>
    </div>
  );
}

function NavItem({ item, open, active, theme, onClick }) {
  const isLogout = item.id === "logout";
  const isCreate = item.accent;

  return (
    <Link to={item.navigateTo ? item.navigateTo : null}>
      <div
        onClick={onClick}
        title={!open ? item.label : undefined}
        style={{
          background: isCreate
            ? theme.btnPrimary
            : active
              ? theme.btnSecondary
              : "transparent",
          color: isLogout
            ? "#e05252"
            : isCreate
              ? theme.btnSecondaryText
              : theme.btnPrimaryText,
        }}
        className={`
          flex items-center gap-3 rounded-xl px-2.5 py-2.5
          cursor-pointer transition-all duration-200 relative select-none
          hover:opacity-80
          ${open ? "" : "justify-center"}
        `}
      >
        {active && !isCreate && (
          <span
            style={{ background: theme.text }}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full"
          />
        )}

        <span className="flex-shrink-0 relative">
          {item.icon}
          {item.badge && !open && (
            <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
              {item.badge}
            </span>
          )}
        </span>

        {open && (
          <span className="text-sm font-medium whitespace-nowrap transition-opacity duration-200">
            {item.label}
          </span>
        )}

        {open && item.badge && (
          <span className="ml-auto bg-amber-500 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
            {item.badge}
          </span>
        )}
      </div>
    </Link>
  );
}

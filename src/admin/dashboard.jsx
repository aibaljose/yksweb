import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  BarChart2,
  MessageSquare,
  Users,
  Settings,
  LogOut,
  Search,
  ChartGantt,
  Bell,
  CircleEllipsis,
  
  PictureInPicture,
  Backpack,
  Menu,
  Sun,
  Moon
} from "lucide-react";
import Itinerary from "./itinerary";
import AddPackage from "./addpackage";
// import { saveItinerary, getItineraries } from "./services/apiService";
import "./dashboard.css";
import "./itinerary.css";

export default function Dashboard() {
  // State for active sidebar item
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  // Sidebar toggle
  const [isSidebarHidden, setIsSidebarHidden] = useState(false);

  // Search form toggle (for small screens)
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  // Dark mode
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Itinerary form visibility
  const [showItineraryForm, setShowItineraryForm] = useState(false);

  // Itinerary data
  const [itineraries, setItineraries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const searchFormRef = useRef(null);
  
  // Fetch itineraries
  useEffect(() => {
    const fetchItineraries = async () => {
      try {
        setIsLoading(true);
        // const data = await getItineraries();
        
        if (data && data.length > 0) {
          setItineraries(data);
        } else {
          // Set demo data if API returns empty or fails
          setItineraries([
            { 
              id: '1', 
              title: 'Paris Adventure', 
              destination: 'Paris, France', 
              createdAt: new Date('2025-09-15').toISOString(), 
              status: 'completed' 
            },
            { 
              id: '2', 
              title: 'Tokyo Explorer', 
              destination: 'Tokyo, Japan', 
              createdAt: new Date('2025-09-20').toISOString(), 
              status: 'process' 
            },
            { 
              id: '3', 
              title: 'Bali Getaway', 
              destination: 'Bali, Indonesia', 
              createdAt: new Date('2025-10-05').toISOString(), 
              status: 'pending' 
            }
          ]);
        }
      } catch (error) {
        console.error("Error fetching itineraries:", error);
        // Set demo data if API fails
        setItineraries([
          { 
            id: '1', 
            title: 'Paris Adventure', 
            destination: 'Paris, France', 
            createdAt: new Date('2025-09-15').toISOString(), 
            status: 'completed' 
          },
          { 
            id: '2', 
            title: 'Tokyo Explorer', 
            destination: 'Tokyo, Japan', 
            createdAt: new Date('2025-09-20').toISOString(), 
            status: 'process' 
          },
          { 
            id: '3', 
            title: 'Bali Getaway', 
            destination: 'Bali, Indonesia', 
            createdAt: new Date('2025-10-05').toISOString(), 
            status: 'pending' 
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchItineraries();
  }, []);

  // Handle window resize effects
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 576) {
        setIsSearchVisible(false);
      }
      if (window.innerWidth < 768) {
        setIsSidebarHidden(true);
      } else {
        setIsSidebarHidden(false);
      }
    }

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Apply dark mode to body
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Menu item configuration
  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Itinerary", icon: <ChartGantt size={20} /> },
    { name: "Packages", icon: <Backpack size={20} /> },
    { name: "Modals", icon: <PictureInPicture size={20} />, badge: 5 },
    { name: "Others", icon: <CircleEllipsis size={20} /> }
  ];
  
  const secondaryMenuItems = [
    { name: "Settings", icon: <Settings size={20} /> },
    { name: "Logout", icon: <LogOut size={20} />, className: "logout" }
  ];

  return (
    <>
      {/* SIDEBAR */}
      <section id="sidebar" className={isSidebarHidden ? "hide" : ""}>
        <a href="#" className="brand">
          {isDarkMode ? (
            <Moon size={22} color="#4F46E5" />
          ) : (
            <Sun size={22} color="#4F46E5" />
          )}
          <span className="text">YKStrips</span>
        </a>
        <ul className="side-menu top">
          {menuItems.map((item) => (
            <li
              key={item.name}
              className={activeMenu === item.name ? "active" : ""}
              onClick={() => {
                setActiveMenu(item.name);
                if (item.name === "Add Itinerary") {
                  setShowItineraryForm(true);
                }
              }}
            >
              <a href="#" onClick={(e) => e.preventDefault()}>
                <span className="icon">{item.icon}</span>
                <span className="text">{item.name}</span>
                {item.badge && <span className="badge">{item.badge}</span>}
              </a>
            </li>
          ))}
        </ul>
        <ul className="side-menu">
          {secondaryMenuItems.map((item) => (
            <li key={item.name}>
              <a href="#" className={item.className || ""}>
                <span className="icon">{item.icon}</span>
                <span className="text">{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* CONTENT */}
      <section id="content">
        {/* Itinerary Form Modal */}
        {/* {showItineraryForm && (
          <ItineraryForm 
            onClose={() => setShowItineraryForm(false)}
            onSubmit={async (itineraryData) => {
              try {
                // Add current date if not provided
                if (!itineraryData.createdAt) {
                  itineraryData.createdAt = new Date().toISOString();
                }
                
                const result = await saveItinerary(itineraryData);
                if (result.success) {
                  alert("Itinerary created successfully!");
                  // Refresh the itineraries list
                  const updatedItineraries = await getItineraries();
                  setItineraries(updatedItineraries.length > 0 ? updatedItineraries : [
                    ...itineraries,
                    { ...itineraryData, id: result.id || `temp-${Date.now()}` }
                  ]);
                  setShowItineraryForm(false);
                } else {
                  alert("Error creating itinerary. Please try again.");
                }
              } catch (error) {
                console.error("Error saving itinerary:", error);
                alert("An error occurred while saving the itinerary.");
              }
            }}
          />
        )} */}

        {/* NAVBAR */}
        <nav>
          <button 
            className="menu-toggle"
            onClick={() => setIsSidebarHidden((prev) => !prev)}
          >
            <Menu size={22} />
          </button>

          <a href="#" className="nav-link">
            Overview
          </a>

          <form
            ref={searchFormRef}
            className={isSearchVisible ? "show" : ""}
            onSubmit={(e) => {
              if (window.innerWidth < 576) {
                e.preventDefault();
                setIsSearchVisible((prev) => !prev);
              }
            }}
          >
            <div className="form-input">
              <input type="search" placeholder="Search..." />
              <button
                type="submit"
                className="search-btn"
                onClick={(e) => {
                  if (window.innerWidth < 576) {
                    e.preventDefault();
                    setIsSearchVisible((prev) => !prev);
                  }
                }}
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          <div className="nav-right">
            <input
              type="checkbox"
              id="switch-mode"
              hidden
              checked={isDarkMode}
              onChange={(e) => setIsDarkMode(e.target.checked)}
            />
            <label htmlFor="switch-mode" className="switch-mode">
              <span className="switch-icon">
                {isDarkMode ? <Moon size={14} /> : <Sun size={14} />}
              </span>
            </label>

            <a href="#" className="notification">
              <Bell size={20} />
              <span className="num">5</span>
            </a>
            
            <a href="#" className="profile">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=120&q=80" 
                alt="profile" 
              />
            </a>
          </div>
        </nav>

        {/* MAIN */}
        <main>
          {activeMenu === "Dashboard" && (
            <>
              <div className="dashboard-header">
                <h1>Dashboard</h1>
                <p>Welcome back to your YKStrips dashboard</p>
              </div>
              
              <div className="cards">
                {[
                  { title: "Itineraries Created", value: "12", color: "blue" },
                  { title: "Active Trips", value: "5", color: "green" },
                  { title: "Pending Tasks", value: "18", color: "orange" },
                  { title: "Completed Tasks", value: "42", color: "purple" }
                ].map((card, index) => (
                  <div className={`card ${card.color}`} key={index}>
                    <div className="card-head">
                      <h3>{card.title}</h3>
                    </div>
                    <p>{card.value}</p>
                  </div>
                ))}
              </div>
              
              <div className="table-data">
                <div className="order">
                  <div className="head">
                    <h3>Recent Itineraries</h3>
                    <button 
                      className="view-all" 
                      onClick={() => setActiveMenu("Itinerary")}
                    >
                      View All
                    </button>
                  </div>
                  {isLoading ? (
                    <div className="loading-indicator">Loading itineraries...</div>
                  ) : (
                    <table>
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Destination</th>
                          <th>Created At</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {itineraries.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="no-data">No itineraries found. Create one by clicking on "Add Itinerary".</td>
                          </tr>
                        ) : (
                          itineraries.slice(0, 5).map((item, index) => {
                            // Generate a random status for demonstration purposes
                            const statuses = ["completed", "process", "pending"];
                            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
                            
                            // Format date - handling Firebase Timestamp objects, ISO strings, and Date objects
                            let dateObj;
                            if (item.createdAt) {
                              if (typeof item.createdAt === 'object' && item.createdAt.seconds) {
                                // Firebase Timestamp object
                                dateObj = new Date(item.createdAt.seconds * 1000);
                              } else if (typeof item.createdAt === 'object' && item.createdAt.toDate) {
                                // Firebase Timestamp with toDate method
                                dateObj = item.createdAt.toDate();
                              } else if (typeof item.createdAt === 'string') {
                                // ISO string
                                dateObj = new Date(item.createdAt);
                              } else if (item.createdAt instanceof Date) {
                                // Date object
                                dateObj = item.createdAt;
                              }
                            }
                            
                            const date = dateObj ? 
                              dateObj.toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              }) : 'Unknown date';
                            
                            return (
                              <tr key={item.id || index}>
                                <td>{item.title}</td>
                                <td>{item.destination}</td>
                                <td>{date}</td>
                                <td><span className={`status ${item.status || randomStatus}`}>{item.status || randomStatus}</span></td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </>
          )}
          
          {activeMenu === "Itinerary" && <Itinerary />}
          {activeMenu === "Packages" && <AddPackage />}
          {activeMenu === "Modals" && (
            <div className="dashboard-header">
              <h1>Modals</h1>
              <p>Manage your modal components</p>
            </div>
          )}
          {activeMenu === "Others" && (
            <div className="dashboard-header">
              <h1>Other Components</h1>
              <p>Additional dashboard components</p>
            </div>
          )}
        </main>
      </section>
    </>
  );
}

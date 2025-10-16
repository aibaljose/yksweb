import React, { useState, useEffect } from 'react';
import { 
  X, 
  Edit, 
  Trash2, 
  Calendar, 
  MapPin, 
  Star, 
  Info,
  Plus, 
  Coffee, 
  Plane, 
  Hotel, 
  Utensils, 
  Camera, 
  Map, 
  Car, 
  Train, 
  Bus, 
  Ship, 
  Palmtree, 
  Mountain, 
  Landmark, 
  Music, 
  ShoppingBag, 
  Wine, 
  Sunrise,
  Sunset,
  Theater,
  Bike
} from 'lucide-react';
import './ItineraryForm.css';

const Itinerary = () => {

  const [itineraries, setItineraries] = useState([
    {
      id: 1,
      title: "Tokyo & Kyoto Highlights",
      image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
      desc: "A 7-day cultural journey exploring Japan's vibrant city life, ancient temples, and beautiful landscapes.",
      rating: 4.9,
      destination: "Tokyo & Kyoto, Japan",

      beforeyfly: {
        passport: "Valid passport required with at least 6 months validity.",
        visa: "Visa-free entry for many countries, check requirements.",
        vaccination: "No mandatory vaccines, but recommended: Routine immunizations."
      },
      things2know: {
        bestTime: "March to May (Cherry Blossom) or October to November (Autumn)",
        language: "Japanese (English understood in major cities)",
        currency: "Japanese Yen (¥)"
      },
      budget: {
        total: "¥180,000",
        breakdown: {
          food: "¥30,000",
          money: "¥50,000",
        }
      },
      packinglist: {
        essentials: ["Passport", "JR Rail Pass", "Travel insurance"],
        clothing: ["Comfortable walking shoes", "Light jacket", "Casual wear"],
        extras: ["Camera", "Portable WiFi", "Power bank"]
      },
      createdAt: new Date()
    }
  ]);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Fetch itineraries from API on component mount
  useEffect(() => {
    const fetchItineraries = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('http://localhost:3000/itineraries');
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setItineraries(data);
        }
        setError(null);
      } catch (error) {
        console.error('Error fetching itineraries:', error);
        setError('Failed to load itineraries. Using sample data.');
        // Keep the initial sample data if API fails
      } finally {
        setIsLoading(false);
      }
    };

    fetchItineraries();
  }, []);

  const [selectedItinerary, setSelectedItinerary] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedItinerary, setEditedItinerary] = useState(null);
  const [showItineraryForm, setShowItineraryForm] = useState(false);
  
  // Available icons for activities
  const availableIcons = [
    { name: "Coffee", component: Coffee },
    { name: "Plane", component: Plane },
    { name: "Hotel", component: Hotel },
    { name: "Utensils", component: Utensils },
    { name: "Camera", component: Camera },
    { name: "Map", component: Map },
    { name: "Car", component: Car },
    { name: "Train", component: Train },
    { name: "Bus", component: Bus },
    { name: "Ship", component: Ship },
    { name: "Palmtree", component: Palmtree },
    { name: "Mountain", component: Mountain },
    { name: "Landmark", component: Landmark },
    { name: "Music", component: Music },
    { name: "ShoppingBag", component: ShoppingBag },
    { name: "Wine", component: Wine },
    { name: "Sunrise", component: Sunrise },
    { name: "Sunset", component: Sunset },
    { name: "Theater", component: Theater },
    { name: "Bike", component: Bike }
  ];

  // Function to open modal with selected itinerary
  const openItineraryModal = (itinerary) => {
    setSelectedItinerary(itinerary);
    setIsModalOpen(true);
  };

  // Function to close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItinerary(null);
    setIsEditing(false);
    setEditedItinerary(null);
  };

  // Function to handle editing
  const handleEdit = (itinerary) => {
    setEditedItinerary({...itinerary});
    setIsEditing(true);
    setSelectedItinerary(itinerary);
    setIsModalOpen(true);
  };

  // Function to save edited itinerary
  const saveEditedItinerary = () => {
    if (!editedItinerary) return;

    const updatedItineraries = itineraries.map(item => 
      item.id === editedItinerary.id ? editedItinerary : item
    );
    
    setItineraries(updatedItineraries);
    setIsEditing(false);
    setSelectedItinerary(editedItinerary);
  };
  
  // Function to handle adding a new itinerary
  const handleAddItinerary = () => {
    setShowItineraryForm(true);
  };
  
  // Function to submit new itinerary
  const handleSubmitNewItinerary = async (itineraryData) => {
    try {
      setIsLoading(true);
      
      // Create a new itinerary with an ID
      const newItinerary = {
        ...itineraryData,
        id: Date.now(), // API might override this with its own ID
        createdAt: new Date().toISOString()
      };
      
      // Send to API
      const response = await fetch('http://localhost:3000/itineraries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newItinerary)
      });
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      
      const savedItinerary = await response.json();
      
      // Update the state with the new itinerary from API
      setItineraries([...itineraries, savedItinerary]);
      setShowItineraryForm(false);
      setError(null);
    } catch (error) {
      console.error('Error creating itinerary:', error);
      setError('Failed to save itinerary. Please try again.');
      
      // Fallback: add to local state anyway
      const fallbackItinerary = {
        ...itineraryData,
        id: Date.now()
      };
      setItineraries([...itineraries, fallbackItinerary]);
      setShowItineraryForm(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to delete itinerary
  const deleteItinerary = async (id) => {
    if (window.confirm('Are you sure you want to delete this itinerary?')) {
      try {
        const response = await fetch(`http://localhost:3000/itineraries/${id}`, {
          method: 'DELETE'
        });
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        
        // Only update UI if API call was successful
        const updatedItineraries = itineraries.filter(item => item.id !== id);
        setItineraries(updatedItineraries);
        if (isModalOpen) {
          closeModal();
        }
      } catch (error) {
        console.error('Error deleting itinerary:', error);
        alert('Failed to delete itinerary. Please try again.');
      }
    }
  };

  // Function to format date string
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="itinerary-container">
      <div className="dashboard-header">
        <h1>Itineraries</h1>
        <p>Manage your travel itineraries</p>
      </div>

      {/* Itinerary List */}
      <div className="table-data">
        <div className="order">
          <div className="head">
            <h3>Your Itineraries</h3>
            <button className="add-itinerary" onClick={handleAddItinerary}>+ Add New</button>
          </div>
          
          {error && <div className="error-message">{error}</div>}
          {isLoading && <div className="loading">Loading itineraries...</div>}
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Destination</th>
                <th>Duration</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {itineraries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="no-data">No itineraries found. Create one by clicking on "Add New".</td>
                </tr>
              ) : (
                itineraries.map((item) => {
                  const startDate = item.itinerary?.startDate;
                  const endDate = item.itinerary?.endDate;
                  
                  // Calculate duration
                  let duration = '';
                  if (startDate && endDate) {
                    const start = new Date(startDate);
                    const end = new Date(endDate);
                    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
                    duration = `${days} days`;
                  }
                  
                  return (
                    <tr key={item.id} onClick={() => openItineraryModal(item)} className="itinerary-row">
                      <td>
                        <div className="title-cell">
                          {item.image && <img src={item.image} alt={item.title} className="itinerary-thumbnail" />}
                          <span>{item.title}</span>
                        </div>
                      </td>
                      <td>{item.destination}</td>
                      <td>{duration}</td>
                      <td>
                        <div className="rating">
                          <Star size={16} fill="#f59e0b" stroke="#f59e0b" />
                          <span>{item.rating}</span>
                        </div>
                      </td>
                      <td>
                        <div className="actions">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEdit(item);
                            }} 
                            className="add-button small"
                            title="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteItinerary(item.id);
                            }} 
                            className="add-button small"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Itinerary Detail Modal */}
      {isModalOpen && selectedItinerary && (
        <div className="itinerary-modal">
          <div className="modal-content">
            <div className="modal-header">
              <button className="close-btn" onClick={closeModal}>
                <X size={20} />
              </button>
              <h2>{isEditing ? 'Edit Itinerary' : selectedItinerary.title}</h2>
            </div>
            
            {isEditing ? (
              <EditItineraryForm 
                itinerary={editedItinerary} 
                onCancel={() => {
                  setIsEditing(false);
                  setEditedItinerary(null);
                }}
                onSubmit={async (updatedItinerary) => {
                  try {
                    setIsLoading(true);
                    
                    // Update the state
                    setEditedItinerary(updatedItinerary);
                    
                    // Send to API (using PUT for updates)
                    const response = await fetch(`http://localhost:3000/itineraries/${updatedItinerary.id}`, {
                      method: 'PUT',
                      headers: {
                        'Content-Type': 'application/json'
                      },
                      body: JSON.stringify(updatedItinerary)
                    });
                    
                    if (!response.ok) {
                      throw new Error(`API error: ${response.status}`);
                    }
                    
                    const savedItinerary = await response.json();
                    
                    // Update the itineraries list with the data returned from API
                    const updatedItineraries = itineraries.map(item => 
                      item.id === savedItinerary.id ? savedItinerary : item
                    );
                    
                    setItineraries(updatedItineraries);
                    setIsEditing(false);
                    setSelectedItinerary(savedItinerary);
                    setError(null);
                  } catch (error) {
                    console.error('Error updating itinerary:', error);
                    setError('Failed to update itinerary. Please try again.');
                    
                    // Fallback: update in local state anyway
                    const updatedItineraries = itineraries.map(item => 
                      item.id === updatedItinerary.id ? updatedItinerary : item
                    );
                    
                    setItineraries(updatedItineraries);
                    setIsEditing(false);
                    setSelectedItinerary(updatedItinerary);
                  } finally {
                    setIsLoading(false);
                  }
                }}
                availableIcons={availableIcons}
              />
            ) : (
              <div className="modal-body">
                <div className="itinerary-banner">
                  {selectedItinerary.image && (
                    <img src={selectedItinerary.image} alt={selectedItinerary.title} className="itinerary-image" />
                  )}
                  <div className="itinerary-meta">
                    <div className="destination">
                      <MapPin size={16} />
                      <span>{selectedItinerary.destination}</span>
                    </div>
                    <div className="date-range">
                      <Calendar size={16} />
                      <span>
                        {selectedItinerary.itinerary?.startDate && selectedItinerary.itinerary?.endDate ? (
                          `${formatDate(selectedItinerary.itinerary.startDate)} - ${formatDate(selectedItinerary.itinerary.endDate)}`
                        ) : 'Dates not specified'}
                      </span>
                    </div>
                    <div className="rating">
                      <Star size={16} fill="#f59e0b" stroke="#f59e0b" />
                      <span>{selectedItinerary.rating}/5</span>
                    </div>
                  </div>
                  <p className="itinerary-description">{selectedItinerary.desc}</p>
                </div>

                {selectedItinerary.activities && selectedItinerary.activities.length > 0 && (
                  <div className="itinerary-activities">
                    <h3>Activities</h3>
                    <div className="activity-tags">
                      {selectedItinerary.activities.map((activity, index) => (
                        <div className="activity-tag" key={index}>
                          <span className="icon">{activity.icon}</span>
                          <span className="name">{activity.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="itinerary-sections">
                  <div className="section">
                    <h3>Before You Fly</h3>
                    <ul className="info-list">
                      {selectedItinerary.beforeyfly && Object.entries(selectedItinerary.beforeyfly).map(([key, value], index) => (
                        <li key={index}><strong>{key}:</strong> {value}</li>
                      ))}
                      {!selectedItinerary.beforeyfly || Object.keys(selectedItinerary.beforeyfly).length === 0 && (
                        <li>No information available</li>
                      )}
                    </ul>
                  </div>
                  <div className="section">
                    <h3>Things to Know</h3>
                    <ul className="info-list">
                      {selectedItinerary.things2know && Object.entries(selectedItinerary.things2know).map(([key, value], index) => (
                        <li key={index}><strong>{key}:</strong> {value}</li>
                      ))}
                      {!selectedItinerary.things2know || Object.keys(selectedItinerary.things2know).length === 0 && (
                        <li>No information available</li>
                      )}
                    </ul>
                  </div>
                </div>

                <div className="itinerary-details">
                  <h3>Day by Day Itinerary</h3>
                  <div className="day-list">
                    {selectedItinerary.itinerary?.days?.map((day, index) => (
                      <div className="day-card" key={index}>
                        <div className="day-header">
                          <h4>Day {day.day}{day.date ? ` - ${formatDate(day.date)}` : ''}</h4>
                        </div>
                        <div className="day-activities">
                          {day.activities?.map((activity, actIndex) => (
                            <div className="activity-item" key={actIndex}>
                              <div className="time">{activity.time}</div>
                              <div className="icon">{activity.icon}</div>
                              <div className="activity-content">
                                <h5>{activity.title}</h5>
                                <p>{activity.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="itinerary-sections">
                  <div className="section">
                    <h3>Budget Details</h3>
                    {selectedItinerary.budget?.total && (
                      <p className="total-budget">Total: {selectedItinerary.budget.total}</p>
                    )}
                    {selectedItinerary.budget?.breakdown && (
                      <div className="budget-breakdown">
                        {Object.entries(selectedItinerary.budget.breakdown).map(([key, value], index) => (
                          <div className="budget-item" key={index}>
                            <span className="label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                            <span className="value">{value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {(!selectedItinerary.budget || Object.keys(selectedItinerary.budget).length === 0) && (
                      <p>No budget details available</p>
                    )}
                  </div>
                  
                  <div className="section">
                    <h3>Packing List</h3>
                    <div className="packing-categories">
                      {/* Standard packing list categories */}
                      {selectedItinerary.packinglist?.essentials?.length > 0 && (
                        <div className="category">
                          <h4>Essentials</h4>
                          <ul>
                            {selectedItinerary.packinglist.essentials.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {selectedItinerary.packinglist?.clothing?.length > 0 && (
                        <div className="category">
                          <h4>Clothing</h4>
                          <ul>
                            {selectedItinerary.packinglist.clothing.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {selectedItinerary.packinglist?.extras?.length > 0 && (
                        <div className="category">
                          <h4>Extras</h4>
                          <ul>
                            {selectedItinerary.packinglist.extras.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {/* Handle any custom key-value packing list items */}
                      {selectedItinerary.packinglist && Object.entries(selectedItinerary.packinglist).map(([key, value], index) => {
                        // Skip standard categories that are already handled
                        if (!['essentials', 'clothing', 'extras'].includes(key) && typeof value === 'string') {
                          return (
                            <div className="category custom-category" key={`custom-${index}`}>
                              <h4>{key.charAt(0).toUpperCase() + key.slice(1)}</h4>
                              <p>{value}</p>
                            </div>
                          );
                        } else if (!['essentials', 'clothing', 'extras'].includes(key) && Array.isArray(value)) {
                          return (
                            <div className="category" key={`custom-array-${index}`}>
                              <h4>{key.charAt(0).toUpperCase() + key.slice(1)}</h4>
                              <ul>
                                {value.map((item, itemIndex) => (
                                  <li key={itemIndex}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          );
                        }
                        return null;
                      })}
                      
                      {(!selectedItinerary.packinglist || Object.keys(selectedItinerary.packinglist).length === 0) && (
                        <p>No packing list items available</p>
                      )}
                    </div>
                  </div>
                </div>

                {selectedItinerary.itinerary?.notes && (
                  <div className="notes-section">
                    <div className="note-card">
                      <Info size={18} />
                      <p>{selectedItinerary.itinerary.notes}</p>
                    </div>
                  </div>
                )}
                
                <div className="modal-actions">
                  <button 
                    className="add-button small primary-btn" 
                    onClick={() => handleEdit(selectedItinerary)}
                  >
                    <Edit size={16} />
                    <span>Edit Itinerary</span>
                  </button>
                  <button 
                    className="add-button small danger-btn" 
                    onClick={() => deleteItinerary(selectedItinerary.id)}
                  >
                    <Trash2 size={16} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Itinerary Form for Adding New Itineraries */}
      {showItineraryForm && (
        <ItineraryForm
          onClose={() => setShowItineraryForm(false)}
          onSubmit={handleSubmitNewItinerary}
        />
      )}
    </div>
  );
};

// ItineraryForm Component
function ItineraryForm({ onClose, onSubmit }) {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [desc, setDesc] = useState("");
  const [rating, setRating] = useState(0);
  const [destination, setDestination] = useState("");
  
  // Updated activities structure to organize by day
  const [days, setDays] = useState([
    { 
      dayNumber: 1, 
      activities: [
        { id: '1-1', activity: "", time: "", icon: "Coffee" }
      ] 
    }
  ]);
  
  // Available icons for activities
  const availableIcons = [
    { name: "Coffee", component: Coffee },
    { name: "Plane", component: Plane },
    { name: "Hotel", component: Hotel },
    { name: "Utensils", component: Utensils },
    { name: "Camera", component: Camera },
    { name: "Map", component: Map },
    { name: "Car", component: Car },
    { name: "Train", component: Train },
    { name: "Bus", component: Bus },
    { name: "Ship", component: Ship },
    { name: "Palmtree", component: Palmtree },
    { name: "Mountain", component: Mountain },
    { name: "Landmark", component: Landmark },
    { name: "Music", component: Music },
    { name: "ShoppingBag", component: ShoppingBag },
    { name: "Wine", component: Wine },
    { name: "Sunrise", component: Sunrise },
    { name: "Sunset", component: Sunset },
    { name: "Theater", component: Theater },
    { name: "Bike", component: Bike }
  ];
  
  // Icon selector state
  const [showIconSelector, setShowIconSelector] = useState(false);
  const [currentEditingActivity, setCurrentEditingActivity] = useState(null);
  
  // Object states for key-value pairs
  const [beforeyfly, setBeforeyfly] = useState({});
  const [things2know, setThings2know] = useState({});
  const [itinerary, setItinerary] = useState({});
  const [budget, setBudget] = useState({});
  const [packinglist, setPackinglist] = useState({});
  
  // For key-value pair inputs
  const [keyValueInputs, setKeyValueInputs] = useState({
    beforeyfly: { key: "", value: "" },
    things2know: { key: "", value: "" },
    itinerary: { key: "", value: "" },
    budget: { key: "", value: "" },
    packinglist: { key: "", value: "" }
  });

  // Add a new day
  const handleAddDay = () => {
    const lastDayNumber = days.length > 0 ? days[days.length - 1].dayNumber : 0;
    const newDayNumber = lastDayNumber + 1;
    
    setDays([
      ...days, 
      { 
        dayNumber: newDayNumber, 
        activities: [
          { 
            id: `${newDayNumber}-1`, 
            activity: "", 
            time: "", 
            icon: "Coffee" 
          }
        ] 
      }
    ]);
  };

  // Add a new activity to a specific day
  const handleAddActivity = (dayIndex) => {
    const updatedDays = [...days];
    const dayActivities = updatedDays[dayIndex].activities;
    const newActivityId = `${updatedDays[dayIndex].dayNumber}-${dayActivities.length + 1}`;
    
    updatedDays[dayIndex].activities.push({
      id: newActivityId,
      activity: "",
      time: "",
      icon: "Coffee"
    });
    
    setDays(updatedDays);
  };

  // Update activity values
  const handleActivityChange = (dayIndex, activityIndex, field, value) => {
    const updatedDays = [...days];
    updatedDays[dayIndex].activities[activityIndex][field] = value;
    setDays(updatedDays);
  };

  // Remove an activity
  const handleRemoveActivity = (dayIndex, activityIndex) => {
    const updatedDays = [...days];
    
    // If it's the last activity in a day and not the first day, remove the whole day
    if (updatedDays[dayIndex].activities.length === 1 && days.length > 1) {
      updatedDays.splice(dayIndex, 1);
    } else {
      // Otherwise just remove the activity
      updatedDays[dayIndex].activities.splice(activityIndex, 1);
    }
    
    setDays(updatedDays);
  };
  
  // Remove a day
  const handleRemoveDay = (dayIndex) => {
    const updatedDays = [...days];
    updatedDays.splice(dayIndex, 1);
    
    // If all days are removed, add one empty day
    if (updatedDays.length === 0) {
      updatedDays.push({
        dayNumber: 1,
        activities: [{ id: '1-1', activity: "", time: "", icon: "Coffee" }]
      });
    }
    
    setDays(updatedDays);
  };
  
  // Open icon selector for an activity
  const handleOpenIconSelector = (dayIndex, activityIndex) => {
    setCurrentEditingActivity({ dayIndex, activityIndex });
    setShowIconSelector(true);
  };
  
  // Select an icon for the current activity
  const handleSelectIcon = (iconName) => {
    if (currentEditingActivity) {
      const { dayIndex, activityIndex } = currentEditingActivity;
      const updatedDays = [...days];
      updatedDays[dayIndex].activities[activityIndex].icon = iconName;
      setDays(updatedDays);
      setShowIconSelector(false);
    }
  };

  // Handle key-value input changes
  const handleKeyValueChange = (category, field, value) => {
    setKeyValueInputs({
      ...keyValueInputs,
      [category]: {
        ...keyValueInputs[category],
        [field]: value
      }
    });
  };

  // Add key-value pair to respective category
  const handleAddKeyValue = (category) => {
    const { key, value } = keyValueInputs[category];
    if (key.trim() && value.trim()) {
      const updatedData = { ...eval(category) };
      updatedData[key.trim()] = value.trim();
      
      // Update the appropriate state based on the category
      switch(category) {
        case "beforeyfly":
          setBeforeyfly(updatedData);
          break;
        case "things2know":
          setThings2know(updatedData);
          break;
        case "itinerary":
          setItinerary(updatedData);
          break;
        case "budget":
          setBudget(updatedData);
          break;
        case "packinglist":
          setPackinglist(updatedData);
          break;
        default:
          break;
      }
      
      // Reset input fields for this category
      setKeyValueInputs({
        ...keyValueInputs,
        [category]: { key: "", value: "" }
      });
    }
  };

  // Remove key-value pair from category
  const handleRemoveKeyValue = (category, keyToRemove) => {
    const updatedData = { ...eval(category) };
    delete updatedData[keyToRemove];
    
    // Update the appropriate state based on the category
    switch(category) {
      case "beforeyfly":
        setBeforeyfly(updatedData);
        break;
      case "things2know":
        setThings2know(updatedData);
        break;
      case "itinerary":
        setItinerary(updatedData);
        break;
      case "budget":
        setBudget(updatedData);
        break;
      case "packinglist":
        setPackinglist(updatedData);
        break;
      default:
        break;
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert the days structure to a flat activities array for backend compatibility
    const activitiesArray = days.flatMap(day => 
      day.activities.map(activity => ({
        name: activity.activity,
        icon: activity.icon
      }))
    );
    
    // Format the days data for the itinerary object - match the exact structure provided
    const itineraryDays = days.map(day => ({
      day: day.dayNumber,
      activities: day.activities.map(activity => ({
        time: activity.time,
        title: activity.activity,
        description: activity.description || "",
        icon: activity.icon
      }))
    }));
    
    // Prepare the itinerary data object according to specified structure
    const itineraryData = {
      title,
      image,
      desc,
      rating: parseFloat(rating) || 0,
      destination,
      beforeyfly,
      things2know,
      itinerary: {
        days: itineraryDays
      },
      budget: {
        total: budget.total || "¥0",
        breakdown: {
          // Add all custom budget fields from user input
          ...Object.entries(budget)
            .filter(([key]) => !['total', 'breakdown'].includes(key))
            .reduce((obj, [key, value]) => ({ ...obj, [key]: value }), {})
        }
      },
      packinglist: {
        ...packinglist, // Include all custom key-value pairs
        // Filter out the categorized items and retain the custom ones
        essentials: Object.keys(packinglist).filter(key => key.includes('essential')).map(key => packinglist[key]) || [],
        clothing: Object.keys(packinglist).filter(key => key.includes('clothing')).map(key => packinglist[key]) || [],
        extras: Object.keys(packinglist)
          .filter(key => !key.includes('essential') && !key.includes('clothing') && !['essentials', 'clothing', 'extras'].includes(key))
          .map(key => packinglist[key]) || []
      },
      createdAt: new Date().toISOString()
    };
    
    onSubmit(itineraryData);
    console.log("Submitted Itinerary:", itineraryData);
  };

  return (
    <div className="itinerary-form-overlay">
      <div className="itinerary-form-container">
        <div className="itinerary-form-header">
          <h2>Create New Itinerary</h2>
          <button className="close-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="itinerary-form">
          <div className="form-grid">
            <div className="form-section">
              <h3>Basic Information</h3>
              <div className="form-group">
                <label htmlFor="title">Title</label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter itinerary title"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="image">Image URL</label>
                <input
                  id="image"
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="Enter image URL"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="desc">Description</label>
                <textarea
                  id="desc"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Enter description"
                  rows={3}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="rating">Rating</label>
                  <input
                    id="rating"
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    placeholder="0-5"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="destination">Destination</label>
                  <input
                    id="destination"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Enter destination"
                    required
                  />
                </div>
              </div>
            </div>
            
            <div className="form-section">
              <h3>Daily Itinerary</h3>
              
              {days.map((day, dayIndex) => (
                <div key={`day-${day.dayNumber}`} className="day-container">
                  <div className="day-header">
                    <h4>Day {day.dayNumber}</h4>
                    {days.length > 1 && (
                      <button 
                        type="button" 
                        className="remove-btn" 
                        onClick={() => handleRemoveDay(dayIndex)}
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                  
                  {day.activities.map((activity, activityIndex) => (
                    <div key={activity.id} className="activity-item">
                      <div className="form-row">
                        <div className="icon-selector" onClick={() => handleOpenIconSelector(dayIndex, activityIndex)}>
                          {availableIcons.find(i => i.name === activity.icon)?.component && 
                            React.createElement(availableIcons.find(i => i.name === activity.icon).component, { size: 18 })
                          }
                        </div>
                        
                        <div className="form-group small">
                          <label>Time</label>
                          <input
                            type="text"
                            value={activity.time}
                            onChange={(e) => handleActivityChange(dayIndex, activityIndex, "time", e.target.value)}
                            placeholder="Time"
                          />
                        </div>
                        
                        <div className="form-group">
                          <label>Activity</label>
                          <input
                            type="text"
                            value={activity.activity}
                            onChange={(e) => handleActivityChange(dayIndex, activityIndex, "activity", e.target.value)}
                            placeholder="Activity title"
                          />
                        </div>
                        
                        <div className="form-group">
                          <label>Description</label>
                          <input
                            type="text"
                            value={activity.description || ""}
                            onChange={(e) => handleActivityChange(dayIndex, activityIndex, "description", e.target.value)}
                            placeholder="Activity description"
                          />
                        </div>
                        
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => handleRemoveActivity(dayIndex, activityIndex)}
                          disabled={day.activities.length === 1 && days.length === 1}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    className="add-button small"
                    onClick={() => handleAddActivity(dayIndex)}
                  >
                    <Plus size={16} /> Add Activity
                  </button>
                </div>
              ))}
              
              <button
                type="button"
                className="add-button"
                onClick={handleAddDay}
              >
                <Plus size={16} /> Add Day
              </button>
              
              {/* Icon Selector Modal */}
              {showIconSelector && (
                <div className="icon-selector-modal">
                  <div className="icon-selector-content">
                    <div className="icon-selector-header">
                      <h4>Select Icon</h4>
                      <button 
                        type="button" 
                        className="close-button" 
                        onClick={() => setShowIconSelector(false)}
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="icon-grid">
                      {availableIcons.map((icon) => (
                        <div 
                          key={icon.name} 
                          className="icon-item" 
                          onClick={() => handleSelectIcon(icon.name)}
                        >
                          <icon.component size={24} />
                          <span>{icon.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Key-Value Sections */}
          <div className="key-value-sections">
            {["beforeyfly", "things2know", "itinerary", "budget", "packinglist"].map((category) => (
              <div key={category} className="key-value-section">
                <h3>{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                <div className="key-value-items">
                  {Object.entries(eval(category)).map(([key, value]) => (
                    <div key={key} className="key-value-item">
                      <span className="key">{key}:</span>
                      <span className="value">{value}</span>
                      <button
                        type="button"
                        className="remove-btn small"
                        onClick={() => handleRemoveKeyValue(category, key)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="key-value-input">
                  <input
                    type="text"
                    placeholder="Key"
                    value={keyValueInputs[category].key}
                    onChange={(e) => handleKeyValueChange(category, "key", e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Value"
                    value={keyValueInputs[category].value}
                    onChange={(e) => handleKeyValueChange(category, "value", e.target.value)}
                  />
                  <button
                    type="button"
                    className="add-button small"
                    onClick={() => handleAddKeyValue(category)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="form-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-button">
              Create Itinerary
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// EditItineraryForm Component
function EditItineraryForm({ itinerary, onCancel, onSubmit, availableIcons }) {
  const [title, setTitle] = useState(itinerary.title || "");
  const [image, setImage] = useState(itinerary.image || "");
  const [desc, setDesc] = useState(itinerary.desc || "");
  const [rating, setRating] = useState(itinerary.rating || 0);
  const [destination, setDestination] = useState(itinerary.destination || "");
  
  // Convert existing itinerary structure to days format for the form
  const [days, setDays] = useState(() => {
    if (itinerary.itinerary && itinerary.itinerary.days && itinerary.itinerary.days.length > 0) {
      return itinerary.itinerary.days.map(day => ({
        dayNumber: day.day,
        activities: day.activities.map((activity, index) => ({
          id: `${day.day}-${index + 1}`,
          activity: activity.title,
          time: activity.time,
          icon: activity.icon || "Coffee"
        }))
      }));
    } else {
      return [{ 
        dayNumber: 1, 
        activities: [
          { id: '1-1', activity: "", time: "", icon: "Coffee" }
        ] 
      }];
    }
  });
  
  // Icon selector state
  const [showIconSelector, setShowIconSelector] = useState(false);
  const [currentEditingActivity, setCurrentEditingActivity] = useState(null);
  
  // Object states for key-value pairs
  const [beforeyfly, setBeforeyfly] = useState(() => {
    return itinerary.beforeyfly || {};
  });
  const [things2know, setThings2know] = useState(() => {
    return itinerary.things2know || {};
  });
  const [itineraryDetails, setItineraryDetails] = useState(() => {
    return {
      notes: itinerary.itinerary?.notes || ""
    };
  });
  const [budget, setBudget] = useState(() => {
    const budgetData = {};
    if (itinerary.budget) {
      // Copy all budget fields including custom ones
      Object.entries(itinerary.budget).forEach(([key, value]) => {
        // For total and any direct properties, copy them directly
        if (key !== 'breakdown') {
          budgetData[key] = value;
        }
      });
      
      // If there's a breakdown object, add those key-value pairs directly to the budget object
      if (itinerary.budget.breakdown) {
        Object.entries(itinerary.budget.breakdown).forEach(([key, value]) => {
          budgetData[key] = value;
        });
      }
    }
    return budgetData;
  });
  const [packinglist, setPackinglist] = useState(() => {
    const packingData = {};
    if (itinerary.packinglist) {
      // First add all custom key-value pairs that aren't arrays
      Object.entries(itinerary.packinglist).forEach(([key, value]) => {
        if (!Array.isArray(value) && typeof value === 'string') {
          packingData[key] = value;
        }
      });
      
      // Handle standard array categories
      if (itinerary.packinglist.essentials) {
        itinerary.packinglist.essentials.forEach((item, index) => {
          packingData[`essential-${index}`] = item;
        });
      }
      if (itinerary.packinglist.clothing) {
        itinerary.packinglist.clothing.forEach((item, index) => {
          packingData[`clothing-${index}`] = item;
        });
      }
      if (itinerary.packinglist.extras) {
        itinerary.packinglist.extras.forEach((item, index) => {
          packingData[`extra-${index}`] = item;
        });
      }
    }
    return packingData;
  });
  
  // For key-value pair inputs
  const [keyValueInputs, setKeyValueInputs] = useState({
    beforeyfly: { key: "", value: "" },
    things2know: { key: "", value: "" },
    itinerary: { key: "", value: "" },
    budget: { key: "", value: "" },
    packinglist: { key: "", value: "" }
  });

  // Add a new day
  const handleAddDay = () => {
    const lastDayNumber = days.length > 0 ? days[days.length - 1].dayNumber : 0;
    const newDayNumber = lastDayNumber + 1;
    
    setDays([
      ...days, 
      { 
        dayNumber: newDayNumber, 
        activities: [
          { 
            id: `${newDayNumber}-1`, 
            activity: "", 
            time: "", 
            icon: "Coffee" 
          }
        ] 
      }
    ]);
  };

  // Add a new activity to a specific day
  const handleAddActivity = (dayIndex) => {
    const updatedDays = [...days];
    const dayActivities = updatedDays[dayIndex].activities;
    const newActivityId = `${updatedDays[dayIndex].dayNumber}-${dayActivities.length + 1}`;
    
    updatedDays[dayIndex].activities.push({
      id: newActivityId,
      activity: "",
      time: "",
      icon: "Coffee"
    });
    
    setDays(updatedDays);
  };

  // Update activity values
  const handleActivityChange = (dayIndex, activityIndex, field, value) => {
    const updatedDays = [...days];
    updatedDays[dayIndex].activities[activityIndex][field] = value;
    setDays(updatedDays);
  };

  // Remove an activity
  const handleRemoveActivity = (dayIndex, activityIndex) => {
    const updatedDays = [...days];
    
    // If it's the last activity in a day and not the first day, remove the whole day
    if (updatedDays[dayIndex].activities.length === 1 && days.length > 1) {
      updatedDays.splice(dayIndex, 1);
    } else {
      // Otherwise just remove the activity
      updatedDays[dayIndex].activities.splice(activityIndex, 1);
    }
    
    setDays(updatedDays);
  };
  
  // Remove a day
  const handleRemoveDay = (dayIndex) => {
    const updatedDays = [...days];
    updatedDays.splice(dayIndex, 1);
    
    // If all days are removed, add one empty day
    if (updatedDays.length === 0) {
      updatedDays.push({
        dayNumber: 1,
        activities: [{ id: '1-1', activity: "", time: "", icon: "Coffee" }]
      });
    }
    
    setDays(updatedDays);
  };
  
  // Open icon selector for an activity
  const handleOpenIconSelector = (dayIndex, activityIndex) => {
    setCurrentEditingActivity({ dayIndex, activityIndex });
    setShowIconSelector(true);
  };
  
  // Select an icon for the current activity
  const handleSelectIcon = (iconName) => {
    if (currentEditingActivity) {
      const { dayIndex, activityIndex } = currentEditingActivity;
      const updatedDays = [...days];
      updatedDays[dayIndex].activities[activityIndex].icon = iconName;
      setDays(updatedDays);
      setShowIconSelector(false);
    }
  };

  // Handle key-value input changes
  const handleKeyValueChange = (category, field, value) => {
    setKeyValueInputs({
      ...keyValueInputs,
      [category]: {
        ...keyValueInputs[category],
        [field]: value
      }
    });
  };

  // Add key-value pair to respective category
  const handleAddKeyValue = (category) => {
    const { key, value } = keyValueInputs[category];
    if (key.trim() && value.trim()) {
      const categoryName = category === "itinerary" ? "itineraryDetails" : category;
      const updatedData = { ...eval(categoryName) };
      updatedData[key.trim()] = value.trim();
      
      // Update the appropriate state based on the category
      switch(category) {
        case "beforeyfly":
          setBeforeyfly(updatedData);
          break;
        case "things2know":
          setThings2know(updatedData);
          break;
        case "itinerary":
          setItineraryDetails(updatedData);
          break;
        case "budget":
          setBudget(updatedData);
          break;
        case "packinglist":
          setPackinglist(updatedData);
          break;
        default:
          break;
      }
      
      // Reset input fields for this category
      setKeyValueInputs({
        ...keyValueInputs,
        [category]: { key: "", value: "" }
      });
    }
  };

  // Remove key-value pair from category
  const handleRemoveKeyValue = (category, keyToRemove) => {
    const categoryName = category === "itinerary" ? "itineraryDetails" : category;
    const updatedData = { ...eval(categoryName) };
    delete updatedData[keyToRemove];
    
    // Update the appropriate state based on the category
    switch(category) {
      case "beforeyfly":
        setBeforeyfly(updatedData);
        break;
      case "things2know":
        setThings2know(updatedData);
        break;
      case "itinerary":
        setItineraryDetails(updatedData);
        break;
      case "budget":
        setBudget(updatedData);
        break;
      case "packinglist":
        setPackinglist(updatedData);
        break;
      default:
        break;
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert the days structure to a flat activities array for backend compatibility
    const activitiesArray = days.flatMap(day => 
      day.activities.map(activity => ({
        name: activity.activity,
        icon: activity.icon
      }))
    );
    
    // Format the days data for the itinerary object
    const itineraryDays = days.map(day => ({
      day: day.dayNumber,
      date: new Date(Date.now() + (day.dayNumber - 1) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      activities: day.activities.map(activity => ({
        time: activity.time,
        title: activity.activity,
        description: activity.activity,
        icon: activity.icon
      }))
    }));
    
    // Prepare the updated itinerary data
    const updatedItinerary = {
      ...itinerary,
      title,
      image,
      desc,
      rating: parseFloat(rating) || 0,
      destination,
      activities: activitiesArray,
      beforeyfly,
      things2know,
      itinerary: {
        ...itinerary.itinerary,
        tripTitle: title,
        startDate: itinerary.itinerary?.startDate || new Date().toISOString().split('T')[0],
        endDate: itinerary.itinerary?.endDate || new Date(Date.now() + days.length * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        days: itineraryDays,
        notes: itineraryDetails.notes || ""
      },
      budget: {
        total: budget.total || "¥0",
        breakdown: {
          // Add all custom budget fields from user input
          ...Object.entries(budget)
            .filter(([key]) => !['total', 'breakdown'].includes(key))
            .reduce((obj, [key, value]) => ({ ...obj, [key]: value }), {})
        }
      },
      packinglist: {
        essentials: Object.keys(packinglist).filter(key => key.includes('essential')).map(key => packinglist[key]) || [],
        clothing: Object.keys(packinglist).filter(key => key.includes('clothing')).map(key => packinglist[key]) || [],
        extras: Object.keys(packinglist).filter(key => !key.includes('essential') && !key.includes('clothing')).map(key => packinglist[key]) || []
      }
    };
    
    onSubmit(updatedItinerary);
  };

  return (
    <form onSubmit={handleSubmit} className="itinerary-form">
      <div className="form-grid">
        <div className="form-section">
          <h3>Basic Information</h3>
          <div className="form-group">
            <label htmlFor="edit-title">Title</label>
            <input
              id="edit-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter itinerary title"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="edit-image">Image URL</label>
            <input
              id="edit-image"
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Enter image URL"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="edit-desc">Description</label>
            <textarea
              id="edit-desc"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Enter description"
              rows={3}
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="edit-rating">Rating</label>
              <input
                id="edit-rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                placeholder="0-5"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="edit-destination">Destination</label>
              <input
                id="edit-destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter destination"
                required
              />
            </div>
          </div>
        </div>
        
        <div className="form-section">
          <h3>Daily Itinerary</h3>
          
          {days.map((day, dayIndex) => (
            <div key={`day-${day.dayNumber}`} className="day-container">
              <div className="day-header">
                <h4>Day {day.dayNumber}</h4>
                {days.length > 1 && (
                  <button 
                    type="button" 
                    className="remove-btn" 
                    onClick={() => handleRemoveDay(dayIndex)}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              
              {day.activities.map((activity, activityIndex) => (
                <div key={activity.id} className="activity-item">
                  <div className="form-row">
                    <div className="icon-selector" onClick={() => handleOpenIconSelector(dayIndex, activityIndex)}>
                      {availableIcons.find(i => i.name === activity.icon)?.component && 
                        React.createElement(availableIcons.find(i => i.name === activity.icon).component, { size: 18 })
                      }
                    </div>
                    
                    <div className="form-group small">
                      <label>Time</label>
                      <input
                        type="text"
                        value={activity.time}
                        onChange={(e) => handleActivityChange(dayIndex, activityIndex, "time", e.target.value)}
                        placeholder="Time"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Activity</label>
                      <input
                        type="text"
                        value={activity.activity}
                        onChange={(e) => handleActivityChange(dayIndex, activityIndex, "activity", e.target.value)}
                        placeholder="Activity description"
                      />
                    </div>
                    
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => handleRemoveActivity(dayIndex, activityIndex)}
                      disabled={day.activities.length === 1 && days.length === 1}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}
              
              <button
                type="button"
                className="add-button small"
                onClick={() => handleAddActivity(dayIndex)}
              >
                <Plus size={16} /> Add Activity
              </button>
            </div>
          ))}
          
          <button
            type="button"
            className="add-button"
            onClick={handleAddDay}
          >
            <Plus size={16} /> Add Day
          </button>
          
          {/* Icon Selector Modal */}
          {showIconSelector && (
            <div className="icon-selector-modal">
              <div className="icon-selector-content">
                <div className="icon-selector-header">
                  <h4>Select Icon</h4>
                  <button 
                    type="button" 
                    className="close-button" 
                    onClick={() => setShowIconSelector(false)}
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="icon-grid">
                  {availableIcons.map((icon) => (
                    <div 
                      key={icon.name} 
                      className="icon-item" 
                      onClick={() => handleSelectIcon(icon.name)}
                    >
                      <icon.component size={24} />
                      <span>{icon.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Key-Value Sections */}
      <div className="key-value-sections">
        {[
          { name: "beforeyfly", label: "Before You Fly", data: beforeyfly },
          { name: "things2know", label: "Things To Know", data: things2know },
          { name: "itinerary", label: "Itinerary Details", data: itineraryDetails },
          { name: "budget", label: "Budget", data: budget },
          { name: "packinglist", label: "Packing List", data: packinglist }
        ].map((section) => (
          <div key={section.name} className="key-value-section">
            <h3>{section.label}</h3>
            <div className="key-value-items">
              {Object.entries(section.data).map(([key, value]) => (
                <div key={key} className="key-value-item">
                  <span className="key">{key}:</span>
                  <span className="value">{value}</span>
                  <button
                    type="button"
                    className="remove-btn small"
                    onClick={() => handleRemoveKeyValue(section.name, key)}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
            
            <div className="key-value-input">
              <input
                type="text"
                placeholder="Key"
                value={keyValueInputs[section.name].key}
                onChange={(e) => handleKeyValueChange(section.name, "key", e.target.value)}
              />
              <input
                type="text"
                placeholder="Value"
                value={keyValueInputs[section.name].value}
                onChange={(e) => handleKeyValueChange(section.name, "value", e.target.value)}
              />
              <button
                type="button"
                className="add-button small"
                onClick={() => handleAddKeyValue(section.name)}
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="form-actions">
        <button type="button" className="cancel-button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="submit-button">
          Save Changes
        </button>
      </div>
    </form>
  );
}

export default Itinerary;



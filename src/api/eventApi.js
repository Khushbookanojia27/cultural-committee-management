
const API_URL = "https://cultural-committee-management.onrender.com/api/events";

export const getAllEvents = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error fetching events:", error);
    return {
      success: false,
      events: [],
    };
  }
};

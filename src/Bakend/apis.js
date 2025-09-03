// src/Bakend/apis.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

export const getApplicationStatus = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/application-status/view`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response && response.data) {
      return response.data; // ✅ always returns your JSON array
    } else {
      throw new Error("Invalid API response");
    }
  } catch (error) {
    console.error("Error fetching application status:", error);
    throw error;
  }
};

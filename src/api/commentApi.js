const API_URL = "http://localhost:5000/api";

export const commentApi = {
  getComments: async () => {
    try {
      const response = await fetch(`${API_URL}/comments`);
      return response.json();
    } catch (error) {
      console.error("Error fetching comments:", error);
      return [];
    }
  },

  getPosts: async () => {
    try {
      const response = await fetch(`${API_URL}/posts`);
      return response.json();
    } catch (error) {
      console.error("Error fetching posts:", error);
      return [];
    }
  },

  addReply: async (parentId, text) => {
    try {
      const response = await fetch(`${API_URL}/comments/reply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ parentId, text }),
      });
      return response.json();
    } catch (error) {
      console.error("Error adding reply:", error);
      return [];
    }
  },
};
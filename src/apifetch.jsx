import initialData from "./components/nestcomment/comments.json";

let data = JSON.parse(JSON.stringify(initialData));

export const commentApi = {
  getComments: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data.comments), 300);
    });
  },

  getPosts: async () => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(data.posts), 300);
    });
  },

  addReply: async (parentId, text) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updateNodes = (list) => {
          return list.map((node) => {
            if (node.id === parentId) {
              return {
                ...node,
                children: [
                  ...node.children,
                  {
                    id: Date.now().toString(),
                    author: "Guest User",
                    content: text,
                    colordegree: "#22c55e",
                    degree: "1",
                    children: [],
                  },
                ],
              };
            }
            if (node.children)
              return { ...node, children: updateNodes(node.children) };
            return node;
          });
        };
        data.comments = updateNodes(data.comments);
        resolve(data.comments);
      }, 300);
    });
  },
};
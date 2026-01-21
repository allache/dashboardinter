import React, { useState } from "react";
import { Comment, Avatar, Input, Button } from "antd";
import dayjs from "dayjs";

const { TextArea } = Input;

const initialComments = [
  {
    id: 1,
    author: "Ahmed",
    content: "This is the first comment",
    datetime: "2026-01-06",
    replies: [
      {
        id: 2,
        author: "Sara",
        content: "This is a reply",
        datetime: "2026-01-06",
        replies: [],
      },
    ],
  },
];

export default function NestedComments() {
  const [comments, setComments] = useState(initialComments);
  const [replyText, setReplyText] = useState("");
  const [activeReply, setActiveReply] = useState(null);

  const addReply = (commentId) => {
    const addReplyRecursive = (items) =>
      items.map((item) => {
        if (item.id === commentId) {
          return {
            ...item,
            replies: [
              ...item.replies,
              {
                id: Date.now(),
                author: "You",
                content: replyText,
                datetime: dayjs().format("YYYY-MM-DD HH:mm"),
                replies: [],
              },
            ],
          };
        }
        return {
          ...item,
          replies: addReplyRecursive(item.replies),
        };
      });

    setComments(addReplyRecursive(comments));
    setReplyText("");
    setActiveReply(null);
  };

  const renderComments = (items) => {
    return items.map((item) => (
      <div key={item.id} style={{ marginLeft: 16 }}>
        <Comment
          author={item.author}
          avatar={<Avatar>{item.author[0]}</Avatar>}
          content={item.content}
          datetime={item.datetime}
          actions={[
            <span onClick={() => setActiveReply(item.id)}>Reply</span>,
          ]}
        />

        {activeReply === item.id && (
          <div style={{ marginBottom: 16, marginLeft: 48 }}>
            <TextArea
              rows={2}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            />
            <Button
              type="primary"
              size="small"
              style={{ marginTop: 8 }}
              onClick={() => addReply(item.id)}
            >
              Submit
            </Button>
          </div>
        )}

        {item.replies.length > 0 && (
          <div style={{ marginLeft: 48 }}>
            {renderComments(item.replies)}
          </div>
        )}
      </div>
    ));
  };

  return <div>{renderComments(comments)}</div>;
}

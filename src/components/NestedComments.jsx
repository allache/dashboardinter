import React, { useState } from "react";
import { List, Avatar, Input, Button, Card } from "antd";
import dayjs from "dayjs";

const { TextArea } = Input;

const initialComments = [
  {
    id: 1,
    author: "Ahmed",
    content: "This is the first comment",
    createdAt: "2026-01-06T00:00:00",
    date: "January 6 at 12:00 AM",
    replies: [
      {
        id: 2,
        author: "Sara",
        content: "This is a reply",
        createdAt: "2026-01-06T00:05:00",
        date: "January 6 at 12:05 AM",
        replies: [],
      },
    ],
  },
];

export default function NestedComments() {
  const [comments, setComments] = useState(initialComments);
  const [replyText, setReplyText] = useState("");
  const [activeReply, setActiveReply] = useState(null);

  const addReply = (parentId) => {
    const now = dayjs();
    const loop = (list) =>
      list.map((item) => {
        if (item.id === parentId) {
          return {
            ...item,
            replies: [
              ...item.replies,
              {
                id: Date.now(),
                author: "You",
                content: replyText,
                createdAt: now.toISOString(),
                date: now.format("YYYY-MM-DD HH:mm"),
                replies: [],
              },
            ],
          };
        }
        return { ...item, replies: loop(item.replies) };
      });

    setComments(loop(comments));
    setReplyText("");
    setActiveReply(null);
  };

  const renderComments = (list, level = 0) =>
    list.map((item) => (
      <div key={item.id} style={{ marginLeft: level * 32 }}>
        <Card
          author={item.author}
          avatar={<Avatar>{item.author[0]}</Avatar>}
          content={item.content}
          datetime={item.date || item.datetime || item.createdAt}
          actions={[
            <span onClick={() => setActiveReply(item.id)}>Reply</span>,
          ]}
        />

        {activeReply === item.id && (
          <div style={{ marginLeft: 48, marginBottom: 16 }}>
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

        {item.replies.length > 0 &&
          renderComments(item.replies, level + 1)}
      </div>
    ));

  return <div>{renderComments(comments)}</div>;
}

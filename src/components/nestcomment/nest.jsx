import React, { useState } from "react";
import { Avatar, Button, Input, Space, Typography, Tooltip, DatePicker } from "antd";
import { Card, Image } from "antd";
import {
  LikeFilled,
  LikeOutlined,
  DislikeFilled,
  DislikeOutlined,
  UserOutlined,
} from "@ant-design/icons";
import initialData from "./comments.json";
import "./button.css";
import "./nest-bg.css";
import axios from "axios";

import { Layout, List } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Text } = Typography;
const { TextArea } = Input;
const { Header, Content } = Layout;
const { Title } = Typography;

const CommentItem = ({ comment, onAddReply }) => {
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [action, setAction] = useState(null);
  const [likes, setLikes] = useState(Math.floor(Math.random() * 10));

  const handleLike = () => {
    if (action === "liked") {
      setAction(null);
      setLikes((prev) => prev - 1);
    } else {
      setAction("liked");
      setLikes((prev) => prev + 1);
    }
  };

  const handleDislike = () => {
    if (action === "disliked") {
      setAction(null);
    } else {
      if (action === "liked") setLikes((prev) => prev - 1);
      setAction("disliked");
    }
  };
  //{post.media?.type === 'image' && <img src={post.media.url} />}
  //{post.media?.type === 'video' && <video src={post.media.url} controls />}
  //{!post.media && <p>{post.description}</p>}
  const handleReplySubmit = () => {
    if (!replyText.trim()) return;
    onAddReply(comment.id, replyText);
    setReplyText("");
    setShowReply(false);
  };

  return (
    <div style={{ marginTop: 12, position: "relative" }}>
      <div style={{ display: "flex", gap: "8px" }}>
        <Avatar
          size={32}
          icon={<UserOutlined />}
          style={{ flexShrink: 0, zIndex: 1 }}
        />

        <div
          style={{ display: "flex", flexDirection: "column", width: "100%" }}
        >
          <div
            style={{
              backgroundColor: comment.colordegree,
              padding: "8px 12px",
              borderRadius: "18px",
              width: "fit-content",
              maxWidth: "90%",
            }}
          >
            <Text strong style={{ fontSize: "13px", display: "block" }}>
              {comment.author}
            </Text>
            {/* show timestamp if available */}
            {comment.date || comment.createdAt ? (
              <Text
                type="secondary"
                style={{ fontSize: "11px", display: "block" }}
              >
                {comment.date
                  ? comment.date
                  : dayjs(comment.createdAt).format("MMMM D [at] h:mm A")}
              </Text>
            ) : null}
            <Text style={{ fontSize: "14px", lineHeight: "1.2" }}>
              {comment.content}
            </Text>
          </div>

          <Space size={12} style={{ marginLeft: 12, marginTop: 2 }}>
            <Text
              onClick={handleLike}
              style={{
                fontSize: "12px",
                cursor: "pointer",
                fontWeight: "700",
                color: "#0866ff", // Updated to match square-button color
              }}
            ></Text>
            <Text
              onClick={handleDislike}
              style={{
                fontSize: "12px",
                cursor: "pointer",
                fontWeight: "700",
                color: action === "disliked" ? "#f02849" : "#65676b",
              }}
            >
              Dislike
            </Text>
            <Text
              onClick={() => setShowReply(!showReply)}
              style={{
                fontSize: "12px",
                cursor: "pointer",
                fontWeight: "700",
                color: "#65676b",
              }}
            >
              Reply
            </Text>
            {likes > 0 && (
              <span
                style={{
                  fontSize: "12px",
                  color: "#65676b",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <LikeFilled style={{ color: "#0866ff", fontSize: "10px" }} />{" "}
                {likes}
              </span>
            )}
          </Space>

          {showReply && (
            <div style={{ marginTop: 8, display: "flex", gap: "8px" }}>
              <Avatar size={24} icon={<UserOutlined />} />
              <div style={{ flex: 1 }}>
                <TextArea
                  autoSize={{ minRows: 1, maxRows: 6 }}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a reply..."
                  style={{
                    borderRadius: "18px",
                    backgroundColor: "#f0f2f5",
                    border: "none",
                  }}
                  onPressEnter={(e) => {
                    if (!e.shiftKey) {
                      e.preventDefault();
                      handleReplySubmit();
                    }
                  }}
                />
              </div>
            </div>
          )}

          <div
            style={{
              marginLeft: 4,
              borderLeft: "2px solid #e5e5e5",
              paddingLeft: 12,
            }}
          >
            {comment.children?.map((child) => (
              <CommentItem
                key={child.id}
                comment={child}
                onAddReply={onAddReply}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Nest() {
  const [comments, setComments] = useState(initialData.comments);
  const [posts] = useState(initialData.posts);
  const [selectedPostId, setSelectedPostId] = useState("150");
  const [selected, setSelected] = useState(1);
  const [filteredPosts, setFilteredPosts] = useState(initialData.posts);
  const [dateRange, setDateRange] = useState([null, null]);
  const colors = ["#22c55e", "#84cc16", "#eab308", "#f97316", "#ef4444"];

  const selectedPost = posts.find((p) => p.id === selectedPostId);
  const postComments = comments.filter((c) => c.postedid === selectedPostId);

  const countNodeDegree = (node, deg) => {
    let cnt = node.degree === deg ? 1 : 0;
    if (node.children && node.children.length) {
      for (const child of node.children) {
        cnt += countNodeDegree(child, deg);
      }
    }
    return cnt;
  };

  const handleAddReply = async (parentId, text) => {
    const updateNodes = (list) => {
      return list.map((node) => {
        if (node.id === parentId) {
          return {
            ...node,
            children: [
              ...(node.children || []),
              {
                id: Date.now().toString(),
                author: "Guest User",
                content: text,
                colordegree: "#3df433",
                degree: "0",
                createdAt: new Date().toISOString(),
                date: dayjs().format("MMMM D [at] h:mm A"),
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

    // Optimistic local update while persisting to server
    setComments((prev) => updateNodes(prev));

    try {
      const res = await axios.post("http://localhost:4000/api/reply", {
        parentId,
        text,
        
      });
      if (res.data && res.data.comments) {
        setComments(res.data.comments);
      }
    } catch (err) {
      console.error("Failed to save reply to server, kept local change", err);
    }
  };

  const buttons = [1, 2, 3, 4, 5];

  const handleClick = (id) => {
    setSelected(id);
  };

  // Store selected date range
  const handleDateRangeChange = (dates) => {
    setDateRange(dates);
  };

  // Apply filter when button is clicked
  const handleApplyFilter = () => {
    console.log("Filter clicked, dateRange:", dateRange);
    if (dateRange && dateRange[0] && dateRange[1]) {
      const startDate = dayjs(dateRange[0]).startOf('day');
      const endDate = dayjs(dateRange[1]).endOf('day');
      
      console.log("Start date:", startDate.format('YYYY-MM-DD HH:mm:ss'));
      console.log("End date:", endDate.format('YYYY-MM-DD HH:mm:ss'));
      
      const filtered = posts.filter((post) => {
        if (!post.createdAt) {
          console.log("Post without createdAt:", post.id);
          return false;
        }
        const postDate = dayjs(post.createdAt);
        const isInRange = postDate.isSameOrAfter(startDate) && postDate.isSameOrBefore(endDate);
        console.log("Post", post.id, "date:", postDate.format('YYYY-MM-DD HH:mm:ss'), "in range:", isInRange);
        return isInRange;
      });
      
      console.log("Filtered posts count:", filtered.length);
      setFilteredPosts(filtered);
    } else {
      console.log("Date range incomplete:", dateRange);
    }
  };

  // Clear filter
  const handleClearFilter = () => {
    setDateRange([null, null]);
    setFilteredPosts(posts);
  };

  return (
    <>
      <div
        className="nest-bg-root"
        style={{
          display: "flex",
          height: "100vh",
          fontFamily: "Segoe UI, Arial, sans-serif",
        }}
      >
        {/* --- LEFT SIDE: POSTS LIST --- */}
        <div
          style={{
            flex: "1",
            padding: "20px",
            borderRight: "1px solid #ddd",
            backgroundColor: "#fff",
            overflowY: "auto",
          }}
        >
              <Input
                    placeholder="Search..."
                    prefix={<SearchOutlined />}
                    size="large"
                    style={{ marginBottom: 24 }}
                  />
              
              <div style={{ marginBottom: "20px" }}>
                <Typography.Text strong style={{ marginBottom: "10px", display: "block" }}>
                  Filter by Date Range:
                </Typography.Text>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
                  <DatePicker.RangePicker
                    showTime={{ format: "HH:mm" }}
                    format="YYYY-MM-DD HH:mm"
                    onChange={handleDateRangeChange}
                    style={{ flex: 1 }}
                    placeholder={["Start Date", "End Date"]}
                  />
                  <Button 
                    type="primary" 
                    onClick={handleApplyFilter}
                    style={{ backgroundColor: "#1890ff" }}
                  >
                    Filter
                  </Button>
                  <Button 
                    onClick={handleClearFilter}
                  >
                    Clear
                  </Button>
                </div>
              </div>
          
          <Title level={3} style={{ marginBottom: "20px" }}>
            Posts
          </Title>

              {filteredPosts.map((post) => (
            <Card
              key={post.id}
              fv
              style={{
                marginBottom: "20px",
                cursor: "pointer",
                border:
                  selectedPostId === post.id
                    ? "2px solid #1890ff"
                    : "1px solid #ddd",
                backgroundColor:
                  selectedPostId === post.id ? "#f0f5ff" : "#fff",
              }}
              onClick={() => setSelectedPostId(post.id)}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <Avatar size={40} style={{ backgroundColor: "#87d068" }}>
                  {post.author.charAt(0)}
                </Avatar>
                <div style={{ marginLeft: "10px" }}>
                  <Text strong style={{ display: "block" }}>
                    {post.author}
                  </Text>
                  <Text type="secondary" style={{ fontSize: "12px" }}>
                    {post.date}
                  </Text>
                </div>
              </div>

              {post.media?.type === "image" && (
                <Image
                  width="50%"
                  src={post.image}
                  alt="post"
                  style={{ borderRadius: "8px", marginBottom: "12px" }}
                />
              )}

              {post.media?.type === "video" && (
                <video
                  width="100%"
                  style={{ borderRadius: "8px", marginBottom: "12px" }}
                  poster="https://fastly.picsum.photos/id/46/3264/2448.jpg?hmac=ZHE8nk-Q9uRp4MxgKNvN7V7pYFvA-9BCv99ltY3HBv4"
                  controls
                >
                  <source src={post.image} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}

              <Text
                style={{
                  fontSize: "15px",
                  display: "block",
                  marginBottom: "12px",
                }}
              >
                {post.description}
              </Text>
            </Card>
          ))}
        </div>

        {/* --- RIGHT SIDE: SELECTED POST & COMMENTS --- */}
        <div
          style={{
            flex: "1",
            padding: "20px",
            overflowY: "auto",
            backgroundColor: "#fff",
          }}
        >
          {selectedPost && (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <Avatar size={40} style={{ backgroundColor: "#87d068" }}>
                  {selectedPost.author.charAt(0)}
                </Avatar>
                <div style={{ marginLeft: "10px" }}>
                  <Text strong style={{ display: "block" }}>
                    {selectedPost.author}
                  </Text>
                  <Text type="secondary" style={{ fontSize: "12px" }}>
                    {selectedPost.date}
                  </Text>
                </div>
              </div>

              {selectedPost.media?.type === "image" && (
                <Image
                  width="50%"
                  src={selectedPost.image}
                  alt={selectedPost.image}
                  style={{ borderRadius: "8px", marginBottom: "12px" }}
                />
              )}

              {selectedPost.media?.type === "video" && (
                <video
                  width="100%"
                  style={{ borderRadius: "8px", marginBottom: "12px" }}
                  poster="https://fastly.picsum.photos/id/46/3264/2448.jpg?hmac=ZHE8nk-Q9uRp4MxgKNvN7V7pYFvA-9BCv99ltY3HBv4"
                  controls
                >
                  <source src={selectedPost.image} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}

              {!selectedPost.media && (
                <div
                  style={{
                    marginBottom: "12px",
                    padding: "12px",
                    backgroundColor: "#f0f2f5",
                    borderRadius: "8px",
                  }}
                >
                  <Text
                    style={{
                      fontSize: "15px",
                      display: "block",
                      marginBottom: "12px",
                    }}
                  >
                    {selectedPost.description}
                  </Text>
                </div>
              )}

              <div
                className="button-container"
                style={{ marginBottom: "20px", display: "flex", gap: 12 }}
              >
                {buttons.map((id, index) => {
                  const count = postComments.reduce(
                    (acc, c) => acc + countNodeDegree(c, id.toString()),
                    0,
                  );

                  return (
                    <div
                      key={id}
                      style={{
                        color: "white",
                        gap: "5px" /* Add s space between the buttons */,
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 12,
                          color: "black",
                          backgroundColor: colors[index],
                          padding: "10px 20px",
                          borderRadius: "12px",
                          fontWeight: "bold",
                          marginBottom: 10,
                        }}
                      >
                        {count}
                      </div>
                      <button
                        className={`square-button ${selected === id ? "active" : ""}`}
                        style={{ "--btn-color": colors[index] }}
                        onClick={() => handleClick(id)}
                      >
                        {id}
                      </button>
                    </div>
                  );
                })}
              </div>

              <Typography.Title level={4} style={{ fontSize: "18px" }}>
                Comments
              </Typography.Title>

              {postComments
                .filter((c) => c.degree === selected.toString())
                .map((c) => (
                  <CommentItem
                    key={c.id}
                    comment={c}
                    onAddReply={handleAddReply}
                  />
                ))}
            </>
          )}
        </div>
      </div>
    </>
  );
}

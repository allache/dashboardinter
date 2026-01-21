import React, { useState } from "react";
import { Avatar, Button, Input, Space, Typography, Tooltip } from "antd";
import { Card, Image } from "antd"; // Add Image to your antd imports
import {
  LikeFilled,
  LikeOutlined,
  DislikeFilled,
  DislikeOutlined,
  UserOutlined,
} from "@ant-design/icons";
import initialComments from "./comments.json";
import "./button.css";
import img02 from '../../assets/img02.jpg';
import img01 from "../../assets/img01.jpg";
import { useEffect } from "react";
import { Layout, List } from "antd";
import { SearchOutlined } from "@ant-design/icons";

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
      // If switching from dislike to like, we only add 1 to count
      // but we change the active state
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
                color: action === "liked" ? "#0866ff" : "#65676b",
              }}
            >
              Like
            </Text>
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

          {/* Children with a Vertical Thread Line */}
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
  const [comments, setComments] = useState(initialComments);
  const [searchValue, setSearchText] = useState("");
  const [selected, setSelected] = useState(1);
  const colors = ["#22c55e", "#84cc16", "#eab308", "#f97316", "#ef4444"];

 const headerPost = comments.find(c => c.postedid === searchValue);

console.log("headerPost:", headerPost);
  useEffect(() => {
    console.log("Selected changed to:", selected);
  }, [selected]);
  const handleSearch = (e) => {
    setSearchText(e.target.value);
    //console.log("Searching for:", value);
    console.log("searchValue:", searchValue);
    // You can add logic here to filter 'comments' based on the value
  };


  const buttons = [1, 2, 3, 4, 5];

  const handleClick = (id) => {
    ("3");
    console.log(`Button ${id} clicked!`);
    setSelected(id);
  };

  const handleAddReply = (parentId, text) => {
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
    setComments(updateNodes(comments));
  };
  return (
    <>
      <div
        style={{
          display: "flex",
          height: "100vh", // Full screen height
          backgroundColor: "#f0f2f5",
          fontFamily: "Segoe UI, Arial, sans-serif",
        }}
      >
        {/* --- LEFT SIDE: THE POST --- */}

        <div
          style={{
            flex: "1", // Takes up 60% of the space
            padding: "20px",
            borderRight: "1px solid #ddd",
            backgroundColor: "#fff",
            overflowY: "auto",
          }}
        >


                                    {/* ---  ///// the search bar container ///// --- */}


          <Layout
            style={{
              maxWidth: "400px", // Limits the "length" across the screen
                 marginBottom: "40px",
              margin: "20 auto", // Centers the layout on the page
              minHeight: "15vh",
              background: "#f5f5f5",
              border: "1px solid #ddd", // Optional: to see the container boundaries
           
            }}
          >
            <Header
              style={{
                background: "#fff",
                borderBottom: "1px solid #eaeaea",
                padding: "0 20px",
              }}
            >
              <Title level={3} style={{ margin: 0, lineHeight: "64px" }}>
                Searching Post
              </Title>
            </Header>

            {/* Content */}
            <Content style={{ padding: "20px" }}>
              <Input
                placeholder="Search..."
                prefix={<SearchOutlined/>}
              // value={searchValue}
                size="large"
                borderBottom = "10px solid #eaeaea"
                onPressEnter={(e) => handleSearch(e)} 
                //onChange={(e) => {handleSearch()} } 
    
    /* Trigger the function when Enter is pressed */
               allowClear
              />
            </Content>

          </Layout>


                                            {/* ---  ///// end of search bar container ///// --- */}
          <div                                     
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <Avatar size={40} style={{ backgroundColor: "#87d068" }}>
              MZ
            </Avatar>
            <div style={{ marginLeft: "10px" }}>
              <Text strong style={{ display: "block" }}>
                Mark Zuckerberg
              </Text>
              <Text type="secondary" style={{ fontSize: "12px" }}>
                January 15 at 11:30 AM
              </Text>
            </div>
          </div>
          <Text
            style={{ fontSize: "15px", display: "block", marginBottom: "12px" }}
          >
            Just launched the new workspace! What do you all think? 🚀
          </Text>
          <Image
            width="100%"
            src={img01}
            alt="test"
            style={{ borderRadius: "8px" }}
          />
          <Typography.Title
            level={4}
            style={{ fontSize: "18px", marginTop: 0 }}
          >
            Comments
          </Typography.Title>
          {comments.map((c) => (
            <CommentItem key={c.id} comment={c} onAddReply={handleAddReply} />
          ))}
        </div>

        {/* --- RIGHT SIDE: THE COMMENTS --- */}

        <div
          style={{
            flex: "1", // Takes up 40% of the space
            padding: "20px",
            overflowY: "auto", // Allows comments to scroll independently
            backgroundColor: "#fff",
          }}
        >
        

<div className="button-container">
  {buttons.map((id, index) => (
    <button
      key={id}
      className={`square-button ${selected === id ? "active" : ""}`}
      style={{ "--btn-color": colors[index] }} // Pass the color to CSS
      onClick={() => handleClick(id)}
    >
      {id}
    </button>
  ))}
</div>
          button
          <Typography.Title
            level={4}
            style={{ fontSize: "18px", marginTop: 0 }}
          >
            Comments
          </Typography.Title>
          {comments
            .filter((c) => c.degree === selected.toString())
            .map((c) => (
              <CommentItem key={c.id}  comment={c} onAddReply={handleAddReply} />
            ))}
        </div>
      </div>
    </>
  );
}

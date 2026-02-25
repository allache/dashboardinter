import React, { useState } from 'react';
import { Avatar, Button, Input, Space, Typography, Tooltip } from 'antd';
import { Card, Image } from 'antd'; // Add Image to your antd imports
import { LikeFilled, LikeOutlined, DislikeFilled, DislikeOutlined, UserOutlined } from '@ant-design/icons';
import initialComments from './comments.json';  
import './nest-bg.css';
import dayjs from 'dayjs';

const { Text } = Typography;
const { TextArea } = Input;

  const CommentItem = ({ comment, onAddReply }) => {
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [action, setAction] = useState(null); 
  const [likes, setLikes] = useState(Math.floor(Math.random() * 10));

const handleLike = () => {
    if (action === 'liked') {
      setAction(null);
      setLikes(prev => prev - 1);
    } else {
      // If switching from dislike to like, we only add 1 to count
      // but we change the active state
      setAction('liked');
      setLikes(prev => prev + 1);
    }
  };

  const handleDislike = () => {
    if (action === 'disliked') {
      setAction(null);
    } else {
      if (action === 'liked') setLikes(prev => prev - 1);
      setAction('disliked');
    }
  };

  const handleReplySubmit = () => {
    if (!replyText.trim()) return;
    onAddReply(comment.id, replyText);
    setReplyText('');
    setShowReply(false);
  };

  return (
    <div style={{ marginTop: 12, position: 'relative' }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Avatar size={32} icon={<UserOutlined />} style={{ flexShrink: 0, zIndex: 1 }} />


        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <div style={{ 
            backgroundColor: '#f0f2f5', 
            padding: '8px 12px', 
            borderRadius: '18px', 
            width: 'fit-content',
            maxWidth: '90%'
          }}>
            <Text strong style={{ fontSize: '13px', display: 'block' }}>{comment.author}</Text>
            {comment.date || comment.createdAt ? (
              <Text type="secondary" style={{ fontSize: '11px', display: 'block' }}>
                {comment.date
                  ? comment.date
                  : dayjs(comment.createdAt).format('MMMM D [at] h:mm A')}
              </Text>
            ) : null}
            <Text style={{ fontSize: '14px', lineHeight: '1.2' }}>{comment.content}</Text>
          </div>

          <Space size={12} style={{ marginLeft: 12, marginTop: 2 }}>
            <Text 
              onClick={handleLike}
              style={{ 
                fontSize: '12px', cursor: 'pointer', fontWeight: '700',
                color: action === 'liked' ? '#0866ff' : '#65676b' 
              }}
            >
              Like
            </Text>
            <Text 
              onClick={handleDislike}
              style={{ 
                fontSize: '12px', cursor: 'pointer', fontWeight: '700',
                color: action === 'disliked' ? '#f02849' : '#65676b' 
              }}
            >
              Dislike
            </Text>
            <Text 
              onClick={() => setShowReply(!showReply)}
              style={{ fontSize: '12px', cursor: 'pointer', fontWeight: '700', color: '#65676b' }}
            >
              Reply
            </Text>
            {likes > 0 && (
              <span style={{ fontSize: '12px', color: '#65676b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <LikeFilled style={{ color: '#0866ff', fontSize: '10px' }} /> {likes}
              </span>
            )}
          </Space>

          {showReply && (
            <div style={{ marginTop: 8, display: 'flex', gap: '8px' }}>
               <Avatar size={24} icon={<UserOutlined />} />
               <div style={{ flex: 1 }}>
                <TextArea 
                  autoSize={{ minRows: 1, maxRows: 6 }}
                  value={replyText} 
                  onChange={(e) => setReplyText(e.target.value)} 
                  placeholder="Write a reply..."
                  style={{ borderRadius: '18px', backgroundColor: '#f0f2f5', border: 'none' }}
                  onPressEnter={(e) => {
                    if(!e.shiftKey) { e.preventDefault(); handleReplySubmit(); }
                  }}
                />
               </div>
            </div>
          )}

          {/* Children with a Vertical Thread Line */}
          <div style={{ 
            marginLeft: 4, 
            borderLeft: '2px solid #e5e5e5', 
            paddingLeft: 12 
          }}>
            {comment.children?.map((child) => (
              <CommentItem key={child.id} comment={child} onAddReply={onAddReply} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Nest() {
const [comments, setComments] = useState(initialComments);



  const handleAddReply = (parentId, text) => {
    const updateNodes = (list) => {
      return list.map(node => {
        if (node.id === parentId) {
          const now = new Date();
          return {
            ...node,
            children: [...node.children, {
              id: Date.now().toString(),
              author: 'Guest User',
              content: text,
              createdAt: now.toISOString(),
              date: dayjs(now).format('MMMM D [at] h:mm A'),
              children: []
            }]
          };
        }
        if (node.children) return { ...node, children: updateNodes(node.children) };
        return node;
      });
    };
    setComments(updateNodes(comments));
  };
return  (
    <div className="nest-bg-root" style={{ 
      display: 'flex', 
      height: '100vh', // Full screen height
      fontFamily: 'Segoe UI, Arial, sans-serif' 
    }}>
      <h1>fvdsvdsvdsdsv</h1>
      {/* --- LEFT SIDE: THE POST --- */}
            <h1>fvdsvdsvdsdsv</h1>

      <div style={{ 
        flex: '1.5', // Takes up 60% of the space
        padding: '20px',
        borderRight: '1px solid #ddd',
        backgroundColor: '#fff',
        overflowY: 'auto' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
          <Avatar size={40} style={{ backgroundColor: '#87d068' }}>MZ</Avatar>
          <div style={{ marginLeft: '10px' }}>
            <Text strong style={{ display: 'block' }}>Mark Zuckerberg</Text>
            <Text type="secondary" style={{ fontSize: '12px' }}>January 15 at 11:30 AM</Text>
                  <h1>fvdsvdsvdsdsv</h1>

          </div>
                <h1>fvdsvdsvdsdsv</h1>

        </div>

        <Text style={{ fontSize: '15px', display: 'block', marginBottom: '12px' }}>
          Just launched the new workspace! What do you all think? 🚀
        </Text>

        <Image
          width="100%"
          src="https://images.unsplash.com/photo-1497366216548-37526070297c" 
          style={{ borderRadius: '8px' }}
        />
      </div>

      {/* --- RIGHT SIDE: THE COMMENTS --- */}
      <div style={{ 
        flex: '1', // Takes up 40% of the space
        padding: '20px', 
        overflowY: 'auto', // Allows comments to scroll independently
        backgroundColor: '#fff' 
      }}>
        <Typography.Title level={4} style={{ fontSize: '18px', marginTop: 0 }}>
          Comments
        </Typography.Title>
        
        {comments.map((c) => (
          <CommentItem key={c.id} comment={c} onAddReply={handleAddReply} />
        ))}
              <h1>fvdsvdsvdsdsv</h1>

      </div>

    </div>
  );
}
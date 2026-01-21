

//////

import React from "react";
import {
  Layout,
  Input,
  Card,
  List,
  Typography,
} from "antd";
import { SearchOutlined } from "@ant-design/icons";

const { Header, Content } = Layout;
const { Title, Text } = Typography;

// Dummy comments data
const comments = [
  {
    id: 1,
    name: "John Doe",
    comment: "This is a sample Facebook comment.",
  },
  {
    id: 2,
    name: "Sarah Smith",
    comment: "Another comment with the same structure.",
  },
  {
    id: 3,
    name: "Ahmed Ali",
    comment: "Same comment card repeated.",
  },
];

const Dashboard = () => {
  return (
    <>
          <div className="h1">fsdfsfd</div>

    <Layout style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      {/* Header */}
      <Header
        style={{
          background: "#fff",
          borderBottom: "1px solid #eaeaea",
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          Header
        </Title>
      </Header>

      {/* Content */}
      <Content style={{ padding: "24px" }}>
        {/* Search Bar */}
        <Input
          placeholder="Search..."
          prefix={<SearchOutlined />}
          size="large"
          style={{ marginBottom: 24 }}
        />

        {/* Comment Section */}
        <Card style={{ marginBottom: 24 }}>
          <Title level={5}>Comment section from Facebook</Title>

          <List
            dataSource={comments}
            renderItem={(item) => (
              <Card
                key={item.id}
                style={{ marginBottom: 16 }}
              >
                <Text strong>{item.name}</Text>
                <br />
                <Text>{item.comment}</Text>
              </Card>
            )}
          />
        </Card>
              <div className="h1">fs0000dfsfd</div>

      </Content>
      <div className="h1">fsdfs000000fd</div>
    </Layout>
          <div className="h1">f00000sdfsfd</div>

</>
  );

};

export default Dashboard;

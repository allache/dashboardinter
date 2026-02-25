import './nest-bg.css';
import React, { useState } from "react";
import { Avatar, Button, Input, Space, Typography, Tooltip } from "antd";
import { Card, Image } from "antd";
import {
  LikeFilled,
  LikeOutlined,
  DislikeFilled,
  DislikeOutlined,
  UserOutlined,
} from "@ant-design/icons";
import "./button.css";
import "./nest-bg.css";
import axios from 'axios';

import { Layout, List } from "antd";
import { SearchOutlined } from "@ant-design/icons";
  const countNodeDegree = (node, deg) => {
    let cnt = node.degree === deg ? 1 : 0;
    if (node.children && node.children.length) {
      for (const child of node.children) {
        cnt += countNodeDegree(child, deg);
      }
    }
    return cnt;
  };




   <Text style={{ fontSize: "14px", color: "#65676b" }}>
                    No media attached
                  </Text>
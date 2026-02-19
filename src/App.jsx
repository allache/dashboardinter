import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
} from "react-router-dom";
import { Layout, Menu, Card, Table, Button } from "antd";
import { AnimatePresence, } from "framer-motion";
import { Avatar, Input, Space, Typography, Tooltip } from 'antd';

import "antd/dist/antd.css";
import "./App.css";
  import Dashboard from "./components/Dashboard";  
  import Nest from "./components/nestcomment/nest";
import { Home as HomePage } from "./components/Home";
import NestedComments from "./components/NestedComments";
import Page2 from "./components/Page2";
import {
  Home,
  Users,
  Folder,
  Power,
  Settings,
  ChevronDown,
  UndoDot,
} from "lucide-react";


export default function App() {
  return (
    <div   style={{ display: "flex", flexDirection: "column" , flex:1,height:'100vh'}}>
        <Header />
      <div  style={{ display: "flex", flexDirection: "row" , flex:1}}>
        <Sidemenu />
        <Content />
      
      </div>
    </div>
  );
}
function Userlist(){

  return <div style={{


    height:"100%",
    width:"1000%",
    backgroundColor:"green",
    color:'white', 

    fontWeight:'bold',
    }}>

 <div >home </div>

  </div>
 }
 
 

function Header() {
  return (
    <div
    style={{
    height:60,
    backgroundColor:"lightskyblue",
    color:'white',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    fontWeight:'bold',
    }}>                  
      DASHBOARD HEADER
    </div>
  );
}

function Footer() {
  return (
     <div 
    style={{
    height:60,
    backgroundColor:"lightgrey",
    color:'black',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
    fontWeight:'bold',
    }}>  
    footer 
    </div>
  );
}


function Sidemenu() {
  const navigate = useNavigate();
  return (
      <Menu
        onClick={({ key }) => {
          if (key === "signout") {
            alert("signed out");
          } else {
            navigate(key);
          }
        }}
        defaultSelectedKeys={[window.location.pathname]}
        items={[
          { label: "HOME", key: "/", icon: <Home /> },
          { label: "  userlist ", key: "/userlist", icon: <UndoDot />, children:[{label:"active users" , key:"/active user"},
            {label:'disabled users',key:'/disabledusers' ,color:'#2e3c10', children:[{label:"active users" , key:"/active user"},{label:"test" , key:"/test"}],

          } 
        
         ], },
          { label: "page2 ", key: "/page2", icon: <Folder /> },
          { label: "DASHBOARD", key: "/dashboard", icon: <Folder /> },
          { label: "FILES", key: "/files", icon: <Folder /> },
          { label: "projects", key: "/projects", icon: <Folder /> },
          { label: " sign out", key: "signout", icon: <Power />, danger: true },
        ]}
      ></Menu>
      
  );
}
function Content() {

  return (

    <div>

      <Routes>

        <Route path="/" element={<NestedComments/>}>
        </Route>

        <Route path="/dashboard" element={<Dashboard/>}>
        </Route>

        <Route path="/files" element={<Nest/>}>
        </Route>

        <Route path="/projects" element={<HomePage/>}>
        </Route>

        <Route path="/page2" element={<Page2 />}>
        </Route>

      </Routes>

    </div>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Layout, Menu, Typography, ConfigProvider } from "antd";
import {
  AppstoreOutlined,
  ContainerOutlined,
  UsergroupAddOutlined,
  FileTextOutlined,
  DeploymentUnitOutlined,
  PhoneOutlined,
  SettingOutlined,
  LogoutOutlined,
  MenuUnfoldOutlined,
  MenuOutlined,
} from "@ant-design/icons";

const { Sider, Content } = Layout;
const { Title, Text } = Typography;

const getItem = (
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: any[]
) => {
  return {
    key,
    icon,
    children,
    label,
  } as any;
};

const items = [
  getItem("Dashboard", "1", <AppstoreOutlined />),
  getItem("Franchise", "2", <ContainerOutlined />),
  getItem("HRM", "3", <UsergroupAddOutlined />),
  getItem("Track Overview", "4", <FileTextOutlined />),
  getItem("Company", "sub1", <DeploymentUnitOutlined />, [
    getItem("Sub-Company A", "5"),
    getItem("Sub-Company B", "6"),
  ]),
  getItem("Communication", "sub2", <PhoneOutlined />, [
    getItem("Messages", "7"),
    getItem("Notifications", "8"),
  ]),
  getItem("Settings", "9", <SettingOutlined />),
  getItem("Logout", "10", <LogoutOutlined />),
];

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  return (
    <div className="flex h-screen w-screen bg-gray-100">
      <ConfigProvider
        theme={{
          components: {
            Menu: {
              darkItemBg: "#100b21",
              darkSubMenuItemBg: "#100b21",
              darkItemHoverBg: "#1e1433",
              darkItemSelectedBg: "#5d3790",
              darkItemSelectedColor: "#fff",
              darkItemColor: "#c8c2d9",
              darkItemHoverColor: "#ffffff",
            },
          },
        }}
      >
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={250}
          trigger={null}
          style={{ backgroundColor: "#100b21" }}
        >
          <div className="flex justify-between items-center p-4 h-16">
            <div
              className={`flex items-center ${collapsed ? "hidden" : "block"}`}
            >
              <Image
                src="/lgo.png"
                alt="SAVASAACHI Marketing Agency Logo"
                width={150}
                height={40}
                className="object-contain"
              />
            </div>

            <div
              className="text-white text-2xl cursor-pointer"
              onClick={toggleCollapsed}
              aria-label={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {collapsed ? <MenuUnfoldOutlined /> : <MenuOutlined />}
            </div>
          </div>

          {/* <div className="h-px bg-white/30 mx-6 my-4" /> */}

          <Menu
            theme="dark"
            defaultSelectedKeys={["1"]}
            mode="inline"
            items={items}
            className="[&>li:nth-child(7)]:!mt-12"
          />
        </Sider>
      </ConfigProvider>

      {/* Main Content Area */}
      <Layout className="site-layout">
        <Content className="m-4">
          <div className="p-6 bg-white min-h-full rounded-lg shadow-lg">
            <h1 className="text-2xl font-semibold text-gray-700">
              Dashboard Content Area
            </h1>
            <p className="mt-4 text-gray-500">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </Content>
      </Layout>
    </div>
  );
}

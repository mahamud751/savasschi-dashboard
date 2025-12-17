"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Layout,
  Menu,
  Typography,
  ConfigProvider,
  Row,
  Col,
  Card,
  Divider,
  Tag,
  Input,
  Badge,
  Avatar,
} from "antd";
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
  LineChartOutlined,
  ClockCircleOutlined,
  CheckSquareOutlined,
  AudioOutlined,
  SearchOutlined,
  CalendarOutlined,
  MessageOutlined,
  BellOutlined,
  RightOutlined,
} from "@ant-design/icons";

const { Header, Sider, Content } = Layout;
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

const StatCard: React.FC<{
  title: string;
  value: string;
  percent: string;
  trend: "up" | "down" | "flat";
}> = ({ title, value, percent, trend }) => {
  const isUp = trend === "up";
  const isDown = trend === "down";
  const percentColor = isUp
    ? "!text-green-500"
    : isDown
    ? "!text-red-500"
    : "!text-gray-500";

  return (
    <Card className="shadow-lg rounded-xl h-full border-b-4 border-b-transparent hover:!border-b-purple-500 transition-all">
      <div className="flex justify-between items-start mb-2">
        <Text type="secondary" className="!text-sm">
          {title}
        </Text>
        <div className="bg-teal-500/10 p-3 rounded-xl text-teal-600">
          <CheckSquareOutlined className="text-xl" />
        </div>
      </div>
      <Title level={3} className="!mt-0 !mb-1">
        {value}
      </Title>
      <Text className={`${percentColor} !text-xs font-semibold`}>
        {percent} from last month
      </Text>
    </Card>
  );
};

const ActivityItem: React.FC<{
  title: string;
  subtitle: string;
  category: string;
  date: string;
  tagText: string;
  tagColor: "green" | "orange" | "blue";
  dotColor: "bg-green-500" | "bg-orange-500" | "bg-blue-500";
}> = ({ title, subtitle, category, date, tagText, tagColor, dotColor }) => (
  <div className="flex justify-between items-start py-4">
    <div className="flex items-start">
      <span className={`w-2 h-2 rounded-full mt-2 mr-3 ${dotColor}`} />
      <div>
        <Text strong>{title}</Text>
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>
    </div>
    <div className="text-right">
      <Text type="secondary" className="block text-sm">
        {category}
      </Text>
      <Text type="secondary" className="block text-xs mb-1">
        {date}
      </Text>
      <Tag
        color={tagColor}
        className="!rounded-md !py-0.5 !px-3 !text-xs !font-medium"
      >
        {tagText}
      </Tag>
    </div>
  </div>
);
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

          <Menu
            theme="dark"
            defaultSelectedKeys={["1"]}
            mode="inline"
            items={items.slice(0, 6)}
            className="!border-none"
          />

          <div className="h-px bg-white/30 mx-6 my-4" />

          <Menu
            theme="dark"
            mode="inline"
            items={items.slice(6)}
            className="!border-none"
          />
        </Sider>
      </ConfigProvider>

      <Layout className="site-layout">
        <Header className="!bg-white h-20 flex items-center justify-between px-8 border-b border-gray-100 shadow-sm!bg-white h-20 flex items-center justify-between px-4 md:px-8 border-b border-gray-100 shadow-sm shrink-0">
          <div className="flex items-center gap-2 md:gap-4 flex-1 max-w-xs lg:w-1/3">
            <Input
              placeholder="Search..."
              prefix={
                <AudioOutlined className="text-gray-400 hidden sm:inline" />
              }
              className="!rounded-lg !bg-white !h-10"
              suffix={
                <div className="bg-[#5a1e8a] p-2 rounded-md -mr-2 cursor-pointer flex items-center justify-center">
                  <SearchOutlined className="text-white" />
                </div>
              }
            />
          </div>

          <div className="flex items-center gap-3 md:gap-6 ml-4">
            <div className="hidden lg:flex items-center border border-purple-100 rounded-lg px-3 py-1.5 h-10">
              <CalendarOutlined className="text-purple-600 mr-2" />
              <Text className="text-gray-600 text-sm">01.08.2025</Text>
            </div>

            <div className="flex items-center gap-4 text-gray-400 text-lg">
              <Badge dot color="red">
                <MessageOutlined className="cursor-pointer hover:text-purple-600 transition-colors" />
              </Badge>
              <Badge count={1} size="small">
                <BellOutlined className="cursor-pointer hover:text-purple-600 transition-colors" />
              </Badge>
            </div>

            <div className="flex items-center gap-2 pl-3 border-l border-gray-100">
              <Avatar
                size={45}
                src="https://xsgames.co/randomusers/assets/avatars/female/12.jpg"
                className="border border-purple-100"
              />
              <div className="hidden sm:flex flex-col">
                <Text strong className="text-xs leading-none">
                  Defne Unal
                </Text>
                <Text type="secondary" className="text-[10px]">
                  Franchise
                </Text>
              </div>
              <RightOutlined className="hidden sm:inline text-[8px] text-gray-400" />
            </div>
          </div>
        </Header>

        <Content className="p-8 overflow-y-auto">
          <Row gutter={[24, 24]} className="mb-8">
            <Col xs={24} sm={12} lg={6}>
              <StatCard
                title="Total Franchises"
                value="24"
                percent="+12%"
                trend="up"
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <StatCard
                title="Total Employees"
                value="156"
                percent="+8%"
                trend="up"
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <StatCard
                title="Departments"
                value="12"
                percent=""
                trend="flat"
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <StatCard
                title="Pending Tasks"
                value="38"
                percent="-5%"
                trend="down"
              />
            </Col>
          </Row>

          <Row gutter={[24, 24]} className="mb-8">
            <Col xs={24} lg={12}>
              <Card
                title={
                  <>
                    <LineChartOutlined className="mr-2" /> Monthly Performance
                  </>
                }
                className="shadow-lg rounded-xl h-full"
              >
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <Text type="secondary">Tasks Completed</Text>
                  <Text strong>254</Text>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <Text type="secondary">Tasks Pending</Text>
                  <Text strong>38</Text>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <Text type="secondary">Tasks Rejected</Text>
                  <Text strong className="!text-red-500">
                    12
                  </Text>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <Text type="secondary">Modification Requests</Text>
                  <Text strong className="!text-orange-500">
                    8
                  </Text>
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card
                title={
                  <>
                    <ClockCircleOutlined className="mr-2" /> Pending Approvals
                  </>
                }
                className="shadow-lg rounded-xl h-full"
              >
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <Text type="secondary">New Franchise Application</Text>
                  <Text strong>03</Text>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <Text type="secondary">Employee Leave Requests</Text>
                  <Text strong>07</Text>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <Text type="secondary">Role Change Requests</Text>
                  <Text strong>02</Text>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <Text type="secondary">Payments Verifications</Text>
                  <Text strong>05</Text>
                </div>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col span={24}>
              <Card title="Recent Activities" className="shadow-lg rounded-xl">
                <ActivityItem
                  title="New franchise Registered"
                  subtitle="ABC Franchise Joined the network"
                  category="Franchise Management"
                  date="Today"
                  tagText="Done"
                  tagColor="green"
                  dotColor="bg-green-500"
                />
                <Divider className="!my-0" />
                <ActivityItem
                  title="Employee onboarding Pending"
                  subtitle="Review homepage mockup"
                  category="HRM"
                  date="Today"
                  tagText="Pending"
                  tagColor="orange"
                  dotColor="bg-orange-500"
                />
                <Divider className="!my-0" />
                <ActivityItem
                  title="Department Restructuring"
                  subtitle="Review homepage mockup"
                  category="Company"
                  date="Tomorrow"
                  tagText="Modification"
                  tagColor="blue"
                  dotColor="bg-blue-500"
                />
              </Card>
            </Col>
          </Row>
        </Content>
      </Layout>
    </div>
  );
}

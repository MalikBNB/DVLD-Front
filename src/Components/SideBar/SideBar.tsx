import React, { useMemo, useState } from "react";
import { Layout, Menu, type MenuProps } from "antd";
import {
  MapPinned,
  Earth,
  OctagonMinus,
  Archive,
  FileCog,
  Users,
  Car,
  GalleryHorizontalEnd,
  TestTubeDiagonal,
  PanelRightOpen,
  PanelRightClose,
} from "lucide-react";
import "./SideBar.css";
import { useNavigate } from "react-router";
const { Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

const createMenuItem = (
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  type?: "group",
): MenuItem => ({
  key,
  icon,
  children,
  label,
  type,
});

export default function SideBar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const items: MenuItem[] = useMemo(() => [
    {
      key: "applications",
      label: "Applications",
      icon: <Archive size={22} />,
      children: [
        {
          key: "manage-applications",
          label: "Manage Applications",
          icon: <FileCog size={22} />,
          children: [
            {
              label: "Local Driving License",
              key: "local-dl-applications",
              icon: <MapPinned size={22} />,
              onclick: () => navigate("/"),
            },
            {
              Key: "international-dl-applications",
              label: "International Driving License",
              icon: <Earth size={22} />,
              onClick: () => navigate("/"),
            },
          ],
        },
        {
          key: "detained-licenses",
          label: "Detained Licenses",
          icon: <OctagonMinus size={22} />,
          onClick: () => navigate("/"),
        },
      ],
    },

    {
      key: "applicants",
      label: "Applicants",
      icon: <Users size={22} />,
      onClick: () => navigate("/"),
    },

    createMenuItem("Drivers", "drivers", <Car size={22} />),

    createMenuItem(
      "Configurations",
      "configurations",
      undefined,
      [
        createMenuItem(
          "Application Types",
          "application-types",
          <GalleryHorizontalEnd size={22} />,
        ),
        createMenuItem(
          "Test Types",
          "test-types",
          <TestTubeDiagonal size={22} />,
        ),
      ],
      "group",
    ),
  ]);

  const toggleCollapse = () => setCollapsed((prev) => !prev);

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={setCollapsed}
      width={280}
      trigger={null}
      theme="light"
      className="h-screen bg-white top-0 left-0 overflow-hidden shadow-xl"
    >
      <div
        className={`h-14 px-4 flex items-center ${
          collapsed ? "justify-center" : "justify-between"
        } `}
      >
        {!collapsed && (
          <h2 className="text-sm font-semibold truncate">
            DVLD Management System
          </h2>
        )}

        {collapsed ? (
          <PanelRightClose
            className="cursor-pointer"
            size={22}
            onClick={toggleCollapse}
          />
        ) : (
          <PanelRightOpen
            className="cursor-pointer shrink-0"
            size={22}
            onClick={toggleCollapse}
          />
        )}
      </div>

      <Menu mode="inline" theme="light" items={items} />
    </Sider>
  );
}

import { Dropdown, Layout, Space, type MenuProps } from "antd";
import { CircleUserRound, LogOut, UserRoundPen } from "lucide-react";

const { Header: AntHeader } = Layout;

const items: MenuProps["items"] = [
  {
    key: "2",
    label: "Profile",
    icon: <UserRoundPen size={18} />,
  },
  {
    type: "divider",
  },
  {
    key: "3",
    label: "Sign out",
    icon: <LogOut size={18} />,
    danger: true,
  },
];

export default function Header() {
  const fullName = "Aymen Bounab";

  return (
    <AntHeader className="flex items-center justify-between rounded-lg shadow-xl">
      <div className={`text-xl font-bold text-[#2FA084]`}>
        Driving License Management System
      </div>
      <Dropdown menu={{ items }}>
        <a onClick={(e) => e.preventDefault()}>
          <Space className="text-black text-sm">
            {fullName} <CircleUserRound />
          </Space>
        </a>
      </Dropdown>
    </AntHeader>
  );
}

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { RxSketchLogo, RxDashboard, RxPerson } from "react-icons/rx";
import { FiLogOut } from "react-icons/fi";
import { BiMessageSquareEdit } from "react-icons/bi";
import { useRecoilState, useRecoilValue } from "recoil";
import { loggedInState, jwtToken } from "@/recoil_state";
import { useRouter } from "next/router";
import { RiTeamLine } from "react-icons/ri";
import { GrDocumentPerformance } from "react-icons/gr";

const Sidebar = ({ children }) => {
  const [loggedInValue, setLoggedInValue] = useRecoilState(loggedInState);
  const [jwtTokenValue, setJwtTokenValue] = useRecoilState(jwtToken);
  const [activePage, setActivePage] = useState("dashboard");
  const router = useRouter();

  // solving hydration issue
  const [hasMounted, setHasMounted] = React.useState(false);
  let currentRoute = router.pathname;

  useEffect(() => {
    setHasMounted(true);
    // get current route

    if (currentRoute === "/dashboard") {
      setActivePage("dashboard");
    } else if (currentRoute === "/users") {
      setActivePage("users");
    } else if (currentRoute === "/notices") {
      setActivePage("notices");
    } else if (currentRoute === "/teams") {
      setActivePage("teams");
    } else if (currentRoute === "/performanceMetrics") {
      setActivePage("performanceMetrics");
    }
  }, [currentRoute]);

  if (!hasMounted) {
    return null;
  }

  function logout() {
    console.log("clicked");
    setLoggedInValue(false);
    setJwtTokenValue("");
    // redirect to /index page
    window.location.href = "/";
  }

  return (
    <div className=" flex">
      <div
        className={
          loggedInValue
            ? `fixed left-0 top-0 z-10 w-20 sm:w-40 border-r-[1px]  h-screen p-4 bg-white  flex flex-col justify-between `
            : ``
        }
      >
        <div className={loggedInValue ? ` flex flex-col  ` : `hidden`}>
          <Link href="/dashboard">
            <div className="flex space-x-2 items-center bg-gray-100  p-3 rounded-lg text-left">
              <RxSketchLogo size={20} />
              <p className="hidden sm:inline-flex">Harvast</p>
            </div>
          </Link>

          <span className="border-b-[1px] border-gray-200 w-full p-2"></span>

          <Link href="/dashboard">
            <div
              className={`flex items-center space-x-2  hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg ${
                activePage === "dashboard"
                  ? `bg-purple-800 text-white`
                  : `bg-gray-100`
              }`}
            >
              <RxDashboard size={20} />
              <p className="hidden sm:inline-flex">Dashboard</p>
            </div>
          </Link>
          <Link href="/performanceMetrics">
            <div
              className={`flex items-center space-x-2  hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg ${
                activePage === "performanceMetrics"
                  ? `bg-purple-800 text-white`
                  : `bg-gray-100`
              }`}
            >
              <GrDocumentPerformance size={20} />
              <p className="hidden sm:inline-flex">Metrics</p>
            </div>
          </Link>

          <Link href="/users">
            <div
              className={`flex items-center space-x-2  hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg ${
                activePage === "users"
                  ? `bg-purple-800 text-white`
                  : `bg-gray-100`
              }`}
            >
              <RxPerson size={20} />
              <p className="hidden sm:inline-flex">Users</p>
            </div>
          </Link>
          <Link href="/teams">
            <div
              className={`flex items-center space-x-2  hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg ${
                activePage === "teams"
                  ? `bg-purple-800 text-white`
                  : `bg-gray-100`
              }`}
            >
              <RiTeamLine size={20} />
              <p className="hidden sm:inline-flex">Teams</p>
            </div>
          </Link>

          <Link href="/notices">
            <div
              className={`flex items-center space-x-2  hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg ${
                activePage === "notices"
                  ? `bg-purple-800 text-white`
                  : `bg-gray-100`
              }`}
            >
              <BiMessageSquareEdit size={20} />
              <p className="hidden sm:inline-flex">Notices</p>
            </div>
          </Link>

          <div
            className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 cursor-pointer my-4 p-3 rounded-lg "
            onClick={() => logout()}
          >
            <FiLogOut size={20} />
            <p className="hidden sm:inline-flex">Logout</p>
          </div>
        </div>
      </div>

      <main className={loggedInValue ? ` w-full pl-20 sm:pl-40` : `w-full`}>
        {children}
      </main>
    </div>
  );
};

export default Sidebar;

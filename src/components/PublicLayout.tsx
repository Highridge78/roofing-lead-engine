import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";

const PAGES_WITH_OWN_NAV = ["/", "/audit"];

export function PublicLayout() {
  const location = useLocation();
  const hasOwnNav = PAGES_WITH_OWN_NAV.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col">
      {!hasOwnNav && <Header />}
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}

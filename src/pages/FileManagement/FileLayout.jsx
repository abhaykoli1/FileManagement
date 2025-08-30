import { Outlet } from "react-router-dom";
import Header from "../../components/Header";

export const FileLayout = () => {
  return (
    <section className="bg-gray-50">
      <Header />
      <div className="pt-24">
        <Outlet />
      </div>
    </section>
  );
};

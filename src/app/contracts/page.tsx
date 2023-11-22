import Sidebar from "@/components/Sidebar";

const Page = () => {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="container-fluid px-4 w-100 bg-light">Contracts</div>
    </div>
  );
};

export default Page;

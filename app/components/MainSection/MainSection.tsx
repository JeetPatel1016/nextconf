import Navbar from "../SideSection/Navbar";

export default function MainSection({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="w-full lg:hidden">
        <Navbar />
      </div>
      <div className="flex flex-col gap-5 w-full lg:w-2/3">{children}</div>
    </>
  );
}

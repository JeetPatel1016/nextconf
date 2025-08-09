export default function MainSection({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col gap-5 w-full lg:w-2/3">{children}</div>;
}

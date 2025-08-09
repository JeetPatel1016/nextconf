import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";

export default function WelcomeCard() {
  return (
    <>
      <Card
        variant="secondary"
        className="p-24 uppercase flex flex-col gap-8 relative"
      >
        <p className={`text-3xl tracking-widest`}>Welcome to nextconf</p>
        <p className={`${boldonseFont.className} text-7xl leading-24`}>
          Unlock possibility with no code
        </p>
        <p className="lowercase text-xl">
          a local hub for creators, entrepreneurs, and curious minds to explore,
          build, and grow without writing a single line of code.
        </p>
      </Card>
      <div className="flex items-end justify-start inset-[auto_auto_0%_0%] w-full">
        <div className="w-full gap-5 bg-background flex items-end">
          <Card className="text-white flex flex-col gap-5 capitalize">
            <h1 className={`${boldonseFont.className} text-lg  uppercase`}>
              WHAT YOU GET
            </h1>
            <ul className="list-disc pl-4 space-y-3">
              <li>Learn practical skill</li>
              <li>Meet like-minded people</li>
            </ul>
          </Card>
          <Card className="text-white flex flex-col gap-5 capitalize">
            <h1 className={`${boldonseFont.className} text-lg  uppercase`}>
              WHO CAN JOIN
            </h1>
            <ul className="list-disc pl-4 space-y-3">
              <li>Creators</li>
              <li>Entrepreneurs</li>
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}

import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";

export default function WelcomeCard() {
  return (
    <>
      <Card
        variant="secondary"
        className="md:p-16 md:pb-32 lg:p-24 uppercase flex flex-col items-center md:items-start gap-4 md:gap-8 relative"
      >
        <p className={`text-base md:text-lg lg:text-3xl tracking-widest`}>
          Welcome to nextconf
        </p>
        <p
          className={`${boldonseFont.className} text-center md:text-left text-2xl md:text-6xl lg:text-7xl md:leading-20 lg:leading-24`}
        >
          Unlock possibility with no code
        </p>
        <p className="lowercase text-sm md:text-lg text-center md:text-left lg:text-xl">
          a local hub for creators, entrepreneurs, and curious minds to explore,
          build, and grow without writing a single line of code.
        </p>
      </Card>
      <div className="flex items-end justify-start inset-[auto_auto_0%_0%] w-full">
        <div className="w-full gap-5 bg-background flex flex-col md:flex-row items-end">
          <Card className="text-white flex flex-col gap-5 capitalize items-center md:items-start text-center md:text-left">
            <h1 className={`${boldonseFont.className} text-lg  uppercase`}>
              WHAT YOU GET
            </h1>
            <ul className="md:list-disc pl-4 space-y-3">
              <li>Learn practical skill</li>
              <li>Meet like-minded people</li>
            </ul>
          </Card>
          <Card className="text-white flex flex-col gap-5 capitalize items-center md:items-start text-center md:text-left">
            <h1 className={`${boldonseFont.className} text-lg  uppercase`}>
              WHO CAN JOIN
            </h1>
            <ul className="md:list-disc pl-4 space-y-3">
              <li>Creators</li>
              <li>Entrepreneurs</li>
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}

import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";

export default function JoinCard() {
  return (
    <Card
      variant="secondary"
      className={`hover:bg-white flex flex-col gap-4 xl:gap-8 ${boldonseFont.className} uppercase aspect-square items-center justify-center`}
    >
      <p className="lg:text-4xl xl:text-5xl text-center leading-[3.5rem] xl:leading-[4.5rem] text-primary">
        Join the movement
      </p>
      <p className="text-2xl xl:text-3xl text-center text-neutral-900">
        It's free to start!
      </p>
    </Card>
  );
}

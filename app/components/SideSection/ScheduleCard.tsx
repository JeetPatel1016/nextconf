import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ScheduleCard() {
  return (
    <Card className="aspect-square p-0 flex flex-col">
      <Image src={"/group.png"} alt="Schedules" width={500} height={180} />
      <Link
        className={`hover:opacity-80 ${boldonseFont.className} text-2xl uppercase my-auto flex gap-1 items-center justify-center`}
        href={"#"}
      >
        <p className="text-xl xl:text-3xl">See full schedule</p>
        <ArrowUpRight className="w-10 h-10 xl:w-16 xl:h-16" />
      </Link>
    </Card>
  );
}

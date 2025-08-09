import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";
import { ArrowUpRight } from "lucide-react";

type Event = {
  date: string;
  title: string;
  tag: string;
  time: string;
  place: string;
  speakers: string[];
};

const events: Event[] = [
  {
    date: "Jun 27",
    title: "Building MVPs with Bubble",
    tag: "App Development",
    time: "09.30 - 12.00",
    place: "Jakarta, Indonesia",
    speakers: ["John Doe"],
  },
  {
    date: "Jun 28",
    title: "Automating with Zapier & Make",
    tag: "Workflow Animation",
    time: "09.30 - 12.00",
    place: "Toronto, Canada",
    speakers: ["Sandy Garfield"],
  },
  {
    date: "Jun 29",
    title: "No-code showcase MVPs with Bubble",
    tag: "Member Project Demos",
    time: "09.30 - 12.00",
    place: "Nairobi, Kenya",
    speakers: ["Obba Sade"],
  },
];

export default function Schedule() {
  return (
    <div className="flex flex-col items-center gap-4 mt-16">
      <p className="uppercase text-secondary text-center">Upcoming Schedule</p>
      <h3 className={`uppercase ${boldonseFont.className} text-2xl mb-4`}>
        Meetup & Workshop
      </h3>
      <div className="flex flex-col gap-5 w-full">
        {events.map((e, i) => (
          <EventCard event={e} key={i} />
        ))}
      </div>
    </div>
  );
}

function EventCard({ event }: { event: Event }) {
  return (
    <div className="flex gap-5 flex-col md:flex-row group">
      <Card
        variant="secondary"
        className="p-3 text-xl md:text-base rounded-2xl md:rounded-3xl md:w-1/4 group-hover:bg-white place-items-center grid"
      >
        <p className={`${boldonseFont.className} uppercase text-center`}>
          {event.date}
        </p>
      </Card>
      <Card className="group-hover:bg-white group-hover:text-black flex flex-col gap-8 md:gap-5">
        <div className="flex justify-center md:justify-between items-center">
          <h1
            className={`${boldonseFont.className} uppercase text-center md:text-left text-xl md:text-base`}
          >
            {event.title}
          </h1>
          <ArrowUpRight size={28} className="hidden md:block" />
        </div>
        <div className="flex flex-col md:flex-row md:justify-between justify-center items-center text-sm">
          <p className={`uppercase`}>{event.tag}</p>
          <p>{event.time}</p>
        </div>
        <div className="border-b border-neutral-300 -mx-8"></div>
        <div className="flex flex-col font-medium md:flex-row md:justify-between justify-center items-center text-sm">
          <p className={`uppercase`}>Place: {event.place}</p>
          <p className={`uppercase`}>Speakers: {event.speakers.join(", ")}</p>
        </div>
      </Card>
    </div>
  );
}

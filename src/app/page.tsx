import Image, { StaticImageData } from "next/image";
import nate from "../pics/nathanial-lubitz.jpg";

type TalkParams = {
  image: string;
  title: string;
  speaker: string;
};

const Talk = ({ image, title = "", speaker = "" }: TalkParams) => {
  return (
    <div className="flex flex-row items-center">
      {image && (
        <Image
          className="object-cover mr-4 rounded-full min-w-20"
          alt={speaker}
          src={image}
          // blurDataURL={image.blurDataURL}
          height={50}
          width={50}
        />
      )}
      <div className="flex flex-col text-2xl">
        <h4>{title}</h4>
        <h4>— {speaker}</h4>
      </div>
    </div>
  );
};

const Sponsors = () => {
  return (
    <div className="border-t-4 border-b-4 py-8 my-8 bt-4 text-4xl flex flex-col gap-4">
      <p>Made possible thanks to our sponsors</p>
      <ul className="flex flex-col gap-4">
        <li>— Culture Amp</li>
        <li>— SEEK</li>
        <li>— Stile Education</li>
      </ul>
    </div>
  );
};

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-blue-950 font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-12 px-16 bg-blue-950 sm:items-start">
        <div className="flex flex-col gap-6 items-start">
          <h1 className="text-3xl md:text-6xl">MelbJS</h1>
          <h2 className="text-3xl">Wednesday June 10, 2026 — Doors open 6pm</h2>
          <h2 className="text-3xl">
            <a href="https://www.google.com/maps/place/Culture+Amp/@-37.8234363,144.988761,17z/data=!3m2!4b1!5s0x6ad6429319f70f33:0xd857362ff43f71d5!4m5!3m4!1s0x6ad64293047ed795:0x6d17c3276c673218!8m2!3d-37.8234406!4d144.9909497">
              Culture Amp — Level 2/29 Stewart Street, Richmond
            </a>
          </h2>
          <button className="border rounded-xl cursor-pointer border-zinc-50 p-2 text-xl">
            Attend
          </button>
          <hr className="h-px my-8 bg-zinc-50 dark:bg-zinc-50" />
          <Talk
            speaker="Kevin Yank"
            title="The Minimum Viable Test Suite"
            image="https://melbjs.com/avatars/kevin-yank.jpg"
          />
          <Talk
            speaker="Prashanthi Tata"
            title="React-e-Pic: Let’s Play Pictionary"
            image="https://melbjs.com/avatars/prashanthi-tata.jpg"
          />
          <Talk
            speaker="Nathanial Lubitz"
            title="I Built a Next.js App. What’s Next? Self‑hosting Your App on Your Own Cloud "
            image="https://melbjs.com/avatars/nathanial-lubitz.jpg"
          />
          <Sponsors />
          <a className="text-4xl" href="https://discord.com/invite/Zw3skE4sXE">
            <p>Join us on Discord</p>
          </a>
        </div>
      </main>
    </div>
  );
}

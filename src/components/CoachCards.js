import Link from "next/link";
import ResponsivePhoto from "./ResponsivePhoto";
import { coaches } from "../lib/coaches";

export default function CoachCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {coaches.map(({ id, name, firstName, photo, photoPosition, highlight }) => (
        <article key={id} className="relative isolate flex min-h-72 items-end overflow-hidden rounded-xl border border-zinc-800 sm:min-h-[24rem] lg:min-h-[28rem]">
          <ResponsivePhoto
            name={photo}
            alt=""
            sizes="(min-width: 1280px) 592px, (min-width: 640px) 50vw, 100vw"
            className={`absolute inset-0 -z-20 size-full object-cover ${photoPosition}`}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/35 to-transparent" />
          <div className="p-5 sm:p-7">
            <h3 className="text-xl font-bold text-white">{name}</h3>
            <p className="mt-1 text-sm text-zinc-200">{highlight}</p>
            <Link href={`/team/${id}`} prefetch={false} className="button-secondary mt-4">
              Meet {firstName}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

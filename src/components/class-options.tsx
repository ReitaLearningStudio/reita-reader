import { Link } from "@tanstack/react-router";
import { textLinkClass } from "@/components/brand";
import { Photo } from "@/components/photo";
import { CLASS_OPTIONS } from "@/lib/classes";

export function ClassOptions({ concise = false }: { concise?: boolean }) {
  return (
    <ul className="mt-10 grid gap-7 md:grid-cols-3 lg:gap-9">
      {CLASS_OPTIONS.map((option) => (
        <li key={option.id} id={option.id} className="flex flex-col rounded-md bg-card">
          <Photo
            name={option.photo}
            alt={option.alt}
            sizes="(min-width: 768px) 30vw, 90vw"
            className="aspect-[3/2] rounded-t-md"
          />
          <div className="flex flex-1 flex-col p-6 lg:p-7">
            <h3 className="text-2xl text-balance text-navy">{option.title}</h3>
            <p className="mt-2 font-medium text-navy">{option.size} · Ages 3–14</p>
            <p className="mt-3 leading-relaxed text-body">{option.text}</p>
            {!concise && (
              <ul className="mt-4 mb-5 list-disc space-y-1.5 pl-5 text-body marker:text-navy">
                {option.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            )}
            <Link
              to={option.to}
              {...(option.hash ? { hash: option.hash } : {})}
              className={textLinkClass("mt-auto self-start pt-5")}
            >
              {option.action}
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

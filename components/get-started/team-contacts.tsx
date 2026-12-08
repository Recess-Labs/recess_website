import Image from "next/image"

const people = [
  { name: "Kelz", image: "/images/team/kelz-bethel.png" },
  { name: "Lisanne", image: "/images/team/lisanne-fellinger.jpg" },
  { name: "Mark", initials: "MM" },
]

export function TeamContacts() {
  return (
    <div className="flex shrink-0 items-center gap-3">
      <ul className="flex -space-x-3" aria-hidden="true">
        {people.map((person) => (
          <li
            key={person.name}
            className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-background bg-secondary"
          >
            {person.image ? (
              <Image
                src={person.image || "/placeholder.svg"}
                alt=""
                width={44}
                height={44}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-serif text-sm font-bold text-foreground">{person.initials}</span>
            )}
          </li>
        ))}
      </ul>
      <p className="text-sm leading-snug text-foreground">
        {"You'll speak with "}
        <span className="font-semibold">Kelz, Lisanne or Mark</span>
      </p>
    </div>
  )
}

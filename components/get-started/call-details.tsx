const topics = [
  {
    title: "What's happening",
    body: "The incidents, the absences, the people you're worried about losing.",
  },
  {
    title: "Where strain is building",
    body: "The early signs to watch for in your team.",
  },
  {
    title: "Whether we can help",
    body: "If Recess isn't right for you, we'll say so and point you elsewhere.",
  },
]

export function CallDetails() {
  return (
    <section aria-labelledby="cover-heading" className="bg-background py-16 lg:py-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 sm:px-6">
        <h2 id="cover-heading" className="font-serif text-2xl font-bold text-foreground md:text-3xl">
          {"What we'll talk about"}
        </h2>
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {topics.map((topic) => (
            <li key={topic.title} className="flex flex-col gap-2 border-t border-foreground pt-4">
              <h3 className="font-serif text-lg font-semibold text-foreground">{topic.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{topic.body}</p>
            </li>
          ))}
        </ul>
        <p className="leading-relaxed text-foreground">
          <span className="font-semibold">{"Not the one who signs off? Book anyway."}</span>{" "}
          <span className="text-muted-foreground">
            {"Most conversations start with the manager who sees the problem first."}
          </span>
        </p>
      </div>
    </section>
  )
}

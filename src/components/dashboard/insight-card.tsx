interface Props {
  title: string
  value: string
  description: string
}

export function InsightCard({
  title,
  value,
  description
}: Props) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
      <p className="text-zinc-400 text-sm">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-2">
        {value}
      </h3>

      <p className="text-sm text-zinc-500 mt-3">
        {description}
      </p>
    </div>
  )
}
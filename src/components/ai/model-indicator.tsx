export function ModelIndicator({
  model,
}: {
  model: string
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="font-semibold">
        Active Model:
      </span>

      <span className="px-2 py-1 bg-green-100 rounded">
        {model}
      </span>
    </div>
  )
}
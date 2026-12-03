type CaptionFieldProps = {
  value: string
  onChange: (value: string) => void
}

export default function CaptionField({ value, onChange }: CaptionFieldProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-neutral-500">Caption</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={6}
        className="border border-neutral-200 p-2 focus:border-neutral-900 focus:outline-none"
      />
    </label>
  )
}

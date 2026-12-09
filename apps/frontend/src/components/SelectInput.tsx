type SelectInputProps = {
  options: string[]
  placeholder: string
  value: string
  onChange: (value: string) => void
}

export function SelectInput({ options, placeholder, value, onChange }: SelectInputProps) {
  return (
    <select onChange={(event) => onChange(event.target.value)} required value={value}>
      <option disabled value="">{placeholder}</option>
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  )
}

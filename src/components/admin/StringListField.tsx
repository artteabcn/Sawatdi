interface Props {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  addLabel: string;
}

export default function StringListField({ label, values, onChange, placeholder, addLabel }: Props) {
  function updateAt(index: number, value: string) {
    onChange(values.map((v, i) => (i === index ? value : v)));
  }

  function removeAt(index: number) {
    onChange(values.filter((_, i) => i !== index));
  }

  function add() {
    onChange([...values, '']);
  }

  return (
    <div>
      <span className="mb-1 block text-sm text-on-surface-variant">{label}</span>
      <div className="space-y-2">
        {values.map((value, index) => (
          <div key={index} className="flex gap-2">
            <input
              value={value}
              onChange={(event) => updateAt(index, event.target.value)}
              placeholder={placeholder}
              className="w-full rounded-2xl border border-outline-variant/40 bg-surface px-3 py-2 text-sm text-on-surface outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={() => removeAt(index)}
              className="shrink-0 rounded-full px-3 text-on-surface-variant transition hover:bg-surface-container hover:text-error"
              aria-label="Remove"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={add} className="mt-2 text-sm font-medium text-primary hover:underline">
        {addLabel}
      </button>
    </div>
  );
}

// Reusable create/edit form. fields: [{ name, label, as, options: [[value, label]], optional }]
import { Field } from '../../components/common/UI.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'

export default function RecordForm({ fields, record, onSave }) {
  const form = useForm(
    Object.fromEntries(fields.map((f) => [f.name, record?.[f.name] ?? ''])),
    Object.fromEntries(fields.filter((f) => !f.optional).map((f) => [f.name, rules.required(f.label.toLowerCase())])),
  )
  return (
    <form onSubmit={form.submit(onSave)} noValidate>
      {fields.map((f) => (
        <Field key={f.name} label={f.label} as={f.as} {...form.bind(f.name)}>
          {f.options && [<option key="" value="">Select</option>, ...f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)]}
        </Field>
      ))}
      <button className="btn btn-primary">Save</button>
    </form>
  )
}

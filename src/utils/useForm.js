import { useState } from 'react'
import { validate } from './validation.js'

export function useForm(initial, schema) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const bind = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => {
      const { value } = e.target
      setValues((v) => ({ ...v, [name]: value }))
      setErrors((x) => ({ ...x, [name]: '' }))
    },
  })

  const submit = (handler) => (e) => {
    e.preventDefault()
    const found = validate(values, schema)
    setErrors(found)
    if (!Object.keys(found).length) handler(values)
  }

  return { values, setValues, errors, setErrors, bind, submit }
}

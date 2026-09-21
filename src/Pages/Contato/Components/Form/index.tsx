import React, { useState } from 'react'
import emailjs from '@emailjs/browser'

interface FormValues {
  name: string
  email: string
  phone: string
  message: string
}

function getEnv(key: string): string {
  const env = (import.meta as { env?: Record<string, string | undefined> }).env
  return env?.[key] ?? ''
}

const SERVICE_ID = getEnv('VITE_EMAILJS_SERVICE_ID')
const TEMPLATE_ID = getEnv('VITE_EMAILJS_TEMPLATE_ID')
const PUBLIC_KEY = getEnv('VITE_EMAILJS_PUBLIC_KEY')
const EMAILJS_CONFIGURED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

const Form: React.FC = () => {
  const [formValues, setFormValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [formErrors, setFormErrors] = useState<Partial<FormValues>>({})
  const [sending, setSending] = useState(false)

  const validate = (): boolean => {
    const errors: Partial<FormValues> = {}

    if (!formValues.name.trim()) {
      errors.name = 'O nome é obrigatório.'
    }
    if (!formValues.email.trim()) {
      errors.email = 'O e-mail é obrigatório.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      errors.email = 'Digite um e-mail válido.'
    }
    const onlyDigits = formValues.phone.replace(/\D/g, '')
    if (!onlyDigits) {
      errors.phone = 'O telefone é obrigatório.'
    } else if (!/^\d{10,11}$/.test(onlyDigits)) {
      errors.phone = 'Digite um telefone válido (somente números).'
    }
    if (!formValues.message.trim()) {
      errors.message = 'A mensagem é obrigatória.'
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate() || sending) return

    if (!EMAILJS_CONFIGURED) {
      alert('O envio de e-mail não está disponível porque as credenciais do EmailJS ainda não foram configuradas.')
      return
    }

    setSending(true)

    const templateParams = {
      name: formValues.name,
      time: new Date().toLocaleString('pt-BR'),
      cellphone: formValues.phone.replace(/\D/g, ''),
      message: formValues.message,
      reply_to: formValues.email,
      email: formValues.email,
    }

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY,
      })
      setFormValues({ name: '', email: '', phone: '', message: '' })
      alert('Email enviado com sucesso')
    } catch (err: unknown) {
      console.error('EmailJS error:', err)
      const errorObj = err as Record<string, string | undefined>
      const msg = errorObj?.text || errorObj?.message || 'Ocorreu um erro desconhecido.'
      alert(`Erro ao enviar email: ${msg}`)
    } finally {
      setSending(false)
    }
  }

  const inputClass = (field: keyof FormValues) =>
    `w-full p-4 border-4 border-black shadow-brutalist-1 bg-white text-black placeholder-gray-500 text-base outline-none transition-shadow duration-100 focus:ring-4 focus:ring-primary focus:shadow-brutalist-2 ${
      formErrors[field] ? 'border-error-container' : ''
    }`

  const fields = [
    { name: 'name' as const, label: 'Nome Completo', type: 'text' },
    { name: 'email' as const, label: 'E-mail', type: 'email' },
    { name: 'phone' as const, label: 'Telefone', type: 'tel' },
  ]

  return (
    <div className="bg-white border-6 border-black shadow-brutalist-3 overflow-hidden">
      <div className="bg-secondary-container border-b-4 border-black px-8 py-5">
        <h2 className="font-black uppercase text-lg tracking-tighter">
          Envie uma Mensagem
        </h2>
      </div>
      <form onSubmit={handleSubmit} className="p-8 desktop:p-10">
        {!EMAILJS_CONFIGURED && (
          <div className="mb-6 border-4 border-warning-container bg-yellow-100 p-4 text-sm font-black uppercase tracking-wide text-black">
            Envio de e-mail temporariamente indisponível.
          </div>
        )}

        {fields.map(({ name, label, type }) => (
          <div key={name} className="mb-6">
            <label htmlFor={name} className="block font-black text-xs uppercase tracking-wider mb-2">
              {label}
            </label>
            <input
              id={name}
              type={type}
              name={name}
              placeholder={label}
              value={formValues[name]}
              onChange={handleChange}
              className={inputClass(name)}
            />
            {formErrors[name] && (
              <span className="text-error-container font-black text-sm border-l-4 border-error-container pl-3 mt-1 block">
                {formErrors[name]}
              </span>
            )}
          </div>
        ))}

        <div className="mb-6">
          <label htmlFor="message" className="block font-black text-xs uppercase tracking-wider mb-2">
            Mensagem
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Mensagem"
            rows={4}
            value={formValues.message}
            onChange={handleChange}
            className={`${inputClass('message')} resize-none min-h-[120px]`}
          />
          {formErrors.message && (
            <span className="text-error-container font-black text-sm border-l-4 border-error-container pl-3 mt-1 block">
              {formErrors.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={sending || !EMAILJS_CONFIGURED}
          className="brutalist-button bg-primary-container text-white w-full text-lg py-4 px-8 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {sending ? (
            'ENVIANDO...'
          ) : (
            <>
              ENVIAR
              <span className="material-symbols-outlined text-2xl">arrow_forward</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}

export default Form

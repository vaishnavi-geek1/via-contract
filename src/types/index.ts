export interface InputProps {
    type?: 'text' | 'email' | 'select' | 'textarea' | 'checkbox' | 'radio' | 'date' | 'file' | 'url'
    name: string
    value?: string
    placeholder?: string
    label?: string
    instructions?: string
    className?: string
    onChange?: any
  }

  

  
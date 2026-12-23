'use server'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'phone' | 'subject' | 'message', string>>
}

const subjects = ['ثبت‌نام', 'مشاوره', 'همکاری', 'پشتیبانی سامانه', 'سایر']

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const subject = String(formData.get('subject') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  const errors: ContactState['errors'] = {}
  if (name.length < 2 || name.length > 80) errors.name = 'لطفاً نام و نام خانوادگی را وارد کنید.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) errors.email = 'ایمیل معتبر نیست.'
  if (phone && !/^[0-9۰-۹+\-\s]{8,16}$/.test(phone)) errors.phone = 'شماره تماس معتبر نیست.'
  if (!subjects.includes(subject)) errors.subject = 'موضوع پیام را انتخاب کنید.'
  if (message.length < 10 || message.length > 2000) errors.message = 'پیام باید بین ۱۰ تا ۲۰۰۰ کاراکتر باشد.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'لطفاً خطاهای فرم را بررسی کنید.', errors }
  }

  // Connect an email provider (e.g. Resend) or database here to deliver messages.
  return { status: 'success', message: 'پیام شما با موفقیت ارسال شد. به‌زودی با شما تماس می‌گیریم.' }
}

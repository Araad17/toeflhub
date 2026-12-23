'use server'

import { programs } from '@/lib/data'

type Field = 'name' | 'phone' | 'email' | 'role' | 'program' | 'age' | 'note' | 'agree'

export type RegisterState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<Field, string>>
  trackingCode?: string
}

const roles = ['دانش‌آموز', 'دانشجو', 'والدین', 'استاد', 'سازمان همکار']

export async function submitRegistration(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  const get = (k: string) => String(formData.get(k) ?? '').trim()
  const name = get('name')
  const phone = get('phone')
  const email = get('email')
  const role = get('role')
  const program = get('program')
  const age = get('age')
  const note = get('note')
  const agree = formData.get('agree') === 'on'

  const errors: RegisterState['errors'] = {}
  if (name.length < 2 || name.length > 80) errors.name = 'نام و نام خانوادگی را وارد کنید.'
  if (!/^[0-9۰-۹+\-\s]{10,16}$/.test(phone)) errors.phone = 'شماره موبایل معتبر وارد کنید.'
  if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120)) errors.email = 'ایمیل معتبر نیست.'
  if (!roles.includes(role)) errors.role = 'نقش خود را انتخاب کنید.'
  if (!programs.some((p) => p.slug === program)) errors.program = 'یک برنامه را انتخاب کنید.'
  if (age && !/^[0-9۰-۹]{1,2}$/.test(age)) errors.age = 'سن معتبر نیست.'
  if (note.length > 1000) errors.note = 'توضیحات حداکثر ۱۰۰۰ کاراکتر است.'
  if (!agree) errors.agree = 'پذیرش شرایط استفاده الزامی است.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'لطفاً خطاهای فرم را بررسی کنید.', errors }
  }

  // Connect a database or email provider here to store and deliver registrations.
  const trackingCode = `OF-${Date.now().toString().slice(-6)}`
  return {
    status: 'success',
    trackingCode,
    message: 'درخواست ثبت‌نام شما دریافت شد. کارشناسان ما ظرف ۲۴ ساعت کاری با شما تماس می‌گیرند.',
  }
}

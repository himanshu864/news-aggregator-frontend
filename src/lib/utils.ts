import { Job } from '@/constants'
import { clsx, type ClassValue } from 'clsx'
import { parseISO } from 'date-fns'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getJobOpenStatus(job: Job): boolean {
  if (typeof job.isOpen === 'boolean') {
    return job.isOpen
  }
  try {
    const now = new Date()
    const opens = parseISO(job.applicationOpen)
    const closes = parseISO(job.applicationClose)
    return opens <= now && now < closes
  } catch (e) {
    console.error('Error parsing job dates for status:', job.id, e)
    return false
  }
}

export function formatCurrency(
  value: number | null | undefined,
  type: 'stipend' | 'ctc',
): string | null {
  if (value === null || value === undefined) return null

  if (type === 'ctc') {
    return `${value} LPA`
  } else if (type === 'stipend') {
    return `₹${value.toLocaleString('en-IN')}/month`
  }
  return value.toString()
}

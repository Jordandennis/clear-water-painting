// Site-wide notice bar shown above the warranty form.
// Edit this file to change the notice; set `enabled: false` to hide it.

export interface Notice {
  /** Show the bar at all. */
  enabled: boolean
  /** One or two sentences. */
  message: string
  /** Optional link shown after the message, e.g. to the quote form or a phone number. */
  link?: {
    label: string
    href: string
  }
}

export const notice: Notice = {
  enabled: true,
  message:
    'We are not accepting new clients at this time. Existing clients may use the form below to submit a warranty request.',
}

/** Une clases condicionales: cn('a', cond && 'b') → 'a b'. */
export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(' ')

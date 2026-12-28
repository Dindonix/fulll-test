import styles from './ButtonLink.module.css'

type ButtonLinkProps = {
  href: string
  text: string
  label: string
}

/** Opens an external page in a new tab. `label` tells screen readers which one. */
export function ButtonLink({ href, text, label }: ButtonLinkProps) {
  return (
    <a className={styles.link} href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {text}
    </a>
  )
}

import styles from './Avatar.module.css'

/** Decorative: the name of the user is always written next to it. */
export function Avatar({ src }: { src: string }) {
  return <img className={styles.avatar} src={src} alt="" width={54} height={54} />
}

import { getMessage, type SearchStatus } from '../../../utils/getMessage.ts'
import styles from './StatusMessage.module.css'

// Always mounted, so that screen readers announce each change of message.
export function StatusMessage(props: SearchStatus) {
  return (
    <p className={styles.message} role="status">
      {getMessage(props)}
    </p>
  )
}

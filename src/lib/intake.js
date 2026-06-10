import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from './firebase'

export function subscribeToIntake(callback) {
  const q = query(collection(db, 'pacer_intake'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, snapshot => {
    const signals = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    callback(signals)
  })
}

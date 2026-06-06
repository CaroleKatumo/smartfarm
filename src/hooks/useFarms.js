import { useEffect, useState } from 'react'
import { db } from '../../firebase'
import {
  collection, onSnapshot, addDoc, deleteDoc,
  doc, serverTimestamp, getDocs
} from 'firebase/firestore'

const SAMPLE_FARMS = [
  { name: 'Kibera Maize Plot', location: 'Nairobi, Kenya', lat: -1.31, lon: 36.78, crop: 'Maize', threshold: 20, area: 4.5 },
  { name: 'Nakuru Tea Estate', location: 'Nakuru, Kenya', lat: -0.30, lon: 36.06, crop: 'Tea', threshold: 30, area: 12.0 },
  { name: 'Kisumu Rice Farm', location: 'Kisumu, Kenya', lat: -0.09, lon: 34.76, crop: 'Rice', threshold: 15, area: 7.2 },
]

export function useFarms(uid) {
  const [farms, setFarms] = useState([])
  const [seeded, setSeeded] = useState(false)

  useEffect(() => {
    if (!uid) return
    const ref = collection(db, 'users', uid, 'farms')

    const unsub = onSnapshot(ref, async snap => {
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      
      // Seed sample farms if user has none
      if (data.length === 0 && !seeded) {
        setSeeded(true)
        for (const farm of SAMPLE_FARMS) {
          await addDoc(ref, { ...farm, createdAt: serverTimestamp() })
        }
        return
      }
      setFarms(data)
    })

    return unsub
  }, [uid])

  const addFarm = (farm) =>
    addDoc(collection(db, 'users', uid, 'farms'), {
      ...farm, createdAt: serverTimestamp()
    })

  const removeFarm = (farmId) =>
    deleteDoc(doc(db, 'users', uid, 'farms', farmId))

  return { farms, addFarm, removeFarm }
}
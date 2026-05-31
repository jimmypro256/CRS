import {
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage'
import { db, storage } from './firebase'

const CASES = 'cases'
const MESSAGES = 'messages'
const EVIDENCE = 'evidence'

function generateHash() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const rand = (n) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `CRS-2026-${rand(4)}-${rand(4)}`
}

export async function submitReport({ category, mda, district, date, narrative, anonymityChoice }) {
  const caseId = generateHash()
  const caseRef = doc(db, CASES, caseId)
  await setDoc(caseRef, {
    caseId,
    category,
    mda,
    district,
    date: date || null,
    narrative,
    status: 'Submitted',
    priority: 'Medium',
    anonymityChoice,
    summary: narrative.slice(0, 200) + (narrative.length > 200 ? '...' : ''),
    evidenceCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return caseId
}

export async function getCase(caseId) {
  const snap = await getDoc(doc(db, CASES, caseId.toUpperCase()))
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() }
}

export async function getAllCases(statusFilter = null) {
  let q
  if (statusFilter) {
    q = query(collection(db, CASES), where('status', '==', statusFilter), orderBy('createdAt', 'desc'))
  } else {
    q = query(collection(db, CASES), orderBy('createdAt', 'desc'))
  }
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function updateCaseStatus(caseId, newStatus) {
  await updateDoc(doc(db, CASES, caseId), {
    status: newStatus,
    updatedAt: serverTimestamp(),
  })
}

export async function uploadEvidence(caseId, file) {
  const storageRef = ref(storage, `${CASES}/${caseId}/${EVIDENCE}/${Date.now()}_${file.name}`)
  const snapshot = await uploadBytes(storageRef, file)
  const url = await getDownloadURL(snapshot.ref)

  const evidenceRef = collection(db, CASES, caseId, EVIDENCE)
  await addDoc(evidenceRef, {
    name: file.name,
    type: file.type,
    size: file.size,
    url,
    uploadedAt: serverTimestamp(),
  })

  const caseRef = doc(db, CASES, caseId)
  const caseSnap = await getDoc(caseRef)
  if (caseSnap.exists()) {
    const current = caseSnap.data().evidenceCount || 0
    await updateDoc(caseRef, { evidenceCount: current + 1, updatedAt: serverTimestamp() })
  }
  return url
}

export async function getEvidence(caseId) {
  const q = query(collection(db, CASES, caseId, EVIDENCE), orderBy('uploadedAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function sendMessage(caseId, content, from = 'reporter') {
  const msgRef = collection(db, CASES, caseId, MESSAGES)
  await addDoc(msgRef, {
    content,
    from,
    createdAt: serverTimestamp(),
  })
}

export async function getMessages(caseId) {
  const q = query(collection(db, CASES, caseId, MESSAGES), orderBy('createdAt', 'asc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function getDashboardStats() {
  const all = await getAllCases()
  const total = all.length
  const submitted = all.filter((c) => c.status === 'Submitted').length
  const investigating = all.filter((c) => c.status === 'Under Investigation').length
  const closed = all.filter((c) => c.status?.startsWith('Closed')).length
  return { total, submitted, investigating, closed }
}

export async function getMonthlyTrends() {
  const all = await getAllCases()
  const months = {}
  all.forEach((c) => {
    const ts = c.createdAt
    if (!ts) return
    const d = ts.toDate ? ts.toDate() : new Date(ts)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    months[key] = (months[key] || 0) + 1
  })
  return Object.entries(months)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, count]) => ({ month, count }))
}

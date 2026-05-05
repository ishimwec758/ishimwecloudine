// External menu data array for dynamic loading
export const menuItems = [
    { id: 1, name: 'Dashboard', icon: '🏠', path: '/dashboard', active: true },
    { id: 2, name: 'Patients', icon: '👥', path: '/patients', active: true },
    { id: 3, name: 'Appointment', icon: '📅', path: '/appointment', active: true },
    { id: 4, name: 'Reports', icon: '📊', path: '/reports', active: false },
    { id: 5, name: 'Settings', icon: '⚙️', path: '/settings', active: true }
]

export const symptomsList = [
    'Fever', 'Cough', 'Headache', 'Fatigue', 
    'Nausea', 'Dizziness', 'Chest Pain', 'Shortness of Breath'
]

export const clinicInfo = {
    name: 'Claudine Clinic',
    version: '2.0.0',
    mode: 'Offline Mode',
    doctor: 'Dr. Claudine'
}
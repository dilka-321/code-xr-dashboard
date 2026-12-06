// Sample studio data for the demo. Replace with your own.

export const team = [
  { i: 'LM', c: '#c2557a' },
  { i: 'AR', c: '#6d5ce8' },
  { i: 'JK', c: '#2f9e74' },
  { i: 'SO', c: '#d9822b' },
];

export const dashStats = [
  { key: 'proj', icon: 'Briefcase', label: 'Active projects', sub: '2 in review · 3 queued', value: '9', delta: 8, spark: [3, 4, 3, 5, 6, 6, 8, 9] },
  { key: 'tasks', icon: 'Check', label: 'Tasks done · 7 days', sub: '64% of the sprint shipped', value: '46', delta: -10.2, spark: [8, 7, 9, 6, 7, 5, 6, 5] },
  { key: 'rev', icon: 'DollarSign', label: 'Revenue · 30 days', sub: 'vs $41,240 the 30 days before', value: '$48,950', delta: 18.7, spark: [4, 6, 3, 7, 5, 8, 6, 9], wine: true },
  { key: 'hours', icon: 'Clock', label: 'Hours tracked · 30 days', sub: '86% of team capacity', value: '510.0h', delta: -6.8, spark: [7, 6, 7, 6, 5, 6, 5, 4] },
];

export const events = [
  { t: '10:30', title: 'Design sync with Lumen', where: 'Zoom', color: '#a3344c', tag: 'Next' },
  { t: '14:45', title: 'Client call · Globex', where: 'Zoom', color: '#d9a12b' },
  { t: '16:15', title: 'Weekly team retro', where: 'Lounge', color: '#6d5ce8' },
];

// $K per month
export const months = [
  { m: 'Jan', profit: 21, cost: 17 }, { m: 'Feb', profit: 18, cost: 16 },
  { m: 'Mar', profit: 26, cost: 19 }, { m: 'Apr', profit: 24, cost: 18 },
  { m: 'May', profit: 29, cost: 20 }, { m: 'Jun', profit: 31, cost: 21 },
  { m: 'Jul', profit: 34, cost: 22 }, { m: 'Aug', profit: 27, cost: 21 },
  { m: 'Sep', profit: 23, cost: 19 }, { m: 'Oct', profit: 19, cost: 15 },
  { m: 'Nov', profit: 14, cost: 12 }, { m: 'Dec', profit: 6, cost: 5 },
];

export const analyticsStats = [
  { key: 'proj', icon: 'Briefcase', label: 'Active projects', sub: '2 in review · 3 queued', value: '9', delta: 8, spark: [3, 4, 3, 5, 6, 6, 8, 9] },
  { key: 'tasks', icon: 'Check', label: 'Tasks done · 7 days', sub: '64% of the sprint shipped', value: '46', delta: -10.2, spark: [8, 7, 9, 6, 7, 5, 6, 5] },
  { key: 'rev', icon: 'DollarSign', label: 'Revenue · 30 days', sub: 'vs $41,240 the 30 days before', value: '$48,950', delta: 18.7, spark: [4, 6, 3, 7, 5, 8, 6, 9], wine: true },
  { key: 'hours', icon: 'Clock', label: 'Hours booked · 30 days', sub: '86% of team capacity', value: '510.0h', delta: -6.8, spark: [7, 6, 7, 6, 5, 6, 5, 4] },
];

export const clients = [
  { name: 'Initech', ini: 'I', color: '#2f9e74', billed: 98, industry: 'Software', city: 'Austin', status: 'over', owed: 6300, projects: 3, value: 98000 },
  { name: 'Kestrel Air', ini: 'KA', color: '#d9667b', billed: 91.8, industry: 'Travel', city: 'Nairobi', status: 'live', owed: 7400, projects: 2, value: 91800 },
  { name: 'Northwind Traders', ini: 'NT', color: '#d9822b', billed: 85, industry: 'Retail', city: 'Chicago', status: 'live', owed: 11250, projects: 4, value: 85000 },
  { name: 'Aurora Hotels', ini: 'AH', color: '#6d5ce8', billed: 60.8, industry: 'Hospitality', city: 'Copenhagen', status: 'over', owed: 18900, projects: 2, value: 60800 },
  { name: 'Lumen Labs', ini: 'LL', color: '#8f2338', billed: 53.9, industry: 'Biotech', city: 'Boston', status: 'live', owed: 9600, projects: 2, value: 53900 },
  { name: 'Globex', ini: 'G', color: '#4b3fa0', billed: 50.2, industry: 'Energy', city: 'Rotterdam', status: 'live', owed: 9000, projects: 1, value: 50200 },
  { name: 'Vela Atelier', ini: 'VA', color: '#c9a227', billed: 6, industry: 'Fashion', city: 'Milan', status: 'idle', owed: 0, projects: 1, value: 6000 },
];

export const share = [
  { name: 'Northwind Traders', v: 66, color: '#d9822b' },
  { name: 'Aurora Hotels', v: 51.5, color: '#6d5ce8' },
  { name: 'Initech', v: 46.2, color: '#2f9e74' },
  { name: 'Kestrel Air', v: 29.7, color: '#d9667b' },
  { name: 'Everyone else', v: 41.7, color: '#9b8a86' },
];

export const projects = [
  { name: 'Checkout redesign', client: 'Northwind Traders', progress: 82, due: 'Dec 12', status: 'live', team: [0, 1, 2] },
  { name: 'Booking app v2', client: 'Aurora Hotels', progress: 64, due: 'Dec 19', status: 'live', team: [1, 3] },
  { name: 'Brand refresh', client: 'Kestrel Air', progress: 91, due: 'Dec 9', status: 'review', team: [0, 3] },
  { name: 'Lab results portal', client: 'Lumen Labs', progress: 38, due: 'Jan 14', status: 'live', team: [2, 1, 0] },
  { name: 'Grid monitoring UI', client: 'Globex', progress: 22, due: 'Jan 30', status: 'queued', team: [3] },
  { name: 'Lookbook microsite', client: 'Vela Atelier', progress: 100, due: 'Nov 28', status: 'done', team: [0] },
];

export const invoices = [
  { no: 'INV-1048', client: 'Aurora Hotels', issued: 'Nov 02', due: 'Nov 30', amount: 18900, status: 'Overdue' },
  { no: 'INV-1047', client: 'Northwind Traders', issued: 'Nov 20', due: 'Dec 18', amount: 11250, status: 'Due' },
  { no: 'INV-1046', client: 'Lumen Labs', issued: 'Nov 18', due: 'Dec 16', amount: 9600, status: 'Due' },
  { no: 'INV-1045', client: 'Globex', issued: 'Nov 15', due: 'Dec 13', amount: 9000, status: 'Due' },
  { no: 'INV-1044', client: 'Kestrel Air', issued: 'Nov 12', due: 'Dec 10', amount: 7400, status: 'Due' },
  { no: 'INV-1043', client: 'Initech', issued: 'Oct 28', due: 'Nov 25', amount: 6300, status: 'Overdue' },
  { no: 'INV-1042', client: 'Vela Atelier', issued: 'Oct 20', due: 'Nov 17', amount: 6000, status: 'Paid' },
  { no: 'INV-1041', client: 'Initech', issued: 'Oct 05', due: 'Nov 02', amount: 24500, status: 'Paid' },
  { no: 'INV-1040', client: 'Northwind Traders', issued: 'Sep 30', due: 'Oct 28', amount: 19800, status: 'Paid' },
];

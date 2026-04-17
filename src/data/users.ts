export const users = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'Software Engineer',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'Product Manager',
  },
  {
    id: '3',
    name: 'Carol Williams',
    email: 'carol@example.com',
    role: 'Designer',
  },
  {
    id: '4',
    name: 'David Brown',
    email: 'david@example.com',
    role: 'Marketing',
  },
  { id: '5', name: 'Emma Davis', email: 'emma@example.com', role: 'Sales' },
  {
    id: '6',
    name: 'Frank Miller',
    email: 'frank@example.com',
    role: 'Developer',
  },
  { id: '7', name: 'Grace Wilson', email: 'grace@example.com', role: 'HR' },
  {
    id: '8',
    name: 'Henry Taylor',
    email: 'henry@example.com',
    role: 'Finance',
  },
]

export const products = [
  {
    id: '1',
    name: 'Product A',
    price: 29.99,
    category: 'Electronics',
    stock: 150,
  },
  { id: '2', name: 'Product B', price: 49.99, category: 'Clothing', stock: 75 },
  { id: '3', name: 'Product C', price: 19.99, category: 'Books', stock: 200 },
  {
    id: '4',
    name: 'Product D',
    price: 99.99,
    category: 'Electronics',
    stock: 25,
  },
  { id: '5', name: 'Product E', price: 39.99, category: 'Home', stock: 100 },
] as const

export const transactions = [
  {
    id: '1',
    customer: 'Acme Corp',
    amount: 1250,
    status: 'completed',
    date: '2024-01-15',
  },
  {
    id: '2',
    customer: 'TechStart Inc',
    amount: 3450,
    status: 'pending',
    date: '2024-01-16',
  },
  {
    id: '3',
    customer: 'Global Ltd',
    amount: 890,
    status: 'completed',
    date: '2024-01-17',
  },
  {
    id: '4',
    customer: 'StartupXYZ',
    amount: 2100,
    status: 'processing',
    date: '2024-01-18',
  },
] as const

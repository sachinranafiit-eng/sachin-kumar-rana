import { InventoryItem, OpenIssue, ActivityItem, Vendor, ProcurementItem, Project } from './types';

export const INITIAL_ITEMS: InventoryItem[] = [
  {
    id: '#INV-00824',
    name: 'High-Tensile Steel Bolts (M12)',
    category: 'FASTENERS',
    stockLevel: 1240,
    totalStock: 1600,
    unit: 'pcs',
    unitPrice: 2.45,
    lastUpdated: '2 hrs ago',
    status: 'IN STOCK',
  },
  {
    id: '#INV-00719',
    name: 'Heavy Duty Hydraulic Pump',
    category: 'MACHINERY',
    stockLevel: 8,
    totalStock: 40,
    unit: 'units',
    unitPrice: 1450.00,
    lastUpdated: 'Oct 24, 2023',
    status: 'LOW STOCK',
  },
  {
    id: '#INV-00911',
    name: 'Industrial Circuit Breaker 60A',
    category: 'ELECTRICAL',
    stockLevel: 45,
    totalStock: 100,
    unit: 'units',
    unitPrice: 89.90,
    lastUpdated: 'Oct 22, 2023',
    status: 'ORDERED',
  },
  {
    id: '#INV-01044',
    name: 'Reinforced Concrete Mesh (6x6)',
    category: 'MATERIALS',
    stockLevel: 850,
    totalStock: 850,
    unit: 'sqm',
    unitPrice: 12.00,
    lastUpdated: 'Yesterday',
    status: 'IN STOCK',
  },
  {
    id: '#INV-01202',
    name: 'Fiber Optic Cable (Outdoor)',
    category: 'TELECOM',
    stockLevel: 0,
    totalStock: 300,
    unit: 'm',
    unitPrice: 4.80,
    lastUpdated: 'Oct 18, 2023',
    status: 'OUT OF STOCK',
  },
  // Extra seed data for density and searching / pagination
  {
    id: '#INV-01441',
    name: 'Galvanized Framing Nailer 3"',
    category: 'FASTENERS',
    stockLevel: 40,
    totalStock: 120,
    unit: 'pcs',
    unitPrice: 249.00,
    lastUpdated: '3 days ago',
    status: 'IN STOCK',
  },
  {
    id: '#INV-01123',
    name: 'Industrial Grade PVC Tube 2m',
    category: 'MATERIALS',
    stockLevel: 320,
    totalStock: 500,
    unit: 'pcs',
    unitPrice: 15.20,
    lastUpdated: 'Nov 1, 2023',
    status: 'IN STOCK',
  },
  {
    id: '#INV-01550',
    name: 'Low-Smoke Zero-Halogen Wire 100m',
    category: 'ELECTRICAL',
    stockLevel: 5,
    totalStock: 60,
    unit: 'units',
    unitPrice: 189.00,
    lastUpdated: '5 days ago',
    status: 'LOW STOCK',
  },
  {
    id: '#INV-01612',
    name: 'High-Performance Expansion Sealant',
    category: 'FASTENERS',
    stockLevel: 15,
    totalStock: 150,
    unit: 'pcs',
    unitPrice: 8.40,
    lastUpdated: 'Nov 6, 2023',
    status: 'LOW STOCK',
  }
];

export const INITIAL_ISSUES: OpenIssue[] = [
  {
    id: '#ISS-8842',
    subject: 'Main Duct Sealant Failure',
    reportedBy: 'J. Miller',
    location: 'Sector B, Floor 4',
    priority: 'CRITICAL',
  },
  {
    id: '#ISS-8845',
    subject: 'Electrical Conduit Blockage',
    reportedBy: 'A. Chen',
    location: 'Sector A, Riser 2',
    priority: 'HIGH',
  },
  {
    id: '#ISS-8849',
    subject: 'Glazing Unit Scratch',
    reportedBy: 'M. Scott',
    location: 'External Wall, North',
    priority: 'MEDIUM',
  },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    icon: 'check_circle',
    color: 'primary',
    title: 'Alex Rivera',
    details: 'approved Procurement PR-9402',
    time: '2 hours ago',
    meta: 'Project Alpha',
  },
  {
    id: 'act-2',
    icon: 'warning',
    color: 'error',
    title: 'System Alert:',
    details: 'Low stock on structural steel (HEB-200)',
    time: '4 hours ago',
    meta: 'Central Warehouse',
  },
  {
    id: 'act-3',
    icon: 'edit',
    color: 'tertiary',
    title: 'Jordan Smith',
    details: 'updated Construction schedule',
    time: 'Yesterday',
    meta: 'Phase 2 Expansion',
  },
  {
    id: 'act-4',
    icon: 'person_add',
    color: 'primary',
    title: 'New Contractor',
    details: 'added to Site Directory',
    time: 'Yesterday',
    meta: 'External Vendor',
  },
];

export const VENDORS: Vendor[] = [
  {
    id: 'v-1',
    name: 'Markus Vance',
    role: 'Structural Consultant',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy2She9qcp-TlvpB5jJ2aOihP_JKCTJ9yn2me3PYsW9bkDwk5DkcYWQ_2Yi1YJ7-cS_x-1DbePWdbcXwDAnUmepSTnpdUGL04Dv6sG6n3burN6sPMo55LABhpaCazQkiGCd6O1XyrYAkZTrcs2289qjV6e4KKFhfkeWvX-RHSPN3pwf_drhl0pUSpD_yJWOR4ksl5LcKQb2bQQjqG4K9292495Fd-brZVE43iMUKq0OeEdmcdVNdZKyn365Hw8PJEi3K3nYPOzjg',
  },
  {
    id: 'v-2',
    name: 'Sarah Peterson',
    role: 'Project Coordinator',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6GllNFEwBCSKng9vi6TF__93zLx6dNYFYq4STfP8NOc1TVsRG5dCiFpLpDe3jWiKQfRUJ61rzkILMdLUpoZn0x1x1WEOcpXAN8XOmviUVxNoIP6sO5zhphnmmSpWCgSSx9gp-g0K6k6ctd5C3CxQCwf9wZnKJKJDYNG0svU_0w71LoSbiPWVBqdQa-tAi_VqkULGYpq2gaSoaQAQ23qjVvKBRrYSrXroigNALcAJvgA3cJOAllDFK13ItkKJq8UgtJRg3o1Bi0A',
  },
  {
    id: 'v-3',
    name: 'Julian Reyes',
    role: 'Architect Lead',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEnxmKTfbY5LiFX5DzQqhjeJaUkGYM6qo6AYK2PR6bhAXZfIPBClU85Z5oQVeJxm1UsBgu5r0bdEJXgSIN698Kd6knk9pPieGTn78xO6iQFouHL8ADRjB7P6Mf4rj53RCa_6IZLU8Tx_ZK6VT2KjdzFqT-7qzBj3cC5kA6nUdhaexcYvNkidVbGMBMGowNZdAnKDxALZ2WpFpIwiJLLq9c5gbXvMPgYhGFNDR-PwQ3Z_iNvfAV_XOMoHC8VAF5HC-fn9h3QYwO9w',
  }
];

export const INITIAL_PROCUREMENT_ITEMS: ProcurementItem[] = [
  {
    id: 'proc-1',
    urgency: 'URGENT',
    name: 'Reinforced Steel Rebar (16mm)',
    qty: 450,
    price: 12400.00,
    approved: false,
  },
  {
    id: 'proc-2',
    urgency: 'STANDARD',
    name: 'Portland Cement - Type II',
    qty: 120,
    price: 3840.00,
    approved: false,
  },
  {
    id: 'proc-3',
    urgency: 'STANDARD',
    name: 'Industrial Insulation Rolls',
    qty: 50,
    price: 1250.00,
    approved: false,
  },
];

export const DOWNTOWN_PROJECT: Project = {
  id: 'proj-downtown',
  name: 'Downtown Phase 3 Expansion',
  status: '84% Completion Rate',
  completionRate: 84,
  teamCount: 16,
  tags: ['Featured Project'],
};

export const HOTLINKS = {
  mainUser: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC25xqmH6Qz2au4YFgGotAgrlADBl_tPhvI17qRnWC8G3NFOJCTKC_RxqDpKkyTpWe314dgtrrU8CB_SjjG_uAwdvqYl_KnyaAryQG3J37vldi-55o7F9rDe8zF8SyvwB624aBx7S91MM96KkdoqTs2K3oj7Of5YVMFmTKBZBHk3QHIKINgDq--7Z2YgjT2RwZ6FAUr_QdWzfdj_OhXfPI2MNNpBXkFIJptjkItEyqbGP2eojx447tARayjmCCqxjA1IUt4phwLQQ',
  siteManager: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMOviHb4jO12Xi90nUCEifc8NEOYDtgZ9pxZyB-wJGIPqYl83tTtEnn7V0RjvXNZxZFBu93697R2eiBHhT1Jq8y-eu-SaS7oscS289pySXoTgFqW5I0ZqXFhQLozz5ZQ2ylOnEfLVfHIbCeAtTCgyTjRzjbnLBU2ofhv6ODrWIZqeHea_NZOZ7jbGqPgGjxzM-_2qHkzxxW1Kr2AqGeqVI7iuBewlg3BrMDRiKrHsxCzxhWaH-CyGHbBFh9akQnT7ohAeTqtyo_g',
  admin: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC70Urkh4viuT6ZzHP3oBYUwjwJEopoJZO76REJcGfRPiEPGrmu8nSAz-w8QekFRIBLID_uTebsFD739zpSmL8El-6WKd1ooesvvbUsBi6Hh5lMAenMdmBRHllE0i2-gtqdJiXLPxTNqSj8y3GyY3kLIZ3gPPQH_FXD9CyWYyKM_kSYvMQs5v5sqmoRaR5c9pOd1oHuCn_S8aiIdUx1gUyEsUVcqA6t1AKoxxJz0TDmeMoaErdasRu6rWSbDQjXcbBXBK5v14K_KQ',
  projectManager: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdcTcc9Dmq1qi4ftSsBL3IxBaPs0GthKRt7TQsyLs2GHU7C82rr7d8oxOvyxlf2x8aFk-dktuM6SZTBxg9yiEJANA8i9BWDPg7RZ_kTbrJuAbEoWmRHffB4Q11ZKwdVumL8rk8svDijLCoaQCrz8XkrvcimflU1DQOECy1hIaQvnI1AaRXAzjuuWb4imrQFxIDGd-DfZOcf8ONvIgrSXTdrnTIzB12QldSHpuZYYRGSKzLuYSu3mF6eRaj81fNH6pfBzkzHmeMZw',
  userPhoto2: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzCrXrtXRyg1Cqm5YMsHczRTh0H4lYE1EIM-KPwcW0_mnk6WnaTECGDCcbsTJyuVJDjsaY2oQb2c-BCyvNr3MZGAFafSb-gkYiK_hQHMIQJ4mLjQsq-SC-uxz7zVJXgoPfeJ8PwCZS7Irl1g4J34r11ShtoMw98UG0ZG0pRtvEly57w-iw-1KxDtCGPkwuoL_IJdH2E8C6H0JKH52F1y1nFd93oAAFOmUoSNSDQbNSZlEWRM_GDIThTzDo24BSMF6cKjte5HULpQ'
};

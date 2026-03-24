
export interface Category {
  id: string;
  name: string;
  slug: string;
  subCategories?: {
    title: string;
    items: string[];
  }[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'laptop',
    name: 'Laptop',
    slug: 'laptop',
    subCategories: [
      {
        title: 'All Laptop',
        items: ['Acer', 'Apple', 'ASUS', 'CHUWI', 'Dell', 'Gigabyte', 'HP', 'Lenovo', 'Microsoft', 'MSI', 'Smart']
      },
      {
        title: 'Accessories',
        items: ['Laptop Ram', 'Laptop Cooler', 'Caddy', 'Laptop Bag', 'Stand', 'Battery', 'Adapter']
      },
      {
        title: 'Parts',
        items: ['Keyboard', 'Display', 'Hard Drive', 'SSD', 'Touchpad']
      },
      {
        title: 'Software',
        items: ['Windows', 'Office', 'Antivirus']
      }
    ]
  },
  { 
    id: 'desktop', 
    name: 'Desktop and Server', 
    slug: 'desktop',
    subCategories: [
      {
        title: 'Desktop PC',
        items: ['Brand PC', 'Mini PC', 'Workstation', 'All in One PC']
      },
      {
        title: 'Components',
        items: ['Processor', 'Motherboard', 'RAM', 'Graphics Card', 'Power Supply']
      }
    ]
  },
  { id: 'gaming', name: 'Gaming', slug: 'gaming' },
  { id: 'monitor', name: 'Monitor', slug: 'monitor' },
  { id: 'tablet', name: 'Tablet PC', slug: 'tablet' },
  { id: 'printer', name: 'Printer', slug: 'printer' },
  { id: 'camera', name: 'Camera', slug: 'camera' },
  { id: 'security', name: 'Security', slug: 'security' },
  { id: 'network', name: 'Network', slug: 'network' },
  { id: 'sound', name: 'Sound', slug: 'sound' },
  { id: 'office', name: 'Office Items', slug: 'office' },
  { id: 'accessories', name: 'Accessories', slug: 'accessories' },
  { id: 'software', name: 'Software', slug: 'software' },
  { id: 'gadget', name: 'Gadget', slug: 'gadget' },
  { id: 'mobile', name: 'Mobile Phone', slug: 'mobile' },
  { id: 'appliances', name: 'Appliances', slug: 'appliances' },
];

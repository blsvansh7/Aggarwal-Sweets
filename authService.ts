import { CustomerUser } from '../types';
import { syncCustomerToGoogleSheet } from './googleSyncService';

const STORAGE_KEY_CURRENT_CUSTOMER = 'aggarwal_current_customer';
const STORAGE_KEY_CUSTOMERS_LIST = 'aggarwal_customers_db';

const INITIAL_CUSTOMERS: CustomerUser[] = [];

export function getAllCustomers(): CustomerUser[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CUSTOMERS_LIST);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error loading customers list', err);
  }
  return INITIAL_CUSTOMERS;
}

export function saveAllCustomers(customers: CustomerUser[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_CUSTOMERS_LIST, JSON.stringify(customers));
  } catch (err) {
    console.error('Error saving customers list', err);
  }
}

export function getCurrentCustomer(): CustomerUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CURRENT_CUSTOMER);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error loading current customer', err);
  }
  // By default, if list exists, let's keep it null until they sign in or choose
  return null;
}

export function setCurrentCustomer(customer: CustomerUser | null): void {
  try {
    if (customer) {
      localStorage.setItem(STORAGE_KEY_CURRENT_CUSTOMER, JSON.stringify(customer));
    } else {
      localStorage.removeItem(STORAGE_KEY_CURRENT_CUSTOMER);
    }
  } catch (err) {
    console.error('Error setting current customer', err);
  }
}

/**
 * Register a new customer or log in an existing customer by phone number.
 * Automatically persists and dispatches customer profile to Google Sheets backend (Customers tab).
 */
export function registerOrLoginCustomer(
  name: string,
  phone: string,
  email?: string
): CustomerUser {
  const cleanPhone = phone.replace(/\D/g, '').slice(-10);
  const customers = getAllCustomers();
  const existingIndex = customers.findIndex(
    (c) => c.phone.replace(/\D/g, '').slice(-10) === cleanPhone
  );

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  let customerUser: CustomerUser;

  if (existingIndex > -1) {
    // Update existing customer profile
    customerUser = {
      ...customers[existingIndex],
      name: name.trim() || customers[existingIndex].name,
      email: email?.trim() || customers[existingIndex].email,
    };
    customers[existingIndex] = customerUser;
  } else {
    // Create new customer profile
    customerUser = {
      id: `CUST-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: cleanPhone,
      email: email?.trim() || undefined,
      createdAt: dateStr,
      totalOrders: 0,
      totalSpend: 0,
    };
    customers.unshift(customerUser);
  }

  saveAllCustomers(customers);
  setCurrentCustomer(customerUser);

  // Sync customer to Google Sheets backend (Customers tab)
  syncCustomerToGoogleSheet(customerUser).catch((err) =>
    console.warn('Customer backend sheet sync background notice:', err)
  );

  return customerUser;
}

/**
 * Updates customer lifetime stats when an order is completed.
 */
export function recordCustomerOrder(phone: string, amount: number): void {
  const cleanPhone = phone.replace(/\D/g, '').slice(-10);
  const customers = getAllCustomers();
  const index = customers.findIndex(
    (c) => c.phone.replace(/\D/g, '').slice(-10) === cleanPhone
  );

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  if (index > -1) {
    customers[index].totalOrders = (customers[index].totalOrders || 0) + 1;
    customers[index].totalSpend = (customers[index].totalSpend || 0) + amount;
    customers[index].lastOrderDate = dateStr;
    saveAllCustomers(customers);

    const current = getCurrentCustomer();
    if (current && current.phone.replace(/\D/g, '').slice(-10) === cleanPhone) {
      setCurrentCustomer(customers[index]);
    }

    // Sync updated stats to Google Sheets
    syncCustomerToGoogleSheet(customers[index]).catch((err) =>
      console.warn('Customer stat update sync:', err)
    );
  }
}

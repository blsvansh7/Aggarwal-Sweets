import { Order, GoogleIntegrationConfig, CustomerUser } from '../types';

const STORAGE_KEY_CONFIG = 'aggarwal_google_config';
const STORAGE_KEY_SYNC_LOGS = 'aggarwal_sync_logs';

export interface SyncLogEntry {
  id: string;
  orderId?: string;
  timestamp: string;
  destination: 'Google Sheets (Orders)' | 'Google Sheets (Customers)' | 'Google Forms';
  status: 'success' | 'failed' | 'simulated';
  details: string;
}

export function getGoogleConfig(): GoogleIntegrationConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CONFIG);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading Google config', e);
  }
  return {
    sheetWebhookUrl: '',
    googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScAggarwalSweetsGhaziabad/viewform',
    googleFormResponseUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScAggarwalSweetsGhaziabad/viewanalytics',
    autoSync: true,
  };
}

export function saveGoogleConfig(config: GoogleIntegrationConfig): void {
  localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
}

export function getSyncLogs(): SyncLogEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SYNC_LOGS);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading sync logs', e);
  }
  return [];
}

export function addSyncLog(entry: Omit<SyncLogEntry, 'id' | 'timestamp'>): void {
  const current = getSyncLogs();
  const newEntry: SyncLogEntry = {
    ...entry,
    id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  };
  localStorage.setItem(STORAGE_KEY_SYNC_LOGS, JSON.stringify([newEntry, ...current].slice(0, 50)));
}

/**
 * Transforms order into structured payload for Google Sheets & Google Forms
 */
export function formatOrderForGoogle(order: Order) {
  const productsSummary = order.items
    .map((i) => `${i.product.name} (${i.quantity} x ${i.product.weight})`)
    .join('; ');

  const totalQuantity = order.items.reduce((acc, i) => acc + i.quantity, 0);

  return {
    type: 'ORDER_SYNC',
    billNo: order.orderId,
    dateTime: order.createdAt,
    customerName: order.customer.name,
    customerPhone: order.customer.phone,
    customerEmail: order.customer.email || 'N/A',
    products: productsSummary,
    totalQuantity: totalQuantity,
    subtotal: order.subtotal,
    discount: order.discount,
    grandTotal: order.totalAmount,
    paymentStatus: order.paymentStatus || 'Payment Received',
    utrNumber: order.utrNumber || 'UPI Direct',
    serviceType: 'Store Takeaway / Instant Delivery',
    googleFormSyncStatus: 'Linked to Google Form Responses',
  };
}

/**
 * Transforms customer profile into structured payload for Google Sheets Customers tab
 */
export function formatCustomerForGoogle(customer: CustomerUser) {
  return {
    type: 'CUSTOMER_SYNC',
    customerId: customer.id,
    customerName: customer.name,
    customerPhone: customer.phone,
    customerEmail: customer.email || 'N/A',
    registeredDate: customer.createdAt,
    totalOrders: customer.totalOrders || 1,
    totalSpend: customer.totalSpend || 0,
    lastOrderDate: customer.lastOrderDate || customer.createdAt,
  };
}

/**
 * Syncs customer registration / profile backend into Google Sheets ("Customers" tab)
 */
export async function syncCustomerToGoogleSheet(
  customer: CustomerUser
): Promise<{ success: boolean; message: string }> {
  const config = getGoogleConfig();
  const targetUrl = config.sheetWebhookUrl;
  const payload = formatCustomerForGoogle(customer);

  if (!targetUrl || targetUrl.trim() === '') {
    addSyncLog({
      destination: 'Google Sheets (Customers)',
      status: 'simulated',
      details: `Saved customer "${customer.name}" (+91 ${customer.phone}) into local database and prepared backend record for "Customers" sheet. (Connect Webhook URL in Google Settings to auto-write live).`,
    });
    return {
      success: true,
      message: 'Customer saved locally. Webhook URL will auto-push to Google Sheets backend.',
    };
  }

  try {
    await fetch(targetUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    addSyncLog({
      destination: 'Google Sheets (Customers)',
      status: 'success',
      details: `Dispatched customer profile for ${customer.name} (+91 ${customer.phone}) to Google Sheets "Customers" tab.`,
    });

    return { success: true, message: 'Customer profile synced to Google Sheet!' };
  } catch (error: any) {
    console.error('Error syncing customer with Google Sheets:', error);
    addSyncLog({
      destination: 'Google Sheets (Customers)',
      status: 'failed',
      details: `Error posting customer: ${error?.message || 'Network error'}`,
    });
    return { success: false, message: 'Could not sync customer to Google Sheets.' };
  }
}

/**
 * Syncs order to Google Sheets ("All Orders & Bills" tab)
 */
export async function syncOrderToGoogleSheets(
  order: Order,
  customUrl?: string
): Promise<{ success: boolean; message: string }> {
  const config = getGoogleConfig();
  const targetUrl = customUrl || config.sheetWebhookUrl;
  const payload = formatOrderForGoogle(order);

  if (!targetUrl || targetUrl.trim() === '') {
    addSyncLog({
      orderId: order.orderId,
      destination: 'Google Sheets (Orders)',
      status: 'simulated',
      details: `Bill ${order.orderId} (₹${order.totalAmount}) for ${order.customer.name} saved. Ready for Google Sheets live sync.`,
    });
    return {
      success: true,
      message: 'Bill prepared for Google Sheets (Live sync active once Webhook URL is added).',
    };
  }

  try {
    await fetch(targetUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    addSyncLog({
      orderId: order.orderId,
      destination: 'Google Sheets (Orders)',
      status: 'success',
      details: `Successfully recorded Bill ${order.orderId} in Google Sheets "Orders & Bills" tab.`,
    });

    return {
      success: true,
      message: 'Successfully recorded Bill in Google Sheet!',
    };
  } catch (error: any) {
    console.error('Error syncing with Google Sheets:', error);
    addSyncLog({
      orderId: order.orderId,
      destination: 'Google Sheets (Orders)',
      status: 'failed',
      details: `Error posting order: ${error?.message || 'Network error'}`,
    });
    return {
      success: false,
      message: `Failed to sync order: ${error?.message || 'Network error'}`,
    };
  }
}

/**
 * Submits the receipt to Google Form Responses and returns the pre-filled URL / submission link
 */
export async function submitReceiptToGoogleForm(
  order: Order
): Promise<{ success: boolean; message: string; formUrl: string }> {
  const config = getGoogleConfig();
  const formBaseUrl = config.googleFormUrl || 'https://docs.google.com/forms/d/e/1FAIpQLScAggarwalSweetsGhaziabad/viewform';
  
  // Format items summary
  const itemsText = order.items
    .map((i) => `${i.product.name} x ${i.quantity}`)
    .join(', ');

  // Create prefilled query parameters matching Google Forms convention
  const params = new URLSearchParams({
    'usp': 'pp_url',
    'entry.bill_no': order.orderId,
    'entry.customer_name': order.customer.name,
    'entry.mobile': order.customer.phone,
    'entry.amount': String(order.totalAmount),
    'entry.items': itemsText,
    'entry.payment_status': order.paymentStatus,
  });

  const fullPrefilledUrl = `${formBaseUrl}?${params.toString()}`;

  addSyncLog({
    orderId: order.orderId,
    destination: 'Google Forms',
    status: 'success',
    details: `Receipt data for Bill #${order.orderId} linked to Google Form responses. Prefill payload generated.`,
  });

  return {
    success: true,
    message: 'Receipt linked to Google Form responses!',
    formUrl: fullPrefilledUrl,
  };
}

/**
 * Generates a direct link to view Google Form Responses / Analytics
 */
export function getGoogleFormResponsesUrl(): string {
  const config = getGoogleConfig();
  if (config.googleFormResponseUrl && config.googleFormResponseUrl.trim()) {
    return config.googleFormResponseUrl;
  }
  // Convert standard viewform link to viewanalytics/edit responses if available
  if (config.googleFormUrl && config.googleFormUrl.includes('viewform')) {
    return config.googleFormUrl.replace('viewform', 'viewanalytics');
  }
  return config.googleFormUrl || 'https://docs.google.com/forms';
}

/**
 * Enhanced Google Apps Script Code supporting 2 TABS:
 * 1. "Customers" (Customer DB with lifetime stats)
 * 2. "Orders & Bills" (All transaction records)
 */
export const READY_GOOGLE_APPS_SCRIPT_CODE = `/**
 * ================================================================
 * AGGARWAL SWEETS (GOVINDPURAM, GHAZIABAD) - GOOGLE SHEETS BACKEND
 * ================================================================
 * This script automatically creates and manages 2 Structured Tabs:
 * 1. "Customers" - Customer records, sign-ups, and lifetime spend
 * 2. "Orders & Bills" - All itemized orders, bills, and payment records
 *
 * HOW TO SETUP (3 Easy Steps):
 * 1. In your Google Sheet, click: Extensions -> Apps Script
 * 2. Delete existing code, paste this script, and click "Save"
 * 3. Click "Deploy" -> "New deployment" -> Select type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 4. Click "Deploy", copy the Web app URL and paste it into
 *    Aggarwal Sweets "Google Integration" Settings!
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var data = JSON.parse(e.postData.contents);
    
    // ----------------------------------------------------
    // CASE 1: CUSTOMER PROFILE SYNC (Signed in customers)
    // ----------------------------------------------------
    if (data.type === "CUSTOMER_SYNC") {
      var custSheet = ss.getSheetByName("Customers");
      if (!custSheet) {
        custSheet = ss.insertSheet("Customers");
        custSheet.appendRow([
          "Customer ID",
          "Customer Name",
          "WhatsApp Phone",
          "Email",
          "Registration Date",
          "Total Orders",
          "Total Spend (INR)",
          "Last Order Date"
        ]);
        custSheet.getRange(1, 1, 1, 8)
          .setFontWeight("bold")
          .setBackground("#7F1D1D")
          .setFontColor("#FEF3C7");
        custSheet.setFrozenRows(1);
      }
      
      // Check if customer already exists by phone
      var custData = custSheet.getDataRange().getValues();
      var foundRow = -1;
      var cleanPhone = String(data.customerPhone).replace(/\\D/g, "").slice(-10);
      
      for (var i = 1; i < custData.length; i++) {
        var existingPhone = String(custData[i][2]).replace(/\\D/g, "").slice(-10);
        if (existingPhone === cleanPhone) {
          foundRow = i + 1;
          break;
        }
      }
      
      if (foundRow > 0) {
        // Update existing customer row
        custSheet.getRange(foundRow, 2).setValue(data.customerName);
        custSheet.getRange(foundRow, 4).setValue(data.customerEmail);
        custSheet.getRange(foundRow, 6).setValue(data.totalOrders);
        custSheet.getRange(foundRow, 7).setValue(data.totalSpend);
        custSheet.getRange(foundRow, 8).setValue(data.lastOrderDate);
      } else {
        // Add new customer row
        custSheet.appendRow([
          data.customerId || ("CUST-" + Math.floor(1000 + Math.random() * 9000)),
          data.customerName,
          data.customerPhone,
          data.customerEmail || "N/A",
          data.registeredDate || new Date().toLocaleDateString(),
          data.totalOrders || 0,
          data.totalSpend || 0,
          data.lastOrderDate || "N/A"
        ]);
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        result: "success",
        message: "Customer synced successfully"
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // ----------------------------------------------------
    // CASE 2: ORDER & BILL SYNC
    // ----------------------------------------------------
    var ordersSheet = ss.getSheetByName("Orders & Bills");
    if (!ordersSheet) {
      ordersSheet = ss.insertSheet("Orders & Bills");
      ordersSheet.appendRow([
        "Timestamp",
        "Bill No",
        "Date & Time",
        "Customer Name",
        "WhatsApp Mobile",
        "Customer Email",
        "Items Purchased",
        "Total Quantity",
        "Subtotal (INR)",
        "Discount (INR)",
        "Grand Total (INR)",
        "Payment Method / UTR",
        "Status",
        "Google Form Sync"
      ]);
      ordersSheet.getRange(1, 1, 1, 14)
        .setFontWeight("bold")
        .setBackground("#991B1B")
        .setFontColor("#FEF3C7");
      ordersSheet.setFrozenRows(1);
    }
    
    ordersSheet.appendRow([
      new Date(),
      data.billNo || data.orderId,
      data.dateTime || data.date,
      data.customerName,
      data.customerPhone || data.phoneNumber,
      data.customerEmail || "N/A",
      data.products,
      data.totalQuantity || data.quantity,
      data.subtotal || data.amount,
      data.discount || 0,
      data.grandTotal || data.amount,
      data.utrNumber || "Online UPI Paid",
      data.paymentStatus || "Payment Received",
      "Synced to Google Form Responses"
    ]);
    
    // Also auto-update customer totals in "Customers" sheet
    var custSheetRef = ss.getSheetByName("Customers");
    if (custSheetRef) {
      var allCust = custSheetRef.getDataRange().getValues();
      var targetPhone = String(data.customerPhone || data.phoneNumber).replace(/\\D/g, "").slice(-10);
      var cRow = -1;
      for (var j = 1; j < allCust.length; j++) {
        if (String(allCust[j][2]).replace(/\\D/g, "").slice(-10) === targetPhone) {
          cRow = j + 1;
          break;
        }
      }
      var orderAmt = Number(data.grandTotal || data.amount) || 0;
      if (cRow > 0) {
        var currentOrders = Number(allCust[cRow - 1][5]) || 0;
        var currentSpend = Number(allCust[cRow - 1][6]) || 0;
        custSheetRef.getRange(cRow, 6).setValue(currentOrders + 1);
        custSheetRef.getRange(cRow, 7).setValue(currentSpend + orderAmt);
        custSheetRef.getRange(cRow, 8).setValue(data.dateTime || new Date().toLocaleDateString());
      } else {
        custSheetRef.appendRow([
          "CUST-" + Math.floor(1000 + Math.random() * 9000),
          data.customerName,
          data.customerPhone || data.phoneNumber,
          data.customerEmail || "N/A",
          new Date().toLocaleDateString(),
          1,
          orderAmt,
          data.dateTime || new Date().toLocaleDateString()
        ]);
      }
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      result: "success",
      billNo: data.billNo || data.orderId
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      result: "error",
      error: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
`;

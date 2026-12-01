import { Product } from '../types';
import { SWEETS_PRODUCTS } from './sweetsData';
import { SNACKS_PRODUCTS } from './snacksData';
import { CAKES_PRODUCTS } from './cakesData';

export const SHOP_INFO = {
  name: 'AGGARWAL SWEETS',
  nameHindi: 'अग्रवाल स्वीट्स',
  owner: 'Mr. Deepak Goel',
  ownerHindi: 'श्री दीपक गोयल',
  ownerDesignation: 'संस्थापक एवं संचालक (Founder & Owner)',
  ownerMessage: 'नमस्कार! अग्रवाल स्वीट्स (गोविंदपुरम) में आप सभी का हार्दिक स्वागत है। पिछले कई दशकों से हमारा एकमात्र संकल्प यही रहा है कि आपके परिवार के हर शुभ प्रसंग, जन्मदिन, मांगलिक कार्य और त्यौहारों पर हम केवल 100% शुद्ध देसी गाय के घी से निर्मित पारंपरिक मिठाइयाँ, 100% एगलेस ताज़ा बेकरी केक और शुद्ध कन्फेक्शनरी ही पहुँचाएँ। हम गुणवत्ता और सात्विकता से कभी कोई समझौता नहीं करते। आपके पारिवारिक उत्सवों और खुशियों में मिठास घोलना ही हमारा परम धर्म है। आपका स्नेह, विश्वास और संतुष्टि ही हमारी सबसे अनमोल पूँजी है।',
  tagline: 'शुद्धता और स्वाद की शाही मिठास',
  subTagline: 'शुद्ध देसी घी की पारंपरिक मिठाइयाँ, फ्रेश केक एवं प्रीमियम कन्फेक्शनरी',
  locationHeadline: 'गोविंदपुरम, गाज़ियाबाद (उत्तर प्रदेश)',
  since: '1984',
  upiId: 'aggarwalsweets.govindpuram@upi',
  merchantName: 'Aggarwal Sweets Govindpuram',
  phone: '+91 98119 43940',
  whatsappNumber: '919811943940',
  address: 'Ashram Market, D Block, Govindpuram, Ghaziabad, Uttar Pradesh - 201013',
  landmark: 'Ashram Market, D Block, Govindpuram',
  city: 'Ghaziabad',
  state: 'Uttar Pradesh',
  pincode: '201013',
  timings: '6:00 AM – 10:00 PM',
  email: 'aggarwalsweets.govindpuram@gmail.com',
  fssaiNumber: '12721052000843'
};

export const PROMO_CODES: Record<string, { discountPercent: number; minOrder: number; description: string }> = {
  FESTIVE10: { discountPercent: 10, minOrder: 500, description: '10% off on festive sweet orders above ₹500' },
  AGGARWAL15: { discountPercent: 15, minOrder: 900, description: '15% off for Govindpuram residents on orders above ₹900' },
  SWEETTOOTH: { discountPercent: 20, minOrder: 1500, description: '20% off on celebratory orders above ₹1500' }
};

// Complete catalog: only items that have their own local product photo (sweets, confectionery & snacks, eggless cakes)
export const PRODUCTS: Product[] = [
  ...SWEETS_PRODUCTS,
  ...SNACKS_PRODUCTS,
  ...CAKES_PRODUCTS
];

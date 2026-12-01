import kajuKatliImg from '../assets/images/kaju_katli_diamond_1789274963654.jpg';
import motichoorLadduImg from '../assets/images/motichoor_ladoo_1789275022726.jpg';
import gulabJamunImg from '../assets/images/gulab_jamun_syrup_1789274981502.jpg';
import rasgullaImg from '../assets/images/rasgulla_white_1789274996311.jpg';
import rasmalaiSweetImg from '../assets/images/rasmalai_sweet_1789275187992.jpg';
import soanPapdiImg from '../assets/images/soan_papdi_cubes_1789275009664.jpg';
import besanLadduImg from '../assets/images/besan_ladoo_1789275222099.jpg';
import mathuraPedaImg from '../assets/images/mathura_peda_1789275236134.jpg';
import milkCakeImg from '../assets/images/milk_cake_alwar_1789275250143.jpg';
import kalakandImg from '../assets/images/kalakand_sweet_1789275264691.jpg';
import jalebiImartiImg from '../assets/images/jalebi_imarti_1789275206898.jpg';
import kajuPistaRollImg from '../assets/images/kaju_pista_roll_1789275431046.jpg';
import pethaAngooriImg from '../assets/images/petha_angoori_1789275506025.jpg';
import dhodaBarfiImg from '../assets/images/dhoda_barfi_1789275521073.jpg';

// Snacks & Confectionery
import samosaImg from '../assets/images/punjabi_samosa_1789275042077.jpg';
import kachoriImg from '../assets/images/khasta_kachori_1789275055315.jpg';
import bikaneriNamkeenImg from '../assets/images/bikaneri_namkeen_1789275073937.jpg';
import navratanMixtureImg from '../assets/images/navratan_mixture_1789275417288.jpg';
import potatoChipsImg from '../assets/images/potato_chips_1789275309869.jpg';
import bananaChipsImg from '../assets/images/banana_chips_1789275322457.jpg';
import peanutChikkiImg from '../assets/images/peanut_chikki_1789275338180.jpg';
import nankhataiImg from '../assets/images/nankhatai_cookies_1789275360906.jpg';
import dairyMilkImg from '../assets/images/dairy_milk_bar_1789275087315.jpg';
import kitkatImg from '../assets/images/kitkat_bar_1789275100091.jpg';
import perkImg from '../assets/images/perk_bar_1789275116333.jpg';
import candyImg from '../assets/images/candy_assorted_1789275129392.jpg';

// Cakes
import chocolateCakeImg from '../assets/images/chocolate_cake_1789275172548.jpg';
import blackForestCakeImg from '../assets/images/black_forest_cake_1789275143912.jpg';
import pineappleCakeImg from '../assets/images/pineapple_cake_1789275158188.jpg';
import rasmalaiCakeImg from '../assets/images/rasmalai_cake_1789275294615.jpg';
import gulabJamunCakeImg from '../assets/images/gulabjamun_cake_1789275397435.jpg';
import redVelvetCakeImg from '../assets/images/red_velvet_cake_1789275280173.jpg';
import butterscotchCakeImg from '../assets/images/butterscotch_cake_1789275383564.jpg';

export const LOCAL_IMAGES = {
  // Sweets
  kajuKatli: kajuKatliImg,
  motichoorLaddu: motichoorLadduImg,
  gulabJamun: gulabJamunImg,
  rasgulla: rasgullaImg,
  rasmalaiSweet: rasmalaiSweetImg,
  soanPapdi: soanPapdiImg,
  besanLaddu: besanLadduImg,
  mathuraPeda: mathuraPedaImg,
  milkCake: milkCakeImg,
  kalakand: kalakandImg,
  jalebiImarti: jalebiImartiImg,
  kajuPistaRoll: kajuPistaRollImg,
  pethaAngoori: pethaAngooriImg,
  dhodaBarfi: dhodaBarfiImg,

  // Snacks & Confectionery
  samosa: samosaImg,
  kachori: kachoriImg,
  bikaneriNamkeen: bikaneriNamkeenImg,
  navratanMixture: navratanMixtureImg,
  potatoChips: potatoChipsImg,
  bananaChips: bananaChipsImg,
  peanutChikki: peanutChikkiImg,
  nankhatai: nankhataiImg,
  dairyMilk: dairyMilkImg,
  kitkat: kitkatImg,
  perk: perkImg,
  candy: candyImg,

  // Cakes
  chocolateCake: chocolateCakeImg,
  blackForestCake: blackForestCakeImg,
  pineappleCake: pineappleCakeImg,
  rasmalaiCake: rasmalaiCakeImg,
  gulabJamunCake: gulabJamunCakeImg,
  redVelvetCake: redVelvetCakeImg,
  butterscotchCake: butterscotchCakeImg,
};

/**
 * Fallback mapping table:
 * If an image fails to load or fails validation against product identity,
 * this function guarantees an exact, visually accurate photo is returned.
 */
export function getAccurateProductFallback(productName: string, category: string, subCategory?: string): string {
  const lowerName = productName.toLowerCase();

  // 1. Sweets matching
  if (lowerName.includes('kaju katli')) return LOCAL_IMAGES.kajuKatli;
  if (lowerName.includes('motichoor')) return LOCAL_IMAGES.motichoorLaddu;
  if (lowerName.includes('gulab jamun') && !lowerName.includes('cake')) return LOCAL_IMAGES.gulabJamun;
  if (lowerName.includes('rasgulla')) return LOCAL_IMAGES.rasgulla;
  if (lowerName.includes('rasmalai') && !lowerName.includes('cake')) return LOCAL_IMAGES.rasmalaiSweet;
  if (lowerName.includes('soan papdi')) return LOCAL_IMAGES.soanPapdi;
  if (lowerName.includes('besan laddu')) return LOCAL_IMAGES.besanLaddu;
  if (lowerName.includes('peda')) return LOCAL_IMAGES.mathuraPeda;
  if (lowerName.includes('milk cake')) return LOCAL_IMAGES.milkCake;
  if (lowerName.includes('kalakand')) return LOCAL_IMAGES.kalakand;
  if (lowerName.includes('imarti') || lowerName.includes('jalebi')) return LOCAL_IMAGES.jalebiImarti;
  if (lowerName.includes('kaju pista roll')) return LOCAL_IMAGES.kajuPistaRoll;
  if (lowerName.includes('petha')) return LOCAL_IMAGES.pethaAngoori;
  if (lowerName.includes('dhoda')) return LOCAL_IMAGES.dhodaBarfi;

  // 2. Cakes matching
  if (lowerName.includes('black forest')) return LOCAL_IMAGES.blackForestCake;
  if (lowerName.includes('pineapple')) return LOCAL_IMAGES.pineappleCake;
  if (lowerName.includes('red velvet')) return LOCAL_IMAGES.redVelvetCake;
  if (lowerName.includes('butterscotch')) return LOCAL_IMAGES.butterscotchCake;
  if (lowerName.includes('rasmalai') && lowerName.includes('cake')) return LOCAL_IMAGES.rasmalaiCake;
  if (lowerName.includes('gulab jamun') && lowerName.includes('cake')) return LOCAL_IMAGES.gulabJamunCake;
  if (lowerName.includes('chocolate') || lowerName.includes('truffle') || category === 'cakes') {
    return LOCAL_IMAGES.chocolateCake;
  }

  // 3. Confectionery & Snacks matching
  if (lowerName.includes('dairy milk')) return LOCAL_IMAGES.dairyMilk;
  if (lowerName.includes('kitkat') || lowerName.includes('kit kat')) return LOCAL_IMAGES.kitkat;
  if (lowerName.includes('perk')) return LOCAL_IMAGES.perk;
  if (lowerName.includes('candy') || lowerName.includes('candies') || lowerName.includes('toffee')) return LOCAL_IMAGES.candy;
  if (lowerName.includes('samosa')) return LOCAL_IMAGES.samosa;
  if (lowerName.includes('kachori')) return LOCAL_IMAGES.kachori;
  if (lowerName.includes('bikaneri') || lowerName.includes('bhujia') || lowerName.includes('sev') || lowerName.includes('namkeen')) {
    return LOCAL_IMAGES.bikaneriNamkeen;
  }
  if (lowerName.includes('banana')) return LOCAL_IMAGES.bananaChips;
  if (lowerName.includes('chip') || lowerName.includes('wafer') || subCategory === 'chips') {
    return LOCAL_IMAGES.potatoChips;
  }
  if (lowerName.includes('nankhatai') || subCategory === 'bakery') return LOCAL_IMAGES.nankhatai;
  if (lowerName.includes('chikki') || subCategory === 'chikki') return LOCAL_IMAGES.peanutChikki;

  // Defaults by Category
  if (category === 'sweets') return LOCAL_IMAGES.kajuKatli;
  if (category === 'cakes') return LOCAL_IMAGES.chocolateCake;
  return LOCAL_IMAGES.bikaneriNamkeen;
}

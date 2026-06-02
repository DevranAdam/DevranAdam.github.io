const USDA_API_KEY = "DEMO_KEY"; // Kendi data.gov anahtarınla değiştir.
const USDA_SEARCH_URL = "https://api.nal.usda.gov/fdc/v1/foods/search";

const localFallbackFoods = [
  // MEVCUT TEMEL BESİNLER
  { fdcId: 1001, description: "Tavuk Göğsü (Çiğ)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 165, unitName: "kcal" }, { nutrientName: "Protein", value: 31, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 3.6, unitName: "g" } ] },
  { fdcId: 1002, description: "Pirinç (Pişmiş)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 130, unitName: "kcal" }, { nutrientName: "Protein", value: 2.7, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 28, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },
  { fdcId: 1003, description: "Yumurta (Tam)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 143, unitName: "kcal" }, { nutrientName: "Protein", value: 12.6, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0.7, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 9.5, unitName: "g" } ] },
  { fdcId: 1004, description: "Elma", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 52, unitName: "kcal" }, { nutrientName: "Protein", value: 0.3, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 13.8, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1005, description: "Yulaf Ezmesi", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 389, unitName: "kcal" }, { nutrientName: "Protein", value: 16.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 66.3, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 6.9, unitName: "g" } ] },

  // ET VE KÜMES HAYVANLARI
  { fdcId: 1006, description: "Dana Eti (Az Yağlı)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 250, unitName: "kcal" }, { nutrientName: "Protein", value: 26, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 15, unitName: "g" } ] },
  { fdcId: 1007, description: "Dana Kıyma (%20 Yağlı)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 254, unitName: "kcal" }, { nutrientName: "Protein", value: 17, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 20, unitName: "g" } ] },
  { fdcId: 1008, description: "Kuzu Eti (Yağlı)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 294, unitName: "kcal" }, { nutrientName: "Protein", value: 25, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 21, unitName: "g" } ] },
  { fdcId: 1009, description: "Hindi Göğsü (Çiğ)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 135, unitName: "kcal" }, { nutrientName: "Protein", value: 30, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 1, unitName: "g" } ] },
  { fdcId: 1010, description: "Tavuk But (Derisiz)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 119, unitName: "kcal" }, { nutrientName: "Protein", value: 20, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 4, unitName: "g" } ] },
  { fdcId: 1011, description: "Sucuk (Dana)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 330, unitName: "kcal" }, { nutrientName: "Protein", value: 14, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 1.5, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 30, unitName: "g" } ] },
  { fdcId: 1012, description: "Sosis (Dana)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 300, unitName: "kcal" }, { nutrientName: "Protein", value: 12, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 2, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 27, unitName: "g" } ] },

  // DENİZ ÜRÜNLERİ
  { fdcId: 1013, description: "Somon Balığı", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 208, unitName: "kcal" }, { nutrientName: "Protein", value: 20, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 13, unitName: "g" } ] },
  { fdcId: 1014, description: "Ton Balığı (Süzülmüş)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 132, unitName: "kcal" }, { nutrientName: "Protein", value: 28, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 1, unitName: "g" } ] },
  { fdcId: 1015, description: "Levrek", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 97, unitName: "kcal" }, { nutrientName: "Protein", value: 18, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 2, unitName: "g" } ] },
  { fdcId: 1016, description: "Hamsi", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 131, unitName: "kcal" }, { nutrientName: "Protein", value: 20, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 5, unitName: "g" } ] },

  // SEBZELER
  { fdcId: 1017, description: "Brokoli", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 34, unitName: "kcal" }, { nutrientName: "Protein", value: 2.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 6.6, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.4, unitName: "g" } ] },
  { fdcId: 1018, description: "Domates", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 18, unitName: "kcal" }, { nutrientName: "Protein", value: 0.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 3.9, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1019, description: "Salatalık", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 15, unitName: "kcal" }, { nutrientName: "Protein", value: 0.6, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 3.6, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.1, unitName: "g" } ] },
  { fdcId: 1020, description: "Ispanak", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 23, unitName: "kcal" }, { nutrientName: "Protein", value: 2.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 3.6, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.4, unitName: "g" } ] },
  { fdcId: 1021, description: "Yeşil Biber", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 20, unitName: "kcal" }, { nutrientName: "Protein", value: 0.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 4.6, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1022, description: "Kuru Soğan", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 40, unitName: "kcal" }, { nutrientName: "Protein", value: 1.1, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 9.3, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.1, unitName: "g" } ] },
  { fdcId: 1023, description: "Sarımsak", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 149, unitName: "kcal" }, { nutrientName: "Protein", value: 6.4, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 33, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.5, unitName: "g" } ] },
  { fdcId: 1024, description: "Patlıcan", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 25, unitName: "kcal" }, { nutrientName: "Protein", value: 1, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 6, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1025, description: "Kabak", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 17, unitName: "kcal" }, { nutrientName: "Protein", value: 1.2, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 3.1, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },
  { fdcId: 1026, description: "Havuç", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 41, unitName: "kcal" }, { nutrientName: "Protein", value: 0.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 9.6, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1027, description: "Marul / Kıvırcık", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 15, unitName: "kcal" }, { nutrientName: "Protein", value: 1.4, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 2.9, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1028, description: "Beyaz Lahana", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 25, unitName: "kcal" }, { nutrientName: "Protein", value: 1.3, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 5.8, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.1, unitName: "g" } ] },
  { fdcId: 1029, description: "Karnabahar", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 25, unitName: "kcal" }, { nutrientName: "Protein", value: 1.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 5, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },
  { fdcId: 1030, description: "Taze Fasulye", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 31, unitName: "kcal" }, { nutrientName: "Protein", value: 1.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 7, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1031, description: "Kültür Mantarı", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 22, unitName: "kcal" }, { nutrientName: "Protein", value: 3.1, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 3.3, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },

  // MEYVELER
  { fdcId: 1032, description: "Muz", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 89, unitName: "kcal" }, { nutrientName: "Protein", value: 1.1, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 22.8, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },
  { fdcId: 1033, description: "Portakal", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 47, unitName: "kcal" }, { nutrientName: "Protein", value: 0.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 11.8, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.1, unitName: "g" } ] },
  { fdcId: 1034, description: "Çilek", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 32, unitName: "kcal" }, { nutrientName: "Protein", value: 0.7, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 7.7, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },
  { fdcId: 1035, description: "Üzüm (Taze)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 69, unitName: "kcal" }, { nutrientName: "Protein", value: 0.7, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 18, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1036, description: "Karpuz", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 30, unitName: "kcal" }, { nutrientName: "Protein", value: 0.6, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 7.6, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1037, description: "Kavun", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 34, unitName: "kcal" }, { nutrientName: "Protein", value: 0.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 8.2, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1038, description: "Şeftali", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 39, unitName: "kcal" }, { nutrientName: "Protein", value: 0.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 9.5, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },
  { fdcId: 1039, description: "Kayısı (Taze)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 48, unitName: "kcal" }, { nutrientName: "Protein", value: 1.4, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 11, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.4, unitName: "g" } ] },
  { fdcId: 1040, description: "İncir (Taze)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 74, unitName: "kcal" }, { nutrientName: "Protein", value: 0.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 19, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },
  { fdcId: 1041, description: "Armut", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 57, unitName: "kcal" }, { nutrientName: "Protein", value: 0.4, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 15, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.1, unitName: "g" } ] },
  { fdcId: 1042, description: "Mandalina", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 53, unitName: "kcal" }, { nutrientName: "Protein", value: 0.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 13, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.3, unitName: "g" } ] },
  { fdcId: 1043, description: "Kiraz", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 63, unitName: "kcal" }, { nutrientName: "Protein", value: 1.1, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 16, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1044, description: "Kivi", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 61, unitName: "kcal" }, { nutrientName: "Protein", value: 1.1, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 15, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.5, unitName: "g" } ] },

  // BAKLAGİLLER VE TAHILLAR
  { fdcId: 1045, description: "Kırmızı Mercimek (Pişmiş)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 116, unitName: "kcal" }, { nutrientName: "Protein", value: 9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 20, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.4, unitName: "g" } ] },
  { fdcId: 1046, description: "Nohut (Pişmiş)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 164, unitName: "kcal" }, { nutrientName: "Protein", value: 8.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 27.4, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 2.6, unitName: "g" } ] },
  { fdcId: 1047, description: "Kuru Fasulye (Pişmiş)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 143, unitName: "kcal" }, { nutrientName: "Protein", value: 9.7, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 26, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.5, unitName: "g" } ] },
  { fdcId: 1048, description: "Bulgur Pilavı", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 83, unitName: "kcal" }, { nutrientName: "Protein", value: 3, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 18, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.2, unitName: "g" } ] },
  { fdcId: 1049, description: "Makarna (Pişmiş, Yağsız)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 158, unitName: "kcal" }, { nutrientName: "Protein", value: 5.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 31, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.9, unitName: "g" } ] },
  { fdcId: 1050, description: "Patates (Haşlanmış)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 87, unitName: "kcal" }, { nutrientName: "Protein", value: 1.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 20.1, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0.1, unitName: "g" } ] },
  { fdcId: 1051, description: "Tam Buğday Ekmeği", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 247, unitName: "kcal" }, { nutrientName: "Protein", value: 13, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 41, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 3.4, unitName: "g" } ] },
  { fdcId: 1052, description: "Beyaz Ekmek", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 266, unitName: "kcal" }, { nutrientName: "Protein", value: 8.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 50, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 3.3, unitName: "g" } ] },
  { fdcId: 1053, description: "Lavaş (Dürüm Ekmeği)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 297, unitName: "kcal" }, { nutrientName: "Protein", value: 8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 50, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 6, unitName: "g" } ] },

  // SÜT VE SÜT ÜRÜNLERİ
  { fdcId: 1054, description: "İnek Sütü (Tam Yağlı)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 61, unitName: "kcal" }, { nutrientName: "Protein", value: 3.2, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 4.8, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 3.3, unitName: "g" } ] },
  { fdcId: 1055, description: "Yoğurt (Tam Yağlı)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 61, unitName: "kcal" }, { nutrientName: "Protein", value: 3.5, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 4.7, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 3.3, unitName: "g" } ] },
  { fdcId: 1056, description: "Ayran", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 37, unitName: "kcal" }, { nutrientName: "Protein", value: 2, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 2.8, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 2, unitName: "g" } ] },
  { fdcId: 1057, description: "Beyaz Peynir (Tam Yağlı)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 300, unitName: "kcal" }, { nutrientName: "Protein", value: 14, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 2, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 26, unitName: "g" } ] },
  { fdcId: 1058, description: "Kaşar Peyniri", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 353, unitName: "kcal" }, { nutrientName: "Protein", value: 26, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 2, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 27, unitName: "g" } ] },
  { fdcId: 1059, description: "Lor Peyniri", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 98, unitName: "kcal" }, { nutrientName: "Protein", value: 11, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 3, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 4.5, unitName: "g" } ] },

  // KURUYEMİŞLER VE YAĞLI TOHUMLAR
  { fdcId: 1060, description: "Ceviz", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 654, unitName: "kcal" }, { nutrientName: "Protein", value: 15.2, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 13.7, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 65.2, unitName: "g" } ] },
  { fdcId: 1061, description: "Badem", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 579, unitName: "kcal" }, { nutrientName: "Protein", value: 21.1, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 21.6, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 49.9, unitName: "g" } ] },
  { fdcId: 1062, description: "Fındık", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 628, unitName: "kcal" }, { nutrientName: "Protein", value: 14.9, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 16.7, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 60.7, unitName: "g" } ] },
  { fdcId: 1063, description: "Yer Fıstığı (Kavrulmuş)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 585, unitName: "kcal" }, { nutrientName: "Protein", value: 23.6, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 21.5, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 49.6, unitName: "g" } ] },
  { fdcId: 1064, description: "Kaju", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 553, unitName: "kcal" }, { nutrientName: "Protein", value: 18.2, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 30.1, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 43.8, unitName: "g" } ] },
  { fdcId: 1065, description: "Ay Çekirdeği", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 584, unitName: "kcal" }, { nutrientName: "Protein", value: 20.7, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 20, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 51.4, unitName: "g" } ] },
  { fdcId: 1066, description: "Kabak Çekirdeği", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 574, unitName: "kcal" }, { nutrientName: "Protein", value: 29.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 14.7, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 49, unitName: "g" } ] },
  { fdcId: 1067, description: "Fıstık Ezmesi (Şekersiz)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 588, unitName: "kcal" }, { nutrientName: "Protein", value: 25, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 20, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 50, unitName: "g" } ] },

  // YAĞLAR VE EKLENTİLER
  { fdcId: 1068, description: "Zeytinyağı", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 884, unitName: "kcal" }, { nutrientName: "Protein", value: 0, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 100, unitName: "g" } ] },
  { fdcId: 1069, description: "Ayçiçek Yağı", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 884, unitName: "kcal" }, { nutrientName: "Protein", value: 0, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 100, unitName: "g" } ] },
  { fdcId: 1070, description: "Tereyağı", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 717, unitName: "kcal" }, { nutrientName: "Protein", value: 0.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 0.1, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 81, unitName: "g" } ] },
  { fdcId: 1071, description: "Siyah Zeytin", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 115, unitName: "kcal" }, { nutrientName: "Protein", value: 0.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 6.2, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 10.6, unitName: "g" } ] },
  { fdcId: 1072, description: "Yeşil Zeytin", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 145, unitName: "kcal" }, { nutrientName: "Protein", value: 1, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 3.8, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 15.3, unitName: "g" } ] },
  
  // DİĞER (TATLI & ATIŞTIRMALIK)
  { fdcId: 1073, description: "Bal", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 304, unitName: "kcal" }, { nutrientName: "Protein", value: 0.3, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 82, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 0, unitName: "g" } ] },
  { fdcId: 1074, description: "Bitter Çikolata (%70 Kakao)", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 598, unitName: "kcal" }, { nutrientName: "Protein", value: 7.8, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 46, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 42.6, unitName: "g" } ] },
  { fdcId: 1075, description: "Sütlü Çikolata", dataType: "Fallback", foodNutrients: [ { nutrientName: "Energy", value: 535, unitName: "kcal" }, { nutrientName: "Protein", value: 7.6, unitName: "g" }, { nutrientName: "Carbohydrate, by difference", value: 59.4, unitName: "g" }, { nutrientName: "Total lipid (fat)", value: 29.6, unitName: "g" } ] }
];

const els = {
  datePicker: document.getElementById("datePicker"),
  resetDayBtn: document.getElementById("resetDayBtn"),
  gender: document.getElementById("gender"),
  age: document.getElementById("age"),
  height: document.getElementById("height"),
  weight: document.getElementById("weight"),
  activity: document.getElementById("activity"),
  goal: document.getElementById("goal"),
  calcBtn: document.getElementById("calcBtn"),
  targetCalories: document.getElementById("targetCalories"),
  targetProtein: document.getElementById("targetProtein"),
  targetCarbs: document.getElementById("targetCarbs"),
  targetFat: document.getElementById("targetFat"),
  statusBadge: document.getElementById("statusBadge"),
  consumedCalories: document.getElementById("consumedCalories"),
  remainingCalories: document.getElementById("remainingCalories"),
  consumedProtein: document.getElementById("consumedProtein"),
  consumedCarbs: document.getElementById("consumedCarbs"),
  consumedFat: document.getElementById("consumedFat"),
  nutritionScore: document.getElementById("nutritionScore"),
  searchInput: document.getElementById("foodSearch"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  searchResults: document.getElementById("searchResults"),
  selectedFoodInfo: document.getElementById("selectedFoodInfo"),
  selectedFoodBadge: document.getElementById("selectedFoodBadge"),
  mealType: document.getElementById("mealType"),
  grams: document.getElementById("grams"),
  portionPreview: document.getElementById("portionPreview"),
  addFoodBtn: document.getElementById("addFoodBtn"),
  mealList: document.getElementById("mealList"),
  historyDate: document.getElementById("historyDate"),
  historyCalories: document.getElementById("historyCalories"),
  historyCompliance: document.getElementById("historyCompliance"),
  historyMeals: document.getElementById("historyMeals"),
  historyNotes: document.getElementById("historyNotes"),
};

const storage = {
  settings: "calorieTrackerSettings",
  targets: "calorieTrackerTargets",
  days: "calorieTrackerDays",
  selectedDate: "calorieTrackerSelectedDate",
};

let selectedFood = null;
let searchTimer = null;
let macroChart = null;
let appState = loadDays();
let currentTargets = loadTargets() || { calories: 0, protein: 0, carbs: 0, fat: 0 };

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function loadDays() {
  return JSON.parse(localStorage.getItem(storage.days) || "{}");
}

function saveDays() {
  localStorage.setItem(storage.days, JSON.stringify(appState));
}

function loadTargets() {
  return JSON.parse(localStorage.getItem(storage.targets) || "null");
}

function saveTargets() {
  localStorage.setItem(storage.targets, JSON.stringify(currentTargets));
}

function getSelectedDate() {
  return localStorage.getItem(storage.selectedDate) || todayISO();
}

function setSelectedDate(date) {
  localStorage.setItem(storage.selectedDate, date);
  els.datePicker.value = date;
}

function ensureDay(date) {
  if (!appState[date]) {
    appState[date] = { meals: [] };
  }
  return appState[date];
}

function getCurrentDay() {
  return ensureDay(getSelectedDate());
}

function calculateTargets() {
  const gender = els.gender.value;
  const age = Number(els.age.value) || 0;
  const height = Number(els.height.value) || 0;
  const weight = Number(els.weight.value) || 0;
  const activity = Number(els.activity.value) || 1.2;
  const goal = Number(els.goal.value) || 0;

  let bmr;
  if (gender === "male") {
    bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
  } else {
    bmr = 447.593 + 9.247 * weight + 3.098 * height - 4.330 * age;
  }

  const maintenance = Math.max(1200, Math.round(bmr * activity));
  const calories = Math.max(1200, Math.round(maintenance + goal));
  const protein = Math.round(weight * (goal > 0 ? 1.9 : 1.6));
  const fat = Math.round(weight * 0.9);
  const carbs = Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4));

  currentTargets = { calories, protein, carbs, fat };
  saveTargets();
  renderTargets();
  renderDashboard();
}

function nutrientValue(food, name) {
  const match = food.foodNutrients?.find(n => (n.nutrientName || "").toLowerCase().includes(name.toLowerCase()));
  return match ? Number(match.value) || 0 : 0;
}

function normalizeFood(food) {
  return {
    id: food.fdcId || Math.random().toString(36).slice(2),
    name: food.description || food.foodDescription || "İsimsiz besin",
    source: food.dataType || food.brandOwner || "API",
    calories100g: nutrientValue(food, "energy") || nutrientValue(food, "calories"),
    protein100g: nutrientValue(food, "protein"),
    carbs100g: nutrientValue(food, "carbohydrate"),
    fat100g: nutrientValue(food, "total lipid") || nutrientValue(food, "fat"),
  };
}

function calculateScaled(nutrition, grams) {
  const factor = grams / 100;
  return {
    calories: +(nutrition.calories100g * factor).toFixed(1),
    protein: +(nutrition.protein100g * factor).toFixed(1),
    carbs: +(nutrition.carbs100g * factor).toFixed(1),
    fat: +(nutrition.fat100g * factor).toFixed(1),
  };
}

function renderTargets() {
  els.targetCalories.textContent = `${currentTargets.calories} kcal`;
  els.targetProtein.textContent = `${currentTargets.protein} g`;
  els.targetCarbs.textContent = `${currentTargets.carbs} g`;
  els.targetFat.textContent = `${currentTargets.fat} g`;
}

function getMealsForSelectedDate() {
  return getCurrentDay().meals || [];
}

function totalsFromMeals(meals) {
  return meals.reduce((sum, meal) => {
    sum.calories += meal.calories;
    sum.protein += meal.protein;
    sum.carbs += meal.carbs;
    sum.fat += meal.fat;
    return sum;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0 });
}

function scoreNutrition(totals) {
  if (!currentTargets.calories) return 0;
  const calorieScore = Math.max(0, 1 - Math.abs(currentTargets.calories - totals.calories) / currentTargets.calories);
  const proteinScore = currentTargets.protein ? Math.min(1, totals.protein / currentTargets.protein) : 0;
  const fatScore = currentTargets.fat ? Math.min(1, totals.fat / currentTargets.fat) : 0;
  return Math.round(((calorieScore * 0.5) + (proteinScore * 0.3) + (fatScore * 0.2)) * 100);
}

function renderDashboard() {
  const meals = getMealsForSelectedDate();
  const totals = totalsFromMeals(meals);
  const remaining = Math.max(0, currentTargets.calories - totals.calories);

  els.consumedCalories.textContent = Math.round(totals.calories);
  els.remainingCalories.textContent = Math.round(remaining);
  els.consumedProtein.textContent = totals.protein.toFixed(1);
  els.consumedCarbs.textContent = totals.carbs.toFixed(1);
  els.consumedFat.textContent = totals.fat.toFixed(1);
  els.nutritionScore.textContent = scoreNutrition(totals);

  els.statusBadge.textContent = totals.calories <= currentTargets.calories ? "Kontrol altında" : "Limit aşıldı";
  els.statusBadge.className = `badge ${totals.calories <= currentTargets.calories ? "success" : "warning"}`;

  renderChart(totals);
  renderMealsList(meals);
  renderHistoryPanel(meals, totals);
}

function renderChart(totals) {
  const ctx = document.getElementById("macroChart");
  const data = [Math.max(0, currentTargets.protein - totals.protein), Math.max(0, currentTargets.carbs - totals.carbs), Math.max(0, currentTargets.fat - totals.fat)];
  const consumed = [totals.protein, totals.carbs, totals.fat];

  if (macroChart) macroChart.destroy();
  macroChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Protein", "Karbonhidrat", "Yağ"],
      datasets: [{
        label: "Makro",
        data: consumed.map((v, i) => Math.max(0, v)),
        borderWidth: 0,
        hoverOffset: 8,
      }, {
        label: "Kalan",
        data,
        borderWidth: 0,
        hoverOffset: 0,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "68%",
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: "#e5eefc", usePointStyle: true, pointStyle: "circle", padding: 18 },
        },
      },
    },
  });
}

function renderMealsList(meals) {
  if (!meals.length) {
    els.mealList.innerHTML = `<div class="history-notes">Henüz öğün eklenmedi. Besin ara ve "Öğüne Ekle" butonunu kullan.</div>`;
    return;
  }

  els.mealList.innerHTML = meals.map((meal, idx) => `
    <article class="meal-item">
      <div class="meal-top">
        <div>
          <h3>${meal.foodName}</h3>
          <p>${meal.mealType} • ${meal.grams} g • ${meal.source || "API/Yedek"}</p>
        </div>
        <div class="meal-actions">
          <button class="icon-btn" data-action="duplicate" data-index="${idx}">Kopyala</button>
          <button class="icon-btn danger" data-action="delete" data-index="${idx}">Sil</button>
        </div>
      </div>
      <div class="small-meta">
        <span class="pill">${meal.calories} kcal</span>
        <span class="pill">P: ${meal.protein} g</span>
        <span class="pill">K: ${meal.carbs} g</span>
        <span class="pill">Y: ${meal.fat} g</span>
      </div>
    </article>
  `).join("");

  els.mealList.querySelectorAll("button[data-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const action = btn.dataset.action;
      const meals = getMealsForSelectedDate();
      if (action === "delete") {
        meals.splice(idx, 1);
      } else if (action === "duplicate") {
        meals.splice(idx + 1, 0, { ...meals[idx], id: crypto.randomUUID?.() || Math.random().toString(36).slice(2) });
      }
      appState[getSelectedDate()].meals = meals;
      saveDays();
      renderDashboard();
    });
  });
}

function renderHistoryPanel(meals, totals) {
  const date = getSelectedDate();
  els.historyDate.textContent = date;
  els.historyCalories.textContent = `${Math.round(totals.calories)} kcal`;
  els.historyMeals.textContent = `${meals.length}`;
  const compliance = currentTargets.calories ? Math.max(0, Math.min(100, Math.round((1 - Math.abs(currentTargets.calories - totals.calories) / currentTargets.calories) * 100))) : 0;
  els.historyCompliance.textContent = `${compliance}%`;
  els.historyNotes.textContent = meals.length
    ? `Bu gün için ${meals.length} öğün kayıtlı. Hedefe uyum oranı ${compliance}%. İstersen başka bir tarih seçerek geçmiş kayıtlara bakabilirsin.`
    : "Bu gün için kayıt yok. Besin eklediğinde bu alan otomatik güncellenecek.";
}

function renderSelectedFood(food) {
  if (!food) {
    els.selectedFoodBadge.textContent = "Besin seçilmedi";
    els.selectedFoodInfo.innerHTML = `<p class="muted">Bir besin seç, sonra gramaj ve öğün gir.</p>`;
    els.portionPreview.textContent = "0 kcal • 0 g protein • 0 g karbonhidrat • 0 g yağ";
    return;
  }

  els.selectedFoodBadge.textContent = food.name;
  els.selectedFoodInfo.innerHTML = `
    <strong>${food.name}</strong>
    <p class="muted">100 g bazlı hesaplanır • ${food.calories100g} kcal / 100g</p>
    <div class="small-meta">
      <span class="pill ok">Protein: ${food.protein100g} g</span>
      <span class="pill warn">Karbonhidrat: ${food.carbs100g} g</span>
      <span class="pill bad">Yağ: ${food.fat100g} g</span>
    </div>
  `;

  updatePortionPreview();
}

function updatePortionPreview() {
  if (!selectedFood) return;
  const grams = Math.max(1, Number(els.grams.value) || 0);
  const scaled = calculateScaled(selectedFood, grams);
  els.portionPreview.textContent = `${scaled.calories} kcal • ${scaled.protein} g protein • ${scaled.carbs} g karbonhidrat • ${scaled.fat} g yağ`;
}

async function searchFoods(query) {
  const q = query.trim();
  if (!q) {
    renderSearchResults([]);
    return;
  }

  els.searchResults.innerHTML = `<div class="history-notes">Aranıyor...</div>`;

  try {
    const url = `${USDA_SEARCH_URL}?api_key=${encodeURIComponent(USDA_API_KEY)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q, pageSize: 6, dataType: ["Branded", "Foundation", "SR Legacy", "Survey (FNDDS)"] }),
    });

    if (!response.ok) throw new Error(`API ${response.status}`);
    const data = await response.json();
    const foods = (data.foods || []).map(normalizeFood);
    renderSearchResults(foods.length ? foods : localSearch(q));
  } catch (err) {
    renderSearchResults(localSearch(q));
  }
}

function localSearch(query) {
  const q = query.toLowerCase();
  return localFallbackFoods
    .filter(food => food.description.toLowerCase().includes(q))
    .map(normalizeFood);
}

function renderSearchResults(results) {
  if (!results.length) {
    els.searchResults.innerHTML = `<div class="history-notes">Sonuç bulunamadı. Daha kısa bir kelime dene ya da yerel yedek veriyi kullan.</div>`;
    return;
  }

  els.searchResults.innerHTML = results.map((food, idx) => `
    <article class="result-item">
      <div class="result-top">
        <div>
          <h3>${food.name}</h3>
          <p>${food.source || "API"} • ${food.calories100g} kcal / 100g</p>
        </div>
        <button class="icon-btn" data-pick="${idx}">Seç</button>
      </div>
      <div class="small-meta">
        <span class="pill ok">P ${food.protein100g}g</span>
        <span class="pill warn">K ${food.carbs100g}g</span>
        <span class="pill bad">Y ${food.fat100g}g</span>
      </div>
    </article>
  `).join("");

  els.searchResults.querySelectorAll("button[data-pick]").forEach(btn => {
    btn.addEventListener("click", () => {
      const food = results[Number(btn.dataset.pick)];
      selectedFood = food;
      renderSelectedFood(food);
    });
  });
}

function addFoodToDay() {
  if (!selectedFood) {
    alert("Önce bir besin seç.");
    return;
  }

  const grams = Math.max(1, Number(els.grams.value) || 0);
  const scaled = calculateScaled(selectedFood, grams);
  const meal = {
    id: crypto.randomUUID?.() || Math.random().toString(36).slice(2),
    foodName: selectedFood.name,
    mealType: els.mealType.value,
    grams,
    calories: scaled.calories,
    protein: scaled.protein,
    carbs: scaled.carbs,
    fat: scaled.fat,
    source: selectedFood.source,
    addedAt: new Date().toISOString(),
  };

  const day = ensureDay(getSelectedDate());
  day.meals.unshift(meal);
  saveDays();
  renderDashboard();
}

function clearDay() {
  if (!confirm("Bu tarihteki tüm öğünler silinsin mi?")) return;
  appState[getSelectedDate()] = { meals: [] };
  saveDays();
  renderDashboard();
}

function init() {
  setSelectedDate(getSelectedDate());
  calculateTargets();
  renderSelectedFood(null);
  renderSearchResults([]);
  renderDashboard();

  els.calcBtn.addEventListener("click", calculateTargets);
  [els.gender, els.age, els.height, els.weight, els.activity, els.goal].forEach(el => {
    el.addEventListener("change", calculateTargets);
  });

  els.datePicker.addEventListener("change", () => {
    setSelectedDate(els.datePicker.value || todayISO());
    ensureDay(getSelectedDate());
    renderDashboard();
  });

  els.resetDayBtn.addEventListener("click", clearDay);
  els.searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => searchFoods(els.searchInput.value), 300);
  });
  els.clearSearchBtn.addEventListener("click", () => {
    els.searchInput.value = "";
    renderSearchResults([]);
  });
  els.grams.addEventListener("input", updatePortionPreview);
  els.addFoodBtn.addEventListener("click", addFoodToDay);
}

init();

// EDIT ONLY THIS FILE to change shop details, brands and products.
const SHOP = {
  whatsapp: "918126960755",            // WhatsApp Business number with 91
  phones: ["8126960755", "9837210856"],
  address: "Vridhi Traders, Modinagar, Uttar Pradesh",
  mapQuery: "Vridhi Traders, Modinagar, Uttar Pradesh" // or "28.83,77.57" style coordinates
};
// catalogue: put "catalogues/cera.pdf" after uploading the PDF. Leave "" until then.
const BRANDS = [
  {name:"CERA",        logo:"logos/cera.png",      catalogue:""},
  {name:"Parryware",   logo:"logos/parryware.png", catalogue:"catalogues/parryware.pdf"},
  {name:"Kohler",      logo:"logos/kohler.png",    catalogue:""},
  {name:"Supreme",     logo:"logos/supreme.png",   catalogue:""},
  {name:"Tirupati",    logo:"logos/tirupati.png",  catalogue:""},
  {name:"Orientbell",  logo:"logos/orientbell.png",catalogue:""},
  {name:"Brand 7",     logo:"logos/brand7.png",    catalogue:""},
  {name:"Brand 8",     logo:"logos/brand8.png",    catalogue:""}
];
// [category, product name, brands / details]
const PRODUCTS = [
  ["Sanitary","Wall-hung toilet","CERA, Parryware, Kohler"],
  ["Sanitary","One-piece toilet","CERA, Parryware, Kohler"],
  ["Sanitary","Wash basin","CERA, Parryware, Kohler"],
  ["Sanitary","Indian toilet pan","CERA, Parryware"],
  ["Sanitary","Floor and wall tiles","Orientbell"],
  ["Hardware","Basin tap","Chrome finish"],
  ["Hardware","Shower set","Head and arm"],
  ["Hardware","Health faucet","With hose and hook"],
  ["Hardware","Angle valve","Half inch"],
  ["Hardware","Floor drain jali","Stainless steel"],
  ["Pipe fittings","CPVC pipe","Supreme, Tirupati"],
  ["Pipe fittings","CPVC elbow and tee","Supreme, Tirupati"],
  ["Pipe fittings","PVC pipe","Supreme, Tirupati"],
  ["Pipe fittings","SWR drainage pipe","Supreme, Tirupati"],
  ["Pipe fittings","SWR bend and trap","Supreme, Tirupati"]
];
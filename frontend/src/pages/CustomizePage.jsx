import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";


import saree1 from "../assets/images/Sarees/saree1/front.jpg";
import saree2 from "../assets/images/Sarees/saree2/front.jpg";
import saree3 from "../assets/images/Sarees/saree3/front.jpg";
import saree4 from "../assets/images/Sarees/saree4/front.jpg";
import saree5 from "../assets/images/Sarees/saree5/front.jpg";
import saree6 from "../assets/images/Sarees/saree6/front.jpg";

// KURTA IMAGES
import kurta1 from "../assets/images/Kurtas/Kurta1/front.jpg";
import kurta2 from "../assets/images/Kurtas/Kurta2/front.jpg";
import kurta3 from "../assets/images/Kurtas/Kurta3/front.jpg";
import kurta4 from "../assets/images/Kurtas/Kurta4/front.jpg";
import kurta5 from "../assets/images/Kurtas/Kurta5/front.jpg";
import kurta6 from "../assets/images/Kurtas/Kurta6/front.jpg";

// KURTA SET IMAGES
import kurtaSet1_front from "../assets/images/KurtaSets/kurtaset1/front.jpg";
import kurtaSet2_front from "../assets/images/KurtaSets/kurtaset2/front.jpg";
import kurtaSet3_front from "../assets/images/KurtaSets/kurtaset3/front.jpg";
import kurtaSet4_front from "../assets/images/KurtaSets/kurtaset4/front.jpg";
import kurtaSet5_front from "../assets/images/KurtaSets/kurtaset5/front.jpg";
import kurtaSet6_front from "../assets/images/KurtaSets/kurtaset6/front.jpg";

// JEANS IMAGES
import jeans1 from "../assets/images/Jeans/jeans1/front.jpg";
import jeans2 from "../assets/images/Jeans/jeans2/front.jpg";
import jeans3 from "../assets/images/Jeans/jeans3/front.jpg";
import jeans4 from "../assets/images/Jeans/jeans4/front.jpg";
import jeans5 from "../assets/images/Jeans/jeans5/front.jpg";
import jeans6 from "../assets/images/Jeans/jeans6/front.jpg";

// T-SHIRT IMAGES
import tshirt1 from "../assets/images/Tshirts/tshirt1/front.jpg";
import tshirt2 from "../assets/images/Tshirts/tshirt2/front.jpg";
import tshirt3 from "../assets/images/Tshirts/tshirt3/front.jpg";
import tshirt4 from "../assets/images/Tshirts/tshirt4/front.jpg";
import tshirt5 from "../assets/images/Tshirts/tshirt5/front.jpg";
import tshirt6 from "../assets/images/Tshirts/tshirt6/front.jpg";

// LEHENGA IMAGES
import lehenga1 from "../assets/images/Lehengas/lehenga1/front.jpg";
import lehenga2 from "../assets/images/Lehengas/lehenga2/front.jpg";
import lehenga3 from "../assets/images/Lehengas/lehenga3/front.jpg";
import lehenga4 from "../assets/images/Lehengas/lehenga4/front.jpg";
import lehenga5 from "../assets/images/Lehengas/lehenga5/front.jpg";
import lehenga6 from "../assets/images/Lehengas/lehenga6/front.jpg";

// DRESS IMAGES
import dress1 from "../assets/images/Dresses/dress1/front.jpg";
import dress2 from "../assets/images/Dresses/dress2/front.jpg";
import dress3 from "../assets/images/Dresses/dress3/front.jpg";
import dress4 from "../assets/images/Dresses/dress4/front.jpg";
import dress5 from "../assets/images/Dresses/dress5/front.jpg";
import dress6 from "../assets/images/Dresses/dress6/front.jpg";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// --------------------------------------------------
// PRODUCT COLLECTION
// --------------------------------------------------

const PRODUCTS = [
  // SAREES
  { id: 1, name: "Red Silk Saree", category: "saree", image: saree1, price: 2500 },
  { id: 2, name: "Blue Cotton Saree", category: "saree", image: saree2, price: 1800 },
  { id: 3, name: "Green Chiffon Saree", category: "saree", image: saree3, price: 2200 },
  { id: 4, name: "Pink Designer Saree", category: "saree", image: saree4, price: 3000 },
  { id: 5, name: "Yellow Party Saree", category: "saree", image: saree5, price: 2700 },
  { id: 6, name: "Black Elegant Saree", category: "saree", image: saree6, price: 3200 },

  // KURTAS
  { id: 101, name: "Pink Embroidered Kurta", category: "kurta", image: kurta1, price: 1500 },
  { id: 102, name: "Blue Cotton Kurta", category: "kurta", image: kurta2, price: 1200 },
  { id: 103, name: "Black Designer Kurta", category: "kurta", image: kurta3, price: 1800 },
  { id: 104, name: "White Floral Kurta", category: "kurta", image: kurta4, price: 1400 },
  { id: 105, name: "Green Ethnic Kurta", category: "kurta", image: kurta5, price: 1600 },
  { id: 106, name: "Yellow Party Wear Kurta", category: "kurta", image: kurta6, price: 2000 },

  // KURTA SETS
  { id: 201, name: "Pink Embroidered Kurta Set", price: 1500, image: kurtaSet1_front, category: "kurtaset" },
  { id: 202, name: "Elegant Printed Kurta Set", price: 1800, image: kurtaSet2_front, category: "kurtaset" },
  { id: 203, name: "Traditional Cotton Kurta Set", price: 1200, image: kurtaSet3_front, category: "kurtaset" },
  { id: 204, name: "Designer Party Kurta Set", price: 2200, image: kurtaSet4_front, category: "kurtaset" },
  { id: 205, name: "Floral Anarkali Kurta Set", price: 2000, image: kurtaSet5_front, category: "kurtaset" },
  { id: 206, name: "Classic Ethnic Kurta Set", price: 1700, image: kurtaSet6_front, category: "kurtaset" },

  // JEANS
  { id: 301, name: "Classic Blue Denim Jeans", category: "jeans", image: jeans1, price: 1800 },
  { id: 302, name: "Light Blue Wide Leg Jeans", category: "jeans", image: jeans2, price: 2000 },
  { id: 303, name: "Black Slim Fit Jeans", category: "jeans", image: jeans3, price: 1900 },
  { id: 304, name: "Vintage Wash Jeans", category: "jeans", image: jeans4, price: 2200 },
  { id: 305, name: "Designer Denim Jeans", category: "jeans", image: jeans5, price: 2500 },
  { id: 306, name: "Premium Straight Fit Jeans", category: "jeans", image: jeans6, price: 2300 },

  // T-SHIRTS
  { id: 501, name: "Classic Casual T-Shirt", category: "tshirt", image: tshirt1, price: 599 },
  { id: 502, name: "Trendy Printed T-Shirt", category: "tshirt", image: tshirt2, price: 699 },
  { id: 503, name: "Everyday Comfort T-Shirt", category: "tshirt", image: tshirt3, price: 499 },
  { id: 504, name: "Premium Casual T-Shirt", category: "tshirt", image: tshirt4, price: 799 },
  { id: 505, name: "Modern Style T-Shirt", category: "tshirt", image: tshirt5, price: 649 },
  { id: 506, name: "Urban Fashion T-Shirt", category: "tshirt", image: tshirt6, price: 899 },

  // LEHENGAS
  { id: 401, name: "Royal Bridal Lehenga", category: "lehenga", image: lehenga1, price: 8999 },
  { id: 402, name: "Traditional Designer Lehenga", category: "lehenga", image: lehenga2, price: 7499 },
  { id: 403, name: "Elegant Party Wear Lehenga", category: "lehenga", image: lehenga3, price: 6999 },
  { id: 404, name: "Embroidered Lehenga", category: "lehenga", image: lehenga4, price: 7999 },
  { id: 405, name: "Festive Collection Lehenga", category: "lehenga", image: lehenga5, price: 5999 },
  { id: 406, name: "Premium Designer Lehenga", category: "lehenga", image: lehenga6, price: 9999 },

  // DRESSES
  { id: 601, name: "Elegant Party Wear Dress", category: "dress", image: dress1, price: 1999 },
  { id: 602, name: "Classic Western Dress", category: "dress", image: dress2, price: 1799 },
  { id: 603, name: "Floral Printed Dress", category: "dress", image: dress3, price: 1499 },
  { id: 604, name: "Premium Casual Dress", category: "dress", image: dress4, price: 2199 },
  { id: 605, name: "Modern Fashion Dress", category: "dress", image: dress5, price: 1899 },
  { id: 606, name: "Designer Collection Dress", category: "dress", image: dress6, price: 2499 },
];

// --------------------------------------------------
// CATEGORY-SPECIFIC CUSTOMIZATION OPTIONS
// --------------------------------------------------

const GARMENT_OPTIONS = {
  saree: {
    garmentName: "Saree",
    colors: ["Royal Blue", "Wine Red", "Emerald Green", "Pink", "Mustard Yellow", "Black", "Ivory White"],
    fabricLabel: "Saree Fabric",
    fabrics: ["Banarasi Silk", "Kanjeevaram Silk", "Chiffon", "Georgette", "Organza", "Cotton Silk"],
    workLabel: "Embroidery / Work",
    works: ["Gold Zari Embroidery", "Silver Zari Work", "Floral Embroidery", "Mirror Work", "Sequin Work", "Minimal Design"],
    regionLabel: "Saree Customization Region",
    regions: ["Whole Saree", "Saree Body", "Pallu", "Border", "Blouse"],
    description: "Preserve original pleats, pallu, border, drape, lighting, shadows and realistic fabric texture.",
  },

  kurta: {
    garmentName: "Kurta",
    colors: ["White", "Pink", "Black", "Navy Blue", "Pastel Green", "Mustard Yellow", "Maroon"],
    fabricLabel: "Kurta Fabric",
    fabrics: ["Cotton", "Rayon", "Silk", "Linen", "Georgette", "Chiffon", "Viscose"],
    workLabel: "Kurta Design / Work",
    works: ["Chikankari", "Block Print", "Floral Embroidery", "Mirror Work", "Thread Work", "Sequin Work", "Plain"],
    regionLabel: "Kurta Customization Region",
    regions: ["Whole Kurta", "Front Body", "Back", "Sleeves", "Neckline", "Collar", "Hemline"],
    description: "Preserve the original kurta shape, sleeves, neckline, stitching, folds, lighting, shadows and realistic fabric texture.",
  },

  jeans: {
    garmentName: "Jeans",
    colors: [
      "Dark Indigo", "Deep Navy", "Classic Blue", "Light Blue",
      "Ice Blue", "Sky Blue", "Washed Blue", "Vintage Blue",
      "Acid Wash", "Jet Black", "Charcoal Grey", "Stone Grey",
      "White", "Cream", "Beige", "Lavender", "Pastel Pink",
      "Burgundy", "Olive Green",
    ],
    fabricLabel: "Denim Fabric",
    fabrics: ["Classic Denim", "Stretch Denim", "Cotton Denim", "Lightweight Denim", "Premium Denim"],
    workLabel: "Jeans Design Style",
    works: [
      "Plain",
      "3D Floral Applique",
      "Realistic Rose Embroidery",
      "Pearl Embellishment",
      "Pearl Pocket Border",
      "Crystal Stone Work",
      "Diamond Rhinestone Pattern",
      "Net Fabric Panels",
      "Lace Applique",
      "Colourful Hand-Painted Art",
      "Abstract Colourful Pattern",
      "Patchwork",
      "Sequins",
      "Studs",
      "Beads",
      "Distressed",
      "Ripped",
      "Faded",
    ],
    regionLabel: "Design Placement",
    regions: [
      "Left Leg", "Right Leg", "Both Legs",
      "Front Pockets", "Back Pockets", "Waistband",
      "Knee Area", "Bottom Hem", "Side Seams", "Full Jeans",
    ],
    colorModes: ["Single Colour", "Dual Colour", "Gradient / Ombre", "Washed / Faded"],
    dualColorPlacements: [
      "Left Leg and Right Leg",
      "Upper Half and Lower Half",
      "Front Panel and Back Panel",
      "Waistband and Body",
    ],
    decorationIntensity: ["Subtle", "Moderate", "Heavy"],
    description: "Preserve the original jeans fit, waistband, belt loops, pockets, fly, stitching, seams, folds, denim texture, lighting and silhouette. Make all added decorations look physically realistic and professionally crafted.",
  },

  kurtaset: {
    garmentName: "Kurta Set",
    colors: ["Royal Blue", "Wine Red", "Emerald Green", "Blush Pink", "Mustard Yellow", "Black", "Ivory White", "Pastel Green", "Lavender"],
    fabricLabel: "Kurta Set Fabric",
    fabrics: ["Cotton", "Cotton Silk", "Rayon", "Chanderi", "Silk", "Georgette", "Chiffon", "Linen", "Viscose", "Crepe"],
    workLabel: "Embroidery / Design Work",
    works: ["Floral Embroidery", "Chikankari", "Zari Embroidery", "Mirror Work", "Thread Work", "Block Print", "Digital Print", "Sequin Work", "Gota Patti Work", "Plain"],
    regionLabel: "Kurta Set Customization Region",
    regions: ["Complete Kurta Set", "Kurta Only", "Bottom / Pants Only", "Dupatta Only", "Kurta Front", "Kurta Back", "Sleeves", "Neckline", "Kurta Hemline", "Bottom Border", "Dupatta Border"],
    description: "Preserve the original kurta set design, kurta shape, stitching, sleeves, neckline, bottom style, dupatta, folds, lighting, shadows and realistic fabric texture.",
  },

  lehenga: {
    garmentName: "Lehenga",
    colors: [
      // Pastel and soft shades
      "Pastel Pink", "Blush Pink", "Baby Pink", "Powder Blue", "Sky Blue",
      "Mint Green", "Sage Green", "Pistachio Green", "Lavender", "Lilac",
      "Peach", "Pastel Yellow", "Butter Yellow", "Ivory", "Off White",
      "Champagne", "Beige", "Dusty Rose", "Rose Gold",
      // Trending deep and dark jewel tones
      "Wine Red", "Burgundy", "Deep Maroon", "Ruby Red", "Cherry Red",
      "Black", "Jet Black", "Midnight Blue", "Navy Blue", "Royal Blue",
      "Cobalt Blue", "Teal Blue", "Bottle Green", "Emerald Green",
      "Olive Green", "Forest Green", "Plum", "Deep Purple", "Aubergine",
      "Chocolate Brown", "Coffee Brown", "Rust", "Terracotta",
      "Deep Magenta", "Rani Pink", "Fuchsia", "Charcoal Grey",
      // Traditional festive and metallic shades
      "Mustard Yellow", "Haldi Yellow", "Saffron", "Golden", "Antique Gold",
      "Copper", "Bronze", "Silver", "Rose Copper"
    ],
    colorModes: ["Single Colour", "Dual Colour", "Gradient / Ombre"],
    dualColorPlacements: [
      "Skirt and Blouse", "Skirt and Dupatta", "Blouse and Dupatta",
      "Skirt Border and Main Skirt", "Alternating Panels", "Skirt and Sleeves"
    ],
    fabricLabel: "Lehenga Fabric",
    fabrics: ["Silk", "Velvet", "Net", "Georgette", "Organza", "Satin", "Raw Silk", "Tulle"],
    workLabel: "Lehenga Embellishment / Work",
    works: [
      // Traditional embroidery techniques
      "Zari Embroidery", "Antique Gold Zari Work", "Silver Zari Work",
      "Resham Thread Embroidery", "Aari Work", "Dabka Embroidery",
      "Zardozi Embroidery", "Kashida Embroidery", "Chikankari Work",
      "Gota Patti Work", "Mirror Work", "Cutdana Embroidery",
      // Stones and premium embellishments
      "Pearl Embellishment", "Pearl Cluster Work", "Diamond / Rhinestone Work",
      "Pastel Stone Work", "Crystal Stone Work", "Swarovski-Style Crystal Work",
      "Kundan Work", "Polki-Style Stone Work", "Beadwork", "Sequin Work",
      "Metallic Thread and Sequin Work", "Scattered Crystal Highlights",
      // Floral and contemporary details
      "3D Floral Embroidery", "Realistic 3D Flower Applique",
      "Floral Embroidery with Pearls", "Rose Applique", "Botanical Vine Embroidery",
      "Peacock Motif Embroidery", "Paisley Motif Embroidery",
      "Geometric Embroidery", "Scalloped Lace Applique", "Layered Applique Work",
      "Minimal Embroidery", "Plain"
    ],
    regionLabel: "Lehenga Customization Region",
    regions: [
      "Whole Lehenga", "Full Skirt", "Skirt Panels", "Skirt Waist to Hem",
      "Skirt Border", "Double / Triple Skirt Border", "Skirt Motifs",
      "Blouse", "Blouse Front", "Blouse Back", "Blouse Neckline",
      "Blouse Sleeves", "Blouse Cuffs", "Waistband",
      "Dupatta", "Dupatta Border", "Dupatta Scattered Motifs",
      "All Borders", "Scattered All-Over Embellishment"
    ],
    decorationIntensity: ["Minimal / Delicate", "Subtle", "Moderate", "Heavy", "Bridal / Maximum Detail"],
    description: "Create a photorealistic lehenga customization. Preserve the original garment silhouette, skirt flare, blouse structure, dupatta, stitching, folds, lighting and fabric texture. Apply the selected embroidery or embellishment only to the chosen garment region. Make zari, resham, aari, zardozi, pearls, kundan, crystals, rhinestones, sequins and beads look individually and physically attached to the fabric with realistic scale, thread direction, depth, highlights and shadows. Make 3D flowers look like carefully stitched fabric appliques, not floating graphics. Keep the original garment and model unchanged; avoid clutter, distorted motifs, plastic-looking stones and changes to the garment construction."
  },

  dress: {
    garmentName: "Dress",
    colors: [
      "Black", "Jet Black", "Wine Red", "Burgundy", "Deep Maroon", "Chocolate Brown",
      "Emerald Green", "Bottle Green", "Forest Green", "Navy Blue", "Midnight Blue",
      "Royal Blue", "Plum", "Deep Purple", "Cherry Red", "Ruby Red", "Teal",
      "Blush Pink", "Pastel Pink", "Lavender", "Lilac", "Powder Blue", "Mint Green",
      "Sage Green", "Peach", "Champagne", "Ivory", "White", "Beige", "Coral",
      "Mustard Yellow", "Terracotta", "Rose Gold", "Silver"
    ],
    colorModes: ["Single Colour", "Dual Colour", "Gradient / Ombre"],
    dualColorPlacements: [
      "Bodice and Skirt", "Upper Half and Lower Half", "Sleeves and Body",
      "Waistline and Skirt", "Collar and Body", "Side Panels", "Bodice and Ruffles"
    ],
    fabricLabel: "Dress Fabric",
    fabrics: ["Satin", "Georgette", "Chiffon", "Crepe", "Organza", "Velvet", "Cotton", "Linen", "Tulle", "Net", "Silk", "Jersey"],
    workLabel: "Dress Design / Embellishment",
    works: [
      "Plain", "Floral Print", "Botanical Print", "Abstract Print", "Geometric Print",
      "Lace Applique", "Pearl Embellishment", "Sequin Work", "Crystal / Rhinestone Work",
      "Beadwork", "Thread Embroidery", "Floral Embroidery", "3D Floral Applique",
      "Ruffle Detail", "Pleated Detail", "Layered Fabric Detail", "Cutwork", "Metallic Thread Work"
    ],
    regionLabel: "Dress Customization Region",
    regions: [
      "Whole Dress", "Bodice", "Neckline", "Collar", "Sleeves", "Cuffs", "Waistline",
      "Skirt", "Hemline", "Ruffles", "Side Panels", "Back", "All Over"
    ],
    decorationIntensity: ["Minimal", "Subtle", "Moderate", "Heavy"],
    description: "Create a photorealistic dress customization. Preserve the original dress silhouette, neckline, sleeve shape, waistline, skirt length, seams, folds, stitching, lighting and fabric texture. Apply selected colours and details only to the chosen regions. Make lace, pearls, sequins, crystals, embroidery, ruffles and pleats look physically attached and realistically constructed. Keep the model, pose and background unchanged. Avoid changing the garment structure or adding unrelated accessories."
  },

  tshirt: {
    garmentName: "T-shirt",
    colors: ["White", "Black", "Red", "Blue", "Green", "Yellow", "Grey", "Lavender", "Pastel Pink", "Beige", "Navy Blue"],
    colorModes: ["Single Colour", "Dual Colour", "Gradient / Ombre"],
    dualColorPlacements: ["Body and Sleeves", "Upper Half and Lower Half", "Left Half and Right Half", "Front Graphic Panel and Body", "Collar and Body"],
    sleeveOptions: ["Half Sleeves", "Full Sleeves", "Sleeveless"],
    fitOptions: ["Regular Fit", "Crop Fit", "Oversized Fit"],
    tagOptions: ["No Tag", "Minimal Woven Label", "Streetwear Logo Tag", "Premium Brand Patch", "Embroidered Name Tag"],
    fabricLabel: "T-shirt Fabric",
    fabrics: ["Cotton", "Polyester", "Jersey", "Cotton Blend"],
    workLabel: "T-shirt Design",
    works: ["Graphic Print", "Typography", "Floral Print", "Abstract Pattern", "Embroidery", "Pearl Embellishment", "Diamond / Rhinestone Work", "Stone Work", "Sequin Work", "Plain"],
    regionLabel: "T-shirt Customization Region",
    regions: ["Whole T-shirt", "Front", "Back", "Sleeves", "Collar", "Hemline", "Pocket Area"],
    decorationIntensity: ["Subtle", "Moderate", "Heavy"],
    description: "Preserve the original T-shirt fit, neckline, sleeves, stitching, folds, lighting and fabric texture.",
  },
};

// --------------------------------------------------
// COMMON STYLES AND DECORATIONS
// --------------------------------------------------

const DESIGNS = ["🌸", "🌺", "✨", "🌼", "☸️"];
const JEWELS = ["💎", "⚪", "🔴", "📿"];

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "6px",
  marginBottom: "14px",
  border: "1px solid #ddd",
  borderRadius: "7px",
  boxSizing: "border-box",
};

// --------------------------------------------------
// CUSTOMIZE PAGE
// --------------------------------------------------

function CustomizePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  const product = PRODUCTS.find((item) => item.id === Number(id));
  const selectedOptions = product ? GARMENT_OPTIONS[product.category] : null;

  // Main customizer states
  const [activeTab, setActiveTab] = useState("designs");
  const [placedItems, setPlacedItems] = useState([]);
  const [customText, setCustomText] = useState("");
  const [backdropColor, setBackdropColor] = useState("#f5f0eb");
  const [brushColor, setBrushColor] = useState("#000000");
  const [brushSize, setBrushSize] = useState(3);
  const [isPainting, setIsPainting] = useState(false);

  // AI customization states
  const [aiColor, setAiColor] = useState(selectedOptions?.colors[0] || "Royal Blue");
  const [aiFabric, setAiFabric] = useState(selectedOptions?.fabrics[0] || "Cotton");
  const [aiWork, setAiWork] = useState(selectedOptions?.works[0] || "Plain");
  const [aiRegion, setAiRegion] = useState(selectedOptions?.regions[0] || "Whole Garment");

  const [aiColorMode, setAiColorMode] = useState("Single Colour");
  const [aiSecondaryColor, setAiSecondaryColor] = useState("Light Blue");
  const [aiColorPlacement, setAiColorPlacement] = useState("Left Leg and Right Leg");
  const [aiDecorationIntensity, setAiDecorationIntensity] = useState("Moderate");
  const [aiSleeves, setAiSleeves] = useState("Half Sleeves");
  const [aiFit, setAiFit] = useState("Regular Fit");
  const [aiTagStyle, setAiTagStyle] = useState("No Tag");

  const [aiDescription, setAiDescription] = useState(selectedOptions?.description || "");

  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [aiError, setAiError] = useState("");
  const [generatedImage, setGeneratedImage] = useState(null);

  // Update AI options whenever selected product changes
  useEffect(() => {
    if (!selectedOptions) return;

    setAiColor(selectedOptions.colors[0]);
    setAiFabric(selectedOptions.fabrics[0]);
    setAiWork(selectedOptions.works[0]);
    setAiRegion(selectedOptions.regions[0]);
    setAiDescription(selectedOptions.description);

    // Reset jeans-specific settings when changing products
    setAiColorMode("Single Colour");
    setAiSecondaryColor(selectedOptions.colors[1] || "White");
    setAiColorPlacement(selectedOptions.dualColorPlacements?.[0] || "Left Leg and Right Leg");
    setAiDecorationIntensity("Moderate");
    setAiSleeves("Half Sleeves");
    setAiFit("Regular Fit");
    setAiTagStyle("No Tag");

    setAiResult(null);
    setAiError("");
    setGeneratedImage(null);
  }, [id]);

  if (!product || !selectedOptions) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <h2>Product not found</h2>
        <button onClick={() => navigate("/saree")}>Back to Collection</button>
      </div>
    );
  }

  // --------------------------------------------------
  // ADD DESIGN, JEWELLERY OR TEXT
  // --------------------------------------------------

  const addItem = (type, content) => {
    setPlacedItems((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${Math.random()}`,
        type,
        content,
        left: 15 + (previous.length % 5) * 15,
        top: 15 + (previous.length % 5) * 12,
      },
    ]);
  };

  const removeItem = (itemId) => {
    setPlacedItems((previous) => previous.filter((item) => item.id !== itemId));
  };

  // --------------------------------------------------
  // PAINTING FUNCTIONS
  // --------------------------------------------------

  const getCoordinates = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const startDrawing = (event) => {
    if (activeTab !== "paint" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { x, y } = getCoordinates(event);

    canvas.setPointerCapture(event.pointerId);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    setIsPainting(true);
  };

  const draw = (event) => {
    if (!isPainting || activeTab !== "paint") return;
        const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getCoordinates(event);

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsPainting(false);
  };

  const clearDrawing = () => {
    const canvas = canvasRef.current;

    if (canvas) {
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // --------------------------------------------------
  // SAVE CUSTOMIZATION
  // --------------------------------------------------

  
const saveCustomization = () => {
  const customization = {
    id: `${product.id}-${Date.now()}`,
    productId: product.id,
    productName: product.name,
    category: product.category,
   productPrice: product.price,
productImage: product.image,

    backdropColor,
    placedItems,
    drawing: canvasRef.current?.toDataURL("image/png"),
    generatedImage,

    aiSettings: {
      color: aiColor,
      secondaryColor: ["jeans", "tshirt", "lehenga"].includes(product.category)
        ? aiSecondaryColor
        : null,
      colorMode: ["jeans", "tshirt", "lehenga"].includes(product.category)
        ? aiColorMode
        : null,
      colorPlacement: ["jeans", "tshirt", "lehenga"].includes(product.category)
        ? aiColorPlacement
        : null,
      decorationIntensity: ["jeans", "tshirt", "lehenga"].includes(product.category)
        ? aiDecorationIntensity
        : null,
      sleeves: product.category === "tshirt" ? aiSleeves : null,
      fit: product.category === "tshirt" ? aiFit : null,
      tagStyle: product.category === "tshirt" ? aiTagStyle : null,
      fabric: aiFabric,
      work: aiWork,
      region: aiRegion,
      description: aiDescription,
    },

    savedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(
      `customization-${product.id}`,
      JSON.stringify(customization)
    );

    alert("Your customization has been saved!");
  } catch (error) {
    alert("Unable to save customization. Browser storage may be full.");
    console.error("Save customization error:", error);
  
};


    try {
      localStorage.setItem(
        `customization-${product.id}`,
        JSON.stringify(customization)
      );

      alert("Your customization has been saved!");
    } catch {
      alert("Unable to save customization. Browser storage may be full.");
    }
  };

  // --------------------------------------------------
  // CREATE IMAGE FILE
  // --------------------------------------------------

  const getProductImageFile = async () => {
    const imageResponse = await fetch(product.image);

    if (!imageResponse.ok) {
      throw new Error("Unable to load the selected garment image.");
    }

    const imageBlob = await imageResponse.blob();

    const extension = imageBlob.type.includes("png")
      ? "png"
      : imageBlob.type.includes("webp")
      ? "webp"
      : "jpg";

    return new File(
      [imageBlob],
      `${product.category}-${product.id}.${extension}`,
      { type: imageBlob.type || "image/jpeg" }
    );
  };

  // --------------------------------------------------
  // COMMON FORM DATA BUILDER
  // --------------------------------------------------

  const createCustomizationFormData = async (confirmGeneration) => {
    const imageFile = await getProductImageFile();
    const formData = new FormData();

    formData.append("image", imageFile);
    formData.append("category", product.category);
    formData.append("color", aiColor);
    formData.append("fabric", aiFabric);
    formData.append("work_type", aiWork);
    formData.append("region", aiRegion);
    formData.append("description", aiDescription);

    // Send colour and decoration settings for supported garment categories to the backend
    formData.append(
      "color_mode",
      ["jeans", "tshirt", "lehenga", "dress"].includes(product.category) ? aiColorMode : "Single Colour"
    );
    formData.append(
      "secondary_color",
      ["jeans", "tshirt", "lehenga", "dress"].includes(product.category) ? aiSecondaryColor : ""
    );
    formData.append(
      "color_placement",
      ["jeans", "tshirt", "lehenga", "dress"].includes(product.category) ? aiColorPlacement : ""
    );
    formData.append(
      "decoration_intensity",
      ["jeans", "tshirt", "lehenga", "dress"].includes(product.category) ? aiDecorationIntensity : "Moderate"
    );

    formData.append("sleeve_style", product.category === "tshirt" ? aiSleeves : "");
    formData.append("fit_style", product.category === "tshirt" ? aiFit : "");
    formData.append("tag_style", product.category === "tshirt" ? aiTagStyle : "");

    formData.append("confirm_generation", String(confirmGeneration));

    return formData;
  };

  // --------------------------------------------------
  // PREPARE AI CUSTOMIZATION PROMPT
  // --------------------------------------------------

  const prepareAICustomization = async () => {
    try {
      setAiLoading(true);
      setAiError("");
      setAiResult(null);
      setGeneratedImage(null);

      const formData = await createCustomizationFormData(false);

      const response = await fetch(`${API_URL}/customize/generate`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "AI customization request failed.");
      }

      setAiResult(data);
    } catch (error) {
      setAiError(error.message || "Something went wrong.");
    } finally {
      setAiLoading(false);
    }
  };

  // --------------------------------------------------
  // ACTUAL AI IMAGE GENERATION
  // --------------------------------------------------

  const generateAICustomization = async () => {
    try {
      setAiLoading(true);
      setAiError("");
      setAiResult(null);
      setGeneratedImage(null);

      const formData = await createCustomizationFormData(true);

      const response = await fetch(`${API_URL}/customize/generate`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "AI image generation failed.");
      }

      if (!data.generated_image) {
        throw new Error("The AI service did not return a generated image.");
      }

      setAiResult(data);

      setGeneratedImage(
        `data:image/jpeg;base64,${data.generated_image}`
      );
    } catch (error) {
      setAiError(error.message || "Something went wrong.");
    } finally {
      setAiLoading(false);
    }
  };

  // --------------------------------------------------
  // REUSABLE SELECT COMPONENT
  // --------------------------------------------------

  const renderSelect = (label, value, setter, options) => (
    <label style={{ display: "block", fontWeight: 600 }}>
      {label}
      <select
        value={value}
        onChange={(event) => setter(event.target.value)}
        style={inputStyle}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );

  // --------------------------------------------------
  // PAGE UI
  // --------------------------------------------------

  return (
    <div
      style={{
        padding: 25,
        fontFamily: "Arial, sans-serif",
        background: "#fffafc",
        minHeight: "100vh",
      }}
    >
      <h2>Customize Your {product.name}</h2>
      <p>Product Price: ₹{product.price}</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "100px 280px minmax(300px, 1fr)",
          gap: 20,
          marginTop: 25,
          alignItems: "start",
        }}
      >
        {/* TOOLBAR */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {[
            ["designs", "🌸", "Designs"],
            ["jewels", "💎", "Jewellery"],
            ["paint", "🖌️", "Paint"],
            ["color", "🎨", "Background"],
            ["ai", "✨", "AI Customize"],
          ].map(([tab, icon, label]) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: 12,
                border: activeTab === tab ? "2px solid #db2777" : "1px solid #ddd",
                background: activeTab === tab ? "#fce7f3" : "white",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              {icon}
              <br />
              {label}
            </button>
          ))}
        </div>

        {/* OPTIONS PANEL */}

        <div
          style={{
            padding: 15,
            border: "1px solid #ddd",
            borderRadius: 8,
            background: "white",
            minWidth: 0,
          }}
        >
          {activeTab === "designs" && (
            <>
              <h3>Choose Design</h3>
              {DESIGNS.map((design, index) => (
                <button
                  key={index}
                  onClick={() => addItem("design", design)}
                  style={{ fontSize: 25, margin: 6 }}
                >
                  {design}
                </button>
              ))}
            </>
          )}

          {activeTab === "jewels" && (
            <>
              <h3>Choose Jewellery</h3>
              {JEWELS.map((jewel, index) => (
                <button
                  key={index}
                  onClick={() => addItem("jewel", jewel)}
                  style={{ fontSize: 25, margin: 6 }}
                >
                  {jewel}
                </button>
              ))}
            </>
          )}

          {activeTab === "paint" && (
            <>
              <h3>Painting Tools</h3>
              <label>Brush Colour</label>
              <input
                type="color"
                value={brushColor}
                onChange={(event) => setBrushColor(event.target.value)}
                style={inputStyle}
              />

              <label>Brush Size: {brushSize}</label>
              <input
                type="range"
                min="1"
                max="20"
                value={brushSize}
                onChange={(event) => setBrushSize(Number(event.target.value))}
                style={inputStyle}
              />

              <button onClick={clearDrawing}>Clear Drawing</button>
            </>
          )}

          {activeTab === "color" && (
            <>
              <h3>Preview Background</h3>
              <input
                type="color"
                value={backdropColor}
                onChange={(event) => setBackdropColor(event.target.value)}
                style={inputStyle}
              />
              <small>Changes the preview background only.</small>
            </>
          )}
                    {/* AI CUSTOMIZER */}

          {activeTab === "ai" && (
            <>
              <h3>✨ AI {selectedOptions.garmentName} Customizer</h3>

              <p style={{ color: "#78716c", fontSize: 13 }}>
                Customize your {selectedOptions.garmentName.toLowerCase()} with
                your preferred colour, fabric and design.
              </p>

              {renderSelect(
                "Garment Colour",
                aiColor,
                setAiColor,
                selectedOptions.colors
              )}

              {/* JEANS-SPECIFIC CUSTOMIZATION */}

              {product.category === "jeans" && (
                <div
                  style={{
                    marginTop: 15,
                    padding: 12,
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: 8,
                  }}
                >
                  <h4>👖 Denim Colour Studio</h4>

                  {renderSelect(
                    "Colour Combination",
                    aiColorMode,
                    setAiColorMode,
                    selectedOptions.colorModes
                  )}

                  {aiColorMode === "Dual Colour" && (
                    <>
                      {renderSelect(
                        "Second Denim Colour",
                        aiSecondaryColor,
                        setAiSecondaryColor,
                        selectedOptions.colors
                      )}

                      {renderSelect(
                        "Dual Colour Arrangement",
                        aiColorPlacement,
                        setAiColorPlacement,
                        selectedOptions.dualColorPlacements
                      )}
                    </>
                  )}

                  <h4>✨ Decoration Settings</h4>

                  {renderSelect(
                    "Decoration Intensity",
                    aiDecorationIntensity,
                    setAiDecorationIntensity,
                    selectedOptions.decorationIntensity
                  )}
                </div>
              )}

              {product.category === "lehenga" && (
                <div style={{ marginTop: 15, padding: 12, background: "#fdf2f8", border: "1px solid #fbcfe8", borderRadius: 8 }}>
                  <h4>✨ Lehenga Colour & Embellishment Studio</h4>
                  {renderSelect("Colour Combination", aiColorMode, setAiColorMode, selectedOptions.colorModes)}
                  {aiColorMode === "Dual Colour" && (
                    <>
                      {renderSelect("Second Colour", aiSecondaryColor, setAiSecondaryColor, selectedOptions.colors)}
                      {renderSelect("Colour Placement", aiColorPlacement, setAiColorPlacement, selectedOptions.dualColorPlacements)}
                    </>
                  )}
                  {renderSelect("Decoration Intensity", aiDecorationIntensity, setAiDecorationIntensity, selectedOptions.decorationIntensity)}
                  <p style={{ fontSize: 12, color: "#78716c" }}>
                    Choose embroidery, pearls, stones, diamonds or realistic floral work below.
                  </p>
                </div>
              )}

              {product.category === "dress" && (
                <div style={{ marginTop: 15, padding: 12, background: "#fff1f2", border: "1px solid #fecdd3", borderRadius: 8 }}>
                  <h4>👗 Dress Colour & Style Studio</h4>
                  {renderSelect("Colour Combination", aiColorMode, setAiColorMode, selectedOptions.colorModes)}
                  {aiColorMode === "Dual Colour" && (
                    <>
                      {renderSelect("Second Colour", aiSecondaryColor, setAiSecondaryColor, selectedOptions.colors)}
                      {renderSelect("Colour Placement", aiColorPlacement, setAiColorPlacement, selectedOptions.dualColorPlacements)}
                    </>
                  )}
                  {renderSelect("Decoration Intensity", aiDecorationIntensity, setAiDecorationIntensity, selectedOptions.decorationIntensity)}
                  <p style={{ fontSize: 12, color: "#78716c" }}>
                    Choose neckline, sleeves, waistline, ruffles, lace, pearls, sequins or floral details using the options below.
                  </p>
                </div>
              )}

              {product.category === "tshirt" && (
                <div style={{ marginTop: 15, padding: 12, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8 }}>
                  <h4>👕 T-shirt Shape & Style</h4>
                  {renderSelect("Colour Combination", aiColorMode, setAiColorMode, selectedOptions.colorModes)}
                  {aiColorMode === "Dual Colour" && (
                    <>
                      {renderSelect("Second Colour", aiSecondaryColor, setAiSecondaryColor, selectedOptions.colors)}
                      {renderSelect("Colour Placement", aiColorPlacement, setAiColorPlacement, selectedOptions.dualColorPlacements)}
                    </>
                  )}
                  {renderSelect("Sleeve Style", aiSleeves, setAiSleeves, selectedOptions.sleeveOptions)}
                  {renderSelect("T-shirt Fit", aiFit, setAiFit, selectedOptions.fitOptions)}
                  {renderSelect("Design Tag Style", aiTagStyle, setAiTagStyle, selectedOptions.tagOptions)}
                  {renderSelect("Decoration Intensity", aiDecorationIntensity, setAiDecorationIntensity, selectedOptions.decorationIntensity)}
                </div>
              )}

              {renderSelect(
                selectedOptions.fabricLabel,
                aiFabric,
                setAiFabric,
                selectedOptions.fabrics
              )}

              {renderSelect(
                selectedOptions.workLabel,
                aiWork,
                setAiWork,
                selectedOptions.works
              )}

              {renderSelect(
                selectedOptions.regionLabel,
                aiRegion,
                setAiRegion,
                selectedOptions.regions
              )}

              <label>
                Additional Instructions
                <textarea
                  value={aiDescription}
                  onChange={(event) => setAiDescription(event.target.value)}
                  rows={4}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                  }}
                />
              </label>

              <button
                onClick={prepareAICustomization}
                disabled={aiLoading}
                style={{
                  width: "100%",
                  padding: 13,
                  marginTop: 10,
                  background: "#db2777",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  cursor: aiLoading ? "wait" : "pointer",
                  fontWeight: "bold",
                }}
              >
                {aiLoading ? "Preparing AI Preview..." : "✨ Prepare AI Preview"}
              </button>

              {aiError && (
                <p style={{ color: "red" }} role="alert">
                  {aiError}
                </p>
              )}

              {aiResult && (
                <div
                  style={{
                    marginTop: 15,
                    padding: 12,
                    background: "#f0fdf4",
                    borderRadius: 8,
                    overflowWrap: "anywhere",
                  }}
                >
                  <h4>AI Prompt Prepared Successfully!</h4>
                  <p>{aiResult.message}</p>

                  <p>
                    <strong>Garment:</strong> {selectedOptions.garmentName}
                  </p>

                  <p>
                    <strong>Model:</strong> {aiResult.model}
                  </p>

                  <p>
                    <strong>Mode:</strong> {aiResult.mode}
                  </p>

                  <p>{aiResult.customization_prompt}</p>

                  {aiResult.mode === "preview_only" && (
                    <button
                      onClick={generateAICustomization}
                      disabled={aiLoading}
                      style={{
                        width: "100%",
                        padding: 13,
                        marginTop: 12,
                        background: "#7c3aed",
                        color: "white",
                        border: "none",
                        borderRadius: 8,
                        cursor: aiLoading ? "wait" : "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      {aiLoading
                        ? "Generating..."
                        : `✨ Generate AI ${selectedOptions.garmentName}`}
                    </button>
                  )}

                  {aiResult.mode === "generated" && (
                    <p style={{ color: "green", fontWeight: "bold" }}>
                      AI {selectedOptions.garmentName.toLowerCase()} generated
                      successfully!
                    </p>
                  )}

                  <small>
                    {aiResult.mode === "generated"
                      ? "Your AI-generated image is ready."
                      : "No AI image has been generated yet."}
                  </small>
                </div>
              )}
            </>
          )}

          <hr style={{ margin: "20px 0" }} />

          {/* CUSTOM TEXT */}

          <h3>Add Custom Text</h3>
          <input
            value={customText}
            onChange={(event) => setCustomText(event.target.value)}
            placeholder="Enter your text"
            style={inputStyle}
          />

          <button
            onClick={() => {
              if (!customText.trim()) return;
              addItem("text", customText.trim());
              setCustomText("");
            }}
          >
            Add Text
          </button>

          {/* PLACED ELEMENTS */}

          <h3>Placed Elements</h3>

          {placedItems.map((item) => (
            <div key={item.id} style={{ marginBottom: 8 }}>
              {item.content}{" "}
              <button onClick={() => removeItem(item.id)}>Remove</button>
            </div>
          ))}
        </div>

        {/* PRODUCT PREVIEW */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            minWidth: 0,
          }}
        >
          <h3>Live Preview</h3>

          <div
            style={{
              width: "min(100%, 430px)",
              height: 540,
              position: "relative",
              background: backdropColor,
              overflow: "hidden",
              border: "1px solid #ddd",
              borderRadius: 10,
            }}
          >
            <img
              src={generatedImage || product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                position: "absolute",
                inset: 0,
              }}
            />

            <canvas
              ref={canvasRef}
              width={430}
              height={540}
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                zIndex: 2,
                touchAction: "none",
                pointerEvents: activeTab === "paint" ? "auto" : "none",
              }}
            />

            {placedItems.map((item) => (
              <div
                key={item.id}
                style={{
                  position: "absolute",
                  left: `${item.left}%`,
                  top: `${item.top}%`,
                  zIndex: 3,
                  fontSize: item.type === "text" ? 18 : 30,
                  fontWeight: "bold",
                  pointerEvents: "none",
                  maxWidth: "45%",
                  overflowWrap: "anywhere",
                }}
              >
                {item.content}
              </div>
            ))}
          </div>

          <button
            onClick={saveCustomization}
            style={{
              marginTop: 20,
              padding: "12px 25px",
              background: "#db2777",
              color: "white",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Save Customization
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomizePage;
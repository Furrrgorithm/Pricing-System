(function () {
  "use strict";

  var STORAGE_KEY = "tinys_cake_pricing_v1";

  var DEFAULT_INGREDIENTS = [
    { id: "flour", name: "Flour", pricePerUnit: 65, baseUnit: "kg", cupGrams: 125, tspGrams: 3 },
    { id: "white_sugar", name: "White Sugar", pricePerUnit: 85, baseUnit: "kg", cupGrams: 200, tspGrams: 4.2 },
    { id: "baking_soda", name: "Baking Soda", pricePerUnit: 140, baseUnit: "kg", cupGrams: 220, tspGrams: 4.6 },
    { id: "salt", name: "Salt", pricePerUnit: 35, baseUnit: "kg", cupGrams: 280, tspGrams: 6 },
    { id: "baking_powder", name: "Baking Powder", pricePerUnit: 180, baseUnit: "kg", cupGrams: 192, tspGrams: 4 },
    { id: "brown_sugar", name: "Brown Sugar", pricePerUnit: 80, baseUnit: "kg", cupGrams: 210, tspGrams: 4.4 },
    { id: "cocoa_powder", name: "Cocoa Powder", pricePerUnit: 420, baseUnit: "kg", cupGrams: 100, tspGrams: 2.2 },
    { id: "butter", name: "Butter", pricePerUnit: 380, baseUnit: "kg", cupGrams: 227, tspGrams: 4.7 },
    { id: "eggs", name: "Eggs", pricePerUnit: 9.5, baseUnit: "pc", cupGrams: 0, tspGrams: 0 },
    { id: "chocolate_chips", name: "Chocolate Chips", pricePerUnit: 460, baseUnit: "kg", cupGrams: 175, tspGrams: 3.6 },
    { id: "condensed_milk", name: "Condensed Milk", pricePerUnit: 240, baseUnit: "L", cupGrams: 240, tspGrams: 5 },
    { id: "evaporated_milk", name: "Evaporated Milk", pricePerUnit: 160, baseUnit: "L", cupGrams: 240, tspGrams: 5 },
    { id: "fresh_milk", name: "Fresh Milk", pricePerUnit: 110, baseUnit: "L", cupGrams: 240, tspGrams: 5 },
    { id: "powdered_sugar", name: "Powdered Sugar", pricePerUnit: 150, baseUnit: "kg", cupGrams: 120, tspGrams: 2.5 },
    { id: "vanilla", name: "Vanilla Extract", pricePerUnit: 520, baseUnit: "L", cupGrams: 240, tspGrams: 5 }
  ];

  var DEFAULT_RECIPES = [
    {
      id: "recipe-crinkles",
      name: "Chocolate Crinkles",
      yieldLabel: "24 pcs batch",
      artKey: "crinkles",
      hours: 1.5,
      items: [
        { ingredientId: "flour", amount: 1, unit: "cups" },
        { ingredientId: "cocoa_powder", amount: 0.5, unit: "cups" },
        { ingredientId: "white_sugar", amount: 1, unit: "cups" },
        { ingredientId: "baking_powder", amount: 1, unit: "tsp" },
        { ingredientId: "salt", amount: 0.25, unit: "tsp" },
        { ingredientId: "butter", amount: 0.25, unit: "cups" },
        { ingredientId: "eggs", amount: 2, unit: "pc" },
        { ingredientId: "powdered_sugar", amount: 0.5, unit: "cups" }
      ]
    },
    {
      id: "recipe-cookies",
      name: "Chocolate Chip Cookies",
      yieldLabel: "18 pcs batch",
      artKey: "cookies",
      hours: 1.5,
      items: [
        { ingredientId: "flour", amount: 1.5, unit: "cups" },
        { ingredientId: "baking_soda", amount: 0.5, unit: "tsp" },
        { ingredientId: "salt", amount: 0.5, unit: "tsp" },
        { ingredientId: "butter", amount: 0.5, unit: "cups" },
        { ingredientId: "brown_sugar", amount: 0.75, unit: "cups" },
        { ingredientId: "white_sugar", amount: 0.25, unit: "cups" },
        { ingredientId: "eggs", amount: 1, unit: "pc" },
        { ingredientId: "chocolate_chips", amount: 1, unit: "cups" }
      ]
    },
    {
      id: "recipe-cupcakes",
      name: "Customized Celebration Cupcakes",
      yieldLabel: "12 pcs / 8-inch base",
      artKey: "cupcakes",
      hours: 3,
      items: [
        { ingredientId: "flour", amount: 2, unit: "cups" },
        { ingredientId: "white_sugar", amount: 1.5, unit: "cups" },
        { ingredientId: "baking_powder", amount: 1.5, unit: "tsp" },
        { ingredientId: "baking_soda", amount: 0.5, unit: "tsp" },
        { ingredientId: "salt", amount: 0.5, unit: "tsp" },
        { ingredientId: "butter", amount: 0.5, unit: "cups" },
        { ingredientId: "eggs", amount: 3, unit: "pc" },
        { ingredientId: "fresh_milk", amount: 1, unit: "cups" },
        { ingredientId: "vanilla", amount: 1, unit: "tsp" }
      ]
    },
    {
      id: "recipe-flan",
      name: "Classic Leche Flan",
      yieldLabel: "2 llanera molds",
      artKey: "flan",
      hours: 1,
      items: [
        { ingredientId: "eggs", amount: 10, unit: "pc" },
        { ingredientId: "condensed_milk", amount: 1.5, unit: "cups" },
        { ingredientId: "evaporated_milk", amount: 1.5, unit: "cups" },
        { ingredientId: "white_sugar", amount: 0.75, unit: "cups" },
        { ingredientId: "vanilla", amount: 1, unit: "tsp" }
      ]
    }
  ];

  var DEFAULT_HISTORY = [
    {
      id: "ord-2026-1227",
      dateLabel: "December 27, 2026",
      orderName: "Customized 8-inch Chocolate Celebration Cake",
      customerNote: "Birthday order · Brgy. Gregoria de Jesus",
      hours: 3,
      laborRate: 120,
      marginPercent: 30,
      ingredientCost: 231.93,
      laborCost: 360,
      baseCost: 591.93,
      sellingPrice: 769.51,
      items: [
        { name: "Flour", qtyLabel: "2 cups", unitBasis: "₱65.00 / kg", cost: 16.25 },
        { name: "White Sugar", qtyLabel: "1 1/2 cups", unitBasis: "₱85.00 / kg", cost: 25.5 },
        { name: "Cocoa Powder", qtyLabel: "1/2 cup", unitBasis: "₱420.00 / kg", cost: 21.0 },
        { name: "Butter", qtyLabel: "1/2 cup", unitBasis: "₱380.00 / kg", cost: 43.13 },
        { name: "Eggs", qtyLabel: "4 pc", unitBasis: "₱9.50 / pc", cost: 38.0 },
        { name: "Chocolate Chips", qtyLabel: "1 cup", unitBasis: "₱460.00 / kg", cost: 80.5 },
        { name: "Baking Powder & Salt", qtyLabel: "2 tsp", unitBasis: "Master list", cost: 7.55 }
      ]
    },
    {
      id: "ord-2026-1224",
      dateLabel: "December 24, 2026",
      orderName: "Holiday Chocolate Crinkles (2 Batches)",
      customerNote: "Christmas Eve family platter · 48 pcs",
      hours: 2.5,
      laborRate: 120,
      marginPercent: 30,
      ingredientCost: 196.4,
      laborCost: 300,
      baseCost: 496.4,
      sellingPrice: 645.32,
      items: [
        { name: "Flour", qtyLabel: "2 cups", unitBasis: "₱65.00 / kg", cost: 16.25 },
        { name: "Cocoa Powder", qtyLabel: "1 cup", unitBasis: "₱420.00 / kg", cost: 42.0 },
        { name: "White Sugar", qtyLabel: "2 cups", unitBasis: "₱85.00 / kg", cost: 34.0 },
        { name: "Butter", qtyLabel: "1/2 cup", unitBasis: "₱380.00 / kg", cost: 43.13 },
        { name: "Eggs", qtyLabel: "4 pc", unitBasis: "₱9.50 / pc", cost: 38.0 },
        { name: "Powdered Sugar", qtyLabel: "1 cup", unitBasis: "₱150.00 / kg", cost: 23.02 }
      ]
    },
    {
      id: "ord-2026-1116",
      dateLabel: "November 16, 2026",
      orderName: "Classic Leche Flan Trio",
      customerNote: "3 llaneras · Walk-in order",
      hours: 1.5,
      laborRate: 120,
      marginPercent: 30,
      ingredientCost: 266.75,
      laborCost: 180,
      baseCost: 446.75,
      sellingPrice: 580.78,
      items: [
        { name: "Eggs", qtyLabel: "15 pc", unitBasis: "₱9.50 / pc", cost: 142.5 },
        { name: "Condensed Milk", qtyLabel: "2 cups", unitBasis: "₱240.00 / L", cost: 115.2 },
        { name: "White Sugar", qtyLabel: "1 cup", unitBasis: "₱85.00 / kg", cost: 17.0 }
      ]
    },
    {
      id: "ord-2026-1002",
      dateLabel: "October 02, 2026",
      orderName: "Assorted Cupcakes Box of 12",
      customerNote: "Chocolate & Vanilla swirl · Online inquiry",
      hours: 3,
      laborRate: 120,
      marginPercent: 30,
      ingredientCost: 158.9,
      laborCost: 360,
      baseCost: 518.9,
      sellingPrice: 674.57,
      items: [
        { name: "Flour", qtyLabel: "2 cups", unitBasis: "₱65.00 / kg", cost: 16.25 },
        { name: "White Sugar", qtyLabel: "1 1/2 cups", unitBasis: "₱85.00 / kg", cost: 25.5 },
        { name: "Butter", qtyLabel: "1/2 cup", unitBasis: "₱380.00 / kg", cost: 43.13 },
        { name: "Eggs", qtyLabel: "3 pc", unitBasis: "₱9.50 / pc", cost: 28.5 },
        { name: "Fresh Milk", qtyLabel: "1 cup", unitBasis: "₱110.00 / L", cost: 26.4 },
        { name: "Baking Powder & Vanilla", qtyLabel: "2 1/2 tsp", unitBasis: "Master list", cost: 19.12 }
      ]
    },
    {
      id: "ord-2026-0720",
      dateLabel: "July 20, 2026",
      orderName: "Chocolate Chip Cookies Jar",
      customerNote: "24 pcs crisp-chewy batch",
      hours: 1.5,
      laborRate: 120,
      marginPercent: 30,
      ingredientCost: 174.2,
      laborCost: 180,
      baseCost: 354.2,
      sellingPrice: 460.46,
      items: [
        { name: "Flour", qtyLabel: "2 cups", unitBasis: "₱65.00 / kg", cost: 16.25 },
        { name: "Butter", qtyLabel: "1/2 cup", unitBasis: "₱380.00 / kg", cost: 43.13 },
        { name: "Brown Sugar", qtyLabel: "1 cup", unitBasis: "₱80.00 / kg", cost: 16.8 },
        { name: "Chocolate Chips", qtyLabel: "1 cup", unitBasis: "₱460.00 / kg", cost: 80.5 },
        { name: "Eggs & Baking Soda", qtyLabel: "1 pc + 1 tsp", unitBasis: "Master list", cost: 17.52 }
      ]
    },
    {
      id: "ord-2026-0711",
      dateLabel: "July 11, 2026",
      orderName: "Minimalist Vanilla Dedication Cake",
      customerNote: "7-inch round custom message",
      hours: 2.5,
      laborRate: 120,
      marginPercent: 35,
      ingredientCost: 184.5,
      laborCost: 300,
      baseCost: 484.5,
      sellingPrice: 654.08,
      items: [
        { name: "Flour", qtyLabel: "1/4 kg", unitBasis: "₱65.00 / kg", cost: 16.25 },
        { name: "White Sugar", qtyLabel: "1/2 kg", unitBasis: "₱85.00 / kg", cost: 42.5 },
        { name: "Butter", qtyLabel: "1 cup", unitBasis: "₱380.00 / kg", cost: 86.26 },
        { name: "Eggs", qtyLabel: "4 pc", unitBasis: "₱9.50 / pc", cost: 38.0 }
      ]
    },
    {
      id: "ord-2026-0318",
      dateLabel: "March 18, 2026",
      orderName: "Crinkles & Cookies Combo Box",
      customerNote: "12 Crinkles + 12 Choc Chip Cookies",
      hours: 2,
      laborRate: 120,
      marginPercent: 30,
      ingredientCost: 192.35,
      laborCost: 240,
      baseCost: 432.35,
      sellingPrice: 562.06,
      items: [
        { name: "Flour", qtyLabel: "2 cups", unitBasis: "₱65.00 / kg", cost: 16.25 },
        { name: "Cocoa Powder", qtyLabel: "1/2 cup", unitBasis: "₱420.00 / kg", cost: 21.0 },
        { name: "Chocolate Chips", qtyLabel: "1 cup", unitBasis: "₱460.00 / kg", cost: 80.5 },
        { name: "Butter & Eggs", qtyLabel: "1/2 cup + 2 pc", unitBasis: "Master list", cost: 62.13 }
      ]
    },
    {
      id: "ord-2026-0309",
      dateLabel: "March 09, 2026",
      orderName: "Single-Tier Buttercream Cake",
      customerNote: "Early shop pricing record · GMA, Cavite",
      hours: 2,
      laborRate: 120,
      marginPercent: 30,
      ingredientCost: 149.8,
      laborCost: 240,
      baseCost: 389.8,
      sellingPrice: 506.74,
      items: [
        { name: "Flour", qtyLabel: "2 cups", unitBasis: "₱65.00 / kg", cost: 16.25 },
        { name: "White Sugar", qtyLabel: "1 1/2 cups", unitBasis: "₱85.00 / kg", cost: 25.5 },
        { name: "Butter", qtyLabel: "3/4 cup", unitBasis: "₱380.00 / kg", cost: 64.7 },
        { name: "Eggs", qtyLabel: "3 pc", unitBasis: "₱9.50 / pc", cost: 28.5 }
      ]
    }
  ];

  // Default 5 ingredient rows shown on Cake Pricing (matches PDF Page 3)
  var DEFAULT_PRICING_ROWS = [
    { ingredientId: "flour", amount: 1.5, unit: "cups" },
    { ingredientId: "white_sugar", amount: 1, unit: "cups" },
    { ingredientId: "baking_soda", amount: 0.5, unit: "tsp" },
    { ingredientId: "salt", amount: 0.5, unit: "tsp" },
    { ingredientId: "baking_powder", amount: 1, unit: "tsp" }
  ];

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.ingredients) && Array.isArray(parsed.recipes) && Array.isArray(parsed.history)) {
          return parsed;
        }
      }
    } catch (err) {
      // Ignore storage read errors in restricted offline modes
    }
    return {
      laborRate: 120,
      defaultMargin: 30,
      ingredients: JSON.parse(JSON.stringify(DEFAULT_INGREDIENTS)),
      recipes: JSON.parse(JSON.stringify(DEFAULT_RECIPES)),
      history: JSON.parse(JSON.stringify(DEFAULT_HISTORY))
    };
  }

  var state = loadState();
  var useMysqlApi = false;
  var activeView = "recipes";
  var pricingRows = JSON.parse(JSON.stringify(DEFAULT_PRICING_ROWS));
  var pricingHours = 2;
  var openDropdownKey = null;
  var expandedHistoryId = state.history.length ? state.history[0].id : null;
  var activeModalRecipeId = null;
  var lastComputation = null;
  var toastTimer = null;

  function apiRequest(endpoint, method, payload) {
    return fetch("./api/" + endpoint, {
      method: method || "GET",
      headers: payload ? { "Content-Type": "application/json" } : {},
      body: payload ? JSON.stringify(payload) : undefined
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        try {
          data = JSON.parse(txt);
        } catch (err) {
          throw new Error("Non-JSON response");
        }
        if (!res.ok) {
          throw new Error((data && data.error) || "Request failed");
        }
        return data;
      });
    });
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function formatPeso(num) {
    return "₱" + Number(num || 0).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function formatFraction(val) {
    var num = Number(val);
    if (!num) return "0";
    var whole = Math.floor(num);
    var frac = Math.round((num - whole) * 100) / 100;
    var fracStr = "";
    if (Math.abs(frac - 0.25) < 0.02) fracStr = "1/4";
    else if (Math.abs(frac - 0.5) < 0.02) fracStr = "1/2";
    else if (Math.abs(frac - 0.75) < 0.02) fracStr = "3/4";
    else if (Math.abs(frac - 0.33) < 0.02) fracStr = "1/3";
    else if (frac > 0.01) return String(Math.round(num * 100) / 100);

    if (whole > 0 && fracStr) return whole + " " + fracStr;
    if (fracStr) return fracStr;
    return String(whole);
  }

  function getIngredientById(id) {
    for (var i = 0; i < state.ingredients.length; i++) {
      if (state.ingredients[i].id === id) return state.ingredients[i];
    }
    return null;
  }

  // Converts any recipe/calculator measurement (cups, tsp, tbsp, kg, g, L, mL, pc, pack) into cost
  function computeIngredientLineCost(ingredient, amount, unit) {
    var qty = Number(amount) || 0;
    if (!ingredient || qty <= 0) return 0;

    var baseUnit = ingredient.baseUnit || "kg";
    var price = Number(ingredient.pricePerUnit) || 0;

    if (unit === baseUnit) {
      return qty * price;
    }

    if (baseUnit === "kg") {
      if (unit === "g") return (qty / 1000) * price;
      if (unit === "cups") return ((qty * (ingredient.cupGrams || 150)) / 1000) * price;
      if (unit === "tbsp") return ((qty * ((ingredient.tspGrams || 5) * 3)) / 1000) * price;
      if (unit === "tsp") return ((qty * (ingredient.tspGrams || 5)) / 1000) * price;
      if (unit === "L") return qty * price;
      if (unit === "mL") return (qty / 1000) * price;
    }

    if (baseUnit === "L") {
      if (unit === "mL") return (qty / 1000) * price;
      if (unit === "cups") return ((qty * 240) / 1000) * price;
      if (unit === "tbsp") return ((qty * 15) / 1000) * price;
      if (unit === "tsp") return ((qty * 5) / 1000) * price;
    }

    if (baseUnit === "pc" || baseUnit === "pack") {
      return qty * price;
    }

    return qty * price;
  }

  function getDefaultUnitForIngredient(ing) {
    if (!ing) return "cups";
    if (ing.baseUnit === "pc" || ing.baseUnit === "pack") return ing.baseUnit;
    if (ing.id === "baking_soda" || ing.id === "baking_powder" || ing.id === "salt" || ing.id === "vanilla") {
      return "tsp";
    }
    return "cups";
  }

  function getPresetOptionsForRow(ing, currentUnit) {
    if (currentUnit === "tsp" || currentUnit === "tbsp") {
      return [
        { amount: 0, unit: currentUnit, label: "0" },
        { amount: 0.25, unit: currentUnit, label: "1/4 " + currentUnit },
        { amount: 0.5, unit: currentUnit, label: "1/2 " + currentUnit },
        { amount: 1, unit: currentUnit, label: "1 " + currentUnit },
        { amount: 1.5, unit: currentUnit, label: "1 1/2 " + currentUnit },
        { amount: 2, unit: currentUnit, label: "2 " + currentUnit }
      ];
    }
    if (ing && ing.baseUnit === "pc") {
      return [
        { amount: 0, unit: "pc", label: "0 pc" },
        { amount: 1, unit: "pc", label: "1 pc" },
        { amount: 2, unit: "pc", label: "2 pc" },
        { amount: 3, unit: "pc", label: "3 pc" },
        { amount: 4, unit: "pc", label: "4 pc" },
        { amount: 6, unit: "pc", label: "6 pc" }
      ];
    }
    if (currentUnit === "kg") {
      return [
        { amount: 0, unit: "kg", label: "0 kg" },
        { amount: 0.25, unit: "kg", label: "1/4 kg" },
        { amount: 0.5, unit: "kg", label: "1/2 kg" },
        { amount: 0.75, unit: "kg", label: "3/4 kg" },
        { amount: 1, unit: "kg", label: "1 kg" },
        { amount: 1.5, unit: "kg", label: "1 1/2 kg" }
      ];
    }
    return [
      { amount: 0, unit: currentUnit, label: "0" },
      { amount: 0.25, unit: currentUnit, label: "1/4 " + currentUnit },
      { amount: 0.5, unit: currentUnit, label: "1/2 " + currentUnit },
      { amount: 1, unit: currentUnit, label: "1 " + currentUnit },
      { amount: 1.5, unit: currentUnit, label: "1 1/2 " + currentUnit },
      { amount: 2, unit: currentUnit, label: "2 " + currentUnit }
    ];
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  // Rich offline vector dessert illustrations matching the 4 cards in Page 1/2
  function renderRecipeArtworkSVG(artKey) {
    if (artKey === "crinkles") {
      return (
        '<svg viewBox="0 0 320 180" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#DDE4EE"/>' +
        '<ellipse cx="160" cy="148" rx="115" ry="22" fill="#F8F8F6"/>' +
        '<ellipse cx="160" cy="144" rx="108" ry="18" fill="#FFFFFF" stroke="#D8DDE6" stroke-width="2"/>' +
        '<g transform="translate(88,82)">' +
        '<ellipse cx="26" cy="24" rx="34" ry="22" fill="#3C251E"/>' +
        '<path d="M2 16 Q18 2 48 14 Q56 26 42 36 Q18 42 2 28 Z" fill="#FDFBF7" opacity="0.92"/>' +
        '<path d="M12 10 L22 24 L10 34 M28 8 L30 22 L42 30" stroke="#3C251E" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
        '</g>' +
        '<g transform="translate(132,58)">' +
        '<ellipse cx="32" cy="26" rx="38" ry="24" fill="#2E1B16"/>' +
        '<path d="M6 18 Q26 2 58 16 Q66 30 50 40 Q22 44 6 30 Z" fill="#FFFFFF" opacity="0.94"/>' +
        '<path d="M18 11 L28 24 L18 37 M38 9 L36 25 L48 33 M26 19 L44 18" stroke="#2E1B16" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '</g>' +
        '<g transform="translate(178,94)">' +
        '<ellipse cx="30" cy="22" rx="34" ry="20" fill="#3B231C"/>' +
        '<path d="M4 15 Q22 3 54 14 Q60 25 46 34 Q20 38 4 26 Z" fill="#FAF7F2" opacity="0.9"/>' +
        '<path d="M14 12 L25 22 L15 31 M34 10 L35 23 L46 28" stroke="#3B231C" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '</g>' +
        "</svg>"
      );
    }

    if (artKey === "cookies") {
      return (
        '<svg viewBox="0 0 320 180" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#EFEAE1"/>' +
        '<polygon points="36,148 165,98 282,132 152,175" fill="#D9CCB9"/>' +
        '<polygon points="36,148 152,175 152,180 36,162" fill="#C4B59E"/>' +
        '<g transform="translate(66,76)">' +
        '<ellipse cx="44" cy="36" rx="44" ry="25" fill="#B97B45" stroke="#8F592A" stroke-width="2"/>' +
        '<ellipse cx="44" cy="33" rx="40" ry="21" fill="#CE8F55"/>' +
        '<circle cx="24" cy="28" r="5" fill="#3B2316"/>' +
        '<circle cx="44" cy="22" r="5.5" fill="#3B2316"/>' +
        '<circle cx="62" cy="32" r="5" fill="#3B2316"/>' +
        '<circle cx="38" cy="40" r="4.5" fill="#3B2316"/>' +
        '<circle cx="54" cy="42" r="4" fill="#3B2316"/>' +
        '</g>' +
        '<g transform="translate(124,44)">' +
        '<ellipse cx="46" cy="36" rx="45" ry="25" fill="#B6763E" stroke="#8A5427" stroke-width="2"/>' +
        '<ellipse cx="46" cy="33" rx="41" ry="21" fill="#D4955A"/>' +
        '<circle cx="28" cy="27" r="5" fill="#3B2316"/>' +
        '<circle cx="49" cy="21" r="5.5" fill="#3B2316"/>' +
        '<circle cx="66" cy="30" r="5" fill="#3B2316"/>' +
        '<circle cx="41" cy="39" r="5" fill="#3B2316"/>' +
        '<circle cx="59" cy="41" r="4.5" fill="#3B2316"/>' +
        '</g>' +
        '<g transform="translate(178,76)">' +
        '<ellipse cx="42" cy="34" rx="42" ry="23" fill="#B2743D" stroke="#875225" stroke-width="2"/>' +
        '<ellipse cx="42" cy="31" rx="38" ry="19" fill="#CA8B50"/>' +
        '<circle cx="24" cy="27" r="4.8" fill="#3B2316"/>' +
        '<circle cx="44" cy="22" r="5" fill="#3B2316"/>' +
        '<circle cx="60" cy="31" r="4.8" fill="#3B2316"/>' +
        '<circle cx="38" cy="38" r="4.5" fill="#3B2316"/>' +
        '</g>' +
        "</svg>"
      );
    }

    if (artKey === "cupcakes") {
      return (
        '<svg viewBox="0 0 320 180" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#D5B895"/>' +
        '<rect x="0" y="130" width="320" height="50" fill="#B38457"/>' +
        '<g transform="translate(42,56)">' +
        '<path d="M12 46 L18 76 L54 76 L60 46 Z" fill="#F2E9DC" stroke="#D3C4AF" stroke-width="1.5"/>' +
        '<path d="M8 46 C8 28, 22 20, 36 12 C50 20, 64 28, 64 46 Z" fill="#FFF7DF"/>' +
        '<path d="M14 38 C24 30, 48 30, 58 38" fill="none" stroke="#F0DFB3" stroke-width="3" stroke-linecap="round"/>' +
        '</g>' +
        '<g transform="translate(122,42)">' +
        '<path d="M14 54 L22 92 L66 92 L74 54 Z" fill="#46281F"/>' +
        '<path d="M10 54 C10 34, 26 24, 44 12 C62 24, 78 34, 78 54 Z" fill="#4E2B20"/>' +
        '<path d="M18 44 C30 34, 58 34, 70 44" fill="none" stroke="#6B3E30" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="44" cy="18" r="4" fill="#F4C77B"/>' +
        '</g>' +
        '<g transform="translate(206,54)">' +
        '<path d="M12 48 L18 80 L56 80 L62 48 Z" fill="#3F241C"/>' +
        '<path d="M8 48 C8 30, 22 22, 37 12 C52 22, 66 30, 66 48 Z" fill="#FFF8E8"/>' +
        '<circle cx="37" cy="24" r="3.5" fill="#C93B2B"/>' +
        '</g>' +
        "</svg>"
      );
    }

    if (artKey === "flan") {
      return (
        '<svg viewBox="0 0 320 180" aria-hidden="true">' +
        '<rect width="320" height="180" fill="#ECE6DC"/>' +
        '<ellipse cx="160" cy="126" rx="112" ry="38" fill="#F8F7F4" stroke="#DCD6CC" stroke-width="2"/>' +
        '<ellipse cx="160" cy="122" rx="88" ry="27" fill="#C75B12" opacity="0.9"/>' +
        '<path d="M88 112 L100 66 C100 54, 220 54, 220 66 L232 112 C232 132, 88 132, 88 112 Z" fill="#F9C74F"/>' +
        '<ellipse cx="160" cy="66" rx="60" ry="18" fill="#9E3B08"/>' +
        '<ellipse cx="152" cy="64" rx="46" ry="11" fill="#BA4A0C" opacity="0.7"/>' +
        '<path d="M196 42 L254 14 L264 26 L208 54 Z" fill="#C8CDD4"/>' +
        '<ellipse cx="195" cy="54" rx="22" ry="11" transform="rotate(-22 195 54)" fill="#DFE3E8" stroke="#AEB5BF" stroke-width="1.5"/>' +
        "</svg>"
      );
    }

    return (
      '<svg viewBox="0 0 320 180" aria-hidden="true">' +
      '<rect width="320" height="180" fill="#F2ECF8"/>' +
      '<ellipse cx="160" cy="134" rx="88" ry="22" fill="#FFFFFF" stroke="#DDD4E8" stroke-width="2"/>' +
      '<rect x="104" y="82" width="112" height="46" rx="12" fill="#FCE6B4" stroke="#C99A4E" stroke-width="2"/>' +
      '<path d="M104 96 Q132 108 160 96 Q188 108 216 96" fill="none" stroke="#7F4FB8" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="160" cy="66" r="10" fill="#C93B2B"/>' +
      "</svg>"
    );
  }

  function renderRecipes() {
    var grid = document.getElementById("recipesGrid");
    var html = "";

    for (var i = 0; i < state.recipes.length; i++) {
      var r = state.recipes[i];
      var summary = computeRecipeSummary(r);
      html +=
        '<article class="recipe-card" tabindex="0" role="button" data-recipe-id="' + r.id + '">' +
        '  <div class="recipe-photo-frame">' + renderRecipeArtworkSVG(r.artKey) + "</div>" +
        '  <h3 class="recipe-card-name">' + escapeHtml(r.name) + "</h3>" +
        '  <div class="recipe-click-hint">*click for ingredients</div>' +
        '  <div class="recipe-card-meta">' +
             escapeHtml(r.yieldLabel) + " · " + r.hours + " hrs · Suggested: <strong class=\"mono-num\">" + formatPeso(summary.sellingPrice) + "</strong>" +
        "  </div>" +
        "</article>";
    }

    grid.innerHTML = html;

    var cards = grid.querySelectorAll(".recipe-card");
    for (var j = 0; j < cards.length; j++) {
      cards[j].addEventListener("click", function () {
        openRecipeModal(this.getAttribute("data-recipe-id"));
      });
      cards[j].addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openRecipeModal(this.getAttribute("data-recipe-id"));
        }
      });
    }
  }

  function computeRecipeSummary(recipe) {
    var ingredientCost = 0;
    var lines = [];
    for (var i = 0; i < recipe.items.length; i++) {
      var item = recipe.items[i];
      var ing = getIngredientById(item.ingredientId);
      var cost = computeIngredientLineCost(ing, item.amount, item.unit);
      ingredientCost += cost;
      lines.push({
        name: ing ? ing.name : item.ingredientId,
        qtyLabel: formatFraction(item.amount) + " " + item.unit,
        unitBasis: ing ? formatPeso(ing.pricePerUnit) + " / " + ing.baseUnit : "—",
        cost: cost
      });
    }
    var laborCost = (Number(recipe.hours) || 0) * (Number(state.laborRate) || 0);
    var baseCost = ingredientCost + laborCost;
    var margin = Number(state.defaultMargin) || 0;
    var sellingPrice = baseCost * (1 + margin / 100);
    return {
      lines: lines,
      ingredientCost: ingredientCost,
      laborCost: laborCost,
      baseCost: baseCost,
      sellingPrice: sellingPrice
    };
  }

  function openRecipeModal(recipeId) {
    var recipe = null;
    for (var i = 0; i < state.recipes.length; i++) {
      if (state.recipes[i].id === recipeId) {
        recipe = state.recipes[i];
        break;
      }
    }
    if (!recipe) return;

    activeModalRecipeId = recipeId;
    var summary = computeRecipeSummary(recipe);

    document.getElementById("modalTitle").textContent = recipe.name;
    document.getElementById("modalMeta").textContent =
      recipe.yieldLabel + " · Labor: " + recipe.hours + " hrs @ " + formatPeso(state.laborRate) + "/hr";

    var rowsHtml = "";
    for (var j = 0; j < summary.lines.length; j++) {
      var l = summary.lines[j];
      rowsHtml +=
        "<tr>" +
        "<td>" + escapeHtml(l.name) + "</td>" +
        "<td>" + escapeHtml(l.qtyLabel) + "</td>" +
        "<td>" + escapeHtml(l.unitBasis) + "</td>" +
        '<td class="num-col mono-num">' + formatPeso(l.cost) + "</td>" +
        "</tr>";
    }

    document.getElementById("modalBody").innerHTML =
      '<table class="breakdown-table">' +
      "<thead><tr><th>Ingredient</th><th>Quantity</th><th>Master Cost</th><th class=\"num-col\">Subtotal</th></tr></thead>" +
      "<tbody>" + rowsHtml + "</tbody>" +
      "</table>" +
      '<div class="history-cost-lines">' +
      '<div class="history-cost-line"><span>Total Ingredient Cost</span><strong class="mono-num">' + formatPeso(summary.ingredientCost) + "</strong></div>" +
      '<div class="history-cost-line"><span>Labor Cost (' + recipe.hours + ' hrs)</span><strong class="mono-num">' + formatPeso(summary.laborCost) + "</strong></div>" +
      '<div class="history-cost-line"><span>Base Production Cost</span><strong class="mono-num">' + formatPeso(summary.baseCost) + "</strong></div>" +
      '<div class="history-cost-line is-selling"><span>Suggested Selling Price (' + state.defaultMargin + '% markup)</span><strong class="mono-num">' + formatPeso(summary.sellingPrice) + "</strong></div>" +
      "</div>";

    document.getElementById("recipeModal").hidden = false;
  }

  function closeRecipeModal() {
    document.getElementById("recipeModal").hidden = true;
    activeModalRecipeId = null;
  }

  function loadRecipeIntoPricing(recipeId) {
    var recipe = null;
    for (var i = 0; i < state.recipes.length; i++) {
      if (state.recipes[i].id === recipeId) {
        recipe = state.recipes[i];
        break;
      }
    }
    if (!recipe) return;

    pricingRows = JSON.parse(JSON.stringify(recipe.items));
    pricingHours = recipe.hours;
    document.getElementById("orderNameInput").value = recipe.name + " (" + recipe.yieldLabel + ")";
    document.getElementById("pricingMarginInput").value = state.defaultMargin;
    closeRecipeModal();
    switchView("pricing");
    renderPricing();
    computePricing();
    showToast("Loaded " + recipe.name + " into Cake Pricing");
  }

  // CAKE PRICING VIEW
  function renderPricing() {
    var rateEl = document.getElementById("pricingRateSummary");
    rateEl.innerHTML =
      'Labor Rate: <strong class="mono-num">' + formatPeso(state.laborRate) + "/hr</strong> · Default Markup: <strong class=\"mono-num\">" + state.defaultMargin + "%</strong>";

    var grid = document.getElementById("pricingGrid");
    var html = "";

    for (var i = 0; i < pricingRows.length; i++) {
      var row = pricingRows[i];
      var ing = getIngredientById(row.ingredientId);
      if (!ing) continue;
      var key = "ing-" + i;
      var isOpen = openDropdownKey === key;
      var valText = Number(row.amount) > 0 ? formatFraction(row.amount) + " " + row.unit : "Select qty";

      html +=
        '<div class="selector-wrapper ' + (isOpen ? "is-open" : "") + '" data-dropdown-key="' + key + '">' +
        '  <div class="pill-selector">' +
        '    <div class="pill-selector-main">' +
        '      <span class="pill-selector-label">' + escapeHtml(ing.name) + "</span>" +
        '      <span class="pill-selector-value mono-num">' + escapeHtml(valText) + "</span>" +
        "    </div>" +
        '    <div class="pill-selector-controls">' +
               (pricingRows.length > 1
                 ? '<button type="button" class="pill-remove-btn" data-remove-index="' + i + '" title="Remove ingredient" aria-label="Remove ' + escapeHtml(ing.name) + '">&times;</button>'
                 : "") +
        '      <button type="button" class="pill-arrow-btn" data-toggle-key="' + key + '" aria-expanded="' + isOpen + '" aria-label="Choose quantity for ' + escapeHtml(ing.name) + '">' +
        '        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
        "      </button>" +
        "    </div>" +
        "  </div>" +
           (isOpen ? renderIngredientDropdown(i, ing, row) : "") +
        "</div>";
    }

    // Always append "number of hours*" pill selector in the 2-column grid (matching Page 3)
    var hoursOpen = openDropdownKey === "hours";
    html +=
      '<div class="selector-wrapper ' + (hoursOpen ? "is-open" : "") + '" data-dropdown-key="hours">' +
      '  <div class="pill-selector">' +
      '    <div class="pill-selector-main">' +
      '      <span class="pill-selector-label">number of hours*</span>' +
      '      <span class="pill-selector-value mono-num">' + pricingHours + (pricingHours === 1 ? " hr" : " hrs") + "</span>" +
      "    </div>" +
      '    <div class="pill-selector-controls">' +
      '      <button type="button" class="pill-arrow-btn" data-toggle-key="hours" aria-expanded="' + hoursOpen + '" aria-label="Choose labor hours">' +
      '        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
      "      </button>" +
      "    </div>" +
      "  </div>" +
         (hoursOpen ? renderHoursDropdown() : "") +
      "</div>";

    grid.innerHTML = html;

    // Populate "+ Add another ingredient..." dropdown
    var addSelect = document.getElementById("addIngredientSelect");
    var usedIds = {};
    for (var k = 0; k < pricingRows.length; k++) {
      usedIds[pricingRows[k].ingredientId] = true;
    }
    var optHtml = '<option value="">+ Add another ingredient...</option>';
    for (var m = 0; m < state.ingredients.length; m++) {
      var candidate = state.ingredients[m];
      if (!usedIds[candidate.id]) {
        optHtml += '<option value="' + candidate.id + '">' + escapeHtml(candidate.name) + " (" + formatPeso(candidate.pricePerUnit) + "/" + candidate.baseUnit + ")</option>";
      }
    }
    addSelect.innerHTML = optHtml;

    bindPricingEvents();
  }

  function renderIngredientDropdown(index, ing, row) {
    var presets = getPresetOptionsForRow(ing, row.unit);
    var html = '<div class="selector-dropdown" role="menu">';
    html += '<div class="dropdown-presets">';
    for (var i = 0; i < presets.length; i++) {
      var p = presets[i];
      var selected = Math.abs(Number(row.amount) - p.amount) < 0.01 && row.unit === p.unit;
      html +=
        '<button type="button" class="preset-option ' + (selected ? "is-selected" : "") + '" data-row-index="' + index + '" data-preset-amt="' + p.amount + '" data-preset-unit="' + p.unit + '">' +
        escapeHtml(p.label) +
        "</button>";
    }
    html += "</div>";

    var units = ["cups", "tsp", "tbsp", "kg", "g", "L", "mL", "pc", "pack"];
    var unitOpts = "";
    for (var u = 0; u < units.length; u++) {
      unitOpts += '<option value="' + units[u] + '"' + (row.unit === units[u] ? " selected" : "") + ">" + units[u] + "</option>";
    }

    html +=
      '<div class="dropdown-custom-row">' +
      '  <input type="number" min="0" step="0.25" value="' + row.amount + '" id="customAmtInput-' + index + '" aria-label="Custom quantity" />' +
      '  <select id="customUnitSelect-' + index + '" aria-label="Unit">' + unitOpts + "</select>" +
      '  <button type="button" class="dropdown-apply-btn" data-apply-row="' + index + '">Set</button>' +
      "</div>" +
      "</div>";
    return html;
  }

  function renderHoursDropdown() {
    var hourChoices = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5];
    var html = '<div class="selector-dropdown" role="menu"><div class="dropdown-presets">';
    for (var i = 0; i < hourChoices.length; i++) {
      var h = hourChoices[i];
      var selected = Math.abs(Number(pricingHours) - h) < 0.01;
      html +=
        '<button type="button" class="preset-option ' + (selected ? "is-selected" : "") + '" data-hour-val="' + h + '">' +
        h + (h === 1 ? " hr" : " hrs") +
        "</button>";
    }
    html +=
      "</div>" +
      '<div class="dropdown-custom-row">' +
      '  <input type="number" min="0.25" step="0.25" value="' + pricingHours + '" id="customHoursInput" aria-label="Custom hours" />' +
      '  <button type="button" class="dropdown-apply-btn" data-apply-hours="true">Set hrs</button>' +
      "</div>" +
      "</div>";
    return html;
  }

  function bindPricingEvents() {
    var grid = document.getElementById("pricingGrid");

    var toggles = grid.querySelectorAll("[data-toggle-key]");
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener("click", function (e) {
        e.stopPropagation();
        var key = this.getAttribute("data-toggle-key");
        openDropdownKey = openDropdownKey === key ? null : key;
        renderPricing();
      });
    }

    var removes = grid.querySelectorAll("[data-remove-index]");
    for (var r = 0; r < removes.length; r++) {
      removes[r].addEventListener("click", function (e) {
        e.stopPropagation();
        var idx = Number(this.getAttribute("data-remove-index"));
        pricingRows.splice(idx, 1);
        openDropdownKey = null;
        renderPricing();
      });
    }

    var presets = grid.querySelectorAll("[data-preset-amt]");
    for (var p = 0; p < presets.length; p++) {
      presets[p].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-row-index"));
        pricingRows[idx].amount = Number(this.getAttribute("data-preset-amt"));
        pricingRows[idx].unit = this.getAttribute("data-preset-unit");
        openDropdownKey = null;
        renderPricing();
      });
    }

    var applyRows = grid.querySelectorAll("[data-apply-row]");
    for (var a = 0; a < applyRows.length; a++) {
      applyRows[a].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-apply-row"));
        var amtVal = Number(document.getElementById("customAmtInput-" + idx).value);
        var unitVal = document.getElementById("customUnitSelect-" + idx).value;
        pricingRows[idx].amount = amtVal >= 0 ? amtVal : 0;
        pricingRows[idx].unit = unitVal;
        openDropdownKey = null;
        renderPricing();
      });
    }

    var hourBtns = grid.querySelectorAll("[data-hour-val]");
    for (var h = 0; h < hourBtns.length; h++) {
      hourBtns[h].addEventListener("click", function () {
        pricingHours = Number(this.getAttribute("data-hour-val"));
        openDropdownKey = null;
        renderPricing();
      });
    }

    var applyHoursBtn = grid.querySelector("[data-apply-hours]");
    if (applyHoursBtn) {
      applyHoursBtn.addEventListener("click", function () {
        var val = Number(document.getElementById("customHoursInput").value);
        pricingHours = val > 0 ? val : 0.5;
        openDropdownKey = null;
        renderPricing();
      });
    }
  }

  function computePricing() {
    var marginInput = document.getElementById("pricingMarginInput");
    var marginPercent = Number(marginInput.value);
    if (isNaN(marginPercent) || marginPercent < 0) marginPercent = state.defaultMargin;

    var items = [];
    var totalIngredients = 0;

    for (var i = 0; i < pricingRows.length; i++) {
      var row = pricingRows[i];
      var ing = getIngredientById(row.ingredientId);
      if (!ing || Number(row.amount) <= 0) continue;

      var cost = computeIngredientLineCost(ing, row.amount, row.unit);
      totalIngredients += cost;
      items.push({
        name: ing.name,
        qtyLabel: formatFraction(row.amount) + " " + row.unit,
        unitBasis: formatPeso(ing.pricePerUnit) + " / " + ing.baseUnit,
        cost: cost
      });
    }

    var laborCost = (Number(pricingHours) || 0) * (Number(state.laborRate) || 0);
    var baseCost = totalIngredients + laborCost;
    var sellingPrice = baseCost * (1 + marginPercent / 100);

    lastComputation = {
      items: items,
      hours: Number(pricingHours) || 0,
      laborRate: Number(state.laborRate) || 0,
      marginPercent: marginPercent,
      ingredientCost: totalIngredients,
      laborCost: laborCost,
      baseCost: baseCost,
      sellingPrice: sellingPrice
    };

    var tbody = document.getElementById("breakdownTableBody");
    if (items.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4">No ingredients selected above 0 quantity. Select amounts from the dropdowns above.</td></tr>';
    } else {
      var rowsHtml = "";
      for (var j = 0; j < items.length; j++) {
        var it = items[j];
        rowsHtml +=
          "<tr>" +
          "<td>" + escapeHtml(it.name) + "</td>" +
          "<td>" + escapeHtml(it.qtyLabel) + "</td>" +
          "<td>" + escapeHtml(it.unitBasis) + "</td>" +
          '<td class="num-col mono-num">' + formatPeso(it.cost) + "</td>" +
          "</tr>";
      }
      tbody.innerHTML = rowsHtml;
    }

    document.getElementById("sumIngredientCost").textContent = formatPeso(totalIngredients);
    document.getElementById("sumLaborLabel").textContent = "Labor Cost (" + lastComputation.hours + " hrs × " + formatPeso(lastComputation.laborRate) + ")";
    document.getElementById("sumLaborCost").textContent = formatPeso(laborCost);
    document.getElementById("sumBaseCost").textContent = formatPeso(baseCost);
    document.getElementById("sumSellingPrice").textContent = formatPeso(sellingPrice);
    document.getElementById("computationResult").hidden = false;
  }

  function saveCurrentPricingToHistory() {
    if (!lastComputation) computePricing();
    if (!lastComputation) return;

    var orderName = document.getElementById("orderNameInput").value.trim() || "Customized Cake & Dessert Order";
    var customerNote = document.getElementById("orderCustomerInput").value.trim() || "Tiny Cakes and Dessert · Owner computation";

    var now = new Date();
    var dateLabel = now.toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric"
    });

    var newRecord = {
      id: "ord-" + Date.now(),
      dateLabel: dateLabel,
      orderName: orderName,
      customerNote: customerNote,
      hours: lastComputation.hours,
      laborRate: lastComputation.laborRate,
      marginPercent: lastComputation.marginPercent,
      ingredientCost: lastComputation.ingredientCost,
      laborCost: lastComputation.laborCost,
      baseCost: lastComputation.baseCost,
      sellingPrice: lastComputation.sellingPrice,
      items: JSON.parse(JSON.stringify(lastComputation.items))
    };

    state.history.unshift(newRecord);
    expandedHistoryId = newRecord.id;
    saveState();
    renderHistory();
    switchView("history");

    if (useMysqlApi) {
      apiRequest("orders.php", "POST", newRecord)
        .then(function (res) {
          if (res && res.id) {
            newRecord.id = res.id;
            expandedHistoryId = res.id;
            renderHistory();
          }
          showToast("Saved order report to MySQL History");
        })
        .catch(function () {
          showToast("Saved locally (MySQL sync error)");
        });
    } else {
      showToast("Saved order report to History");
    }
  }

  // INGREDIENTS VIEW (OWNER MODULE - Page 5)
  function renderIngredients() {
    document.getElementById("ownerLaborRateInput").value = state.laborRate;
    document.getElementById("ownerDefaultMarkupInput").value = state.defaultMargin;

    var list = document.getElementById("ingredientsList");
    var html = "";
    var units = [
      { value: "kg", label: "per kg" },
      { value: "L", label: "per L" },
      { value: "pc", label: "per pc" },
      { value: "pack", label: "per pack" }
    ];

    for (var i = 0; i < state.ingredients.length; i++) {
      var ing = state.ingredients[i];
      var unitOpts = "";
      for (var u = 0; u < units.length; u++) {
        unitOpts += '<option value="' + units[u].value + '"' + (ing.baseUnit === units[u].value ? " selected" : "") + ">" + units[u].label + "</option>";
      }

      html +=
        '<div class="ingredient-bar-row" data-ing-index="' + i + '">' +
        '  <div class="ingredient-bar-left">' +
        '    <input type="text" class="ing-name-input" value="' + escapeHtml(ing.name) + '" aria-label="Ingredient name" />' +
        "  </div>" +
        '  <div class="ingredient-bar-right">' +
        '    <label class="ing-price-group">' +
        '      <span class="ing-currency">₱</span>' +
        '      <input type="number" class="ing-price-input mono-num" min="0.01" step="0.01" value="' + ing.pricePerUnit + '" aria-label="Unit price in pesos" />' +
        "    </label>" +
        '    <select class="ing-unit-select" aria-label="Base unit">' + unitOpts + "</select>" +
        '    <button type="button" class="btn-update-yellow" data-update-ing="' + i + '">UPDATE</button>' +
             (state.ingredients.length > 1
               ? '<button type="button" class="ing-delete-btn" data-delete-ing="' + i + '" title="Remove ingredient" aria-label="Remove ' + escapeHtml(ing.name) + '">&times;</button>'
               : "") +
        "  </div>" +
        "</div>";
    }

    list.innerHTML = html;

    var updateBtns = list.querySelectorAll("[data-update-ing]");
    for (var b = 0; b < updateBtns.length; b++) {
      updateBtns[b].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-update-ing"));
        var rowEl = list.querySelector('[data-ing-index="' + idx + '"]');
        var nameVal = rowEl.querySelector(".ing-name-input").value.trim();
        var priceVal = Number(rowEl.querySelector(".ing-price-input").value);
        var unitVal = rowEl.querySelector(".ing-unit-select").value;

        if (!nameVal || isNaN(priceVal) || priceVal <= 0) {
          showToast("Enter a valid ingredient name and positive price.");
          return;
        }

        state.ingredients[idx].name = nameVal;
        state.ingredients[idx].pricePerUnit = priceVal;
        state.ingredients[idx].baseUnit = unitVal;
        saveState();
        renderRecipes();
        renderPricing();
        if (!document.getElementById("computationResult").hidden) computePricing();

        if (useMysqlApi) {
          apiRequest("ingredients.php", "PUT", state.ingredients[idx])
            .then(function () {
              showToast("Updated " + nameVal + " in MySQL (" + formatPeso(priceVal) + "/" + unitVal + ")");
            })
            .catch(function () {
              showToast("Updated locally (MySQL sync error)");
            });
        } else {
          showToast("Updated " + nameVal + " (" + formatPeso(priceVal) + "/" + unitVal + ")");
        }
      });
    }

    var deleteBtns = list.querySelectorAll("[data-delete-ing]");
    for (var d = 0; d < deleteBtns.length; d++) {
      deleteBtns[d].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-delete-ing"));
        var removed = state.ingredients[idx];
        state.ingredients.splice(idx, 1);
        pricingRows = pricingRows.filter(function (pr) {
          return pr.ingredientId !== removed.id;
        });
        saveState();
        renderIngredients();
        renderRecipes();
        renderPricing();

        if (useMysqlApi) {
          apiRequest("ingredients.php", "DELETE", { id: removed.id })
            .then(function () {
              showToast("Removed " + removed.name + " from MySQL");
            })
            .catch(function () {
              showToast("Removed locally (MySQL sync error)");
            });
        } else {
          showToast("Removed " + removed.name);
        }
      });
    }
  }

  // HISTORY VIEW (REPORT MODULE - Pages 6 & 7)
  function renderHistory() {
    var grid = document.getElementById("historyGrid");
    var query = (document.getElementById("historySearchInput").value || "").trim().toLowerCase();

    var filtered = state.history.filter(function (ord) {
      if (!query) return true;
      return (
        ord.dateLabel.toLowerCase().indexOf(query) !== -1 ||
        ord.orderName.toLowerCase().indexOf(query) !== -1 ||
        (ord.customerNote && ord.customerNote.toLowerCase().indexOf(query) !== -1)
      );
    });

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="empty-state">No saved order reports match your search. Compute a cake order in Cake Pricing and click Save to History.</div>';
      return;
    }

    var html = "";
    for (var i = 0; i < filtered.length; i++) {
      var ord = filtered[i];
      var isExpanded = expandedHistoryId === ord.id;
      var itemsHtml = "";
      for (var k = 0; k < ord.items.length; k++) {
        var item = ord.items[k];
        itemsHtml +=
          "<li>" +
          escapeHtml(item.name) +
          " — " +
          escapeHtml(item.qtyLabel) +
          ' (<span class="mono-num">' + formatPeso(item.cost) + "</span>)</li>";
      }

      html +=
        '<article class="history-card ' + (isExpanded ? "is-expanded" : "") + '" data-history-id="' + ord.id + '">' +
        '  <button type="button" class="history-card-toggle" data-history-toggle="' + ord.id + '" aria-expanded="' + isExpanded + '">' +
        "    <span>" +
        '      <span class="history-date">' + escapeHtml(ord.dateLabel) + "</span>" +
        '      <span class="history-card-sub">' + escapeHtml(ord.orderName) + ' · <strong class="mono-num">' + formatPeso(ord.sellingPrice) + "</strong></span>" +
        "    </span>" +
        '    <span class="history-chevron" aria-hidden="true">' +
        '      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
        "    </span>" +
        "  </button>" +
        '  <div class="history-detail">' +
        '    <h3 class="history-detail-heading">Order Detail* — ' + escapeHtml(ord.orderName) + "</h3>" +
             (ord.customerNote ? '<p class="modal-meta" style="margin-bottom:8px;">' + escapeHtml(ord.customerNote) + "</p>" : "") +
        '    <ul class="history-items-list">' + itemsHtml + "</ul>" +
        '    <div class="history-cost-lines">' +
        '      <div class="history-cost-line"><span>Ingredient Cost</span><strong class="mono-num">' + formatPeso(ord.ingredientCost) + "</strong></div>" +
        '      <div class="history-cost-line"><span>Labor Cost (' + ord.hours + ' hrs × ' + formatPeso(ord.laborRate) + ')</span><strong class="mono-num">' + formatPeso(ord.laborCost) + "</strong></div>" +
        '      <div class="history-cost-line"><span>Base Production Cost</span><strong class="mono-num">' + formatPeso(ord.baseCost) + "</strong></div>" +
        '      <div class="history-cost-line is-selling"><span>Suggested Selling Price (' + ord.marginPercent + '% markup)</span><strong class="mono-num">' + formatPeso(ord.sellingPrice) + "</strong></div>" +
        "    </div>" +
        '    <div class="history-detail-footer">' +
        '      <span class="scope-disclaimer" style="margin:0;">Excludes overhead (electricity, gas, packaging)</span>' +
        '      <button type="button" class="history-download-btn" data-download-id="' + ord.id + '" title="Download Cost Breakdown Report" aria-label="Download cost breakdown report">' +
        '        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>' +
        "      </button>" +
        "    </div>" +
        "  </div>" +
        "</article>";
    }

    grid.innerHTML = html;

    var toggles = grid.querySelectorAll("[data-history-toggle]");
    for (var t = 0; t < toggles.length; t++) {
      toggles[t].addEventListener("click", function () {
        var id = this.getAttribute("data-history-toggle");
        expandedHistoryId = expandedHistoryId === id ? null : id;
        renderHistory();
      });
    }

    var downloads = grid.querySelectorAll("[data-download-id]");
    for (var dl = 0; dl < downloads.length; dl++) {
      downloads[dl].addEventListener("click", function (e) {
        e.stopPropagation();
        var id = this.getAttribute("data-download-id");
        downloadOrderReportById(id);
      });
    }
  }

  function downloadTextFile(filename, content) {
    var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 500);
  }

  function formatReportText(ord) {
    var lines = [
      "TINY'S CAKE AND DESSERT",
      "Brgy. Gregoria de Jesus, GMA, Cavite",
      "Automated Cake Pricing Cost Breakdown Report",
      "============================================",
      "Date: " + ord.dateLabel,
      "Order: " + ord.orderName,
      "Note: " + (ord.customerNote || "—"),
      "",
      "INGREDIENTS USED:"
    ];
    for (var i = 0; i < ord.items.length; i++) {
      var it = ord.items[i];
      lines.push("  - " + it.name + " (" + it.qtyLabel + "): " + formatPeso(it.cost));
    }
    lines.push("");
    lines.push("COST SUMMARY:");
    lines.push("  Total Ingredient Cost : " + formatPeso(ord.ingredientCost));
    lines.push("  Labor Cost            : " + formatPeso(ord.laborCost) + " (" + ord.hours + " hrs @ " + formatPeso(ord.laborRate) + "/hr)");
    lines.push("  Base Production Cost  : " + formatPeso(ord.baseCost));
    lines.push("  Markup Applied        : " + ord.marginPercent + "%");
    lines.push("  Suggested Selling Price: " + formatPeso(ord.sellingPrice));
    lines.push("");
    lines.push("Note: Overhead costs (electricity, gas, packaging) are not included.");
    return lines.join("\n");
  }

  function downloadOrderReportById(id) {
    for (var i = 0; i < state.history.length; i++) {
      if (state.history[i].id === id) {
        var ord = state.history[i];
        var safeSlug = ord.dateLabel.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        downloadTextFile("tinys-order-report-" + safeSlug + ".txt", formatReportText(ord));
        showToast("Downloaded cost breakdown report");
        return;
      }
    }
  }

  // NEW RECIPE MODAL
  function openNewRecipeModal() {
    var container = document.getElementById("customRecipeIngredients");
    var html = "";
    for (var i = 0; i < state.ingredients.length; i++) {
      var ing = state.ingredients[i];
      var defaultUnit = getDefaultUnitForIngredient(ing);
      html +=
        '<label class="custom-recipe-ing-item">' +
        "  <span>" + escapeHtml(ing.name) + " (" + defaultUnit + ")</span>" +
        '  <input type="number" min="0" step="0.25" value="0" data-new-rec-ing="' + ing.id + '" data-new-rec-unit="' + defaultUnit + '" />' +
        "</label>";
    }
    container.innerHTML = html;
    document.getElementById("newRecipeModal").hidden = false;
  }

  function closeNewRecipeModal() {
    document.getElementById("newRecipeModal").hidden = true;
    document.getElementById("newRecipeForm").reset();
  }

  // VIEW NAVIGATION
  function switchView(viewName) {
    activeView = viewName;
    openDropdownKey = null;

    var navBtns = document.querySelectorAll(".nav-item");
    for (var i = 0; i < navBtns.length; i++) {
      var btn = navBtns[i];
      var match = btn.getAttribute("data-view") === viewName;
      btn.classList.toggle("is-active", match);
      if (match) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    }

    var panels = document.querySelectorAll(".view-panel");
    for (var p = 0; p < panels.length; p++) {
      panels[p].classList.toggle("is-active", panels[p].id === "view-" + viewName);
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // INITIALIZE EVENT LISTENERS
  function init() {
    // Sidebar expand/collapse (Page 1 <-> Page 2)
    var menuToggle = document.getElementById("menuToggle");
    var appShell = document.getElementById("appShell");
    menuToggle.addEventListener("click", function () {
      var expanded = appShell.classList.toggle("is-nav-expanded");
      menuToggle.setAttribute("aria-expanded", String(expanded));
    });

    // Primary sidebar navigation
    var navBtns = document.querySelectorAll(".nav-item");
    for (var i = 0; i < navBtns.length; i++) {
      navBtns[i].addEventListener("click", function () {
        switchView(this.getAttribute("data-view"));
      });
    }

    // Close open pricing dropdown on outside click
    document.addEventListener("click", function (e) {
      if (openDropdownKey && !e.target.closest(".selector-wrapper")) {
        openDropdownKey = null;
        renderPricing();
      }
    });

    // Recipe Modal actions
    document.getElementById("closeModalBtn").addEventListener("click", closeRecipeModal);
    document.getElementById("modalCloseSecondary").addEventListener("click", closeRecipeModal);
    document.getElementById("recipeModal").addEventListener("click", function (e) {
      if (e.target === this) closeRecipeModal();
    });
    document.getElementById("loadRecipeBtn").addEventListener("click", function () {
      if (activeModalRecipeId) loadRecipeIntoPricing(activeModalRecipeId);
    });

    // Add Custom Recipe modal
    document.getElementById("openNewRecipeBtn").addEventListener("click", openNewRecipeModal);
    document.getElementById("closeNewRecipeBtn").addEventListener("click", closeNewRecipeModal);
    document.getElementById("cancelNewRecipeBtn").addEventListener("click", closeNewRecipeModal);
    document.getElementById("newRecipeModal").addEventListener("click", function (e) {
      if (e.target === this) closeNewRecipeModal();
    });
    document.getElementById("newRecipeForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("customRecipeName").value.trim();
      var yieldLabel = document.getElementById("customRecipeYield").value.trim();
      var hours = Number(document.getElementById("customRecipeHours").value) || 1;
      var inputs = document.querySelectorAll("[data-new-rec-ing]");
      var items = [];
      for (var k = 0; k < inputs.length; k++) {
        var amt = Number(inputs[k].value);
        if (amt > 0) {
          items.push({
            ingredientId: inputs[k].getAttribute("data-new-rec-ing"),
            amount: amt,
            unit: inputs[k].getAttribute("data-new-rec-unit")
          });
        }
      }
      if (!name || items.length === 0) {
        showToast("Please name the recipe and enter at least one ingredient quantity.");
        return;
      }
      var newRecipe = {
        id: "recipe-" + Date.now(),
        name: name,
        yieldLabel: yieldLabel || "1 batch",
        artKey: "custom",
        hours: hours,
        items: items
      };
      state.recipes.push(newRecipe);
      saveState();
      closeNewRecipeModal();
      renderRecipes();

      if (useMysqlApi) {
        apiRequest("recipes.php", "POST", newRecipe)
          .then(function (res) {
            if (res && res.id) {
              newRecipe.id = res.id;
              renderRecipes();
            }
            showToast("Saved recipe to MySQL: " + name);
          })
          .catch(function () {
            showToast("Added locally (MySQL sync error)");
          });
      } else {
        showToast("Added recipe: " + name);
      }
    });

    // Pricing Calculator controls
    document.getElementById("addIngredientRowBtn").addEventListener("click", function () {
      var select = document.getElementById("addIngredientSelect");
      var ingId = select.value;
      if (!ingId) return;
      var ing = getIngredientById(ingId);
      pricingRows.push({
        ingredientId: ingId,
        amount: 1,
        unit: getDefaultUnitForIngredient(ing)
      });
      renderPricing();
    });

    document.getElementById("resetPricingBtn").addEventListener("click", function () {
      pricingRows = JSON.parse(JSON.stringify(DEFAULT_PRICING_ROWS));
      pricingHours = 2;
      document.getElementById("orderNameInput").value = "";
      document.getElementById("orderCustomerInput").value = "";
      document.getElementById("computationResult").hidden = true;
      lastComputation = null;
      renderPricing();
    });

    document.getElementById("computeBtn").addEventListener("click", computePricing);
    document.getElementById("pricingMarginInput").addEventListener("input", function () {
      if (!document.getElementById("computationResult").hidden) computePricing();
    });
    document.getElementById("saveHistoryBtn").addEventListener("click", saveCurrentPricingToHistory);
    document.getElementById("downloadQuoteBtn").addEventListener("click", function () {
      if (!lastComputation) computePricing();
      var quoteOrder = {
        dateLabel: new Date().toLocaleDateString("en-US", { month: "long", day: "2-digit", year: "numeric" }),
        orderName: document.getElementById("orderNameInput").value.trim() || "Customized Cake Quote",
        customerNote: document.getElementById("orderCustomerInput").value.trim() || "Walk-in / Online Quote",
        hours: lastComputation.hours,
        laborRate: lastComputation.laborRate,
        marginPercent: lastComputation.marginPercent,
        ingredientCost: lastComputation.ingredientCost,
        laborCost: lastComputation.laborCost,
        baseCost: lastComputation.baseCost,
        sellingPrice: lastComputation.sellingPrice,
        items: lastComputation.items
      };
      downloadTextFile("tinys-cake-quote.txt", formatReportText(quoteOrder));
      showToast("Downloaded quote summary");
    });

    // Owner Settings & Add Ingredient
    document.getElementById("saveOwnerSettingsBtn").addEventListener("click", function () {
      var rate = Number(document.getElementById("ownerLaborRateInput").value);
      var margin = Number(document.getElementById("ownerDefaultMarkupInput").value);
      if (isNaN(rate) || rate <= 0 || isNaN(margin) || margin < 0) {
        showToast("Enter valid positive labor rate and markup percentage.");
        return;
      }
      state.laborRate = rate;
      state.defaultMargin = margin;
      document.getElementById("pricingMarginInput").value = margin;
      saveState();
      renderRecipes();
      renderPricing();
      if (!document.getElementById("computationResult").hidden) computePricing();

      if (useMysqlApi) {
        apiRequest("settings.php", "POST", { laborRate: rate, defaultMargin: margin })
          .then(function () {
            showToast("Updated labor rate & markup in MySQL");
          })
          .catch(function () {
            showToast("Updated locally (MySQL sync error)");
          });
      } else {
        showToast("Updated labor rate & default markup");
      }
    });

    document.getElementById("addIngredientForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("newIngName").value.trim();
      var price = Number(document.getElementById("newIngPrice").value);
      var unit = document.getElementById("newIngUnit").value;
      if (!name || isNaN(price) || price <= 0) {
        showToast("Enter a valid ingredient name and price.");
        return;
      }
      var newIng = {
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, "_") + "_" + Date.now(),
        name: name,
        pricePerUnit: price,
        baseUnit: unit,
        cupGrams: 160,
        tspGrams: 4.5
      };
      state.ingredients.push(newIng);
      saveState();
      this.reset();
      renderIngredients();
      renderPricing();

      if (useMysqlApi) {
        apiRequest("ingredients.php", "POST", newIng)
          .then(function (res) {
            if (res && res.ingredient && res.ingredient.id) {
              newIng.id = res.ingredient.id;
              renderIngredients();
              renderPricing();
            }
            showToast("Added " + name + " to MySQL master list");
          })
          .catch(function () {
            showToast("Added locally (MySQL sync error)");
          });
      } else {
        showToast("Added " + name + " to master list");
      }
    });

    // History search
    document.getElementById("historySearchInput").addEventListener("input", renderHistory);

    // Initial render
    document.getElementById("pricingMarginInput").value = state.defaultMargin;
    renderRecipes();
    renderPricing();
    renderIngredients();
    renderHistory();

    // Detect XAMPP Apache + PHP + MySQL backend when served over HTTP/HTTPS
    if (window.location.protocol !== "file:") {
      apiRequest("bootstrap.php", "GET")
        .then(function (data) {
          if (data && data.mode === "mysql") {
            useMysqlApi = true;
            state.laborRate = Number(data.laborRate) || 120;
            state.defaultMargin = Number(data.defaultMargin) || 30;
            state.ingredients = data.ingredients || [];
            state.recipes = data.recipes || [];
            state.history = data.history || [];
            expandedHistoryId = state.history.length ? state.history[0].id : null;
            document.getElementById("pricingMarginInput").value = state.defaultMargin;
            saveState();
            renderRecipes();
            renderPricing();
            renderIngredients();
            renderHistory();
          }
        })
        .catch(function () {
          // Static preview or offline file mode: keep localStorage fallback active
        });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();

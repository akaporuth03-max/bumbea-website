// ======================================
// BUMBEA STORE SETTINGS
// ======================================

const STORE = {
  whatsapp: "",
  currency: "₦"
};
// ======================================
// PRODUCT COLLECTION
// Images are in the main BUMBEA WEBSITE folder.
// ======================================

const products = [
  {
  id: 1,
  name: "Capri Jean",
  price: 8000,
  category: "capri jean",
  sizes: ["Small", "Medium"],
  colours: {
    
    Red: {
      stock: 2,
      images: ["red capri jean.jpeg"]
    },
    Green: {
      stock: 1,
      images: ["green capri jean.jpeg"]
    },
    Pink: {
      stock: 0,
      images: ["pink capri jean 1.jpeg"]
    },
    White: {
      stock: 3,
      images: ["white capri jean.jpeg"]
    }
  }
},
  {
  id: 2,
  name: "Sexy Capri Jean",
  price: 8000,
  category: "capri jean",
  sizes: ["S", "M", "L"],
  colours: {
    Grey: {
      stock: 1,
      images: ["sexy capri jean 1.jpeg"]
    },
    Black: {
      stock: 3,
      images: ["sexy capri jean 2.jpeg"]
    },
    Blue: {
      stock: 1,
      images: ["sexy capri jean 3.jpeg"]
    }
  }
},
  {
    id: 3,
    name: "Checkers Crop Shirt",
    price: 6000,
    category: "checkers",
    sizes: ["Small", "Medium"],
    colours: {
      Green: { stock: 0, images: ["checkers top 3.jpeg"] },
      Red: { stock: 0, images: ["checkers top 4.jpeg"] },
      Purple: { stock: 0, images: ["checkers top 2.jpeg"] },
      "Mixed Colour": { stock: 0, images: ["checkers top 1.jpeg",] }
    }
  },

  {
    id: 4,
    name: "Basic Top",
    price: 4800,
    category: "basic tops",
    sizes: ["Small", "Medium"],
    colours: {
     yellow: { stock: 1, images: ["black and yellow top.jpeg"] },
      Pink: { stock: 1, images: ["pink top.jpeg"] },
      red: { stock: 1, images: ["red top.jpeg"] },
      
    }
  },

  
 {
  id: 5,
  name: "Belt Bumshort",
  category: "bumshorts",
  price: 8000,
  sizes: ["M", "L"],
  colours: {
    "One Colour": {
      stock: 1,
      images: ["belt bumshort.jpeg"]
    }
  }
},
{
  id: 6,
  name: "Jean Bumshort",
  category: "bumshorts",
  price: 6500,
  sizes: ["L"],
  colours: {
    "One Colour": {
      stock: 1,
      images: ["jean bumshort.jpeg"]
    }
  }
},
{
  id: 7,
  name: "Plain Bumshort",
  category: "bumshorts",
  price: 7500,
  sizes: ["L"],
  colours: {
    "One Colour": {
      stock: 1,
      images: ["plain bumshort.jpeg"]
    }
  }
},
{
  id: 8,
  name: "Stone Sexy",
  category: "gowns",
  price: 23500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["stone sexy.jpeg"]
    }
  }
},
{
  id: 9,
  name: "Sexy Rope",
  category: "jumpsuit",
  price: 22500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["sexy rope.jpeg"]
    }
  }
},
  {
  id: 10,
  name: "Pinky Set",
  price: 23500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["pinky set.jpeg"]
    }
  }
},

  
  {
    id: 11,
    name: "Capribasic Combo",
    price: 12000,
    category: "sets",
    sizes: ["Small", "Medium"],
    colours: {
      Pink: { stock: 0, images: ["pink andblack combo.jpeg"] },
      Yellow: { stock: 0, images:  ["black and yellow combo.jpeg"] },
      Red: { stock: 1, images: ["red and black combo.jpeg"] }
    }
  },
  {
  id: 12,
  name: "Classy Girl",
  price: 25500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["classy girl.jpeg"]
    }
  }
},

{
  id: 13,
  name: "Casual Girly",
  price: 22500,
  category: "jumpsuit",
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["casual girly.jpeg"]
    }
  }
},
{
  id: 14,
  name: "Flower Top",
  price: 8500,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 1, images: ["flower top.jpeg"] }
  }
},
{
  id: 15,
  name: "Miami Top",
  price: 8500,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 1, images: ["miami top.jpeg"] }
  }
},
{
  id: 16,
  name: "Not For Masses Top",
  price: 8000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 1, images: ["not for masses top.jpeg"] }
  }
},
{
  id: 17,
  name: "Not Your Body",
  price: 6500,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "Yellow": { stock: 1, images: ["not your body top.jpeg"] }
  }
},
{
  id: 18,
  name: "Not Your Body 2",
  price: 6500,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "Red": { stock: 1, images: ["not your body top 2.jpeg"] }
  }
},
{
  id: 19,
  name: "Fly Girl Set",
  price: 32500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    Yellow: {
      stock: 999,
      images: ["fly girl set.jpeg"]
    },
    Blue: {
      stock: 999,
      images: ["fly girl set.jpeg"]
    }
  }
},
{
  id: 20,
  name: "The Best Way Top",
  price: 9000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "Red": { stock: 0, images: ["the best way top.jpeg"] }
  }
},
{
  id: 21,
  name: "The Best Way Top 2",
  price: 9000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "White": { stock: 1, images: ["the best way top 2.jpeg"] }
  }
},
{
  id: 22,
  name: "Kai Top",
  price: 8000,
  category: "basic top",
  sizes: ["One size"],
  colours: {
    "One colour": { stock: 1, images: ["Kai top.jpeg"] }
  }
},
{
  id: 23,
  name: "Sexy White",
  price: 23500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    White: {
      stock: 999,
      images: ["sexy white.jpeg"]
    }
  }
},
{
  id: 24,
  name: "Fly Girl Set 2",
  price: 30500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["fly girl set 2.jpeg"]
    }
  }
},
{
    id: 25,
    name: "Smiling Crop Shirt",
    price: 6000,
    category: "crop shirts",
    sizes: ["Medium"],
    colours: {
        "Lilac": {
            stock: 0,
            images: ["crop shirt 1.jpeg"]
        },
        "Blue": {
            stock: 0,
            images: ["crop shirt 2.jpeg"]
        },
        "Yellow": {
            stock: 0,
            images: ["crop shirt 3.jpeg"]
        },
        "Peach": {
            stock: 0,
            images: ["crop shirt 4.jpeg"]
        },
        "Pink": {
            stock: 1,
            images: ["crop shirt 5.jpeg"]
        }
    }
},
{
    id: 26,
    name: "Yellow Print Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["Large"],
    colours: {
        "Yellow Print": {
            stock: 1,
            images: ["yellow baggy jean.jpeg"]
        }
    }
},
{
    id: 27,
    name: "Black Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["Large"],
    colours: {
        "Black": {
            stock: 0,
            images: ["black baggy jean.jpeg"]
        }
    }
},
{
    id: 28,
    name: "Miu Miu Baggy Jean",
    price: 9500,
    category: "baggy jean",
    sizes: ["Medium"],
    colours: {
        "Blue": {
            stock: 0,
            images: ["miu miu baggy jean.jpeg"]
        }
    }
},
{
    id: 29,
    name: "Cherry Baggy Jean",
    price: 8000,
    category: "baggy jean",
    sizes: ["Medium"],
    colours: {
        "Blue": {
            stock: 1,
            images: ["cherry baggy jean.jpeg"]
        }
    }
},
{
  id: 30,  
  name: "Classy Baggy",
  price: 28500,
  category: "baggy jean",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    Blue: {
      stock: 999,
      images: ["classy baggy.jpeg"]
    }
  }
},
{
  id: 31,
  name: "Sunshine Belle Gown",
  price: 28500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "Small": { stock: 999, images: ["Sunshine Belle Gown.jpeg"] },
    "Medium": { stock: 999, images: ["Sunshine Belle Gown.jpeg"] },
    "Large": { stock: 999, images: ["Sunshine Belle Gown.jpeg"] }
  }
},
{
  id: 32,
  name: "Flay Floral",
  price: 35000,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "Small": { stock: 999, images: ["flay floral.jpeg"] },
    "Medium": { stock: 999, images: ["flay floral.jpeg"] },
    "Large": { stock: 999, images: ["flay floral.jpeg"] }
  }
},
{
  id: 33,
  name: "Classy Set",
  price: 23500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "Small": { stock: 999, images: ["classy set.jpeg"] },
    "Medium": { stock: 999, images: ["classy set.jpeg"] },
    "Large": { stock: 999, images: ["classy set.jpeg"] }
  }
},
{
  id: 34,
  name: "Zuri Curve Gown",
  price: 24500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Black: { stock: 999, images: ["zuri curve gown.jpeg"] },
    Wine: { stock: 999, images: ["zuri curve gown.jpeg"] }
  }
},
{
  id: 35,
  name: "Tube Gown",
  price: 19500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["tube gown.jpeg"] }
  }
},
{
  id: 36,
  name: "Stoned Jumpsiut",
  price: 20500,
  category: "jumpsuit",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["stoned jumpsiut.jpeg"] }
  }
},
{
  id: 37,
  name: "Cover Up Jumpsuit",
  price: 24500,
  category: "jumpsuit",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Brown: { stock: 999, images: ["cover up jumpsuit.jpeg"] },
    Black: { stock: 999, images: ["cover up jumpsuit.jpeg"] }
  }
},
{
  id: 38,
  name: "Trimline Dress",
  price: 27500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["trimline dress.jpeg"] }
  }
},
{
  id: 39,
  name: "Helter Classy Top",
  price: 12000,
  category: "classy tops",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Black: { stock: 999, images: ["helter classy top.jpeg"] },
    White: { stock: 999, images: ["helter classy top.jpeg"] },
    Brown: { stock: 999, images: ["helter classy top.jpeg"] },
    Pink: { stock: 999, images: ["helter classy top.jpeg"] }
  }
},
{
  id: 40,
  name: "Rosett Gown",
  price: 26500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Cream: { stock: 999, images: ["rosett gown.jpeg"] },
    Pink: { stock: 999, images: ["rosett gown 2.jpeg"] }
  }
},
{
  id: 41,
  name: "Sexy Romper",
  price: 23500,
  category: "romper",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Red: { stock: 999, images: ["sexy romper.jpeg"] },
    Brown: { stock: 999, images: ["sexy romper.jpeg"] }
  }
},
{
  id: 42,
  name: "Ribbon Top",
  price: 23500,
  category: "sets",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["ribbon top.jpeg"] }
  }
},
{
  id: 43,
  name: "Plaid Chick Set",
  price: 23500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["plaid chick set.jpeg"] }
  }
},
{
  id: 44,
  name: "Fringe Set",
  price: 23500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["fringe set.jpeg"] }
  }
},
{
  id: 45,
  name: "Net Gown",
  price: 23500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["net gown.jpeg"] }
  }
},
{
  id: 46,
  name: "Chocker Top",
  price: 13500,
  category: "classy tops",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Black: { stock: 999, images: ["chocker top.jpeg"] },
    Burgundy: { stock: 999, images: ["chocker top.jpeg"] },
    Green: { stock: 999, images: ["chocker top.jpeg"] },
    White: { stock: 999, images: ["chocker top.jpeg"] },
    Nude: { stock: 999, images: ["chocker top.jpeg"] }
  }
},
{
  id: 47,
  name: "Floral Top",
  price: 21500,
  category: "classy tops",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Yellow: { stock: 999, images: ["floral top.jpeg"] },
    Brown: { stock: 999, images: ["floral top.jpeg"] },
    Pink: { stock: 999, images: ["floral top.jpeg"] },
    Black: { stock: 999, images: ["floral top.jpeg"] },
    White: { stock: 999, images: ["floral top.jpeg"] }
  }
},
{
  id: 48,
  name: "Capri Jumpsuit",
  price: 23500,
  category: "jumpsuit",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Black: { stock: 999, images: ["capri jumpsuit 2.jpeg"] },
    Burgundy: { stock: 999, images: ["capri jumpsuit.jpeg"] }
  }
},
{
  id: 49,
  name: "Leopard Romper",
  price: 23500,
  category: "romper",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["leopard romper.jpeg"] }
  }
},
{
  id: 50,
  name: "Plaid Set",
  price: 33500,
  category: "two piece",
  sizes: ["One Size"],
  colours: {
    "One Colour": { stock: 999, images: ["plaid set.jpeg"] }
  }
},
{
  id: 51,
  name: "Layered Dress",
  price: 25500,
  category: "gowns",
  sizes: ["One Size"],
  colours: {
    Pink: { stock: 999, images: ["layered dress.jpeg"] },
    Green: { stock: 999, images: ["layered dress.jpeg"] },
    "Pink 2": { stock: 999, images: ["layered dress.jpeg"] },
    Blue: { stock: 999, images: ["layered dress.jpeg"] }
  }
},
{
  id: 52,
  name: "Midi Jumpsuit",
  price: 23500,
  category: "jumpsuit",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["midi jumpsuit.jpeg"] }
  }
},
{
  id: 53,
  name: "Button Dress",
  price: 27500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large", "Extra Large"],
  colours: {
    "One Colour": { stock: 999, images: ["button dress.jpeg"] }
  }
},
{
  id: 54,
  name: "Corset Dress",
  price: 22500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large", "Extra Large"],
  colours: {
    "One Colour": { stock: 999, images: ["corset dress.jpeg"] }
  }
},
{
  id: 55,
  name: "Bandage Dress",
  price: 24500,
  category: "gowns",
  sizes: ["One Size"],
  colours: {
    Red: { stock: 999, images: ["bandage dress 1.jpeg"] },
    Yellow: { stock: 999, images: ["bandage dress 2.jpeg"] },
    Pink: { stock: 999, images: ["bandage dress 3.jpeg"] }
  }
},
{
  id: 56,
  name: "Flounce Dress",
  price: 22500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Cream: { stock: 999, images: ["flounce dress.jpeg"] },
    Blue: { stock: 999, images: ["flounce dress.jpeg"] },
    Pink: { stock: 999, images: ["flounce dress.jpeg"] }
  }
},
{
  id: 57,
  name: "Velvet Dress",
  price: 22500,
  category: "gowns",
  sizes: ["Medium", "Large", "Extra Large"],
  colours: {
    "One Colour": { stock: 999, images: ["velvet dress.jpeg"] }
  }
},
{
  id: 58,
  name: "Striped Top",
  price: 17500,
  category: "classy tops",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["striped top.jpeg"] }
  }
},
{
  id: 59,
  name: "Zigzag Dress",
  price: 25500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["zigzag dress.jpeg"] }
  }
},
{
  id: 60,
  name: "Script Tee",
  price: 12500,
  category: "basic top",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Pink: { stock: 999, images: ["script tee.jpeg"] },
    White: { stock: 999, images: ["script tee.jpeg"] },
    Black: { stock: 999, images: ["script tee.jpeg"] }
  }
},
{
  id: 61,
  name: "Tiered Dress",
  price: 21500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Brown: { stock: 999, images: ["tiered dress.jpeg"] },
    Burgundy: { stock: 999, images: ["tiered dress 2.jpeg"] }
  }
},
{
  id: 62,
  name: "Ruby Doll Dress",
  price: 23500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["ruby doll dress.jpeg"] }
  }
},
{
  id: 63,
  name: "Siren Dress",
  price: 20500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["siren dress.jpeg"] }
  }
},
{
  id: 64,
  name: "Plunge Dress",
  price: 23500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["plunge dress.jpeg"] }
  }
},
{
  id: 65,
  name: "Zebra Luxe Set",
  price: 21500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["zebra luxe set.jpeg"] }
  }
},
{
  id: 66,
  name: "Allure Dress",
  price: 26500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Black: { stock: 999, images: ["allure dress 1.jpeg"] },
    Wine: { stock: 999, images: ["allure dress 2.jpeg"] }
  }
},
{
  id: 67,
  name: "Boston Babe Top",
  price: 9500,
  category: "basic tops",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 30, images: ["boston babe top.jpeg"] }
  }
},
{
  id: 68,
  name: "Muse Dress",
  price: 21500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Burgundy: { stock: 999, images: ["muse dress.jpeg"] },
    Green: { stock: 999, images: ["muse dress 2.jpeg"] }
  }
},
{
  id: 69,
  name: "Princess Dress",
  price: 28500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["princess dress.jpeg"] }
  }
},
{
  id: 70,
  name: "Barbie Dress",
  price: 21500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Black: { stock: 999, images: ["barbie dress 1.jpeg"] },
    Pink: { stock: 999, images: ["barbie dress 2.jpeg"] },
    White: { stock: 999, images: ["barbie dress 3.jpeg"] }
  }
},
{
  id: 71,
  name: "Cutout Dress",
  price: 21500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["cutout dress.jpeg"] }
  }
},
{
  id: 72,
  name: "Slit Dress",
  price: 23500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["slit dress.jpeg"] }
  }
},
{
  id: 73,
  name: "Wine Set",
  price: 24500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["wine set.jpeg"] }
  }
},
{
  id: 74,
  name: "Fur Set",
  price: 28500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["fur set.jpeg"] }
  }
},
{
  id: 75,
  name: "Ruffle Dress",
  price: 25500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    White: { stock: 999, images: ["ruffle dress 1.jpeg"] },
    Pink: { stock: 999, images: ["ruffle dress 2.jpeg"] },
    Cream: { stock: 999, images: ["ruffle dress 3.jpeg"] }
  }
},
{
  id: 76,
  name: "Mermaid Dress",
  price: 23500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Red: { stock: 999, images: ["mermaid dress 1.jpeg"] },
    Black: { stock: 999, images: ["mermaid dress 2.jpeg"] },
    White: { stock: 999, images: ["mermaid dress 3.jpeg"] }
  }
},
{
  id: 77,
  name: "Blush Dress",
  price: 23500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["blush dress.jpeg"] }
  }
},
{
  id: 78,
  name: "Fur Dress",
  price: 28500,
  category: "trending",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["fur dress.jpeg"] }
  }
},
{
  id: 79,
  name: "Fuchsia Dress",
  price: 26500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["fuchsia dress.jpeg"] }
  }
},
{
  id: 80,
  name: "Doll Dress",
  price: 27500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["doll dress.jpeg"] }
  }
},
{
  id: 81,
  name: "Peplum Dress",
  price: 28500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 999, images: ["peplum dress.jpeg"] }
  }
},
{
  id: 82,
  name: "Mui Top",
  price: 8500,
  category: "basic top",
  sizes: ["One Size"],
  colours: {
    Pink: { stock: 999, images: ["mui top.jpeg"] },
    Blue: { stock: 999, images: ["mui top.jpeg"] },
    Brown: { stock: 999, images: ["mui top.jpeg"] },
    Black: { stock: 999, images: ["mui top.jpeg"] },
    Red: { stock: 999, images: ["mui top.jpeg"] },
    White: { stock: 999, images: ["mui top.jpeg"] },
    Burgundy: { stock: 999, images: ["mui top.jpeg"] },
    Green: { stock: 999, images: ["mui top.jpeg"] }
  }
},
{
  id: 83,
  name: "Basic Top",
  price: 8500,
  category: "basic top",
  sizes: ["One Size"],
  colours: {
    "One Colour": { stock: 999, images: ["basic top.jpeg"] }
  }
},
{
  id: 84,
  name: "Dreamsy Top",
  price: 10500,
  category: "classy tops",
  sizes: ["One Size"],
  colours: {
    "One Colour": { stock: 999, images: ["dreamsy top.jpeg"] }
  }
},
{
  id: 85,
  name: "Collar Gown",
  price: 13500,
  category: "gowns",
  sizes: ["One Size"],
  colours: {
    "One Colour": { stock: 999, images: ["collar gown.jpeg"] }
  }
},
{
  id: 86,
  name: "Jort",
  price: 15000,
  category: "jorts",
  sizes: ["Small", "Medium", "Large", "Extra Large"],
  colours: {
    "One Colour": { stock: 5, images: ["jort.jpeg"] }
  }
},
{
  id: 87,
  name: "Animal Skin Capri",
  price: 12500,
  category: "capri pants",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 3, images: ["animal skin capri.jpeg"] }
  }
},
{
  id: 88,
  name: "Black Capri",
  price: 12500,
  category: "capri pants",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    Black: { stock: 3, images: ["black capri.jpeg"] }
  }
},
{
  id: 89,
  name: "Stripe Gown",
  price: 11500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 3, images: ["stripe gown.jpeg"] }
  }
},
{
  id: 90,
  name: "Flower Top 2",
  price: 9500,
  category: "basic top",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 3, images: ["flower top 2.jpeg"] }
  }
},
{
  id: 91,
  name: "Leggings",
  price: 12500,
  category: "leggings",
  sizes: ["XXL", "2XL", "3XL", "4XL", "5XL"],
  colours: {
    Red: { stock: 3, images: ["leggings.jpeg"] },
    Black: { stock: 3, images: ["leggings.jpeg"] }
  }
},
{
  id: 92,
  name: "Rope Top",
  price: 10500,
  category: "classy tops",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    White: { stock: 3, images: ["rope top.jpeg"] },
    Brown: { stock: 3, images: ["rope top.jpeg"] }
  }
},
{
  id: 93,
  name: "Orange Gown",
  price: 23500,
  category: "gowns",
  sizes: ["Free Size"],
  colours: {
    Orange: { stock: 999, images: ["orange gown.jpeg"] }
  }
},
{
  id: 94,
  name: "Flare Gown",
  price: 23500,
  category: "gowns",
  sizes: ["Medium", "Large", "XL"],
  colours: {
    "One Colour": { stock: 3, images: ["flare gown.jpeg"] }
  }
},
{
  id: 95,
  name: "Classy Romper",
  price: 22500,
  category: "romper",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    White: { stock: 999, images: ["classy romper.jpeg"] },
    Yellow: { stock: 999, images: ["classy romper.jpeg"] },
    Burgundy: { stock: 999, images: ["classy romper.jpeg"] },
    Pink: { stock: 999, images: ["classy romper.jpeg"] }
  }
},
{
  id: 96,
  name: "Stone Gown",
  price: 21500,
  category: "gowns",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    White: { stock: 999, images: ["stone gown.jpeg"] },
    Black: { stock: 999, images: ["stone gown.jpeg"] },
    Burgundy: { stock: 999, images: ["stone gown.jpeg"] }
  }
},
{
  id: 97,
  name: "Two Piece",
  price: 26500,
  category: "two piece",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 3, images: ["two piece.jpeg"] }
  }
},
{
  id: 98,
  name: "Animal Skin Romper",
  price: 19500,
  category: "romper",
  sizes: ["Small", "Medium", "Large"],
  colours: {
    "One Colour": { stock: 3, images: ["animal skin romper.jpeg"] }
  }
},
{
    id: 99,
    name: "Black Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["XL"],
    colours: {
        "Black": {
            stock: 1,
            images: ["black baggy jeans.jpeg"]
        }
    }
},
{
    id: 100,
    name: "Light Blue Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["L"],
    colours: {
        "Light Blue": {
            stock: 1,
            images: ["light blue baggy jeans.jpeg"]
        }
    }
},
{
    id: 101,
    name: "Distressed Light Blue Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["XL"],
    colours: {
        "Light Blue": {
            stock: 1,
            images: ["distressed light blue baggy jean.jpeg"]
        }
    }
},
{
    id: 102,
    name: "Dark Blue Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["S"],
    colours: {
        "Dark Blue": {
            stock: 1,
            images: ["dark blue baggy jean.jpeg"]
        }
    }
},
{
    id: 103,
    name: "Distressed Dark Blue Baggy Jean",
    price: 10000,
    category: "baggy jean",
    sizes: ["L"],
    colours: {
        "Dark Blue": {
            stock: 1,
            images: ["distressed dark blue baggy jean.jpeg"]
        }
    }
},
{
  id: 104,
  name: "Blue Swirl Jumpsuit",
  price: 23500,
  category: "jumpsuit",
  sizes: ["One Size"],
  colours: {
    "Default": { stock: 999, images: ["blue swirl jumpsuit.jpeg"] }
  }
},
{
  id: 105,
  name: "Ruffle Elegance",
  price: 22500,
  category: "gowns",
  sizes: ["M", "L"],
  colours: {
    "Black": { stock: 999, images: ["ruffle elegance 1.jpeg"] },
    "White": { stock: 999, images: ["ruffle elegance 2.jpeg"] },
    "Red": { stock: 999, images: ["ruffle elegance 3.jpeg"] }
  }
},
{
  id: 106,
  name: "Ivory Grace",
  price: 23500,
  category: "gowns",
  sizes: ["M", "L"],
  colours: {
    "Black": { stock: 999, images: ["ivory grace.jpeg"] },
    "White": { stock: 999, images: ["ivory grace.jpeg"] },
    "Red": { stock: 999, images: ["ivory grace.jpeg"] },
    "Orange": { stock: 999, images: ["ivory grace.jpeg"] },
    "Yellow": { stock: 999, images: ["ivory grace.jpeg"] }
  }
},
{
  id: 107,
  name: "Scarlet Bloom",
  price: 22500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["scarlet bloom.jpeg"] }
  }
},
{
  id: 108,
  name: "Midnight Chic",
  price: 21500,
  category: "jumpsuit",
  sizes: ["S", "M", "L"],
  colours: {
    "Black": { stock: 999, images: ["midnight chic.jpeg"] },
    "Brown": { stock: 999, images: ["midnight chic.jpeg"] }
  }
},
{
  id: 109,
  name: "Royale Maxi",
  price: 25500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Brown": { stock: 999, images: ["royale maxi.jpeg"] },
    "White": { stock: 999, images: ["royale maxi.jpeg"] },
    "Burgundy": { stock: 999, images: ["royale maxi.jpeg"] }
  }
},
{
  id: 110,
  name: "Sassy Flare",
  price: 28500,
  category: "gowns",
  sizes: ["M", "L", "XL"],
  colours: {
    "White": { stock: 999, images: ["sassy flare.jpeg"] },
    "Pink": { stock: 999, images: ["sassy flare.jpeg"] },
    "Red": { stock: 999, images: ["sassy flare.jpeg"] }
  }
},
{
  id: 111,
  name: "Cocoa Doll",
  price: 23500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["cocoa doll.jpeg"] }
  }
},
{
  id: 112,
  name: "Scarlet Desire",
  price: 22500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Red": { stock: 999, images: ["scarlet desire 1.jpeg"] },
    "Black": { stock: 999, images: ["scarlet desire 2.jpeg"] }
  }
},
{
  id: 113,
  name: "Brooklyn Set",
  price: 30500,
  category: "two piece",
  sizes: ["M", "L", "XL"],
  colours: {
    "Brown": { stock: 999, images: ["brooklyn set.jpeg"] },
    "Ash": { stock: 999, images: ["brooklyn set.jpeg"] }
  }
},
{
  id: 114,
  name: "Heartbeat Jacket",
  price: 21500,
  category: "shirts",
  sizes: ["One Size"],
  colours: {
    "Default": { stock: 999, images: ["heartbeat jacket.jpeg"] }
  }
},
{
  id: 115,
  name: "Classic Polo",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "White": { stock: 999, images: ["classic polo 1.jpeg"] },
    "Black": { stock: 999, images: ["classic polo 2.jpeg"] }
  }
},
{
  id: 116,
  name: "Mint Polo",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Mint": { stock: 999, images: ["mint polo.jpeg"] },
    "White": { stock: 999, images: ["mint polo.jpeg"] },
    "Black": { stock: 999, images: ["mint polo.jpeg"] }
  }
},
{
  id: 117,
  name: "Urban Zip",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Black": { stock: 999, images: ["urban zip.jpeg"] },
    "Cream": { stock: 999, images: ["urban zip.jpeg"] }
  }
},
{
  id: 118,
  name: "Striped Classic",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Default": { stock: 999, images: ["striped classic.jpeg"] }
  }
},
{
  id: 119,
  name: "Pink Luxe",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Default": { stock: 999, images: ["pink luxe.jpeg"] }
  }
},
{
  id: 120,
  name: "Royal Polo",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Default": { stock: 999, images: ["royal polo.jpeg"] }
  }
},
{
  id: 121,
  name: "Signature Chic",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Default": { stock: 999, images: ["signature chic.jpeg"] }
  }
},
{
  id: 122,
  name: "Gold Accent",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "White": { stock: 999, images: ["gold accent.jpeg"] },
    "Black": { stock: 999, images: ["gold accent.jpeg"] }
  }
},
{
  id: 123,
  name: "Blush Street",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Pink": { stock: 999, images: ["blush street.jpeg"] },
    "Black": { stock: 999, images: ["blush street.jpeg"] },
    "White": { stock: 999, images: ["blush street.jpeg"] }
  }
},
{
  id: 124,
  name: "Champagne Luxe",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Brown": { stock: 999, images: ["champagne luxe.jpeg"] },
    "Black": { stock: 999, images: ["champagne luxe.jpeg"] }
  }
},
{
  id: 125,
  name: "Mountain Print",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Brown": { stock: 999, images: ["mountain print.jpeg"] },
    "Mint": { stock: 999, images: ["mountain print.jpeg"] }
  }
},
{
  id: 126,
  name: "Silver Charm",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Default": { stock: 999, images: ["silver charm.jpeg"] }
  }
},
{
  id: 127,
  name: "Floral Bloom",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Green": { stock: 999, images: ["floral bloom 1.jpeg"] },
    "White": { stock: 999, images: ["floral bloom 2.jpeg"] }
  }
},
{
  id: 128,
  name: "Garden Bloom",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "White": { stock: 999, images: ["garden bloom .jpeg"] },
    "Brown": { stock: 999, images: ["garden bloom 2.jpeg"] }
  }
},
{
  id: 129,
  name: "Peace Stripe",
  price: 18500,
  category: "shirts",
  sizes: ["S", "M", "L", "XL"],
  colours: {
    "Sky Blue": { stock: 999, images: ["peace stripe 1.jpeg"] },
    "Brown": { stock: 999, images: ["peace stripe 2.jpeg"] },
    "Green": { stock: 999, images: ["peace stripe 3.jpeg"] }
  }
},
{
  id: 130,
  name: "Elegance Dress",
  price: 24500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Yellow": { stock: 999, images: ["Elegance dress 1.jpeg"] },
    "Red": { stock: 999, images: ["Elegance dress 2.jpeg"] }
  }
},
{
  id: 131,
  name: "Polka Chic",
  price: 23500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["polka chic.jpeg"] }
  }
},
{
  id: 132,
  name: "Burgundy Belle",
  price: 24500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["burgundy belle.jpeg"] }
  }
},
{
  id: 133,
  name: "Shell Blossom",
  price: 23500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["shell blossom.jpeg"] }
  }
},
{
  id: 134,
  name: "Pink Princess",
  price: 21500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["pink princess.jpeg"] }
  }
},
{
  id: 135,
  name: "Lounge Luxe",
  price: 20500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["lounge luxe.jpeg"] }
  }
},
{
  id: 136,
  name: "Preppy Stripes",
  price: 12500,
  category: "classy tops",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["preppy stripes.jpeg"] }
  }
},
{
  id: 137,
  name: "Leopard Chic",
  price: 10500,
  category: "classy tops",
  sizes: ["S", "M", "L"],
  colours: {
    "Brown": { stock: 999, images: ["leopard chic.jpeg"] },
    "Green": { stock: 999, images: ["leopard chic.jpeg"] },
    "Blue": { stock: 999, images: ["leopard chic.jpeg"] }
  }
},
{
  id: 138,
  name: "Sunshine Basic",
  price: 8500,
  category: "basic top",
  sizes: ["S", "M", "L"],
  colours: {
    "Yellow": { stock: 999, images: ["sunshine basic.jpeg"] },
    "Black": { stock: 999, images: ["sunshine basic.jpeg"] },
    "White": { stock: 999, images: ["sunshine basic.jpeg"] },
    "Pink": { stock: 999, images: ["sunshine basic.jpeg"] }
  }
},
{
  id: 139,
  name: "Lace Allure",
  price: 10500,
  category: "basic top",
  sizes: ["S", "M", "L"],
  colours: {
    "Yellow": { stock: 999, images: ["lace allure.jpeg"] },
    "White": { stock: 999, images: ["lace allure.jpeg"] },
    "Pink": { stock: 999, images: ["lace allure.jpeg"] },
    "Black": { stock: 999, images: ["lace allure.jpeg"] }
  }
},
{
  id: 140,
  name: "Cherry Stripes",
  price: 10500,
  category: "basic top",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["cherry stripes.jpeg"] }
  }
},
{
  id: 141,
  name: "Fuzzy Twins",
  price: 25500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "Black": { stock: 999, images: ["fuzzy twins.jpeg"] },
    "Brown": { stock: 999, images: ["fuzzy twins.jpeg"] }
  }
},
{
  id: 142,
  name: "Midnight Fringe",
  price: 23500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["midnight fringe.jpeg"] }
  }
},
{
  id: 143,
  name: "Goddess Top",
  price: 21500,
  category: "classy tops",
  sizes: ["S", "M", "L"],
  colours: {
   "Red": { stock: 999, images: ["Goddess top 1.jpeg"] },
    "Cream": { stock: 999, images: ["Goddess top 2.jpeg"] },
    "Blue": { stock: 999, images: ["Goddess top 3.jpeg"] }
  }
},
{
  id: 144,
  name: "Aqua Elegance",
  price: 26500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
   "Brown": { stock: 999, images: ["Aqua Elegance 1.jpeg"] },
    "Burgundy": { stock: 999, images: ["Aqua Elegance 2.jpeg"] },
    "White": { stock: 999, images: ["Aqua Elegance 3.jpeg"] }
  }
},
{
  id: 145,
  name: "Mocha Class",
  price: 23500,
  category: "jumpsuit",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["mocha class.jpeg"] }
  }
},
{
  id: 146,
  name: "Jort Joggers",
  price: 13500,
  category: "jorts",
  sizes: ["S", "M", "L"],
  colours: {
    "Black": { stock: 999, images: ["jort joggers 1.jpeg"] },
    "Ash": { stock: 999, images: ["jort joggers 3.jpeg"] },
    "Pink": { stock: 999, images: ["jort joggers 2.jpeg"] },
    "Red": { stock: 999, images: ["jort joggers 4.jpeg"] }
  }
},
{
  id: 147,
  name: "Pink Romance",
  price: 21500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["pink romance.jpeg"] }
  }
},
{
  id: 148,
  name: "Floral Fantasy",
  price: 21500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["floral fantasy.jpeg"] }
  }
},
{
  id: 149,
  name: "Mocha Stripes",
  price: 27500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["mocha stripes.jpeg"] }
  }
},
{
  id: 150,
  name: "Floral Elegance",
  price: 24500,
  category: "two piece",
  sizes: ["S", "M", "L"],
  colours: {
    "Default": { stock: 999, images: ["floral elegance.jpeg"] }
  }
},
{
  id: 151,
  name: "Pleated Glamour",
  price: 27500,
  category: "gowns",
  sizes: ["S", "M", "L"],
  colours: {
    "Brown": { stock: 999, images: ["pleated glamour.jpeg"] },
    "Burgundy": { stock: 999, images: ["pleated glamour.jpeg"] }
  }
},
  {
  id: 152,
  name: "Reserved Girl",
  category: "gowns",
  price: 23500,
  sizes: ["S", "M", "L"],
  colours: {
    Purple: {
      stock: 999,
      images: ["reserved girl.jpeg"]
    },
    Cream: {
      stock: 999,
      images: ["reserved girl 2.jpeg"]
    }
  }
},
  {
  id: 153,
  name: "Sexy Girl",
  category: "jumpsuit",
  price: 22500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["sexy girl.jpeg"]
    }
  }
},
  {
  id: 154,
  name: "Creamer",
  category: "two piece",
  price: 20500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["creamer.jpeg"]
    }
  }
},
  {
  id: 155,
  name: "Goddess",
  category: "gowns",
  price: 22500,
  sizes: ["S", "M", "L"],
  colours: {
    Red: {
      stock: 999,
      images: ["goddess.jpeg"]
    },
    Black: {
      stock: 999,
      images: ["goddess.jpeg"]
    }
  }
},
  {
  id: 156,
  name: "Diva",
  category: "trending",
  price: 22500,
  sizes: ["S", "M", "L"],
  colours: {
    Pink: {
      stock: 999,
      images: ["diva .jpeg"]
    },
    Red: {
      stock: 999,
      images: ["diva red.jpeg"]
    },
    Cream: {
      stock: 999,
      images: ["diva cream.jpeg"]
    }
  }
},
  {
  id: 157,
  name: "Sexy Bubu",
  category: "gowns",
  price: 24500,
  sizes: ["S", "M", "L"],
  colours: {
    Red: {
      stock: 999,
      images: ["sexy bubu 1.jpeg"]
    },
    Brown: {
      stock: 999,
      images: ["sexy bubu 2.jpeg"]
    }
  }
},
  {
  id: 158,
  name: "Sexy Diva",
  category: "gowns",
  price: 22500,
  sizes: ["S", "M", "L"],
  colours: {
    Pink: {
      stock: 999,
      images: ["sexy diva 3.jpeg"]
    },
    Red: {
      stock: 999,
      images: ["sexy diva 1.jpeg"]
    },
    White: {
      stock: 999,
      images: ["sexy diva 2.jpeg"]
    }
  }
},
  {
  id: 159,
  name: "Cherry",
  category: "two piece",
  price: 20500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["cherry.jpeg"]
    }
  }
},
  {
  id: 160,
  name: "Blossom",
  category: "gowns",
  price: 31500,
  sizes: ["S", "M", "L"],
  colours: {
    Lilac: {
      stock: 999,
      images: ["blossom 3.jpeg"]
    },
    Pink: {
      stock: 999,
      images: ["blossom 1.jpeg"]
    },
    "Sea Green": {
      stock: 999,
      images: ["blossom 1.jpeg"]
    },
    Blue: {
      stock: 999,
      images: ["blossom 4.jpeg"]
    },
    Orange: {
      stock: 999,
      images: ["blossom 2.jpeg"]
    }
  }
},
  {
  id: 161,
  name: "Sexy Bad Girl",
  category: "jumpsuit",
  price: 23500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["sexy bad girl.jpeg"]
    }
  }
},
  {
  id: 162,
  name: "Sexy Peace",
  category: "gowns",
  price: 23500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["sexy peace.jpeg"]
    }
  }
},
  {
  id: 163,
  name: "Classy Chic",
  category: "gowns",
  price: 26500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["classy chic.jpeg"]
    }
  }
},
  {
  id: 164,
  name: "Plain Tee",
  category: "shirts",
  price: 7000,
  sizes: ["M", "L", "XL", "XXL"],
  colours: {
    White: {
      stock: 2,
      images: ["plain tees.jpeg"]
    },
    Black: {
      stock: 1,
      images: ["plain tees.jpeg"]
    },
    Red: {
      stock: 1,
      images: ["plain tees.jpeg"]
    },
    Blue: {
      stock: 1,
      images: ["plain tees.jpeg"]
    }
  }
},
  {
  id: 165,
  name: "Black Diva",
  category: "gowns",
  price: 23500,
  sizes: ["S", "M", "L"],
  colours: {
    Black: {
      stock: 999,
      images: ["black diva.jpeg"]
    }
  }
},
  {
  id: 166,
  name: "Boot Cut Jean",
  category: "baggy jean",
  price: 24500,
  sizes: ["S", "M", "L", "XL", "XXL"],
  colours: {
    "Light Blue": {
      stock: 999,
      images: ["boot cut jean 1.jpeg"]
    },
    "Dark Blue": {
      stock: 999,
      images: ["boot cut jean 2.jpeg"]
    }
  }
},
{
  id: 167,
  name: "Trending Baggy",
  category: "baggy jean",
  price: 26500,
  sizes: ["S", "M", "L", "XL", "XXL"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["trending baggy.jpeg"]
    }
  }
},
{
  id: 168,
  name: "Sexy Baggy",
  category: "baggy jean",
  price: 24500,
  sizes: ["S", "M", "L", "XL", "XXL"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["sexy baggy.jpeg"]
    }
  }
},
{
  id: 169,
  name: "Cooperate Baggy",
  category: "baggy jean",
  price: 26500,
  sizes: ["S", "M", "L", "XL", "XXL"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["cooperate baggy.jpeg"]
    }
  }
},
{
  id: 170,
  name: "Sexy Bootcut",
  category: "baggy jean",
  price: 24500,
  sizes: ["S", "M", "L", "XL", "XXL"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["sexy boot cut.jpeg"]
    }
  }
},
{
  id: 171,
  name: "Rare Jean",
  category: "baggy jean",
  price: 26500,
  sizes: ["S", "M", "L", "XL", "XXL"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["rare jean.jpeg"]
    }
  }
},
{
  id: 172,
  name: "Orange Girly",
  category: "gowns",
  price: 22500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["orange girly.jpeg"]
    }
  }
},
{
  id: 173,
  name: "Hot Gown",
  category: "gowns",
  price: 20500,
  sizes: ["S", "M", "L"],
  colours: {
    Black: {
      stock: 999,
      images: ["hot gown.jpeg"]
    },
    Red: {
      stock: 999,
      images: ["hot gown.jpeg"]
    }
  }
},
  {
  id: 174,
  name: "Print Gown",
  category: "gowns",
  price: 20500,
  sizes: ["S", "M", "L"],
  colours: {
    "One Colour": {
      stock: 999,
      images: ["print gown.jpeg"]
    }
  }
},
  {
  id: 175,
  name: "Blue Capri Set",
  category: "sets",
  price: 13000,
  sizes: ["M"],
  colours: {
    Blue: {
      stock: 1,
      images: ["blue capri set.jpeg"]
    }
  }
},
{
  id: 176,
  name: "Black Capri Set",
  category: "sets",
  price: 13000,
  sizes: ["M"],
  colours: {
    Black: {
      stock: 1,
      images: ["black capri set.jpeg"]
    }
  }
},
{
  id: 177,
  name: "Black Checkered Shirt",
  category: "Checkers crop shirt",
  price: 6500,
  sizes: ["M"],
  colours: {
    Black: {
      stock: 1,
      images: ["black checkered shirt.jpeg"]
    }
  }
},
{
  id: 178,
  name: "Brown Checkered Shirt",
  category: "Checkers crop shirt",
  price: 6500,
  sizes: ["M"],
  colours: {
    Brown: {
      stock: 1,
      images: ["brown checkered shirt.jpeg"]
    }
  }
},
{
  id: 179,
  name: "Classic Capri Jean",
  category: "Capri jean",
  price: 8000,
  sizes: ["M"],
  colours: {
    "One Colour": {
      stock: 1,
      images: ["classic capri jean.jpeg"]
    }
  }
},
{
  id: 180,
  name: "Red Checkered Set",
  category: "Checkers crop shirt ",
  price: 13,000
  sizes: ["M"],
  colours: {
    Red: {
      stock: 1,
      images: ["red checkered set.jpeg"]
    }
  }
},
{
  id: 181,
  name: "Peach Checkered Shirt",
  category: "Checkers crop shirt",
  price: 6500,
  sizes: ["M"],
  colours: {
    Peach: {
      stock: 1,
      images: ["peach checkered shirt.jpeg"]
    }
  }
},
{
  id: 182,
  name: "Black Studded Shorts",
  category: "Jorts",
  price: 8000,
  sizes: ["M"],
  colours: {
    Black: {
      stock: 1,
      images: ["black studded shorts.jpeg"]
    }
  }
},
{
  id: 183,
  name: "Blue Studded Shorts",
  category: "Jorts",
  price: 8000,
  sizes: ["M"],
  colours: {
    Blue: {
      stock: 1,
      images: ["blue studded shorts.jpeg"]
    }
  }
},
  {
  id: 184,
  name: "Blue Studded Shorts 2",
  category: "Jorts",
  price: 8000,
  sizes: ["L"],
  colours: {
    Blue: {
      stock: 1,
      images: ["blue studded shorts 2.jpeg"]
    }
  }
},
{
  id: 185,
  name: "Black Studded Shorts 2",
  category: "Jorts",
  price: 8000,
  sizes: ["M"],
  colours: {
    Black: {
      stock: 1,
      images: ["black studded shorts 2.jpeg"]
    }
  }
},
{
  id: 186,
  name: "Grey Studded Shorts",
  category: "Jorts",
  price: 8000,
  sizes: ["L"],
  colours: {
    Grey: {
      stock: 1,
      images: ["grey studded shorts.jpeg"]
    }
  }
},
{
  id: 187,
  name: "Pink Kitty Shirt",
  category: "Crop shirts",
  price: 6000,
  sizes: ["S", "M"],
  colours: {
    Pink: {
      stock: 1,
      images: ["pink kitty shirt.jpeg"]
    }
  }
},
{
  id: 188,
  name: "Red Kitty Shirt",
  category: "Crop shirts",
  price: 6000,
  sizes: ["S", "M"],
  colours: {
    Red: {
      stock: 1,
      images: ["red kitty shirt.jpeg"]
    }
  }
},
{
  id: 189,
  name: "Black Girl Shirt",
  category: "Crop shirts",
  price: 6000,
  sizes: ["S", "M"],
  colours: {
    Black: {
      stock: 1,
      images: ["black girl shirt.jpeg"]
    }
  }
},
{
  id: 190,
  name: "Orange Bear Shirt",
  category: "Crop shirts",
  price: 6000,
  sizes: ["S", "M"],
  colours: {
    Orange: {
      stock: 1,
      images: ["orange bear shirt.jpeg"]
    }
  }
},
{
  id: 191,
  name: "Orange Kitty Shirt",
  category: "Crop shirts",
  price: 6000,
  sizes: ["S", "M"],
  colours: {
    Orange: {
      stock: 1,
      images: ["orange kitty shirt.jpeg"]
    }
  }
},
{
  id: 192,
  name: "Blue Kitty Shirt",
  category: "Crop shirts",
  price: 6000,
  sizes: ["S", "M"],
  colours: {
    Blue: {
      stock: 1,
      images: ["blue kitty shirt.jpeg"]
    }
  }
},
{
  id: 193,
  name: "Red Checkered Shirt",
  category: "Checkers crop shirt",
  price: 6500,
  sizes: ["S", "M"],
  colours: {
    Red: {
      stock: 1,
      images: ["red checkered shirt.jpeg"]
    }
  }
},
{
  id: 194,
  name: "Blue Capri",
  category: "capri jean",
  price: 8000,
  sizes: ["S", "M"],
  colours: {
    Blue: {
      stock: 1,
      images: ["blue capri 2.jpeg"]
    }
  }
},
{
  id: 195,
  name: "Black Capri",
  category: "capri jean",
  price: 8000,
  sizes: ["S", "M"],
  colours: {
    Black: {
      stock: 1,
      images: ["black capri 2.jpeg"]
    }
  }
},
{
  id: 196,
  name: "Peach Checkered Shirt",
  category: "Checkers crop shirt",
  price: 6500,
  sizes: ["S", "M"],
  colours: {
    Peach: {
      stock: 1,
      images: ["peach checkered shirt.jpeg"]
    }
  }
},
  {
  id: 197,
  name: "Polka Dot Set",
  category: "sets",
  price: 12000,
  sizes: ["S", "M"],
  colours: {
    "One Colour": {
      stock: 1,
      images: ["polka dot set.jpeg"]
    }
  }
},
];

// ======================================
// STORE ELEMENTS
// ======================================

let cart = JSON.parse(localStorage.getItem("bumbeaCart") || "[]");

const productGrid = document.getElementById("productGrid");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

function formatPrice(price) {
  return STORE.currency + price.toLocaleString("en-NG");
}

function productStock(product) {
  return Object.values(product.colours).reduce(
    (total, colour) => total + colour.stock, 0
  );
}

function imagePath(filename) {
  return filename ? encodeURI(filename) : "";
}

function imageFallback(image) {
  image.onerror = null;
  image.src = "https://placehold.co/500x600/fce4ef/9b5575?text=Bumbea";
}

// ======================================
// DISPLAY PRODUCTS
// ======================================

function displayProducts(category = "all") {
  if (!productGrid) return;

  const filtered = category === "all"
    ? products
    : products.filter(product => product.category === category);

  productGrid.innerHTML = filtered.map(product => {
    const stock = productStock(product);

    const firstColour = Object.values(product.colours)[0];
    const firstImage = firstColour?.images?.[0] || "";

    return `
      <article class="product-card">

        <div class="product-image">
        ${stock === 0 ? '<span class="sold-out-badge">SOLD OUT</span>' : ''}
          <img
            src="${imagePath(firstImage)}"
            alt="${product.name}"
            onerror="imageFallback(this)"
          >
        </div>

        <div class="product-info">
          <h3>${product.name}</h3>

          <p class="product-price">
            ${formatPrice(product.price)}
          </p>

          <p>${stock > 0 ? stock + " available" : "Sold out"}</p>

          <button
            class="add-button"
            onclick="openProduct(${product.id})"
            ${stock === 0 ? "disabled" : ""}
          >
            ${stock === 0 ? "SOLD OUT" : "VIEW PRODUCT"}
          </button>

        </div>
      </article>
    `;
  }).join("");
}

// ======================================
// PRODUCT DETAILS AND COLOUR GALLERY
// ======================================

const productModal = document.createElement("div");
productModal.id = "productModal";
productModal.className = "product-modal";
document.body.appendChild(productModal);

let selectedProduct = null;

function openProduct(productId) {
  selectedProduct = products.find(p => p.id === productId);

  if (!selectedProduct) return;

  const colours = Object.entries(selectedProduct.colours);

  const allAvailable = colours.find(
    ([name, data]) => data.stock > 0
  );

  if (!allAvailable) return;

  const [allColour] = allAvailable;
  const firstColour  = allColour;

  productModal.innerHTML = `
    <div class="product-modal-content">

      <button class="close-modal" onclick="closeProduct()">
        ×
      </button>

      <div id="productGallery"></div>

      <h2>${selectedProduct.name}</h2>

      <p class="product-price">
        ${formatPrice(selectedProduct.price)}
      </p>

      <label for="productColour">Choose your colour</label>

      <select id="productColour" onchange="changeColour()">
        ${colours.map(([colour, data]) => `
          <option
            value="${colour}"
            ${data.stock === 0 ? "disabled" : ""}
            ${colour === firstColour ? "selected" : ""}
          >
            ${colour} ${data.stock === 0 ? "(Sold Out)" : ""}
          </option>
        `).join("")}
      </select>

      <div id="colourStock"></div>

      ${selectedProduct.sizes.length ? `
        <label for="productSize">Choose your size</label>

        <select id="productSize">
          ${selectedProduct.sizes.map(size => `
            <option value="${size}">${size}</option>
          `).join("")}
        </select>
      ` : ""}

      <label for="productQuantity">Quantity</label>

      <input
        type="number"
        id="productQuantity"
        min="1"
        value="1"
      >

      <button class="add-button" onclick="addSelectedProduct()">
        ADD TO BAG
      </button>

    </div>
  `;

  productModal.classList.add("active");

  changeColour();
}

function changeColour() {
  const colour = document.getElementById("productColour").value;
  const variant = selectedProduct.colours[colour];

  const gallery = document.getElementById("productGallery");

  const photos = variant.images;

  gallery.innerHTML = photos.length
    ? `
      <div class="main-product-photo">
        <img
          id="mainVariantImage"
          src="${imagePath(photos[0])}"
          alt="${selectedProduct.name} ${colour}"
          onerror="imageFallback(this)"
        >
      </div>

      <div class="product-thumbnails">
        ${photos.map((photo, index) => `
          <img
            src="${imagePath(photo)}"
            alt="${colour} photo ${index + 1}"
            onclick="selectGalleryImage('${encodeURIComponent(photo)}')"
            onerror="this.style.display='none'"
          >
        `).join("")}
      </div>
    `
    : `
      <div class="main-product-photo">
        <p>Product photo coming soon</p>
      </div>
    `;

  document.getElementById("colourStock").textContent =
    `${variant.stock} available in ${colour}`;

  const quantityInput = document.getElementById("productQuantity");
  quantityInput.max = variant.stock;
  quantityInput.value = 1;
}

function selectGalleryImage(photo) {
  const mainImage = document.getElementById("mainVariantImage");

  if (mainImage) {
    mainImage.src = imagePath(decodeURIComponent(photo));
  }
}

function closeProduct() {
  productModal.classList.remove("active");
}

// ======================================
// ADD TO CART
// ======================================

function addSelectedProduct() {
  const colour = document.getElementById("productColour").value;
  const sizeElement = document.getElementById("productSize");
  const size = sizeElement ? sizeElement.value : "Not specified";

  const quantity = Number(
    document.getElementById("productQuantity").value
  );

  const available = selectedProduct.colours[colour].stock;

  if (!Number.isInteger(quantity) || quantity < 1) {
    alert("Please enter a valid quantity.");
    return;
  }

  const cartKey = `${selectedProduct.id}-${colour}-${size}`;

  const existingItem = cart.find(item => item.cartKey === cartKey);

  const alreadyAdded = existingItem ? existingItem.quantity : 0;

  if (alreadyAdded + quantity > available) {
    alert(`Only ${available} ${colour} item(s) are available.`);
    return;
  }

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      cartKey,
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      colour,
      size,
      quantity
    });
  }

  saveCart();
  updateCart();
  closeProduct();
  openCart();

}

// ======================================
// SAVE CART
// ======================================

function saveCart() {
  localStorage.setItem("bumbeaCart", JSON.stringify(cart));
}

// ======================================
// UPDATE CART
// ======================================

function updateCart() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartCount || !cartItems || !cartTotal) return;

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = totalQuantity;

  cartItems.innerHTML = cart.length
    ? cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>Colour: ${item.colour}</p>
          <p>Size: ${item.size}</p>
          <p>
            ${formatPrice(item.price)} × ${item.quantity}
          </p>
        </div>

        <button
          class="remove-item"
          onclick="removeFromCart('${item.cartKey}')"
        >
          Remove
        </button>
      </div>
    `).join("")
    : "<p>Your shopping bag is empty.</p>";

  cartTotal.textContent =
    "Total: " + formatPrice(totalPrice);
}

// ======================================
// REMOVE FROM CART
// ======================================

function removeFromCart(cartKey) {
  cart = cart.filter(item => item.cartKey !== cartKey);

  saveCart();
  updateCart();
}

// ======================================
// OPEN AND CLOSE CART
// ======================================

function openCart() {
  if (cartPanel) cartPanel.classList.add("open");
  if (overlay) overlay.classList.add("show");
}

function closeCart() {
  if (cartPanel) cartPanel.classList.remove("open");
  if (overlay) overlay.classList.remove("show");
}

document.getElementById("cartButton")
  ?.addEventListener("click", openCart);

document.getElementById("closeCart")
  ?.addEventListener("click", closeCart);

overlay?.addEventListener("click", closeCart);

// ======================================
// CATEGORY FILTER
// ======================================

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelector(".category.active")
      ?.classList.remove("active");

    button.classList.add("active");

    displayProducts(button.dataset.category);
  });
});

// ======================================
// ======================================
// PAYSTACK CHECKOUT
// ======================================

// Show or hide pickup and delivery fields
function updateDeliveryFields() {
  const selectedOption =
    document.querySelector('input[name="deliveryOption"]:checked')?.value;

  const pickupFields = document.getElementById("pickupFields");
  const deliveryFields = document.getElementById("deliveryFields");

  if (pickupFields) {
    pickupFields.style.display = selectedOption === "pickup" ? "block" : "none";
  }

  if (deliveryFields) {
    deliveryFields.style.display = selectedOption === "delivery" ? "block" : "none";
  }
}

document.querySelectorAll('input[name="deliveryOption"]').forEach(option => {
  option.addEventListener("change", updateDeliveryFields);
});

updateDeliveryFields();

// Same number checkbox
const samePhoneCheckbox = document.getElementById("samePhone");
const whatsappPhoneInput = document.getElementById("whatsappPhone");
const deliveryPhoneInput = document.getElementById("deliveryPhone");

samePhoneCheckbox?.addEventListener("change", () => {
  if (samePhoneCheckbox.checked) {
    deliveryPhoneInput.value = whatsappPhoneInput.value.trim();
    deliveryPhoneInput.readOnly = true;
  } else {
    deliveryPhoneInput.readOnly = false;
  }
});

whatsappPhoneInput?.addEventListener("input", () => {
  if (samePhoneCheckbox?.checked) {
    deliveryPhoneInput.value = whatsappPhoneInput.value.trim();
  }
});

// Paystack checkout
document.getElementById("checkoutButton")
  ?.addEventListener("click", async () => {
    if (!cart.length) {
      alert("Your shopping bag is empty!");
      return;
    }

    const email = prompt("Please enter your email address:");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const deliveryOption =
      document.querySelector('input[name="deliveryOption"]:checked')?.value || "pickup";

    let deliveryDetails = {
  method: "pickup",
  name: "",
  whatsappPhone: document.getElementById("pickupWhatsApp").value.trim(),
  phone: document.getElementById("pickupPhone").value.trim(),
  state: "",
  city: "",
  address: "",
  deliveryFee: 0
};

    if (deliveryOption === "delivery") {
      const name = document.getElementById("deliveryName").value.trim();
      const whatsappPhone = whatsappPhoneInput.value.trim();
      const phone = deliveryPhoneInput.value.trim();
      const state = document.getElementById("deliveryState").value.trim();
      const city = document.getElementById("deliveryCity").value.trim();
      const address = document.getElementById("deliveryAddress").value.trim();

      if (!name || !whatsappPhone || !phone || !state || !city || !address) {
        alert("Please complete all delivery details and phone numbers.");
        return;
      }

      const isPortHarcourt =
        state.toLowerCase().includes("rivers") &&
        city.toLowerCase().includes("port harcourt");

      deliveryDetails = {
        method: "delivery",
        name,
        whatsappPhone,
        phone,
        state,
        city,
        address,
        deliveryFee: isPortHarcourt ? 4000 : 5000
      };
    }
if (deliveryOption === "pickup") {
  if (!deliveryDetails.whatsappPhone || !deliveryDetails.phone) {
    alert("Please enter your WhatsApp number and call number for pickup.");
    return;
  }
}
    try {
      const response = await fetch(
        "/.netlify/functions/initialize-payment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            items: cart,
            delivery: deliveryDetails
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.data?.authorization_url) {
        throw new Error(result.message || "Payment could not be started.");
      }

      window.location.href = result.data.authorization_url;

    } catch (error) {
      alert(error.message || "Unable to connect to Paystack. Please try again.");
    }
  });
   
  

// ======================================
// WHATSAPP CONTACT LINKS
// ======================================


// ======================================
// COMPLAINT FORM
// ======================================

document.getElementById("complaintForm")
  ?.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const message = document.getElementById("customerMessage").value;

    const text =
      `Hello Bumbea, my name is ${name}.\n` +
      `Email: ${email}\n` +
      `Message: ${message}`;

    window.open(
      `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  });

// ======================================
// FOOTER YEAR
// ======================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ======================================
// INITIALISE STORE
// ======================================

displayProducts("__none__");
updateCart();
// CLEAR CART AFTER SUCCESSFUL PAYSTACK PAYMENT
(async function verifyPaidOrder() {
  const params = new URLSearchParams(window.location.search);
  const reference = params.get("reference");

  if (!reference) return;

  try {
    const response = await fetch("/.netlify/functions/verify-payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ reference })
    });

    const result = await response.json();

    if (response.ok && result.success) {
      cart = [];
      saveCart();
      updateCart();

      params.delete("reference");
      params.delete("trxref");

      const cleanUrl = window.location.pathname +
        (params.toString() ? "?" + params.toString() : "");

      window.history.replaceState({}, "", cleanUrl);

      alert("Payment successful! Thank you for shopping with Bumbea ❤️");
    }
  } catch (error) {
    console.error("Payment verification failed:", error);
  }
})();
// SHOP PAGE CATEGORY BUTTONS
const shopCategories = document.getElementById("shopCategories");
const isShopPage = window.location.pathname.endsWith("shop.html");

if (shopCategories && isShopPage) {
  const categories = [
    ["All Products", "all"],
    ["Trendings", "trending"],
    ["Gowns", "gowns"],
    ["Sets", "sets"],
    ["Two Piece", "two piece"],
    ["Jumpsuit", "jumpsuit"],
    ["Checkers Crop Shirt", "checkers crop shirt"],
    ["Crop Shirts", "crop shirts"],
    ["Basic Top", "basic top"],
    ["Baggy Jeans", "baggy jeans"],
    ["Jorts", "jorts"],
    ["Bumshort", "bumshort"],
    ["Classy Tops", "classy tops"],
    ["Leggings", "leggings"],
    ["Capri Jeans", "capri jeans"],
    ["Capri Pants", "capri pants"],
    ["Romper", "romper"]
  ];

  shopCategories.innerHTML = categories.map(([name, value]) =>
    `<button class="category" data-category="${value}">${name}</button>`
  ).join("");

  shopCategories.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;

    displayProducts(button.dataset.category);
  });
}

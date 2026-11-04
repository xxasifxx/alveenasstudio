// INTERNAL ONLY. Hard-cost and managed-wholesale benchmarks from the working rate card.
// Never import from src/: these figures must not ship to the browser.
export const internalPackageCosts: Record<string, Partial<Record<'oneDayHc' | 'oneDayManagedWholesale' | 'threeDayHc' | 'threeDayManagedWholesale', number>>> = {
  "PKG-01": {
    "oneDayHc": 5500,
    "oneDayManagedWholesale": 6325,
    "threeDayHc": 15500,
    "threeDayManagedWholesale": 17825
  },
  "PKG-02": {
    "oneDayHc": 19500,
    "oneDayManagedWholesale": 22425,
    "threeDayHc": 44000,
    "threeDayManagedWholesale": 50600
  },
  "PKG-03": {
    "oneDayHc": 31000,
    "oneDayManagedWholesale": 35650,
    "threeDayHc": 85000,
    "threeDayManagedWholesale": 97750
  },
  "PKG-04": {
    "oneDayHc": 11500,
    "oneDayManagedWholesale": 13225,
    "threeDayHc": 34000,
    "threeDayManagedWholesale": 39100
  },
  "PKG-05": {
    "oneDayHc": 28000,
    "oneDayManagedWholesale": 32200,
    "threeDayHc": 70000,
    "threeDayManagedWholesale": 80500
  },
  "PKG-06": {
    "oneDayHc": 37500,
    "oneDayManagedWholesale": 43125,
    "threeDayHc": 112500,
    "threeDayManagedWholesale": 129375
  },
  "PKG-07": {
    "oneDayHc": 28000,
    "oneDayManagedWholesale": 33600,
    "threeDayHc": 84500,
    "threeDayManagedWholesale": 160000
  },
  "PKG-08": {
    "oneDayHc": 65000,
    "oneDayManagedWholesale": 78000,
    "threeDayHc": 185000,
    "threeDayManagedWholesale": 349000
  },
  "PKG-09": {
    "oneDayHc": 87000,
    "oneDayManagedWholesale": 108750,
    "threeDayHc": 260000,
    "threeDayManagedWholesale": 490000
  }
}

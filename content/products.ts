import { productSchema } from "./schema";
import { entries, featuredIds } from "./product-entries";
import { details as nematicides } from "./product-details/nematicides";
import { details as fungicides } from "./product-details/fungicides";
import { details as otherPesticides } from "./product-details/other-pesticides";
import { details as growthRegulators } from "./product-details/growth-regulators";
import { details as fertilizers } from "./product-details/fertilizers";
import { details as salinityTreatments } from "./product-details/salinity-treatments";

const verifiedProductDetails = {
  ...nematicides,
  ...fungicides,
  ...otherPesticides,
  ...growthRegulators,
  ...fertilizers,
  ...salinityTreatments,
};

export const products = productSchema.array().parse(
  entries.map(([id, category, subtype, ar, en], index) => ({
    id,
    order: index + 1,
    category,
    ...(subtype ? { subtype } : {}),
    name: { ar, en },
    ...(featuredIds.has(id) ? { featured: true } : {}),
    ...verifiedProductDetails[id as keyof typeof verifiedProductDetails],
  })),
);

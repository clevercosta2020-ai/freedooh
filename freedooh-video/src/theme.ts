import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Montserrat (Google Fonts, OFL) servida localmente de public/fonts
export const fontFamily = "Montserrat";

for (const weight of ["500", "700", "900"]) {
  loadFont({
    family: fontFamily,
    url: staticFile(`fonts/Montserrat-${weight}.woff2`),
    weight,
  });
}

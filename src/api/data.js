import fs from "fs";
import { google } from "googleapis";
// import "dotenv/config"; // so it loads .env.local

const GOOGLE_CLIENT_EMAIL= 'brains-sheets@brains-school.iam.gserviceaccount.com'
const GOOGLE_PRIVATE_KEY= "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQD8C1gurtFpeG1k\n8A7Cag1xn+QfJvQwuugJCUt9+DJFWMPooBWbiz/eYPxRMcVjMzccQf8LdRsFfifg\nKvU4MpOCC/um710cLRL3DJCSD2cGrFWgR7JtgGI6DhgnGQ2oe21YJlGxpoILr+dE\n97afQ5LbwHKgtarhHxFeFgpl4lNLZHiJTG072xwRUCzEHSMBpPe38Nl4BEjoR9O1\nuOfGGL593lvmpzBsxwt23SI+MqMdcaddCv2VYJEQ3iqHnTJHMVJ81VHKlLv/oqWA\naK+KPOAFMhiIQSHxPEAeM4zMchrns2ot/PegguzTbd5sHZHZtbzqOnxFUEXqdfHV\nCL/Wza/pAgMBAAECggEACk9o/azhTF4UpIPE6MtHjkG3Bla0t78XkZIPpGEoJknP\npscQpzaap91CCQy/CTQtwZJKDXUOhEqhNTRwqEo6WkAk/NLPFWFbJJ+/FLh8U4uu\na4JvUDcnnX4Y2xWVZ1JYOlpD7n9UE8gP7vRupCRyoBpm3f/cc/3OOzHt3jXUSDHI\ny75rGKvcGKFJR7npKYUmIp7i1U6XBJIDj/0AvaoEmJD10VNE1fRscklyunJddMl8\nM6yBOrjRAPkQtxmOJWAa9p/vlvxQccYJ492UHvVqH3rmviruK/VMc8r3hIBr4wJ1\nO2+mxatBmYlj43jY4TU6mwbGnahc8evu6EVJCeQtsQKBgQD/ctMqND7jDzp/RH3i\nW9gw/R5VEzZ2NGhO6O9saZH+C4DKg2Ez1ToGz5L+How/xaTuUBDry/VFPm729Ant\ni6AEvgyv5vs2NlQnKA+gvNm8ORcuLmW2ndXh9ccytGUXiOwhd/cZ04O7mddmi1vK\npsnbvNC2tdnMR/GmB0657oplsQKBgQD8lqNjgxWmZ/841LjqHYcyNAjR/F4prgh+\n5Cb7UM3R8wvl8R4IOHbu7tiyM2JDrFClICadCgCrrfM8ZMVLWiFwbzCBntrtx6Mb\nY7nsSmTQqItVxaNhmKhfahfWIMtKQVKC0Muh+ANO/YA52H+Rsde8oKuil9UMo+au\nKfoFONMjuQKBgEZT25Uj+yhSGf3N4oZ+WL/r//zWJElY1lrbQIdtbTcu/Y9DqnA1\nxRr47PQvftdT17uQqYfxiB4/OReeSllu9mg31pBbHFBplrONEPhk5eEvKpWZSoGD\nZM4n92abSbW4CaKRP6OJmxv8F9Rwi534W1y22BNlb4gRSpM2MdN4u/uRAoGAZRYU\nRZsMaxBrv97CMk+m75yLex44wQ15MO81+pYYCNHwDRI2JqwSTQUhjA+sX9DyZWM8\nkNST+CEhmyXpH4LupwSYsQdWLpsa17dNjRcoyajqOmViQYjKuYTIDVYKhakm0Fun\nYybSjCY/zuaqBzDZWhAjIGsLRIfDpif+e2CGf2ECgYEA1EfeSC22ooX77AxfOGUi\nQu6lJxqdkvv6N4EzhAZm2H5byzDRaPY6tCBeP1etJgn44sCSXz2V7pBHfmY37/a9\nXkxzb0A2UtZMHx63gx1KMqil4KLxHDHsTTkQVAVKOztIAS0B9xJ5bZ9ZSkvuNe5O\noz/BUckhFNbtQmyFXRFN62s=\n-----END PRIVATE KEY-----\n"

export async function updateAppJson() {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: GOOGLE_CLIENT_EMAIL,
        private_key: GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
    });

    const sheets = google.sheets({ version: "v4", auth });
    const spreadsheetId = "1XT9f-PEn9PrvynuCdEK9BXGX23eIVeXo1fImaaV43YA"; // 🔑 your sheet

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "'APP Data'!A1:C100", // key | value | value2
    });

    const rows = response.data.values || [];

    // Convert rows to structured JSON
    const result = {};
    rows.slice(1).forEach(([key, value, value2]) => {
      if (!key) return;

      if (key === "importantDates") {
        if (!result.importantDates) result.importantDates = [];
        result.importantDates.push({ title: value, date: value2 });
      } else {
        result[key] = value;
      }
    });
// console.log(result);
    // Write result into app.json
    fs.writeFileSync("src/app.json", JSON.stringify(result, null, 2));
    console.log("✅ app.json updated from Google Sheets");
  } catch (err) {
    console.error("❌ Failed to update app.json", err);
    // process.exit(1);
  }
}

// Run when file is executed
// updateAppJson();

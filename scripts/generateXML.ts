import fs from "node:fs/promises";
import path from "node:path";

import { getUserProfileInfo } from "../services/profile.service";
import { getUserInvestments } from "@/services/investment.service";
import { generateInvestments } from "./generateInvestments";
import { generateCSV } from "./generateCSV";

const generateXML = async () => {
  const userId = process.env.USER_ID;

  if (!userId) {
    throw new Error("BRAK USER ID");
  }

  const user = await getUserProfileInfo(userId);

  if (!user) {
    throw new Error("Nie znaleziono użytkownika");
  }

  const userInvestments = await getUserInvestments(userId);

  const dataSets = await generateInvestments({
    user,
    investments: userInvestments,
  });

  await generateCSV({ investments: userInvestments });

  const content = `<?xml version="1.0" encoding="UTF-8"?>

<ns2:datasets xmlns:ns2="urn:otwarte-dane:harvester:1.13" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">

${dataSets.join("\n")}

</ns2:datasets>`;

  const filePath = path.join(process.cwd(), "public", "test.xml");

  await fs.writeFile(filePath, content, "utf-8");

  console.log("Plik XML zapisany");
};

generateXML();

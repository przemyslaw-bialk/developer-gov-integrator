import fs from "node:fs/promises";
import path from "node:path";

import { getUserProfileInfo } from "../services/profile.service";

const generateXML = async () => {
  const userId = process.env.USER_ID;
  const date = new Date();

  const currentYear = date.getFullYear();
  console.log(currentYear);

  if (!userId) {
    throw new Error("BRAK USER ID");
  }

  const user = await getUserProfileInfo(userId);

  if (!user) {
    throw new Error("Nie znaleziono użytkownika");
  }

  /* ------------------------------------------CONTENT------------------------------------------------ */
  const content = `<?xml version="1.0" encoding="UTF-8"?>

<ns2:datasets xmlns:ns2="urn:otwarte-dane:harvester:1.13" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dataset status="published">
    <extIdent>${user.email}</extIdent>
    <title>
      <polish>Ceny ofertowe mieszkań dewelopera ${user.developerName} w ${currentYear}</polish>
      <english>Offer prices of apartments of ${user.developerName} in ${currentYear}</english>
    </title>

    <description>
      <polish>
        Zbiór danych zawiera informacje o cenach ofertowych mieszkań dewelopera ${user.developerName} udostępniane zgodnie z art. 19b. ust. 1 Ustawy z dnia 20 maja 2021 r. o ochronie praw nabywcy lokalu mieszkalnego lub domu jednorodzinnego oraz Deweloperskim Funduszu Gwarancyjnym.
      </polish>
      <english>
        The dataset contains information on offer prices of apartments of ${user.developerName} made available in accordance with art. 19b. ust. 1 of the Act of 20 May 2021 on the protection of the rights of purchasers of residential premises or single-family houses and the Developers Guarantee Fund.
      </english>
    </description>

    <updateFrequency>daily</updateFrequency>

    <hasDynamicData>false</hasDynamicData>
    <hasHighValueData>true</hasHighValueData>
    <hasHighValueDataFromEuropeanCommissionList>false</hasHighValueDataFromEuropeanCommissionList>
    <hasResearchData>false</hasResearchData>

    <categories>
      <category>ECON</category>
    </categories>

    <resources>
      
      <resource status="published">
        <extIdent>sdizpc_piotr_cywinski_nr1</extIdent>
        <url>https://dane.sdizpc.pl/ceny-ofertowe-mieszkan-sdizpc-2026-09-22.csv</url>
        <title>
          <polish>Ceny ofertowe mieszkań dewelopera SDIZPC - Sprzedaż doradztwo i zarządzanie Piotr Cywiński 2026-09-22</polish>
          <english>Offer prices for developer's apartments SDIZPC - Sprzedaż doradztwo i zarządzanie Piotr Cywiński 2026-09-22</english>
        </title>
        <description>
          <polish>Dane dotyczące cen ofertowych mieszkań dewelopera ${user.developerName} udostępnione 2026-09-22 zgodnie z art. 19b. ust. 1 Ustawy z dnia 20 maja 2021 r. o ochronie praw nabywcy lokalu mieszkalnego lub domu jednorodzinnego oraz Deweloperskim Funduszu Gwarancyjnym.</polish>
          <english>Data on offer prices of apartments of the developer ${user.developerName} made available 2026-09-22 in accordance with art. 19b. ust. 1 of the Act of 20 May 2021 on the protection of the rights of purchasers of residential premises or single-family houses and the Developers Guarantee Fund.</english>
        </description>
        <availability>local</availability>
        <dataDate>2026-09-22</dataDate>
        <specialSigns>
          <specialSign>X</specialSign>
        </specialSigns>
        <hasDynamicData>false</hasDynamicData>
        <hasHighValueData>true</hasHighValueData>
        <hasHighValueDataFromEuropeanCommissionList>false</hasHighValueDataFromEuropeanCommissionList>
        <hasResearchData>false</hasResearchData>
        <containsProtectedData>false</containsProtectedData>
      </resource>
    </resources>
   
    <tags>
      <tag lang="pl">Deweloper</tag>
    </tags>
  </dataset>

</ns2:datasets>`;

  const filePath = path.join(process.cwd(), "public", "test.xml");

  try {
    await fs.writeFile(filePath, content, "utf-8");
    console.log("plik zapisany");
  } catch (error) {
    console.error(error);
    throw error;
  }
};

generateXML();

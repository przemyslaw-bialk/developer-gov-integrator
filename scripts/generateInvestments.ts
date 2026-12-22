import { getInvestmentApartments } from "@/services/apartment.service";

type Props = {
  user: {
    email: string;
    developerName: string;
  };
  investments: {
    _id: string;
    name: string;
  }[];
};

export const generateInvestments = async ({ user, investments }: Props) => {
  const date = new Date();
  const currentYear = date.getFullYear();
  const currentDate = date.toISOString().slice(0, 10);

  const dataSets = [];

  for (const investment of investments) {
    const apartments = await getInvestmentApartments(investment._id);

    const resources = apartments.map((apartment) => {
      return `
        <resource status="published">
          <extIdent>${apartment._id}</extIdent>

          <url>https://twoja-domena.pl/csv/${investment._id}/${apartment._id}.csv</url>

          <title>
            <polish>Mieszkanie ${apartment.apartmentNumber} - ${investment.name}</polish>
            <english>Apartment ${apartment.apartmentNumber} - ${investment.name}</english>
          </title>

          <description>
            <polish>
              Dane dotyczące mieszkania ${apartment.apartmentNumber} w inwestycji ${investment.name}.
            </polish>
            <english>
              Data concerning apartment ${apartment.apartmentNumber} in investment ${investment.name}.
            </english>
          </description>

          <availability>local</availability>
          <dataDate>${currentDate}</dataDate>

          <specialSigns>
            <specialSign>X</specialSign>
          </specialSigns>

          <hasDynamicData>false</hasDynamicData>
          <hasHighValueData>true</hasHighValueData>
          <hasHighValueDataFromEuropeanCommissionList>false</hasHighValueDataFromEuropeanCommissionList>
          <hasResearchData>false</hasResearchData>
          <containsProtectedData>false</containsProtectedData>
        </resource>
      `;
    });

    const dataSet = `
      <dataset status="published">
        <extIdent>${investment._id}</extIdent>

        <title>
          <polish>Ceny ofertowe mieszkań - ${investment.name} - ${currentYear}</polish>
          <english>Offer prices of apartments - ${investment.name} - ${currentYear}</english>
        </title>

        <description>
          <polish>
            Zbiór danych zawiera informacje o cenach ofertowych mieszkań dewelopera ${user.developerName} w inwestycji ${investment.name}.
          </polish>
          <english>
            The dataset contains information on offer prices of apartments of ${user.developerName} in investment ${investment.name}.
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
          ${resources.join("\n")}
        </resources>

        <tags>
          <tag lang="pl">Deweloper</tag>
        </tags>
      </dataset>
    `;

    dataSets.push(dataSet);
  }

  return dataSets;
};

// oblicz wartosc wszystkich mieszkan dla danej inwestycji
// const loops = () => {
//   for (const investment of investments) {
//     console.log(investment.name);
//     let totalInvestmentPrice = 0;

//     for (const apartment of investment.apartments) {
//       totalInvestmentPrice = totalInvestmentPrice + apartment.price;
//     }
//     console.log(totalInvestmentPrice);
//   }
// };

// loops();

// laczna wartosc wszysktich mieszkan i laczna liczbe wszystkiuch meiszkan

// const loops = () => {
//   // laczna suma wszystkich mieszkan = 5;
//   // laczna wartosc wsyzsktich meiszkan = 10000pln

//   let numberOfApartments = 0;
//   let totalValueOfAllApartments = 0;

//   for (const investment of investments) {
//     const inevstmentApartment = investment.apartments;
//     numberOfApartments = numberOfApartments + inevstmentApartment.length;

//     for (const apartment of inevstmentApartment) {
//       const apartmentPrice = apartment.price;

//       totalValueOfAllApartments = totalValueOfAllApartments + apartmentPrice;
//     }
//   }

//   console.log(numberOfApartments, totalValueOfAllApartments);
// };

// loops();

// dla kazdej inwestycji wyswietl nazwe inwestycji, liczbe mieszkan, laczna wartosc mieszkans, srednia cene mieszkania
// const loops = () => {
//   // Osiedle Słoneczne
//   // Liczba mieszkań: 2
//   // Łączna wartość: 850000 zł
//   // Średnia cena: 425000 zł
//   let numberOfApartments = 0;

//   for (const investment of investments) {
//     let totalValueOfApartments = 0;
//     console.log(investment.name);

//     numberOfApartments = investment.apartments.length;
//     console.log("liczba mieszkan: " + numberOfApartments);

//     for (const apartment of investment.apartments) {
//       totalValueOfApartments = totalValueOfApartments + apartment.price;
//     }

//     const averagePrice = totalValueOfApartments / numberOfApartments;

//     console.log("wartosc mieszkan: " + totalValueOfApartments);
//     console.log("srednia cena: " + averagePrice);
//   }
// };

// loops();

/* Napisz funkcję loops(), która dla każdej inwestycji osobno wyświetli:
1. Nazwę inwestycji.
2. Liczbę wszystkich mieszkań.
3. Liczbę mieszkań dostępnych (AVAILABLE).
4. Liczbę mieszkań zarezerwowanych (RESERVED).
5. Liczbę mieszkań sprzedanych (SOLD).
6. Łączną wartość wszystkich mieszkań. */

// return
// nowa przystan
// liczba wszystkich mieszkan - 5
// liczba mieszkan dostepnych - 2
// liczba mieszkan zarezerowwnaych - 1
// liczba mieszkan sprzedanych - 2
// laczna wartosc wszystkich mieszkan - 2134141

// const loops = () => {
//   for (const investment of investments) {
//     console.log(investment.name);
//     console.log("liczba wszystkich meiszkan: " + investment.apartments.length);

//     let availabelApartments = 0;
//     let reservedApartments = 0;
//     let totalPriceOfApartments = 0;
//     for (const apartment of investment.apartments) {
//       const status = apartment.status;
//       totalPriceOfApartments = totalPriceOfApartments + apartment.price;
//       if (status === "AVAILABLE") {
//         availabelApartments = availabelApartments + 1;
//       }
//       if (status === "RESERVED") {
//         reservedApartments = reservedApartments + 1;
//       }
//     }
//     console.log("liczba mieszkan dostepnych " + availabelApartments);
//     console.log("liczba mieszkan zarezerwowoanych " + reservedApartments);
//     console.log(
//       "liczba mieszkan sprzedancyh ",
//       investment.apartments.length - availabelApartments - reservedApartments,
//     );
//     console.log("laczna wartosc inwestycji: " + totalPriceOfApartments);
//   }
// };

// loops();

const investments = [
  {
    name: "Osiedle Słoneczne",
    apartments: [
      { number: "A1", price: 400000, status: "AVAILABLE" },
      { number: "A2", price: 450000, status: "SOLD" },
      { number: "A3", price: 420000, status: "RESERVED" },
      { number: "A4", price: 390000, status: "AVAILABLE" },
    ],
  },
  {
    name: "Nowa Przystań",
    apartments: [
      { number: "B1", price: 500000, status: "SOLD" },
      { number: "B2", price: 550000, status: "AVAILABLE" },
      { number: "B3", price: 600000, status: "RESERVED" },
      { number: "B4", price: 580000, status: "SOLD" },
      { number: "B5", price: 530000, status: "AVAILABLE" },
    ],
  },
];
/* Dla każdej inwestycji wyświetl tylko mieszkania, które są dostępne (AVAILABLE) i kosztują mniej niż 500 000 zł. */

// const loops = () => {
//   for (const investment of investments) {
//     console.log(investment.name);
//     console.log("mieszkania dostepne pozniej 500 000pln:");

//     for (const apartment of investment.apartments) {
//       if (apartment.status === "AVAILABLE" && apartment.price < 500000) {
//         console.log(apartment);
//       }
//     }
//   }
// };

// loops();

/*Dla każdej inwestycji:
1. Znajdź najdroższe dostępne mieszkanie (AVAILABLE).
2. Wyświetl jego numer i cenę.
3. Jeżeli inwestycja nie ma dostępnych mieszkań, wyświetl komunikat: Brak dostępnych mieszkań. */

// const loops = () => {
//   for (const investment of investments) {
//     console.log(investment.name);

//     let mostExpensiveApartment;

//     for (const apartment of investment.apartments) {
//       if (apartment.status === "AVAILABLE") {
//         if (
//           !mostExpensiveApartment ||
//           apartment.price > mostExpensiveApartment.price
//         ) {
//           mostExpensiveApartment = apartment;
//         }
//       }
//     }

//     if (mostExpensiveApartment) {
//       console.log(
//         `Najdroższe dostępne mieszkanie: ${mostExpensiveApartment.number} - ${mostExpensiveApartment.price} zł`,
//       );
//     } else {
//       console.log("Brak dostępnych mieszkań");
//     }
//   }
// };

// loops();

/* Zadanie: Napisz funkcję, która wyszuka mieszkanie o numerze "B3" we wszystkich inwestycjach.*/
// const loops = (apartmentNumber) => {
//   let foundApartment = null;
//   let foundInvestment = null;

//   for (const investment of investments) {
//     for (const apartment of investment.apartments) {
//       if (apartment.number === apartmentNumber) {
//         foundApartment = apartment;
//         foundInvestment = investment;
//       }
//     }
//   }

//   if (foundApartment) {
//     console.log("Znaleziono mieszkanie!");
//     console.log(`Inwestycja: ${foundInvestment.name}`);
//     console.log(`Numer mieszkania: ${foundApartment.number}`);
//     console.log(`Cena: ${foundApartment.price} zł`);
//     console.log(`Status: ${foundApartment.status}`);
//   } else {
//     console.log("Nie znaleziono mieszkania.");
//   }
// };

// loops("A1");

/* najtansze, najdrozsze mieszkanie) */
const loops = () => {
  for (const investment of investments) {
    let cheapestApartment = investment.apartments[0];
    let mostExpensiveApartment = investment.apartments[0];

    for (const apartment of investment.apartments) {
      if (apartment.price < cheapestApartment.price) {
        cheapestApartment = apartment;
      }

      if (apartment.price > mostExpensiveApartment.price) {
        mostExpensiveApartment = apartment;
      }
    }

    console.log("Inwestycja:", investment.name);
    console.log("Najtańsze:", cheapestApartment);
    console.log("Najdroższe:", mostExpensiveApartment);
  }
};

loops();

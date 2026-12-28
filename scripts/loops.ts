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

const investments = [
  {
    name: "Osiedle Słoneczne",
    apartments: [
      { number: "A1", price: 1400000, status: "AVAILABLE" },
      { number: "A2", price: 450000, status: "SOLD" },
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
      { number: "B6", price: 590000, status: "AVAILABLE" },
    ],
  },
];
/* najtansze, najdrozsze mieszkanie) */
// const loops = () => {
//   for (const investment of investments) {
//     let cheapestApartment = investment.apartments[0];
//     let mostExpensiveApartment = investment.apartments[0];

//     for (const apartment of investment.apartments) {
//       if (apartment.price < cheapestApartment.price) {
//         cheapestApartment = apartment;
//       }

//       if (apartment.price > mostExpensiveApartment.price) {
//         mostExpensiveApartment = apartment;
//       }
//     }

//     console.log("Inwestycja:", investment.name);
//     console.log("Najtańsze:", cheapestApartment);
//     console.log("Najdroższe:", mostExpensiveApartment);
//   }
// };

// loops();

/* znajdz inwestycje z najwieszka iloscia dostepnych mieszkan */

// zapetlic po inwestyycjach
// zapetlic mieszkaniach
// policzyc ilosc dsotepnych mieszkan dla kazdej inwestycji po statusie AVAILABLE
// przpysiac pierwsza inwestycje jako startowa
// porownywac jej ilosc dostepnych mieszkan z iloscia mieszkan obecnej inwestycji
// const loops = () => {
//   let investmentWithMostAvailableApartments = investments[0];
//   let maxAvailableApartmnets = 0;

//   for (const investment of investments) {
//     let availableApartments = 0;
//     for (const apartment of investment.apartments) {
//       if (apartment.status === "AVAILABLE") {
//         availableApartments = availableApartments + 1;
//       }
//     }
//     if (maxAvailableApartmnets < availableApartments) {
//       maxAvailableApartmnets = availableApartments;
//       investmentWithMostAvailableApartments = investment;
//     }
//   }

//   console.log(investmentWithMostAvailableApartments);
// };

// loops();

/* Znajdź inwestycję, która ma największą łączną wartość dostępnych mieszkań. */
// const loops = () => {
//   let mostExpensiveInvestment = investments[0];
//   let maxPriceOfAvailableApartments = 0;

//   for (const investment of investments) {
//     let priceOfAvailableApartments = 0;

//     for (const apartment of investment.apartments) {
//       if (apartment.status === "AVAILABLE") {
//         priceOfAvailableApartments =
//           priceOfAvailableApartments + apartment.price;
//       }
//     }

//     if (priceOfAvailableApartments > maxPriceOfAvailableApartments) {
//       maxPriceOfAvailableApartments = priceOfAvailableApartments;
//       mostExpensiveInvestment = investment;
//     }
//   }
//   console.log(mostExpensiveInvestment);
// };

// loops();

// - jest przynajmniej jedno mieszkanie dostępne (AVAILABLE),
// - średnia cena dostępnych mieszkań przekracza 450 000 zł.

// 1 znajdz inwestycje ktora ma jakikolwiek status available

// const loops = () => {
//   for (const investment of investments) {
//     let totalPriceOfApartments = 0;
//     let totalQtnOfApartments = 0;
//     let averagePrice = 0;

//     for (const apartment of investment.apartments) {
//       if (apartment.status === "AVAILABLE") {
//         totalPriceOfApartments = totalPriceOfApartments + apartment.price;
//         totalQtnOfApartments = totalQtnOfApartments + 1;
//       }
//     }

//     averagePrice = totalPriceOfApartments / totalQtnOfApartments;

//     if (totalPriceOfApartments > 0 && averagePrice > 450000) {
//       console.log(
//         `${investment.name} - available: ${totalQtnOfApartments} - average price: ${averagePrice}`,
//       );
//     }
//   }
// };

// loops();

/* Znajdź najdroższe dostępne mieszkanie w całym portfolio, ale tylko w inwestycjach, w których średnia cena dostępnych mieszkań przekracza 450 000 zł.*/

// loop over all apartmnets

// mostExpensiveFlat  poza petla zmienna

// const loops = () => {
//   for (const investment of investments) {
//     let totalPriceOfAvailableApartments = 0;
//     let totalQtnOfAvialbleApartments = 0;
//     let averagePriceOfAvaliableApartments = 0;
//     let mostExpensiveApartment;

//     for (const apartment of investment.apartments) {
//       if (
//         apartment.status === "AVAILABLE" &&
//         (!mostExpensiveApartment ||
//           apartment.price > mostExpensiveApartment.price)
//       ) {
//         mostExpensiveApartment = apartment;
//       }
//       if (apartment.status === "AVAILABLE") {
//         totalPriceOfAvailableApartments =
//           totalPriceOfAvailableApartments + apartment.price;
//         totalQtnOfAvialbleApartments = totalQtnOfAvialbleApartments + 1;
//       }
//     }
//     averagePriceOfAvaliableApartments =
//       totalPriceOfAvailableApartments / totalQtnOfAvialbleApartments;

//     if (averagePriceOfAvaliableApartments > 450000) {
//       console.log(mostExpensiveApartment);
//     }
//   }
// };

// loops();

const orders = [
  {
    id: 1,
    customer: "Jan",
    products: [
      { name: "Laptop", price: 3500, quantity: 1 },
      { name: "Mysz", price: 120, quantity: 2 },
    ],
    status: "COMPLETED",
  },
  {
    id: 2,
    customer: "Anna",
    products: [
      { name: "Monitor", price: 900, quantity: 2 },
      { name: "Klawiatura", price: 250, quantity: 1 },
    ],
    status: "COMPLETED",
  },
  {
    id: 3,
    customer: "Piotr",
    products: [
      { name: "Laptop", price: 4200, quantity: 1 },
      { name: "Podkładka", price: 50, quantity: 3 },
    ],
    status: "PENDING",
  },
  {
    id: 4,
    customer: "Kasia",
    products: [
      { name: "Telefon", price: 2800, quantity: 1 },
      { name: "Słuchawki", price: 300, quantity: 2 },
    ],
    status: "COMPLETED",
  },
  {
    id: 5,
    customer: "Marek",
    products: [
      { name: "Monitor", price: 1100, quantity: 1 },
      { name: "Laptop", price: 3800, quantity: 1 },
    ],
    status: "CANCELLED",
  },
];

/* Napisz funkcję, która:
1. Przechodzi przez wszystkie zamówienia.
2. Bierze pod uwagę wyłącznie zamówienia ze statusem COMPLETED.
3. Oblicza całkowitą wartość każdego zamówienia 
4. Znajduje klienta, którego zamówienie miało największą wartość.
5. Oblicza łączną wartość wszystkich zrealizowanych zamówień. */

// loop over order, check status of order COMPLETED
const loops = () => {
  let mostExpensiveOrder = 0;
  let sumOfAllOrders = 0;
  let clientWhoSpentTheMost;

  for (const order of orders) {
    let sum = 0;
    if (order.status === "COMPLETED") {
      for (const product of order.products) {
        sum = sum + product.price * product.quantity;
      }
      sumOfAllOrders = sumOfAllOrders + sum;
      if (sum > mostExpensiveOrder) {
        mostExpensiveOrder = sum;
        clientWhoSpentTheMost = order.customer;
      }
      console.log(`calkowita wartosc zmaowineia: ${sum}`);
    }
  }
  console.log(
    `najdrozsze zamowineie wynosi ${mostExpensiveOrder}, tyle wydal ${clientWhoSpentTheMost}`,
  );
  console.log(`wartosc wyszstkich zmaowine wynosi: ${sumOfAllOrders}`);
};

loops();

const Dooodleimage = {
  "christmas": "/oco-news/assets/special/OCO_Christmas.png",
  "halloween": "/oco-news/assets/special/OCO_Halloween.png",
  "peace": "/oco-news/assets/special/OCO_Peace.png",
  "birthday": "/oco-news/assets/special/OCO_Birthday.png",
  "belgium": "/oco-news/assets/special/OCO_Belgium.png",
  "belgiumGP": "/oco-news/assets/special/OCO_BelgiumGP.webp",
  "2027newYear": "/oco-news/assets/special/OCO_2027.webp"
};

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth();
const day = today.getDate();

const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

async function getHoliday(name) {

  const response = await fetch(`https://nagerholidays.com/api/v4/Holidays/be/${year}`);

  const holidays = await response.json();

  return holidays.find(holiday => holiday.name === name);
  
};

const christmas = await getHoliday("Christmas Day");
const wapenstilstand = await getHoliday("Armistice Day");
const belgiumDay = await getHoliday("Belgian National Day");
const newYears = await getHoliday("New Year's Day");

/* Months in JS are zero-index */
/*
    JAN = 0 
    FEB = 1
    MAR = 2
    APR = 3
    MAY = 4
    JUN = 5
    JUL = 6
    AUG = 7
    SEP = 8
    OCT = 9
    NOV = 10
    DEC = 11
*/

const ocoDoodles = [
  {
    date: christmas.date,
    Dooodleimage: 'christmas'
  },
  {
    date: `${year}-10-31`,
    Dooodleimage: 'halloween'
  },
  {
    date: wapenstilstand.date,
    Dooodleimage: 'peace'
  },
  {
    month: 3,
    day: 23,
    Dooodleimage: 'birthday'
  },
  {
    date: belgiumDay.date,
    Dooodleimage: 'belgium'
  },
  {
    month: 6,
    day: 25,
    Dooodleimage: 'belgiumGP'
  },
  {
    date: newYears.date,
    Dooodleimage: '2027newYear'
  }
];

console.log("Current month:",month)
console.log("Current day:",day)
console.log ("Current date:",date)

const specialLogo = ocoDoodles.find(doodle =>
  doodle.date === date || (doodle.month === month && doodle.day === day)
);

const logo = document.querySelector(".logo");


if (specialLogo) {
  logo.src = Dooodleimage[specialLogo.Dooodleimage];
};
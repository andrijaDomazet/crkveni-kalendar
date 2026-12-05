// Racunanje kalendara bez React-a: praznici u mesecu, postovi, Uskrs i pokretni praznici.
// Koriste ga CalendarProvider (web i app) i serverski kod (kartice za deljenje, stranica dana).
import {
  blackDays,
  calendarYears,
  daysIsNotPost,
  daysIsPost,
  easterDays,
  idsMonths,
  manualDateEaster,
  redDaysId,
} from "../components/Calendar/calendar-data/calendar-data";
import news2 from "../components/Calendar/calendar-data/all__news4.json";

// Isto kao toMidnightTs iz utility.js; ovde je lokalno da modul ne vuce React i klijentske delove.
const toMidnightTs = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
const toTs = (y, m, d) => new Date(y, m, d).setHours(0, 0, 0, 0);

export const getEasterDay = (year) =>
  new Date(`${year}-${manualDateEaster[year - 2020]}`);

export const getPetrovPostStart = (easterDay) =>
  new Date(easterDay).setDate(new Date(easterDay).getDate() + 57);

export function buildPostLookup(year, easterDay, petrovPostStartDate) {
  const bozicniPostStartTs = toTs(year, 10, 28);
  const bozicniPostEndTs = toTs(year, 0, 6);
  const petrovPostStartTs = toMidnightTs(new Date(petrovPostStartDate));
  const petrovPostEndTs = toTs(year, 6, 11);
  const gospojinskiPostStartTs = toTs(year, 7, 14);
  const gospojinskiPostEndTs = toTs(year, 7, 27); // 28. avgust (Velika Gospojina) nije posni dan, osim srede/petka

  const easterTs = toTs(
    easterDay.getFullYear(),
    easterDay.getMonth(),
    easterDay.getDate(),
  );
  const startEasterTs = toTs(
    easterDay.getFullYear(),
    easterDay.getMonth(),
    easterDay.getDate() - 48,
  );
  const endEasterTs = toTs(
    easterDay.getFullYear(),
    easterDay.getMonth(),
    easterDay.getDate() - 1,
  );

  const notPostSet = new Set(daysIsNotPost.map(([m, d]) => toTs(year, m, d)));
  const isPostSet = new Set(daysIsPost.map(([m, d]) => toTs(year, m, d)));

  // Mrsna sedmica posle Božića
  const bozicTs = toTs(year, 0, 7);
  const bozicDay = new Date(bozicTs).getDay(); // 0 = ned ... 6 = sub
  const daysToMonday = (8 - bozicDay) % 7 || 7; // prvi ponedeljak POSLE Božića
  const mrsnoPosleBozicaEndTs = toTs(year, 0, 7 + daysToMonday + 6); // nedelja te sedmice

  const ey = easterDay.getFullYear();
  const em = easterDay.getMonth();
  const ed = easterDay.getDate();

  const bludniSinTs = toTs(ey, em, ed - 63); // Nedelja o bludnom sinu
  const mrsnaSedmicaStartTs = toTs(ey, em, ed - 69); // ponedeljak pre nje
  const svetlaSedmicaEndTs = toTs(ey, em, ed + 7); // Tomina nedelja
  return {
    bozicniPostStartTs,
    bozicniPostEndTs,
    petrovPostStartTs,
    petrovPostEndTs,
    gospojinskiPostStartTs,
    gospojinskiPostEndTs,
    startEasterTs,
    endEasterTs,
    easterTs,
    svetlaSedmicaEndTs,
    notPostSet,
    isPostSet,
    bozicTs,
    mrsnoPosleBozicaEndTs,
    bludniSinTs,
    mrsnaSedmicaStartTs,
  };
}

// Vraca funkciju koja za dan (timestamp ili datum) kaze da li je post ("post" ili "").
export function makeSetPostDays(postLookup) {
  return (dateInfo) => {
    const ts =
      typeof dateInfo === "number"
        ? dateInfo
        : new Date(dateInfo).setHours(0, 0, 0, 0);
    const {
      bludniSinTs,
      mrsnaSedmicaStartTs,
      bozicTs,
      mrsnoPosleBozicaEndTs,
      bozicniPostStartTs,
      bozicniPostEndTs,
      startEasterTs,
      endEasterTs,
      easterTs,
      svetlaSedmicaEndTs,
      petrovPostStartTs,
      petrovPostEndTs,
      gospojinskiPostStartTs,
      gospojinskiPostEndTs,
      notPostSet,
      isPostSet,
    } = postLookup;

    if (ts >= bozicniPostStartTs || ts <= bozicniPostEndTs) return "post";
    if (ts >= startEasterTs && ts <= endEasterTs) return "post";
    if (ts >= petrovPostStartTs && ts <= petrovPostEndTs) return "post";
    if (ts >= gospojinskiPostStartTs && ts <= gospojinskiPostEndTs)
      return "post";

    const day = new Date(ts).getDay();

    // Neposni dani nakon Božića — od Božića do prve nedjelje (uključujući nedjelju)
    if (ts >= bozicTs && ts <= mrsnoPosleBozicaEndTs) {
      return isPostSet.has(ts) ? "post" : "";
    }

    // Mrsna sedmica: od ponedeljka posle Nedelje o mitaru i fariseju do Nedelje o bludnom sinu
    if (ts >= mrsnaSedmicaStartTs && ts <= bludniSinTs) {
      return isPostSet.has(ts) ? "post" : "";
    }
    // Svetla sedmica: od Vaskrsa do Tomine nedelje
    if (ts >= easterTs && ts <= svetlaSedmicaEndTs) {
      return isPostSet.has(ts) ? "post" : "";
    }
    // Petrovske poklade — sreda i petak u sedmici prije početka posta
    const petrovPostaDateObj = new Date(petrovPostStartTs);
    const dayOfWeek = petrovPostaDateObj.getDay();
    const daysBackToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    const thisMonday = toTs(
      petrovPostaDateObj.getFullYear(),
      petrovPostaDateObj.getMonth(),
      petrovPostaDateObj.getDate() - daysBackToMonday,
    );

    const petrovPokladeStartTs =
      dayOfWeek === 1 ? thisMonday - 7 * 24 * 60 * 60 * 1000 : thisMonday;

    if (ts >= petrovPokladeStartTs && ts < petrovPostStartTs) return "";

    if ((day === 3 || day === 5) && !notPostSet.has(ts)) return "post";
    if (isPostSet.has(ts)) return "post";

    return "";
  };
}

export function getTargetSundayBeforeChristmas(year) {
  // broj nedelja (Sunday) u periodu 1–6. januar naredne godine
  const nextYear = Number(year) + 1;
  let sundayCount = 0;

  for (let d = 1; d <= 6; d++) {
    const date = new Date(nextYear, 0, d);
    if (date.getDay() === 0) sundayCount++;
  }

  // poslednja i pretposlednja nedelja u decembru tekuće godine
  const lastSundayOfDecember = (() => {
    const d = new Date(year, 11, 31);
    d.setDate(d.getDate() - d.getDay()); // vraća na nedelju
    d.setHours(0, 0, 0, 0);
    return d;
  })();

  if (sundayCount === 1) {
    return lastSundayOfDecember;
  }

  // sundayCount === 0
  const secondLastSunday = new Date(lastSundayOfDecember);
  secondLastSunday.setDate(lastSundayOfDecember.getDate() - 7);
  return secondLastSunday;
}

export function getSundaysBeforeChristmas(year) {
  const result = [];
  const result1 = [];
  const result2 = [];
  const nextYear = year + 1;

  // 1) Nedelja u periodu 1–6. januar tekuce godine
  for (let d = 1; d <= 6; d++) {
    const date = new Date(year, 0, d);
    if (date.getDay() === 0) {
      date.setHours(0, 0, 0, 0);
      result1.push(date);
      break; // može biti samo jedna
    }
  }

  // 1) Nedelja u periodu 1–6. januar naredne godine
  for (let d = 1; d <= 6; d++) {
    const date = new Date(nextYear, 0, d);
    if (date.getDay() === 0) {
      date.setHours(0, 0, 0, 0);
      result2.push(date);
      break; // može biti samo jedna
    }
  }

  // 2) Poslednja nedelja u decembru tekuće godine
  const lastSunday = new Date(year, 11, 31);
  lastSunday.setDate(lastSunday.getDate() - lastSunday.getDay());
  lastSunday.setHours(0, 0, 0, 0);

  //ako postoji januarska u tekucoj → dodaj
  if (result1.length !== 0) {
    result.push(result1[0]);
    return result;
  }

  // ako ne postoji januarska u narednoj → dodaj poslednju
  if (result2.length === 0) {
    result.push(lastSunday);
    return result;
  }
  return result;
}

// Svi dani jednog meseca sa praznicima, oznakama i postom.
export function computeMonthHolidays({
  year,
  month,
  currentDate,
  easterDay,
  setPostDays,
}) {
  if (month === undefined || month < 0 || !idsMonths[month]) {
    return [];
  }
  const secondSundayBeforeChristmas = getTargetSundayBeforeChristmas(year);
  const sundaysBeforeChristmas = getSundaysBeforeChristmas(year);

  let yearIndex = calendarYears[0].item_list.findIndex(
    (item) => item.title == year,
  );
  //zadusnice-------------------------------------------------------------
  let zadusniceIndex = calendarYears[0].item_list[yearIndex].tableNum.findIndex(
    (item) => item[0] == month,
  );

  let zadusniceDate = calendarYears[0].item_list[yearIndex].tableNum.find(
    (item) => item[0] === month,
  );
  //end---------------------------------------------------------------------

  //uskrs-------------------------------------------------------------------
  let setHol = news2
    .slice(idsMonths[month][0], idsMonths[month][1])
    .map((item) => ({ ...item })); // shallow copy po itemu
  //end---------------------------------------------------------------------

  // Dodavanje 29. februara za prestupnu godinu
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

  if (month === 1 && isLeap) {
    // Ubacujemo na poziciju 28 (29. dan)
    setHol.splice(28, 0, {
      title: ["Sveti mučenici Pamfil", "Porfirije i drugih deset mučenika"],
    });
  }

  return setHol.map((item, index) => {
    item.title = Array.isArray(item.title)
      ? item.title.map((item) => item)
      : [item.title];
    let date1 = new Date(year, month, index + 1);
    item.date = date1;
    let currentDay2 = date1.getDay();
    let diffInDays = Math.round((easterDay - date1) / (1000 * 60 * 60 * 24)); // Razlika u danima

    if (zadusniceDate && zadusniceDate[1] === index + 1) {
      item.mainTitle = item.title;
      item.extraLabel = `Zadušnice ${calendarYears[0].zadusnice[zadusniceIndex]}`;
      item.extraLabelLink = "/zadusnice/";
      item.strongClass = "zadusniceStrong";
      item.separatorSymbol = " - ";
    }

    if (diffInDays >= -2 && diffInDays <= 6) {
      item.title = easterDays[easterDays.length - 3 - diffInDays];
      item.strongClass =
        currentDay2 === 3 || currentDay2 === 5
          ? "blackStrong"
          : diffInDays < 4
            ? "redStrong"
            : "blackStrong";
    } else if (diffInDays == -24) {
      item.mainTitle = item.title;
      item.extraLabel = "(Prepolovljenje)";
      item.strongClass = "blackStrong";
    } else if (diffInDays == -31) {
      item.mainTitle = item.title;
      item.extraLabel = "(Odanije Prepolovljenja)";
    } else if (diffInDays == -38) {
      item.mainTitle = item.title;
      item.extraLabel = "(Odanije Vaskrsa)";
    } else if (diffInDays == -39) {
      item.mainTitle = false;
      item.strongClass = "redStrong";
      item.extraLabel = "Vaznesenje Gospodnje - Spasovdan";
      item.separatorSymbol = "; ";
    } else if (diffInDays == -47) {
      item.mainTitle = item.title;
      item.extraLabel = "(Odanije Vaznesenja)";
    } else if (diffInDays == -49) {
      item.mainTitle = false;
      item.strongClass = "redStrong";
      item.extraLabel = "Silazak Svetog Duha na apostole - Pedesetnica - Trojice";
    } else if (diffInDays == -50) {
      item.mainTitle = false;
      item.strongClass = "redStrong";
      item.extraLabel = "Duhovski ponedeljak";
      item.separatorSymbol = "; ";
    } else if (diffInDays == -51) {
      item.mainTitle = false;
      item.strongClass = "redStrong";
      item.extraLabel = "Duhovski utorak";
      item.separatorSymbol = "; ";
    } else if (diffInDays == -55) {
      item.mainTitle = item.title;
      item.extraLabel = "(Odanije Pedesetnice)";
    } else if (diffInDays == -56) {
      item.mainTitle = item.title;
      item.extraLabel = "(Petrovske poklade)";
    } else if (diffInDays == -57) {
      item.mainTitle = item.title;
      item.extraLabel = "(Početak Petrovskog posta)";
    } else if (diffInDays == 48) {
      item.mainTitle = item.title;
      item.extraLabel = "(Početak Vaskršnjeg posta)";
    } else if (currentDay2 === 6 && diffInDays > 5 && diffInDays < 10) {
      item.mainTitle = item.title;
      item.extraLabel = "Lazareva subota (Vrbica)";
      item.separatorSymbol = "- ";
      item.slava = true;
    } else if (currentDay2 == 0 && diffInDays > 5 && diffInDays < 10) {
      item.title = "Ulazak Gospoda Isusa Hrista u Jerusalim - Cveti";
      item.slava = true;
      item.mainClass = "mainRedStrong";
      item.strongClass = "redStrong";
    } else if (currentDay2 === 3 && diffInDays > 15 && diffInDays < 20) {
      item.mainTitle = item.title;
      item.extraLabel = "(Prvo bdenije)";
    } else if (currentDay2 === 5 && diffInDays > 15 && diffInDays < 20) {
      item.mainTitle = item.title;
      item.extraLabel = "(Drugo bdenije)";
    } else if (currentDay2 === 1 && diffInDays > -10 && diffInDays < 0) {
      item.mainTitle = item.title;
      item.extraLabel = "Pobusani ponedeljak";
      item.separatorSymbol = "; ";
    } else if (currentDay2 === 5 && diffInDays > -8 && diffInDays < 2) {
      item.mainTitle = item.title;
      item.extraLabel = "Istočni petak";
      item.separatorSymbol = "; ";
    } else if (currentDay2 === 6 && diffInDays < 50 && diffInDays > 40) {
      item.mainTitle = item.title;
      item.extraLabel = "Teodorova subota";
      item.separatorSymbol = "; ";
    } else if (currentDay2 === 0 && diffInDays < 60 && diffInDays > 50) {
      item.mainTitle = item.title;
      item.extraLabel = "(Mesne poklade)";
      item.strongClass = "blackStrong";
      item.separatorSymbol = " ";
    } else if (currentDay2 === 0 && diffInDays < 50 && diffInDays > 45) {
      item.mainTitle = item.title;
      item.extraLabel = "(Bele poklade)";
      item.strongClass = "blackStrong";
      item.separatorSymbol = " ";
    }

    //Gospojinski post
    const gospojinskiStart = new Date(year, 7, 14);
    if (toMidnightTs(item.date) === toMidnightTs(gospojinskiStart)) {
      item.mainTitle = item.title;
      item.extraLabel = "(Početak Gospojinskog posta)";
    }
    const gospojinskiEnd = new Date(year, 7, 28);
    if (toMidnightTs(item.date) === toMidnightTs(gospojinskiEnd)) {
      item.mainTitle = item.title;
      // item.extraLabel = "(Početak Gospojinskog posta)";
    }

    //Materice, Oci
    if (toMidnightTs(item.date) === toMidnightTs(secondSundayBeforeChristmas)) {
      item.mainTitle = item.title;
      item.extraLabel = "Materice";
      item.strongClass = "blackStrong";
      item.separatorSymbol = " - ";
    }
    // Nedelja pred Božić
    if (sundaysBeforeChristmas.some((d) => d.getTime() === item.date.getTime())) {
      item.mainTitle = item.title;
      item.extraLabel = "Oci (Paterice)";
      item.strongClass = "blackStrong";
      item.separatorSymbol = " - ";
    }
    item.post = setPostDays(item.date.getTime());
    if (currentDate && toMidnightTs(item.date) === toMidnightTs(currentDate)) {
      item.today = " today";
    }
    return item;
  });
}

// Isto kao gore, ali sam priprema Uskrs i postove (za serverski kod).
export function getMonthHolidays(year, month) {
  const easterDay = getEasterDay(year);
  const postLookup = buildPostLookup(year, easterDay, getPetrovPostStart(easterDay));
  return computeMonthHolidays({
    year,
    month,
    currentDate: null,
    easterDay,
    setPostDays: makeSetPostDays(postLookup),
  });
}

const THURSDAY = 4;
const SATURDAY = 6;
const normalize = (text) => text.replace(/\s+/g, " ").trim();

export const isBlackDay = (title) =>
  blackDays.some((day) => normalize(day) === normalize(title));

// Crveno slovo, isto kao na webu: praznici iz liste crvenih dana i dani Strasne nedelje
// (osim Velikog cetvrtka i Velike subote), kao i Cveti.
export function isRedLetter(item, date) {
  if (!item) return false;
  const weekday = date.getDay();
  return (
    redDaysId.includes(item.id) ||
    (easterDays.includes(item.title) &&
      weekday !== THURSDAY &&
      weekday !== SATURDAY) ||
    item.mainClass === "mainRedStrong"
  );
}

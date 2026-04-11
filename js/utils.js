const dow = ["пн","вт","ср","чт","пт","сб","вс"];

function getDayNum(str){
  return parseInt(str);
}

function getDow(i){
  return dow[(i+2)%7];
}

function getEventIcon(title){
  if(title === "Перелёт" || title === "Вылет в Осаку") return "✈️";
  if(title === "Заселение" || title === "Заезд") return "🏨";
  if(title === "Завтрак") return "🍳";
  if(title === "Victoria Peak") return "🌆";
  if(title === "Паром") return "⛴️";
  if(title === "Маркет" || title === "Шопинг") return "🛍️";
  if(title === "Ocean Park" || title === "Universal Studios") return "🎢";
  if(title === "Jumbo Restaurant" || title === "Ужин" || title === "Кафе") return "🍽️";
  if(title === "Большой Будда") return "🗿";
  if(title === "Храм") return "🏯";
  if(title === "Прогулка" || title === "Гинза" || title === "Сибуя") return "🚶";
  return "";
}

function createEvent(title, options = {}) {
  return {
    title,
    mapUrl: options.mapUrl || null,
    image: options.image || null,
    icon: options.icon || getEventIcon(title)
  };
}

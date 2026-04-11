const data = [
  {
    city: "Гонконг",
    hotel: "The Arca",
    date: "19–22 апр",
    address: "43 Heung Yip Rd, Wong Chuk Hang, Hong Kong",
    image: "https://ak-d.tripcdn.com/images/0226012000a8yuogdC202_R_600_400_R5.jpg",
    days: [
      {
        day: "19 апр",
        events: [
          createEvent("Трамвай в центре", {
            image: "./assets/images/tram.png"
          }),
          createEvent("Пик Виктория", {
            mapUrl: "https://maps.app.goo.gl/WN9p6oFii3vN6ew38",
            image: "./assets/images/the-peak.png"
          }),
          createEvent("Авеню звёзд", {
            mapUrl: "https://maps.google.com/?q=Avenue+of+Stars+Hong+Kong",
            image: "./assets/images/avenue-of-stars.png"
          }),
          createEvent("Кораблик через залив", {
            mapUrl: "https://maps.google.com/?q=Star+Ferry+Hong+Kong",
            image: "./assets/images/harbour.png"
          })
        ]
      },
      {
        day: "20 апр",
        events: [
          createEvent("Ocean Park", {
            mapUrl: "https://maps.google.com/?q=Ocean+Park+Hong+Kong",
            image: "./assets/images/panda.png"
          })
        ]
      },
      
      {
  day: "21 апр",
  events: [
    createEvent("Канатная дорога Ngong Ping 360", {
      image: "./assets/images/cable-cars.png"
    }),
    createEvent("Монастырь По Лин", {
      mapUrl: "https://maps.google.com/?q=Po+Lin+Monastery+Hong+Kong",
      image: "./assets/images/po-lin-monastery.png"
    }),
    createEvent("Большой Будда", {
      mapUrl: "https://maps.google.com/?q=Tian+Tan+Buddha+Hong+Kong",
      image: "./assets/images/big-buddha.png"
    }),
    createEvent("Деревня Sam Tung Uk", {
      mapUrl: "https://maps.google.com/?q=Sam+Tung+Uk+Museum+Hong+Kong",
      image: "./assets/images/sam-tung-uk.png"
    }),
    createEvent("Монастырь Ching Chung Koon", {
      mapUrl: "https://maps.google.com/?q=Ching+Chung+Koon+Hong+Kong",
      image: "./assets/images/bonsai.png"
    })
  ]
},
      {
        day: "22 апр",
        events: [
          createEvent("Завтрак"),
          createEvent("Вылет в Осаку")
        ]
      }
    ]
  }
];

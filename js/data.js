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
          createEvent("Трамвай в центре"),

          createEvent("Victoria Peak", {
            mapUrl: "https://maps.app.goo.gl/WN9p6oFii3vN6ew38",
            image: "https://fs.tonkosti.ru/1n/fu/1nful3zbbrtwsw40cwg8cg8s8.jpg"
          }),

          createEvent("Avenue of Stars", {
            mapUrl: "https://maps.google.com/?q=Avenue+of+Stars+Hong+Kong",
            image: "https://media.cnn.com/api/v1/images/stellar/prod/190130185055-aos-night-view-1.jpg?q=w_1600,h_900,x_0,y_0,c_fill"
          }),

          createEvent("Кораблик через залив Виктория", {
            mapUrl: "https://maps.google.com/?q=Star+Ferry+Hong+Kong"
          })
        ]
      },

      {
        day: "20 апр",
        events: [
          createEvent("Ocean Park", {
            mapUrl: "https://maps.google.com/?q=Ocean+Park+Hong+Kong"
          }),
          createEvent("Панды"),
          createEvent("Шоу"),
          createEvent("Jumbo Restaurant", {
            mapUrl: "https://maps.google.com/?q=Jumbo+Floating+Restaurant+Hong+Kong"
          })
        ]
      },

      {
        day: "21 апр",
        events: [
          createEvent("Лантау", {
            mapUrl: "https://maps.google.com/?q=Lantau+Island+Hong+Kong"
          }),
          createEvent("Большой Будда", {
            mapUrl: "https://maps.google.com/?q=Tian+Tan+Buddha+Hong+Kong"
          }),
          createEvent("Ngong Ping", {
            mapUrl: "https://maps.google.com/?q=Ngong+Ping+360+Hong+Kong"
          }),
          createEvent("Храм", {
            mapUrl: "https://maps.google.com/?q=Po+Lin+Monastery+Hong+Kong"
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

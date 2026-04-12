const data = [
  {
    city: "Гонконг",
    hotels: [
      {
        hotel: "The Arca",
        date: "19 – 22 апр",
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
              createEvent("Канатная дорога Ngong Ping", {
                image: "./assets/images/cable-cars.png"
              }),
              createEvent("Монастырь Po Lin", {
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
          }
        ]
      }
    ]
  },

  {
    city: "Осака",
    hotels: [
      {
        hotel: "Домик в Осаке",
        date: "22 – 24 апр",
        address: "3-chōme-11 Ōyodonaka, Kita Ward, Osaka, 531-0076, Япония",
        image: "https://a0.muscache.com/im/pictures/hosting/Hosting-1592566570951047198/original/b700d425-275f-4556-a4eb-6f2c7a7b198d.jpeg?im_w=720",
        days: [
          {
            day: "22 апр",
            events: [
              createEvent("Квартал Dotonbori", {
                mapUrl: "https://maps.google.com/?q=Dotonbori+Osaka",
                image: "./assets/images/dotonbori.png"
              })
            ]
          },
          {
            day: "23 апр",
            events: [
              createEvent("Поездка в Нару", {
                mapUrl: "https://maps.google.com/?q=Nara+Japan",
                image: "./assets/images/nara.png"
              })
            ]
          }
        ]
      }
    ]
  },
{
  city: "Киото",
  hotels: [
    {
      hotel: "Таунхаус",
      date: "24 – 25 апр",
      address: "Fukudenjichō, 60-4",
      image: "https://a0.muscache.com/im/pictures/hosting/Hosting-1632299912004072885/original/f138ec43-ff66-4076-950f-94eed860f38e.jpeg?im_w=1200",
      days: [
        {
          day: "24 апр",
          events: [
            createEvent("Отмечаем день рождения", {
              image: "./assets/images/sushi.png"
            })
          ]
        }
      ]
    },
    {
      hotel: "hotel androoms Kyoto Shichijo",
      date: "25 – 28 апр",
      address: "730 Ebisunocho, Shimogyo Ward",
      image: "https://ak-d.tripcdn.com/images/0221a12000ar4nd1k3E0E_Z_320_220_R5_D.jpg",
      days: [
        {
          day: "25 апр",
          events: [
            createEvent("Галерея Arashiyama Yusai-tei", {
              mapUrl: "https://maps.google.com/?q=Arashiyama+Yusai+tei+Kyoto"
            }),
            createEvent("Чайная церемония")
          ]
        },
        {
          day: "26 апр",
          events: [
            createEvent("Сад мхов Saihoji", {
              mapUrl: "https://maps.google.com/?q=Saihoji+Temple+Kyoto"
            }),
            createEvent("Музей teamLab", {
              mapUrl: "https://maps.google.com/?q=teamLab+Kyoto"
            })
          ]
        },
        {
          day: "27 апр",
          events: [
            createEvent("Серебряный павильон Ginkakuji", {
              mapUrl: "https://maps.google.com/?q=Ginkakuji+Temple+Kyoto"
            }),
            createEvent("Золотой павильон Kinkakuji", {
              mapUrl: "https://maps.google.com/?q=Kinkakuji+Temple+Kyoto"
            })
          ]
        },
        {
  day: "28 апр",
  events: [
    createEvent("Синкансэн в Токио", {
      mapUrl: "https://maps.google.com/?q=Kyoto+Station+Shinkansen"
    })
  ]
}
      ]
    }
  ]
}
];

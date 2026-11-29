// Księga IX: kwestie bazowe dla obecnych lokacji.
export const localConversations = {
  "rovan": {
    "location": "market",
    "name": "Rovan",
    "greetings": [
      {
        "id": "IX.R.G01",
        "text": "— Dobrze, że jesteś. Popatrz na tę klamrę. Kupiłem ją jako srebrną, a po wyczyszczeniu okazała się całkiem dobrym mosiądzem. Gdybym tylko zapłacił za mosiądz.",
        "options": [
          {
            "label": "Sprzedawca cię oszukał?",
            "reply": "Nie wiem. Był równie przekonany, że kupił srebro. Ostatecznie wszyscy jesteśmy po trochu stratni."
          },
          {
            "label": "Ładna mimo wszystko.",
            "reply": "Też tak sądzę. Wystawię ją jako to, czym jest."
          }
        ]
      },
      {
        "id": "IX.R.G03",
        "text": "— Jeżeli szukasz igieł, mam małe pudełko. Jeżeli szukasz sensu istnienia, obawiam się, że to inna część budynku.",
        "options": [
          {
            "label": "A jeżeli szukam obu?",
            "reply": "Zacznij od igieł. Przynajmniej zaszyjesz płaszcz, zanim odnajdziesz resztę."
          },
          {
            "label": "Tylko się rozglądam.",
            "reply": "Proszę bardzo. Nic się za tobą nie zatrzaśnie."
          }
        ]
      },
      {
        "id": "IX.R.G09",
        "text": "— Przed chwilą miałem klienta, który potrzebował torby na przedmioty, których jeszcze nie posiada. To rozumiem. Sam kupuję czasem skrzynie na towar, który jeszcze nie dotarł.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.R.T01",
        "label": "Dobra rzecz i ładna rzecz",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Którą byś wybrał?"
          },
          {
            "speaker": "ROVAN",
            "text": "— Tę z gorszą klamrą, ale lepszym szwem. Klamrę potrafię wymienić. Jeśli szew puści w połowie drogi, nie będę szedł za tobą i zbierał śliwek."
          }
        ],
        "options": [
          {
            "label": "A gdyby chodziło tylko o wygląd?",
            "reply": "Wtedy ładniejszą. Nie trzeba się wstydzić, że coś się podoba. Trzeba tylko wiedzieć, za co się płaci."
          },
          {
            "label": "Sam szyjesz torby?",
            "reply": "Naprawiam. Wielka różnica. Gdy szyję coś od początku, krawiec po obejrzeniu mojego dzieła zaczyna mówić bardzo delikatnym głosem."
          },
          {
            "label": "Pokaż towary.",
            "service": "merchantWorldEntry"
          }
        ]
      }
    ],
    "farewells": [
      "— Do zobaczenia. Trzymaj sakwę blisko siebie.",
      "— Wracaj, kiedy będzie ci wygodnie."
    ]
  },
  "kael": {
    "location": "hall",
    "name": "Kael",
    "greetings": [
      {
        "id": "IX.K.G01",
        "text": "— Witaj. Miejsce po lewej jest ciepłe. Po prawej mniej, ale nie skrzypi krzesło.",
        "options": []
      },
      {
        "id": "IX.K.G03",
        "text": "— Nie słyszałem jeszcze dzisiejszych wieści. Nie wiem, czy to szczęście, czy zaniedbanie.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.K.T01",
        "label": "Kawałek drewna",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Co strugasz?"
          },
          {
            "speaker": "KAEL",
            "text": "— Na razie kawałek drewna. Mam nadzieję, że będzie z niego uchwyt. Jeżeli nie, Tarek dostanie materiał na rozpałkę."
          }
        ],
        "options": [
          {
            "label": "Pokażesz mi, jak się za to zabrać?",
            "reply": "Najpierw znajdź wygodne miejsce i popatrz na słój. Nie ciągnij ostrza do siebie. Resztę pokażę, kiedy będziemy mieli narzędzia i czas."
          },
          {
            "label": "Mistrz Gildii robi uchwyty?",
            "reply": "Mistrz Gildii też potrzebuje uchwytów."
          },
          {
            "label": "Ładnie ci idzie.",
            "reply": "Powiedz to jeszcze raz, kiedy będzie pasował do narzędzia."
          }
        ]
      }
    ],
    "farewells": [
      "— Do zobaczenia.",
      "— Nie śpiesz się, jeśli nie trzeba."
    ]
  },
  "oracle": {
    "location": "sanctuary",
    "name": "Wyrocznia",
    "greetings": [
      {
        "id": "IX.V.G01",
        "text": "— Witaj. Zamknęłam okno, bo wiatr przewracał kartki. Teraz mam ochotę je otworzyć, bo jest tu za cicho.",
        "options": []
      },
      {
        "id": "IX.V.G03",
        "text": "— Mam dla ciebie krzesło. Nie mam gotowej odpowiedzi na pytanie, którego jeszcze nie zadałeś.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.V.T02",
        "label": "Przepowiednia",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Naprawdę nie możesz powiedzieć mi, co się wydarzy?"
          },
          {
            "speaker": "VEYRA",
            "text": "— Mogę czasem dostrzec wzór i przypuszczać, co się stanie, jeśli warunki pozostaną takie same. To nie jest to samo, co znajomość przyszłości. Gdyby wszyscy ludzie zaczęli postępować inaczej, większość moich przewidywań straciłaby sens."
          }
        ],
        "options": [
          {
            "label": "A jeśli bardzo chciałbym mieć pewność?",
            "reply": "Rozumiem, ale nie będę jej udawać. Możemy porozmawiać o tym, co rzeczywiście wiadomo."
          },
          {
            "label": "W takim razie nazwano cię niewłaściwie.",
            "reply": "Też tak podejrzewam. Próbowałam kiedyś słowa „badaczka”. Jakoś nikomu nie utkwiło w pamięci."
          }
        ]
      }
    ],
    "farewells": [
      "— Do zobaczenia.",
      "— Zostawię ci światło, jeśli jeszcze będziesz tędy przechodzić."
    ]
  },
  "edran": {
    "location": "archive",
    "name": "Edran",
    "greetings": [
      {
        "id": "IX.E.G01",
        "text": "— Witaj. Jeżeli chcesz skorzystać z lampy, postaw ją na kamieniu, nie na książce. Mówię to na podstawie niemiłych doświadczeń.",
        "options": []
      },
      {
        "id": "IX.E.G02",
        "text": "— Ach, Wędrowcze. Usiądź. Odkryłem właśnie, że nasi przodkowie napisali cztery dzieła o prawidłowym ustawieniu stołu. Żaden nie wspomina o krzywej podłodze.",
        "options": []
      },
      {
        "id": "IX.E.G04",
        "text": "— Wróciłeś w dobrym momencie. Skończyłem poprawiać spis książek, których nie posiadamy. Teraz mogę zająć się tymi, które posiadamy.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.E.T01",
        "label": "Książka, której nie ukończono",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Co jest na tej luźnej kartce?"
          },
          {
            "speaker": "EDRAN",
            "text": "— Zakończenie powieści, a raczej jego brak. Pisarz doprowadził bohatera do bramy miasta i urwał zdanie. Na następnej stronie ktoś dopisał listę zakupów. Mam wielką ochotę wiedzieć, co autor zamierzał, ale chyba już się nie dowiem."
          }
        ],
        "options": [
          {
            "label": "Mógłbyś dopisać zakończenie.",
            "reply": "Mógłbym. Pod własnym nazwiskiem i z uwagą, gdzie kończy się jego tekst. Nie godzi się podszywać pod zmarłych pisarzy, zwłaszcza kiedy nie mogą zaprotestować."
          },
          {
            "label": "Może skończył ją gdzie indziej?",
            "reply": "Możliwe. Stąd właśnie bierze się mój zwyczaj pytania kupców o stare kufry. Rovan twierdzi, że to nieuleczalne."
          }
        ]
      }
    ],
    "farewells": [
      "— Do kolejnej strony.",
      "— Uważaj na niski próg."
    ]
  },
  "morrigan": {
    "location": "hall",
    "name": "Morrigan",
    "greetings": [
      {
        "id": "IX.M.G01",
        "text": "— Witaj. Nie stawiaj torby na mapach. Wolny stół jest pod ścianą.",
        "options": []
      },
      {
        "id": "IX.M.G03",
        "text": "— Jeśli chodzi o plan, pokaż mi go. Jeśli chodzi o pogawędkę, mam jeszcze chwilę.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.M.T03",
        "label": "Dobra narada",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Co najbardziej irytuje cię podczas narad?"
          },
          {
            "speaker": "MORRIGAN",
            "text": "— Kiedy ktoś na pytanie o liczbę wozów odpowiada, że ma nadzieję. Nadzieja nie jest wozem. Może pomóc znaleźć wóz, ale dopóki go nie mamy, musimy odróżniać te sprawy."
          }
        ],
        "options": [
          {
            "label": "Kael tak robi?",
            "reply": "Kael częściej obiecuje, że sam coś załatwi. Czasem niepotrzebnie bierze na siebie pracę trzech osób."
          },
          {
            "label": "A ty się nigdy nie mylisz?",
            "reply": "Mylę się. Dlatego potrzebuję ludzi, którzy odważą się powiedzieć mi, że się mylę, zanim plan przestanie być planem."
          }
        ]
      }
    ],
    "farewells": [
      "— Na razie.",
      "— Jeśli wyruszasz, sprawdź aktualny stan szlaku."
    ]
  },
  "silas": {
    "location": "hall",
    "name": "Silas",
    "greetings": [
      {
        "id": "IX.S.G01",
        "text": "— Wędrowiec! Wybieraj: trzy dobre wiadomości albo jedną bardzo długą złą. Wolałbym mówić o dobrych, mam do nich lepszą dykcję.",
        "options": []
      },
      {
        "id": "IX.S.G02",
        "text": "— Zamówiłem atrament odporny na wilgoć. Sprzedawca zapewniał, że odporny jest także na rozsądek. Niepotrzebnie powiedział to na głos.",
        "options": []
      },
      {
        "id": "IX.S.G03",
        "text": "— Przydałby się ktoś, kto rozumie pismo tego człowieka. Podejrzewam, że jest nie tylko kupcem, ale i bardzo szybkim krawcem.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.S.T02",
        "label": "Umowa z kupcem",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Po czym poznajesz dobrą okazję?"
          },
          {
            "speaker": "SILAS",
            "text": "— Zadaję sobie pytanie, dlaczego ktoś chce mi ją zaproponować właśnie teraz. Może mieć bardzo rozsądny powód. Zazwyczaj ma ich więcej, niż wymienił."
          }
        ],
        "options": [
          {
            "label": "I zawsze zakładasz złą wolę?",
            "reply": "Nie. Przyjaciel może być fatalnym kontrahentem, a człowiek, którego nie cierpisz, może dotrzymać każdej umowy."
          },
          {
            "label": "Czy można zrobić dobry interes dla obu stron?",
            "reply": "Oczywiście. W przeciwnym razie po pierwszej umowie nigdy więcej byśmy się nie spotkali."
          }
        ]
      }
    ],
    "farewells": [
      "— Do następnego spotkania.",
      "— Wracam do papierów."
    ]
  },
  "alden": {
    "location": "archive",
    "name": "Alden",
    "greetings": [
      {
        "id": "IX.AL.G01",
        "text": "— Witaj. Dobra wiadomość: mapa jest dokładna. Gorsza: tylko w zakresie miejsc, które udało mi się sprawdzić.",
        "options": []
      },
      {
        "id": "IX.AL.G02",
        "text": "— Próbuję wyjaśnić Rovanowi, że odległość i czas podróży nie są tym samym. Twierdzi, że na rachunku różnica jest niewielka.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.AL.T01",
        "label": "Skala",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Czy każda mapa jest sporządzana w tej samej skali?"
          },
          {
            "speaker": "ALDEN",
            "text": "— Nie. Mapa okolicy młyna powinna pokazywać budynki i przeprawę. Mapa całej Doliny nie pomieści każdego płotu. Najgorsza mapa próbuje odpowiedzieć na każde pytanie naraz."
          }
        ],
        "options": [
          {
            "label": "A jeśli chcę zobaczyć cały kontynent?",
            "reply": "Wtedy powinniśmy ustalić, co oznaczają puste miejsca. Na mapie mogą oznaczać morze, obszar niepoznany albo brak miejsca na podpis. Nie są automatycznie zaproszeniem do podróży."
          },
          {
            "label": "Mogę używać starej mapy?",
            "reply": "Możesz ją porównywać z nowszą. Nie traktuj jej jak potwierdzenia, że droga nadal istnieje."
          }
        ]
      }
    ],
    "farewells": [
      "— Bezpiecznej drogi.",
      "— Nie zgub daty pomiaru."
    ]
  },
  "neri": {
    "location": "road",
    "name": "Neri",
    "greetings": [
      {
        "id": "IX.N.G01",
        "text": "— Witaj! Właśnie próbowałam narysować młyn z drugiego brzegu. Okazuje się, że woda nie chce stać spokojnie tylko dlatego, że potrzebuję odbicia.",
        "options": []
      },
      {
        "id": "IX.N.G03",
        "text": "— Chcesz zobaczyć szkic? Nie pokazuj go jeszcze ojcu, zacznie sprawdzać, czy wszystkie belki są proste.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.N.T01",
        "label": "Mapa, której nie pokażesz Aldenowi",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Co rysowałaś wcześniej, zanim zaczęłaś robić pomiary?"
          },
          {
            "speaker": "NERI",
            "text": "— Wymyślone miasta. Jedno miało plac w kształcie liścia, a wszystkie domy ustawione wzdłuż żyłek. Ojciec powiedział, że nie da się wygodnie przewozić tam drewna. Miał rację, ale narysowałam jeszcze większy plac."
          }
        ],
        "options": [
          {
            "label": "Nadal rysujesz takie rzeczy?",
            "reply": "Tak. W zeszycie, który nie jest dokumentacją szlaku. Alden powiedział, że wtedy wszystko jest w porządku."
          },
          {
            "label": "Może kiedyś zobaczysz podobne miasto.",
            "reply": "Może! A jeśli nie, przynajmniej będę miała własną wersję."
          }
        ]
      }
    ],
    "farewells": [
      "— Do zobaczenia!",
      "— Muszę dokończyć szkic."
    ]
  },
  "torven": {
    "location": "road",
    "name": "Torven",
    "greetings": [
      {
        "id": "IX.TO.G02",
        "text": "— Witaj. Obejście działa, a stary most nadal jest do roboty. Jedna dobra wiadomość naraz wystarczy.",
        "options": []
      },
      {
        "id": "IX.TO.G03",
        "text": "— Nie stawaj na tych deskach, dopóki nie powiem, które są zabezpieczone. Dziękuję.",
        "options": []
      },
      {
        "id": "IX.TO.G04",
        "text": "— Dzisiaj jeden człowiek zapytał, czy można zbudować most bez drewna. Można. Pytanie, skąd weźmie resztę materiału.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.TO.T01",
        "label": "Drewno i ludzie",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Jak wybierasz drewno do pracy?"
          },
          {
            "speaker": "TORVEN",
            "text": "— Patrzę, gdzie rosło, jak schło, jakie ma sęki. Najpierw muszę wiedzieć, do czego będzie potrzebne. Dobre drewno na belkę niekoniecznie jest najlepsze do małego pudełka. A gdy ktoś przynosi gotowy projekt i mówi, że chce zrobić go z pierwszej znalezionej deski, proszę o cierpliwość."
          }
        ],
        "options": [
          {
            "label": "Dużo ludzi chce się uczyć?",
            "reply": "Niektórzy. Zaczynamy od prostych rzeczy. Jeśli ktoś od razu chce budować dach, wolę najpierw zobaczyć, czy potrafi utrzymać prostą linię."
          },
          {
            "label": "Lubiłeś dawny warsztat?",
            "reply": "Tak. Miałem narzędzia, które znałem od lat. Teraz mam inne. Praca wciąż jest moja."
          }
        ]
      }
    ],
    "farewells": [
      "— Do zobaczenia.",
      "— Uważaj na przejście."
    ]
  },
  "mira": {
    "location": "road",
    "name": "Mira",
    "greetings": [
      {
        "id": "IX.MI.G01",
        "text": "— Witaj. Odsuń proszę kosz od drzwi. Właśnie suszę liście i nie chcę, żeby rozniósł je wiatr.",
        "options": []
      },
      {
        "id": "IX.MI.G03",
        "text": "— Jeśli przyszedłeś z pytaniem o zioła, pokaż mi, co masz na myśli. Nie zgaduję nazw po samym opisie koloru.",
        "options": []
      }
    ],
    "topics": [
      {
        "id": "IX.MI.T01",
        "label": "Zioła, które zmieniły nazwę",
        "lines": [
          {
            "speaker": "WĘDROWIEC",
            "text": "— Czy nadal rozpoznajesz wszystkie rośliny sprzed Zatarcia?"
          },
          {
            "speaker": "MIRA",
            "text": "— Wiele z nich. Ale jeśli widzę coś, co przypomina znajomą roślinę i jednocześnie ma zupełnie inną właściwość, nie zakładam od razu, że znam jej zastosowanie. Nazwa nie sprawia, że coś jest bezpieczne."
          }
        ],
        "options": [
          {
            "label": "Jak to zapisujesz?",
            "reply": "Opisuję wygląd, miejsce i to, co faktycznie zaobserwowano. Później porównuję z innymi zapiskami. Nie zmieniam opisu dlatego, że ktoś opowiedział mi bardziej interesującą historię."
          },
          {
            "label": "Czy wszystkie zmiany są niebezpieczne?",
            "reply": "Nie wiemy. Dlatego nie trzeba bać się każdego nowego liścia, ale nie należy też próbować wszystkiego."
          }
        ]
      }
    ],
    "farewells": [
      "— Do zobaczenia.",
      "— Nie dotykaj nieopisanych próbek."
    ]
  }
};
export const hallConversation = [
  {
    "speaker": "KAEL",
    "text": "— Znowu przestawiłeś krzesło?"
  },
  {
    "speaker": "TAREK",
    "text": "— Tak. Wcześniej skrzypiało."
  },
  {
    "speaker": "KAEL",
    "text": "— Teraz skrzypi w innym miejscu."
  },
  {
    "speaker": "TAREK",
    "text": "— Ale już nie przy kominku."
  },
  {
    "speaker": "KAEL",
    "text": "— Znakomicie. Następnym razem spróbujmy je naprawić, zamiast wysyłać w podróż po całej strażnicy."
  }
];

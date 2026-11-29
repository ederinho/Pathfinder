// Źródło: Kroniki Zapomnianych Dróg, Księgi I–III.
export const campaignGraph = {
  "start": "I.00",
  "scenes": {
    "I.00": {
      "archive": false,
      "day": 1,
      "title": "Trzy dni ciemności",
      "theme": "road",
      "record": false,
      "lines": [
        {
          "type": "direction",
          "text": "Ekran czarny. Słychać pracę drewnianego koła, szczekanie psa, kilka uderzeń młotka. Potem dzwon. Ostatnie uderzenie urywa się w połowie."
        },
        {
          "type": "speech",
          "speaker": "NARRATOR",
          "text": "— Przed Zatarciem drogi miały początek i koniec. Kto wyruszał z Valdrenu o świcie, mógł obliczyć, kiedy zobaczy następne miasto. Kupcy wyznaczali ceny według odległości, a królowie według tych samych odległości wyznaczali granice."
        },
        {
          "type": "direction",
          "text": "Na ekranie pojawia się rynek. Zamykane stragany, światło w oknach, koń niespokojnie poruszający łbem. Nad dachami zapada zmierzch."
        },
        {
          "type": "speech",
          "speaker": "NARRATOR",
          "text": "— Późną jesienią niebo rozdarło się światłem. Ludzie mówili o kręgu większym od wszystkich znanych im miast. Inni przysięgali, że nie widzieli żadnego kręgu. Zachowały się po nich listy, mapy i zeznania. Żadne nie zgadza się ze wszystkimi pozostałymi."
        },
        {
          "type": "direction",
          "text": "Jasna krawędź nierównego kręgu wyłania się spomiędzy chmur. Ptak siedzący na wieży nie wydaje dźwięku. Na stole zegarmistrza zatrzymuje się mechanizm."
        },
        {
          "type": "speech",
          "speaker": "KOBIETA Z RYNKU",
          "text": "— Zamknij okiennice. Dzieci, do środka!"
        },
        {
          "type": "speech",
          "speaker": "GŁOS MĘŻCZYZNY",
          "text": "— To nie burza."
        },
        {
          "type": "direction",
          "text": "Rozlewa się srebrna mgła. Obraz gaśnie."
        },
        {
          "type": "speech",
          "speaker": "NARRATOR",
          "text": "— Przez trzy dni nie wzeszło słońce. Czwartego ludzie otworzyli drzwi. Tam, gdzie wczoraj stał dom, rosły drzewa. Rzeki zmieniły bieg. Niektóre szlaki przestały prowadzić dokądkolwiek. Inne przywiodły podróżnych do miejsc, których nie powinno być na świecie."
        },
        {
          "type": "direction",
          "text": "Zarys dawnej mapy rozchodzi się na fragmenty. W oddali pojawia się dym nad obozowiskiem."
        },
        {
          "type": "speech",
          "speaker": "NARRATOR",
          "text": "— Minął rok głodu. Minęły wojny o to, co pozostało po dawnym porządku. Z czasem znów wypiekano chleb, naprawiano mosty i otwierano gospody. Ludzie nauczyli się nowych zawodów. Nie wszyscy odnaleźli dla siebie miejsce."
        },
        {
          "type": "direction",
          "text": "Na drodze widać sylwetki podróżnych: jedni z wozem, inni z tobołkiem, jeszcze inni z pustymi rękami."
        },
        {
          "type": "speech",
          "speaker": "NARRATOR",
          "text": "— Nazywano ich Wędrowcami. Czasem z pogardą. Czasem z zazdrością. A pewnego dnia ktoś zapalił latarnię nad drzwiami opuszczonej strażnicy i postawił przy ogniu dodatkowe krzesło."
        },
        {
          "type": "direction",
          "text": "Ciemność. Pojawia się napis: Rok XII po Wielkim Zatarciu. Dolina Rozdroży."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.01"
        }
      ]
    },
    "I.01": {
      "day": 1,
      "title": "Światło pośród deszczu",
      "theme": "road",
      "record": true,
      "lines": [
        {
          "type": "direction",
          "text": "Wieczór. Stary Trakt. Deszcz zbiera się w koleinach. Jeden ze starych drogowskazów leży w rowie, z wyblakłym herbem zwróconym ku niebu. Wędrowiec dostrzega kamienną budowlę na skraju lasu. W oknach pali się ogień. Nad drzwiami wisi latarnia, osłonięta blaszanym daszkiem. Herb: kompas otoczony niedomkniętym kręgiem."
        }
      ],
      "choices": [
        {
          "id": "knock",
          "label": "Zapukać.",
          "to": "I.01.A",
          "set": {
            "entry": "knock"
          }
        },
        {
          "id": "emblem",
          "label": "Przyjrzeć się herbowi.",
          "to": "I.01.B",
          "set": {
            "entry": "emblem"
          }
        },
        {
          "id": "window",
          "label": "Zajrzeć przez okno.",
          "to": "I.01.C",
          "set": {
            "entry": "window"
          }
        }
      ]
    },
    "I.01.A": {
      "day": 1,
      "title": "Światło pośród deszczu",
      "theme": "road",
      "record": true,
      "lines": [
        {
          "type": "direction",
          "text": "Po trzecim uderzeniu drzwi otwierają się. W progu staje mężczyzna w zniszczonym skórzanym płaszczu. Siwiejące włosy ma zaczesane do tyłu; nad lewym okiem widać starą bliznę."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Jeżeli sprzedajesz mapy, mam już trzy. Każda prowadzi gdzie indziej."
        },
        {
          "type": "direction",
          "text": "Przygląda się mokremu przybyszowi."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— A jeśli szukasz schronienia, wejdź. Ogień jeszcze nie zgasł."
        }
      ],
      "choices": [
        {
          "id": "enter",
          "label": "Wejdź do środka",
          "to": "I.02"
        }
      ]
    },
    "I.01.B": {
      "day": 1,
      "title": "Światło pośród deszczu",
      "theme": "road",
      "record": true,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Niedomknięty."
        },
        {
          "type": "direction",
          "text": "Głos dobiega zza uchylonych drzwi."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Kiedy go malowaliśmy, Edran twierdził, że brakuje kawałka. Kazałem mu zostawić. Teraz twierdzi, że to była jego koncepcja."
        },
        {
          "type": "direction",
          "text": "Otwiera drzwi szerzej."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Pytania o sztukę odłóżmy na później. Przemokniesz do kości."
        }
      ],
      "choices": [
        {
          "id": "enter",
          "label": "Wejdź do środka",
          "to": "I.02"
        }
      ]
    },
    "I.01.C": {
      "day": 1,
      "title": "Światło pośród deszczu",
      "theme": "road",
      "record": true,
      "lines": [
        {
          "type": "direction",
          "text": "W środku ktoś rozlewa zupę do misek. Pod ścianą suszą się płaszcze. Wędrowiec słyszy kroki za plecami."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zazwyczaj korzystamy z drzwi."
        },
        {
          "type": "direction",
          "text": "Trzyma wiązkę drewna."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Chociaż okna też mamy całkiem niezłe. Otworzysz mi?"
        }
      ],
      "choices": [
        {
          "id": "help",
          "label": "Pomogę z drewnem.",
          "to": "I.01.C.help",
          "set": {
            "wood": "help"
          }
        },
        {
          "id": "rest",
          "label": "Nie teraz. Jestem zmęczony.",
          "to": "I.01.C.rest",
          "set": {
            "wood": "rest"
          }
        }
      ]
    },
    "I.01.C.help": {
      "day": 1,
      "title": "Światło pośród deszczu",
      "theme": "road",
      "record": true,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dziękuję. Połóżmy je przy kominku, nie za blisko. Raz już suszyliśmy drewno w sposób zbyt skuteczny."
        }
      ],
      "choices": [
        {
          "id": "enter",
          "label": "Wejdź do środka",
          "to": "I.02"
        }
      ]
    },
    "I.01.C.rest": {
      "day": 1,
      "title": "Światło pośród deszczu",
      "theme": "road",
      "record": true,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Rozumiem. Przytrzymaj tylko drzwi, jeśli możesz. Resztę zaniosę."
        }
      ],
      "choices": [
        {
          "id": "enter",
          "label": "Wejdź do środka",
          "to": "I.02"
        }
      ]
    },
    "I.02": {
      "day": 1,
      "title": "Miejsce przy stole",
      "theme": "hall",
      "record": true,
      "lines": [
        {
          "type": "direction",
          "text": "Sala Gildii. Ogień rozświetla poczerniałe belki. Na jednym stole stoją dwie różne nogi, na drugim ktoś naprawia pasek. W rogu kobieta zszywa płaszcz. Przy kuchennych drzwiach młody człowiek próbuje wytrzeć podłogę, po której wciąż spływa woda z butów podróżnych."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Siadaj, gdzie jest sucho. Lito, zostało coś ciepłego?"
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Zależy, czy ktoś znowu wyjął mięso z garnka."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie patrz na mnie."
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Nawet nie muszę. Wiem, kto ma ten zwyczaj."
        },
        {
          "type": "direction",
          "text": "Stawia na stole miskę i kubek. Napar pachnie suszoną skórką jabłka."
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Najpierw zjedz. Potem możecie sobie ustalać los świata, tylko nie na moich pustych naczyniach."
        },
        {
          "type": "direction",
          "text": "Kael zdejmuje płaszcz i siada po drugiej stronie stołu."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Kael. Zajmuję się tym miejscem. A ty? Jak mam się do ciebie zwracać?"
        }
      ],
      "choices": [
        {
          "id": "name",
          "label": "Podać imię lub przydomek",
          "to": "I.02.name"
        },
        {
          "id": "anonymous",
          "label": "Pozostać bezimiennym",
          "to": "I.02.anonymous"
        }
      ]
    },
    "I.02.name": {
      "day": 1,
      "title": "Miejsce przy stole",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze. Powiem Edranowi, żeby nie wpisał cię do księgi jako „gość w mokrym płaszczu”. On lubi takie szczegóły."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.02.questions"
        }
      ]
    },
    "I.02.anonymous": {
      "day": 1,
      "title": "Miejsce przy stole",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wędrowcze, w takim razie. Wystarczy. Nie prowadzimy tu spisu podatników."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.02.questions"
        }
      ]
    },
    "I.02.question-0": {
      "day": 1,
      "title": "Miejsce przy stole",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ostatnia Latarnia. Dawna strażnica. Kiedyś pilnowali stąd drogi do stolicy. Teraz droga ma inne zdanie na ten temat. Mamy łóżka, kuchnię, tablicę zleceń i kilku ludzi, którzy umieją czytać mapy. Resztę próbujemy zorganizować."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.02.questions"
        }
      ]
    },
    "I.02.question-1": {
      "day": 1,
      "title": "Miejsce przy stole",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Kiedy przybyłem, w dolinie nie było widać innego światła. Nazwa została. Na szczęście od tamtej pory powstało ich więcej."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.02.questions"
        }
      ]
    },
    "I.02.question-2": {
      "day": 1,
      "title": "Miejsce przy stole",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie za pierwszą. Jeżeli zostaniesz dłużej, porozmawiamy o tym, jak możesz pomóc. Nie każda pomoc musi być zapłatą."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.02.questions"
        }
      ]
    },
    "I.02.question-3": {
      "day": 1,
      "title": "Miejsce przy stole",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie proszę, żebyś wiedział. Zjedz, odpocznij, rano zdecydujesz."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.02.questions"
        }
      ]
    },
    "I.02.questions": {
      "day": 1,
      "title": "Miejsce przy stole",
      "theme": "hall",
      "record": false,
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Czym jest to miejsce?",
          "to": "I.02.question-0",
          "when": {
            "I.02.question-0": null
          },
          "set": {
            "I.02.question-0": true
          }
        },
        {
          "id": "1",
          "label": "Dlaczego Ostatnia?",
          "to": "I.02.question-1",
          "when": {
            "I.02.question-1": null
          },
          "set": {
            "I.02.question-1": true
          }
        },
        {
          "id": "2",
          "label": "Czy muszę zapłacić za noc?",
          "to": "I.02.question-2",
          "when": {
            "I.02.question-2": null
          },
          "set": {
            "I.02.question-2": true
          }
        },
        {
          "id": "3",
          "label": "Nie wiem, czy zostanę.",
          "to": "I.02.question-3",
          "when": {
            "I.02.question-3": null
          },
          "set": {
            "I.02.question-3": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03"
        }
      ]
    },
    "I.03": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": true,
      "lines": [
        {
          "type": "direction",
          "text": "Kael obraca kubek w dłoniach. Na jego palcu widać sygnet z wizerunkiem wilka. Nie ponagla przybysza."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ludzie trafiają tu z różnych powodów. Jedni szukają pracy. Inni chcą zobaczyć coś więcej niż własną wieś. Niektórzy po prostu potrzebują suchego łóżka. Jeżeli masz ochotę powiedzieć: co sprowadza ciebie?"
        }
      ],
      "choices": [
        {
          "id": "a",
          "label": "Szukam nowego kierunku.",
          "to": "I.03.A",
          "set": {
            "motivation": "A"
          }
        },
        {
          "id": "b",
          "label": "Chcę osiągnąć coś większego.",
          "to": "I.03.B",
          "set": {
            "motivation": "B"
          }
        },
        {
          "id": "c",
          "label": "Mam konkretny cel.",
          "to": "I.03.C",
          "set": {
            "motivation": "C"
          }
        },
        {
          "id": "d",
          "label": "Chcę zacząć od nowa.",
          "to": "I.03.D",
          "set": {
            "motivation": "D"
          }
        },
        {
          "id": "e",
          "label": "Nie wiem.",
          "to": "I.03.E",
          "set": {
            "motivation": "E"
          }
        },
        {
          "id": "f",
          "label": "Nie chcę o tym rozmawiać.",
          "to": "I.03.F",
          "set": {
            "motivation": "F"
          }
        },
        {
          "id": "g",
          "label": "Własna odpowiedź.",
          "to": "I.03.G",
          "set": {
            "motivation": "G"
          }
        }
      ]
    },
    "I.03.A": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W takim razie nie zaczynajmy od umowy na całe życie. Mamy tu ludzi, którzy próbowali trzech zawodów, zanim znaleźli czwarty. Niektórzy nadal próbują. Chcesz jutro zobaczyć, czym się zajmujemy?"
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03.end"
        }
      ]
    },
    "I.03.B.0": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": true,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— To uczciwa odpowiedź. Tylko pamiętaj, że większe rzeczy składają się z mnóstwa małych i zazwyczaj mało efektownych. Tę strażnicę zaczęliśmy od łatania dachu. Wciąż ją zresztą łatamy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03.end"
        }
      ]
    },
    "I.03.B.1": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": true,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zatem zostawmy to pytanie otwarte. Nie musisz podpisywać się pod celem, którego nie znasz."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03.end"
        }
      ]
    },
    "I.03.B": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Większego od czego?"
        }
      ],
      "choices": [
        {
          "id": "0",
          "label": "Od tego, co robię teraz.",
          "to": "I.03.B.0"
        },
        {
          "id": "1",
          "label": "Jeszcze nie wiem.",
          "to": "I.03.B.1"
        }
      ]
    },
    "I.03.C": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze. Jeżeli zechcesz, możemy pomyśleć, czego potrzebujesz, żeby się do niego zbliżyć. Jeżeli nie, nie będę ci zaglądał do sakwy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03.end"
        }
      ]
    },
    "I.03.D": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Przybył tu kiedyś kowal, który przez trzy miesiące nie dotknął młota. Teraz naprawia nasze zawiasy. Nie dlatego, że mu kazałem. Sam zdecydował, że jeszcze lubi ten zawód. Nowy początek bywa mniej widowiskowy, niż ludzie sądzą."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03.end"
        }
      ]
    },
    "I.03.E": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W porządku. Na dziś wystarczy, że dotarłeś pod dach."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03.end"
        }
      ]
    },
    "I.03.F": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zrozumiałem. Możemy porozmawiać o tym, jak tu trafić z powrotem. To bardziej przydatna wiedza, niż brzmi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03.end"
        }
      ]
    },
    "I.03.end": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— A teraz chodź. Zanim Edran pójdzie spać, warto go poznać. Ostatnio zasypia nad księgami i potem twierdzi, że rozmyślał."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.04"
        }
      ]
    },
    "I.03.G": {
      "day": 1,
      "title": "Czego szukasz?",
      "theme": "hall",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie znam jeszcze całej twojej historii. Jeżeli kiedyś zechcesz, wrócimy do rozmowy. Na razie mogę pokazać ci miejsce i ludzi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.03.end"
        }
      ]
    },
    "I.04.questions.0": {
      "day": 1,
      "title": "Archiwum",
      "theme": "archive",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Nie. Część przywiozłem z Valdrenu. Część oddali ludzie, którzy nie mieli miejsca w wozie. Ta zielona po lewej jest spisem przepisów na marynowanie. Ta gruba obok — traktatem o prawie dziedziczenia. Obie uratowano z tego samego domu. Nie wiem, którą właściciele uważali za cenniejszą."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.04.questions"
        }
      ]
    },
    "I.04.questions.1": {
      "day": 1,
      "title": "Archiwum",
      "theme": "archive",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Wojny, podatki, gorsze i lepsze lata. Zwykłe życie. Teraz wielu mówi, że dawniej świat był dobry. Zazwyczaj nie precyzują, dla kogo. Jeżeli chcesz, innym razem pokażę ci mapę, na której wszystkie drogi kończą się tam, gdzie powinny."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.04.questions"
        }
      ]
    },
    "I.04.questions": {
      "day": 1,
      "title": "Archiwum",
      "theme": "archive",
      "record": false,
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Wszystkie te księgi należały do ciebie?",
          "to": "I.04.questions.0",
          "when": {
            "I.04.questions.0": null
          },
          "set": {
            "I.04.questions.0": true
          }
        },
        {
          "id": "1",
          "label": "Co było przed Zatarciem?",
          "to": "I.04.questions.1",
          "when": {
            "I.04.questions.1": null
          },
          "set": {
            "I.04.questions.1": true
          }
        },
        {
          "id": "continue",
          "label": "Przejdź do komnaty",
          "to": "I.05"
        }
      ]
    },
    "I.04.A": {
      "day": 1,
      "title": "Archiwum",
      "theme": "archive",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— To, co uznasz za warte zachowania. Drogi, rozmowy, pomysły, rzeczy, których nie chcesz zapomnieć. Nie tylko zwycięstwa. Czasem najważniejszy okazuje się przepis na dobrą zupę. Przekonasz się, gdy będziesz miał do wyboru zupę dobrą i taką, jaką Kael gotuje."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.04.questions"
        }
      ]
    },
    "I.04.B": {
      "day": 1,
      "title": "Archiwum",
      "theme": "archive",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Możesz zacząć od jednego zdania. Albo od rysunku. Jeżeli zechcesz opowiedzieć mi coś później, pomogę to spisać. Nie będę poprawiał twojego życia tak, jak poprawia się gramatykę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.04.questions"
        }
      ]
    },
    "I.04.C": {
      "day": 1,
      "title": "Archiwum",
      "theme": "archive",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Wtedy będzie pusta. Księga to przedmiot, nie przysięga. Weź ją mimo wszystko, jeśli chcesz. Przydaje się nawet do zapisywania cen."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.04.questions"
        }
      ]
    },
    "I.04.D": {
      "day": 1,
      "title": "Archiwum",
      "theme": "archive",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Nie ma za co. Kiedy ją zapełnisz, pamiętaj, żeby nie trzymać jej nad ogniskiem. Ludzie popełniają zdumiewająco wiele błędów związanych z ogniem i książkami."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.04.questions"
        }
      ]
    },
    "I.04": {
      "day": 1,
      "title": "Archiwum",
      "theme": "archive",
      "record": true,
      "lines": [
        {
          "type": "direction",
          "text": "Wąski korytarz prowadzi do pomieszczenia wypełnionego regałami. Na podłodze leżą deski przygotowane do naprawy kolejnej półki. Przy oknie stoi stary człowiek w szatach, z piórem zatkniętym za uchem. W dłoniach trzyma otwartą książkę."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Kael, jeśli przyszedłeś po mapę południowej przełęczy, to jej nie mam."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie przyszedłem po mapę."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— W takim razie mam dla ciebie lepszą wiadomość. Nie wiem, gdzie ją położyłem, ale przynajmniej nie muszę teraz szukać."
        },
        {
          "type": "direction",
          "text": "Dostrzega przybysza."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Ach. Nowa twarz. Witaj. Edran, kronikarz. Dawniej historyk, jeszcze dawniej nauczyciel. Nie ustaliłem dotąd, która z tych rzeczy była najgorsza dla moich pleców."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zostawię was na chwilę. Muszę sprawdzić dach."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Powiedz dachowi, żeby się wreszcie zachowywał przyzwoicie."
        },
        {
          "type": "direction",
          "text": "Kael wychodzi. Edran odkłada książkę i wyciąga spod stosu cienką księgę w skórzanej oprawie."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Mamy zwyczaj dawania takich ksiąg nowym ludziom. Nie są szczególnie drogie, ale papier w tych czasach ma swoją wartość. Otwórz."
        },
        {
          "type": "direction",
          "text": "Strony są puste. Przy grzbiecie znajduje się cienki rzemień."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Najbardziej interesujące księgi zaczynają się od pustych stron."
        }
      ],
      "choices": [
        {
          "id": "a",
          "label": "Co powinno się w niej znaleźć?",
          "to": "I.04.A",
          "set": {
            "chronicleResponse": "A"
          }
        },
        {
          "id": "b",
          "label": "Nie jestem dobry w pisaniu.",
          "to": "I.04.B",
          "set": {
            "chronicleResponse": "B"
          }
        },
        {
          "id": "c",
          "label": "A jeśli nie chcę prowadzić kroniki?",
          "to": "I.04.C",
          "set": {
            "chronicleResponse": "C"
          }
        },
        {
          "id": "d",
          "label": "Dziękuję.",
          "to": "I.04.D",
          "set": {
            "chronicleResponse": "D"
          }
        }
      ]
    },
    "I.05.questions.0": {
      "day": 1,
      "title": "Komnata Wędrowca",
      "theme": "chamber",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Na razie. Nie wchodzimy do cudzych komnat bez pytania. Jeżeli będziesz potrzebować czegoś, przyjdź do mnie albo do Lity."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.05.questions"
        }
      ]
    },
    "I.05.questions.1": {
      "day": 1,
      "title": "Komnata Wędrowca",
      "theme": "chamber",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Śniadanie, jeśli wstaniesz na śniadanie. Potem znajdź mnie przy kominku. Pokażę ci tablicę. Nie jesteś jeszcze do niczego zobowiązany."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.05.questions"
        }
      ]
    },
    "I.05.questions.2": {
      "day": 1,
      "title": "Komnata Wędrowca",
      "theme": "chamber",
      "record": false,
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nikt nie zamyka drzwi od zewnątrz. Jeżeli wyruszysz, powiedz tylko komuś, żebyśmy nie szukali cię bez potrzeby."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.05.questions"
        }
      ]
    },
    "I.05.questions": {
      "day": 1,
      "title": "Komnata Wędrowca",
      "theme": "chamber",
      "record": false,
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "To wszystko dla mnie?",
          "to": "I.05.questions.0",
          "when": {
            "I.05.questions.0": null
          },
          "set": {
            "I.05.questions.0": true
          }
        },
        {
          "id": "1",
          "label": "Co mam jutro robić?",
          "to": "I.05.questions.1",
          "when": {
            "I.05.questions.1": null
          },
          "set": {
            "I.05.questions.1": true
          }
        },
        {
          "id": "2",
          "label": "Nie chcę tu zostawać na długo.",
          "to": "I.05.questions.2",
          "when": {
            "I.05.questions.2": null
          },
          "set": {
            "I.05.questions.2": true
          }
        },
        {
          "id": "continue",
          "label": "Odpocznij",
          "to": "I.05.end"
        }
      ]
    },
    "I.05": {
      "day": 1,
      "title": "Komnata Wędrowca",
      "theme": "chamber",
      "record": true,
      "lines": [
        {
          "type": "direction",
          "text": "Kael czeka na końcu korytarza z kluczem. Otwiera małą komnatę. Łóżko, stół, świeca, dzban z wodą i okno wychodzące na wewnętrzny dziedziniec. Na ścianie pozostały ślady po zdjętych półkach."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie jest wielka. Okno trochę przecieka przy zachodnim wietrze. Pod ścianą znajdziesz szmatę. Jeśli zostaniesz, możesz urządzić ją po swojemu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.05.questions"
        }
      ]
    },
    "I.05.end": {
      "day": 1,
      "title": "Komnata Wędrowca",
      "theme": "chamber",
      "record": false,
      "lines": [
        {
          "type": "direction",
          "text": "Kael wychodzi. Wędrowiec może obejrzeć księgę, wyposażenie, okno lub odpocząć."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Zakończ dzień pierwszy",
          "to": "I.07"
        }
      ]
    },
    "I.07": {
      "day": 2,
      "title": "Poranek w Latarni",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Za oknem dziedziniec. Deszcz ustał. Ktoś przeciąga wózek po kamieniach. Pod drzwiami leży złożona kartka."
        },
        {
          "type": "speech",
          "speaker": "KARTKA KAELA",
          "text": "„Kiedy będziesz gotów, znajdziesz mnie w sali. Śniadanie u Lity. Nie dotykaj garnka z czerwoną pokrywką, chyba że lubisz gorzkie niespodzianki.”"
        },
        {
          "type": "direction",
          "text": "W sali Lita wyciąga chleb z kosza. Przy stole siedzi strażnik w niedopasowanych butach, który rozplątuje sznurowadło."
        },
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Dobry. Ty od wczoraj?"
        }
      ],
      "choices": [
        {
          "id": "questions",
          "label": "Porozmawiaj",
          "to": "I.07.questions"
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.07.closing"
        }
      ],
      "record": true
    },
    "I.07.question-0": {
      "day": 2,
      "title": "Poranek w Latarni",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Od dwóch zim. Nadal nie naprawili schodka przed kuchnią. Za to dorobiliśmy się drugiego wiadra pod przeciekający dach. Postęp."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.07.questions"
        }
      ],
      "record": false
    },
    "I.07.question-1": {
      "day": 2,
      "title": "Poranek w Latarni",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Pilnuję bramy. Czasem noszę drewno, czasem listy. W zeszłym tygodniu szukałem z Aldenem kamienia milowego, który według niego był bardzo ważny. Kamień okazał się nudny. Alden był zachwycony."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.07.questions"
        }
      ],
      "record": false
    },
    "I.07.question-2": {
      "day": 2,
      "title": "Poranek w Latarni",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Do studni i z powrotem. Na poważnie: pytaj Aldena, zanim wyruszysz dalej. To nie wstyd spytać. Wstyd to wydać połowę naszych zapasów na poszukiwanie kogoś, kto nie powiedział, dokąd idzie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.07.questions"
        }
      ],
      "record": false
    },
    "I.07.questions": {
      "day": 2,
      "title": "Poranek w Latarni",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Tak. A ty?",
          "to": "I.07.question-0",
          "when": {
            "I.07.question-0": null
          },
          "set": {
            "I.07.question-0": true
          }
        },
        {
          "id": "1",
          "label": "Co robisz w Gildii?",
          "to": "I.07.question-1",
          "when": {
            "I.07.question-1": null
          },
          "set": {
            "I.07.question-1": true
          }
        },
        {
          "id": "2",
          "label": "Znasz jakieś bezpieczne drogi?",
          "to": "I.07.question-2",
          "when": {
            "I.07.question-2": null
          },
          "set": {
            "I.07.question-2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.07.closing"
        }
      ],
      "record": false
    },
    "I.07.closing": {
      "day": 2,
      "title": "Poranek w Latarni",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Tarek, nie strasz ludzi przed śniadaniem."
        },
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Po śniadaniu mogę?"
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Po śniadaniu możesz umyć naczynia."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.08"
        }
      ],
      "record": false
    },
    "I.08": {
      "day": 2,
      "title": "Silas i tablica",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Przy drewnianej tablicy ktoś odrywa zniszczony pergamin. Mężczyzna w bordowym płaszczu sprawdza kilka pieczęci i przekłada karty z jednej strony na drugą."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Nieaktualne, nieopłacalne, nieczytelne… O, a to jest wszystko naraz."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Silas, nowy Wędrowiec."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Jeszcze nie zdążyłem ci niczego sprzedać. Miło poznać."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Silas zajmuje się zleceniami i częścią dostaw. Jeżeli gdzieś istnieje człowiek, który ma coś na sprzedaż, on zwykle zna tego człowieka albo jego kuzyna."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Kuzyni są niedoceniani w handlu."
        },
        {
          "type": "direction",
          "text": "Wskazuje tablicę."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Tutaj ludzie zostawiają sprawy, z którymi sami nie mogą albo nie chcą się uporać. Jedna osada potrzebuje wiadomości, druga suchego drewna. Gildia również wystawia zlecenia. Nazwisko wystawcy znajdziesz przy pieczęci. Czytaj warunki, zanim się zgodzisz."
        }
      ],
      "choices": [
        {
          "id": "questions",
          "label": "Porozmawiaj",
          "to": "I.08.questions"
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.08.closing"
        }
      ],
      "record": true
    },
    "I.08.question-0": {
      "day": 2,
      "title": "Silas i tablica",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Nie bierz żadnego. Pergamin nie gryzie. Choć mieliśmy kiedyś jeden podejrzany przypadek."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.08.questions"
        }
      ],
      "record": false
    },
    "I.08.question-1": {
      "day": 2,
      "title": "Silas i tablica",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— To, co zapisano. Nie to, co wydaje ci się, że zapisano. Zwracaj uwagę na różnicę. Jeśli masz pytania o zapłatę, wyjaśnij je przed przyjęciem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.08.questions"
        }
      ],
      "record": false
    },
    "I.08.question-2": {
      "day": 2,
      "title": "Silas i tablica",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Dla siebie? Jasne. Wpisz je do Dziennika. Jeżeli potrzebujesz pomocy innych ludzi, to inna sprawa. Nie wpisuj na tablicę, że ktoś ma za ciebie posprzątać komnatę, chyba że zamierzasz za to uczciwie zapłacić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.08.questions"
        }
      ],
      "record": false
    },
    "I.08.question-3": {
      "day": 2,
      "title": "Silas i tablica",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— My. Na tyle, na ile potrafimy. Morrigan usuwa te, które są niebezpieczne. Ja te, które nie mają pokrycia. Edran czasem poprawia ortografię, co w jego mniemaniu też ratuje ludziom życie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.08.questions"
        }
      ],
      "record": false
    },
    "I.08.questions": {
      "day": 2,
      "title": "Silas i tablica",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "A co, jeśli żadne mi nie odpowiada?",
          "to": "I.08.question-0",
          "when": {
            "I.08.question-0": null
          },
          "set": {
            "I.08.question-0": true
          }
        },
        {
          "id": "1",
          "label": "Co dostanę za wykonanie?",
          "to": "I.08.question-1",
          "when": {
            "I.08.question-1": null
          },
          "set": {
            "I.08.question-1": true
          }
        },
        {
          "id": "2",
          "label": "Mogę wystawić własne zlecenie?",
          "to": "I.08.question-2",
          "when": {
            "I.08.question-2": null
          },
          "set": {
            "I.08.question-2": true
          }
        },
        {
          "id": "3",
          "label": "Kto pilnuje, żeby oferty były prawdziwe?",
          "to": "I.08.question-3",
          "when": {
            "I.08.question-3": null
          },
          "set": {
            "I.08.question-3": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.08.closing"
        }
      ],
      "record": false
    },
    "I.08.closing": {
      "day": 2,
      "title": "Silas i tablica",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Chcę ci coś pokazać, zanim wybierzesz pierwsze zlecenie."
        }
      ],
      "choices": [
        {
          "id": "book-one",
          "label": "Dalej",
          "to": "I.09"
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "day-two-handoff",
          "legacy": true
        }
      ],
      "record": false
    },
    "day-two-handoff": {
      "day": 2,
      "title": "Dzień drugi",
      "theme": "hall",
      "lines": [],
      "choices": [],
      "record": false
    },
    "I.09.learn": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze. Wystawię ci propozycję. Sam ustalisz, czy jest w sam raz, czy trzeba ją zmienić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.09.published"
        }
      ],
      "record": true
    },
    "I.09.move": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W porządku. Nie znam twoich możliwości, więc wybierz formę ruchu, która jest dla ciebie odpowiednia. Wystawię propozycję, nie rozkaz."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.09.published"
        }
      ],
      "record": true
    },
    "I.09.order": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie musisz od razu załatwiać wszystkiego. Możemy zacząć od jednego konkretnego kroku."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.09.published"
        }
      ],
      "record": true
    },
    "I.09.own": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Opowiedz, jeśli chcesz. Mogę pomóc je zawęzić, żeby było jasne, kiedy uznasz je za wykonane."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10"
        }
      ],
      "record": true,
      "service": "newQuest"
    },
    "I.09.refuse": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W takim razie nie wystawię żadnego. Zawsze możesz wrócić do tablicy. A jeśli wolisz poznać okolicę, porozmawiaj z Aldenem, kiedy wróci."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10"
        }
      ],
      "record": true
    },
    "I.09": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Kael zabiera przybysza na bok. Nie stoi nad tablicą, aby nie sugerować, że wybór został już dokonany."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zanim zaczniesz biegać po dolinie, możesz wybrać coś, co przyda się tobie. Pomyśl o sprawie, którą da się dziś zrobić. Nie musi być wielka. Może być nauka, ruch, uporządkowanie czegoś albo zupełnie inna rzecz."
        }
      ],
      "choices": [
        {
          "id": "learn",
          "label": "Chcę się czegoś nauczyć.",
          "to": "I.09.learn",
          "set": {
            "firstPlan": "learn"
          }
        },
        {
          "id": "move",
          "label": "Chcę się trochę poruszać.",
          "to": "I.09.move",
          "set": {
            "firstPlan": "move"
          }
        },
        {
          "id": "order",
          "label": "Chcę załatwić odkładaną sprawę.",
          "to": "I.09.order",
          "set": {
            "firstPlan": "order"
          }
        },
        {
          "id": "own",
          "label": "Mam inne zadanie.",
          "to": "I.09.own",
          "set": {
            "firstPlan": "own"
          }
        },
        {
          "id": "refuse",
          "label": "Nie chcę teraz żadnego zadania.",
          "to": "I.09.refuse",
          "set": {
            "firstPlan": "refuse"
          }
        }
      ],
      "record": true
    },
    "I.09.published": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Gotowe. Jeżeli zechcesz, odczytaj zlecenie i zdecyduj. Nie musisz brać go tylko dlatego, że wyszło spod mojego pióra."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Wróć do rozmowy",
          "to": "I.09.status"
        }
      ],
      "record": true,
      "service": "toggleOffers"
    },
    "I.09.status": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "accepted",
          "label": "Przyjąłem ofertę",
          "to": "I.09.accepted"
        },
        {
          "id": "pending",
          "label": "Odłóż ofertę",
          "to": "I.09.pending"
        },
        {
          "id": "completed",
          "label": "Opowiedz o wykonaniu",
          "to": "I.09.completed"
        },
        {
          "id": "continue",
          "label": "Idź dalej",
          "to": "I.09.unfinished"
        }
      ],
      "record": true
    },
    "I.09.accepted": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— No i po sprawie. Zdejmuję kartę, a ty masz ją w swoim Dzienniku. Nie zostawiamy na tablicy rzeczy, których ktoś już się podjął."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.09.unfinished"
        }
      ],
      "record": true
    },
    "I.09.pending": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Niech wisi. Może przydasz się komuś innemu albo zwyczajnie uznasz, że wrócisz do tego później."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10"
        }
      ],
      "record": true
    },
    "I.09.completed.answer0": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Warto to zapamiętać, ale nie zakładaj, że następnym razem musi być trudniej."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.09.completed.menu"
        }
      ],
      "record": true
    },
    "I.09.completed.answer1": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W takim razie następną ofertę możemy lepiej dopasować. Nie potrzebujemy rekordów."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.09.completed.menu"
        }
      ],
      "record": true
    },
    "I.09.completed.menu": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Poszło łatwiej, niż myślałem.",
          "to": "I.09.completed.answer0",
          "when": {
            "I.09.completed.answer0": null
          },
          "set": {
            "I.09.completed.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Było trudniej, niż myślałem.",
          "to": "I.09.completed.answer1",
          "when": {
            "I.09.completed.answer1": null
          },
          "set": {
            "I.09.completed.answer1": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10"
        }
      ],
      "record": true
    },
    "I.09.completed": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zrobione? Dobrze. Odnotuj to. Silas rozliczy zapłatę według umowy. Z następnym zleceniem się nie spieszymy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.09.completed.menu"
        }
      ],
      "record": true
    },
    "I.09.unfinished": {
      "day": 2,
      "title": "Pierwsze własne działanie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Tablica jeszcze tu jest. Zobacz, czy chcesz wrócić do tej sprawy, zmienić plan czy odłożyć ją całkiem. A teraz chodź, mamy do omówienia sprawy doliny."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10"
        }
      ],
      "record": true
    },
    "I.10.answer0": {
      "day": 2,
      "title": "Kram Rovana",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Drobne wyposażenie, rzeczy do komnaty, trochę tego, co zdołano przywieźć ze szlaków. Nie obiecam ci, że mam wszystko, ale obiecam, że nie sprzedam ci pustej skrzynki jako niewidzialnego skarbu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10.menu"
        }
      ],
      "record": true
    },
    "I.10.answer1": {
      "day": 2,
      "title": "Kram Rovana",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— I oby tak zostało. On wyszukuje dostawy i ludzi, ja sprawdzam, czy się zgadza liczba worków. Gdy pytasz Silasa o osiem worków soli, mówi, że to w zasadzie dziewięć. Gdy pytasz mnie, pokażę ci osiem worków. Na tym polega zdrowy podział obowiązków."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10.menu"
        }
      ],
      "record": true
    },
    "I.10.answer2": {
      "day": 2,
      "title": "Kram Rovana",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Te słoje z Brzezin. Płótno przyjechało od południa. Metalowe rzeczy z kilku kuźni. A ta skrzynka? Tego jeszcze nie wiem. Kupiec, który ją przywiózł, twierdził, że należała do królewskiego urzędnika. Wewnątrz znalazłem trzy łyżki i guzik. Królewski urząd musiał mieć ciężkie czasy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10.menu"
        }
      ],
      "record": true
    },
    "I.10.answer3": {
      "day": 2,
      "title": "Kram Rovana",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Radę. Zanim kupisz nowy płaszcz, sprawdź, czy starego nie można zszyć. Lita zna kogoś, kto robi to dobrze. Na radach nie zarobię, ale przynajmniej wrócisz do mnie z całymi kieszeniami."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10.menu"
        }
      ],
      "record": true
    },
    "I.10.menu": {
      "day": 2,
      "title": "Kram Rovana",
      "theme": "market",
      "lines": [],
      "choices": [
        {
          "id": "shop",
          "label": "Pokaż towary.",
          "to": "I.10.shop",
          "when": {
            "I.10.shop": null
          },
          "set": {
            "I.10.shop": true
          }
        },
        {
          "id": "q0",
          "label": "Co można u ciebie kupić?",
          "to": "I.10.answer0",
          "when": {
            "I.10.answer0": null
          },
          "set": {
            "I.10.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Silas powiedział, że zajmuje się dostawami.",
          "to": "I.10.answer1",
          "when": {
            "I.10.answer1": null
          },
          "set": {
            "I.10.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Skąd pochodzą te towary?",
          "to": "I.10.answer2",
          "when": {
            "I.10.answer2": null
          },
          "set": {
            "I.10.answer2": true
          }
        },
        {
          "id": "q3",
          "label": "Masz coś dla kogoś bez złota?",
          "to": "I.10.answer3",
          "when": {
            "I.10.answer3": null
          },
          "set": {
            "I.10.answer3": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.11.start"
        }
      ],
      "record": true
    },
    "I.10": {
      "day": 2,
      "title": "Kram Rovana",
      "theme": "market",
      "lines": [
        {
          "type": "direction",
          "text": "Zapach suszonych ziół, skóry i drewna. Za ladą mężczyzna liczy drobne przedmioty, przesuwając je na drugą stronę stołu. Waga na ladzie przechyla się, gdy kładzie na niej metalową klamrę."
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Siedem, osiem, dziewięć… Nie ruszaj niczego przez chwilę. Gdy stracę rachubę, będę musiał obciążyć za to Silasa."
        },
        {
          "type": "direction",
          "text": "Podnosi wzrok."
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Nowa twarz. Rovan. To mój kram. Jeżeli czegoś nie widzisz na półce, zapytaj. Jeżeli coś widzisz, a nie wiesz, do czego służy, tym bardziej zapytaj. Ostatni klient próbował zaparzyć środek na myszy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10.menu"
        }
      ],
      "record": true
    },
    "I.10.shop": {
      "day": 2,
      "title": "Kram Rovana",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Proszę bardzo. Ceny są przy przedmiotach. Jeżeli coś jest zarezerwowane, powiem ci od razu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.10.menu"
        }
      ],
      "record": true,
      "service": "merchantWorldEntry"
    },
    "I.11.start": {
      "day": 2,
      "title": "Wspólna ława (opcjonalna scena wieczorna)",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "join",
          "label": "Usiądź przy wspólnej ławie",
          "to": "I.11"
        },
        {
          "id": "skip",
          "label": "Idź dalej",
          "to": "I.12"
        }
      ],
      "record": true
    },
    "I.11.answer0": {
      "day": 2,
      "title": "Wspólna ława (opcjonalna scena wieczorna)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Dla przyjaciela? Tyle samo co dla obcego, tylko powiem to przyjemniejszym głosem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.11.menu"
        }
      ],
      "record": true
    },
    "I.11.answer1": {
      "day": 2,
      "title": "Wspólna ława (opcjonalna scena wieczorna)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Do swojej miski, Wędrowcze. Mojej kuchni nie wykorzystuje się do eksperymentów bez pozwolenia."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.11.menu"
        }
      ],
      "record": true
    },
    "I.11.answer2": {
      "day": 2,
      "title": "Wspólna ława (opcjonalna scena wieczorna)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Nie wiem. Za to pamiętam, że przed laty w gospodzie na południu gospodarz podał mi coś, po czym płakałem przez pół godziny. Nie od wzruszenia."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.11.menu"
        }
      ],
      "record": true
    },
    "I.11.menu": {
      "day": 2,
      "title": "Wspólna ława (opcjonalna scena wieczorna)",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Ile kosztuje ten pieprz?",
          "to": "I.11.answer0",
          "when": {
            "I.11.answer0": null
          },
          "set": {
            "I.11.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Dajcie go do zupy i sprawdźmy.",
          "to": "I.11.answer1",
          "when": {
            "I.11.answer1": null
          },
          "set": {
            "I.11.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Edran, skąd wiesz, jak smakuje pieprz z Sareth?",
          "to": "I.11.answer2",
          "when": {
            "I.11.answer2": null
          },
          "set": {
            "I.11.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.12"
        }
      ],
      "record": true
    },
    "I.11": {
      "day": 2,
      "title": "Wspólna ława (opcjonalna scena wieczorna)",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Silas stawia na stole woreczek z przyprawą. Edran niechętnie przerywa lekturę."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Pieprz z Sareth. Tego smaku nie zapomnisz do końca życia."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— To brzmi jak groźba."
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Kupiliśmy go w Brzezinach."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Nie powiedziałem, że kupiłem go w Sareth. Powiedziałem, że stamtąd pochodzi. Różnica jest subtelna, ale dla przyzwoitego handlu niezbędna."
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Jeśli wszyscy skończyliście ustalać pochodzenie pieprzu, niech ktoś poda mi sól."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.11.menu"
        }
      ],
      "record": true
    },
    "I.12.closing": {
      "day": 2,
      "title": "Człowiek z dwiema mapami",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Kael pozostaje nad mapą. Ogień przygasa. Dzień drugi się kończy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.13"
        }
      ],
      "record": true
    },
    "I.12.answer0": {
      "day": 2,
      "title": "Człowiek z dwiema mapami",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jutro. Dzisiaj potrzebuję światła, suchego stołu i kogoś, kto nie będzie pytał, kiedy skończę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.12.menu"
        }
      ],
      "record": true
    },
    "I.12.answer1": {
      "day": 2,
      "title": "Człowiek z dwiema mapami",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Możliwe. Dlatego przywiozłem pomiary, a nie wyrok. To istotna różnica."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.12.menu"
        }
      ],
      "record": true
    },
    "I.12.answer2": {
      "day": 2,
      "title": "Człowiek z dwiema mapami",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Chętnie bym się dowiedział. Dobranoc, Wędrowcze."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.12.menu"
        }
      ],
      "record": true
    },
    "I.12.menu": {
      "day": 2,
      "title": "Człowiek z dwiema mapami",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Mogę jakoś pomóc?",
          "to": "I.12.answer0",
          "when": {
            "I.12.answer0": null
          },
          "set": {
            "I.12.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Może pomyliłeś drogę?",
          "to": "I.12.answer1",
          "when": {
            "I.12.answer1": null
          },
          "set": {
            "I.12.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Co jest nie tak z tą doliną?",
          "to": "I.12.answer2",
          "when": {
            "I.12.answer2": null
          },
          "set": {
            "I.12.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Zakończ dzień drugi",
          "to": "I.12.closing"
        }
      ],
      "record": true
    },
    "I.12": {
      "day": 2,
      "title": "Człowiek z dwiema mapami",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Drzwi sali otwierają się gwałtownie. Wchodzi Alden. Na ramieniu niesie tubę, a pod pachą trzyma zwinięte, wilgotne płótno. Nie zdejmuje płaszcza."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Kael. Potrzebuję stołu."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Ludzie przychodzą tu zwykle po krzesło. Stół to większe zobowiązanie."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Potrzebuję go teraz."
        },
        {
          "type": "direction",
          "text": "Kael przesuwa kubki. Alden rozwija mapę."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Trakt do Brzezin. Przeszedłem nim przed tygodniem. Dzisiaj drogowskaz stał po drugiej stronie rzeki, a dalej ścieżka kończy się w lesie. Zaznaczyłem wszystko, czego jestem pewien."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Widziałeś osadę?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie. I to mnie martwi. Jutro pokażę ci oba pomiary. Chcę, żeby Morrigan zobaczyła je przed podjęciem decyzji."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Stamtąd ma przyjść następna dostawa mąki."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— A przede wszystkim stamtąd mają wrócić ludzie. Powiadom Morrigan."
        },
        {
          "type": "direction",
          "text": "Alden zauważa Wędrowca."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie znamy się. Alden. Jeżeli masz w zwyczaju ufać każdej mapie, którą ci sprzedadzą, jutro postaram się ten zwyczaj zmienić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.12.menu"
        }
      ],
      "record": true
    },
    "I.13.measurement": {
      "day": 3,
      "title": "Morrigan",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Najtańsza hipoteza. Poproszę kogoś o niezależny pomiar. Jeżeli to moja pomyłka, przeproszę za kłopot."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— I przygotujemy się mimo wszystko. Zbyt dużo zależy od tej drogi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.13.closing"
        }
      ],
      "record": true
    },
    "I.13.anomaly": {
      "day": 3,
      "title": "Morrigan",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Może. Powiedz, jaki fakt pozwala ci odróżnić anomalię od zwykłej pomyłki?"
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— Nie mam takiego faktu."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Dobrze. To znaczy, że nie będziemy budować planu na pewności, której nie mamy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.13.closing"
        }
      ],
      "record": true
    },
    "I.13.space": {
      "day": 3,
      "title": "Morrigan",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Wtedy wyjaśnilibyśmy rozbieżność. Nadal nie wiemy, co dokładnie się zmieniło. Droga, odległość, punkty odniesienia? Każda odpowiedź wymaga innego sposobu sprawdzenia."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.13.closing"
        }
      ],
      "record": true
    },
    "I.13.unknown": {
      "day": 3,
      "title": "Morrigan",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Zgoda. Potrzebujemy ludzi na miejscu. Jedziemy, gdy tylko przygotuję wyposażenie i sprawdzimy warunki."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.13.closing"
        }
      ],
      "record": true
    },
    "I.13": {
      "day": 3,
      "title": "Morrigan",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Sala strategiczna. Dwa egzemplarze mapy leżą obok siebie. W oknie jasny, chłodny poranek. Morrigan pochyla się nad stołem; stalowy naramiennik ma ślady naprawy. Kael stoi z boku. Alden przyciska rogi papieru czterema ciężarkami."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Przesunąłeś punkt odniesienia?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie. W obu pomiarach brałem tę samą skałę przy rozstaju."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— A skała?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jeśli skały zaczęły wędrować, będę zmuszony zmienić zawód."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Witaj. To Morrigan. Jeżeli ktoś tu pamięta o zapasach, zabezpieczeniach i tym, że wyprawa powinna mieć drogę powrotną, to właśnie ona."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Bo ktoś musi. Wędrowcze, podejdź. Nie potrzebuję od ciebie wiedzy o kartografii. Chcę wiedzieć, co widzisz."
        },
        {
          "type": "direction",
          "text": "Alden pokazuje dwa przebiegi traktu. Na obu mapach Brzeziny są oznaczone w przybliżeniu w tym samym rejonie. Różni się dojście i położenie punktów względem traktu. Pomiar nie przesądza, czy osada się przemieściła."
        }
      ],
      "choices": [
        {
          "id": "measurement",
          "label": "Błąd pomiaru.",
          "to": "I.13.measurement",
          "set": {
            "mapHypothesis": "measurement"
          }
        },
        {
          "id": "anomaly",
          "label": "To musi być anomalia.",
          "to": "I.13.anomaly",
          "set": {
            "mapHypothesis": "anomaly"
          }
        },
        {
          "id": "space",
          "label": "Zmieniła się przestrzeń.",
          "to": "I.13.space",
          "set": {
            "mapHypothesis": "space"
          }
        },
        {
          "id": "unknown",
          "label": "Za mało danych.",
          "to": "I.13.unknown",
          "set": {
            "mapHypothesis": "unknown"
          }
        }
      ],
      "record": true
    },
    "I.13.closing": {
      "day": 3,
      "title": "Morrigan",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Brzeziny były dla nas ważne, zanim zaczęły dostarczać mąkę. Nie zostawimy ich bez wiadomości."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Wyprawa rozpoznawcza. Nie obiecujemy naprawienia wszystkiego, zanim zobaczymy, co jest zepsute. Alden, potrzebuję listy punktów kontrolnych. Wędrowcze, jeżeli zechcesz przyłączyć się do wyjścia, będziesz mógł. Nie dzisiaj."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.14"
        }
      ],
      "record": true
    },
    "I.14.answer0": {
      "day": 3,
      "title": "Czego nie mówią mapy (opcjonalna rozmowa z Aldenem)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Dwadzieścia siedem. Pierwsze piętnaście to była łatwiejsza część. Można było sprawdzić pracę u innych kartografów. Teraz dwóch ludzi wraca tą samą drogą i przynosi mi dwie różne odległości. Każdy oczekuje, że to ja rozstrzygnę, który ma rację."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.14.menu"
        }
      ],
      "record": true
    },
    "I.14.answer1": {
      "day": 3,
      "title": "Czego nie mówią mapy (opcjonalna rozmowa z Aldenem)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Bo ktoś musi wiedzieć, którędy można przywieźć chleb. I dlatego, że wciąż lubię mapy. Te dwa powody mogą istnieć jednocześnie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.14.menu"
        }
      ],
      "record": true
    },
    "I.14.answer2": {
      "day": 3,
      "title": "Czego nie mówią mapy (opcjonalna rozmowa z Aldenem)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Neri z Brzezin. Dobra obserwatorka. Zadaje pytania, na które młodsi kartografowie zwykle znają odpowiedź, choć niesłusznie. Jej ojciec wolałby chyba, żeby miała zajęcie bliżej domu. Nie będę się w to mieszał, dopóki sama mnie nie poprosi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.14.menu"
        }
      ],
      "record": true
    },
    "I.14.answer3": {
      "day": 3,
      "title": "Czego nie mówią mapy (opcjonalna rozmowa z Aldenem)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zatrzymuję się. Zapisuję, co przestało pasować. A potem sprawdzam to ponownie. Najgorsza mapa to nie ta błędna, tylko ta, której błędu nikt nie chce przyznać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.14.menu"
        }
      ],
      "record": true
    },
    "I.14.menu": {
      "day": 3,
      "title": "Czego nie mówią mapy (opcjonalna rozmowa z Aldenem)",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Ile lat rysujesz mapy?",
          "to": "I.14.answer0",
          "when": {
            "I.14.answer0": null
          },
          "set": {
            "I.14.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Dlaczego nadal to robisz?",
          "to": "I.14.answer1",
          "when": {
            "I.14.answer1": null
          },
          "set": {
            "I.14.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Uczysz kogoś tego zawodu?",
          "to": "I.14.answer2",
          "when": {
            "I.14.answer2": null
          },
          "set": {
            "I.14.answer2": true
          }
        },
        {
          "id": "q3",
          "label": "Co robisz, kiedy mapa nie działa?",
          "to": "I.14.answer3",
          "when": {
            "I.14.answer3": null
          },
          "set": {
            "I.14.answer3": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15"
        }
      ],
      "record": true
    },
    "I.14": {
      "day": 3,
      "title": "Czego nie mówią mapy (opcjonalna rozmowa z Aldenem)",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.14.menu"
        }
      ],
      "record": true
    },
    "I.15.answer0": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Trafił do Gildii wraz z innymi rzeczami ze szlaków. Edran odnotował jego przyjęcie, ale pochodzenia nie znamy. Mój wygląda podobnie."
        },
        {
          "type": "direction",
          "text": "Pokazuje swój uszkodzony egzemplarz."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie jest jedyny. Nie jesteś pierwszą osobą, która będzie go nosić. Nie przyjmuj jednak, że wskaże ci bezpieczną drogę za każdym razem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.menu"
        }
      ],
      "record": true
    },
    "I.15.answer1": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dawne oznaczenia, których przeznaczenia nie rozumiemy do końca. W Gildii mamy własny sposób ich odczytywania. Edran pewnie chętnie wygłosi na ten temat wykład."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.menu"
        }
      ],
      "record": true
    },
    "I.15.answer2": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Gdybym znał odpowiedź, nie potrzebowałbyś kompasu. Pamiętaj tylko, że wskazówka nie jest rozkazem. Jeśli kieruje cię na urwisko, nie idź za nią."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.menu"
        }
      ],
      "record": true
    },
    "I.15.answer3": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Możesz zostawić go na stole i wziąć później. Mamy ludzi, którzy potrafią się nim posłużyć. Jeżeli wybierzesz wyprawę, dostaniesz potrzebne wyposażenie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.menu"
        }
      ],
      "record": true
    },
    "I.15.menu": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Skąd go masz?",
          "to": "I.15.answer0",
          "when": {
            "I.15.answer0": null
          },
          "set": {
            "I.15.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Co oznaczają znaki?",
          "to": "I.15.answer1",
          "when": {
            "I.15.answer1": null
          },
          "set": {
            "I.15.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Dokąd będzie mnie prowadził?",
          "to": "I.15.answer2",
          "when": {
            "I.15.answer2": null
          },
          "set": {
            "I.15.answer2": true
          }
        },
        {
          "id": "q3",
          "label": "Nie chcę brać czegoś tak cennego.",
          "to": "I.15.answer3",
          "when": {
            "I.15.answer3": null
          },
          "set": {
            "I.15.answer3": true,
            "compass": "available"
          }
        },
        {
          "id": "take",
          "label": "Weź kompas",
          "to": "I.15.reaction",
          "set": {
            "compass": "received"
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.reaction"
        }
      ],
      "record": true
    },
    "I.15": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "direction",
          "text": "Kael zaprasza Wędrowca do swojej komnaty. Na stole leżą narzędzia, zszywane rękawice i stary miecz. W szufladzie znajduje się kompas. Okrąg obudowy ma niedomknięty fragment, a wokół tarczy widnieje siedem drobnych znaków."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Alden zabiera ze sobą przyrządy pomiarowe. Ja mam coś innego. Tego typu kompas reaguje czasem na miejsca, w których zwykłe kompasy zawodzą. Nie zawsze wiemy dlaczego."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.menu"
        }
      ],
      "record": true
    },
    "I.15.reaction.answer0": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Stare pomieszczenia strażnicy. Część zamknęliśmy lata temu. Nie schodź tam samodzielnie. Najpierw porozmawiam z Edranem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.reaction.menu"
        }
      ],
      "record": true
    },
    "I.15.reaction.answer1": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W takim razie oba zepsuły się w bardzo podobny sposób. Zapiszemy to jako obserwację, nie odpowiedź."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.reaction.menu"
        }
      ],
      "record": true
    },
    "I.15.reaction.answer2": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Rozumiem. Drzwi są zamknięte z powodu rzeczy, których jeszcze nie znamy. Póki nie będziemy wiedzieć więcej, nie otworzymy ich z ciekawości."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.reaction.menu"
        }
      ],
      "record": true
    },
    "I.15.reaction.menu": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Co jest pod nami?",
          "to": "I.15.reaction.answer0",
          "when": {
            "I.15.reaction.answer0": null
          },
          "set": {
            "I.15.reaction.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Może się zepsuł?",
          "to": "I.15.reaction.answer1",
          "when": {
            "I.15.reaction.answer1": null
          },
          "set": {
            "I.15.reaction.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Chcę to zbadać.",
          "to": "I.15.reaction.answer2",
          "when": {
            "I.15.reaction.answer2": null
          },
          "set": {
            "I.15.reaction.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.16"
        }
      ],
      "record": true
    },
    "I.15.reaction": {
      "day": 3,
      "title": "Kompas",
      "theme": "chamber",
      "lines": [
        {
          "type": "direction",
          "text": "Igła odchyla się. Zamiast wskazywać okno, przechyla się ku podłodze. Kael wyjmuje swój egzemplarz. Ten reaguje podobnie. Obaj widzą, że zjawisko nie dotyczy wyłącznie kompasu gracza."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Tego nie robił wczoraj."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.15.reaction.menu"
        }
      ],
      "record": true
    },
    "I.16.goal": {
      "day": 3,
      "title": "Pierwszy kierunek (opcjonalne cele i rytuały)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Możemy rozpisać go na kilka małych kroków. Nie musisz robić ich wszystkich naraz. Kiedy okaże się, że jeden nie działa, będzie można go zmienić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.17"
        }
      ],
      "record": true,
      "service": "newQuest"
    },
    "I.16.ritual": {
      "day": 3,
      "title": "Pierwszy kierunek (opcjonalne cele i rytuały)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zaczynamy od czegoś, co rzeczywiście da się powtarzać. Jeden rytuał wystarczy. Jeśli zechcesz dodać następny, wrócimy do tego później."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.17"
        }
      ],
      "record": true,
      "service": "ritualAdd"
    },
    "I.16.explore": {
      "day": 3,
      "title": "Pierwszy kierunek (opcjonalne cele i rytuały)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Też dobry powód, żeby zostawić trochę miejsca na próby. Nie będę ci wpisywał celu, którego jeszcze nie wybrałeś."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.17"
        }
      ],
      "record": true
    },
    "I.16.expedition": {
      "day": 3,
      "title": "Pierwszy kierunek (opcjonalne cele i rytuały)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W porządku. Morrigan będzie gotowa jutro. Zajmij się, czym chcesz, albo odpocznij."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.17"
        }
      ],
      "record": true
    },
    "I.16": {
      "day": 3,
      "title": "Pierwszy kierunek (opcjonalne cele i rytuały)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wczoraj pytałem cię, po co przybywasz. Dziś zapytam inaczej. Czy jest coś, czemu chcesz poświęcić więcej czasu? Nie dla Gildii. Dla siebie."
        }
      ],
      "choices": [
        {
          "id": "goal",
          "label": "Mam już wybrany kierunek.",
          "to": "I.16.goal",
          "set": {
            "personalDirection": "goal"
          }
        },
        {
          "id": "ritual",
          "label": "Chciałbym wyrobić nawyk.",
          "to": "I.16.ritual",
          "set": {
            "personalDirection": "ritual"
          }
        },
        {
          "id": "explore",
          "label": "Chcę najpierw odkryć, co mnie interesuje.",
          "to": "I.16.explore",
          "set": {
            "personalDirection": "explore"
          }
        },
        {
          "id": "expedition",
          "label": "Przejdźmy do wyprawy.",
          "to": "I.16.expedition",
          "set": {
            "personalDirection": "expedition"
          }
        }
      ],
      "record": true
    },
    "I.17.join": {
      "day": 3,
      "title": "Czy zostajesz?",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W takim razie poznaj najpierw ludzi, z którymi będziesz współpracować. Po powrocie porozmawiamy o tym, co dla ciebie znaczy członkostwo."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19"
        }
      ],
      "record": true
    },
    "I.17.independent": {
      "day": 3,
      "title": "Czy zostajesz?",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze. Gildia współpracuje również z ludźmi, którzy do niej nie należą. Własna droga nie oznacza, że trzeba wszystko robić w pojedynkę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19"
        }
      ],
      "record": true
    },
    "I.17.undecided": {
      "day": 3,
      "title": "Czy zostajesz?",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W takim razie nie podejmuj decyzji na wyrost. Poznasz nas lepiej w drodze."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19"
        }
      ],
      "record": true
    },
    "I.17": {
      "day": 3,
      "title": "Czy zostajesz?",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Kael staje przy drzwiach sali. Z korytarza słychać kroki Morrigan."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Jutro wyruszamy do Brzezin. Jeśli chcesz, możesz iść z nami. Możesz też zostać tu jako gość. Nie wymagam od ciebie żadnej przysięgi przed wyprawą."
        }
      ],
      "choices": [
        {
          "id": "join",
          "label": "Chcę należeć do Gildii.",
          "to": "I.17.join",
          "set": {
            "guildIntention": "join"
          }
        },
        {
          "id": "independent",
          "label": "Wolę podążać własną drogą.",
          "to": "I.17.independent",
          "set": {
            "guildIntention": "independent"
          }
        },
        {
          "id": "undecided",
          "label": "Jeszcze nie zdecydowałem.",
          "to": "I.17.undecided",
          "set": {
            "guildIntention": "undecided"
          }
        }
      ],
      "record": true
    },
    "I.19.answer0": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "speech",
          "speaker": "NIEZNAJOMY",
          "text": "— Nie trzeba. Powinien zobaczyć to sam."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.menu"
        }
      ],
      "record": true
    },
    "I.19.answer1": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "speech",
          "speaker": "NIEZNAJOMY",
          "text": "— Człowiekiem, który miał coś dostarczyć. Nie więcej."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.menu"
        }
      ],
      "record": true
    },
    "I.19.answer2": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "speech",
          "speaker": "NIEZNAJOMY",
          "text": "— Rozsądnie. Zostawię to strażnikowi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.guard"
        }
      ],
      "record": true
    },
    "I.19.menu": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Tak. Przyprowadzić go?",
          "to": "I.19.answer0",
          "when": {
            "I.19.answer0": null
          },
          "set": {
            "I.19.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Kim jesteś?",
          "to": "I.19.answer1",
          "when": {
            "I.19.answer1": null
          },
          "set": {
            "I.19.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Nie przyjmuję rzeczy od obcych.",
          "to": "I.19.answer2",
          "when": {
            "I.19.answer2": null
          },
          "set": {
            "I.19.answer2": true,
            "ringRoute": "guard"
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.receive"
        }
      ],
      "record": true
    },
    "I.19": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "direction",
          "text": "Noc. Na wewnętrznym dziedzińcu słychać wiatr. Wędrowiec może wyjść z komnaty; scena jest dostępna również z przycisku kontynuacji, bez wymogu aktywności realnej."
        },
        {
          "type": "direction",
          "text": "Przy bramie stoi nieznajomy w mokrym płaszczu. Twarz skrywa cień kaptura."
        },
        {
          "type": "speech",
          "speaker": "NIEZNAJOMY",
          "text": "— Czy w tej strażnicy nadal mieszka Kael?"
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.menu"
        }
      ],
      "record": true
    },
    "I.19.receive.answer0": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Tak. Należał do ludzi, z którymi kiedyś podróżowałem. Nie wiem, co oznacza ta wiadomość. Muszę ją sprawdzić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.receive.menu"
        }
      ],
      "record": true
    },
    "I.19.receive.answer1": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Na razie nie potrafię ci odpowiedzieć."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.receive.menu"
        }
      ],
      "record": true
    },
    "I.19.receive.answer2": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dziękuję. Jutro mamy Brzeziny. Tego nie zmieniamy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.receive.menu"
        }
      ],
      "record": true
    },
    "I.19.receive.menu": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Znasz ten znak?",
          "to": "I.19.receive.answer0",
          "when": {
            "I.19.receive.answer0": null
          },
          "set": {
            "I.19.receive.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Co znaczy „Wciąż czekamy”?",
          "to": "I.19.receive.answer1",
          "when": {
            "I.19.receive.answer1": null
          },
          "set": {
            "I.19.receive.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Mogę ci pomóc?",
          "to": "I.19.receive.answer2",
          "when": {
            "I.19.receive.answer2": null
          },
          "set": {
            "I.19.receive.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.finish"
        }
      ],
      "record": true
    },
    "I.19.receive": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "direction",
          "text": "Nieznajomy podaje lub pozostawia niewielki pakunek. Wewnątrz sygnet z wilczą głową. Na wewnętrznej stronie świeże nacięcia układają się w słowa: „Wciąż czekamy”."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Gdzie jest człowiek, który ci to dał?"
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— Przy bramie."
        },
        {
          "type": "direction",
          "text": "Kael wychodzi. Po chwili wraca sam."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nikogo nie ma. Tarek mówi, że widział podróżnego odchodzącego traktem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "I.19.receive.menu"
        }
      ],
      "record": true
    },
    "I.19.guard": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "direction",
          "text": "Nieznajomy zostawia pakunek strażnikowi."
        },
        {
          "type": "direction",
          "text": "Wędrowiec wraca do komnaty. W oknie widać światło latarni."
        }
      ],
      "choices": [
        {
          "id": "expedition",
          "label": "Rozpocznij Księgę II",
          "to": "II.01"
        },
        {
          "id": "continue",
          "label": "Zakończ Księgę I",
          "to": "book-one-end",
          "legacy": true
        }
      ],
      "record": true
    },
    "I.19.finish": {
      "day": 3,
      "title": "Sygnet",
      "theme": "guild",
      "lines": [
        {
          "type": "direction",
          "text": "Kael chowa sygnet. Po raz pierwszy zapomina zabrać kubek ze stołu."
        },
        {
          "type": "direction",
          "text": "Wędrowiec wraca do komnaty. W oknie widać światło latarni."
        }
      ],
      "choices": [
        {
          "id": "expedition",
          "label": "Rozpocznij Księgę II",
          "to": "II.01"
        },
        {
          "id": "continue",
          "label": "Zakończ Księgę I",
          "to": "book-one-end",
          "legacy": true
        }
      ],
      "record": true
    },
    "book-one-end": {
      "day": 3,
      "title": "Księga I",
      "theme": "hall",
      "lines": [],
      "choices": [],
      "record": true
    },
    "II.01.compass.answer0": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze. Nie otwieraj obudowy w deszczu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.01.compass.menu"
        }
      ],
      "record": true
    },
    "II.01.compass.answer1": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Uznaję to za komplement. Oby nie przedwczesny."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.01.compass.menu"
        }
      ],
      "record": true
    },
    "II.01.compass.menu": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Wezmę go.",
          "to": "II.01.compass.answer0",
          "when": {
            "II.01.compass.answer0": null
          },
          "set": {
            "II.01.compass.answer0": true,
            "compass": "received"
          }
        },
        {
          "id": "q1",
          "label": "Wolę zdać się na Aldena.",
          "to": "II.01.compass.answer1",
          "when": {
            "II.01.compass.answer1": null
          },
          "set": {
            "II.01.compass.answer1": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.01.choice"
        }
      ],
      "record": true
    },
    "II.01.compass": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— To wciąż jest do twojej dyspozycji. Możesz go nie nosić. Alden ma swój sprzęt, a Morrigan nie poprowadzi ludzi w nieznane na podstawie jednej igły."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.01.compass.menu"
        }
      ],
      "record": true
    },
    "II.01": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Ostatnia Latarnia. Wczesny poranek. Z dziedzińca dochodzi skrzypienie osi wozu. W sali głównej Lita pakuje chleb w płócienną torbę. Morrigan liczy wyposażenie, Alden rozkłada mapę na ławie. Kael stoi obok drzwi. Sygnet z poprzedniej nocy nie leży na widoku."
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Trzy bochenki. Jeden na drogę, drugi na powrót, trzeci dla tego, kto powie, że nie jest głodny, a potem zje połowę cudzego."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Czy ten trzeci jest mój?"
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— A który był twój wczoraj?"
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Lina, apteczka, dwie lampy. Alden, żadnego schodzenia z traktu bez uzgodnienia. Wędrowcze, jeżeli idziesz z nami, nie oddalaj się. Nie wiemy, czy wszystkie odcinki drogi są stabilne."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Torvenowi przekażcie, że nie chodzi tylko o mąkę. Chcemy wiedzieć, czy wszyscy są cali."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Przekażę. Nie obiecam mu dostawy, zanim będę wiedziała, którędy może dojechać wóz."
        }
      ],
      "choices": [
        {
          "id": "compass",
          "label": "Dalej",
          "to": "II.01.compass",
          "when": {
            "compass": null
          }
        },
        {
          "id": "deferred",
          "label": "Dalej",
          "to": "II.01.compass",
          "when": {
            "compass": "available"
          }
        },
        {
          "id": "ready",
          "label": "Dalej",
          "to": "II.01.choice",
          "when": {
            "compass": "received"
          }
        }
      ],
      "record": true
    },
    "II.01.choice.ask": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Dotrzemy do Brzezin, ustalimy, co się stało z drogą, i wrócimy z wiadomością. Gdyby ktoś wymagał natychmiastowej pomocy, zmienimy plan. Nic więcej nie obiecuję."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.02"
        }
      ],
      "record": true
    },
    "II.01.choice.ring": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie wiem. Sygnet niczego nam jeszcze nie wyjaśnia. Brzeziny potrzebują pomocy niezależnie od niego."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.02"
        }
      ],
      "record": true
    },
    "II.01.choice.ready": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— W takim razie chodźmy, zanim Lita zacznie liczyć także okruchy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.02"
        }
      ],
      "record": true
    },
    "II.01.choice.report": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— W porządku. Zostawimy ci wiadomość po powrocie. Jeżeli zmienisz zdanie, przyłączysz się do następnego wyjścia."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.06.report"
        }
      ],
      "record": true
    },
    "II.01.choice": {
      "day": 4,
      "title": "Trzy bochenki i dwie mapy",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "ask",
          "label": "Co właściwie mamy zrobić?",
          "to": "II.01.choice.ask",
          "set": {
            "expedition": "ask"
          }
        },
        {
          "id": "ring",
          "label": "Czy to ma coś wspólnego z tym, co wydarzyło się w nocy?",
          "to": "II.01.choice.ring",
          "set": {
            "expedition": "ring"
          },
          "when": {
            "ringRoute": null
          }
        },
        {
          "id": "ready",
          "label": "Jestem gotów.",
          "to": "II.01.choice.ready",
          "set": {
            "expedition": "ready"
          }
        },
        {
          "id": "report",
          "label": "Nie chcę wyruszać w teren.",
          "to": "II.01.choice.report",
          "set": {
            "expedition": "report"
          }
        }
      ],
      "record": true
    },
    "II.02.closing": {
      "day": 4,
      "title": "Kamień po niewłaściwej stronie",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Dalszy odcinek prowadzi wzdłuż skraju lasu. Alden kilkakrotnie zatrzymuje się, żeby porównać skały i zakręty rzeki. Morrigan odruchowo liczy ludzi, choć wystarczą trzy spojrzenia."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jest dym. Wreszcie coś, czego nie muszę mierzyć linijką."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Dym oznacza ogień. Jeszcze nie oznacza, że znaleźliśmy właściwą osadę."
        },
        {
          "type": "direction",
          "text": "Za drzewami widać dachy Brzezin."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.03"
        }
      ],
      "record": true
    },
    "II.02.answer0": {
      "day": 4,
      "title": "Kamień po niewłaściwej stronie",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Możliwe. Nie widzę jednak śladu staczania. Wpiszę to jako hipotezę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.02.menu"
        }
      ],
      "record": true
    },
    "II.02.answer1": {
      "day": 4,
      "title": "Kamień po niewłaściwej stronie",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Odsuń się od mojego przyrządu. Dwa odczyty obok siebie nie są dwiema niezależnymi obserwacjami."
        },
        {
          "type": "direction",
          "text": "Igła szczególnego kompasu drży; zwykła igła Aldena obraca się o niewielki kąt. Po odsunięciu od głazu obie stabilizują się. Żaden odczyt nie daje pewnej odpowiedzi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.02.menu"
        }
      ],
      "record": true
    },
    "II.02.answer2": {
      "day": 4,
      "title": "Kamień po niewłaściwej stronie",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Zgoda, jeśli Alden zaznaczy miejsce. Będziemy chcieli do niego wrócić, jeżeli droga powrotna okaże się inna."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.02.menu"
        }
      ],
      "record": true
    },
    "II.02.menu": {
      "day": 4,
      "title": "Kamień po niewłaściwej stronie",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Może rzeka podmyła brzeg?",
          "to": "II.02.answer0",
          "when": {
            "II.02.answer0": null
          },
          "set": {
            "II.02.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Sprawdźmy kierunek kompasu.",
          "to": "II.02.answer1",
          "when": {
            "II.02.answer1": null
          },
          "set": {
            "II.02.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Nie traćmy czasu.",
          "to": "II.02.answer2",
          "when": {
            "II.02.answer2": null
          },
          "set": {
            "II.02.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.02.closing"
        }
      ],
      "record": true
    },
    "II.02": {
      "day": 4,
      "title": "Kamień po niewłaściwej stronie",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Stary Trakt. Liście przyklejają się do mokrych kamieni. Rzeka szumi gdzieś poza linią drzew. Alden zatrzymuje się przy obalonej tablicy."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Tu powinien być kamień milowy."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Jest."
        },
        {
          "type": "direction",
          "text": "Wskazuje głaz u podnóża skarpy, po drugiej stronie ścieżki."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Właśnie. Widziałem go po lewej, a szliśmy w tym samym kierunku. Zaznaczyłem pęknięcie na jego szczycie. To ten sam kamień albo ktoś wyjątkowo pracowity wykuł kopię."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.02.menu"
        }
      ],
      "record": true
    },
    "II.03.search": {
      "day": 4,
      "title": "Ludzie, którzy zostali",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— To prawda. Ale dziecko nie może czekać na chleb, aż jego ojciec znajdzie powołanie."
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— Jedno nie wyklucza drugiego. Można pracować i szukać czegoś więcej."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Hm. Można. Jeżeli się rzeczywiście pracuje."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.03.closing"
        }
      ],
      "record": true
    },
    "II.03.work": {
      "day": 4,
      "title": "Ludzie, którzy zostali",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Dobrze, że choć jeden z was to rozumie. Nie potrzebuję dziś filozofa. Potrzebuję suchej drogi."
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— Właśnie dlatego tu jesteśmy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.03.closing"
        }
      ],
      "record": true
    },
    "II.03.boundaries": {
      "day": 4,
      "title": "Ludzie, którzy zostali",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Nie wiem. Wiem za to, co od tygodni dzieje się w mojej osadzie. Tego od ciebie nie oczekuję, że zrozumiesz od razu."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Torven, wystarczy. Przybyliśmy tutaj pomóc, a nie rozstrzygać, jak człowiek powinien przeżyć swoje życie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.03.closing"
        }
      ],
      "record": true
    },
    "II.03.injured": {
      "day": 4,
      "title": "Ludzie, którzy zostali",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— U Miry. Ma na imię Olek. Córka odnosi mu posiłki. Jeżeli macie zapas płótna na opatrunki, przyda się bardziej niż współczucie."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Sprawdzę apteczkę. Alden, najpierw most."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.03.closing"
        }
      ],
      "record": true
    },
    "II.03": {
      "day": 4,
      "title": "Ludzie, którzy zostali",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Brzeziny. Rząd domów z kamienia i drewna, niskie płoty, błoto, zapach pieczonego chleba. Przy studni kobieta wykręca płótno. Dwóch chłopców toczy obręcz. W oddali słychać nierówny stuk kuźni. Torven, starszy osady, stoi przy stosie belek. Ma dłonie cieśli i przygarbione ramiona, których nie prostuje nawet wtedy, gdy dostrzega gości."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— No. Jednak ktoś przypomniał sobie, że tu mieszkamy."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Dostawy nie dotarły do Latarni. Przyszliśmy sprawdzić, co się stało."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Zanim zapytasz o mąkę: nie przejadą wozy. Ludzie próbują nosić worki pojedynczo. Jeden z naszych złamał nogę przy zejściu na brzeg."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Możemy zobaczyć most?"
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Możecie. O ile wasi Wędrowcy nie wpadną na pomysł, żeby go oglądać z rzeki."
        },
        {
          "type": "direction",
          "text": "Torven dostrzega gracza."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Nowy? Kael przyjmuje teraz każdego, kto nie wie, dokąd iść?"
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Przyjmujemy ludzi szukających schronienia. To nie to samo."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Miałem kiedyś warsztat. Dom. Zamówienia na pół roku. Po Zatarciu nie miałem niczego poza narzędziami, które uniosłem na plecach. Nie było czasu na szukanie siebie. Trzeba było budować."
        }
      ],
      "choices": [
        {
          "id": "search",
          "label": "Nie każdy od razu wie, co powinien budować.",
          "to": "II.03.search",
          "set": {
            "torvenReply": "search"
          }
        },
        {
          "id": "work",
          "label": "Masz rację, same poszukiwania nie wystarczą.",
          "to": "II.03.work",
          "set": {
            "torvenReply": "work"
          }
        },
        {
          "id": "boundaries",
          "label": "Nie wiesz nic o mojej historii.",
          "to": "II.03.boundaries",
          "set": {
            "torvenReply": "boundaries"
          }
        },
        {
          "id": "injured",
          "label": "Gdzie jest człowiek, który złamał nogę?",
          "to": "II.03.injured",
          "set": {
            "torvenReply": "injured"
          }
        }
      ],
      "record": true
    },
    "II.03.closing": {
      "day": 4,
      "title": "Ludzie, którzy zostali",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Neri! Pokaż im przejście. Tylko nie po tej desce, którą wczoraj przynieśliście. Jeszcze ktoś uwierzy, że ją po coś położyłem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.04"
        }
      ],
      "record": true
    },
    "II.04.maps": {
      "day": 4,
      "title": "Dziewczyna z ołówkiem za uchem",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Naprawdę? Tę akurat rysowałam trzy razy. Zobacz, tutaj mam młyn, a tutaj studnię. Nie są piękne, ale można na nich zaznaczyć, gdzie coś przestało pasować."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.05"
        }
      ],
      "record": true
    },
    "II.04.father": {
      "day": 4,
      "title": "Dziewczyna z ołówkiem za uchem",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Bywa. On potrafi spojrzeć na deskę i wiedzieć, czy wytrzyma zimę. Ja potrafię spojrzeć na drogę i wiedzieć, że chcę zobaczyć, dokąd prowadzi. Nie zawsze umiemy o tym rozmawiać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.05"
        }
      ],
      "record": true
    },
    "II.04.guide": {
      "day": 4,
      "title": "Dziewczyna z ołówkiem za uchem",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— To chodźcie. Tylko powiedz Aldenowi, że nie muszę już chodzić za nim z notatnikiem jak dziecko. Potrafię prowadzić."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Słyszę cię. Prowadź, kartografko."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.05"
        }
      ],
      "record": true
    },
    "II.04.mira": {
      "day": 4,
      "title": "Dziewczyna z ołówkiem za uchem",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Mira, za studnią. Jej dom łatwo poznać. Pachnie, jakby ktoś gotował las w garnku."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.05"
        }
      ],
      "record": true
    },
    "II.04": {
      "day": 4,
      "title": "Dziewczyna z ołówkiem za uchem",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Neri siedzi na niskim murku. Na kolanach ma deseczkę, papier i skórzany futerał. Wstaje tak szybko, że ołówek spada jej za płot."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Alden! Widziałeś kamień przy zakręcie? Zmierzyłam odległość od studni. Wychodzi siedemdziesiąt sześć kroków, a wczoraj było dziewięćdziesiąt dwa."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Tą samą miarą?"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Tak. To znaczy… wczoraj szłam szybciej. Ale zrobiłam jeszcze dwa pomiary sznurem. Mam je tutaj."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Pokaż. I podnieś ołówek. Papier to nie wszystko."
        },
        {
          "type": "direction",
          "text": "Neri z uśmiechem zwraca się do Wędrowca."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Neri. Gdybyś pytał ojca, jestem osobą, która marnuje papier. Gdybyś pytał mnie, jestem kartografką."
        }
      ],
      "choices": [
        {
          "id": "maps",
          "label": "Chętnie zobaczę twoje mapy.",
          "to": "II.04.maps",
          "set": {
            "neriReply": "maps"
          }
        },
        {
          "id": "father",
          "label": "Twój ojciec wygląda na wymagającego.",
          "to": "II.04.father",
          "set": {
            "neriReply": "father"
          }
        },
        {
          "id": "guide",
          "label": "Potrzebujemy przewodnika.",
          "to": "II.04.guide",
          "set": {
            "neriReply": "guide"
          }
        },
        {
          "id": "mira",
          "label": "Czy mieszka tu uzdrowicielka?",
          "to": "II.04.mira",
          "set": {
            "neriReply": "mira"
          }
        }
      ],
      "record": true
    },
    "II.05.answer0": {
      "day": 4,
      "title": "Dom pod wiązkami ziół",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Zeskoczył na kamień przy przeprawie. Kamień był niżej, niż mu się wydawało. To już drugi taki przypadek, odkąd zaczęły się zmiany przy moście. Nie wiem, czy odległości się zmieniają, czy ludzie źle je oceniają. Chcę, żeby przestali sprawdzać to własnymi nogami."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.05.menu"
        }
      ],
      "record": true
    },
    "II.05.answer1": {
      "day": 4,
      "title": "Dom pod wiązkami ziół",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Zbieram, suszę, porównuję. Po Zatarciu część roślin zachowuje się inaczej, ale nie każda dziwna rzecz jest użyteczna. Nie jem niczego tylko dlatego, że świeci w ciemności. Ty też tego nie rób."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.05.menu"
        }
      ],
      "record": true
    },
    "II.05.answer2": {
      "day": 4,
      "title": "Dom pod wiązkami ziół",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Poza płótnem przydałoby się kilka par rąk do przeniesienia drewna i zapasów. Nie chcę jednak wysyłać przypadkowych ludzi na uszkodzony most. Kiedy Morrigan potwierdzi bezpieczne miejsce, wystawię prośbę przez waszą Gildię."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.05.menu"
        }
      ],
      "record": true
    },
    "II.05.menu": {
      "day": 4,
      "title": "Dom pod wiązkami ziół",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Co się stało z Olkiem?",
          "to": "II.05.answer0",
          "when": {
            "II.05.answer0": null
          },
          "set": {
            "II.05.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Neri mówiła, że badasz rośliny.",
          "to": "II.05.answer1",
          "when": {
            "II.05.answer1": null
          },
          "set": {
            "II.05.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Czy ktoś jeszcze potrzebuje pomocy?",
          "to": "II.05.answer2",
          "when": {
            "II.05.answer2": null
          },
          "set": {
            "II.05.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.06"
        }
      ],
      "record": true
    },
    "II.05": {
      "day": 4,
      "title": "Dom pod wiązkami ziół",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Wnętrze domu Miry. Z sufitu zwisają suszone rośliny. Na ławie siedzi mężczyzna z usztywnioną nogą. Mira kończy wiązać płótno wokół opatrunku."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Olek, mówiłam: nie stawaj na tej nodze, zanim sprawdzę, czy można. Jeżeli jeszcze raz zobaczę cię przy młynie, zamienię twoje buty na kapcie."
        },
        {
          "type": "speech",
          "speaker": "OLEK",
          "text": "— Młyn sam się nie rozkręci."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— I ty sam nie urośniesz nowej nogi. Porozmawiam z młynarzem."
        },
        {
          "type": "direction",
          "text": "Odwraca się ku przybyszom."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Gildia. Dobrze. Macie może świeże płótno? Nie potrzebuję srebra, jeżeli nikt nie może mi dostarczyć płótna."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Mam zapas. Zostawię część. Większą dostawę zorganizujemy, kiedy ustalimy bezpieczną drogę."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— W takim razie jesteście dziś pożyteczni. Kto to?"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Nowy Wędrowiec. Chodzi z nami."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Witaj. Jeżeli Neri zaproponuje ci wycieczkę, zapytaj najpierw, czy umie wrócić."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Umiem."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Tak. Teraz."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.05.menu"
        }
      ],
      "record": true
    },
    "II.06.repeat": {
      "day": 4,
      "title": "Dzwon po raz drugi",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Ja również. Zapiszę oba wystąpienia. Nie wiem jeszcze, czy powtórzyła się rozmowa, czy tylko nasze wrażenie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.06.return"
        }
      ],
      "record": true
    },
    "II.06.forgot": {
      "day": 4,
      "title": "Dzwon po raz drugi",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Może. Nie będziemy jej z tego powodu osądzać. Jeżeli to się powtarza u różnych ludzi, będziemy szukać wspólnej przyczyny."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.06.return"
        }
      ],
      "record": true
    },
    "II.06.bell": {
      "day": 4,
      "title": "Dzwon po raz drugi",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Mogę zaznaczyć, kiedy słyszę następny. Poproszę kogoś, żeby zapisał swoje obserwacje osobno."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.06.return"
        }
      ],
      "record": true
    },
    "II.06.uncertain": {
      "day": 4,
      "title": "Dzwon po raz drugi",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— To też informacja. Nie będziemy robić z domysłu dowodu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.06.return"
        }
      ],
      "record": true
    },
    "II.06": {
      "day": 4,
      "title": "Dzwon po raz drugi",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Gospoda w Brzezinach. Torven przysuwa do stołu miskę, a Neri kładzie pod nią kawałek płótna, żeby ocalić mapy przed tłuszczem. Rozmowę przerywa dzwon przy studni. Kilka minut później gospodyni przechodzi z tym samym koszem i mówi te same słowa."
        },
        {
          "type": "speech",
          "speaker": "GOSPODYNI",
          "text": "— Kto zamówił dwa chleby do kuźni?"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Daj je ojcu. On odbierze."
        },
        {
          "type": "direction",
          "text": "Gospodyni znika w sieni. Po chwili dzwon rozlega się znów w identycznym rytmie. Kobieta wraca z koszem."
        },
        {
          "type": "speech",
          "speaker": "GOSPODYNI",
          "text": "— Kto zamówił dwa chleby do kuźni?"
        },
        {
          "type": "direction",
          "text": "Torven odkłada łyżkę."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Znowu."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Co znowu?"
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Od trzech dni ludzie kłócą się, czy coś wydarzyło się przed chwilą, czy wczoraj. Jedni twierdzą, że dzwoniliśmy na posiłek dwa razy. Inni, że ani razu. Nie zamierzam przez to zamykać kuchni."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Zapiszmy zdarzenia niezależnie. Bez podpowiadania sobie, co kto pamięta."
        }
      ],
      "choices": [
        {
          "id": "repeat",
          "label": "Słyszałem dokładnie te same słowa.",
          "to": "II.06.repeat",
          "set": {
            "bellObservation": "repeat"
          }
        },
        {
          "id": "forgot",
          "label": "Może gospodyni po prostu zapomniała.",
          "to": "II.06.forgot",
          "set": {
            "bellObservation": "forgot"
          }
        },
        {
          "id": "bell",
          "label": "Sprawdźmy dzwon.",
          "to": "II.06.bell",
          "set": {
            "bellObservation": "bell"
          }
        },
        {
          "id": "uncertain",
          "label": "Nie jestem pewien, co słyszałem.",
          "to": "II.06.uncertain",
          "set": {
            "bellObservation": "uncertain"
          }
        }
      ],
      "record": true
    },
    "II.06.return": {
      "day": 4,
      "title": "Dzwon po raz drugi",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Przed wieczorem Morrigan zarządza powrót do Latarni drogą sprawdzoną podczas wejścia. Neri idzie z nimi do rozstaju i pokazuje miejsce, z którego zwykle widać most."
        }
      ],
      "choices": [
        {
          "id": "day-five",
          "label": "Przejdź do dnia piątego",
          "to": "II.07"
        },
        {
          "id": "continue",
          "label": "Zakończ dzień czwarty",
          "to": "book-two-day-four-end",
          "legacy": true
        }
      ],
      "record": true
    },
    "II.06.report": {
      "day": 4,
      "title": "Dzwon po raz drugi",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "RAPORT",
          "text": "Morrigan mówi o przerwanych dostawach, rannym mieszkańcu i powtarzającym się sygnale; Alden o zmienionym położeniu punktów orientacyjnych."
        }
      ],
      "choices": [
        {
          "id": "day-five",
          "label": "Dołącz do następnego wyjścia",
          "to": "II.07"
        },
        {
          "id": "continue",
          "label": "Dołącz do następnego wyjścia",
          "to": "book-two-rejoin",
          "legacy": true
        }
      ],
      "record": true
    },
    "book-two-day-four-end": {
      "day": 4,
      "title": "Księga II",
      "theme": "village",
      "lines": [],
      "choices": [],
      "record": true
    },
    "book-two-rejoin": {
      "day": 4,
      "title": "Księga II",
      "theme": "village",
      "lines": [],
      "choices": [],
      "record": true
    },
    "II.07.records": {
      "day": 5,
      "title": "Długość drewna",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Mam je w warsztacie. Tylko nie mów mi, że źle policzyłem belki. Sam je ciosałem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.08"
        }
      ],
      "record": true
    },
    "II.07.route": {
      "day": 5,
      "title": "Długość drewna",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Tego potrzebujemy niezależnie od tego, co odkryje Alden. Najpierw obejrzymy teren. Nie wysyłam nikogo samego."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.08"
        }
      ],
      "record": true
    },
    "II.07.scope": {
      "day": 5,
      "title": "Długość drewna",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Wyznaczymy kilka punktów kontrolnych z dala od konstrukcji. Jeśli się nie zmieniają, zawęzimy obszar badań."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.08"
        }
      ],
      "record": true
    },
    "II.07.observe": {
      "day": 5,
      "title": "Długość drewna",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Dobrze. Możesz obserwować z bezpiecznego miejsca albo wrócić do osady. Nikt nie musi tu udowadniać odwagi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.08"
        }
      ],
      "record": true
    },
    "II.07": {
      "day": 5,
      "title": "Długość drewna",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Brzeziny. Brzeg rzeki. Most biegnie od kamiennego przyczółka nad wodę i urywa się nagle. Po drugiej stronie drugi odcinek konstrukcji wystaje w tę samą przestrzeń, lecz jego początek znajduje się kilkanaście metrów dalej. Końce są całe; drewniane belki nie wyglądają na złamane. Na brzegu zgromadziło się kilku mieszkańców."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Naprawiałem go sam jesienią. Wiem, ile miał belek. Policz."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Policzę."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Policz jeszcze raz, bo ja już liczyłem."
        },
        {
          "type": "direction",
          "text": "Neri przytrzymuje sznur pomiarowy. Alden notuje odległości z bezpiecznego brzegu. Morrigan nie dopuszcza nikogo do końca uszkodzonej konstrukcji."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Długość obu części zgadza się z twoim wykazem. Ale między nimi jest przerwa, której w wykazie nie ma."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Drewno nie znika bez śladu."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— I właśnie dlatego mamy problem. W pewnym sensie most jest jednocześnie za krótki i wystarczająco długi."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Proszę cię, powiedz to jeszcze raz tak, żebym mógł wrócić do pracy."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie dokładaj na razie drewna. Jeśli odległość znowu się zmieni, nie wiemy, co stanie się z naprawą."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Potrzebujemy obejścia. Nie naprawiamy mostu, dopóki nie wiemy, czy można bezpiecznie podejść do obu końców."
        }
      ],
      "choices": [
        {
          "id": "records",
          "label": "Sprawdźmy stare pomiary.",
          "to": "II.07.records",
          "set": {
            "bridgeMethod": "records"
          }
        },
        {
          "id": "route",
          "label": "Poszukajmy innego dojścia do drugiego brzegu.",
          "to": "II.07.route",
          "set": {
            "bridgeMethod": "route"
          }
        },
        {
          "id": "scope",
          "label": "Spróbujmy ustalić, czy zjawisko obejmuje tylko most.",
          "to": "II.07.scope",
          "set": {
            "bridgeMethod": "scope"
          }
        },
        {
          "id": "observe",
          "label": "Zostawiam pomiary specjalistom.",
          "to": "II.07.observe",
          "set": {
            "bridgeMethod": "observe"
          }
        }
      ],
      "record": true
    },
    "II.08.watch": {
      "day": 5,
      "title": "Złote skrzydła",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Wędrowiec obserwuje bez dotykania. Delikatne złote linie rozchodzą się ku krawędziom skrzydeł, a jedna z nich kończy się nagle."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Ładne, prawda? Nawet bez tajemnicy byłyby warte obejrzenia."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09"
        }
      ],
      "record": true
    },
    "II.08.origin": {
      "day": 5,
      "title": "Złote skrzydła",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Widywano je po Zatarciu w wielu miejscach. Nie wiem, czy istniały wcześniej pod inną postacią. Jeżeli ktoś mówi ci, że przynoszą szczęście, to opowieść, nie wynik badań."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09"
        }
      ],
      "record": true
    },
    "II.08.risk": {
      "day": 5,
      "title": "Złote skrzydła",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Nie spotkałam się z tym, żeby komuś szkodziły. Nie ma powodu ich niszczyć. Uważaj raczej na to, przy czym się zbierają."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09"
        }
      ],
      "record": true
    },
    "II.08.leave": {
      "day": 5,
      "title": "Złote skrzydła",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Słusznie. Nie musimy ich niepokoić, żeby zaznaczyć, gdzie się pojawiają."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09"
        }
      ],
      "record": true
    },
    "II.08": {
      "day": 5,
      "title": "Złote skrzydła",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Pod przyczółkiem unosi się kilka niewielkich ciem. Skrzydła odbijają światło, układające się w żyłki przypominające linie na mapie. Jedna siada na mokrym kamieniu. Mira przynosi małą szkatułkę z zasuszonymi roślinami, ale nie próbuje łapać owada."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Widziałam je wczoraj. Myślałam, że to kawałki popiołu."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Złotnice. Nie są tu nowe, tylko zwykle jest ich mniej. Te gromadzą się przy tym samym głazie, nawet kiedy wiatr zmienia kierunek."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Czy to znaczy, że wyczuwają anomalię?"
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Znaczy, że gromadzą się przy głazie. Reszta to pytania. Dlatego wolę, żebyś nie wpisywał im do jadłospisu Rezonansu."
        }
      ],
      "choices": [
        {
          "id": "watch",
          "label": "Przyglądam się skrzydłom.",
          "to": "II.08.watch",
          "set": {
            "mothKnowledge": "watch"
          }
        },
        {
          "id": "origin",
          "label": "Zapytam, skąd się tu wzięły.",
          "to": "II.08.origin",
          "set": {
            "mothKnowledge": "origin"
          }
        },
        {
          "id": "risk",
          "label": "Czy są niebezpieczne?",
          "to": "II.08.risk",
          "set": {
            "mothKnowledge": "risk"
          }
        },
        {
          "id": "leave",
          "label": "Wolę zostawić je w spokoju.",
          "to": "II.08.leave",
          "set": {
            "mothKnowledge": "leave"
          }
        }
      ],
      "record": true
    },
    "II.09.answer0": {
      "day": 5,
      "title": "Kamień pod korzeniami",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Reagują na nią przyrządy, a w jej pobliżu obserwujemy rozbieżności. To jeszcze nie znaczy, że jest przyczyną. Możliwe, że sama reaguje na to, co dzieje się tutaj."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09.menu"
        }
      ],
      "record": true
    },
    "II.09.answer1": {
      "day": 5,
      "title": "Kamień pod korzeniami",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Kael używa podobnego kompasu. Nie wiem, skąd wzięto pierwotny wzór. Zapytamy Edrana."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09.menu"
        }
      ],
      "record": true
    },
    "II.09.answer2": {
      "day": 5,
      "title": "Kamień pod korzeniami",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Nie dzisiaj. Przerysowanie znaku wystarczy. Jeżeli będzie można bezpiecznie zabrać fragment, zrobimy to po oględzinach."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09.menu"
        }
      ],
      "record": true
    },
    "II.09.answer3": {
      "day": 5,
      "title": "Kamień pod korzeniami",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Dobrze. Neri, zapisz miejsce i odległość. Nie potrzebujemy szukać silniejszej reakcji. Potrzebujemy wiedzieć, czy wynik da się powtórzyć."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09.menu"
        }
      ],
      "record": true
    },
    "II.09.menu": {
      "day": 5,
      "title": "Kamień pod korzeniami",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "To ona zmieniła most?",
          "to": "II.09.answer0",
          "when": {
            "II.09.answer0": null
          },
          "set": {
            "II.09.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Skąd Gildia zna ten znak?",
          "to": "II.09.answer1",
          "when": {
            "II.09.answer1": null
          },
          "set": {
            "II.09.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Zabierzmy ją do Archiwum.",
          "to": "II.09.answer2",
          "when": {
            "II.09.answer2": null
          },
          "set": {
            "II.09.answer2": true
          }
        },
        {
          "id": "q3",
          "label": "Sprawdźmy, czy odczyt powtórzy się z innej strony.",
          "to": "II.09.answer3",
          "when": {
            "II.09.answer3": null
          },
          "set": {
            "II.09.answer3": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.10"
        }
      ],
      "record": true
    },
    "II.09": {
      "day": 5,
      "title": "Kamień pod korzeniami",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Neri wskazuje miejsce, do którego zlatują się ćmy. Pośród korzeni widać płaski kamień, częściowo zasłonięty gliną. Na jego powierzchni znajdują się nierówne nacięcia. Alden przyklęka na stabilnym gruncie, usuwa luźne liście i oświetla płytę z boku. Wyłania się fragment niedomkniętego kręgu."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— To wygląda jak wasz herb."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Część naszego herbu. Przyjrzyj się zakończeniom linii. Nie są takie same."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Nie podnoście jej. Zaznaczmy miejsce, przerysujmy znak. Jeżeli coś tu oddziałuje na grunt, ostatnią rzeczą, jakiej potrzebuję, jest człowiek wyciągający to spod korzeni."
        },
        {
          "type": "direction",
          "text": "Kompas Wędrowca lub egzemplarz Gildii drży w pobliżu płyty. Po odsunięciu przyrządu drżenie ustępuje."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.09.menu"
        }
      ],
      "record": true
    },
    "II.10.answer0": {
      "day": 5,
      "title": "Trzy ogłoszenia",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Musisz tylko przeczytać, co podpisujesz. Reszta zależy od tego, na co masz ochotę. Jeżeli nikt ich nie weźmie, Alden, Torven i Mira i tak będą robić swoje."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.10.menu"
        }
      ],
      "record": true
    },
    "II.10.answer1": {
      "day": 5,
      "title": "Trzy ogłoszenia",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Dopóki dana praca jest potrzebna. Gdy już ktoś naprawi szopę, nie będę płacił drugiej osobie za naprawianie jej ponownie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.10.menu"
        }
      ],
      "record": true
    },
    "II.10.answer2": {
      "day": 5,
      "title": "Trzy ogłoszenia",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Jutro zobaczymy, czy znaleźliśmy obejście. Możesz z nami iść bez przyjmowania dodatkowej pracy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.10.menu"
        }
      ],
      "record": true
    },
    "II.10.menu": {
      "day": 5,
      "title": "Trzy ogłoszenia",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Muszę zrobić wszystkie?",
          "to": "II.10.answer0",
          "when": {
            "II.10.answer0": null
          },
          "set": {
            "II.10.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Mogę wziąć jedno później?",
          "to": "II.10.answer1",
          "when": {
            "II.10.answer1": null
          },
          "set": {
            "II.10.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "A jeśli interesuje mnie tylko główna wyprawa?",
          "to": "II.10.answer2",
          "when": {
            "II.10.answer2": null
          },
          "set": {
            "II.10.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11"
        }
      ],
      "record": true
    },
    "II.10": {
      "day": 5,
      "title": "Trzy ogłoszenia",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Popołudnie w Latarni. Silas siedzi przy tablicy, w dłoni trzyma trzy zwinięte kartki. Morrigan przynosi raport; Alden rozwija szkic. Neri została w osadzie, aby dokończyć zapis pomiarów."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Przywiozłaś mi trzy prośby, dwie mapy i zero worków mąki. Lita będzie zachwycona."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Wolałabym, żebyś najpierw przeczytał prośby. Mamy rannego człowieka i niebezpieczną przeprawę. Ogłoszenia mogą dotyczyć tylko tego, co uznaliśmy za bezpieczne."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Dobrze. Rozumiem różnicę pomiędzy kontraktem a zaproszeniem do utonięcia."
        },
        {
          "type": "direction",
          "text": "Silas przybija trzy osobne ogłoszenia. Nie ma wśród nich polecenia natychmiastowego przejścia przez most. Wszelkie zadania z tej tablicy są opcjonalnymi działaniami wewnątrz fikcyjnego świata. Nie należy przenosić ich literalnie do rzeczywistości."
        },
        {
          "type": "speech",
          "speaker": "OGŁOSZENIE A — Droga na nowo. Wystawca: Alden.",
          "text": "Pomóc porównać szkice i rozpoznać bezpieczne dojście z wyznaczonej trasy. Miejsce: Brzeziny. Zgłoszenie udziału na tablicy Gildii."
        },
        {
          "type": "speech",
          "speaker": "OGŁOSZENIE B — Ręce do pracy. Wystawca: Torven.",
          "text": "Przygotować zapasowe belki na stabilnym terenie i pomóc uporządkować materiały. Nie naprawiać przerwanego odcinka mostu. Zgłoszenie udziału na tablicy Gildii."
        },
        {
          "type": "speech",
          "speaker": "OGŁOSZENIE C — Złote skrzydła. Wystawca: Mira.",
          "text": "Pomóc spisać obserwacje Złotnic bez łapania i naruszania stanowiska. Zgłoszenie udziału na tablicy Gildii."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.10.menu"
        }
      ],
      "record": true
    },
    "II.11": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "A",
          "label": "Droga na nowo",
          "to": "II.11A",
          "when": {
            "workA": null
          },
          "set": {
            "workA": "accepted"
          }
        },
        {
          "id": "B",
          "label": "Ręce do pracy",
          "to": "II.11B",
          "when": {
            "workB": null
          },
          "set": {
            "workB": "accepted"
          }
        },
        {
          "id": "C",
          "label": "Złote skrzydła",
          "to": "II.11C",
          "when": {
            "workC": null
          },
          "set": {
            "workC": "accepted"
          }
        },
        {
          "id": "continue",
          "label": "Zakończ dzień piąty",
          "to": "II.12"
        }
      ],
      "record": true
    },
    "II.11A.answer0": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Dobrze. Stabilne punkty są dla nas ważniejsze niż próba dorysowania brakującego kawałka."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11A.menu"
        }
      ],
      "record": true
    },
    "II.11A.answer1": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Ale na podstawie czego? Najpierw zaznaczmy, gdzie naprawdę byliśmy. Resztę zostawię pustą."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11A.menu"
        }
      ],
      "record": true
    },
    "II.11A.answer2": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Mam je. Tu, pod tabelą. Nie wszystkie są dobre. Przy jednym mierzeniu sznur się zaczepił, więc skreśliłam wynik."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Właśnie tak powinno się pracować. Nie wyrzucać niewygodnych danych, tylko wyjaśnić, czemu nie można ich użyć."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11A.menu"
        }
      ],
      "record": true
    },
    "II.11A.menu": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Zaznaczmy odcinki, które zgadzają się na obu mapach.",
          "to": "II.11A.answer0",
          "when": {
            "II.11A.answer0": null
          },
          "set": {
            "II.11A.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Może trzeba narysować trzecią mapę?",
          "to": "II.11A.answer1",
          "when": {
            "II.11A.answer1": null
          },
          "set": {
            "II.11A.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Poproszę Neri, żeby pokazała własne pomiary.",
          "to": "II.11A.answer2",
          "when": {
            "II.11A.answer2": null
          },
          "set": {
            "II.11A.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11A.finish"
        }
      ],
      "record": true
    },
    "II.11A": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Brzeziny, stół z mapami. Neri przesuwa trzy kartki."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Tutaj wszystko się zgadza. Studnia, młyn, kuźnia. A tu mój rysunek przestaje pasować do rysunku Aldena. Zawsze przy tym samym zakręcie."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie zakładaj, że mój rysunek jest lepszy tylko dlatego, że mam więcej siwych włosów."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11A.menu"
        }
      ],
      "record": true
    },
    "II.11A.finish": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Wspólnie nanoszą stabilne punkty na nowy szkic. Alden kończy kontrolę bezpiecznego dojścia."
        }
      ],
      "choices": [
        {
          "id": "complete",
          "label": "Zakończ pracę",
          "to": "II.11",
          "set": {
            "workA": "completed"
          }
        }
      ],
      "record": true
    },
    "II.11B.answer0": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Sam? Spójrz, ile ludzi stoi na podwórzu. Kiedyś miałem warsztat, w którym każdy robił swoje. Teraz mamy osadę. To trochę większy warsztat i znacznie więcej kłótni."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11B.menu"
        }
      ],
      "record": true
    },
    "II.11B.answer1": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Pomaga, kiedy trzeba. Woli jednak włóczyć się z mapami. Nie zamierzam jej zabraniać rysować. Chcę tylko, żeby wiedziała, co zrobi, kiedy rysowanie przestanie wystarczać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11B.menu"
        }
      ],
      "record": true
    },
    "II.11B.answer2": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— W porządku. Nie potrzebuję towarzystwa do każdej myśli, która przejdzie mi przez głowę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11B.menu"
        }
      ],
      "record": true
    },
    "II.11B.menu": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Sam to wszystko robisz?",
          "to": "II.11B.answer0",
          "when": {
            "II.11B.answer0": null
          },
          "set": {
            "II.11B.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Neri nie pomaga ci przy deskach?",
          "to": "II.11B.answer1",
          "when": {
            "II.11B.answer1": null
          },
          "set": {
            "II.11B.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Dokończmy sortowanie.",
          "to": "II.11B.answer2",
          "when": {
            "II.11B.answer2": null
          },
          "set": {
            "II.11B.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11B.finish"
        }
      ],
      "record": true
    },
    "II.11B": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Warsztat. Torven rozdziela drewno na dwa stosy. Jeden z mieszkańców przynosi krzywą deskę."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Nie tę. Jeżeli ma przenosić ciężar, nie może być zgniła przy końcu. Odłóż ją do opału. Wędrowcze, tutaj masz kawałki do oznaczenia. Przynajmniej nie będą nam się mieszały z dobrym drewnem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11B.menu"
        }
      ],
      "record": true
    },
    "II.11B.finish": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Praca kończy się uporządkowaniem materiałów na lądzie. Torven nie zmienia nagle poglądów."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Dobrze zrobione. Powiem Silasowi, że sprawa załatwiona. A deskę z krzywym końcem zostaw. Olek chciał z niej zrobić półkę. Nie mam zamiaru wyjaśniać, czemu człowiek ze złamaną nogą potrzebuje półki."
        }
      ],
      "choices": [
        {
          "id": "complete",
          "label": "Zakończ pracę",
          "to": "II.11",
          "set": {
            "workB": "completed"
          }
        }
      ],
      "record": true
    },
    "II.11C.answer0": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Zgadza się. Zapiszmy to. Nie pisz jeszcze, że płyta je przyciąga; tego nie sprawdziliśmy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11C.menu"
        }
      ],
      "record": true
    },
    "II.11C.answer1": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— To możliwe. Przy płycie są inne rośliny niż na otwartym brzegu. Porównamy miejsca, kiedy Morrigan pozwoli tam wrócić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11C.menu"
        }
      ],
      "record": true
    },
    "II.11C.answer2": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Doskonale. Rozpoznawalny rysunek przyda się bardziej niż dziesięć zdań o magicznym blasku."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11C.menu"
        }
      ],
      "record": true
    },
    "II.11C.menu": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Najwięcej było ich przy płycie.",
          "to": "II.11C.answer0",
          "when": {
            "II.11C.answer0": null
          },
          "set": {
            "II.11C.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Może szukają konkretnej rośliny.",
          "to": "II.11C.answer1",
          "when": {
            "II.11C.answer1": null
          },
          "set": {
            "II.11C.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Chciałbym po prostu przerysować skrzydła.",
          "to": "II.11C.answer2",
          "when": {
            "II.11C.answer2": null
          },
          "set": {
            "II.11C.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11C.finish"
        }
      ],
      "record": true
    },
    "II.11C": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Dom zielarki. Na stole leży szkic brzegu z trzema znakami."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Tu widzieliśmy Złotnice rano, tu w południe, tutaj nie było żadnej. Neri zanotowała też kierunek wiatru. Chcę porównać, co się powtarza, nie wymyślać nowej legendy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.11C.menu"
        }
      ],
      "record": true
    },
    "II.11C.finish": {
      "day": 5,
      "title": "Trzy drobne sprawy (opcjonalne zlecenia)",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Wspólny zapis pozwala wzbogacić bestiariusz o opis stanowiska, bez uznawania hipotez za fakty. Mira podpisuje raport. Nie zbiera się owadów jako łupu."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Dziękuję. Następnym razem, kiedy zobaczysz coś dziwnego, nie musisz od razu wiedzieć, czym jest. Możesz najpierw dobrze się przyjrzeć."
        }
      ],
      "choices": [
        {
          "id": "complete",
          "label": "Zakończ pracę",
          "to": "II.11",
          "set": {
            "workC": "completed"
          }
        }
      ],
      "record": true
    },
    "II.12": {
      "day": 5,
      "title": "Wieści, które wracają",
      "theme": "archive",
      "lines": [
        {
          "type": "direction",
          "text": "Wieczór. Gildia. Edran przegląda odrys płyty. Kael czyta raport Morrigan. Silas oblicza, ile żywności trzeba dostarczyć z innych osad."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Niedomknięty krąg. Spotykałem takie kształty w kopiach dawnych inskrypcji. Nie rozpoznam pochodzenia na podstawie jednego rysunku."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— A reakcja kompasu?"
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— To już druga rzecz, którą możemy porównać. Przynieś mi szkic Aldena. I nie wkładajmy kompasu do żadnych zagłębień tylko dlatego, że ma odpowiedni kształt."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Na jutro potrzebuję ludzi do sprawdzenia obejścia. Nie do badań podziemi."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— A ja potrzebuję odpowiedzi, którędy przejedzie wóz. Dwa dni bez mąki da się przeżyć. Dwa tygodnie robią się ciekawsze."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Najpierw ludzie. Potem wozy."
        },
        {
          "type": "direction",
          "text": "Edran chowa rysunek do teczki. Na jej krawędzi widać plamę atramentu podobną do śladu po rozlanej wodzie. Przez chwilę szuka pióra, które trzyma w dłoni."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Jutro zajmiemy się tym dokładniej."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Zakończ dzień piąty",
          "to": "II.13.entry"
        }
      ],
      "record": true
    },
    "II.13.entry": {
      "day": 6,
      "title": "Pieprz, który przebył pół świata",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "visit",
          "label": "Usiądź przy stole",
          "to": "II.13"
        },
        {
          "id": "skip",
          "label": "Idź dalej",
          "to": "II.14"
        }
      ],
      "record": true
    },
    "II.13.answer0": {
      "day": 6,
      "title": "Pieprz, który przebył pół świata",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Nie wiem. Jeszcze nie próbowałem zupy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.13.menu"
        }
      ],
      "record": true
    },
    "II.13.answer1": {
      "day": 6,
      "title": "Pieprz, który przebył pół świata",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Gdyby sprawdzał własne, miałbym więcej czasu na handel."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.13.menu"
        }
      ],
      "record": true
    },
    "II.13.answer2": {
      "day": 6,
      "title": "Pieprz, który przebył pół świata",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Zabierz chleb. Przez nich zapomnę ci go dać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.13.menu"
        }
      ],
      "record": true
    },
    "II.13.menu": {
      "day": 6,
      "title": "Pieprz, który przebył pół świata",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "To chyba najlepszy interes, jaki dziś zrobiłeś.",
          "to": "II.13.answer0",
          "when": {
            "II.13.answer0": null
          },
          "set": {
            "II.13.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Czy Rovan zawsze sprawdza twoje rachunki?",
          "to": "II.13.answer1",
          "when": {
            "II.13.answer1": null
          },
          "set": {
            "II.13.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Zostawię was z tą sprawą.",
          "to": "II.13.answer2",
          "when": {
            "II.13.answer2": null
          },
          "set": {
            "II.13.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.14"
        }
      ],
      "record": true
    },
    "II.13": {
      "day": 6,
      "title": "Pieprz, który przebył pół świata",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Poranek w Gildii. Silas zajmuje miejsce przy stole Edrana. Na dłoni trzyma mały woreczek. Lita kroi chleb. Rovan właśnie przyniósł rachunek za dostarczone towary."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Pieprz z południowych marchii. Bardzo rzadki. Zostało niewiele."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Tak twierdziłeś poprzednio."
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— To woreczek z Brzezin. Poznaję szew."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— To, że kupiłem go w Brzezinach, nie oznacza, że nie był na południu."
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Owszem. Ja kupiłam tamten worek od młynarza. Nie oznacza to, że wyrósł na jego plecach. Ile chcesz?"
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Dla ciebie? Tyle, żebyśmy mogli nadal jadać obiady przy tym samym stole."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Czyli pożyczysz go bez opłaty?"
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Chętnie zobaczę, jak to wpisze do księgi."
        },
        {
          "type": "direction",
          "text": "Silas odkłada woreczek obok garnka. Lita bierze go bez pytania."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.13.menu"
        }
      ],
      "record": true
    },
    "II.14.repeat": {
      "day": 6,
      "title": "Odcinek, którego nie można przejść",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Biały pień. Głaz. Znak na słupku. A jeszcze ten sam dźwięk młyna, kiedy jesteśmy przy brzegu."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Dobrze. Oddzielimy obiekty, których położenie znamy, od wrażeń, których nie umiemy jeszcze zmierzyć. Jeśli droga się powtarza, nie musimy powtarzać wszystkich prób."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.14.finish"
        }
      ],
      "record": true
    },
    "II.14.compass": {
      "day": 6,
      "title": "Odcinek, którego nie można przejść",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Może pokazać, gdzie zmienia się odczyt. Nie pokaże nam, czy grunt jest bezpieczny. Mamy szkice ścieżki przy młynie; sprawdzimy je ze stabilnej strony."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.14.finish"
        }
      ],
      "record": true
    },
    "II.14.return": {
      "day": 6,
      "title": "Odcinek, którego nie można przejść",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Nie. Robili to już mieszkańcy. Nie będę powtarzała ryzykownej próby w nadziei, że tym razem wynik będzie inny."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.14.finish"
        }
      ],
      "record": true
    },
    "II.14.uncertain": {
      "day": 6,
      "title": "Odcinek, którego nie można przejść",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Ja też nie. Ale znam drugą drogę do młyna. Nie prowadzi przy samym moście. Mogę pokazać wam jej początek."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.14.finish"
        }
      ],
      "record": true
    },
    "II.14": {
      "day": 6,
      "title": "Odcinek, którego nie można przejść",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Później, na skraju Brzezin. Neri przygotowała trzy szkice. Alden prowadzi małą grupę wyłącznie po zbadanej ścieżce. Morrigan zatrzymuje ją przed zakrętem. W oddali widać biały pień brzozy i wysoki głaz. Na jednym ze szkiców pień znajduje się tuż przed głazem, na drugim za nim."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Wczoraj tędy wracaliśmy. Dzisiaj zrobiłam dwa pomiary z ojcem. Każdy kończył się przy tym samym pniu, mimo że szliśmy dalej."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jak zaznaczyliście początek?"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Zawiązaliśmy kawałek sznurka na słupku przed rozwidleniem. Słupek był na miejscu, kiedy wróciliśmy."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— W takim razie nikt nie będzie szedł dalej na własną rękę. Spróbujmy zrozumieć to, co już wiemy."
        },
        {
          "type": "direction",
          "text": "Z bezpiecznego punktu grupa obserwuje drogę. Alden pokazuje zapisy mieszkańców. Kolejne wejścia na ten sam odcinek zakończyły się powrotem do miejsca przy białej brzozie. Nie ustalono, czy osoby pokonały identyczny dystans ani ile czasu minęło. Nie traktować odczytów jako dowodu, że cała osada znajduje się poza normalnym czasem."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Neri zaznaczyła na mapie początek rozbieżności. Kończy się ona przy przeprawie. A przynajmniej tam kończą się nasze obserwacje."
        }
      ],
      "choices": [
        {
          "id": "repeat",
          "label": "Ustalmy, co zawsze się powtarza.",
          "to": "II.14.repeat",
          "set": {
            "loopAnalysis": "repeat"
          }
        },
        {
          "id": "compass",
          "label": "Czy można użyć kompasu, żeby znaleźć inną drogę?",
          "to": "II.14.compass",
          "set": {
            "loopAnalysis": "compass"
          }
        },
        {
          "id": "return",
          "label": "Czy wystarczy zawrócić i spróbować jeszcze raz?",
          "to": "II.14.return",
          "set": {
            "loopAnalysis": "return"
          }
        },
        {
          "id": "uncertain",
          "label": "Nie wiem, jak to rozwiązać.",
          "to": "II.14.uncertain",
          "set": {
            "loopAnalysis": "uncertain"
          }
        }
      ],
      "record": true
    },
    "II.14.finish": {
      "day": 6,
      "title": "Odcinek, którego nie można przejść",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Neri, pokaż to Aldenowi. Jeżeli odcinek okaże się stabilny, będziecie mogli go oznaczyć. Nie przechodzimy przez nieznany teren tylko dlatego, że na mapie widać linię."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.15"
        }
      ],
      "record": true
    },
    "II.15": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Stara ścieżka prowadzi po wyższym brzegu, poza obszarem oznaczonym na mapie Aldena. Podmokły odcinek kończy się na kamiennej drodze używanej przez młynarza. Mieszkańcy znają ten szlak, lecz przestał być regularnie używany, ponieważ wozy miały do niego zbyt stromy dojazd. Alden i Neri sprawdzają punkty kontrolne. Kompasy w tym miejscu nie wykazują rozbieżności, którą obserwowano przy płycie."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Tutaj jest miejsce, gdzie ojciec kiedyś składował drewno. Droga za młynem łączy się z traktem kawałek za rozstajem."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Na obu mapach przebiega podobnie. Zapiszmy pomiary z wejścia i powrotu."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Najpierw ludzie pieszo. Wóz dopiero po oględzinach. Torven musi wiedzieć, że to obejście, nie naprawiony most."
        }
      ],
      "choices": [
        {
          "id": "route",
          "label": "Dalej",
          "to": "II.15.route",
          "when": {
            "workA": "completed"
          }
        },
        {
          "id": "none",
          "label": "Dalej",
          "to": "II.15.no-route",
          "when": {
            "workA": null
          }
        }
      ],
      "record": true
    },
    "II.15.route": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— To ten odcinek, który zaznaczyliśmy przy stole. Wreszcie jedna z moich kartek przydaje się poza stołem."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Przydawały się wcześniej. Dzisiaj mamy tylko bardziej widoczny dowód."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.15.choice"
        }
      ],
      "record": true
    },
    "II.15.no-route": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Neri sprawdziła szkice z mieszkańcami. Zrobiliśmy pomiary na obu końcach. Wyniki są zgodne."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.15.choice"
        }
      ],
      "record": true
    },
    "II.15.choice.credit": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Znałam tę drogę od dziecka. Alden pomógł mi sprawdzić, czy nadal prowadzi tam, gdzie powinna."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Tak zapiszemy w raporcie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.15.finish"
        }
      ],
      "record": true
    },
    "II.15.choice.caution": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Oczywiście. Zgodne pomiary nie oznaczają, że nigdy już się nie zmienią. Będziemy je powtarzać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.15.finish"
        }
      ],
      "record": true
    },
    "II.15.choice.supply": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Małe ładunki i zaopatrzenie dla rannych w pierwszej kolejności. Silas dostanie wiadomość. Nie wznawiamy ciężkiego transportu, dopóki nie będzie na to warunków."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.15.finish"
        }
      ],
      "record": true
    },
    "II.15.choice.plate": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Pozostaje na miejscu. Chcę sprawdzić, czy zmiany przy niej ustaną, kiedy ludzie przestaną używać starej drogi. Nie mówię, że ich obecność jest przyczyną. Potrzebujemy dalszych obserwacji."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.15.finish"
        }
      ],
      "record": true
    },
    "II.15.choice": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "credit",
          "label": "To Neri znalazła przejście.",
          "to": "II.15.choice.credit",
          "set": {
            "passageResponse": "credit"
          }
        },
        {
          "id": "caution",
          "label": "Wciąż trzeba zachować ostrożność.",
          "to": "II.15.choice.caution",
          "set": {
            "passageResponse": "caution"
          }
        },
        {
          "id": "supply",
          "label": "W takim razie możemy wznowić dostawy.",
          "to": "II.15.choice.supply",
          "set": {
            "passageResponse": "supply"
          }
        },
        {
          "id": "plate",
          "label": "A co z płytą?",
          "to": "II.15.choice.plate",
          "set": {
            "passageResponse": "plate"
          }
        }
      ],
      "record": true
    },
    "II.15.finish": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Torven przychodzi na miejsce. Neri pokazuje mu szkic. Mężczyzna długo nie odpowiada."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Pieszo przejdą. Wozy nie wszystkie. Będziemy musieli przygotować podłoże."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Ale przejdą."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Tak. Przejdą."
        },
        {
          "type": "direction",
          "text": "Zwraca się do Morrigan."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Możemy znieść płótno do Miry, zanim zapadnie noc. I trochę mąki w drugą stronę. Nie wszystko, co obiecaliśmy, ale wystarczy na początek."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Przyjmiemy. Zapas dla was zostaje w osadzie."
        }
      ],
      "choices": [
        {
          "id": "timber",
          "label": "Dalej",
          "to": "II.15.timber",
          "when": {
            "workB": "completed"
          }
        },
        {
          "id": "none",
          "label": "Dalej",
          "to": "II.16.entry",
          "when": {
            "workB": null
          }
        }
      ],
      "record": true
    },
    "II.15.timber": {
      "day": 6,
      "title": "Przejście przy młynie",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Przydadzą się te belki, które uporządkowaliśmy. Zrobimy z nich podkład na błotnistym odcinku. Widzisz? Nie wszystko, co robi Wędrowiec, musi polegać na wędrowaniu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.16.entry"
        }
      ],
      "record": true
    },
    "II.16.entry": {
      "day": 6,
      "title": "Rytm, który można zmienić (opcjonalna scena osobista)",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "visit",
          "label": "Porozmawiaj przy ogniu",
          "to": "II.16"
        },
        {
          "id": "skip",
          "label": "Idź dalej",
          "to": "II.17.entry"
        }
      ],
      "record": true
    },
    "II.16.fits": {
      "day": 6,
      "title": "Rytm, który można zmienić (opcjonalna scena osobista)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W takim razie nie musimy go zmieniać. Lepiej zostawić coś, co działa, niż za każdym razem szukać nowej próby."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.17.entry"
        }
      ],
      "record": true
    },
    "II.16.hard": {
      "day": 6,
      "title": "Rytm, który można zmienić (opcjonalna scena osobista)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Możemy zmniejszyć zakres albo zmienić porę. Jeżeli nie chcesz go kontynuować, nie będę wpisywał ci kolejnego w zamian. Ty wiesz, ile miejsca masz na to w swoim dniu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.17.entry"
        }
      ],
      "record": true
    },
    "II.16.none": {
      "day": 6,
      "title": "Rytm, który można zmienić (opcjonalna scena osobista)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Możesz wybrać jedną drobną rzecz, której chcesz poświęcić uwagę. Możesz też odłożyć decyzję. Zrobimy to wtedy, kiedy będziesz miał ochotę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.17.entry"
        }
      ],
      "record": true
    },
    "II.16.sit": {
      "day": 6,
      "title": "Rytm, który można zmienić (opcjonalna scena osobista)",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze."
        },
        {
          "type": "direction",
          "text": "Kael przesuwa kubek bliżej Wędrowca. Przez chwilę słychać wyłącznie trzask drewna."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.17.entry"
        }
      ],
      "record": true
    },
    "II.16": {
      "day": 6,
      "title": "Rytm, który można zmienić (opcjonalna scena osobista)",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Wieczór. Latarnia. Kael siedzi przy ogniu, na kolanach naprawia skórzane etui. Obok znajduje się pusta gliniana doniczka i mały woreczek nasion, które Lita zostawiła do przeniesienia."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze, że mamy wiadomość o Brzezinach. Jutro zobaczymy, czy przejście wytrzyma kolejną noc. A teraz, jeśli masz ochotę, możemy porozmawiać o twoich sprawach."
        }
      ],
      "choices": [
        {
          "id": "fits",
          "label": "Rytuał mi odpowiada.",
          "to": "II.16.fits",
          "set": {
            "ritualTalk": "fits"
          }
        },
        {
          "id": "hard",
          "label": "Okazał się zbyt trudny.",
          "to": "II.16.hard",
          "set": {
            "ritualTalk": "hard"
          }
        },
        {
          "id": "none",
          "label": "Jeszcze nie wybrałem rytuału.",
          "to": "II.16.none",
          "set": {
            "ritualTalk": "none"
          }
        },
        {
          "id": "sit",
          "label": "Chcę tylko posiedzieć przy ogniu.",
          "to": "II.16.sit",
          "set": {
            "ritualTalk": "sit"
          }
        }
      ],
      "record": true
    },
    "II.17.entry": {
      "day": 6,
      "title": "Ostatnie światło w oknie (opcjonalne)",
      "theme": "archive",
      "lines": [],
      "choices": [
        {
          "id": "visit",
          "label": "Odwiedź Archiwum",
          "to": "II.17"
        },
        {
          "id": "skip",
          "label": "Idź dalej",
          "to": "II.18"
        }
      ],
      "record": true
    },
    "II.17.answer0": {
      "day": 6,
      "title": "Ostatnie światło w oknie (opcjonalne)",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Na starość człowiek zaczyna robić listy rzeczy, których dawniej nie trzeba było zapisywać. Nie ma w tym niczego szczególnie niezwykłego. Tyle że moja praca polega właśnie na zapisywaniu, więc czasem wygląda to jak wyjątkowo długi dzień w pracy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.17.menu"
        }
      ],
      "record": true
    },
    "II.17.answer1": {
      "day": 6,
      "title": "Ostatnie światło w oknie (opcjonalne)",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Mam przeczucie, że widziałem go gdzieś wcześniej. Nie będę jednak mówił Aldenowi, że przeczucie jest źródłem kartograficznym. Jutro pokażę Kaelowi kilka starszych dokumentów."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.17.menu"
        }
      ],
      "record": true
    },
    "II.17.answer2": {
      "day": 6,
      "title": "Ostatnie światło w oknie (opcjonalne)",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Możesz nie przestawiać książek na stole. To już będzie bardzo dużo."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.17.menu"
        }
      ],
      "record": true
    },
    "II.17.menu": {
      "day": 6,
      "title": "Ostatnie światło w oknie (opcjonalne)",
      "theme": "archive",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Dużo masz dziś pracy.",
          "to": "II.17.answer0",
          "when": {
            "II.17.answer0": null
          },
          "set": {
            "II.17.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Czy rozpoznałeś znak z płyty?",
          "to": "II.17.answer1",
          "when": {
            "II.17.answer1": null
          },
          "set": {
            "II.17.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Mogę jakoś pomóc?",
          "to": "II.17.answer2",
          "when": {
            "II.17.answer2": null
          },
          "set": {
            "II.17.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.18"
        }
      ],
      "record": true
    },
    "II.17": {
      "day": 6,
      "title": "Ostatnie światło w oknie (opcjonalne)",
      "theme": "archive",
      "lines": [
        {
          "type": "direction",
          "text": "W Archiwum Edran siedzi nad kopią inskrypcji. Przy drzwiach leży jego płaszcz. Z kieszeni wystaje kawałek papieru z listą codziennych czynności: zapalić lampę, zamknąć okno, odłożyć klucz. Gracz może zobaczyć kartkę tylko wtedy, gdy Edran sam ją podniesie."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Ach, dobrze, że jesteś. Czy Alden zabrał swój szkic?"
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— Zostawił ci kopię."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Tak. Oczywiście. Jest tutaj."
        },
        {
          "type": "direction",
          "text": "Wsuwa listę do kieszeni."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.17.menu"
        }
      ],
      "record": true
    },
    "II.18.cause": {
      "day": 7,
      "title": "Świt, który przyszedł raz",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie mamy odpowiedzi. Zjawisko osłabło podczas naszych obserwacji. Obejście zmniejszyło ryzyko dla ludzi, ale nie dowodzi, że usunęło przyczynę. Płyta nadal jest na miejscu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19"
        }
      ],
      "record": true
    },
    "II.18.safe": {
      "day": 7,
      "title": "Świt, który przyszedł raz",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Na tyle, na ile może być bezpieczne miejsce z uszkodzonym mostem. Zegar i pamięć zachowują się normalnie. Jeżeli coś się zmieni, zapiszemy to i damy wam znać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19"
        }
      ],
      "record": true
    },
    "II.18.bell": {
      "day": 7,
      "title": "Świt, który przyszedł raz",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Wczoraj też by mnie to ucieszyło. Za tydzień pewnie znów będę na niego narzekała. I chyba właśnie tego chcę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19"
        }
      ],
      "record": true
    },
    "II.18.bridge": {
      "day": 7,
      "title": "Świt, który przyszedł raz",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Zmierzymy grunt, sprowadzimy drewno, naprawimy to, co naprawdę się zepsuło. To potrwa. Ale przynajmniej wiemy, od czego zacząć."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19"
        }
      ],
      "record": true
    },
    "II.18": {
      "day": 7,
      "title": "Świt, który przyszedł raz",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Brzeziny. Nad dachami wstaje słońce. Na placu przy studni Neri siedzi na skrzynce i liczy uderzenia dzwonu. Mira stoi przed domem, a Alden przynosi wyniki pomiarów z obu stron przeprawy."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Sześć. Wczoraj przy tej porze zdawało mi się, że liczę od początku dwa razy. Dzisiaj wszyscy zapisaliśmy sześć."
        },
        {
          "type": "speech",
          "speaker": "MIRA",
          "text": "— Gospodyni pamięta, komu oddała chleb. Olek wie, kiedy córka przyniosła mu kolację. Nie zanotowaliśmy od nocy żadnej z wcześniejszych rozbieżności."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Przy moście nadal jest luka. Ale nie zmieniła się podczas ostatnich pomiarów. Na odcinku przy białej brzozie można przejść tam i z powrotem, a punkty kontrolne pozostają na miejscu."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Nadal nie otwieramy uszkodzonego mostu. Obejście pozostaje w użyciu. Zabezpieczenia zostają do czasu naprawy."
        },
        {
          "type": "direction",
          "text": "W oddali Torven rozmawia z młynarzem. Po chwili podchodzi."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Znalazłem go wczoraj wieczorem przy tych samych deskach co rano. Tym razem pamiętał, że zaczęliśmy od innej strony. Mam nadzieję, że jutro wreszcie będę mógł narzekać tylko na zwykłe rzeczy."
        }
      ],
      "choices": [
        {
          "id": "cause",
          "label": "Co spowodowało ustąpienie anomalii?",
          "to": "II.18.cause",
          "set": {
            "dawnResponse": "cause"
          }
        },
        {
          "id": "safe",
          "label": "Czy to znaczy, że Brzeziny są bezpieczne?",
          "to": "II.18.safe",
          "set": {
            "dawnResponse": "safe"
          }
        },
        {
          "id": "bell",
          "label": "Dobrze znów słyszeć zwyczajny dzwon.",
          "to": "II.18.bell",
          "set": {
            "dawnResponse": "bell"
          }
        },
        {
          "id": "bridge",
          "label": "Co dalej z mostem?",
          "to": "II.18.bridge",
          "set": {
            "dawnResponse": "bridge"
          }
        }
      ],
      "record": true
    },
    "II.19.conversation.answer0": {
      "day": 7,
      "title": "Chleb na drogę",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Dziękuję. Następnym razem chcę zrobić coś, czego nie trzeba będzie od razu poprawiać. Chociaż Alden twierdzi, że to niemożliwe."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19.conversation.menu"
        }
      ],
      "record": true
    },
    "II.19.conversation.answer1": {
      "day": 7,
      "title": "Chleb na drogę",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Tak. Nie skończyłam mapy. I ojciec będzie potrzebował pomocy. To nie znaczy, że tu zostanę na zawsze."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19.conversation.menu"
        }
      ],
      "record": true
    },
    "II.19.conversation.answer2": {
      "day": 7,
      "title": "Chleb na drogę",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Do zobaczenia. Jeśli będziesz miał ciekawą mapę, przynieś ją."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19.conversation.menu"
        }
      ],
      "record": true
    },
    "II.19.conversation.menu": {
      "day": 7,
      "title": "Chleb na drogę",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Twoje mapy naprawdę się przydały.",
          "to": "II.19.conversation.answer0",
          "when": {
            "II.19.conversation.answer0": null
          },
          "set": {
            "II.19.conversation.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "Zostaniesz na razie w Brzezinach?",
          "to": "II.19.conversation.answer1",
          "when": {
            "II.19.conversation.answer1": null
          },
          "set": {
            "II.19.conversation.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Do zobaczenia.",
          "to": "II.19.conversation.answer2",
          "when": {
            "II.19.conversation.answer2": null
          },
          "set": {
            "II.19.conversation.answer2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.20"
        }
      ],
      "record": true
    },
    "II.19.conversation": {
      "day": 7,
      "title": "Chleb na drogę",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Alden, kiedy będzie następna wyprawa?"
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Neri."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Pytam tylko o termin."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Najpierw muszę porównać mapy w Archiwum. Później porozmawiamy o tym razem. Bez żadnych obietnic."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19.conversation.menu"
        }
      ],
      "record": true
    },
    "II.19.helped": {
      "day": 7,
      "title": "Chleb na drogę",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Muszę przyznać, że przydały się dodatkowe ręce. Nadal uważam, że człowiek powinien wiedzieć, co robi. Ale niekoniecznie musi wiedzieć to przez całe życie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19.conversation"
        }
      ],
      "record": true
    },
    "II.19.unassisted": {
      "day": 7,
      "title": "Chleb na drogę",
      "theme": "village",
      "lines": [
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Powiedzcie Kaelowi, że rozmowy o dostawach możemy wznowić. Następnym razem może przyjechać sam. Chętnie powiem mu, co myślę o cenach drewna."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.19.conversation"
        }
      ],
      "record": true
    },
    "II.19": {
      "day": 7,
      "title": "Chleb na drogę",
      "theme": "village",
      "lines": [
        {
          "type": "direction",
          "text": "Torven przynosi niewielki worek mąki i owinięty chleb. Neri zawiązuje sznurek wokół pakunku. Morrigan sprawdza listę zaopatrzenia dla Miry."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— To dla Latarni. Więcej przywieziemy, kiedy przygotujemy drogę pod wozy."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Dziękuję. Nie bierzemy niczego z zapasu przeznaczonego dla rannych."
        },
        {
          "type": "speech",
          "speaker": "TORVEN",
          "text": "— Wiem, ile mam. Nie przyjechaliście tu po jałmużnę, a my nie zamierzamy być jej stałymi odbiorcami."
        }
      ],
      "choices": [
        {
          "id": "help-a",
          "label": "Dalej",
          "to": "II.19.helped",
          "when": {
            "workA": "completed"
          }
        },
        {
          "id": "help-b",
          "label": "Dalej",
          "to": "II.19.helped",
          "when": {
            "workA": null,
            "workB": "completed"
          }
        },
        {
          "id": "help-c",
          "label": "Dalej",
          "to": "II.19.helped",
          "when": {
            "workA": null,
            "workB": null,
            "workC": "completed"
          }
        },
        {
          "id": "alone",
          "label": "Dalej",
          "to": "II.19.unassisted",
          "when": {
            "workA": null,
            "workB": null,
            "workC": null
          }
        }
      ],
      "record": true
    },
    "II.20.bridge": {
      "day": 7,
      "title": "Raport w Archiwum",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Opisz to własnymi słowami. Możesz też użyć krótkiej relacji z pomiarów. Zostawmy rozróżnienie między obserwacją a przypuszczeniem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.20.finish"
        }
      ],
      "record": true
    },
    "II.20.people": {
      "day": 7,
      "title": "Raport w Archiwum",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Torven nie należy do ludzi, których łatwo zapomnieć. Zapisz, co rzeczywiście powiedział, nie to, co naszym zdaniem miał na myśli."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.20.finish"
        }
      ],
      "record": true
    },
    "II.20.passage": {
      "day": 7,
      "title": "Raport w Archiwum",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Tak to opiszemy. Neri wskazała dojście, Alden i Morrigan je sprawdzili. Jeśli uczestniczyłeś w dodatkowych pracach, zaznaczymy również twój udział."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.20.finish"
        }
      ],
      "record": true
    },
    "II.20.none": {
      "day": 7,
      "title": "Raport w Archiwum",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Dobrze. Raport Gildii wystarczy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.20.finish"
        }
      ],
      "record": true
    },
    "II.20": {
      "day": 7,
      "title": "Raport w Archiwum",
      "theme": "archive",
      "lines": [
        {
          "type": "direction",
          "text": "Edran stawia na stole trzy kałamarze i przynosi księgę. Kael stoi przy oknie. Alden rozkłada mapy, Morrigan kładzie obok wykaz zaopatrzenia."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— W takim razie zapisujemy: przejście znalezione, dostawy częściowo wznowione, most nadal wymaga naprawy. Obserwowane zaburzenia czasu i pamięci ustały. Przyczyna nieustalona. Czy coś pominąłem?"
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Że Neri znalazła drogę, a mieszkańcy pomogli ją sprawdzić. Nie zapisuj, że Gildia uratowała osadę w pojedynkę."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Słusznie."
        }
      ],
      "choices": [
        {
          "id": "bridge",
          "label": "Chcę zapisać, co zobaczyłem przy moście.",
          "to": "II.20.bridge",
          "set": {
            "archivalResponse": "bridge"
          }
        },
        {
          "id": "people",
          "label": "Chcę zapisać rozmowę z mieszkańcami.",
          "to": "II.20.people",
          "set": {
            "archivalResponse": "people"
          }
        },
        {
          "id": "passage",
          "label": "Najważniejsze było znalezienie obejścia.",
          "to": "II.20.passage",
          "set": {
            "archivalResponse": "passage"
          }
        },
        {
          "id": "none",
          "label": "Nie chcę osobistego wpisu.",
          "to": "II.20.none",
          "set": {
            "archivalResponse": "none"
          }
        }
      ],
      "record": true
    },
    "II.20.finish": {
      "day": 7,
      "title": "Raport w Archiwum",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wieczorem przyjdź do sali, jeśli masz ochotę. Zwykle po pierwszej wyprawie rozmawiamy o tym, co dalej. Nie będzie żadnego egzaminu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.entry"
        }
      ],
      "record": true
    },
    "II.21.entry": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "visit",
          "label": "Przyjmij zaproszenie",
          "to": "II.21"
        },
        {
          "id": "skip",
          "label": "Idź dalej",
          "to": "II.22"
        }
      ],
      "record": true
    },
    "II.21": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "W komnacie Wędrowca leży kartka opatrzona złotą pieczęcią Gildii. Nie jest to nowa waluta ani nagroda. Na kartce krótkie zaproszenie."
        },
        {
          "type": "speech",
          "speaker": "ZAPROSZENIE",
          "text": "„Przy ogniu jest dla ciebie miejsce. Dziś wieczorem porozmawiamy o twojej drodze. Kael.”"
        },
        {
          "type": "direction",
          "text": "Sala główna. Kilka krzeseł stoi blisko kominka. Edran przynosi księgę, Morrigan odkłada rękawice, Silas nalewa sobie naparu. Rovan przyniósł dodatkowy kubek. Nie ma tłumu ani podniosłej muzyki, która wymuszałaby określone emocje. To niewielkie spotkanie ludzi, którzy znają się od niedawna."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Zanim zaczniemy, pragnę zapewnić, że żadne należności wobec Gildii nie są dzisiaj przedmiotem przysięgi."
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Twoje należności są przedmiotem jutrzejszej rozmowy."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Tym bardziej cieszę się, że mamy dzisiaj."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Mamy w tej księdze rozmaite deklaracje. Niektóre mają pół strony, niektóre jedno słowo. Są też puste miejsca. Nie uzupełniamy ich za nikogo."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Jeżeli zostajesz z nami, obowiązują cię zasady, które chronią innych: szanujesz ich granice, dotrzymujesz uzgodnień, nie narażasz ludzi dla własnej ciekawości. To zasady wspólnego życia, a nie obietnica, że nigdy nie popełnisz błędu."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie proszę cię, żebyś obiecał nam zwycięstwo. Powiedz jedynie, czego nie chcesz utracić podczas swojej podróży. Jeśli nie chcesz niczego deklarować, też możesz zostać przy tym ogniu."
        }
      ],
      "choices": [
        {
          "id": "join",
          "label": "Dalej",
          "to": "II.21.intention-join",
          "when": {
            "guildIntention": "join"
          }
        },
        {
          "id": "independent",
          "label": "Dalej",
          "to": "II.21.intention-independent",
          "when": {
            "guildIntention": "independent"
          }
        },
        {
          "id": "undecided",
          "label": "Dalej",
          "to": "II.21.intention-undecided",
          "when": {
            "guildIntention": "undecided"
          }
        }
      ],
      "record": true
    },
    "II.21.intention-join": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wtedy mówiłeś, że chcesz zostać z nami. Dzisiaj możesz podtrzymać tę decyzję albo ją zmienić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.oath"
        }
      ],
      "record": true
    },
    "II.21.intention-independent": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Pamiętam, że wolisz własną drogę. Nie jest to przeszkodą w korzystaniu z gościnności Latarni."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.oath"
        }
      ],
      "record": true
    },
    "II.21.intention-undecided": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie musisz dziś znać odpowiedzi bardziej niż trzy dni temu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.oath"
        }
      ],
      "record": true
    },
    "II.21.oath.courage": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie musisz przestać się bać, żeby mieć wpływ na następny krok. Zapiszemy dokładnie to, co powiedziałeś."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.membership"
        }
      ],
      "record": true
    },
    "II.21.oath.pace": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— W takim razie nie będziemy mylić pośpiechu z postępem. Dobrze jest czasem sprawdzić, czy tempo wciąż ci odpowiada."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.membership"
        }
      ],
      "record": true
    },
    "II.21.oath.change": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— A ja chętnie zaznaczę na mapie miejsce, w którym zmieniłeś drogę. Zawrócenie też jest ruchem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.membership"
        }
      ],
      "record": true
    },
    "II.21.oath.failures": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— W kronice jest miejsce na błędy. Nie są jej jedyną treścią."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.membership"
        }
      ],
      "record": true
    },
    "II.21.oath.knowledge": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— W takim razie życzę ci wielu pytań. I kilku odpowiedzi, które warto zachować."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.membership"
        }
      ],
      "record": true
    },
    "II.21.oath.custom": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Mogę zapisać twoje słowa tak, jak je podałeś. Czy tak właśnie ma zostać?"
        }
      ],
      "choices": [
        {
          "id": "save",
          "label": "Tak.",
          "to": "II.21.oath.save",
          "set": {
            "oath": "custom"
          }
        },
        {
          "id": "omit",
          "label": "Nie chcę jednak tego zapisywać.",
          "to": "II.21.oath.omit",
          "set": {
            "oath": "defer"
          }
        }
      ],
      "record": true
    },
    "II.21.oath.defer": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie musisz być. Jeżeli kiedyś zechcesz wrócić do tej rozmowy, wrócimy. Dzisiaj możesz po prostu z nami zostać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.membership"
        }
      ],
      "record": true
    },
    "II.21.oath.question": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie potrzebujemy jej, żebyś mógł należeć do tego miejsca. Kiedy zaczynaliśmy, ludzie sami chcieli zapisywać, po co ruszają dalej. Stało się to naszym zwyczajem. Nie prawem."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Zwyczaje można zmieniać. Czy chciałbyś coś zapisać, czy zostawiamy stronę pustą?"
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.oath"
        }
      ],
      "record": true
    },
    "II.21.oath": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "courage",
          "label": "Nie chcę, by strach decydował o całej mojej przyszłości.",
          "to": "II.21.oath.courage",
          "set": {
            "oath": "courage"
          }
        },
        {
          "id": "pace",
          "label": "Chcę rozwijać się we własnym tempie.",
          "to": "II.21.oath.pace",
          "set": {
            "oath": "pace"
          }
        },
        {
          "id": "change",
          "label": "Chcę mieć odwagę zmieniać kierunek.",
          "to": "II.21.oath.change",
          "set": {
            "oath": "change"
          }
        },
        {
          "id": "failures",
          "label": "Nie chcę definiować siebie przez porażki.",
          "to": "II.21.oath.failures",
          "set": {
            "oath": "failures"
          }
        },
        {
          "id": "knowledge",
          "label": "Chcę szukać wiedzy i doświadczeń.",
          "to": "II.21.oath.knowledge",
          "set": {
            "oath": "knowledge"
          }
        },
        {
          "id": "custom",
          "label": "Chcę wypowiedzieć własne słowa.",
          "to": "II.21.oath.custom",
          "set": {
            "oath": "custom"
          }
        },
        {
          "id": "defer",
          "label": "Nie jestem gotów na przysięgę.",
          "to": "II.21.oath.defer",
          "set": {
            "oath": "defer"
          }
        },
        {
          "id": "question",
          "label": "Zamiast przysięgi mam pytanie. Dlaczego właściwie jej potrzebujecie?",
          "to": "II.21.oath.question",
          "set": {
            "askedOath": true
          },
          "when": {
            "askedOath": null
          }
        }
      ],
      "record": true
    },
    "II.21.oath.save": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Dobrze."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.membership"
        }
      ],
      "record": true
    },
    "II.21.oath.omit": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— W takim razie zostawię miejsce puste."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.membership"
        }
      ],
      "record": true
    },
    "II.21.membership.member": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Dobrze. Zasady współżycia obowiązują nas wszystkich. Jeżeli kiedyś zechcesz odejść, powiedz nam o tym."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.finish"
        }
      ],
      "record": true
    },
    "II.21.membership.guest": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Niech tak będzie. Możesz korzystać z naszych dróg i wracać tutaj. Wędrowiec nie musi nosić naszej barwy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.finish"
        }
      ],
      "record": true
    },
    "II.21.membership.later": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W porządku. Nie ma terminu, do którego musisz wybrać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.21.finish"
        }
      ],
      "record": true
    },
    "II.21.membership": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "member",
          "label": "Chcę współpracować z Gildią jako jej członek.",
          "to": "II.21.membership.member",
          "set": {
            "membership": "member"
          }
        },
        {
          "id": "guest",
          "label": "Chcę zachować niezależność i pozostać waszym gościem.",
          "to": "II.21.membership.guest",
          "set": {
            "membership": "guest"
          }
        },
        {
          "id": "later",
          "label": "Jeszcze nie podejmuję decyzji.",
          "to": "II.21.membership.later",
          "set": {
            "membership": "later"
          }
        }
      ],
      "record": true
    },
    "II.21.finish": {
      "day": 7,
      "title": "Niedomknięty krąg",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Cokolwiek wybierzesz, drzwi nie zamkną się za tobą na zawsze. A teraz, zanim Lita zacznie nas szukać, chodźmy zjeść."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Nareszcie część uroczystości, do której mogę się zobowiązać bez żadnych zastrzeżeń."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.22"
        }
      ],
      "record": true
    },
    "II.22.answer0": {
      "day": 7,
      "title": "Pierwszy znak na kompasie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie sądzę, żeby metal znał nasze zwyczaje. Ale my nadajemy tym znakom własne znaczenia. Pierwszy nazywamy Przynależnością. Nie dlatego, że trzeba należeć do Gildii. Dlatego, że poznaliśmy miejsce, do którego można wracać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.22.menu"
        }
      ],
      "record": true
    },
    "II.22.answer1": {
      "day": 7,
      "title": "Pierwszy znak na kompasie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Niczego to nie zmienia. Nie wręczamy kompasu w zamian za słowa."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.22.menu"
        }
      ],
      "record": true
    },
    "II.22.answer2": {
      "day": 7,
      "title": "Pierwszy znak na kompasie",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— W stronę lasu. Na razie to odczyt. Jutro spróbujemy ustalić, czy daje się powtórzyć poza murami."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.22.menu"
        }
      ],
      "record": true
    },
    "II.22.menu": {
      "day": 7,
      "title": "Pierwszy znak na kompasie",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "q0",
          "label": "Czy kompas rozpoznał, że zostaliśmy Wędrowcami?",
          "to": "II.22.answer0",
          "when": {
            "II.22.answer0": null
          },
          "set": {
            "II.22.answer0": true
          }
        },
        {
          "id": "q1",
          "label": "A jeśli nie złożyłem przysięgi?",
          "to": "II.22.answer1",
          "when": {
            "II.22.answer1": null,
            "oath": "defer"
          },
          "set": {
            "II.22.answer1": true
          }
        },
        {
          "id": "q2",
          "label": "Dokąd wskazuje?",
          "to": "II.22.answer2",
          "when": {
            "II.22.answer2": null
          },
          "set": {
            "II.22.answer2": true
          }
        },
        {
          "id": "q1-skipped",
          "label": "A jeśli nie złożyłem przysięgi?",
          "to": "II.22.answer1",
          "when": {
            "oath": null,
            "II.22.answer1": null
          },
          "set": {
            "II.22.answer1": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "book-two-end"
        }
      ],
      "record": true
    },
    "II.22": {
      "day": 7,
      "title": "Pierwszy znak na kompasie",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Później. Przy stole Alden rozkłada mapę z odcinkiem prowadzącym ku lasowi. Kael trzyma swój uszkodzony kompas."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Wczoraj po powrocie sprawdzałem kilka przyrządów. W pobliżu okna odczyt jest inny niż przy wewnętrznej ścianie. Chcę to porównać z mapą."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "II.22.menu"
        }
      ],
      "record": true
    },
    "book-two-end": {
      "day": 7,
      "title": "Księga II",
      "theme": "village",
      "lines": [],
      "choices": [
        {
          "id": "book-three",
          "label": "Rozpocznij Księgę III",
          "to": "III.01"
        }
      ],
      "record": true
    },
    "III.01.route": {
      "day": 8,
      "title": "Mapa pod talerzem",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Przed laty przejeżdżały tamtędy wozy z solą. Nie była najkrótsza, ale była szeroka. Jeżeli nie przetrwała, przynajmniej wykreślimy jedną możliwość."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Narysuję obok znak zapytania, nie kreskę. Kreska oznaczałaby, że wiem, czego już nie ma."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.02"
        }
      ]
    },
    "III.01.ring": {
      "day": 8,
      "title": "Mapa pod talerzem",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Być może. Nie będę jednak wysyłał ludzi w nieznane za kawałkiem metalu. Naszym celem jest droga."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Zapamiętaj te słowa, Kael."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.02"
        }
      ]
    },
    "III.01.join": {
      "day": 8,
      "title": "Mapa pod talerzem",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Tak, jeżeli chcesz iść i jesteś gotów słuchać wskazówek. Nie potrzebujemy bohatera. Potrzebujemy kogoś, kto powie, że zauważył rzecz, której inni nie widzą."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.02"
        }
      ]
    },
    "III.01.stay": {
      "day": 8,
      "title": "Mapa pod talerzem",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze. Zostawimy wiadomość, którędy poszliśmy. Tarek ma instrukcje, a Silas zna listę zapasów. Jeśli później zechcesz dołączyć, poczekaj na bezpieczny moment."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Przejdź do powrotu wyprawy",
          "to": "III.28.report-entry"
        }
      ]
    },
    "III.01": {
      "day": 8,
      "title": "Mapa pod talerzem",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Sala Gildii, poranek po ceremonii. Przez okna wpada blade światło. Po uczcie zostały trzy niedopite kubki, wosk na stole i ława ustawiona odwrotnie niż zwykle. Lita przesuwa miskę, spod której wystaje róg mapy. Alden natychmiast odsuwa miskę."
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Nie wiedziałam, że dzisiaj jemy północną część Doliny."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie jemy. To jedyny egzemplarz, który zgadza się z ostatnimi pomiarami."
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— To schowaj go, zanim ktoś sprawdzi, czy zgadza się również z owsianką."
        },
        {
          "type": "direction",
          "text": "Kael wchodzi do sali z płaszczem przewieszonym przez ramię. Morrigan kładzie przed nim listę dostaw. Na jej końcu odręcznie dopisano dwa worki mąki."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Brzeziny przysłały ludzi przez młyn. To dobra wiadomość. Zła jest taka, że wóz nadal potrzebuje mostu. Zanim wrócimy do handlu na większą skalę, trzeba sprawdzić boczne szlaki."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Alden znalazł na dawnych mapach przełęcz. Jeśli istnieje choć część drogi, możemy ominąć uszkodzony odcinek."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Znalazłem jej dawne położenie. To nie to samo."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— I dlatego idziemy sprawdzić trasę, a nie szukać duchów."
        },
        {
          "type": "direction",
          "text": "Kael nie odpowiada od razu. Przesuwa palec po miejscu, gdzie stary rysunek przedstawia wąską dolinę między dwoma szczytami."
        }
      ],
      "choices": [
        {
          "id": "route",
          "label": "Skąd wiesz, że warto szukać właśnie tam?",
          "to": "III.01.route",
          "set": {
            "forestExpedition": "route"
          }
        },
        {
          "id": "ring",
          "label": "To miejsce ma coś wspólnego z sygnetem?",
          "to": "III.01.ring",
          "set": {
            "forestExpedition": "ring"
          },
          "unless": {
            "ringRoute": "guard"
          }
        },
        {
          "id": "join",
          "label": "Potrzebujecie jeszcze jednej osoby?",
          "to": "III.01.join",
          "set": {
            "forestExpedition": "join"
          }
        },
        {
          "id": "stay",
          "label": "Zostanę w Gildii.",
          "to": "III.01.stay",
          "set": {
            "forestExpedition": "stay"
          }
        }
      ]
    },
    "III.02.trust": {
      "day": 8,
      "title": "Rozkaz, którego nie wydano",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— W wielu sprawach tak. Dlatego powierzam mu wyprawę, a nie dlatego, że jest nieomylny."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ma rację."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.02.finish"
        }
      ]
    },
    "III.02.past": {
      "day": 8,
      "title": "Rozkaz, którego nie wydano",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie dzisiaj. Jeżeli kiedyś będziemy mieli czas, opowiem ci. Nie jest to jednak warunek, żebyś mógł pójść z nami."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.02.finish"
        }
      ]
    },
    "III.02.return": {
      "day": 8,
      "title": "Rozkaz, którego nie wydano",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Dobrze. Alden ma ostatnie słowo w kwestii pomiarów. Słuchajcie się nawzajem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.02.finish"
        }
      ]
    },
    "III.02.limits": {
      "day": 8,
      "title": "Rozkaz, którego nie wydano",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Oczywiście. Odpowiadasz za swoje. Kael za swoje. Nie prosiłam o nic więcej."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.02.finish"
        }
      ]
    },
    "III.02": {
      "day": 8,
      "title": "Rozkaz, którego nie wydano",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Sala strategiczna. Morrigan zamyka drzwi, aby rozmawiać bez przekrzykiwania kuchni. Alden i Neri czekają na dziedzińcu. Kael rozkłada stary płaszcz na oparciu krzesła."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Cztery osoby, zapasy na kilka dni, oznaczenia trasy. Jeżeli nie znajdziecie drogi, wracacie. Jeżeli znajdziecie coś ważniejszego, wracacie i przygotujemy drugą wyprawę."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ustalone."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Nie skończyłam. Jeżeli zobaczysz tam kogoś, kogo chciałbyś znaleźć, to nadal obowiązuje ta sama zasada."
        },
        {
          "type": "direction",
          "text": "Kael podnosi wzrok."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie musisz mi tego mówić przy wszystkich."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Właśnie dlatego zamknęłam drzwi."
        },
        {
          "type": "direction",
          "text": "Pauza."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Nie masz rozstrzygać sporów między nami. Gdy uznasz, że coś jest niebezpieczne, mówisz to głośno. Nie obchodzi mnie, jaką rangę ma osoba, której przerywasz."
        }
      ],
      "choices": [
        {
          "id": "trust",
          "label": "Kael wie, co robi.",
          "to": "III.02.trust",
          "set": {
            "forestBriefing": "trust"
          }
        },
        {
          "id": "past",
          "label": "Co się stało w tamtej przełęczy?",
          "to": "III.02.past",
          "set": {
            "forestBriefing": "past"
          }
        },
        {
          "id": "return",
          "label": "W takim razie będę pilnować drogi powrotnej.",
          "to": "III.02.return",
          "set": {
            "forestBriefing": "return"
          }
        },
        {
          "id": "limits",
          "label": "Nie odpowiadam za decyzje Kaela.",
          "to": "III.02.limits",
          "set": {
            "forestBriefing": "limits"
          }
        }
      ]
    },
    "III.02.finish": {
      "day": 8,
      "title": "Rozkaz, którego nie wydano",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Kael składa mapę. Morrigan wręcza mu zapasowy sznurek do wiązania pakunków. Ich dłonie spotykają się na sekundę."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wrócimy."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— To nie jest rozkaz. To jest plan."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.03"
        }
      ]
    },
    "III.03.gear": {
      "day": 8,
      "title": "Kram przed świtem",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Woda. Drugie buty, jeśli masz. I ktoś, kto zauważy, że ich nie masz, zanim zacznie się marsz."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.04"
        }
      ]
    },
    "III.03.anomaly": {
      "day": 8,
      "title": "Kram przed świtem",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Sprzedaję rzeczy, których przeznaczenie potrafię opisać. Jeżeli chcesz kupić pewność, musisz poszukać innego handlarza."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Albo bardzo dobrego kłamcy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.04"
        }
      ]
    },
    "III.03.shop": {
      "day": 8,
      "title": "Kram przed świtem",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Oczywiście. Nie spiesz się, ale nie odkładaj niczego na worek z mąką."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.04"
        }
      ],
      "service": "merchantWorldEntry"
    },
    "III.03.none": {
      "day": 8,
      "title": "Kram przed świtem",
      "theme": "market",
      "lines": [
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— W takim razie wróć ze wszystkim, z czym wychodzisz. Zwłaszcza z tym, czego nie da się odkupić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.04"
        }
      ]
    },
    "III.03": {
      "day": 8,
      "title": "Kram przed świtem",
      "theme": "market",
      "lines": [
        {
          "type": "direction",
          "text": "Rovan na kolanie zszywa rozprutą sakwę. Silas przelicza paczki przeznaczone do wysłania do Brzezin. Tarek opiera przy drzwiach kij, którym sprawdzał głębokość kałuży."
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Do lasu? Weź coś, w czym można nosić suche rzeczy. Ludzie lubią kupować noże, bo wyglądają na przydatne. Potem odkrywają, że największym wrogiem jest mokra skarpeta."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Można sprzedać komuś suche skarpety za cenę noża, jeżeli odpowiednio długo pada."
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Można też po prostu sprzedać skarpety."
        },
        {
          "type": "speech",
          "speaker": "SILAS",
          "text": "— Z twoim podejściem nigdy nie zostaniesz bogaty."
        },
        {
          "type": "speech",
          "speaker": "ROVAN",
          "text": "— Z twoim kiedyś będziesz bogaty i bez zębów."
        },
        {
          "type": "direction",
          "text": "Rovan pokazuje podstawowe wyposażenie wyprawy: manierkę, latarnię, materiał na oznaczenia, płócienną torbę. Niezbędne przedmioty zapewnia Gildia. Opcjonalny zakup własnego wyposażenia nie daje dostępu do innego zakończenia rozdziału."
        }
      ],
      "choices": [
        {
          "id": "gear",
          "label": "Co z tej listy jest najważniejsze?",
          "to": "III.03.gear",
          "set": {
            "forestGear": "gear"
          }
        },
        {
          "id": "anomaly",
          "label": "Masz coś, co działa na anomalie?",
          "to": "III.03.anomaly",
          "set": {
            "forestGear": "anomaly"
          }
        },
        {
          "id": "shop",
          "label": "Chcę obejrzeć towary.",
          "to": "III.03.shop",
          "set": {
            "forestGear": "shop"
          }
        },
        {
          "id": "none",
          "label": "Niczego nie potrzebuję.",
          "to": "III.03.none",
          "set": {
            "forestGear": "none"
          }
        }
      ]
    },
    "III.04.father": {
      "day": 8,
      "title": "Czwarta kreska",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Wiem. Chciałabym tylko, żeby czasem oprócz tego był ciekawy, dokąd idę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.05"
        }
      ]
    },
    "III.04.home": {
      "day": 8,
      "title": "Czwarta kreska",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Pewnie. Ale nie musimy rozwiązywać tego dzisiaj."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.05"
        }
      ]
    },
    "III.04.measure": {
      "day": 8,
      "title": "Czwarta kreska",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Tak! Alden mówi, że nie można liczyć kroków bez sprawdzenia długości kroku. Ja mówię, że najlepiej zacząć od tego, żeby człowiek się nie potknął."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— W końcu w czymś się zgadzamy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.05"
        }
      ]
    },
    "III.04.ready": {
      "day": 8,
      "title": "Czwarta kreska",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Gotowi. Tarek, pilnuj ognia."
        },
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Ogień sobie poradzi. Pilnowanie ludzi jest znacznie bardziej kłopotliwe."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.05"
        }
      ]
    },
    "III.04": {
      "day": 8,
      "title": "Czwarta kreska",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Dziedziniec. Neri klęczy przy plecaku. Wyciąga z niego kamień, ogląda, wkłada do bocznej kieszeni. Alden wygląda na człowieka, który już żałuje, że zapytał."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— To kamień."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Wiem. Z brzegu koło młyna. Chcę mieć punkt odniesienia, gdy będziemy badać skały."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Potrzebujemy próbki o znanym pochodzeniu, nie całego brzegu."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Wzięłam jedną."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— A te trzy?"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Na wypadek gdyby pierwsza okazała się nieciekawa."
        },
        {
          "type": "direction",
          "text": "Kael sprawdza pasy plecaków i rozdaje odcinki materiału do oznaczania miejsc. Neri wyjmuje notatnik. Na pierwszej stronie widnieje stary plan Brzezin narysowany dziecięcą ręką."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Ojciec kazał mi przekazać, że będzie zły, jeśli wrócę bez płaszcza. Nie powiedział, żebym nie szła. To duża zmiana."
        }
      ],
      "choices": [
        {
          "id": "father",
          "label": "Martwi się o ciebie.",
          "to": "III.04.father",
          "set": {
            "neriDeparture": "father"
          }
        },
        {
          "id": "home",
          "label": "Pewnie nadal liczy, że zostaniesz w Brzezinach.",
          "to": "III.04.home",
          "set": {
            "neriDeparture": "home"
          }
        },
        {
          "id": "measure",
          "label": "Pokażesz mi, jak robi się pomiary?",
          "to": "III.04.measure",
          "set": {
            "neriDeparture": "measure"
          }
        },
        {
          "id": "ready",
          "label": "Gotowi?",
          "to": "III.04.ready",
          "set": {
            "neriDeparture": "ready"
          }
        }
      ]
    },
    "III.05.question0": {
      "day": 8,
      "title": "Granica drzew",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Najpierw ogień i odpoczynek. Do lasu wejdziemy z rana. Nie ma żadnej nagrody za dotarcie w ciemności do miejsca, którego nie znamy."
        },
        {
          "type": "direction",
          "text": "Wieczorem widać światło Ostatniej Latarni pomiędzy drzewami, zanim zasłania je mgła. Neri zapisuje ostatni punkt odniesienia. Alden liczy kreski w swoim notatniku. Kael ogląda zachodnią stronę nieba, potem chowa kompas."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jutro sprawdzimy, czy droga wciąż ma koniec."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Wolałabym, żeby miała również początek."
        },
        {
          "type": "direction",
          "text": "Zakończenie dnia 8. Żadne osobiste zadanie nie jest wymagane do przejścia dalej."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.05.menu"
        }
      ]
    },
    "III.05.menu": {
      "day": 8,
      "title": "Granica drzew",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Co teraz?",
          "to": "III.05.question0",
          "when": {
            "III.05.question0": null
          },
          "set": {
            "III.05.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.06"
        }
      ]
    },
    "III.05": {
      "day": 8,
      "title": "Granica drzew",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Za ostatnim zakrętem traktu las gęstnieje. Wśród sosen rosną drzewa o liściach tak jasnych, jakby ktoś oprószył je mąką. Wiatr jest słabszy niż przed chwilą. Pod nogami miejscami prześwituje bruk."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Według mapy droga powinna biec prosto jeszcze długo. Według oczu znika pod tymi korzeniami."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zapisz oba."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Już zapisałam. Mogę też dopisać, że komary są większe niż w Brzezinach?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jeżeli potrafisz je zmierzyć, proszę bardzo."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Nie chcę być aż tak dobrą kartografką."
        },
        {
          "type": "direction",
          "text": "Drużyna znajduje stary kamień milowy. Jego napis jest nieczytelny, za to górna część zachowała ślad po dawnym żelaznym mocowaniu. Neri wykonuje szkic. Kael wybiera suche miejsce obozowania na skraju znanego odcinka."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.05.menu"
        }
      ]
    },
    "III.06": {
      "day": 9,
      "title": "Pierwszy raz pod tym drzewem",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Wczesny poranek. Słońce ledwie przebija się przez korony. Alden pokazuje rysunek: rozwidlony buk po lewej stronie traktu, płaski kamień po prawej. Neri zawiązuje jasną wstążkę na gałęzi, którą można dosięgnąć z drogi."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Punkt pierwszy. Zapisujemy godzinę, kierunek, oznaczenie. Nie wierzymy mapie bardziej niż własnym obserwacjom."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— A jeśli własne obserwacje nie będą się zgadzały?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Wtedy przestaniemy udawać, że wiemy, gdzie jesteśmy."
        },
        {
          "type": "direction",
          "text": "Po pewnym czasie ścieżka skręca. Woda kapie z niskich gałęzi. Kael zatrzymuje się przy kamieniu. Po lewej znajduje się buk z jasną wstążką."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Alden."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Widzę."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Czy zatoczyliśmy koło?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie według tego, co mierzyłem. Sprawdźmy, czy to nasz węzeł."
        },
        {
          "type": "direction",
          "text": "Neri rozpoznaje krzywo przyciętą końcówkę materiału. W notatniku pierwsza i druga pozycja nie są połączone pętlą. Kael rozgląda się, nie wyciągając broni."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Bez pośpiechu. To nie jest jeszcze powód do paniki."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.06.menu"
        }
      ]
    },
    "III.07A.question0": {
      "day": 9,
      "title": "Mapa, która miała rację wczoraj",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Możliwe. Dlatego zapiszę, gdzie stawialiśmy kroki. Nie powiem jednak, że pomyłka wyjaśnia wszystko, dopóki nie pokażę, gdzie ją popełniliśmy."
        },
        {
          "type": "direction",
          "text": "Powrót do wyboru. Informacja: postępowanie według starej mapy nie wyprowadza z pętli."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.07A.menu"
        }
      ]
    },
    "III.07A.menu": {
      "day": 9,
      "title": "Mapa, która miała rację wczoraj",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Może jednak pomyliliśmy zakręt?",
          "to": "III.07A.question0",
          "when": {
            "III.07A.question0": null
          },
          "set": {
            "III.07A.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.06.menu"
        }
      ]
    },
    "III.07A": {
      "day": 9,
      "title": "Mapa, która miała rację wczoraj",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Drużyna rusza naprzód. Neri odlicza odcinki, Alden porównuje zakręty z notatkami. Tym razem wszyscy świadomie omijają zwalone drzewo. Gdy bruk znów staje się wyraźny, przed nimi pojawia się znajoma wstążka."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— To samo drzewo. Przysięgam, że nie zawiązywałam drugiej."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Wiem. Mapa jest zapisem drogi, nie rozkazem dla niej."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wędrowcze, ta próba coś nam powiedziała. Powtórzenie nie zmieniło wyniku. Nie ma sensu zużywać nóg na trzecią taką samą odpowiedź."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.07A.menu"
        }
      ]
    },
    "III.07B.question0": {
      "day": 9,
      "title": "Za śladami",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Na razie nie znaleźliśmy wyjścia. Nie jest to równoznaczne z tym, że go nie ma."
        },
        {
          "type": "direction",
          "text": "Powrót do wyboru. Informacja: cofnięcie się wzdłuż traktu także prowadzi do punktu odniesienia."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.07B.menu"
        }
      ]
    },
    "III.07B.menu": {
      "day": 9,
      "title": "Za śladami",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Czy jesteśmy uwięzieni?",
          "to": "III.07B.question0",
          "when": {
            "III.07B.question0": null
          },
          "set": {
            "III.07B.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.06.menu"
        }
      ]
    },
    "III.07B": {
      "day": 9,
      "title": "Za śladami",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Kael zawraca całą grupę. Błoto zachowało odciski butów. Po kilku zakrętach ślady stają się mniej wyraźne, a później ponownie prowadzą pod buk. Tym razem wstążka znajduje się po stronie, która nie odpowiada prostemu odwróceniu kierunku."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Nie chcę tego rysować. Będzie wyglądało, jakbym zgubiła połowę kartki."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Narysuj, co widzisz. Reszta należy do tego, kto kiedyś spróbuje to wyjaśnić."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Droga powrotna też nie działa. Trzymajmy się razem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.07B.menu"
        }
      ]
    },
    "III.07C.menu": {
      "day": 9,
      "title": "Pół kroku poza bruk",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.08"
        }
      ]
    },
    "III.07C": {
      "day": 9,
      "title": "Pół kroku poza bruk",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Kael pozwala zbadać najbliższe bezpieczne pobocze, bez rozdzielania drużyny. Przy kamieniach wskazówka jednego z przyrządów drży. Kilka kroków dalej przestaje. Alden powtarza obserwację po drugiej stronie traktu. Nie znajduje jednak podstaw, by ufać jednemu odczytowi."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Różnica jest lokalna. Nie wiem jeszcze, czy to droga jest źródłem, czy po prostu przebiega przez obszar oddziaływania."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Czyli moglibyśmy ominąć ten kawałek?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Jeżeli porównamy teren i znajdziemy bezpieczne przejście. Nie będziemy szli za igłą z zamkniętymi oczami."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.07C.menu"
        }
      ]
    },
    "III.07D.question0": {
      "day": 9,
      "title": "To, czego nie pokazuje igła",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Możemy. Wszyscy razem. Jeżeli nie zobaczymy następnego punktu, zatrzymamy się, zanim stracimy poprzedni."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.07D.menu"
        }
      ]
    },
    "III.07D.question1": {
      "day": 9,
      "title": "To, czego nie pokazuje igła",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Proszę. Ale wybierzmy próbę, która odróżni jedną hipotezę od drugiej."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.07D.menu"
        }
      ]
    },
    "III.07D.menu": {
      "day": 9,
      "title": "To, czego nie pokazuje igła",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Możemy spróbować zejść z drogi.",
          "to": "III.07D.question0",
          "when": {
            "III.07D.question0": null
          },
          "set": {
            "III.07D.question0": true
          }
        },
        {
          "id": "1",
          "label": "Chcę jeszcze sprawdzić mapę.",
          "to": "III.07D.question1",
          "when": {
            "III.07D.question1": null
          },
          "set": {
            "III.07D.question1": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.08"
        }
      ]
    },
    "III.07D": {
      "day": 9,
      "title": "To, czego nie pokazuje igła",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Neri ogląda kamień. Jego płaska krawędź nie jest naturalnym przełamaniem; wygląda na fragment dawnego traktu. Alden stawia na ziemi zwykły kompas. Kael pokazuje swój, a Wędrowiec może porównać z nim własny."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zwykły przyrząd wskazuje północ, choć nie jestem pewien, czy mierzy ją tutaj prawidłowo. Ten drugi reaguje inaczej. Nie rusza się, gdy przestajemy się zbliżać do bruku."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— A jeśli kamień jest tylko znakiem? Tak jak kamień przy młynie?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Dobre pytanie. Rozdzielmy obserwację od odpowiedzi. Widzimy związek z miejscem, nie dowód na wspólną przyczynę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.07D.menu"
        }
      ]
    },
    "III.06.menu": {
      "day": 9,
      "title": "Pierwszy raz pod tym drzewem",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "A",
          "label": "Idźmy dalej według mapy.",
          "to": "III.07A",
          "when": {
            "III.07A": null
          },
          "set": {
            "III.07A": true
          }
        },
        {
          "id": "B",
          "label": "Zawróćmy po własnych śladach.",
          "to": "III.07B",
          "when": {
            "III.07B": null
          },
          "set": {
            "III.07B": true
          }
        },
        {
          "id": "C",
          "label": "Sprawdźmy otoczenie poza traktem, nie rozdzielając się.",
          "to": "III.07C",
          "when": {
            "III.07C": null
          },
          "set": {
            "III.07C": true
          }
        },
        {
          "id": "D",
          "label": "Zbadajmy drzewo, kamień i przyrządy.",
          "to": "III.07D",
          "when": {
            "III.07D": null
          },
          "set": {
            "III.07D": true
          }
        }
      ]
    },
    "III.08.question0": {
      "day": 9,
      "title": "Droga obok mapy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Oznaczymy datę i warunki. Będziemy sprawdzać ją za każdym razem. Nie ogłosimy jej bezpieczną na zawsze."
        },
        {
          "type": "direction",
          "text": "Kael wyjmuje zapas materiału i przekazuje go Neri."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zaznacz początek obejścia i dopisz ostrzeżenie dla następnej grupy. Nie chcę, żeby ludzie próbowali naszej drogi tylko dlatego, że nie usłyszeli o niebezpieczeństwie starej."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Napiszę: „Nie ufać brukowi”."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Dopisz jeszcze gdzie. Inaczej za tydzień połowa Doliny przestanie chodzić po placach."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.08.menu"
        }
      ]
    },
    "III.08.menu": {
      "day": 9,
      "title": "Droga obok mapy",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "A co, jeśli nowa droga też przestanie działać?",
          "to": "III.08.question0",
          "when": {
            "III.08.question0": null
          },
          "set": {
            "III.08.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.09.entry"
        }
      ]
    },
    "III.08": {
      "day": 9,
      "title": "Droga obok mapy",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Po kilkunastu ostrożnych krokach wzdłuż leśnego gruntu buk znika za plecami. Neri rysuje nowe punkty, sprawdzając ich wzajemne położenie. Alden wraca do pierwszego bezpiecznego kamienia poza brukiem i odnajduje go dokładnie tam, gdzie zostawił znak. Druga próba daje ten sam wynik."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Tym razem to naprawdę następne drzewo."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— To nie brzmi imponująco, ale przyjmuję."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Stare drogi nie zawsze są właściwymi drogami."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.08.menu"
        }
      ]
    },
    "III.09.entry": {
      "day": 9,
      "title": "Zupa po drodze (opcjonalna)",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "visit",
          "label": "Usiądź przy posiłku",
          "to": "III.09"
        },
        {
          "id": "skip",
          "label": "Idź dalej",
          "to": "III.10"
        }
      ]
    },
    "III.09.cook": {
      "day": 9,
      "title": "Zupa po drodze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Przyjmuję. Nie musisz się na tym znać lepiej ode mnie. Wystarczy, że nie będziesz się chwalić, zanim spróbujemy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.10"
        }
      ]
    },
    "III.09.talk": {
      "day": 9,
      "title": "Zupa po drodze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Ja także. Najgorsza rzecz, jaką możemy zrobić z niewiedzą, to zamienić ją zbyt szybko w pewność."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.10"
        }
      ]
    },
    "III.09.rest": {
      "day": 9,
      "title": "Zupa po drodze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Zostawimy ci kubek. Jeśli Alden go nie zajmie na próbki."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.10"
        }
      ]
    },
    "III.09": {
      "day": 9,
      "title": "Zupa po drodze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Wieczorem Alden rozkłada notatki. Neri próbuje wysuszyć rękawy przy ogniu. Kael miesza zupę, która wygląda bardziej jak gorąca woda z kilkoma zdecydowanymi warzywami."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Czy w tym pływa pietruszka?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Miała pływać."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— To dobrze. Miałem obawy, że będziemy prowadzić następne badanie nieznanego organizmu."
        }
      ],
      "choices": [
        {
          "id": "cook",
          "label": "Ja mogę jutro gotować.",
          "to": "III.09.cook",
          "set": {
            "forestSupper": "cook"
          }
        },
        {
          "id": "talk",
          "label": "Widziałem dzisiaj coś, czego nie umiem wyjaśnić.",
          "to": "III.09.talk",
          "set": {
            "forestSupper": "talk"
          }
        },
        {
          "id": "rest",
          "label": "Chcę odpocząć.",
          "to": "III.09.rest",
          "set": {
            "forestSupper": "rest"
          }
        }
      ]
    },
    "III.10": {
      "day": 10,
      "title": "Ślady bez właściciela",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Poranek. W zagłębieniach ziemi stoi mleczna mgła. Neri znajduje odcisk racicy większy od dłoni. Na jego brzegu wyrasta niewielki zielony pęd. Alden przykuca, ale go nie dotyka."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Jeleń?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jeśli jeleń, to bardzo duży. Nie wiemy, czy ta roślina ma coś wspólnego ze śladem."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie jesteśmy na polowaniu. Omijamy ślady, jeśli prowadzą w zarośla bez wyjścia."
        },
        {
          "type": "direction",
          "text": "Z oddali dobiega trzask drewna. Wędrowiec dostrzega ruch między drzewami: najpierw fragment poroża, później grzbiet pokryty ciemnym mchem. Zwierzę jest znacznie większe od zwykłego jelenia. Rozgałęzienia poroża przypominają korzenie starego drzewa. Nie wydaje dźwięku. Przechodzi przez smugę mgły; za nim przez chwilę widać wilgotną ściółkę i dalsze pnie."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Widzicie to samo co ja?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Mam taką nadzieję. Inaczej będę potrzebował dwóch nowych notatników."
        },
        {
          "type": "direction",
          "text": "Kael unosi dłoń, nakazując pozostać w miejscu. Zwierzę zatrzymuje się, obraca głowę i przez chwilę patrzy w stronę drużyny. Z jego poroża spada kropla wody. Nie szarżuje. Nie podchodzi."
        }
      ],
      "choices": [
        {
          "id": "A",
          "label": "Obserwujmy je stąd.",
          "to": "III.11A",
          "set": {
            "rootwalker": "A"
          }
        },
        {
          "id": "B",
          "label": "Sprawdźmy, dokąd prowadzą jego ślady, kiedy odejdzie.",
          "to": "III.11B",
          "set": {
            "rootwalker": "B"
          }
        },
        {
          "id": "C",
          "label": "Nie przeszkadzajmy mu. Idźmy dalej naszą trasą.",
          "to": "III.11C",
          "set": {
            "rootwalker": "C"
          }
        }
      ]
    },
    "III.11A.question0": {
      "day": 10,
      "title": "Cierpliwość badacza",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Korzeniowiec? Poroże wygląda jak drzewo wyciągnięte z ziemi."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zapiszmy nazwę roboczą. Jeżeli mieszkańcy znają inną, uwzględnimy ją później."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dobrze, że nie musieliśmy go gonić, żeby się tego dowiedzieć."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.11A.menu"
        }
      ]
    },
    "III.11A.menu": {
      "day": 10,
      "title": "Cierpliwość badacza",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Jak je nazwiemy?",
          "to": "III.11A.question0",
          "when": {
            "III.11A.question0": null
          },
          "set": {
            "III.11A.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.12"
        }
      ]
    },
    "III.11A": {
      "day": 10,
      "title": "Cierpliwość badacza",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Przez chwilę wszyscy milczą. Alden szkicuje sylwetkę, Neri zapisuje cechy poroża i rozmiar. Kael obserwuje otoczenie. Zwierzę pochyla łeb, skubie liście i powoli znika między drzewami. Mgła wraca, lecz nie w tym samym tempie po obu stronach ścieżki."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie zauważyłem, żeby wiatr się zmienił. Ale to nie znaczy, że wiatr nie miał znaczenia."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Zapiszę, że mgła ustąpiła w miejscu jego przejścia. Bez dodawania, że zrobił to celowo."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.11A.menu"
        }
      ]
    },
    "III.11B.question0": {
      "day": 10,
      "title": "Gdzie mgła jest rzadsza",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie dzisiaj. Mamy własne zadanie. Nie wszystko, co spotykamy po drodze, musi stać się naszym następnym celem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.11B.menu"
        }
      ]
    },
    "III.11B.menu": {
      "day": 10,
      "title": "Gdzie mgła jest rzadsza",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Nie będziemy go śledzić?",
          "to": "III.11B.question0",
          "when": {
            "III.11B.question0": null
          },
          "set": {
            "III.11B.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.12"
        }
      ]
    },
    "III.11B": {
      "day": 10,
      "title": "Gdzie mgła jest rzadsza",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Drużyna czeka, aż zwierzę oddali się z pola widzenia. Kael nie pozwala podążać w gęstwinę. Wzdłuż krótkiego odcinka śladów grunt jest czytelniejszy, a kamienie nie sprawiają wrażenia przemieszczających się. Neri zaznacza ten odcinek oddzielnie od właściwej mapy wyprawy."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Jeżeli rzeczywiście wybiera miejsca, w których łatwiej się poruszać, może nam pomóc."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Może. A jeśli zna te miejsca, nie wynika z tego, że sam je tworzy. To dwie różne hipotezy."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dalej nie idziemy. Zaznacz odcinek, który sami sprawdziliśmy. Resztę zostaw zwierzęciu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.11B.menu"
        }
      ]
    },
    "III.11C.question0": {
      "day": 10,
      "title": "Inny mieszkaniec lasu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie zauważyliśmy wrogiego zachowania. To uczciwy opis. Nie będziemy sprawdzać na własnej skórze, czy pozostanie takie w każdej sytuacji."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.11C.menu"
        }
      ]
    },
    "III.11C.menu": {
      "day": 10,
      "title": "Inny mieszkaniec lasu",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Nie znamy go, ale chyba nie było wrogie.",
          "to": "III.11C.question0",
          "when": {
            "III.11C.question0": null
          },
          "set": {
            "III.11C.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.12"
        }
      ]
    },
    "III.11C": {
      "day": 10,
      "title": "Inny mieszkaniec lasu",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Kael potakuje. Grupa czeka, aż zwierzę odejdzie, i wraca na wyznaczoną trasę. Neri jeszcze raz ogląda się za siebie."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Chciałabym kiedyś zobaczyć je znowu."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zapisz miejsce obserwacji. To wystarczy, żebyśmy mogli kiedyś wrócić z właściwym wyposażeniem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.11C.menu"
        }
      ]
    },
    "III.12.life": {
      "day": 10,
      "title": "W lesie, który się uczy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Widziałem ruiny, w których po latach wyrosły drzewa. To nie znaczy, że ludzie, którzy tam mieszkali, mieli szczęście. Odbudowa i strata mogą istnieć jednocześnie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13"
        }
      ]
    },
    "III.12.origin": {
      "day": 10,
      "title": "W lesie, który się uczy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie wiem. Dawne opisy przyrody są niepełne, a z nowych obszarów mamy mało relacji. Na razie możemy powiedzieć tylko, że dziś widzieliśmy jedno."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13"
        }
      ]
    },
    "III.12.trade": {
      "day": 10,
      "title": "W lesie, który się uczy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Sprzedawać mapy, przewodniki, rysunki? Mira pewnie chciałaby wiedzieć, jakie rośliny rosną w podobnych miejscach."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zaczniemy od rzetelnego opisu. Gildia przyjmuje takie zlecenia, ale nie wystawimy nagrody za zabicie zwierzęcia, które nikomu nic nie zrobiło."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13"
        }
      ]
    },
    "III.12.report": {
      "day": 10,
      "title": "W lesie, który się uczy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Z przyjemnością. Chętnie zobaczę jego minę, gdy przeczyta, że jeleń nosi drzewo na głowie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13"
        }
      ]
    },
    "III.12": {
      "day": 10,
      "title": "W lesie, który się uczy",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Drużyna zatrzymuje się przy niewielkim strumieniu. Neri liczy strony szkicu, a Alden ogląda powierzchnię wody. Kael rozkłada wilgotny materiał do wyschnięcia."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zawsze zakładamy, że to my musimy zrozumieć, jak żyć w zmienionym świecie. Możliwe, że niektóre zwierzęta nauczyły się tego wcześniej."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— A może po prostu robią to, co robiły zawsze. Jedzą, śpią, szukają bezpiecznego miejsca. Tylko teraz wygląda to inaczej."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— To też dobra hipoteza."
        }
      ],
      "choices": [
        {
          "id": "life",
          "label": "Sądziłem, że po Zatarciu wszędzie jest tylko zniszczenie.",
          "to": "III.12.life",
          "set": {
            "rootwalkerInterpretation": "life"
          }
        },
        {
          "id": "origin",
          "label": "Czy takie zwierzęta pojawiły się dopiero dwanaście lat temu?",
          "to": "III.12.origin",
          "set": {
            "rootwalkerInterpretation": "origin"
          }
        },
        {
          "id": "trade",
          "label": "Jak można zarabiać na badaniu takich stworzeń?",
          "to": "III.12.trade",
          "set": {
            "rootwalkerInterpretation": "trade"
          }
        },
        {
          "id": "report",
          "label": "Niech Edran sam to oceni.",
          "to": "III.12.report",
          "set": {
            "rootwalkerInterpretation": "report"
          }
        }
      ]
    },
    "III.13": {
      "day": 11,
      "title": "Nieporzucone palenisko",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Po zejściu z pagórka Alden zatrzymuje się tak gwałtownie, że Neri niemal na niego wpada. Pomiędzy drzewami stoi zniszczony namiot. Przy wejściu rozciągnięto cienką linę z drewnianymi oznaczeniami. Na jednym z palików wycięto znak kartografa."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Poczekajcie."
        },
        {
          "type": "direction",
          "text": "Obchodzi obóz od strony widocznej ścieżki. Na niewielkim głazie pod brezentem leży drewniana deska z wyrytym imieniem."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Beren?"
        },
        {
          "type": "direction",
          "text": "Alden nie odpowiada. Przesuwa kciukiem po znaku kartograficznym."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Rozpoznajesz obóz?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Rozpoznaję sposób oznaczania. Beren zawsze rysował tę kreskę tak, jakby chciał przeciąć całe drzewo. Trzy lata temu jego wyprawa nie wróciła."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Myślałam, że szukaliście ich dalej na północy."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Szukaliśmy ich tam, gdzie powinni byli się znajdować."
        },
        {
          "type": "direction",
          "text": "Wewnątrz namiotu stoi kubek, z którego nie ulatnia się już para. Obok zawinięty chleb. Palenisko na zewnątrz zachowało ciepło. Na ziemi brak świeżych odcisków prowadzących jednoznacznie od obozu."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie rozdzielamy się. Najpierw zorientujmy się, czy ktoś tu jest."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Beren! Gildia Wędrowców! Słyszysz mnie?"
        },
        {
          "type": "direction",
          "text": "Odpowiada mu tylko wiatr. Alden próbuje jeszcze raz. Tym razem ciszej."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Mistrzu?"
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13.traces"
        }
      ]
    },
    "III.14A.question0": {
      "day": 11,
      "title": "Mapa nieobecnego człowieka",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Może. Ale zaznaczył na niej Ostatnią Latarnię i część znaków, których używamy od odbudowy. To nie jest mapa sprzed Zatarcia. Musimy ustalić, kiedy powstała."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.14A.menu"
        }
      ]
    },
    "III.14A.question1": {
      "day": 11,
      "title": "Mapa nieobecnego człowieka",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie. Mamy własne sprawdzone oznaczenia. Tę zachowamy jako dokument."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.14A.menu"
        }
      ]
    },
    "III.14A.menu": {
      "day": 11,
      "title": "Mapa nieobecnego człowieka",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Może to stara mapa?",
          "to": "III.14A.question0",
          "when": {
            "III.14A.question0": null
          },
          "set": {
            "III.14A.question0": true
          }
        },
        {
          "id": "1",
          "label": "Czy możemy wrócić według niej?",
          "to": "III.14A.question1",
          "when": {
            "III.14A.question1": null
          },
          "set": {
            "III.14A.question1": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13.traces"
        }
      ]
    },
    "III.14A": {
      "day": 11,
      "title": "Mapa nieobecnego człowieka",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Pod drewnianym ciężarkiem leży mapa zabezpieczona woskowanym płótnem. Alden rozkłada ją obok własnej. Ostatnia Latarnia znajduje się na szkicu w innym położeniu względem doliny. Różnica wynosi kilkadziesiąt kilometrów według skali autora."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Przecież Gildia stoi na tej samej skale od lat."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Stoi. Względem tego, co widzimy, kiedy w niej jesteśmy. Nie wiem, na podstawie jakich punktów Beren sporządził mapę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.14A.menu"
        }
      ]
    },
    "III.14B.question0": {
      "day": 11,
      "title": "Data, której jeszcze nie było",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie wykluczam tego. Nie ogłoszę też, że żyje, dopóki nie zobaczę go albo nie znajdę wiarygodnej wiadomości. Za dużo rodzin czeka na takie słowa."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.14B.menu"
        }
      ]
    },
    "III.14B.menu": {
      "day": 11,
      "title": "Data, której jeszcze nie było",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Czy on może jeszcze żyć?",
          "to": "III.14B.question0",
          "when": {
            "III.14B.question0": null
          },
          "set": {
            "III.14B.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13.traces"
        }
      ]
    },
    "III.14B": {
      "day": 11,
      "title": "Data, której jeszcze nie było",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Neri znajduje dziennik w skórzanej okładce. Większość stron opisuje pomiary, pogodę i zużycie zapasów. Ostatni wpis nosi datę przypadającą w następnym tygodniu według rejestru Aldena. Sam zapis jest krótki."
        },
        {
          "type": "speech",
          "speaker": "DOKUMENT",
          "text": "„Przyrządy pokazują rozbieżność. Obozowisko wciąż wygląda tak samo. Jutro porównam trzy odczyty i wybiorę drogę, która da się sprawdzić z dwóch stron. Nie wolno nam opierać powrotu wyłącznie na jednej mapie.”"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— To niemożliwe. Chyba że źle przepisał datę."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Beren robił błędy. Każdy robi. Tylko dlaczego ten wpis znajduje się po pozostałych, zapisanych w poprawnej kolejności według jego własnych oznaczeń?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zabrać. Przeczytamy przy lepszym świetle."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.14B.menu"
        }
      ]
    },
    "III.14C.question0": {
      "day": 11,
      "title": "Jeszcze ciepły popiół",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zostawmy wiadomość. Z datą, znakiem Gildii i ostrzeżeniem, że nie znamy stabilności drogi. Nie będziemy ich wysyłać w las za nami."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.14C.menu"
        }
      ]
    },
    "III.14C.menu": {
      "day": 11,
      "title": "Jeszcze ciepły popiół",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "A jeśli wrócą, kiedy odejdziemy?",
          "to": "III.14C.question0",
          "when": {
            "III.14C.question0": null
          },
          "set": {
            "III.14C.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13.traces"
        }
      ]
    },
    "III.14C": {
      "day": 11,
      "title": "Jeszcze ciepły popiół",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Kael przykuca przy palenisku. Czuć zapach niedawno spalonego drewna. Chleb w płóciennym zawiniątku jest miękki, lecz grupa go nie próbuje. Neri obserwuje, czy coś się zmienia w czasie, gdy wszyscy stoją w obozie."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ktoś mógł używać tego miejsca niedawno. Nie musi to być człowiek, który je założył."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Nikt nie zabrał kubka."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ludzie zostawiają kubki z różnych powodów. To nie mówi nam, dokąd poszli."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.14C.menu"
        }
      ]
    },
    "III.14D.unit": {
      "day": 11,
      "title": "Żelazna sprzączka",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Tak. Ale przedmiot mógł przejść przez wiele rąk. Nie wiemy, jak trafił do obozu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13.traces"
        }
      ]
    },
    "III.14D.beren": {
      "day": 11,
      "title": "Żelazna sprzączka",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Mógł znaleźć sprzączkę, kupić ją albo dostać od innej osoby. Nie znamy jego drogi od ostatniego potwierdzonego postoju."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie dopisujmy do jego historii mojej, zanim dowiemy się czegoś więcej."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13.traces"
        }
      ]
    },
    "III.14D.silence": {
      "day": 11,
      "title": "Żelazna sprzączka",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Na razie tak. Porozmawiamy, kiedy stąd wyjdziemy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.13.traces"
        }
      ]
    },
    "III.14D": {
      "day": 11,
      "title": "Żelazna sprzączka",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Przy skrzyni leży metalowa sprzączka. Na jej powierzchni widnieje wilczy łeb. Kael schyla się po nią, po czym zatrzymuje dłoń, jak gdyby chciał najpierw upewnić się, że to naprawdę ten znak."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Alden, zapisz dokładnie, gdzie ją znaleźliśmy."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Znasz ją?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— To znak Żelaznych Wilków. Sprzączka od pasa. Takie przedmioty nosiło wielu ludzi z kompanii."
        }
      ],
      "choices": [
        {
          "id": "unit",
          "label": "Czy to twoja kompania?",
          "to": "III.14D.unit",
          "set": {
            "buckleResponse": "unit"
          }
        },
        {
          "id": "beren",
          "label": "Czy Beren mógł odnaleźć kogoś z Wilków?",
          "to": "III.14D.beren",
          "set": {
            "buckleResponse": "beren"
          }
        },
        {
          "id": "silence",
          "label": "Wolisz, żebym niczego nie pytał?",
          "to": "III.14D.silence",
          "set": {
            "buckleResponse": "silence"
          }
        }
      ]
    },
    "III.13.traces": {
      "day": 11,
      "title": "Nieporzucone palenisko",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "A",
          "label": "Mapa nieobecnego człowieka",
          "to": "III.14A",
          "when": {
            "III.14A": null
          },
          "set": {
            "III.14A": true
          }
        },
        {
          "id": "B",
          "label": "Data, której jeszcze nie było",
          "to": "III.14B",
          "when": {
            "III.14B": null
          },
          "set": {
            "III.14B": true
          }
        },
        {
          "id": "C",
          "label": "Jeszcze ciepły popiół",
          "to": "III.14C",
          "when": {
            "III.14C": null
          },
          "set": {
            "III.14C": true
          }
        },
        {
          "id": "D",
          "label": "Żelazna sprzączka",
          "to": "III.14D",
          "when": {
            "III.14D": null
          },
          "set": {
            "III.14D": true
          }
        },
        {
          "id": "continue",
          "label": "Omów ślady",
          "to": "III.15",
          "when": {
            "III.14A": true,
            "III.14B": true,
            "III.14C": true,
            "III.14D": true
          }
        }
      ]
    },
    "III.15.return": {
      "day": 11,
      "title": "Rzeczy, których nie zabierzemy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Dobrze. Ale to nie jest koniec poszukiwań."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.15.finish"
        }
      ]
    },
    "III.15.wait": {
      "day": 11,
      "title": "Rzeczy, których nie zabierzemy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zgoda, pod warunkiem że zachowamy drogę odwrotu. Nie spędzimy nocy w nieznanym miejscu."
        },
        {
          "type": "direction",
          "text": "W dodatkowym krótkim ujęciu drużyna oczekuje w sprawdzonym punkcie. Nikt się nie pojawia. Alden sam zarządza powrót na trasę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.15.finish"
        }
      ]
    },
    "III.15.help": {
      "day": 11,
      "title": "Rzeczy, których nie zabierzemy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zachowanych dokumentów. Dat. Wiadomości od ludzi, którzy mogli go spotkać. I ludzi, którzy nie będą mi obiecywali, że znajdziemy go żywego, tylko dlatego, że bardzo chciałbym w to uwierzyć."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.15.finish"
        }
      ]
    },
    "III.15": {
      "day": 11,
      "title": "Rzeczy, których nie zabierzemy",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Alden stoi przy wejściu do namiotu. Przez długą chwilę przegląda ostatnią stronę dziennika. Neri przywiązuje wiadomość Gildii do palika. Kael ogląda drogę, którą przyszli."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Chciałbym zostać do rana. Jeśli ktoś jest blisko, może wrócić."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie wiemy, czy tutaj rano znaczy to samo co gdzie indziej. Mamy dokumenty. Mamy oznaczone miejsce. Wyjdziemy i sprawdzimy, czy potrafimy je ponownie odnaleźć."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— A jeśli zniknie?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wtedy przynajmniej będziemy mieli co pokazać Edranowi. Jeżeli znikniemy razem z nim, nie zostanie nikt, kto mógłby szukać dalej."
        },
        {
          "type": "direction",
          "text": "Wędrowiec może poprzeć ostrożność Kaela, zaproponować wyznaczenie czasu oczekiwania albo oddać decyzję Aldenowi."
        }
      ],
      "choices": [
        {
          "id": "return",
          "label": "Zostawmy wiadomość i wróćmy, zanim zmieni się droga.",
          "to": "III.15.return",
          "set": {
            "campDecision": "return"
          }
        },
        {
          "id": "wait",
          "label": "Możemy poczekać krótko przy znanym punkcie poza obozem.",
          "to": "III.15.wait",
          "set": {
            "campDecision": "wait"
          }
        },
        {
          "id": "help",
          "label": "Alden, czego potrzebujesz, żeby prowadzić dalsze poszukiwania?",
          "to": "III.15.help",
          "set": {
            "campDecision": "help"
          }
        }
      ]
    },
    "III.15.finish": {
      "day": 11,
      "title": "Rzeczy, których nie zabierzemy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Z tym wracamy."
        },
        {
          "type": "direction",
          "text": "Drużyna zabiera wyłącznie udokumentowane materiały i sprzączkę, nie plądruje rzeczy osobistych. Obozowisko pozostaje oznaczone jako miejsce niepewne. W nocy Alden przepisuje w pośpiechu najważniejsze fragmenty mapy, żeby mieć drugą kopię."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Myślisz, że kiedyś dowiemy się, co mu się stało?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Taką mam nadzieję. To różni się od wiedzy, Neri. Naucz się dobrze tej różnicy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.16"
        }
      ]
    },
    "III.16.ask": {
      "day": 12,
      "title": "Przy ogniu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Chyba powinienem zacząć wcześniej, niż zazwyczaj zaczynam tę historię."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.17"
        }
      ]
    },
    "III.16.space": {
      "day": 12,
      "title": "Przy ogniu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wiem. Dziękuję. Dzisiaj jednak chyba wolę mówić, niż po raz kolejny samemu patrzeć na ten znak."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.17"
        }
      ]
    },
    "III.16.listen": {
      "day": 12,
      "title": "Przy ogniu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— To wystarczy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.17"
        }
      ]
    },
    "III.16.rest": {
      "day": 12,
      "title": "Przy ogniu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Idź. Opowiem ci innym razem, jeśli zechcesz."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.19.entry"
        }
      ]
    },
    "III.16": {
      "day": 12,
      "title": "Przy ogniu",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Dzień upłynął na porównywaniu pomiarów i przygotowaniu trasy odwrotu. Wieczorem ognisko pali się nisko. Alden i Neri rozmawiają nad mapą na uboczu. Kael siedzi z łokciami opartymi na kolanach. Sprzączka leży na jego otwartej dłoni."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Powiedziałem w obozie, że takie sprzączki nosiło wielu ludzi. To prawda. Kiedyś umiałem wymienić ich wszystkich z imienia."
        },
        {
          "type": "direction",
          "text": "Wędrowiec ma prawo odejść, zostać w milczeniu albo zapytać o kompanię. Nie jest to obowiązkowa sesja osobista."
        }
      ],
      "choices": [
        {
          "id": "ask",
          "label": "Chcesz mi o nich opowiedzieć?",
          "to": "III.16.ask",
          "set": {
            "wolvesTalk": "ask"
          }
        },
        {
          "id": "space",
          "label": "Nie musisz mówić, jeśli nie chcesz.",
          "to": "III.16.space",
          "set": {
            "wolvesTalk": "space"
          }
        },
        {
          "id": "listen",
          "label": "Usiądę, ale niczego nie będę wypytywać.",
          "to": "III.16.listen",
          "set": {
            "wolvesTalk": "listen"
          }
        },
        {
          "id": "rest",
          "label": "Potrzebuję odpoczynku.",
          "to": "III.16.rest",
          "set": {
            "wolvesTalk": "rest"
          }
        }
      ]
    },
    "III.17.question0": {
      "day": 12,
      "title": "Wilki, które nie powróciły",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Miałem. I podwładnych. Często zapominałem, że to nie są dwa różne rodzaje ludzi."
        },
        {
          "type": "direction",
          "text": "W tle słychać cichy trzask ognia. Scena może przejść w krótkie ilustracyjne retrospekcje, wyraźnie oznaczone jako relacja Kaela, nie bezstronny zapis przeszłości."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W dniu Zatarcia przechodziliśmy przez przełęcz. Przewodnik powiedział, że coś jest nie tak. Nie potrafił wskazać konkretnego zagrożenia. Zwierzęta nie chciały iść dalej. Rozkazałem kontynuować. Chciałem pokonać drogę, zanim pogorszy się pogoda. Nie chciałem także, żeby ludzie uznali, że dowódca nie wie, co robi."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Potem pojawiło się światło. Nie na drodze. Nie na niebie w takim miejscu, w jakim powinno być światło. Wszystko wyglądało przez moment tak, jakbyśmy stali jednocześnie na dwóch zboczach. Pamiętam krzyki. Pamiętam, że próbowałem wydać następny rozkaz. Nie pamiętam, czy ktokolwiek go usłyszał."
        },
        {
          "type": "direction",
          "text": "Kael milknie."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Kiedy odzyskałem orientację, byłem sam. Znalazłem fragment ekwipunku, później kilka śladów, których nie potrafiłem połączyć. Przez pięć lat szukałem. Nie znalazłem ani ciał, ani ludzi, którym mógłbym spojrzeć w oczy."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Potem trafiłem do tej strażnicy. Miałem zostać na dwie noce. Edran przywiózł książki na wozie. Ktoś inny przyprowadził rodzinę. Później trzeba było naprawić dach, zdobyć opał, przygotować miejsce dla następnej osoby. I tak minęło siedem lat."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.17.menu"
        }
      ]
    },
    "III.17.menu": {
      "day": 12,
      "title": "Wilki, które nie powróciły",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Miałeś wtedy przyjaciół.",
          "to": "III.17.question0",
          "when": {
            "III.17.question0": null
          },
          "set": {
            "III.17.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.18"
        }
      ]
    },
    "III.17": {
      "day": 12,
      "title": "Wilki, które nie powróciły",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Żelazne Wilki. Osiemdziesiąt osób. Nie byliśmy rycerzami. W większości ludźmi, którzy potrafili nosić broń, pilnować wozu i znaleźć nocleg, gdy na drodze zasypało śniegiem. Byli wśród nas tacy, którzy uciekali przed czymś, i tacy, którzy oszczędzali na własny dom."
        },
        {
          "type": "direction",
          "text": "Przesuwa sprzączkę między palcami."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Roderik umiał naprawiać pasy. Robił to źle. Jego zdaniem wystarczyło dodać tyle nitów, aż skóra przestawała się ruszać. Twierdził, że to zaleta. Kiedy zostawał sam z młodszymi ludźmi, potrafił przez godzinę opowiadać o swoim psie. Ten pies, według niego, rozumiał więcej rozkazów niż cała kompania."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.17.menu"
        }
      ]
    },
    "III.18.unknown": {
      "day": 12,
      "title": "Odpowiedź, której Kael nie zamówił",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie. Ale mogłem wysłuchać ostrzeżenia. Czasami te dwie rzeczy rozdzielam, a czasami nie potrafię. Nie oczekuję, że rozstrzygniesz to za mnie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.19.entry"
        }
      ]
    },
    "III.18.decision": {
      "day": 12,
      "title": "Odpowiedź, której Kael nie zamówił",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Kael patrzy w ogień, potem przytakuje."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Pytanie „co teraz” jest uczciwsze, niż chciałbym przyznać. Z tego, co wiem, zła decyzja nie wyjaśnia całej katastrofy. Ale nie chcę popełnić tej samej pomyłki tylko dlatego, że nadal szukam odpowiedzi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.19.entry"
        }
      ]
    },
    "III.18.guild": {
      "day": 12,
      "title": "Odpowiedź, której Kael nie zamówił",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie powinna. To inni ludzie. Mają własne imiona i własne sprawy. Czasem muszę sobie o tym przypominać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.19.entry"
        }
      ]
    },
    "III.18.hope": {
      "day": 12,
      "title": "Odpowiedź, której Kael nie zamówił",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Jest. Nie umiem powiedzieć, jak duża. Właśnie dlatego muszę być ostrożny wobec wszystkiego, co chciałbym uznać za dowód."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.19.entry"
        }
      ]
    },
    "III.18.noJudgment": {
      "day": 12,
      "title": "Odpowiedź, której Kael nie zamówił",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie prosiłem o wyrok. Wystarczy, że usłyszałeś historię."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.19.entry"
        }
      ]
    },
    "III.18.found": {
      "day": 12,
      "title": "Odpowiedź, której Kael nie zamówił",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zadałbym pytanie, które przez te wszystkie lata zmieniało mi się w głowie. Nie „dlaczego nie wróciliście”, tylko „czego teraz potrzebujecie?”. Jeżeli będę miał taką możliwość."
        },
        {
          "type": "direction",
          "text": "Wspólny finał."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Jutro nadal szukamy trasy. Jeśli znajdziemy coś związanego z Wilkami, zabierzemy wiadomość. Nie porzucimy pozostałych ludzi. Obiecałem to Morrigan i zamierzam dotrzymać słowa."
        },
        {
          "type": "direction",
          "text": "Kael chowa sprzączkę. Po chwili patrzy na kubek Wędrowca."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Masz jeszcze napar?"
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— Trochę."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— To dobrze. Mój smakuje jak drewno. Nie pytaj, czy je dodałem."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.19.entry"
        }
      ]
    },
    "III.18": {
      "day": 12,
      "title": "Odpowiedź, której Kael nie zamówił",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "unknown",
          "label": "Nie mogłeś przewidzieć Wielkiego Zatarcia.",
          "to": "III.18.unknown",
          "set": {
            "wolvesResponse": "unknown"
          }
        },
        {
          "id": "decision",
          "label": "Podjąłeś złą decyzję. Co teraz z tym zrobisz?",
          "to": "III.18.decision",
          "set": {
            "wolvesResponse": "decision"
          }
        },
        {
          "id": "guild",
          "label": "Gildia nie zastąpi ci Wilków.",
          "to": "III.18.guild",
          "set": {
            "wolvesResponse": "guild"
          }
        },
        {
          "id": "hope",
          "label": "Nadal jest szansa, że żyją.",
          "to": "III.18.hope",
          "set": {
            "wolvesResponse": "hope"
          }
        },
        {
          "id": "noJudgment",
          "label": "Nie chcę wydawać osądu.",
          "to": "III.18.noJudgment",
          "set": {
            "wolvesResponse": "noJudgment"
          }
        },
        {
          "id": "found",
          "label": "A gdybyś ich znalazł?",
          "to": "III.18.found",
          "set": {
            "wolvesResponse": "found"
          }
        }
      ]
    },
    "III.19.entry": {
      "day": 12,
      "title": "Alden i drugi egzemplarz (opcjonalna)",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "visit",
          "label": "Porozmawiaj z Aldenem",
          "to": "III.19"
        },
        {
          "id": "skip",
          "label": "Idź dalej",
          "to": "III.20"
        }
      ]
    },
    "III.19.search": {
      "day": 12,
      "title": "Alden i drugi egzemplarz (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Tak. Ale nie tak, jakbym jutro miał obowiązek go znaleźć. Pomoże mi Edran. Być może ludzie z Brzezin pamiętają jego wyprawę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.20"
        }
      ]
    },
    "III.19.families": {
      "day": 12,
      "title": "Alden i drugi egzemplarz (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Przede wszystkim przekażmy im fakty, kiedy je zweryfikujemy. Nie podnośmy nadziei tylko po to, żeby dobrze się poczuć przez jeden wieczór."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.20"
        }
      ]
    },
    "III.19.copy": {
      "day": 12,
      "title": "Alden i drugi egzemplarz (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jeśli masz ochotę. Ten fragment jest czytelny. Zostaw miejsce na niepewne punkty."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.20"
        }
      ]
    },
    "III.19": {
      "day": 12,
      "title": "Alden i drugi egzemplarz (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Przy drugim końcu obozu Neri próbuje odczytać pismo Berena. Alden odciąga lampę bliżej jej ramienia."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Zawsze tak pisał?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Kiedy się spieszył. Czyli zawsze."
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— Był twoim nauczycielem?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Przez pewien czas. Kiedy zaczynałem, uważałem, że dobry kartograf powinien umieć narysować wszystko. Beren kazał mi przez tydzień mierzyć jedną drogę. Pierwszego dnia byłem znudzony. Trzeciego wściekły. Siódmego odkryłem, że poprzednie sześć razy popełniłem ten sam błąd."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Dlatego każesz mi powtarzać odczyty."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Tak. A także dlatego, że lubię, kiedy ktoś odkrywa błąd przed oddaniem mapy, nie po zgubieniu się ludzi."
        }
      ],
      "choices": [
        {
          "id": "search",
          "label": "Będziesz go szukał dalej?",
          "to": "III.19.search",
          "set": {
            "aldenCopy": "search"
          }
        },
        {
          "id": "families",
          "label": "Może możemy pomóc rodzinom wyprawy.",
          "to": "III.19.families",
          "set": {
            "aldenCopy": "families"
          }
        },
        {
          "id": "copy",
          "label": "Chcesz, żebym skopiował kawałek mapy?",
          "to": "III.19.copy",
          "set": {
            "aldenCopy": "copy"
          }
        }
      ]
    },
    "III.20.menu": {
      "day": 13,
      "title": "Śniadanie kartografa",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.21"
        }
      ]
    },
    "III.20": {
      "day": 13,
      "title": "Śniadanie kartografa",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Na niebie nie ma ani jednej chmury. Alden od wielu minut próbuje rozprostować zawilgocony arkusz. Neri siedzi na pniu, chrupiąc kawałek chleba. Obok leżą cztery kamienie przytrzymujące rogi mapy."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Jeżeli wyrzucę kiedyś wszystkie te mapy i zostanę rybakiem, będziesz na mnie zły?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie. Będę natomiast zdziwiony. Nie lubisz ryb."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Mogę zostać bardzo kiepskim rybakiem."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— To akurat jest dostępne dla każdego."
        },
        {
          "type": "direction",
          "text": "Kael wraca z krótkiego rozpoznania skraju obozu. Nie znalazł nowego przejścia. Postanawia pozostawić resztę poranka na odpoczynek i uporządkowanie notatek."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Dzisiaj nie ścigamy się z lasem. Sprawdzimy ostatnią część trasy jutro. Jeśli ktoś chce coś naprawić, jest na to czas."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— W tym moje buty?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zwłaszcza twoje buty."
        },
        {
          "type": "direction",
          "text": "Wędrowiec może wybrać rozmowę z Neri, rozmowę z Aldenem, pomoc przy przygotowaniu zapasów lub odpoczynek. Po każdej dobrowolnej scenie wraca do obozu. Nie nakładać obowiązku obejrzenia wszystkich rozmów."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.20.menu"
        }
      ]
    },
    "III.21.tell": {
      "day": 13,
      "title": "Po drugiej stronie horyzontu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Próbowałam. Zwykle kończy się na rozmowie o tym, jak daleko jest do lasu. Może następnym razem zapytam go, czego on się tak naprawdę boi."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.22.entry"
        }
      ]
    },
    "III.21.time": {
      "day": 13,
      "title": "Po drugiej stronie horyzontu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Wiem. Gdybym potrafiła zarabiać na mapach, mogłabym wracać do Brzezin i nadal wyruszać. Nie chcę obiecywać sobie życia, którego jeszcze nie znam, ale chciałabym spróbować."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.22.entry"
        }
      ]
    },
    "III.21.safe": {
      "day": 13,
      "title": "Po drugiej stronie horyzontu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Nie musi. Tylko moja odpowiedź może być inna niż jego. Właśnie tego chciałabym, żebyśmy oboje nauczyli się słuchać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.22.entry"
        }
      ]
    },
    "III.21.maps": {
      "day": 13,
      "title": "Po drugiej stronie horyzontu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Moment, gdy kilka osobnych rzeczy zaczyna pasować do siebie. Rzeka, pagórek, ślad na kamieniu. A jeszcze bardziej moment, gdy nie pasują i trzeba dowiedzieć się dlaczego. Alden udaje wtedy niezadowolonego, ale widzę, że jest zachwycony."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.22.entry"
        }
      ]
    },
    "III.21.uncertain": {
      "day": 13,
      "title": "Po drugiej stronie horyzontu",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— To dobrze. Czasami ludzie doradzają mi, zanim skończę mówić. Wolę, kiedy mogę po prostu opowiedzieć, co myślę."
        },
        {
          "type": "direction",
          "text": "Po wybranej odpowiedzi Neri przygląda się horyzontowi."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Gdyby ktoś zaproponował mi bezpieczną przyszłość i powiedział, że w zamian mam robić tylko to, co mi wyznaczy… nie wiem, czy bym się zgodziła. Ale łatwo mówić, kiedy ma się pełny brzuch i ludzi obok."
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— A ty, czego byś nie chciała utracić?"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Tego, że mogę się rozmyślić. Nawet jeżeli będę musiała wrócić do rysowania tego krzywego dachu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.22.entry"
        }
      ]
    },
    "III.21": {
      "day": 13,
      "title": "Po drugiej stronie horyzontu",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Neri siedzi przy niewielkim wzniesieniu. Z tego miejsca las wygląda spokojnie. Nie widać dróg, tylko zieloną powierzchnię koron i pojedyncze szczyty. W jej notatniku znajduje się rysunek drewnianego domu z krzywym dachem."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— To mój dom. Pierwszy, który narysowałam. Ojciec twierdzi, że jego dach nie jest taki krzywy."
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— A jest?"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Jeszcze bardziej."
        },
        {
          "type": "direction",
          "text": "Śmieje się. Po chwili zamyka notatnik."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Nie pamiętam świata takiego, jaki pamiętają Kael i ojciec. Kiedy oni mówią o dawnych drogach, widzą coś utraconego. Ja widzę miejsce, do którego może da się jeszcze dotrzeć. Chciałabym kiedyś zrobić mapę czegoś, czego nikt w Gildii nie widział."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— W Brzezinach nie brakuje mi ludzi, których lubię. Brakuje mi raczej możliwości sprawdzenia, kim mogłabym być gdzie indziej. Ojciec uważa, że po wszystkim, co przeszliśmy, powinnam docenić bezpieczeństwo. Doceniam je. Tylko nie wiem, czy to ma oznaczać, że już niczego nie wybiorę."
        }
      ],
      "choices": [
        {
          "id": "tell",
          "label": "Powiedz mu, czego naprawdę chcesz.",
          "to": "III.21.tell",
          "set": {
            "neriAdvice": "tell"
          }
        },
        {
          "id": "time",
          "label": "Nie musisz wybierać między domem a podróżą na zawsze.",
          "to": "III.21.time",
          "set": {
            "neriAdvice": "time"
          }
        },
        {
          "id": "safe",
          "label": "Bezpieczeństwo ma swoją wartość. Twój ojciec nie musi się mylić.",
          "to": "III.21.safe",
          "set": {
            "neriAdvice": "safe"
          }
        },
        {
          "id": "maps",
          "label": "Co właściwie najbardziej podoba ci się w kartografii?",
          "to": "III.21.maps",
          "set": {
            "neriAdvice": "maps"
          }
        },
        {
          "id": "uncertain",
          "label": "Nie umiem ci doradzić.",
          "to": "III.21.uncertain",
          "set": {
            "neriAdvice": "uncertain"
          }
        }
      ]
    },
    "III.22.entry": {
      "day": 13,
      "title": "Stara pieczęć na nowym papierze (opcjonalna)",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "visit",
          "label": "Przeczytaj list",
          "to": "III.22"
        },
        {
          "id": "skip",
          "label": "Idź dalej",
          "to": "III.23"
        }
      ]
    },
    "III.22.guard": {
      "day": 13,
      "title": "Stara pieczęć na nowym papierze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Być może. Wolałbym najpierw wiedzieć, co będzie należało do obowiązków tych ludzi i kto będzie mógł im wydawać rozkazy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.23"
        }
      ]
    },
    "III.22.independent": {
      "day": 13,
      "title": "Stara pieczęć na nowym papierze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— I niezależnie znaleźć drewno na most, ludzi do jego naprawy oraz jedzenie dla tych ludzi. Słowo „niezależność” bardzo dobrze mieści się na papierze. Na wozie z mąką zajmuje więcej miejsca."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.23"
        }
      ]
    },
    "III.22.cooperate": {
      "day": 13,
      "title": "Stara pieczęć na nowym papierze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Taki układ wolałbym rozważyć. Ale nie znamy jeszcze żadnej konkretnej oferty. Nie będziemy głosować nad plotką."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.23"
        }
      ]
    },
    "III.22.rumour": {
      "day": 13,
      "title": "Stara pieczęć na nowym papierze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Od podróżnych i kupców. Każdy widzi fragment. Przed decyzją potrzebowałbym rozmowy z kimś, kto odpowiada za całość."
        },
        {
          "type": "direction",
          "text": "Zapowiedź wątku Korony, bez wczesnego ujawnienia Luciena, jego warunków, terminu rady ani sprawy Morrigan. Odpowiedź jest zapisem stanowiska na obecnym etapie, nie głosem oddanym w przyszłej radzie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.23"
        }
      ]
    },
    "III.22": {
      "day": 13,
      "title": "Stara pieczęć na nowym papierze (opcjonalna)",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Alden czyta fragment zniszczonego rejestru drogowego, który ma w torbie od wyjazdu. Neri wskazuje niewielki znak korony nad tabelą."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Kto kiedyś płacił za naprawy dróg?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zależało od tego, gdzie droga leżała. Bywało, że Korona. Bywało, że miasto lub właściciel majątku. Bywało też, że wszyscy twierdzili, iż zapłacić powinien ktoś inny."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ostatnio coraz częściej słychać, że ludzie z Valdrenu chcą przywrócić stałe patrole na szlakach. Nie wiem, czy mają na to ludzi i zapasy."
        }
      ],
      "choices": [
        {
          "id": "guard",
          "label": "Byłoby bezpieczniej, gdyby ktoś pilnował dróg.",
          "to": "III.22.guard",
          "set": {
            "crownOpinion": "guard"
          }
        },
        {
          "id": "independent",
          "label": "Gildia powinna pozostać niezależna.",
          "to": "III.22.independent",
          "set": {
            "crownOpinion": "independent"
          }
        },
        {
          "id": "cooperate",
          "label": "Można współpracować, nie oddając wszystkiego.",
          "to": "III.22.cooperate",
          "set": {
            "crownOpinion": "cooperate"
          }
        },
        {
          "id": "rumour",
          "label": "Skąd właściwie biorą się te pogłoski?",
          "to": "III.22.rumour",
          "set": {
            "crownOpinion": "rumour"
          }
        }
      ]
    },
    "III.23.menu": {
      "day": 13,
      "title": "Ostatnia warta",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.24"
        }
      ]
    },
    "III.23": {
      "day": 13,
      "title": "Ostatnia warta",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Późny wieczór. Kael obejmuje pierwszą wartę. Neri próbuje przekonać Aldena, żeby zgasił lampę; kartograf chce jeszcze porównać dwie linie. W końcu wsuwa arkusze do tuby. W oddali rozlega się krótki, metaliczny odgłos. Kael podnosi głowę."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Słyszałeś?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Tak. Nie wiem, co to było."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Może gałąź uderzyła o kamień."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Może. Rano obejrzymy teren. Teraz śpijcie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.23.menu"
        }
      ]
    },
    "III.24": {
      "day": 14,
      "title": "Kamienie, których Kael nie zapomniał",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Drużyna wyrusza o świcie. Wśród drzew pojawiają się skalne ściany. Bruk miejscami przykrywa żwir. Alden zatrzymuje się nad szczeliną między dwoma płytami. Kael patrzy na zbocze, potem na stary kamień z wyżłobieniem."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Znam to miejsce."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Jesteś pewien?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie całe. Kiedyś po tamtej stronie był szeroki zakręt. W tym kamieniu znajdowało się żelazne mocowanie. Widziałem je za każdym razem, gdy przeprowadzaliśmy wozy."
        },
        {
          "type": "direction",
          "text": "Neri przygląda się wyżłobieniu. Jest puste."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Układ skał zgadza się z fragmentem starej mapy. Nie zgadza się położenie względem doliny. To nie wystarczy, żeby powiedzieć, że jesteśmy dokładnie na tej samej przełęczy."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wystarczy, żebyśmy byli ostrożni."
        },
        {
          "type": "direction",
          "text": "Po kilku krokach słychać głos. Nie jest głośny. Dochodzi zza skalnego załamania."
        },
        {
          "type": "speech",
          "speaker": "GŁOS",
          "text": "— Utrzymać pozycję. Czekać na rozkaz."
        },
        {
          "type": "direction",
          "text": "Kael zastyga. Neri instynktownie spogląda na Aldena. Ten daje jej znak, aby stanęła w miejscu."
        },
        {
          "type": "speech",
          "speaker": "GŁOS",
          "text": "— Utrzymać pozycję. Czekać na rozkaz."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Kto tam?"
        },
        {
          "type": "direction",
          "text": "Zza załamania wyłania się sylwetka w zniszczonym pancerzu. Materiał na ramieniu jest poszarpany. Na piersi widać zatarty znak wilka. Postać porusza się nierówno, jak człowiek próbujący przypomnieć sobie następną czynność. Jej twarz znika w cieniu hełmu."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Kael. Nie podchodź, dopóki nie wiemy, co widzimy."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Roderik?"
        },
        {
          "type": "direction",
          "text": "Sylwetka odwraca głowę. Nie odpowiada od razu."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Znasz go?"
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Tak wyglądał człowiek, którego znałem. Nie wiem jeszcze, czy to on."
        }
      ],
      "choices": [
        {
          "id": "reminder",
          "label": "Dalej",
          "to": "III.24.reminder",
          "when": {
            "wolvesTalk": "rest"
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.24.menu",
          "unless": {
            "wolvesTalk": "rest"
          }
        }
      ]
    },
    "III.24.reminder": {
      "day": 14,
      "title": "Kamienie, których Kael nie zapomniał",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Był w Żelaznych Wilkach. Mojej dawnej kompanii. Zaginęli podczas Zatarcia."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.24.menu"
        }
      ]
    },
    "III.25A": {
      "day": 14,
      "title": "Kompas",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Jeśli Wędrowiec odebrał kompas, unosi go tak, żeby znak był widoczny. Jeżeli artefakt pozostał w Gildii, prosi Kaela o pokazanie jego egzemplarza. Wskazówka reaguje na obszar przed nimi, nie na moralną intencję gracza. Kael nie zbliża się do istoty."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Roderik. Widzisz ten znak?"
        },
        {
          "type": "direction",
          "text": "Postać porusza ustami. Głos brzmi przez chwilę inaczej, mniej mechanicznie."
        },
        {
          "type": "speech",
          "speaker": "POSTAĆ",
          "text": "— Dowódca… gdzie jest…"
        },
        {
          "type": "direction",
          "text": "Unosi dłoń, po czym ją opuszcza."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zapisuję reakcję. Nie wiemy, czy rozpoznał znak, głos, czy coś zupełnie innego."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Kael, nie idź jeszcze."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.26"
        }
      ]
    },
    "III.25B": {
      "day": 14,
      "title": "Rozmowa dowódcy",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Kael zdejmuje rękawicę. Nie wykonuje żadnego gestu, który wymagałby podejścia do postaci."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Roderik. To ja. Kael. Nie jesteśmy na służbie. Nie musisz czekać na mój rozkaz."
        },
        {
          "type": "speech",
          "speaker": "POSTAĆ",
          "text": "— Utrzymać pozycję."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Słyszysz mnie? Powiedz, gdzie jesteście."
        },
        {
          "type": "direction",
          "text": "Postać pochyla głowę. Przez moment wygląda, jakby chciała odpowiedzieć zwyczajnym tonem, po czym znów milknie."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Widzimy reakcję. Kael, to ważne. Ale na razie to wszystko, co wiemy."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.26"
        }
      ]
    },
    "III.25C": {
      "day": 14,
      "title": "Znak na zbroi",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Neri staje obok Aldena. Z miejsca, w którym są, widać wilka i część uszkodzonej krawędzi blachy. Kael przypatruje się zapięciu naramiennika."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Roderik miał tutaj dodatkowy kawałek skóry. Narzekał, że obciera go w marszu. Sam to naprawiał."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Widać coś podobnego. Ale nie potrafię powiedzieć, czy dokładnie to samo."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ja też nie."
        },
        {
          "type": "direction",
          "text": "Postać odwraca się w stronę głosu Kaela."
        },
        {
          "type": "speech",
          "speaker": "POSTAĆ",
          "text": "— Dowódca…"
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.26"
        }
      ]
    },
    "III.25D": {
      "day": 14,
      "title": "Ostrożny odwrót",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Zgadzam się. Zostańmy w polu widzenia oznaczenia powrotnego."
        },
        {
          "type": "direction",
          "text": "Kael cofa się razem z grupą o kilka kroków. Postać odzywa się zza skalnego załamania, zanim wszyscy odchodzą."
        },
        {
          "type": "speech",
          "speaker": "POSTAĆ",
          "text": "— Dowódco…"
        },
        {
          "type": "direction",
          "text": "Kael zatrzymuje się na znanym odcinku, ale nie wraca w stronę istoty. Neri odnotowuje kierunek głosu."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Słyszę cię."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.26"
        }
      ]
    },
    "III.24.menu": {
      "day": 14,
      "title": "Kamienie, których Kael nie zapomniał",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "A",
          "label": "Pokażmy mu kompas.",
          "to": "III.25A",
          "set": {
            "passApproach": "A"
          }
        },
        {
          "id": "B",
          "label": "Kael, spróbuj z nim porozmawiać.",
          "to": "III.25B",
          "set": {
            "passApproach": "B"
          }
        },
        {
          "id": "C",
          "label": "Przyjrzyjmy się znakowi na pancerzu.",
          "to": "III.25C",
          "set": {
            "passApproach": "C"
          }
        },
        {
          "id": "D",
          "label": "Nie wiemy, czym jest ta istota. Powinniśmy się wycofać.",
          "to": "III.25D",
          "set": {
            "passApproach": "D"
          }
        }
      ]
    },
    "III.26.return": {
      "day": 14,
      "title": "Wciąż czekamy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Nie obiecuj mi, że ich znajdziemy."
        },
        {
          "type": "speech",
          "speaker": "WĘDROWIEC",
          "text": "— Nie obiecuję. Mówię, że możemy szukać dalej."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— To uczciwsze."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.27"
        }
      ]
    },
    "III.26.promise": {
      "day": 14,
      "title": "Wciąż czekamy",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Kael zamyka oczy na ułamek chwili."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Tak. Obiecałem. I nie chciałbym, żeby ta obietnica znaczyła coś tylko wtedy, kiedy łatwo jej dotrzymać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.27"
        }
      ]
    },
    "III.26.doubt": {
      "day": 14,
      "title": "Wciąż czekamy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Może. Nie próbuj jednak przekonać mnie, że wiem już, czym to było. Chcę zrozumieć, co usłyszeliśmy, nawet jeśli odpowiedź okaże się inna, niż pragnę."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.27"
        }
      ]
    },
    "III.26.decide": {
      "day": 14,
      "title": "Wciąż czekamy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Tak. I nie chcę, żeby ktoś inny ponosił konsekwencje mojej decyzji bez swojej zgody."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.27"
        }
      ]
    },
    "III.26.follow": {
      "day": 14,
      "title": "Wciąż czekamy",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Ja też. Właśnie dlatego nie powinienem teraz udawać, że potrafię obiektywnie ocenić ryzyko. Alden, prowadź nas do oznaczonej trasy."
        },
        {
          "type": "direction",
          "text": "Wspólna sekwencja."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Roderik! Jeśli mnie słyszysz, wrócimy szukać. Nie wydaję ci żadnego rozkazu. Słyszysz? Żadnego."
        },
        {
          "type": "direction",
          "text": "Odpowiedź nie nadchodzi. Kael cofa się. Alden odnotowuje miejsce spotkania i warunki obserwacji. Neri pozostawia oznaczenie po bezpiecznej stronie. Drużyna wycofuje się wspólnie. Nie można wymusić podążenia za istotą; odmowa Kaela jest działaniem postaci, nie karą za wybór gracza."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.27"
        }
      ]
    },
    "III.26": {
      "day": 14,
      "title": "Wciąż czekamy",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "Sylwetka prostuje się. Głos nabiera na krótko wyraźnego brzmienia, jak gdyby nagle znalazł właściwy ton."
        },
        {
          "type": "speech",
          "speaker": "POSTAĆ",
          "text": "— Dowódco… nie jesteśmy martwi. Wciąż czekamy."
        },
        {
          "type": "direction",
          "text": "Kael zaciska palce na pasku torby. W jego twarzy znika na chwilę wszystko, co czyniło go Mistrzem Gildii. Zostaje człowiek, który słyszy słowa oczekiwane przez dwanaście lat."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Gdzie? Roderik, gdzie jesteście?"
        },
        {
          "type": "direction",
          "text": "Postać robi krok w bok. Mgła przesłania część jej sylwetki. W miejscu, gdzie przed chwilą stała, widoczny jest jedynie fragment starego bruku. Kael rusza w jej kierunku. Alden mówi głośniej niż zwykle."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Kael. Zatrzymaj się."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Słyszałeś go."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Słyszałem głos. Mamy troje ludzi, których drogę powrotną możemy jeszcze sprawdzić. I mamy wiadomość. Jeżeli ruszymy bez przygotowania, możemy stracić jedno i drugie."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Tam nie ma żadnego oznaczonego przejścia."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Mogę wrócić."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Nie wiemy, czy możesz."
        },
        {
          "type": "direction",
          "text": "Wędrowiec może się odezwać. Kael pozostaje osobą podejmującą decyzję o własnym postępowaniu."
        }
      ],
      "choices": [
        {
          "id": "return",
          "label": "Wrócimy po nich z przygotowaną wyprawą.",
          "to": "III.26.return",
          "set": {
            "roderikReply": "return"
          }
        },
        {
          "id": "promise",
          "label": "Obiecałeś Morrigan, że nie porzucisz drogi powrotnej.",
          "to": "III.26.promise",
          "set": {
            "roderikReply": "promise"
          }
        },
        {
          "id": "doubt",
          "label": "Może to wcale nie był Roderik.",
          "to": "III.26.doubt",
          "set": {
            "roderikReply": "doubt"
          }
        },
        {
          "id": "decide",
          "label": "Decyzja należy do ciebie.",
          "to": "III.26.decide",
          "set": {
            "roderikReply": "decide"
          }
        },
        {
          "id": "follow",
          "label": "Chcę iść za nim.",
          "to": "III.26.follow",
          "set": {
            "roderikReply": "follow"
          }
        }
      ]
    },
    "III.27.question0": {
      "day": 14,
      "title": "Raport bez pewności",
      "theme": "road",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Słyszałem opowieści o takich sylwetkach. Ludzie mówią na nie Bezdrożni. Nie wiem, czy wszystkie opowieści dotyczą tego samego zjawiska."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Zapisz tę nazwę jako pogłoskę. Nie chcę opisu, który zrobi z Roderika potwora tylko dlatego, że nie umiemy go wyjaśnić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.27.menu"
        }
      ]
    },
    "III.27.menu": {
      "day": 14,
      "title": "Raport bez pewności",
      "theme": "road",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Co z nazwą stworzenia?",
          "to": "III.27.question0",
          "when": {
            "III.27.question0": null
          },
          "set": {
            "III.27.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.28"
        }
      ]
    },
    "III.27": {
      "day": 14,
      "title": "Raport bez pewności",
      "theme": "road",
      "lines": [
        {
          "type": "direction",
          "text": "W drodze powrotnej przez las Kael idzie dłuższy czas w milczeniu. Neri zapisuje ostatnią obserwację, lecz przed zamknięciem notatnika czyta ją Aldenowi."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— „Istota w pancerzu, znak wilka. Powtarzane słowa. Zareagowała na głos dowódcy. Tożsamość niepotwierdzona.” Czy tak może zostać?"
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Tak. Dopisz dokładne zdanie, które usłyszeliśmy. Oddziel je od opisu zachowania."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— I dopisz, że ją rozpoznałem. Nie chcę, żeby za kilka lat ktoś czytał ten raport i uznał, że moje rozpoznanie było faktem albo że nie miało miejsca."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.27.menu"
        }
      ]
    },
    "III.28": {
      "day": 14,
      "title": "Otwarta brama",
      "theme": "hall",
      "lines": [
        {
          "type": "direction",
          "text": "Ostatnia Latarnia. Zmierzch. Tarek rozpoznaje sylwetki na drodze i odsuwa zasuwę. Lita wychodzi na próg z fartuchem przewieszonym przez ramię."
        },
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Cztery osoby. Wszystkie w jednym kawałku?"
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Moje buty się nie liczą?"
        },
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Twoje buty od dawna nie należą do kategorii rzeczy w jednym kawałku."
        },
        {
          "type": "speech",
          "speaker": "LITA",
          "text": "— Jedzenie jest w środku. Nie będę przyjmować raportów na pusty żołądek."
        },
        {
          "type": "direction",
          "text": "Morrigan czeka przy stole. Kael kładzie przed nią mapę obejścia i kopię notatek Aldena. Oryginał dziennika Berena zostanie zabezpieczony w Archiwum."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Mamy sprawdzony odcinek obejścia zapętlonego traktu. Znaleźliśmy obóz Berena. I coś jeszcze."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Zacznij od drogi. Potem przejdziemy do pozostałych rzeczy."
        },
        {
          "type": "direction",
          "text": "Kael przedstawia przebieg wyprawy. Alden wskazuje miejsca niepewne. Neri pokazuje znaki oraz opis Korzeniowca. Kiedy dochodzą do przełęczy, Morrigan przestaje notować."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Usłyszałem Roderika. A przynajmniej głos, który tak rozpoznałem."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— Wszyscy wróciliście."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Wróciliśmy."
        },
        {
          "type": "speech",
          "speaker": "MORRIGAN",
          "text": "— W takim razie mamy czas zastanowić się, co z tym zrobić."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.29"
        }
      ]
    },
    "III.28.report-entry": {
      "day": 14,
      "title": "Otwarta brama",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "report",
          "label": "Wysłuchaj raportu",
          "to": "III.28.report"
        },
        {
          "id": "later",
          "label": "Porozmawiamy innym razem.",
          "to": "III.28.deferred"
        }
      ]
    },
    "III.28.report.question0": {
      "day": 14,
      "title": "Otwarta brama",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Trakt prowadzący z powrotem do tego samego drzewa, zwierzę przypominające wielkiego jelenia, obóz zaginionego kartografa i fragment dawnej przełęczy. Pokażę ci mapy, jeżeli zechcesz."
        },
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— Na przełęczy spotkaliśmy postać, która wyglądała jak mój dawny towarzysz. Nie wiemy, kim lub czym była. Nie musisz teraz o to pytać."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.28.report.menu"
        }
      ]
    },
    "III.28.report.question1": {
      "day": 14,
      "title": "Otwarta brama",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Usiądź. Zacznijmy od tego, co potwierdziliśmy. Później przejdziemy do naszych przypuszczeń."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.28.report.menu"
        }
      ]
    },
    "III.28.report.question2": {
      "day": 14,
      "title": "Otwarta brama",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W porządku. Raport będzie w Archiwum. Nie ma powodu, żebyś wysłuchiwał wszystkiego od razu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.28.report.menu"
        }
      ]
    },
    "III.28.report.menu": {
      "day": 14,
      "title": "Otwarta brama",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Co znaleźliście?",
          "to": "III.28.report.question0",
          "when": {
            "III.28.report.question0": null
          },
          "set": {
            "III.28.report.question0": true
          }
        },
        {
          "id": "1",
          "label": "Chcę usłyszeć szczegóły.",
          "to": "III.28.report.question1",
          "when": {
            "III.28.report.question1": null
          },
          "set": {
            "III.28.report.question1": true
          }
        },
        {
          "id": "2",
          "label": "Porozmawiamy innym razem.",
          "to": "III.28.report.question2",
          "when": {
            "III.28.report.question2": null
          },
          "set": {
            "III.28.report.question2": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.29"
        }
      ]
    },
    "III.28.report": {
      "day": 14,
      "title": "Otwarta brama",
      "theme": "hall",
      "lines": [],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.28.report.menu"
        }
      ]
    },
    "III.28.deferred": {
      "day": 14,
      "title": "Otwarta brama",
      "theme": "hall",
      "lines": [
        {
          "type": "speech",
          "speaker": "KAEL",
          "text": "— W porządku. Raport będzie w Archiwum. Nie ma powodu, żebyś wysłuchiwał wszystkiego od razu."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.29"
        }
      ]
    },
    "III.29.question0": {
      "day": 14,
      "title": "Drugi znak",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Najpierw zapiszę, co przywieźliście. Potem Kael odpocznie. A jutro mamy do czynienia z kolejną osobą, która będzie chciała obejrzeć te pomiary."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.29.menu"
        }
      ]
    },
    "III.29.menu": {
      "day": 14,
      "title": "Drugi znak",
      "theme": "archive",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Co będzie dalej?",
          "to": "III.29.question0",
          "when": {
            "III.29.question0": null
          },
          "set": {
            "III.29.question0": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.30"
        }
      ]
    },
    "III.29": {
      "day": 14,
      "title": "Drugi znak",
      "theme": "archive",
      "lines": [
        {
          "type": "direction",
          "text": "Archiwum. Edran pochyla się nad mapami i opisem pętli. Kael kładzie kompas na stole. Drugi z siedmiu znaków jest teraz widoczny w interfejsie kampanii; jego fabularną interpretację należy oddzielić od fizycznego działania urządzenia."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Alden, twoje pomiary z pętli mają znaczenie. Nie dlatego, że dały prostą odpowiedź. Dlatego, że potrafimy odróżnić kilka prób, które dały różne wyniki."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— I dlatego, że Neri nie wyrzuciła pierwszej kartki."
        },
        {
          "type": "speech",
          "speaker": "NERI",
          "text": "— Powiedziałeś, żebym nie wyrzucała żadnej."
        },
        {
          "type": "speech",
          "speaker": "ALDEN",
          "text": "— Cieszy mnie, że czasami mnie słuchasz."
        },
        {
          "type": "speech",
          "speaker": "EDRAN",
          "text": "— Nazwijmy ten drugi rozdział Adaptacją. Niech to będzie oznaczenie etapu naszej historii, nie werdykt wydany przez przyrząd. Kompas wskazuje rzeczy, których wciąż nie rozumiemy. My nadajemy drodze znaczenie."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.29.menu"
        }
      ]
    },
    "III.30.question0": {
      "day": 14,
      "title": "Czarna koperta",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Wyrocznią. Tak ludzie ją nazywają. Jeżeli zapytasz ją, czy przewidzi pogodę na jutro, prawdopodobnie każe ci spojrzeć przez okno."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.30.menu"
        }
      ]
    },
    "III.30.question1": {
      "day": 14,
      "title": "Czarna koperta",
      "theme": "archive",
      "lines": [
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Nie. Dzisiaj zjedz coś i odpocznij. Wieża nie zniknęła od ostatniej wiadomości. A jeżeli zniknie, Alden będzie miał bardzo pracowity poranek."
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.30.menu"
        }
      ]
    },
    "III.30.menu": {
      "day": 14,
      "title": "Czarna koperta",
      "theme": "archive",
      "lines": [],
      "choices": [
        {
          "id": "0",
          "label": "Kim jest Veyra?",
          "to": "III.30.question0",
          "when": {
            "III.30.question0": null
          },
          "set": {
            "III.30.question0": true
          }
        },
        {
          "id": "1",
          "label": "Mam tam iść od razu?",
          "to": "III.30.question1",
          "when": {
            "III.30.question1": null
          },
          "set": {
            "III.30.question1": true
          }
        },
        {
          "id": "continue",
          "label": "Dalej",
          "to": "book-three-end"
        }
      ]
    },
    "III.30": {
      "day": 14,
      "title": "Czarna koperta",
      "theme": "archive",
      "lines": [
        {
          "type": "direction",
          "text": "Przy wyjściu z Archiwum Tarek zatrzymuje Wędrowca. W dłoni trzyma kopertę z czarnego papieru, zamkniętą pieczęcią oka."
        },
        {
          "type": "speech",
          "speaker": "TAREK",
          "text": "— Zostawiono to dla ciebie. Próbowałem zapytać, dlaczego nie można po prostu powiedzieć, że ktoś chce porozmawiać. Powiedziano mi, że właśnie to robią."
        },
        {
          "type": "direction",
          "text": "Wewnątrz krótka wiadomość."
        },
        {
          "type": "speech",
          "speaker": "DOKUMENT",
          "text": "Wędrowcze,\n\nAlden przywiózł notatki, a Kael zapewne przywiezie znacznie więcej pytań, niż zechce zadać. Chciałabym zobaczyć kompas, o którym mi wspomniano, oraz porozmawiać o tym, co wiesz o ostatniej wyprawie. Jeśli nie masz go przy sobie, przyjdź mimo to. Będę w Wieży Ciszy.\n\nVeyra"
        }
      ],
      "choices": [
        {
          "id": "continue",
          "label": "Dalej",
          "to": "III.30.menu"
        }
      ]
    },
    "book-three-end": {
      "day": 14,
      "title": "Las prób",
      "theme": "archive",
      "lines": [],
      "choices": []
    }
  }
};

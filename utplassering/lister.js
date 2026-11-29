// Felles lister for utplassering: skoler, linjer, lærefag og linjer → lærefag (grunnlagsdokumentet 3.3b og 7.1).
// Brukes av skjemaet (del C) og infopakken (del D). Kilden er admin: «Mer» → «Kopier lister til skjemaet», lim inn her.
window.UTPL_LISTER = {
  "oppdatert": "2026-11-29",
  "skoler": [
    {
      "id": "stord",
      "navn": "Stord vidaregåande skule",
      "kort": "Stord vgs",
      "linjer": {
        "Vg1": [
          "Bygg- og anleggsteknikk",
          "Elektro og datateknologi",
          "Teknologi- og industrifag (TIP)"
        ],
        "Vg2": [
          "Automatisering",
          "Elenergi og ekom",
          "Industriteknologi",
          "Tømrer"
        ],
        "Vg3": [
          "Automatiseringsfaget"
        ]
      }
    },
    {
      "id": "bomlo",
      "navn": "Bømlo vidaregåande skule",
      "kort": "Bømlo vgs",
      "linjer": {
        "Vg1": [
          "Elektro og datateknologi",
          "Teknologi- og industrifag (TIP)"
        ],
        "Vg2": [
          "Automatisering",
          "Elenergi og ekom",
          "Industriteknologi"
        ],
        "Vg3": [
          "Automatiseringsfaget"
        ]
      }
    }
  ],
  "laerefag": [
    "Anleggsmaskinfører",
    "Automatisering",
    "Elektriker",
    "Energimontør",
    "Gjenvinning",
    "Industrimaler",
    "Industrimekaniker",
    "Industrioppmåling",
    "Industrirørlegger",
    "Isolatør",
    "Kran- og løfteoperasjon",
    "Logistikk",
    "NDT-kontrollør",
    "Platearbeider",
    "Sveis",
    "Stillasbygger"
  ],
  "linjefag": {
    "Vg1|Bygg- og anleggsteknikk": [
      "Anleggsmaskinfører",
      "Industrimaler",
      "Isolatør",
      "Stillasbygger"
    ],
    "Vg1|Elektro og datateknologi": [
      "Automatisering",
      "Elektriker",
      "Energimontør",
      "NDT-kontrollør"
    ],
    "Vg1|Teknologi- og industrifag (TIP)": [
      "Gjenvinning",
      "Industrimekaniker",
      "Industrioppmåling",
      "Industrirørlegger",
      "Kran- og løfteoperasjon",
      "Logistikk",
      "NDT-kontrollør",
      "Platearbeider",
      "Sveis"
    ],
    "Vg2|Automatisering": [
      "Automatisering"
    ],
    "Vg2|Elenergi og ekom": [
      "Elektriker",
      "Energimontør"
    ],
    "Vg2|Industriteknologi": [
      "Gjenvinning",
      "Industrimekaniker",
      "Industrioppmåling",
      "Industrirørlegger",
      "Kran- og løfteoperasjon",
      "NDT-kontrollør",
      "Platearbeider",
      "Sveis"
    ],
    "Vg2|Tømrer": [],
    "Vg3|Automatiseringsfaget": [
      "Automatisering"
    ]
  }
};

/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-28T0751__yemen-202612280751.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-28T07:51:01+00:00",
   "window": {
    "from": "2026-12-27T07:51:01+00:00",
    "to": "2026-12-28T07:51:01+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612280751"
   },
   "summary": "הלחימה בתימן מתמקדת במחוז תעז ובסביבתו, שם החות'ים מקדמים פעילות צבאית והתקדמות קרקעית לצד שיגור טילים וכטב\"מים, מול תקיפות נגדיות של הקואליציה בהובלת סעודיה. במקביל, החות'ים ממשיכים לבצע התקפות שיטטות ושיגורי כטב\"מים וטילים לעבר שטח סעודיה, כולל פגיעה בתשתיות אנרגיה בג'דה.",
   "fronts": [
    {
     "name": "חזתי תימן ותעז",
     "status": "פעיל, כולל קרבות קרקעיים, תקיפות אוויריות ושיגורי טילים."
    },
    {
     "name": "חזית סעודיה והים האדום",
     "status": "פעיל, כולל יירוט כטב\"מים וטילים לעבר יעדים בסעודיה ותקיפות ימיות."
    }
   ],
   "events": [
    {
     "id": "YEMEN-12280751-01",
     "title": "יירוט רחפנים חות'ים ששוגרו לעבר סעודיה",
     "summary": "הקואליציה בהובלת סעודיה דיווחה כי יירו והשמידו שלושה רחפנים ששוגרו לעבר ממלכת סעודיה, כולל יעד אחד שכוונה לעבר ריאד ושניים לאזורים המערביים.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T23:12:51+00:00",
     "last_update_at": "2026-12-28T07:22:38+00:00",
     "what_is_not_verified": "הטענות על עצם השיגור והיירוט מצד החות'ים לא אומתו באופן עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_c15faed3c30973cf",
       "url": "https://www.newarab.com/news/blast-beirut-factory-triggers-concerns-tankers-hit-hormuz",
       "published_at": "2026-12-28T07:22:38+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_c15faed3c30973cf",
       "url": "https://www.sabanew.net/viewstory/158463",
       "published_at": "2026-12-27T23:42:25+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_e7c2115525ece302",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-three-houthi-drones-launched",
       "published_at": "2026-12-27T23:12:51+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12280751-02",
     "title": "פגיעת טילים וכטב\"מים בתעז וחילופי האשמות לגבי פגיעה בשוק",
     "summary": "החות'ים שיגרו טילים וכטב\"מים לעבר העיר תעז, ונרשמו חילופי האשמות בין החות'ים הטוענים לתקיפה סעודית שהרגה אזרחים בשוק, לבין כוחות הממשלה שטוענים שטיל חות'י פגע באתר.",
     "axis": "תימן והחות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T16:09:40+00:00",
     "last_update_at": "2026-12-27T19:41:22+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק וזהות אלגורם האחראי הישיר לפגיעה בשוק בתעז אינם מאומתים באופן חד-משמעי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-18-killed-strike-taiz-yemen-government-denies-blame",
       "published_at": "2026-12-27T19:41:22+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-launch-14-ballistic-missiles-drones-towards-taiz-city-report",
       "published_at": "2026-12-27T19:04:09+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-18-killed-strike-taiz-yemen-govt-denies-blame",
       "published_at": "2026-12-27T18:48:59+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158458",
       "published_at": "2026-12-27T16:47:07+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/houthis-yemeni-government-forces-exchange-blame-over-deadly-taiz-market-strike",
       "published_at": "2026-12-27T16:46:31+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/eleven-killed-saudi-strike-yemen-houthi-run-tv-reports",
       "published_at": "2026-12-27T16:09:40+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12280751-03",
     "title": "פגיעה בתחנת כוח בנמל התעופה או בנמל ג'דה בסעודיה",
     "summary": "דובר הקואליציה בהובלת סעודיה דיווח ששנפגע שנאי בתחנת העברת חשמל בעיר ג'דה כתוצאה מהתקפה מצד המיליציה החות'ית.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T14:10:05+00:00",
     "last_update_at": "2026-12-27T15:12:21+00:00",
     "what_is_not_verified": "היקף הנזק המדויק לא אומת בידי גורם ניטרלי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_1875af2b5322de7c",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-hit-power-station-jeddah-saudi-arabia",
       "published_at": "2026-12-27T15:12:21+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_1875af2b5322de7c",
       "url": "https://www.sabanew.net/viewstory/158439",
       "published_at": "2026-12-27T14:10:05+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    },
    {
     "id": "YEMEN-12280751-04",
     "title": "תקיפת כלי שיט בים האדום על ידי הקואליציה בהובלת סעודיה",
     "summary": "הקואליציה בהובלת סעודיה תקפה ארבעה כלי שיט שהואשמו בהברחת אספקה לחות'ים דרך נמל ראס עיסא בים האדום.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T18:21:24+00:00",
     "last_update_at": "2026-12-27T18:21:24+00:00",
     "what_is_not_verified": "פרטי הנזק המדויקים לכלי השיט אינם מאומתים במלואם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/saudi-led-coalition-targets-four-more-ships-accused-of-supplying-houthis/",
       "published_at": "2026-12-27T18:21:24+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים המדויק בתקיפה על השוק בתעז והשאלה מי אחראי לה ישירות.",
    "היקף הנזק המלא בתחנת הכוח בנמל ג'דה."
   ],
   "map": {
    "confidence": "low",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "הגנה נגד תקיפות הקואליציה"
     ],
     "inferred": [
      "הגברת הלחץ הצבאי במחוז תעז להשגת שליטה אסטרטגית",
      "פגיעה בתשתיות חיוניות בסעודיה להפעלת לחץ מדיני וכלכלי"
     ],
     "forecast": [
      "המשך ניסיונות התקדמות קרקעית בתעז ושיגור אמצעי לחימה לעבר סעודיה"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה",
     "declared": [
      "מניעת הברחות אספקה לחות'ים"
     ],
     "inferred": [
      "בלימת ההתקדמות של החות'ים בתעז והגנה על תשתיות הממלכה"
     ],
     "forecast": [
      "המשך התקיפות האוויריות והימיות נגד יעדים חות'יים ונמלים המשמשים להם"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/houthis-yemeni-government-forces-exchange-blame-over-deadly-taiz-market-strike",
     "accessed_at": "2026-12-28T07:51:01+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/saudi-led-coalition-targets-four-more-ships-accused-of-supplying-houthis/",
     "accessed_at": "2026-12-28T07:51:01+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-hit-power-station-jeddah-saudi-arabia",
     "accessed_at": "2026-12-28T07:51:01+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthis-say-18-killed-strike-taiz-yemen-govt-denies-blame",
     "accessed_at": "2026-12-28T07:51:01+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158439",
     "accessed_at": "2026-12-28T07:51:01+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-27T17:12:18+00:00",
  "changes": {
   "YEMEN-12280751-01": {
    "kind": "possible",
    "prev": "יירוט טיל שיוט מעל ריאד ונפילת שברי יירוט",
    "score": 0.633
   },
   "YEMEN-12280751-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעה קטלנית בשוק מפרק שרעב במחוז תעז",
    "score": 1.0
   },
   "YEMEN-12280751-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעת טיל בתחנת כוח בעיר ג'דה",
    "score": 1.0
   },
   "YEMEN-12280751-04": {
    "kind": "possible",
    "prev": "פעולת הקואליציה נגד ארבע ספינות בנמל ראס עיסא",
    "score": 0.633
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-28T0718__iran-202612280718.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-28T07:18:49+00:00",
   "window": {
    "from": "2026-12-27T07:18:49+00:00",
    "to": "2026-12-28T07:18:49+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "iran-202612280718"
   },
   "summary": "הזירה המרכזית כוללת מתחים צבאיים ולחימה עקיפה וישירה בין ישראל, ארה\"ב ובעלות בריתן לבין איראן ושלוחותיה, ובראשן חיזבאללה. בעוד ישראל ממשיכה בפעולות סיכול ממוקד וחיסול בכירים בלבנון, ארה\"ב מנסה לקדם מגעים דיפלומטיים ישירים מול איראן שטרם נענו. במקביל, נרשמות תקריות ימיות במיצר הורמוז ופעילות צבאית גוברת.",
   "fronts": [
    {
     "name": "חזית ישראל-לבנון (חיזבאללה)",
     "status": "פעילה, כולל חיסול בכירים והצהרות על תגובה אפשרית"
    },
    {
     "name": "החזית הימית במפרץ ובמיצר הורמוז",
     "status": "מתיחות גבוהה ותקריות ימיות"
    },
    {
     "name": "החזית הדיפלומטית והגרעינית איראן-ארה\"ב",
     "status": "קיפאון עם יוזמות הידברות ללא מענה"
    }
   ],
   "events": [
    {
     "id": "IRAN-12280718-01",
     "title": "פגיעת מוקשים ימיים במכליות נפט מזרחי ממיצר הורמוז",
     "summary": "חיל הים האיראני הודיע כי שלוש מכליות נפט עלו באש לאחר שפגעו במוקשים ימיים ממזרח למיצר הורמוז.",
     "axis": "איראן מול ארה\"ב והמפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T06:50:13+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T06:50:13+00:00",
     "last_update_at": "2026-12-28T06:50:13+00:00",
     "what_is_not_verified": "האם המוקשים הונחו במכוון ועל ידי מי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_830fcff5e3c1923b",
       "url": "https://en.irna.ir/news/86361166/Three-oil-tankers-catch-fire-after-striking-naval-mines-east",
       "published_at": "2026-12-28T06:50:13+00:00"
      }
     ],
     "places": [
      {
       "name": "מיצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12280718-02",
     "title": "פגיעת קליע בלתי מזוהה במכלית נפט מול חופי עומאן",
     "summary": "מרכז סחר הימי הבריטי דיווח שמכלית נפגעה מקליע לא ידוע צפון-מזרחי לח'סב בעומאן, הצוות בטוח.",
     "axis": "איראן מול ארה\"ב והמפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T22:10:02+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T22:10:02+00:00",
     "last_update_at": "2026-12-27T22:10:02+00:00",
     "what_is_not_verified": "זהות היורה וסוג הקליע.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_ea222865326b9d58",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/tanker-struck-unknown-projectile-omans-khasab-ukmto-says",
       "published_at": "2026-12-27T22:10:02+00:00"
      }
     ],
     "places": [
      {
       "name": "ח'סב, עומאן",
       "lat": 26.1841,
       "lon": 56.247
      }
     ]
    },
    {
     "id": "IRAN-12280718-03",
     "title": "חיסול מפקד חיזבאללה בלבנון",
     "summary": "ישראל ביצעה תקיפה האווירית בה חוסל רמטכ\"ל חיזבאללה בילאל אבו עיסא באזור הר לבנון מדרום לביירות.",
     "axis": "ישראל מול שלוחk איראן (חיזבאללה)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T05:40:00+00:00",
     "last_update_at": "2026-12-28T00:00:00+00:00",
     "what_is_not_verified": "לא מאומתות כל השלכות התגובה האזוריות.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_5c01d80358bc8031",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/28/iran-war-live-tehran-to-boost-defence-spending-claims-to-down-us-drone?traffic_source=rss",
       "published_at": "2026-12-28T00:00:00+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_5c01d80358bc8031",
       "url": "https://www.france24.com/en/hezbollah-commander-killed-near-beirut",
       "published_at": "2026-12-27T13:36:18+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_12c8e34bf86d242a",
       "url": "https://www.france24.com/en/hezbollah-confirms-death-of-chief-of-staff-in-israeli-strike",
       "published_at": "2026-12-27T09:31:58+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_d85c0dc486431f21",
       "url": "https://www.theguardian.com/world/2026/dec/26/israel-hits-military-target-near-beirut-in-worst-breach-of-june-ceasefire",
       "published_at": "2026-12-27T05:40:00+00:00"
      }
     ],
     "places": [
      {
       "name": "הר לבנון, לבנון",
       "lat": 34.29,
       "lon": 36.092
      }
     ]
    },
    {
     "id": "IRAN-12280718-04",
     "title": "פניית ממשל ארה\"ב לשיחות ישירות עם איראן",
     "summary": "סגן נשיא ארה\"ב ושר האוצר שלחו מסדר עם מספר וואטסאפ הקורא לשיחות ישירות, ואיראן טרם השיבה.",
     "axis": "איראן מול ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T18:37:30+00:00",
     "last_update_at": "2026-12-27T22:13:22+00:00",
     "what_is_not_verified": "התגובה הרשמית של איראן לפנייה (יש דיווחים סותרים או התעלמות).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_reuters_axios",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-asked-iran-direct-talks-says-senior-iranian-official",
       "published_at": "2026-12-27T22:13:22+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_reuters_axios",
       "url": "https://www.al-monitor.com/originals/2026/12/us-asked-iran-direct-talks-says-senior-iranian-official",
       "published_at": "2026-12-27T20:46:26+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_reuters_axios",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22153760",
       "published_at": "2026-12-27T19:00:34+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_reuters_axios",
       "url": "https://www.ynet.co.il/news/article/s1opscc117g",
       "published_at": "2026-12-27T18:37:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12280718-05",
     "title": "הכרזת תקציב הביטחון החדש של איראן",
     "summary": "נשיא איראן הציג פרלמנט תקציב המקצה כמעט 13% לחיזוק היכולות הצבאיות נוכח העימות עם ארה\"ב.",
     "axis": "איראן מול ארה\"ב",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-27T12:46:33+00:00",
     "last_update_at": "2026-12-27T12:46:33+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_44860c3b74b413e8",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-prioritises-military-spending-war-squeezes-finances",
       "published_at": "2026-12-27T12:46:33+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "האם איראן השיבה באופן רשמי להצעת השיחות היירות של ממשל ארה\"ב",
    "האם המוקשים הימיים ליד הורמוז הונחו על ידי איראן או גורם עוין אחר",
    "האם התקיפה בעומאן בוצעה על ידי שליח איראני כלשהו"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "להגדיל את תקציב ההגנה בכמעט 13%",
      "לא לחדש משא ומתן עם וושינגטון או להסיר הגבלות עד קיום 7 תנאים מוקדמים"
     ],
     "inferred": [
      "ניסיון לעקוף את המצור הימי האמריקאי על ידי מכירת נפט מקומית",
      "תמיכה בשלוחים האזוריים תוך הימנעות מהיגררות למלחמה כוללת ישירה"
     ],
     "forecast": [
      "המשך הסנקציות והלחץ הכלכלי על איראן",
      "שמירה על מצב של 'לא מלחמה ולא שלום'"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "קיום ערוץ דיפלומטי ישיר מול טהרן כדי למנוע הסלמה",
      "שמירה על סנקציות ומצור ימי על ייצוא הנפט האיראני"
     ],
     "inferred": [
      "רצון לבדוק אפשרות לפתרון דיפלומטי ללא מלחמה כוללת",
      "תמיכה פעילה בישראל מול שלוחk איראן"
     ],
     "forecast": [
      "המשך הלחץ המשולב (סנקציות ודיפלומטיה מותנית)",
      "היערכות לתרחישים צבאיים במפרץ"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "סיכול איומים ופגיעה במפקדי חיזבאללה בלבנון",
      "מניעת התבססות איראנית ושלוחותיה בגבולות"
     ],
     "inferred": [
      "ניצול חולשת חיזבאללה לחיסול מפקדים בכירים",
      "תיאום הדוק עם ארה\"ב במערכה מול הציר האיראני"
     ],
     "forecast": [
      "המשך מבצעים ממוקדים בלבנון",
      "כוננות גבוהה לתגובת נגד מצד חיזבאללה או איראן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/28/iran-war-live-tehran-to-boost-defence-spending-claims-to-down-us-drone?traffic_source=rss",
     "accessed_at": "2026-12-28T07:18:49+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iran-prioritises-military-spending-war-squeezes-finances",
     "accessed_at": "2026-12-28T07:18:49+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/hezbollah-confirms-death-of-chief-of-staff-in-israeli-strike",
     "accessed_at": "2026-12-28T07:18:49+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/26/israel-hits-military-target-near-beirut-in-worst-breach-of-june-ceasefire",
     "accessed_at": "2026-12-28T07:18:49+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86361166/Three-oil-tankers-catch-fire-after-striking-naval-mines-east",
     "accessed_at": "2026-12-28T07:18:49+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22153760",
     "accessed_at": "2026-12-28T07:18:49+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-asked-iran-direct-talks-says-senior-iranian-official",
     "accessed_at": "2026-12-28T07:18:49+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s1opscc117g",
     "accessed_at": "2026-12-28T07:18:49+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-27T17:04:38+00:00",
  "changes": {
   "IRAN-12280718-01": {
    "kind": "possible",
    "prev": "פגיעות בכלי שיט ומוקשים ימיים ממזרח למצר הורמוז",
    "score": 0.467
   },
   "IRAN-12280718-02": {
    "kind": "new"
   },
   "IRAN-12280718-03": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "סיכול ממוקד נגד רמטכ\"ל חזבאללה בילאל אבו עיסא בלבנון",
    "score": 1.0
   },
   "IRAN-12280718-04": {
    "kind": "new"
   },
   "IRAN-12280718-05": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "הצגת תקציב הביטחון באיראן בצל עימות ישיר עם ארצות הברית",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-28T0738__ukraine-202612280738.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-28T07:38:05+00:00",
   "window": {
    "from": "2026-12-27T07:38:05+00:00",
    "to": "2026-12-28T07:38:05+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612280738"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה מאופיינת בהסלמה הדדית בתקיפות ארוכות טווח על תשתיות ומטרות צבאיות בעורף שתי המדינות. צבא רוסיה מפעיל גלי כטב\"מים וטילים מסיביים נגד ערים ותשתיות אוקראיניות, תוך זליגת חימושים למרחב האווירי של מדינות שכנות במזרח אירופה. במקביל, אוקראינה הרחיבה את יכולת התקיפה בעומק רוסיה באמצעות ייצור עצמאי של טילים בליסטיים וכטב\"מים, בעוד בזירה הדיפלומטית נמשכת מחלוקת באירופה סביב המשך מימון המלחמה.",
   "fronts": [
    {
     "name": "חזית האוויר ועומק אוקראינה",
     "status": "מתקפות כטב\"מים וטילים רוסיות אינטנסיביות על קייב, מיקולאייב, זפוריז'יה וקובל"
    },
    {
     "name": "חזית עומק רוסיה",
     "status": "פגיעות אוקראיניות במפעלי תעשייה ביטחונית ובמתקנים בבריאנסק, סמולנסק ורוסטוב"
    },
    {
     "name": "המרחב האווירי של מזרח נאט\"ו ומולדובה",
     "status": "חדירות של כטב\"מים וטילי שיוט לפולין, מולדובה ופינלנד המעלות את המתיחות הביטחונית"
    },
    {
     "name": "חזית הקרקע בדרום ובמזרח (זפוריז'יה ודונצק)",
     "status": "לחימה מקומית, חילופי אש, שימוש ברחפנים לפינוי נפגעים והפגזות ארטילריות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12280738-01",
     "title": "מתקפת כטב\"מים רוסית נרחבת על אוקראינה ופגיעות בקייב ובאזורים נוספים",
     "summary": "צבא רוסיה שיגר 197 כטב\"מים מדגמים שונים אל שטח אוקראינה. מערכות ההגנה האווירית יירטו 165 מהם, אך נרשמו פגיעות ב-15 מוקדים, כולל שריפות ונזק למבנים ברובע דניפרו שבקייב.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T05:02:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T05:02:00+00:00",
     "last_update_at": "2026-12-28T07:18:00+00:00",
     "what_is_not_verified": "היקף הנזקים המלא באתרים שנפגעו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199465-ukraine-shoots-down-165-russian-drones-in-overnight-attack.html",
       "published_at": "2026-12-28T07:18:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069685/",
       "published_at": "2026-12-28T06:21:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-drones-attack-kyiv-setting-fires-during-waves-of-air-raid-alerts/",
       "published_at": "2026-12-28T06:06:52+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199446-drone-attack-damages-buildings-in-kyivs-dnipro-district.html",
       "published_at": "2026-12-28T05:02:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12280738-02",
     "title": "מתקפת כטב\"מים אוקראינית על מחוז רוסטוב שברוסיה",
     "summary": "כוחות אוקראינה שיגרו מתקפת כטב\"מים נרחבת על מחוז רוסטוב ועל רוסטוב על הדון, שבעקבותיה נפצעו שישה אזרחים, מתוכם חמישה פונו לאשפוז, וכ-20 כטב\"מים יורטו במחוז.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T06:40:06+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T06:40:06+00:00",
     "last_update_at": "2026-12-28T07:33:17+00:00",
     "what_is_not_verified": "המספר המדויק של כטב\"מים שפגעו מול אלו שיורטו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2241889",
       "published_at": "2026-12-28T07:33:17+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2241849",
       "published_at": "2026-12-28T06:40:06+00:00"
      }
     ],
     "places": [
      {
       "name": "רוסטוב על הדון, רוסיה",
       "lat": 47.261,
       "lon": 39.7249
      }
     ]
    },
    {
     "id": "UKRAINE-12280738-03",
     "title": "תקיפת מפעל תעופה בסמולנסק שברוסיה בטילים אוקראיניים",
     "summary": "שריפה נרחבת פרצה במפעל לייצור מטוסים וטילים בסמולנסק בעקבות פגיעת טיל בליסטי אוקראיני, לפי ערוצי ניטור ומקורות מקומיים.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T21:54:32+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T21:54:32+00:00",
     "last_update_at": "2026-12-28T00:00:23+00:00",
     "what_is_not_verified": "היקף הנזק המדויק למפעל וסוג הטיל שפגע",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukrainian-missiles-reportedly-strike-russian-aerospace-plant-in-smolensk/",
       "published_at": "2026-12-28T00:00:23+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069660/",
       "published_at": "2026-12-27T22:18:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50790",
       "published_at": "2026-12-27T21:54:32+00:00"
      }
     ],
     "places": [
      {
       "name": "סמולנסק, רוסיה",
       "lat": 54.7814,
       "lon": 32.0461
      }
     ]
    },
    {
     "id": "UKRAINE-12280738-04",
     "title": "תקיפה אוקראינית על מפעל אלקטרוניקה צבאית במחוז בריאנסק",
     "summary": "נשיא אוקראינה אישר כי כוחותיו פגעו במפעל אלקטרודטאל במחוז בריאנסק תוך שימוש בלעדי בטילים מתוצרת אוקראינית, בהם טילי שיוט וטילים בליסטיים מדגם סאפסאן.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T13:33:57+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T13:33:57+00:00",
     "last_update_at": "2026-12-28T02:12:43+00:00",
     "what_is_not_verified": "מספר הטילים המדויק שפגעו והנזק שנגרם לכל מתקן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/28/ukraine-war-briefing-strike-russia-ukrainian-made-missiles",
       "published_at": "2026-12-28T02:12:43+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cx2447z85m8do?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-27T23:05:52+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50776",
       "published_at": "2026-12-27T13:33:57+00:00"
      }
     ],
     "places": [
      {
       "name": "קראצ'ב, מחוז בריאנסק, רוסיה",
       "lat": 53.1222,
       "lon": 34.9826
      }
     ]
    },
    {
     "id": "UKRAINE-12280738-05",
     "title": "תקיפות רוסיות קטלניות על מטרות אזרחיות ותשתיות בזפוריז'יה, מיקולאייב וווהלין",
     "summary": "תקיפות רוסיות גבו חיי אדם: שלושה הרוגים בזפוריז'יה כתוצאה מפגיעה ברובע מגורים, שתי נשים נהרגו במתקפת כטב\"מים במיקולאייב, ואדם אחד נהרג במחוז ווהלין הסמוך לגבול פולין.",
     "axis": "דרום ומערב אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T20:08:10+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T20:08:10+00:00",
     "last_update_at": "2026-12-28T06:06:00+00:00",
     "what_is_not_verified": "מספר הלכודים תחת ההריסות בזפוריז'יה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199454-death-toll-from-russian-strike-on-zaporizhzhia-rises-to-three.html",
       "published_at": "2026-12-28T06:06:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199447-russian-strike-on-zaporizhzhia-house-kills-woman-people-may-be-trapped-under-rubble.html",
       "published_at": "2026-12-28T05:36:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069658/",
       "published_at": "2026-12-27T21:28:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-attacks-volyn-oblast-in-western-ukraine-killing-1-injuring-1/",
       "published_at": "2026-12-27T20:08:10+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      },
      {
       "name": "מיקולאייב, אוקראינה",
       "lat": 46.9759,
       "lon": 31.994
      },
      {
       "name": "קובל, אוקראינה",
       "lat": 51.2121,
       "lon": 24.7089
      }
     ]
    },
    {
     "id": "UKRAINE-12280738-06",
     "title": "זליגת חימושים וחדירת כטב\"מים וטילים רוסיים למרחב האווירי של מדינות אירופה",
     "summary": "כטב\"ם סילוני רוסי התרסק במחוז לובלין שבפולין, כטב\"מים חדרו למרחב האווירי של מולדובה, ופינלנד אישרה כי יירטה טיל שיוט רוסי מדגם חא-101 בשטחה.",
     "axis": "גבולות מזרח אירופה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T21:22:06+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T21:22:06+00:00",
     "last_update_at": "2026-12-28T06:12:00+00:00",
     "what_is_not_verified": "סוג חומר הנפץ וכמותו בטיל שיורט בפינלנד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069684/",
       "published_at": "2026-12-28T06:12:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/28/ukraine-war-briefing-strike-russia-ukrainian-made-missiles",
       "published_at": "2026-12-28T02:12:43+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/finland-confirms-russian-kh-101-cruise-missile-violated-national-airspace/",
       "published_at": "2026-12-27T21:22:06+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12280738-07",
     "title": "ראש ממשלת סלובקיה מתנגד להלוואות אירופיות לאוקראינה ומבקר את התלות בארצות הברית",
     "summary": "רוברט פיצו הודיע כי סלובקיה לא תשתתף במתן הלוואות או מענקים כספיים למימון המלחמה באוקראינה, והביע נכונות לסיוע הומניטרי ישיר בלבד, כגון גנרטורים וגז.",
     "axis": "זירה מדינית וסיוע בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T06:46:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T06:46:00+00:00",
     "last_update_at": "2026-12-28T06:46:00+00:00",
     "what_is_not_verified": "הדיווחים על כוונתו של פיצו לבקר במוסקבה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069686/",
       "published_at": "2026-12-28T06:46:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12280738-08",
     "title": "התחייבות בריטית לקדם העברת נכסים רוסיים מוקפאים לטובת אוקראינה",
     "summary": "ראש ממשלת בריטניה הצהיר כי יפעל בנחישות מול מנהיגי אירופה להעברת כ-223 מיליארד לירות שטרלינג מנכסי רוסיה המוקפאים לידי קייב לחיזוק מאמץ המלחמה.",
     "axis": "זירה מדינית וסיוע בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T12:44:01+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T12:44:01+00:00",
     "last_update_at": "2026-12-27T12:44:01+00:00",
     "what_is_not_verified": "ההיתכנות החוקית והמעשית להפשרת הנכסים בטווח הזמן המוצהר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/27/andy-burnham-raise-efforts-to-hand-frozen-russian-assets-to-kyiv",
       "published_at": "2026-12-27T12:44:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12280738-09",
     "title": "שר החוץ של רוסיה: הפעילות הצבאית תימשך עד להשגת הסכמים",
     "summary": "סרגיי לברוב טען בראיון כי מדינות המערב מעוניינות בהכשלת המשא ומתן, והבהיר כי צבא רוסיה ימשיך בפעולות הלחימה בשטח עד אשר יושגו הסכמות מדיניות.",
     "axis": "זירה מדינית ומשא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T06:20:10+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T06:20:10+00:00",
     "last_update_at": "2026-12-28T06:20:10+00:00",
     "what_is_not_verified": "נכונות המערב להכשיל שיחות באופן מכוון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2241843",
       "published_at": "2026-12-28T06:20:10+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת רוסיה על פגיעה בספינות קרב אוקראיניות ובגשרים צבאיים במחוז חרקוב",
    "מספר האבדות הכולל של הצבא הרוסי המדווח על ידי המטה הכללי של אוקראינה",
    "טענות על היקף נפגעים של 6,100 חיילים אוקראינים בשבוע באזור כוח המרכז הרוסי",
    "הדיווחים על כוונת ראש ממשלת סלובקיה לבקר במוסקבה",
    "דיווחים על תקיפה אוקראינית במוצב צבאי בעיר סוצ'י"
   ],
   "map": {
    "confidence": "high",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "אירו/דולר",
     "value": 1.0695,
     "unit": "USD",
     "change_pct": 0.16,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "הכנסת טילים בליסטיים מתוצרת מקומית לשימוש מבצעי מלא",
      "יירוט מתקפות אוויריות רוסיות והגנה על התשתיות והאוכלוסייה",
      "גיוס סיוע כלכלי בינלאומי והפשרת נכסים רוסיים מוקפאים"
     ],
     "inferred": [
      "פגיעה שיטתית בתעשייה הביטחונית הרוסית בעומק כדי לשבש ייצור חימושים",
      "הגברת הלחץ על בעלות הברית באירופה לנוכח זליגת האיום הרוסי למרחבן"
     ],
     "forecast": [
      "המשך שיגורי טילים בליסטיים אוקראיניים לעבר מטרות אסטרטגיות ברוסיה",
      "החרפת התלות באספקת מערכות הגנה אווירית מערביות מול גלי הכטב\"מים"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך הפעולות הצבאיות בשטח עד להשגת הסכמות מדיניות",
      "פגיעה בתשתיות אנרגיה, תחבורה ונמלים המשמשות את צבא אוקראינה"
     ],
     "inferred": [
      "התשת מערך ההגנה האווירית האוקראיני באמצעות שימוש נרחב בכטב\"מים מדגמים שונים",
      "הפעלת לחץ והרתעה על מדינות אירופה דרך פרובוקציות וזליגות אוויריות"
     ],
     "forecast": [
      "המשך תקיפות מרוכזות נגד מערכות אנרגיה בחודשי החורף",
      "התגברות החיכוך המתוח מול מדינות גבול נאט\"ו עקב חדירות חוזרות של כלי טיס"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cx2447z85m8do?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-28T07:38:05+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/27/andy-burnham-raise-efforts-to-hand-frozen-russian-assets-to-kyiv",
     "accessed_at": "2026-12-28T07:38:05+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/finland-confirms-russian-kh-101-cruise-missile-violated-national-airspace/",
     "accessed_at": "2026-12-28T07:38:05+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/28/8069686/",
     "accessed_at": "2026-12-28T07:38:05+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2241843",
     "accessed_at": "2026-12-28T07:38:05+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50776",
     "accessed_at": "2026-12-28T07:38:05+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4199447-russian-strike-on-zaporizhzhia-house-kills-woman-people-may-be-trapped-under-rubble.html",
     "accessed_at": "2026-12-28T07:38:05+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-27T17:09:06+00:00",
  "changes": {
   "UKRAINE-12280738-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפת כטב\"מים רוסית נרחבת על קרמנצ'וק",
    "score": 0.65
   },
   "UKRAINE-12280738-02": {
    "kind": "possible",
    "prev": "פגיעות במבנים ומוסדות חינוך במחוז בריאנסק ממתקפת טילים",
    "score": 0.467
   },
   "UKRAINE-12280738-03": {
    "kind": "possible",
    "prev": "תקיפות כטב\"מים אוקראיניים במחוזות קורסק ובלגורוד ברוסיה",
    "score": 0.467
   },
   "UKRAINE-12280738-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפה אוקראינית בטילים מתוצרת מקומית על מפעל רכיבי טילים בבריאנסק",
    "score": 1.0
   },
   "UKRAINE-12280738-05": {
    "kind": "possible",
    "prev": "פגיעה בתשתיות ואזרחים באזור זפורוז'יה",
    "score": 0.633
   },
   "UKRAINE-12280738-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "חדירת כטב\"מים רוסיים למרחב האווירי של פולין ומולדובה",
    "score": 0.65
   },
   "UKRAINE-12280738-07": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "סירוב סלובקיה להשתתף בהלוואות האיחוד האירופי לאוקראינה",
    "score": 0.65
   },
   "UKRAINE-12280738-08": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "קידום החרמת נכסים רוסיים מוקפאים בבריטניה ואירופה",
    "score": 1.0
   },
   "UKRAINE-12280738-09": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-28T0752__north-202612280752.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-28T07:52:28+00:00",
   "window": {
    "from": "2026-12-27T07:52:28+00:00",
    "to": "2026-12-28T07:52:28+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612280752"
   },
   "summary": "הזירה הצפונית מתאפיינת בהסלמה משמעותית הכוללת את חיסולו של רמטכ\"ל חיזבאללה בידי ישראל ותקיפות עמוקות בלבנון ובבקעת הלבנון. במקביל, נרשמים חיכוך ביטחוני ואירועי ירי בגבול סוריה, לצד מתיחות פנימית בלבנון סביב ניסיונות פירוק נשק ופעילות ארגונית של חיזבאללה.",
   "fronts": [
    {
     "name": "החזית הלבנונית",
     "status": "פעילה והסלמה"
    },
    {
     "name": "החזית הסורית",
     "status": "מתוחה עם חיכוך נקודתי"
    }
   ],
   "events": [
    {
     "id": "NORTH-12280752-01",
     "title": "חיסול רמטכ\"ל חיזבאללה בלאל אבו עיסא",
     "summary": "צה\"ל תקף והרג את רמטכ\"ל חיזבאללה בלאל אבו עיסא בהר הלבנון.",
     "axis": "ישראל - חיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T07:16:09+00:00",
     "last_update_at": "2026-12-27T18:47:22+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "fh_5c01d80358bc8031",
       "url": "https://t.me/idf_telegram/25913",
       "published_at": "2026-12-27T07:16:09+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_5c01d80358bc8031",
       "url": "https://www.france24.com/en/hezbollah-commander-killed-near-beirut",
       "published_at": "2026-12-27T13:36:18+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_c56405d4280569a2",
       "url": "https://english.almanar.com.lb/article/168567/",
       "published_at": "2026-12-27T18:47:22+00:00"
      }
     ],
     "places": [
      {
       "name": "הר הלבנון, לבנון",
       "lat": 34.29,
       "lon": 36.092
      }
     ]
    },
    {
     "id": "NORTH-12280752-02",
     "title": "תקיפות אוויריות של צה\"ל במזרח לבנון",
     "summary": "חיל האוויר הישראלי תקף מבנים ואתרים בבקעת הלבנון, בהם בכפר נבי שית.",
     "axis": "ישראל - חיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T12:36:27+00:00",
     "last_update_at": "2026-12-28T07:12:14+00:00",
     "what_is_not_verified": "מטרות מדויקות של כל מבנה שהותקף",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_f48b8418b0140f1f",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/28/israeli-air-strike-interrupts-live-report-in-eastern-lebanon?traffic_source=rss",
       "published_at": "2026-12-28T07:12:14+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "fh_f48b8418b0140f1f",
       "url": "https://t.me/idf_telegram/25915",
       "published_at": "2026-12-27T12:36:27+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_f48b8418b0140f1f",
       "url": "https://www.theguardian.com/world/2026/dec/27/israel-escalates-military-action-in-lebanon-with-airstrikes-aimed-at-hezbollah",
       "published_at": "2026-12-27T18:18:58+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12280752-03",
     "title": "ירי לעבר מוצב צה\"ל בגבול סוריה ותגובה ישראלית",
     "summary": "בוצע ירי לעבר מוצב צה\"ל באזור החיץ בדרום סוריה, וצה\"ל הגיב בארטילריה ובתקיפה מהאוויר שבה חוסל חמוש.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-27T09:48:44+00:00",
     "last_update_at": "2026-12-28T06:17:31+00:00",
     "what_is_not_verified": "זהותו ושיוכו הארגוני של החמוש",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/southern-syria-gunfire-directed-at-an-idf-outpost-in-the-buffer-zone-december-27-2026/",
       "published_at": "2026-12-27T09:48:44+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/syv8byjfqe",
       "published_at": "2026-12-28T06:17:31+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12280752-04",
     "title": "פיצוצים בדאחייה של ביירות שהתבררו כתאונה במפעל",
     "summary": "נשמעו פיצוצים בדאחייה בביירות שעוררו חשש לתקיפה, אך בהמשך התברר כי מדובר בתגובה כימית במפעל נעליים ללא נפגעים.",
     "axis": "לבנון פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T00:18:12+00:00",
     "last_update_at": "2026-12-28T06:21:24+00:00",
     "what_is_not_verified": "הטענות הראשוניות על תקיפה ישראלית שהוכחשו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136009",
       "published_at": "2026-12-28T06:21:24+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/3-powerful-explosions-rock-beirut-s-southern-suburbs/4172827",
       "published_at": "2026-12-28T00:18:12+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    }
   ],
   "not_verified": [
    "טענות ראשוניות בתקשורת הלבנונית על כך שהפיצוצים בדאחייה נבעו מתקיפות ישראליות או ממכוניות תופת",
    "זהותו המדויקת ושיוכו הארגוני של החמוש שחוסל בדרום סוריה",
    "מטרתם המדויקת של חלק מהמבנים שהותקפו בנבי שית"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "פגיעה בתשתיות טרור וסיכול בכירי ארגונים",
      "שמירה על ביטחון בגבול הצפון ובאזור החיץ"
     ],
     "inferred": [
      "שחיקת היכולות הצבאיות של חיזבאללה ועצירת תהליכי התעצמותו",
      "אכיפת הרתעה בעומק לבנון ובסוריה"
     ],
     "forecast": [
      "המשך מבצעים ממוקדים נגד תשתיות חיזבאללה",
      "שמירה על כוננות גבוהה מפני ניסיונות תגובה"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך פעילות והתנגדות למאמצי הממשלה לפרק את נשק הארגון",
      "המשך מחאה נגד החלטות ממשלתיות נגדו"
     ],
     "inferred": [
      "שיקום יכולות צבאיות חרף מכות קשות וחיסול בכירים",
      "הימנעות לפי שעה מתגובה רחבה שתגרור מלחמה כוללת"
     ],
     "forecast": [
      "קיום פעולות תגובה מדודות או סמליות",
      "המשך לחץ פוליטי ואזרחי פנים-לבנוני"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/28/israeli-air-strike-interrupts-live-report-in-eastern-lebanon?traffic_source=rss",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/southern-syria-gunfire-directed-at-an-idf-outpost-in-the-buffer-zone-december-27-2026/",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/168567/",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/3-powerful-explosions-rock-beirut-s-southern-suburbs/4172827",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/hezbollah-commander-killed-near-beirut",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/27/israel-escalates-military-action-in-lebanon-with-airstrikes-aimed-at-hezbollah",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136009",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25915",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/syv8byjfqe",
     "accessed_at": "2026-12-28T07:52:28+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-27T17:16:39+00:00",
  "changes": {
   "NORTH-12280752-01": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "סיכול ממוקד של רמטכ\"ל חיזבאללה מדרום לביירות",
    "score": 1.0
   },
   "NORTH-12280752-02": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "גל תקיפות ישראליות בבקעת הלבנון והוצאת התרעת פינוי",
    "score": 1.0
   },
   "NORTH-12280752-03": {
    "kind": "possible",
    "prev": "ירי ארטילרי ישראלי ופגיעה בתשתיות מים וחשמל בדרום סוריה",
    "score": 0.467
   },
   "NORTH-12280752-04": {
    "kind": "new"
   }
  }
 }
};

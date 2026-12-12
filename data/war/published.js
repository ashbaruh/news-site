/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-12T1509__yemen-202612121509.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-12T15:09:21+00:00",
   "window": {
    "from": "2026-12-11T15:09:21+00:00",
    "to": "2026-12-12T15:09:21+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612121509"
   },
   "summary": "הלחימה בין הממשלה המוכרת בתימן והקואליציה בהובלת סעודיה לבין החות'ים חזרה להסלמה רחבה הכוללת חילופי מהלומות אוויריות וקרבות קרקעיים. החות'ים פועלים בשיגורי טילים וכטב\"מים לעבר מרכזים עירוניים ותשתיות בסעודיה, וכן תוקפים מטרות ממשלתיות בעדן. במקביל, הקואליציה תוקפת מטרות בצנעא, בסעדה ובחודיידה, לצד התגברות הקרבות והמצור סביב העיר תעז.",
   "fronts": [
    {
     "name": "חזית סעודיה והחות'ים",
     "status": "חילופי אש שכוללים שיגור טילים וכטב\"מים לעבר ריאד ומערב סעודיה, מול תקיפות אוויריות אינטנסיביות של הקואליציה בצנעא, סעדה וחודיידה."
    },
    {
     "name": "חזית תעז",
     "status": "קרבות קרקעיים בין כוחות הממשלה לחות'ים, תקיפות אוויריות והידוק מצור שנמשך עשרות ימים."
    },
    {
     "name": "חזית עדן ודרום תימן",
     "status": "פגיעות בכוחות ביטחון ממשלתיים בעדן באמצעות כטב\"מים מתאבדים ברקע סיכול הברחות נשק בים."
    }
   ],
   "events": [
    {
     "id": "YEMEN-12121509-01",
     "title": "תקיפה אווירית של הקואליציה על מתקן כליאה בסעדה",
     "summary": "מתקן כליאה של שירותי הביטחון והמודיעין בסעדה הותקף מהאוויר, ועל פי דיווחי החות'ים נהרגו במקום 55 בני אדם ועשרות נוספים נפצעו.",
     "axis": "תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T17:09:44+00:00",
     "last_update_at": "2026-12-12T15:01:57+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק מבוסס על טענות החות'ים בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/houthis-say-55-killed-in-prison-strike",
       "published_at": "2026-12-12T15:01:57+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-55-killed-prison-strike-yemen",
       "published_at": "2026-12-12T14:35:41+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-issue-evacuation-warnings-after-saudi-strikes-yemen",
       "published_at": "2026-12-11T17:09:44+00:00"
      }
     ],
     "places": [
      {
       "name": "סעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    },
    {
     "id": "YEMEN-12121509-02",
     "title": "מתקפת כטב\"מים על מפקדת משמר החופים בעדן",
     "summary": "החות'ים תקפו באמצעות שלושה כלי טיס בלתי מאוישים מתאבדים את מטה משמר החופים במחוז א-תוואחי בעדן, יומיים לאחר יירוט ספינה שחשודה בהברחת נשק.",
     "axis": "תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T12:27:48+00:00",
     "last_update_at": "2026-12-12T14:24:27+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק אינו אחיד בין הדיווחים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_ea1f9cdcb4e97578",
       "url": "https://www.sabanew.net/viewstory/157589",
       "published_at": "2026-12-12T14:24:27+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_009935f3955b4a45",
       "url": "https://www.sabanew.net/viewstory/157587",
       "published_at": "2026-12-12T13:55:28+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_ea1f9cdcb4e97578",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/three-explosions-reported-yemens-aden-fighting-houthis-escalates",
       "published_at": "2026-12-12T13:04:13+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_670ccfe9628cb066",
       "url": "https://www.sabanew.net/viewstory/157581",
       "published_at": "2026-12-12T12:27:48+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    },
    {
     "id": "YEMEN-12121509-03",
     "title": "יירוט טילים וכטב\"מים ששוגרו לעבר ריאד ומערב סעודיה",
     "summary": "כוחות ההגנה האווירית של הקואליציה בהובלת סעודיה יירטו טילים בליסטיים וכלי טיס בלתי מאוישים ששוגרו על ידי החות'ים לעבר הבירה ריאד ואזור מערב סעודיה.",
     "axis": "סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T17:09:44+00:00",
     "last_update_at": "2026-12-12T14:35:41+00:00",
     "what_is_not_verified": "המספר המדויק של הטילים והמל\"טים שיורטו משתנה בין הודעות שונות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_f06eef2e615dd4eb",
       "url": "https://www.newarab.com/news/houthis-say-55-killed-prison-strike-yemen",
       "published_at": "2026-12-12T14:35:41+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_f06eef2e615dd4eb",
       "url": "https://www.newarab.com/news/explosion-heard-sanaa-houthis-report-saudi-strike",
       "published_at": "2026-12-12T08:31:56+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_f06eef2e615dd4eb",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-179",
       "published_at": "2026-12-12T07:54:59+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_f06eef2e615dd4eb",
       "url": "https://www.sabanew.net/viewstory/157558",
       "published_at": "2026-12-12T04:59:32+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_f06eef2e615dd4eb",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-led-coalition-intercepts-two-houthi-missiles-drones-fired-riyadh",
       "published_at": "2026-12-12T00:30:24+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_c3c182fdf80c7114",
       "url": "https://www.sabanew.net/viewstory/157556",
       "published_at": "2026-12-11T22:09:41+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_f06eef2e615dd4eb",
       "url": "https://www.newarab.com/news/houthis-issue-evacuation-warnings-after-saudi-strikes-yemen",
       "published_at": "2026-12-11T17:09:44+00:00"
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
     "id": "YEMEN-12121509-04",
     "title": "תקיפות אוויריות בצנעא ובמחוזות נוספים",
     "summary": "הקואליציה ביצעה תקיפות מהאוויר באזור צנעא, לרבות בשכונת ארטל ובמנאח'ה, וכן דווח על פגיעה במשחטת עופות שבה נהרג אדם אחד.",
     "axis": "תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T08:31:56+00:00",
     "last_update_at": "2026-12-12T14:35:41+00:00",
     "what_is_not_verified": "מספרי ההרוגים מבוססים על גורמים מקומיים ורשת אל-מסירה החות'ית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-55-killed-prison-strike-yemen",
       "published_at": "2026-12-12T14:35:41+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/11-people-killed-air-strikes-sanaas-artel-neighbourhood-houthis-say",
       "published_at": "2026-12-12T14:03:52+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/explosion-heard-sanaa-houthis-report-saudi-strike",
       "published_at": "2026-12-12T08:31:56+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12121509-05",
     "title": "הסלמה צבאית וקרבות במחוז תעז",
     "summary": "כוחות ממשלת תימן בלמו ניסיונות התקדמות של החות'ים בחזיתות שונות בתעז, ביצעו גיחות אוויריות על התכנסויות של הארגון, ודיווחו על פגיעות באזרחים ובתי מגורים בעקבות הפגזות.",
     "axis": "תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T18:54:05+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T18:54:05+00:00",
     "last_update_at": "2026-12-12T13:00:41+00:00",
     "what_is_not_verified": "היקף הנפגעים האזרחיים וההפגזות נמסר מטעם צד אחד בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_645bd12dd43f3079",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-children-wounded-fighting-between-yemeni-government-forces-and",
       "published_at": "2026-12-12T13:00:41+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_645bd12dd43f3079",
       "url": "https://www.sabanew.net/viewstory/157572",
       "published_at": "2026-12-12T09:30:57+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_645bd12dd43f3079",
       "url": "https://www.aljazeera.com/news/2026/12/12/houthis-cut-taiz-communications-whats-happening-in-yemens-besieged-city?traffic_source=rss",
       "published_at": "2026-12-12T09:13:31+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_645bd12dd43f3079",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-179",
       "published_at": "2026-12-12T07:54:59+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_e350ab85247293eb",
       "url": "https://www.sabanew.net/viewstory/157555",
       "published_at": "2026-12-11T22:02:45+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_ed89c934f38bde77",
       "url": "https://www.sabanew.net/viewstory/157554",
       "published_at": "2026-12-11T19:51:40+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_15b7ebf0e272c71c",
       "url": "https://www.sabanew.net/viewstory/157553",
       "published_at": "2026-12-11T18:54:05+00:00"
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
     "id": "YEMEN-12121509-06",
     "title": "אזהרות פינוי חות'יות ליעדים בסעודיה",
     "summary": "החות'ים פרסמו אזהרות הדורשות לפנות מגדלים במרכז הפיננסי של ריאד וכן את נמל ג'דה, בטענה שמדובר ביעדים צבאיים לגיטימיים בתגובה לתקיפות הקואליציה.",
     "axis": "סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T17:09:44+00:00",
     "last_update_at": "2026-12-12T14:35:41+00:00",
     "what_is_not_verified": "אין אימות עצמאי למידת היכולת לממש את האזהרות בכל האתרים שצוינו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-55-killed-prison-strike-yemen",
       "published_at": "2026-12-12T14:35:41+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-led-coalition-intercepts-two-houthi-missiles-drones-fired-riyadh",
       "published_at": "2026-12-12T00:30:24+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
       "published_at": "2026-12-11T21:46:31+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-issue-evacuation-warnings-after-saudi-strikes-yemen",
       "published_at": "2026-12-11T17:09:44+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    }
   ],
   "not_verified": [
    "נתוני הנפגעים מהתקיפה בסעדה (55 הרוגים) נמסרו מגורמי ביטחון חות'יים בלבד.",
    "מספר ההרוגים המדויק בתקיפות על צנעא ומנאח'ה אינו מאומת ממקור עצמאי.",
    "טענת החות'ים לפגיעה בשני גורדי שחקים בריאד בימים שקדמו לאירועים אינה מאומתת בפרטים רשמיים נוספים מעבר לדיווחים.",
    "הדיווח הקצר על צלפים חות'ים שיורים על קצינים סעודים אינו מפרט מקום, זמן או הקשר הניתן לאימות."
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
     "value": 3.3212,
     "unit": "ILS",
     "change_pct": 1.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "התנועה החות'ית",
     "declared": [
      "תגובה של הסלמה מול הסלמה וגביית מחיר ישיר מסעודיה בנוסחה של נמל מול נמל ושדה תעופה מול שדה תעופה.",
      "הרתעת הקואליציה מתקיפת תשתיות ונמלים שבשליטתם באמצעות איומים על מרכזים כלכליים כמו ריאד וג'דה."
     ],
     "inferred": [
      "ערעור המשילות של הממשלה המוכרת באזורי שליטתה בדרום כמו עדן.",
      "הגברת הלחץ הקרקעי בתעז כדי לכפות תנאי שליטה נוחים יותר."
     ],
     "forecast": [
      "המשך ניסיונות שיגור של אמצעי לחימה ארוכי טווח לשטח סעודיה.",
      "החרפת פעולות התגמול נגד יעדי ממשל ומנגנוני אכיפה ימיים בדרום תימן."
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה וממשלת תימן",
     "declared": [
      "הגנה על שטח סעודיה מפני טילים וכטב\"מים וסיכול איומים מתימן.",
      "הגנה על מוסדות המדינה התימנית, אבטחת מימיה הטריטוריאליים והמשך סיכול הברחות נשק."
     ],
     "inferred": [
      "פגיעה בריכוזי כוח של החות'ים ושיבוש יכולות הפיקוד והשיגור שלהם בצפון תימן.",
      "בלימת ההתקדמות הקרקעית של החות'ים בתעז ובמאריב ומניעת קריסת קווי ההגנה."
     ],
     "forecast": [
      "המשך תקיפות ממוקדות של מטרות חות'יות מהאוויר בצנעא ובמעוזי התנועה.",
      "הידוק הפיקוח והפעילות הביטחונית בנתיבי השיט סביב עדן ודרום תימן."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/12/houthis-cut-taiz-communications-whats-happening-in-yemens-besieged-city?traffic_source=rss",
     "accessed_at": "2026-12-12T15:09:21+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
     "accessed_at": "2026-12-12T15:09:21+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/houthis-say-55-killed-in-prison-strike",
     "accessed_at": "2026-12-12T15:09:21+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-179",
     "accessed_at": "2026-12-12T15:09:21+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthis-issue-evacuation-warnings-after-saudi-strikes-yemen",
     "accessed_at": "2026-12-12T15:09:21+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157553",
     "accessed_at": "2026-12-12T15:09:21+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-12T00:41:45+00:00",
  "changes": {
   "YEMEN-12121509-01": {
    "kind": "new"
   },
   "YEMEN-12121509-02": {
    "kind": "new"
   },
   "YEMEN-12121509-03": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "איומי פינוי ואזהרות חות'יות נגד סעודיה",
    "score": 1.0
   },
   "YEMEN-12121509-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות אוויריות של הקואליציה בתימן",
    "score": 0.817
   },
   "YEMEN-12121509-05": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "לחימה והסלמה סביב העיר תעז",
    "score": 1.0
   },
   "YEMEN-12121509-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט כלי טיס בלתי מאויש מעל מערב סעודיה",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-12T1717__iran-202612121717.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-12T17:17:24+00:00",
   "window": {
    "from": "2026-12-11T17:17:24+00:00",
    "to": "2026-12-12T17:17:24+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612121717"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתמקד בלחץ כלכלי ומצור ימי אמריקני שפגעו ביצוא הנפט, לצד משבר אנרגיה פנימי חמור ברפובליקה האסלאמית. בישראל נכנסה הנהגה חדשה שמגדירה את הפלת המשטר כיעד מרכזי אך שוקלת את עיתוי הפעולות הצבאיות והאפשרות להסדר הוצאת האורניום. במקביל, שלוחותיה של איראן באזור ממשיכות בשיגורים ופעולות תקיפה בים האדום ובחצי האי ערב.",
   "fronts": [
    {
     "name": "המצור הימי והסנקציות הכלכליות נגד איראן",
     "status": "ארה\"ב מפעילה מצור ימי שעצר את ייצוא הנפט לסין, והקונגרס השאיר חופש פעולה התקפי לממשל"
    },
    {
     "name": "הזירה הפנימית והאנרגטית באיראן",
     "status": "משבר אנרגיה חמור הוביל להשבתת מוסדות חינוך וממשל, במקביל למאמצי שיקום חלקיים של מתקני גז שנפגעו במלחמה"
    },
    {
     "name": "החזית הישראלית מול איראן",
     "status": "הצהרות בירושלים על חתירה לסיום שלטון המשטר בטהראן מול הימנעות מהחלטה על תקיפה מיידית"
    },
    {
     "name": "שלוחות איראן בתימן והמפרץ",
     "status": "החות'ים תוקפים יעדים של משמר החופים בתימן ומשגרים טילים וכטב\"מים לעבר ערב הסעודית"
    },
    {
     "name": "ציר עיראק-איראן",
     "status": "עיראק סוגרת מעברי גבול באזור כורדיסטן תחת לחץ אמריקני להגבלת מיליציות פרו-איראניות"
    }
   ],
   "events": [
    {
     "id": "IRAN-12121717-01",
     "title": "השבתת מוסדות באיראן בעקבות משבר אנרגיה ונזקי מלחמה",
     "summary": "רשויות השלטון באיראן השביתו בתי ספר, אוניברסיטאות ומשרדי ממשלה עקב מחסור חריף בגז וחשמל, הנובע מפגיעות מלחמה בסנקציות.",
     "axis": "איראן - פנים ומערב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T20:46:33+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T20:46:33+00:00",
     "last_update_at": "2026-12-12T17:02:40+00:00",
     "what_is_not_verified": "היקף ההשפעה המדויק על משק האנרגיה ומשך ההשבתות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/iran-shuts-down-schools-offices-as-energy-shortage-bites?traffic_source=rss",
       "published_at": "2026-12-12T17:02:40+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hjallcql7l",
       "published_at": "2026-12-12T16:20:15+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612121794",
       "published_at": "2026-12-12T09:22:45+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-announces-second-shutdown-saturday-face-gas-shortages-flu-spread",
       "published_at": "2026-12-11T20:46:33+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12121717-02",
     "title": "מנהיג איראן מוג'תבא ח'אמנאי דחה פניות לקבלת תואר סמכות הלכתית עליונה",
     "summary": "המנהיג העליון של איראן פרסם הודעה לפיה הוא מסרב לקבל על עצמו את מעמד המראג' א-תקליד, בציינו כי ישנם חכמי דת בכירים וראויים אחרים.",
     "axis": "איראן - פנים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T15:46:31+00:00",
     "last_update_at": "2026-12-12T16:57:05+00:00",
     "what_is_not_verified": "המניעים הפוליטיים המלאים מאחורי ההחלטה והשפעתה על יציבות שלטונו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_ffc5d1681fc10377",
       "url": "https://t.me/alexmehacarmel/50419",
       "published_at": "2026-12-12T16:57:05+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_ffc5d1681fc10377",
       "url": "https://en.irna.ir/news/86347961/Leader-says-would-not-accept-Marja-iyyah-responsibility",
       "published_at": "2026-12-12T16:10:44+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_ffc5d1681fc10377",
       "url": "https://www.al-monitor.com/originals/2026/12/irans-khamenei-rejects-calls-act-top-shiite-muslim-authority-state-media-reports",
       "published_at": "2026-12-12T15:46:31+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12121717-03",
     "title": "הצהרות בישראל על הגדרת הפלת המשטר האיראני כיעד מרכזי",
     "summary": "סגנית שר החוץ של ישראל ציינה בראיון כי ראש הממשלה הנכנס איזנקוט קבע שקץ המשטר בטהראן הוא המטרה החשובה ביותר, בעוד הערכות אחרות מצביעות על ריסון בנוגע לתקיפה מיידית.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T00:55:00+00:00",
     "last_update_at": "2026-12-12T16:34:01+00:00",
     "what_is_not_verified": "המדיניות המבצעית והצבאית המעשית שתינקט בפועל להשגת יעד זה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135175",
       "published_at": "2026-12-12T16:34:01+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22049099",
       "published_at": "2026-12-12T16:30:13+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612112068",
       "published_at": "2026-12-12T00:55:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12121717-04",
     "title": "הסגר הימי האמריקני חסם את יצוא הנפט של איראן לסין",
     "summary": "שר האוצר של ארצות הברית הודיע כי המצור הימי האמריקני הביא לקטיעה מוחלטת של משלוחי הנפט מאיראן לסין.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T15:17:13+00:00",
     "last_update_at": "2026-12-12T15:17:13+00:00",
     "what_is_not_verified": "האם היקף היצוא האיראני לסין אכן ירד לאפס באופן מלא",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_9567097735dfd65e",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-no-longer-exporting-oil-china-says-us-treasury-secretary",
       "published_at": "2026-12-12T15:17:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12121717-05",
     "title": "שיקום מחצית מיכולת ייצור הגז באיראן שניזוקה במלחמה",
     "summary": "בכיר בחברת הגז הלאומית של איראן דיווח כי כ-50 אחוזים מכושר ייצור הגז שנפגע מאז תחילת הלחימה בפברואר הוחזרו לפעילות.",
     "axis": "איראן - מערב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T13:50:43+00:00",
     "last_update_at": "2026-12-12T13:50:43+00:00",
     "what_is_not_verified": "נתוני השיקום המדויקים בשטח שלא אומתו באופן בלתי תלוי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/50-percent-irans-gas-production-capacity-restored-after-damage-during",
       "published_at": "2026-12-12T13:50:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12121717-06",
     "title": "תקיפת כטב\"מים חות'ית נגד מפקדת משמר החופים בתימן עקב סיכול הברחות נשק איראני",
     "summary": "כוחות החות'ים שיגרו כטב\"מים מתאבדים לעבר מפקדת משמר החופים בעדן וגרמו לנפגעים, יומיים לאחר שנתפסה ספינה שנחשדה בהברחת אמצעי לחימה מאיראן.",
     "axis": "תימן - שלוחות איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T13:04:13+00:00",
     "last_update_at": "2026-12-12T15:24:14+00:00",
     "what_is_not_verified": "מספר הנפגעים והנעדרים הסופי בתקיפה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-coastguard-seizes-another-another-tanker-gulf-aden-after-four",
       "published_at": "2026-12-12T15:24:14+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/three-explosions-reported-yemens-aden-fighting-houthis-escalates",
       "published_at": "2026-12-12T13:04:13+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    },
    {
     "id": "IRAN-12121717-07",
     "title": "יירוט טילים וכטב\"מים של החות'ים שכוונו לריאד",
     "summary": "הקואליציה בראשות סעודיה הודיעה כי יירטה טילים בליסטיים וכטב\"מים ששוגרו על ידי החות'ים לעבר בירת הממלכה.",
     "axis": "שלוחות איראן - המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T21:46:31+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T21:46:31+00:00",
     "last_update_at": "2026-12-12T00:30:24+00:00",
     "what_is_not_verified": "מספר הטילים והכטב\"מים המדויק ששוגרו ויורטו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-led-coalition-intercepts-two-houthi-missiles-drones-fired-riyadh",
       "published_at": "2026-12-12T00:30:24+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
       "published_at": "2026-12-11T21:46:31+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "IRAN-12121717-08",
     "title": "סגירת מעברי הגבול בין עיראק לאיראן באזור כורדיסטן",
     "summary": "ממשלת עיראק הודיעה על סגירת מעברי גבול עם איראן ואיטום קטעי גבול בטענה של מאבק בהברחות, מהלך שנתפס בטהראן כלחץ אמריקני.",
     "axis": "עיראק - איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T17:25:59+00:00",
     "last_update_at": "2026-12-11T17:25:59+00:00",
     "what_is_not_verified": "מידת התיאום הישיר בין הממשל האמריקני לממשלת בגדאד בנוגע לסגירה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261211-iraq-closes-kurdistan-border-crossings-iran",
       "published_at": "2026-12-11T17:25:59+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת שר האוצר האמריקני על קטיעה מוחלטת של כלל יצוא הנפט האיראני לסין",
    "מידת ההתקדמות בשיקום 50 אחוזים מכושר ייצור הגז באיראן",
    "מספר הנפגעים וההרוגים המדויק בתקיפת החות'ים על מפקדת משמר החופים בעדן",
    "ההערכות וההדלפות לגבי עמדותיו של איזנקוט בנוגע להסדר פינוי האורניום המועשר או תקיפה באיראן"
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
     "value": 3.3212,
     "unit": "ILS",
     "change_pct": 1.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "המשך שמירה על הנהגת המהפכה תוך הפרדת הסמכות ההלכתית העליונה",
      "שיקום תשתיות האנרגיה ומתקני הגז שנפגעו בלחימה"
     ],
     "inferred": [
      "שימור הכלכלה והיציבות הפנימית מול לחץ סנקציות ומצור ימי",
      "שמירה על נתיבי הברחה והשפעה אזורית דרך עיראק ותימן"
     ],
     "forecast": [
      "המשך התמודדות עם תסיסה חברתית בשל קריסת תשתיות החשמל והחימום",
      "ניסיונות לעקוף את המצור הימי באמצעות נתיבים חלופיים"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "חסימת הכנסות הנפט של איראן וניתוק קשרי הסחר שלה עם סין",
      "דרישה מעיראק לפרק מנשקן מיליציות הנתמכות בידי טהראן"
     ],
     "inferred": [
      "הפעלת מקסימום לחץ כלכלי ותשתיותי כדי לערער את יציבות המשטר האיראני",
      "הימנעות זמנית מהסלמה צבאית רחבה תוך השארת אופציות התקפיות פתוחות"
     ],
     "forecast": [
      "החרפת הסנקציות על נתיבי סחר ורשתות פיננסיות המסייעות לטהראן",
      "הגברת הלחץ הדיפלומטי על מדינות האזור לחסום הברחות איראניות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הגדרת הפלת המשטר האיראני כמטרה עליונה",
      "הרתעת גורמים עוינים תוך הדגשת נכונות הממשלה החדשה להגן על המדינה"
     ],
     "inferred": [
      "בחינת חלופות מדיניות לצמצום איום הגרעין, לרבות הוצאת האורניום המועשר, לפני פנייה לאופציה צבאית",
      "חתירה לבידוד אזורי של איראן תוך קידום הסכמים עם סעודיה"
     ],
     "forecast": [
      "תיאום הדוק עם הממשל האמריקני לגבי מנופי הלחץ על טהראן",
      "שמירה על כוננות לפעולה צבאית באם ייכשלו מנגנוני הלחץ האחרים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/iran-shuts-down-schools-offices-as-energy-shortage-bites?traffic_source=rss",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261211-iraq-closes-kurdistan-border-crossings-iran",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612112068",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86347961/Leader-says-would-not-accept-Marja-iyyah-responsibility",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22049099",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/three-explosions-reported-yemens-aden-fighting-houthis-escalates",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135175",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50419",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hjallcql7l",
     "accessed_at": "2026-12-12T17:17:24+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-12T03:40:27+00:00",
  "changes": {
   "IRAN-12121717-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "השבתת מוסדות באיראן בעקבות משבר אנרגיה ונזקי מלחמה",
    "score": 1.0
   },
   "IRAN-12121717-02": {
    "kind": "new"
   },
   "IRAN-12121717-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיוני חפיפה בישראל בנושא תקיפה באיראן",
    "score": 1.0
   },
   "IRAN-12121717-04": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "אכיפת סגר ימי אמריקני על איראן",
    "score": 0.65
   },
   "IRAN-12121717-05": {
    "kind": "new"
   },
   "IRAN-12121717-06": {
    "kind": "new"
   },
   "IRAN-12121717-07": {
    "kind": "new"
   },
   "IRAN-12121717-08": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "סגירת מעברי גבול בין עיראק לאיראן",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-12T1501__ukraine-202612121501.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-12T15:01:55+00:00",
   "window": {
    "from": "2026-12-11T15:01:55+00:00",
    "to": "2026-12-12T15:01:55+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612121501"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה מתאפיינת בפגיעות עמוקות של אוקראינה בתעשיית הטילים בתוך שטח רוסיה, מול הפצצות רוסיות קטלניות על ריכוזי אוכלוסין ותשתיות אנרגיה וחימום באוקראינה. בעורף האוקראיני גובר השימוש במטעני חבלה ובחיסולים ממוקדים נגד קצינים בכירים, במקביל למגעים בינלאומיים מתקדמים לקידום הפוגת חגים ועסקת שבויים רחבה.",
   "fronts": [
    {
     "name": "עומק רוסיה (נובגורוד ואוריול)",
     "status": "ספיגת תקיפות כטב\"מים אוקראיניים ארוכי טווח נגד מפעלי אלקטרוניקה וטילים"
    },
    {
     "name": "חזית זפוריז'יה",
     "status": "תקיפות רוסיות חוזרות על מטרות עירוניות ואוטובוסים עם נפגעים אזרחיים רבים"
    },
    {
     "name": "חזית חרסון",
     "status": "השבתת מערך החימום העירוני בעקבות הטלת פצצות מונחות רוסיות ופינוי תושבים"
    },
    {
     "name": "העורף בקייב",
     "status": "פגיעות בהנהגה הצבאית באמצעות הפעלת מכוניות תופת והתנקשויות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12121501-01",
     "title": "תקיפה אוקראינית על מפעל רכיבי טילים בווליקי נובגורוד",
     "summary": "כוחות אוקראינה תקפו באמצעות כטב\"מים ארוכי טווח את מפעל פלאנטה בווליקי נובגורוד ברוסיה, המייצר רכיבים אלקטרוניים לטילי איסקנדר וקינז'אל, וגרמו לפיצוצים ולשריפה.",
     "axis": "עומק רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T21:36:55+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T21:36:55+00:00",
     "last_update_at": "2026-12-12T13:27:00+00:00",
     "what_is_not_verified": "היקף הנזק המדויק ורמת הפגיעה בייצור הטילים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067453/",
       "published_at": "2026-12-12T13:27:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4194559-ukraine-strikes-russian-plant-supplying-electronics-for-iskander-and-kinzhal-missiles.html",
       "published_at": "2026-12-12T12:58:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067447/",
       "published_at": "2026-12-12T12:30:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50391",
       "published_at": "2026-12-11T21:36:55+00:00"
      }
     ],
     "places": [
      {
       "name": "וליקי נובגורוד, רוסיה",
       "lat": 58.521,
       "lon": 31.2758
      }
     ]
    },
    {
     "id": "UKRAINE-12121501-02",
     "title": "תקיפה רוסית נוספת בעיר זפוריז'יה ופציעת אזרחים",
     "summary": "שני אזרחים נפצעו בתקיפה רוסית על מחוז ווזנסניבסקי בעיר זפוריז'יה, יום לאחר תקיפה קטלנית שבה נהרגו עשרות בני אדם בפגיעה בתחבורה ציבורית.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T13:30:00+00:00",
     "last_update_at": "2026-12-12T13:45:00+00:00",
     "what_is_not_verified": "סוג החימוש שבו השתמשו הרוסים בתקיפה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067456/",
       "published_at": "2026-12-12T13:45:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4194572-russian-forces-strike-zaporizhzhia-again-causing-casualties.html",
       "published_at": "2026-12-12T13:30:00+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12121501-03",
     "title": "פגיעות קטלניות בתחבורה ציבורית בזפוריז'יה",
     "summary": "לפחות 27 בני אדם נהרגו מתקיפות רוסיות שפגעו באוטובוסים בזפוריז'יה, ובהם שתי עובדות השירות המטאורולוגי הממשלתי.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T15:48:47+00:00",
     "last_update_at": "2026-12-12T13:45:00+00:00",
     "what_is_not_verified": "המספר הסופי של הפצועים במצב קשה והרוגים נוספים שטרם זוהו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067456/",
       "published_at": "2026-12-12T13:45:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067451/",
       "published_at": "2026-12-12T13:20:00+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/b1sqwjfe7l",
       "published_at": "2026-12-11T22:41:47+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cm782y0v445do?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-11T22:21:56+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/11/suspected-car-bomb-kyiv-russia-airstrikes-ukraine",
       "published_at": "2026-12-11T15:48:47+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12121501-04",
     "title": "התנקשות בגנרל אוקראיני ובקצינים בפיצוץ רכב בקייב",
     "summary": "בריגדיר גנרל סרגיי סירצ'נקו ושלושה אנשי צבא נוספים נהרגו בפיצוץ מכונית תופת במרכז קייב; בעל הרכב, בעל אזרחות רוסית, נמלט מהמדינה לכיוון פולין, בלארוס ורוסיה.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T15:48:47+00:00",
     "last_update_at": "2026-12-12T11:59:09+00:00",
     "what_is_not_verified": "מעורבות ישירה של שירותי הביטחון הרוסיים בהפעלת המטען",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://t.me/alexmehacarmel/50409",
       "published_at": "2026-12-12T11:59:09+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://kyivindependent.com/owner-of-car-in-deadly-kyiv-car-bombing-holds-russian-citizenship-slidstvo-info-reports/",
       "published_at": "2026-12-12T10:12:17+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://www.ynet.co.il/news/article/b1sqwjfe7l",
       "published_at": "2026-12-11T22:41:47+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://www.bbc.co.uk/news/articles/cm782y0v445do?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-11T22:21:56+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://www.bbc.co.uk/news/videos/cqp86rd69d7ko?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-11T16:43:48+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://www.theguardian.com/world/2026/dec/11/suspected-car-bomb-kyiv-russia-airstrikes-ukraine",
       "published_at": "2026-12-11T15:48:47+00:00"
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
     "id": "UKRAINE-12121501-05",
     "title": "השבתת תחנת הכוח והחימום המרכזית בחרסון בעקבות תקיפות רוסיות",
     "summary": "הפצצות כבדות של חיל האוויר הרוסי באמצעות פצצות מונחות השביתו כליל את תחנת הכוח והחימום בחרסון, והשלטונות קראו למשפחות עם ילדים להתפנות מהעיר לקראת החורף.",
     "axis": "חזית חרסון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T19:23:48+00:00",
     "last_update_at": "2026-12-11T19:23:48+00:00",
     "what_is_not_verified": "לוח הזמנים לאפשרות שיקום התחנה או חלופות אספקה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/11/kherson-s-governor-urges-families-with-children-to-leave-after-russian-attacks-damage-the-city-s-main-source-of-heat",
       "published_at": "2026-12-11T19:23:48+00:00"
      }
     ],
     "places": [
      {
       "name": "חרסון, אוקראינה",
       "lat": 46.6401,
       "lon": 32.6144
      }
     ]
    },
    {
     "id": "UKRAINE-12121501-06",
     "title": "הסכמה עקרונית על הפוגות אש בחגים ועסקת חילופי שבויים",
     "summary": "בשיחות בין פוטין, טראמפ וזלנסקי הושגה הסכמה על הפסקות אש בימי השנה החדשה וחג המולד האורתודוקסי, לצד סיכום על שחרור הדדי של 3,404 שבויים.",
     "axis": "מגעים דיפלומטיים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T17:46:31+00:00",
     "last_update_at": "2026-12-12T14:15:41+00:00",
     "what_is_not_verified": "יישומה המעשי של הפסקת האש בשטח והמועד המדויק לביצוע עסקת השבויים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2234111",
       "published_at": "2026-12-12T14:15:41+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4194550-costa-welcomes-possible-new-year-ceasefire-between-ukraine-and-russia.html",
       "published_at": "2026-12-12T12:12:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/12/ukraine-war-briefing-putin-agrees-to-holiday-ceasefire-and-prisoner-swap-in-constructive-trump-call",
       "published_at": "2026-12-12T02:56:14+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/b1sqwjfe7l",
       "published_at": "2026-12-11T22:41:47+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50389",
       "published_at": "2026-12-11T19:46:13+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135141",
       "published_at": "2026-12-11T17:46:31+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12121501-07",
     "title": "אישור חבילת הסנקציות ה-22 של האיחוד האירופי נגד רוסיה",
     "summary": "שגרירי מדינות האיחוד האירופי סיכמו על חבילת סנקציות חדשה לתקופה של שלוש שנים, הכוללת הגבלות על אנרגיה, קריפטו ואיסור כניסה לאנשי צבא רוסים.",
     "axis": "זירה בינלאומית וסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T19:54:53+00:00",
     "last_update_at": "2026-12-11T19:54:53+00:00",
     "what_is_not_verified": "האם יוטלו בהמשך הגבלות ויזה כוללות על כלל אזרחי רוסיה כפי שדרשה דנמרק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/11/denmark-wanted-tougher-limits-on-visas-for-russian-tourists-euronews-reports-but-the-eu-s-new-sanctions-package-bans-only-russian-soldiers-for-now",
       "published_at": "2026-12-11T19:54:53+00:00"
      }
     ],
     "places": [
      {
       "name": "בריסל, בלגיה",
       "lat": 50.8467,
       "lon": 4.3525
      }
     ]
    },
    {
     "id": "UKRAINE-12121501-08",
     "title": "הקמת יחידה נורבגית לסיכול חבלות רוסיות",
     "summary": "שירות ביטחון המשטרה של נורבגיה הודיע על הקמת יחידה מיוחדת באוסלו שתפעל למניעת פעולות חבלה וגיוס סוכנים מצד המודיעין הרוסי, על רקע התמיכה באוקראינה.",
     "axis": "הזירה האירופית וביטחון פנים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T12:30:59+00:00",
     "last_update_at": "2026-12-12T12:30:59+00:00",
     "what_is_not_verified": "קיומן של פעולות חבלה רוסיות שיצאו לפועל פיזית על אדמת נורבגיה בעבר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50410",
       "published_at": "2026-12-12T12:30:59+00:00"
      }
     ],
     "places": [
      {
       "name": "אוסלו, נורבגיה",
       "lat": 59.9133,
       "lon": 10.739
      }
     ]
    }
   ],
   "not_verified": [
    "היקף הפגיעה המדויק בייצור טילי איסקנדר וקינז'אל במפעל פלאנטה",
    "מידת המעורבות הישירה של שירותי הביון הרוסיים בהפעלת הרכב שהתפוצץ בקייב",
    "היתכנות השמירה המעשית על הפסקת האש בחגים על ידי שני הצבאות בשטח",
    "טענות נורבגיה לגבי ניסיונות גיוס אזרחים על ידי המודיעין הרוסי (הוכחשו בידי רוסיה)"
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
     "value": 1.082,
     "unit": "USD",
     "change_pct": -0.32,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "פגיעה בשרשרת הייצור של טילים בליסטיים רוסיים להאטת קצב התקיפות",
      "השלמת פתיחת שני אשכולות המשא ומתן האחרונים להצטרפות לאיחוד האירופי עד סוף השנה",
      "הוצאה לפועל של עסקת חילופי השבויים ומינוף ההפוגה לעצירת המלחמה"
     ],
     "inferred": [
      "הרתעת מוסקבה באמצעות תקיפות איכותיות בעומק השטח הרוסי",
      "חיזוק מערכי האבטחה הפנימיים נוכח חדירת גורמים עוינים וסיכול חיסולים בקייב"
     ],
     "forecast": [
      "המשך מיקוד במבצעי כטב\"מים נגד תשתיות צבאיות רוסיות לקראת החורף",
      "מאמץ דיפלומטי מואץ מול בריסל וושינגטון לפני חילופי הממשל בארצות הברית"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "פגיעה במתקני אנרגיה, דלק ורכבות המובילות אספקה צבאית לצבא אוקראינה",
      "נכונות להפסקת אש זמנית בתקופת חגי השנה החדשה וחג המולד",
      "דרישה מהאיחוד האירופי לחדול לחלוטין מסיוע צבאי ומדיני לקייב"
     ],
     "inferred": [
      "שבירת כושר העמידה של העורף האוקראיני באמצעות שלילת חשמל וחימום בחורף",
      "שיבוש שרשרת הפיקוד האוקראינית בעזרת התנקשויות ממוקדות בבכירים"
     ],
     "forecast": [
      "הגברת לחץ התקיפות על ערי החזית לקראת כניסת הפסקת האש לתוקף",
      "ניסיונות לעקוף את חבילת הסנקציות האירופית החדשה בערוצים חלופיים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/videos/cqp86rd69d7ko?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/12/ukraine-war-briefing-putin-agrees-to-holiday-ceasefire-and-prisoner-swap-in-constructive-trump-call",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/owner-of-car-in-deadly-kyiv-car-bombing-holds-russian-citizenship-slidstvo-info-reports/",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/11/denmark-wanted-tougher-limits-on-visas-for-russian-tourists-euronews-reports-but-the-eu-s-new-sanctions-package-bans-only-russian-soldiers-for-now",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/12/8067451/",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2234111",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135141",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50410",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4194550-costa-welcomes-possible-new-year-ceasefire-between-ukraine-and-russia.html",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/b1sqwjfe7l",
     "accessed_at": "2026-12-12T15:01:55+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-12T00:40:27+00:00",
  "changes": {
   "UKRAINE-12121501-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "מתקפת כטב\"מים אוקראינית על מפעל טילים בווליקי נובגורוד",
    "score": 1.0
   },
   "UKRAINE-12121501-02": {
    "kind": "new"
   },
   "UKRAINE-12121501-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעת טיל רוסי באוטובוס נוסעים בזפוריז'יה",
    "score": 1.0
   },
   "UKRAINE-12121501-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פיצוץ מכונית תופת בקייב שבו נהרגו קצינים בכירים",
    "score": 1.0
   },
   "UKRAINE-12121501-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "תקיפות והשבתת תחנת הכוח המשולבת בחרסון",
    "score": 1.0
   },
   "UKRAINE-12121501-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הסכם עקרוני על חילופי שבויים בהיקף נרחב והפסקות אש עונתיות",
    "score": 1.0
   },
   "UKRAINE-12121501-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "אישור חבילת סנקציות חדשה של האיחוד האירופי נגד רוסיה",
    "score": 1.0
   },
   "UKRAINE-12121501-08": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-12T1511__north-202612121511.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-12T15:11:15+00:00",
   "window": {
    "from": "2026-12-11T15:11:15+00:00",
    "to": "2026-12-12T15:11:15+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612121511"
   },
   "summary": "בדרום לבנון נמשכות פעולות תקיפה והריסה של כוחות צה\"ל לצד תסיסה פנימית חריפה ועימותי רחוב בין תומכי חיזבאללה למתנגדיהם בביירות על רקע צעדי הממשלה להגבלת הנשק. במקביל, ארצות הברית ובעלות בריתה מגבשות מהלך מדיני להעברת סמכויות הביטחון לממשלת לבנון לקראת סיום מנדט יוניפי\"ל. בגזרה הסורית נרשמת מתיחות בעקבות פעילות קרקעית של ישראל בדרום המדינה, לצד תיאום ביטחוני מוגבר בין המשטר הסורי החדש לבין ירדן וארצות הברית.",
   "fronts": [
    {
     "name": "דרום לבנון",
     "status": "פעילות התקפית מתמשכת של צה\"ל הכוללת תקיפות אוויריות, רחפנים ופעולות הריסה קרקעיות"
    },
    {
     "name": "הזירה הפנים-לבנונית (ביירות והפרברים)",
     "status": "מתיחות והפגנות אלימות של תומכי חיזבאללה מול כוחות הביטחון ואוכלוסייה מקומית סביב מאמצי פירוק הנשק"
    },
    {
     "name": "דרום סוריה (קוניטרה ודרעא)",
     "status": "חיכוך קרקעי בעקבות פעילות צה\"ל ומעצרים מול דרישות המשטר הסורי לנסיגה ושמירת הריבונות"
    }
   ],
   "events": [
    {
     "id": "NORTH-12121511-01",
     "title": "תקיפות והריסות של צה\"ל בדרום לבנון",
     "summary": "כוחות צה\"ל ביצעו פעולות הריסה נרחבות, הפגזות ותקיפות מהאוויר במספר מוקדים בדרום לבנון, כולל זווטר א-שרקיה, ג'דידת מרג'עיון, כפר תבנית ומנסורי.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T00:44:05+00:00",
     "last_update_at": "2026-12-12T14:47:23+00:00",
     "what_is_not_verified": "היקף הנזק המדויק ומספר התקיפות הכולל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_dc322839ce8508b3",
       "url": "https://english.almanar.com.lb/article/162217/",
       "published_at": "2026-12-12T14:47:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_dc322839ce8508b3",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-army-carries-out-demolitions-launches-raids-southern-lebanon",
       "published_at": "2026-12-12T13:31:40+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_dc322839ce8508b3",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-army-launches-renewed-strikes-demolition-operations-in-southern-lebanon/4156684",
       "published_at": "2026-12-12T10:29:01+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_dc322839ce8508b3",
       "url": "https://t.me/abualiexpress/135155",
       "published_at": "2026-12-12T09:45:59+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_dc322839ce8508b3",
       "url": "https://t.me/alexmehacarmel/50399",
       "published_at": "2026-12-12T00:44:05+00:00"
      }
     ],
     "places": [
      {
       "name": "כפר תבנית, לבנון",
       "lat": 33.3519,
       "lon": 35.5186
      }
     ]
    },
    {
     "id": "NORTH-12121511-02",
     "title": "הטלת חומרי נפץ מרחפן ישראלי בוואדי זיבקין",
     "summary": "רחפן תקיפה ישראלי קטן הטיל חומרי נפץ באזור ואדי זיבקין שבדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T13:19:11+00:00",
     "last_update_at": "2026-12-12T13:19:11+00:00",
     "what_is_not_verified": "מהות המטרה שהותקפה בוואדי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_757283cc0b5d3445",
       "url": "https://english.almanar.com.lb/article/162182/",
       "published_at": "2026-12-12T13:19:11+00:00"
      }
     ],
     "places": [
      {
       "name": "זיבקין, לבנון",
       "lat": 33.1644,
       "lon": 35.2665
      }
     ]
    },
    {
     "id": "NORTH-12121511-03",
     "title": "הפגנות וחסימות צירים של תומכי חיזבאללה בביירות וסביבתה",
     "summary": "תומכי חיזבאללה חסמו צירים מרכזיים בביירות ובפרבריה, כולל כביש סלים סלאם ואזור נמל התעופה, במחאה על החלטות הממשלה בעניין הברחת חומרי נפץ לבית דין צבאי. במהלך האירועים נרשמו עימותים ודריסת מפגינים בידי כלי רכב.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T17:55:03+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T17:55:03+00:00",
     "last_update_at": "2026-12-12T14:37:13+00:00",
     "what_is_not_verified": "זהות הנהג הדורס ומספר הנפגעים בעימותים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://english.almanar.com.lb/article/162207/",
       "published_at": "2026-12-12T14:37:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-supporters-block-roads-beirut-ahead-12th-day-demonstrations",
       "published_at": "2026-12-12T13:33:29+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://english.almanar.com.lb/article/162162/",
       "published_at": "2026-12-12T13:12:51+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://t.me/lelotsenzura/95323",
       "published_at": "2026-12-12T02:53:21+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://t.me/alexmehacarmel/50398",
       "published_at": "2026-12-12T00:03:47+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_4bb23f339d3a8ef2",
       "url": "https://www.newarab.com/news/hezbollah-protests-spread-christian-suburbs-beirut",
       "published_at": "2026-12-11T17:55:03+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "בורג' חמוד, לבנון",
       "lat": 33.8889,
       "lon": 35.539
      }
     ]
    },
    {
     "id": "NORTH-12121511-04",
     "title": "גיבוש יוזמה בין-לאומית לחיזוק ריבונות ממשלת לבנון",
     "summary": "ארצות הברית מקדמת יוזמה לחיזוק סמכויות ממשלת לבנון והצבא והכפפת כלל הנשק במדינה לפיקוח רשמי, לקראת סיום מנדט יוניפי\"ל בסוף דצמבר 2026. במקביל, צרפת הפיצה טיוטת החלטה במועצת הביטחון לקראת שלב זה.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T16:23:33+00:00",
     "last_update_at": "2026-12-12T13:36:54+00:00",
     "what_is_not_verified": "הסכמת כל המדינות המוזמנות לחתום על היוזמה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22048160",
       "published_at": "2026-12-12T13:36:54+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/what-lebanon-sovereignty-initiative-us-leading",
       "published_at": "2026-12-12T13:26:14+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972189/us-prepares-to-launch-lebanon-sovereignty-initiative-invites-several-c/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972189",
       "published_at": "2026-12-11T17:40:44+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972181/france-circulates-revised-un-draft-resolution-on-post-unifil-phase-lbc/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972181",
       "published_at": "2026-12-11T16:23:33+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12121511-05",
     "title": "גינוי סורי לפעילות צה\"ל בדרעא ובקוניטרה",
     "summary": "משרד החוץ של סוריה גינה פשיטות ומעצרים שביצע צה\"ל בכפרים בדרום ובדרום-מערב המדינה, ודרש את שחרור העצורים ונסיגה לקווי 1974.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T17:40:21+00:00",
     "last_update_at": "2026-12-11T17:40:21+00:00",
     "what_is_not_verified": "מספר העצורים המדויק ומיקומם הנוכחי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_37dfe34525953e9b",
       "url": "https://english.enabbaladi.net/archives/2026/12/damascus-condemns-israeli-raids-calls-for-detainees-release/",
       "published_at": "2026-12-11T17:40:21+00:00"
      }
     ],
     "places": [
      {
       "name": "עאבדין, סוריה",
       "lat": 32.7841,
       "lon": 35.8706
      },
      {
       "name": "אל-מושריפה, סוריה",
       "lat": 36.4152,
       "lon": 38.1751
      }
     ]
    },
    {
     "id": "NORTH-12121511-06",
     "title": "הידוק שיתוף הפעולה במטה המבצעי המשותף בדמשק",
     "summary": "נציגים צבאיים מסוריה, ירדן וארצות הברית נועדו בבסיס אל-מזה בדמשק וסיכמו להרחיב את פעילות החפ\"ק המשותף למעקב אחר ההתפתחויות בדרום סוריה, בלימת הברחות והתמודדות עם חמושים.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T15:41:35+00:00",
     "last_update_at": "2026-12-11T15:41:35+00:00",
     "what_is_not_verified": "הרכב הכוחות והאמצעים שיוקצו למטה בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50383",
       "published_at": "2026-12-11T15:41:35+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    }
   ],
   "not_verified": [
    "טענת גורמים סוריים לגבי אולטימטום של שלושה חודשים שהוצב לישראל",
    "מספר התקיפות האוויריות המדויק שבוצעו בדרום לבנון ביממה האחרונה",
    "היקף הנפגעים המדויק בתקריות דריסת המפגינים בביירות"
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
     "value": 3.3212,
     "unit": "ILS",
     "change_pct": 1.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על הביטחון בגבולות הצפון ומניעת התבססות איומים"
     ],
     "inferred": [
      "פגיעה בתשתיות חיזבאללה בדרום לבנון באמצעות הריסות ממוקדות",
      "יצירת חיץ ביטחוני בדרום סוריה לסיכול התארגנויות עוינות"
     ],
     "forecast": [
      "המשך סיכולים ותקיפות סביב קו הגבול בלבנון ובסוריה לצד מעקב אחר המהלכים המדיניים בביירות"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "שמירה על מעמד ההתנגדות ונשקה והגנה על צעירים הנאבקים בכיבוש"
     ],
     "inferred": [
      "הפעלת לחץ פוליטי וציבורי ברחובות ביירות לסיכול החלטות ממשלת לבנון בנוגע לחומרי הנפץ ולפירוק הנשק"
     ],
     "forecast": [
      "החרפת צעדי המחאה וחסימות הצירים בלבנון כדי למנוע החלטות ממשלתיות נגדו"
     ]
    },
    {
     "actor": "ממשלת לבנון וארצות הברית",
     "declared": [
      "החלת ריבונות המדינה ופיקוח על כלל הנשק באמצעות יוזמת ריבונות לבנון",
      "היערכות מסודרת לסיום מנדט יוניפי\"ל במועצת הביטחון"
     ],
     "inferred": [
      "דחיקת חיזבאללה מהשפעה ביטחונית וחיזוק צבא לבנון כגורם החמוש היחיד בשטח"
     ],
     "forecast": [
      "התקדמות לחתימה על ההסכם הבין-לאומי בתוך שבועיים תוך חיכוך מתמשך עם תומכי חיזבאללה"
     ]
    },
    {
     "actor": "הממשל הסורי",
     "declared": [
      "עמידה על ריבונות סוריה ודרישה לנסיגת ישראל לקווי 1974 ושחרור העצורים"
     ],
     "inferred": [
      "הידוק התיאום עם ירדן וארצות הברית לצורך השגת יציבות בדרום סוריה ובלימת הברחות"
     ],
     "forecast": [
      "המשך פעילות המטה המבצעי המשותף בדמשק תוך ניסיונות בלימה דיפלומטיים לפעילות ישראל באזור"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/162162/",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/israeli-army-launches-renewed-strikes-demolition-operations-in-southern-lebanon/4156684",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/damascus-condemns-israeli-raids-calls-for-detainees-release/",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22048160",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/972181/france-circulates-revised-un-draft-resolution-on-post-unifil-phase-lbc/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972181",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-supporters-block-roads-beirut-ahead-12th-day-demonstrations",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/what-lebanon-sovereignty-initiative-us-leading",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135155",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50383",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95323",
     "accessed_at": "2026-12-12T15:11:15+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-12T00:43:00+00:00",
  "changes": {
   "NORTH-12121511-01": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "תקיפות אוויריות וארטילריות של צה\"ל בדרום לבנון",
    "score": 0.65
   },
   "NORTH-12121511-02": {
    "kind": "new"
   },
   "NORTH-12121511-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנות ועימותים של תומכי חיזבאללה בלבנון",
    "score": 1.0
   },
   "NORTH-12121511-04": {
    "kind": "new"
   },
   "NORTH-12121511-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "כוחות צה\"ל ביצעו פשיטות ומעצרים בדרום סוריה",
    "score": 1.0
   },
   "NORTH-12121511-06": {
    "kind": "new"
   }
  }
 }
};

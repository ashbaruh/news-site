/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-06T1857__yemen-202612061857.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-06T18:57:01+00:00",
   "window": {
    "from": "2026-12-05T18:57:01+00:00",
    "to": "2026-12-06T18:57:01+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612061857"
   },
   "summary": "העימות בתימן התחדש בהיקף מלא תוך חילופי מהלומות כבדים בין החות'ים לבין ערב הסעודית והכוחות המקומיים התומכים בממשלה. החות'ים העמיקו את תקיפותיהם לעומק שטח סעודיה, כולל פגיעה במגדל מסחרי בריאד ושיגורי טילים וכטב\"מים, בעוד הקואליציה תוקפת מטרות בצנעא. בחזית הפנימית נרשמת החרפה בלחימה בתעז ומתיחות סביב השליטה בחוף הים האדום ובמצר באב אל-מנדב.",
   "fronts": [
    {
     "name": "החזית האווירית סעודיה - החות'ים",
     "status": "הסלמה חריפה וחילופי מהלומות ישירות בריאד ובצנעא"
    },
    {
     "name": "חזית פנים-תימן (תעז וסביבתה)",
     "status": "לחימה עצימה, תקיפות כטב\"מים ומצור מתמשך"
    },
    {
     "name": "זירת מצר באב אל-מנדב וחוף הים האדום",
     "status": "אחיזה חות'ית ברצועת החוף ואיומים על חופש השיט"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12061857-01",
     "title": "תקיפת כטב\"ם חות'י על מגדל פייסליה בריאד",
     "summary": "כלי טיס בלתי מאויש ששוגר על ידי החות'ים מתימן פגע במגדל פייסליה בבירת ערב הסעודית, ריאד, וגרם לו נזק, ללא דיווחים על נפגעים.",
     "axis": "סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T09:10:28+00:00",
     "last_update_at": "2026-12-06T17:27:11+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת למגדל והיקפו שנויים במחלוקת בין הודעת החות'ים לדיווחים אחרים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_14e4c8ec72c7e5da",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-claim-attack-riyadhs-faisaliah-tower",
       "published_at": "2026-12-06T17:27:11+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_14e4c8ec72c7e5da",
       "url": "https://www.sabanew.net/viewstory/157236",
       "published_at": "2026-12-06T17:04:24+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_14e4c8ec72c7e5da",
       "url": "https://t.me/alexmehacarmel/50217",
       "published_at": "2026-12-06T16:25:39+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_14e4c8ec72c7e5da",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/riyadhs-faisaliah-tower-struck-drone-report-says",
       "published_at": "2026-12-06T16:18:53+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_14e4c8ec72c7e5da",
       "url": "https://www.newarab.com/news/landmark-riyadh-tower-attacked-hamas-commander-killed-gaza",
       "published_at": "2026-12-06T09:10:28+00:00"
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
     "id": "YEMEN-12061857-02",
     "title": "תקיפות אוויריות נרחבות של הקואליציה בצנעא",
     "summary": "מטוסים של הקואליציה תקפו מספר מטרות בצנעא שבשליטת החות'ים, בהן מתקן נפט ואזורים שונים, ודווח על שלושה פצועים.",
     "axis": "סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T16:18:53+00:00",
     "last_update_at": "2026-12-06T17:27:11+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק ואופי היעדים המדויק שהותקף",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-claim-attack-riyadhs-faisaliah-tower",
       "published_at": "2026-12-06T17:27:11+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/air-strikes-yemens-sanaa-injure-three-people-houthi-media",
       "published_at": "2026-12-06T16:45:26+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/riyadhs-faisaliah-tower-struck-drone-report-says",
       "published_at": "2026-12-06T16:18:53+00:00"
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
     "id": "YEMEN-12061857-03",
     "title": "יירוט כלי טיס בלתי מאוישים מעל אזור ריאד",
     "summary": "מערכות ההגנה האווירית של הקואליציה בהובלת סעודיה יירטו והשמידו שני כטב\"מים חות'יים ששוגרו לעבר אזור ריאד.",
     "axis": "סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T07:10:30+00:00",
     "last_update_at": "2026-12-06T07:53:19+00:00",
     "what_is_not_verified": "לא אומת היכן בדיוק בוצע היירוט והאם היו נפילות של שברי יירוט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-177",
       "published_at": "2026-12-06T07:53:19+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-downs-another-houthi-drone-targeting-riyadh-region",
       "published_at": "2026-12-06T07:10:30+00:00"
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
     "id": "YEMEN-12061857-04",
     "title": "התרעת טילים ויירוט מעל ריאד במהלך הופעה",
     "summary": "אזעקות מוקדמות ופיצוץ שנבע מיירוט טיל בליסטי ששוגר מתימן גרמו להפסקה זמנית של הופעה בריאד.",
     "axis": "סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-05T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-05T17:55:33+00:00",
     "last_update_at": "2026-12-05T18:57:01+00:00",
     "what_is_not_verified": "סוג הטיל המדויק ומקום הנפילה של השברים",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthi-missile-alert-interrupts-assala-concert-riyadh",
       "published_at": "2026-12-05T17:55:33+00:00"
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
     "id": "YEMEN-12061857-05",
     "title": "תקיפות של כוחות הממשלה נגד עמדות חות'יות ומערכה בתעז",
     "summary": "דווח על 767 פעולות תקיפה של הכוחות המזוינים נגד החות'ים, במקביל לתקיפות כטב\"מים חות'יים על שכונות מגורים בתעז שבהן נפצעו עשרים וחמישה בני אדם, לצד מתקפה צבאית של החות'ים באזור.",
     "axis": "פנים-תימני",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-06T15:01:42+00:00",
     "last_update_at": "2026-12-06T17:37:13+00:00",
     "what_is_not_verified": "מספר התקיפות הכולל המדויק ומספר הנפגעים המלא בתעז",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_fdee1c1ae66785ca",
       "url": "https://www.sabanew.net/viewstory/157241",
       "published_at": "2026-12-06T17:37:13+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_66e538d2351e3b74",
       "url": "https://www.sabanew.net/viewstory/157235",
       "published_at": "2026-12-06T16:47:59+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_aa70fd4d8c070e16",
       "url": "https://www.sabanew.net/viewstory/157232",
       "published_at": "2026-12-06T16:12:55+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_fdee1c1ae66785ca",
       "url": "https://www.newarab.com/news/hans-grundberg-efforts-made-de-escalate-conflict-yemen",
       "published_at": "2026-12-06T15:01:42+00:00"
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
     "id": "YEMEN-12061857-06",
     "title": "אזהרת שליח האו\"ם מגלישה למלחמה כוללת",
     "summary": "שליח האו\"ם לתימן, האנס גרונדברג, התריע כי תימן שבה למלחמה בהיקף מלא בעקבות קריסת השקט שנשמר שנים, וקרא להפסקת המתקפה בתעז ולמניעת הסלמה אזורית.",
     "axis": "תימן - דיפלומטיה בין-לאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T15:01:42+00:00",
     "last_update_at": "2026-12-06T15:01:42+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/hans-grundberg-efforts-made-de-escalate-conflict-yemen",
       "published_at": "2026-12-06T15:01:42+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12061857-07",
     "title": "שיחות דיפלומטיות בין סעודיה לאיראן על רקע ההסלמה",
     "summary": "שרי החוץ של איראן וערב הסעודית נועדו בדוחה על רקע הלחימה המתעצמת מול החות'ים, כאשר סעודיה דורשת צעדים מעשיים ולא רק הצהרות לבלימת התקיפות.",
     "axis": "סעודיה - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T15:36:18+00:00",
     "last_update_at": "2026-12-06T15:41:49+00:00",
     "what_is_not_verified": "האם הושגו הבנות מעשיות כלשהן בשיחות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-saudi-top-diplomats-meet-doha",
       "published_at": "2026-12-06T15:41:49+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/saudi-arabia-seeks-partnership-iran-demands-action-and-not-just-words",
       "published_at": "2026-12-06T15:36:18+00:00"
      }
     ],
     "places": [
      {
       "name": "דוחה, קטר",
       "lat": 25.2856,
       "lon": 51.5264
      }
     ]
    }
   ],
   "not_verified": [
    "מידת הנזק המדויקת שנגרמה למגדל פייסליה בריאד",
    "מספר הנפגעים המדויק בתקיפות בצנעא ובתעז",
    "נכונות הטענה הסעודית בנוגע למספר פעולות התקיפה הכולל (767)"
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
     "value": 3.2856,
     "unit": "ILS",
     "change_pct": 0.58,
     "source_id": "src_ecb",
     "as_of": "2026-12-04T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "תגובה על תקיפות הקואליציה בצנעא ועל פגיעה במתקן נפט",
      "הטלת אימה על משקיעים זרים ופגיעה במרכז העסקי בריאד"
     ],
     "inferred": [
      "הרתעת סעודיה מהמשך תקיפות בתימן",
      "חיזוק העמדה הצבאית והטריטוריאלית באזורי החוף ופנים המדינה"
     ],
     "forecast": [
      "המשך ניסיונות שיגור כטב\"מים וטילים לעבר ערים וסמלי שלטון בסעודיה"
     ]
    },
    {
     "actor": "ערב הסעודית והקואליציה",
     "declared": [
      "הגנה על שטח הממלכה ויירוט איומים אוויריים",
      "דרישה מאיראן לנקוט מעשים ולא רק מילים לבלימת התוקפנות החות'ית"
     ],
     "inferred": [
      "שמירה על יציבות כלכלית ומניעת פגיעה במרכזי העסקים",
      "הפעלת לחץ צבאי ודיפלומטי על צנעא וטהראן להשבת הרגיעה"
     ],
     "forecast": [
      "המשך תקיפות אוויריות על מוקדי שלטון ותשתית של החות'ים בתימן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/news/saudi-arabia-seeks-partnership-iran-demands-action-and-not-just-words",
     "accessed_at": "2026-12-06T18:57:01+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/iran-saudi-top-diplomats-meet-doha",
     "accessed_at": "2026-12-06T18:57:01+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157232",
     "accessed_at": "2026-12-06T18:57:01+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50217",
     "accessed_at": "2026-12-06T18:57:01+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-05T08:25:29+00:00",
  "changes": {
   "YEMEN-12061857-01": {
    "kind": "new"
   },
   "YEMEN-12061857-02": {
    "kind": "new"
   },
   "YEMEN-12061857-03": {
    "kind": "new"
   },
   "YEMEN-12061857-04": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "יירוט טילים וכלי טיס בלתי מאוישים ששוגרו על ידי החות'ים לעבר ריאד",
    "score": 1.0
   },
   "YEMEN-12061857-05": {
    "kind": "new"
   },
   "YEMEN-12061857-06": {
    "kind": "new"
   },
   "YEMEN-12061857-07": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-07T1140__iran-202612071140.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-07T11:40:34+00:00",
   "window": {
    "from": "2026-12-06T11:40:34+00:00",
    "to": "2026-12-07T11:40:34+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "iran-202612071140"
   },
   "summary": "העימות בין איראן לבין ישראל וארה\"ב נמשך במישור המדיני, הצבאי והתודעתי, תוך חיכוך ימי ואווירי במפרץ ובמצר הורמוז. במקביל, שלוחות איראן ממשיכות בפעילות התקפית באזור המפרץ ובלבנון, בעוד האסדרה הפוליטית בישראל מעוררת דיונים סוערים סביב האפשרות של תקיפה משותפת נגד איראן.",
   "fronts": [
    {
     "name": "ציר איראן - ישראל וארה\"ב",
     "status": "פעיל ומתוח"
    },
    {
     "name": "ציר שלוחות איראן במפרץ",
     "status": "פעיל"
    }
   ],
   "events": [
    {
     "id": "IRAN-12071140-01",
     "title": "הפלת מטוס F-16 אמריקאי סמוך למצר הורמוז",
     "summary": "מטוס קרב אמריקאי מסוג F-16 הופל או נאלץ לנטוש סמוך למצר הורמוז עקב זיהוי שגוי ואש של כלי טיס אמריקאי אחר, לאחר פעילות של משמרות המהפכה באזור.",
     "axis": "ארה\"ב מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T20:41:25+00:00",
     "last_update_at": "2026-12-07T10:49:32+00:00",
     "what_is_not_verified": "הערכה ראשונית לפיה איראן הפילה את המטוס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_73c811b9528ac3c7",
       "url": "https://www.bbc.co.uk/news/articles/cje39dnq1lplo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-07T10:49:32+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_687d2d9c39c8c9db",
       "url": "https://www.theguardian.com/us-news/2026/dec/06/f-16-downing-incorrect-targeting",
       "published_at": "2026-12-06T23:12:36+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_dec62880c6740532",
       "url": "https://www.al-monitor.com/originals/2026/12/another-american-aircraft-brought-down-us-f-16-jet-near-strait-hormuz-us-military",
       "published_at": "2026-12-06T21:46:30+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_773e1b67707e9065",
       "url": "https://www.ynet.co.il/news/article/b1qkf00zlqg",
       "published_at": "2026-12-06T21:03:12+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_73c811b9528ac3c7",
       "url": "https://t.me/alexmehacarmel/50225",
       "published_at": "2026-12-06T20:41:25+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12071140-02",
     "title": "תקיפת כטב\"ם של החות'ים על מגדל באל-פייסליה בריאד",
     "summary": "כטב\"ם פגע במגדל איוש מרכזי בריאד כחלק מתקיפות של המיליציה בתימן.",
     "axis": "שלוחות איראן מול המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T20:46:29+00:00",
     "last_update_at": "2026-12-07T01:05:11+00:00",
     "what_is_not_verified": "לא מאומתים פרטים מלאים על מלוא הנזק מעבר לדיווח הרשמי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
       "published_at": "2026-12-07T01:05:11+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/riyadhs-iconic-faisaliah-tower-struck-drone-houthi-attack",
       "published_at": "2026-12-06T20:46:29+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    }
   ],
   "not_verified": [
    "האם התקיימו מגעים רשמיים בין איראן לבריטניה בנוגע למשא ומתן עם ארה\"ב",
    "הזהות המדויקת של החוליה שחוסלה בדרום סוריה והכוונתה האיראנית האפשרית",
    "הטענות ההדדיות בישראל בנוגע לדחיפת או בלימת תקיפה צבאית באיראן"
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
     "value": 3.2856,
     "unit": "ILS",
     "change_pct": 0.58,
     "source_id": "src_ecb",
     "as_of": "2026-12-04T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "מוכנות להגנה עצמית ואי-פחד משולחן המשא ומתן",
      "דחיית מעורבות אירופית בתיווך מול ארה\"ב"
     ],
     "inferred": [
      "הסתמכות על שלוחות אזוריות להפעלת לחץ",
      "התמודדות עם משבר אנרגיה וכלכלה פנימי חמור"
     ],
     "forecast": [
      "המשך לחץ כלכלי וצבאי מול נוכחות ארה\"ב וישראל באזור"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מחלוקות פנימיות סביב האפשרות של פעולה צבאית באיראן"
     ],
     "inferred": [
      "בחינת אפשרויות תקיפה בשיתוף פעולה עם ארצות הברית"
     ],
     "forecast": [
      "הכרעות ביטחוניות של הדרג המדיני החדש בסוגיית הגרעין האיראני"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "ניהול חקירה סביב תקריות אש כוחותינו באזור מצר הורמוז"
     ],
     "inferred": [
      "שמירת נוכחות צבאית ואווירית להגנה על נתיבי שיט וכוחות"
     ],
     "forecast": [
      "המשך תיאום אבטחה אזורית מול פעילות איראן ושלוחותיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/riyadhs-iconic-faisaliah-tower-struck-drone-houthi-attack",
     "accessed_at": "2026-12-07T11:40:34+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cje39dnq1lplo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-07T11:40:34+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
     "accessed_at": "2026-12-07T11:40:34+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50225",
     "accessed_at": "2026-12-07T11:40:34+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/b1qkf00zlqg",
     "accessed_at": "2026-12-07T11:40:34+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-06T18:51:04+00:00",
  "changes": {
   "IRAN-12071140-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "הפלת מטוס קרב אמריקני ליד מצר הורמוז וחקירת נסיבות האירוע",
    "score": 0.65
   },
   "IRAN-12071140-02": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-07T0920__ukraine-202612070920.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-07T09:20:01+00:00",
   "window": {
    "from": "2026-12-06T09:20:01+00:00",
    "to": "2026-12-07T09:20:01+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612070920"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת בעצימות גבוהה בדגש על תקיפות אוויריות, שימוש בכטב\"מים וקרבות עזים בחזיתות המזרחיות, תוך כדי שרוסיה תוקפת תשתיות ואזורים עירוניים באוקראינה. במקביל, מתקיימים מאמצים דיפלומטיים בינלאומיים שבהם מעורבות ארצות הברית ומדינות אירופה לגיבוש מתווה עתידי למשא ומתן והסרת סנקציות אפשרית במקרה של הפסקת אש. נשיא אוקראינה מרחיב את פעילותו המדינית ומבקש חיזוק בערבויות ביטחוניות מול בעלות ברית מערביות.",
   "fronts": [
    {
     "name": "חזית המזרח (פוקרובסק, קוסטנטיניבקה)",
     "status": "פעילה ועקובה מדם עם מאות עימותים ביממה"
    },
    {
     "name": "חזית התשתיות והערים (חרקוב, קייב, אזור בלגורוד)",
     "status": "תחת מתקפות כטב\"מים וטילים בלתי פוסקות"
    },
    {
     "name": "הזירה הימית והבינלאומית",
     "status": "מתיחות סביב חופש השיט והגנת תשתיות ימיות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12070920-01",
     "title": "מעצר אזרח זר ברוסיה בחשד לתכנון פיצוץ באתר אנרגיה",
     "summary": "רשויות הביטחון ברוסיה עצרו אזרח זר בחשד שתכנן לפוצץ מתקן אנרגיה, והעצור הודה בשיתוף פעולה עם שירותי הביון של אוקראינה.",
     "axis": "תקיפות וסיכולים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T09:17:43+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T09:17:43+00:00",
     "last_update_at": "2026-12-07T09:17:43+00:00",
     "what_is_not_verified": "אמיתות החשדות וההודאה של העצור אינן מאומתות ממקור בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_665156be09ddafdb",
       "url": "https://tass.com/society/2230601",
       "published_at": "2026-12-07T09:17:43+00:00"
      }
     ],
     "places": [
      {
       "name": "מרכז רוסיה",
       "lat": 43.6712,
       "lon": 40.3067
      }
     ]
    },
    {
     "id": "UKRAINE-12070920-02",
     "title": "תקיפות רוסיות על מתקנים באוקראינה",
     "summary": "כוחות רוסיים תקפו מתקן לתיקון ספינות נחיתה ומנופים, וכן פגעו במבנים אדמיניסטרטיביים ובאזורי מגורים בערים שונות באוקראינה.",
     "axis": "חזית הלחימה האווירית והקרקעית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T08:16:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T08:16:00+00:00",
     "last_update_at": "2026-12-07T09:10:45+00:00",
     "what_is_not_verified": "היקף הנזק המלא והנפגעים טרם סוכמו באופן סופי בכל האתרים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_83d387be9cd397b8",
       "url": "https://tass.com/politics/2230591",
       "published_at": "2026-12-07T09:10:45+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_a6da9cdc3bb1d351",
       "url": "https://www.ukrinform.net/rubric-ato/4192455-russian-forces-strike-administrative-building-in-kharkiv-two-people-injured.html",
       "published_at": "2026-12-07T08:24:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_768c17c0c140db4d",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/07/8066399/",
       "published_at": "2026-12-07T08:16:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קריבי ריה, אוקראינה",
       "lat": 47.9103,
       "lon": 33.3918
      },
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      },
      {
       "name": "איזיום, אוקראינה",
       "lat": 49.1913,
       "lon": 37.2784
      }
     ]
    },
    {
     "id": "UKRAINE-12070920-03",
     "title": "פגיעות ויירוטי כטב\"מים ורקטות",
     "summary": "הגנה האווירית הרוסית והאוקראינית דיווחו על יירוטים נרחבים של כטב\"מים וטילים בשטחי שתי המדינות.",
     "axis": "הגנה אווירית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T08:05:06+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T08:05:06+00:00",
     "last_update_at": "2026-12-07T09:05:30+00:00",
     "what_is_not_verified": "נתוני היירוטים והנפגעים המדויקים מבוססים על דיווחים רשמיים של הצדדים בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_2cdee565e68733f2",
       "url": "https://tass.com/emergencies/2230587",
       "published_at": "2026-12-07T09:05:30+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "fh_beb85a78f15165f1",
       "url": "https://tass.com/defense/2230581",
       "published_at": "2026-12-07T08:40:21+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "fh_48333a1d1d3147fe",
       "url": "https://tass.com/politics/2230573",
       "published_at": "2026-12-07T08:05:06+00:00"
      }
     ],
     "places": [
      {
       "name": "בלגורוד, רוסיה",
       "lat": 50.5956,
       "lon": 36.5873
      },
      {
       "name": "טגאנרוג, רוסיה",
       "lat": 47.2155,
       "lon": 38.9284
      }
     ]
    },
    {
     "id": "UKRAINE-12070920-04",
     "title": "היערכות אירופית ואמריקאית לדיונים על סנקציות והפסקת אש",
     "summary": "גורמים באירופה ובארצות הברית דנים במנגנונים להסרת סנקציות מרוסיה לאחר הפסקת אש, לצד גיבוש צוותי משא ומתן עתידיים.",
     "axis": "דיפלומטיה ומשא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T09:10:33+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T09:10:33+00:00",
     "last_update_at": "2026-12-07T09:10:33+00:00",
     "what_is_not_verified": "לוחות הזמנים וההסכמות המדויקות בין ארצות הברית לאירופה טרם אושרו רשמית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/07/europe-ready-to-discuss-lifting-sanctions-on-russia-but-only-after-a-ceasefire",
       "published_at": "2026-12-07T09:10:33+00:00"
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
     "id": "UKRAINE-12070920-05",
     "title": "אזהרת נשיא אוקראינה מפני פגיעה בשווקים הפיננסיים של בריטניה",
     "summary": "נשיא אוקראינה וולודימיר זלנסקי הזהיר במהלך ביקורו בלונדון כי רוסיה מתכננת מתקפות היברידיות נגד השווקים הפיננסיים בבריטניה.",
     "axis": "דיפלומטיה ולחץ בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T07:41:57+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T07:41:57+00:00",
     "last_update_at": "2026-12-07T09:14:46+00:00",
     "what_is_not_verified": "קיומן של תוכניות רוסיות ספציפיות לפגיעה פיננסית אינו מאומת ממקור עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/politics/live/2026/dec/07/ukraine-zelenskyy-burnham-european-partnership-bill-manchester-city-report-latest-news-updates",
       "published_at": "2026-12-07T09:14:46+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4192453-zelensky-warns-uk-that-russia-is-planning-hybrid-attacks-on-financial-markets.html",
       "published_at": "2026-12-07T08:02:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/crwy4j7yvw4do?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-07T07:41:57+00:00"
      }
     ],
     "places": [
      {
       "name": "לונדון, הממלכה המאוחדת",
       "lat": 51.5074,
       "lon": -0.1278
      }
     ]
    }
   ],
   "not_verified": [
    "טענות על היקף הנפגעים המדויק בצד הרוסי והאוקראיני המדווחים בידי גורמים רשמיים שונים",
    "קיומן של תוכניות פעולה רוסיות מדויקות לתקיפת השווקים הפיננסיים בבריטניה",
    "לוחות הזמנים וההיתכנות של מנגנוני הסרת הסנקציות האירופיים"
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
     "value": 1.0801,
     "unit": "USD",
     "change_pct": -0.24,
     "source_id": "src_ecb",
     "as_of": "2026-12-04T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "פגיעה ביכולות הצבאיות של אוקראינה",
      "נטרול תשתיות תומכות לחימה"
     ],
     "inferred": [
      "שחיקת התשתיות האזרחיות והכלכליות של אוקראינה",
      "המשך לחץ צבאי להתקדמות בקרקע"
     ],
     "forecast": [
      "המשך מתקפות אוויריות על ערים ותשתיות אוקראיניות",
      "הקשחת עמדות במשא ומתן עתידי"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "קבלת ערבויות ביטחוניות מערביות חזקות",
      "הגנה על ריבונותה ודחיית האיומים הרוסיים"
     ],
     "inferred": [
      "גיוס תמיכה בינלאומית רחבה וסיוע כלכלי וצבאי נוסף",
      "תגובה צבאית אפשרית כנגד נכסים ימיים ויעדים רוסיים"
     ],
     "forecast": [
      "המשך מאמצים להשגת סיוע צבאי מתקדם",
      "הידוק שיתוף הפעולה הביטחוני עם בריטניה ואירופה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/crwy4j7yvw4do?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-07T09:20:01+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/politics/live/2026/dec/07/ukraine-zelenskyy-burnham-european-partnership-bill-manchester-city-report-latest-news-updates",
     "accessed_at": "2026-12-07T09:20:01+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/07/europe-ready-to-discuss-lifting-sanctions-on-russia-but-only-after-a-ceasefire",
     "accessed_at": "2026-12-07T09:20:01+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/07/8066399/",
     "accessed_at": "2026-12-07T09:20:01+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2230573",
     "accessed_at": "2026-12-07T09:20:01+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4192453-zelensky-warns-uk-that-russia-is-planning-hybrid-attacks-on-financial-markets.html",
     "accessed_at": "2026-12-07T09:20:01+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-06T18:53:11+00:00",
  "changes": {
   "UKRAINE-12070920-01": {
    "kind": "new"
   },
   "UKRAINE-12070920-02": {
    "kind": "new"
   },
   "UKRAINE-12070920-03": {
    "kind": "new"
   },
   "UKRAINE-12070920-04": {
    "kind": "possible",
    "prev": "גיבוש מנגנון אירופי להחזרה מהירה של סנקציות במסגרת הסכם שלום עתידי",
    "score": 0.633
   },
   "UKRAINE-12070920-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "ביקור נשיא אוקראינה בבריטניה ומפגש עם טייסים אוקראינים",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-06T1859__north-202612061859.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-06T18:59:05+00:00",
   "window": {
    "from": "2026-12-05T18:59:05+00:00",
    "to": "2026-12-06T18:59:05+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612061859"
   },
   "summary": "הזירה הלבנונית מאופיינת בהסלמה פנימית חמורה ובעימותים אלימים בין תומכי חיזבאללה לכוחות הביטחון והצבא, על רקע ניסיונות הממשלה להגביל את מעמדו של הארגון. במקביל, בגבול ישראל-סוריה נמשכת דריכות ביטחונית גבוהה שבאה לידי ביטוי בסיכול חוליות חמושות בידי כוחות צה\"ל. בזירה הפנים-סורית נמשכים מאמצי המשטר החדש לבסס ריבונות, לחקור פשעי עבר של משטר אסד ולקדם יחסים מדיניים באזור.",
   "fronts": [
    {
     "name": "פנים-לבנון (חיזבאללה מול ממשלת וצבא לבנון)",
     "status": "מתיחות פנימית גוברת, הפגנות אלימות וחסימות כבישים שגובות עשרות נפגעים מכוחות הביטחון"
    },
    {
     "name": "גבול ישראל-סוריה",
     "status": "היתקלויות נקודתיות וסיכול חוליות חמושות על ידי צה\"ל בסמוך לגדר"
    },
    {
     "name": "הזירה הפנים-סורית",
     "status": "ייצוב שלטוני לאחר נפילת משטר אסד, חשיפת פשעי עבר ותיאום ביטחוני וכלכלי אזורי"
    }
   ],
   "events": [
    {
     "id": "NORTH-12061859-01",
     "title": "התנגשויות אלימות בין תומכי חיזבאללה לכוחות הביטחון של לבנון במספר מוקדים",
     "summary": "עימותים פרצו בין מפגינים תומכי חיזבאללה לבין חיילי צבא לבנון ושוטרים, שכללו ירי זיקוקים, הבערת צמיגים, חסימות כבישים ופציעת עשרות אנשי ביטחון. ההפגנות החלו לאחר החלטת הממשלה להעביר למועצה המשפטית תיק של חשודים בהברחת חומרי נפץ.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-05T19:27:20+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-05T19:27:20+00:00",
     "last_update_at": "2026-12-06T18:58:20+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק מקרב כוחות הביטחון שנוי במחלוקת בין הדיווחים (מעל 111, כ-80 או 46 פצועים).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50221",
       "published_at": "2026-12-06T18:58:20+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/lebanon-says-over-111-soldiers-police-officers-injured-in-protests-by-hezbollah-supporters/4149786",
       "published_at": "2026-12-06T18:20:55+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134860",
       "published_at": "2026-12-06T18:08:55+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134858",
       "published_at": "2026-12-06T17:05:41+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/lebanons-aoun-warns-against-escalation-pro-hezbollah-protests-flare",
       "published_at": "2026-12-06T15:30:24+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/971358/lebanons-political-and-military-leadership-steps-in-as-street-tensions/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971358",
       "published_at": "2026-12-06T15:10:00+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/features/2026/12/6/existential-protests-continue-in-beirut-over-hezbollah-explosives-case?traffic_source=rss",
       "published_at": "2026-12-06T13:08:52+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971352/hezbollah-suspends-protests-and-road-closures-along-beirut-airport-roa/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971352",
       "published_at": "2026-12-06T11:25:42+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971347/salam-rejects-rioting-fireworks-and-attacks-on-security-forces/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971347",
       "published_at": "2026-12-06T10:59:02+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/hezbollah-vows-to-protest-lebanon-govt-indefinitely-as-violence-flares",
       "published_at": "2026-12-06T09:55:01+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/lebanons-aoun-urges-de-escalation-after-days-protests-hezbollah-supporters",
       "published_at": "2026-12-06T09:46:28+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261205-hezbollah-chief-vows-to-protest-lebanese-government-indefinitely-as-violence-flares",
       "published_at": "2026-12-05T19:27:20+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "בעלבכ, לבנון",
       "lat": 34.0097,
       "lon": 36.2117
      },
      {
       "name": "נבטיה, לבנון",
       "lat": 33.3812,
       "lon": 35.4825
      }
     ]
    },
    {
     "id": "NORTH-12061859-02",
     "title": "סיכול חוליה של שישה חמושים בגבול סוריה בידי כוחות צה\"ל",
     "summary": "כוחות מילואים ומסוקי קרב של צה\"ל זיהו וחיסלו חוליה בת שישה מחבלים חמושים בדרום רמת הגולן בסמוך לגבול סוריה. במהלך חילופי האש נפגע אחד ממסוקי הקרב אך המשיך במשימתו.",
     "axis": "גבול ישראל-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-05T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-05T17:46:39+00:00",
     "last_update_at": "2026-12-06T12:30:15+00:00",
     "what_is_not_verified": "השיוך הארגוני המדויק של ששת החמושים לא צוין במקורות.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25785",
       "published_at": "2026-12-06T12:30:15+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383964676",
       "published_at": "2026-12-06T03:50:00+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95235",
       "published_at": "2026-12-05T17:47:58+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25782",
       "published_at": "2026-12-05T17:46:39+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12061859-03",
     "title": "מעצר קצין לשעבר וחשודים נוספים בחשיפת קבר אחים בקוניטרה",
     "summary": "פיקוד ביטחון הפנים בקוניטרה הודיע על מעצר חמישה מעורבים, בהם אלוף-משנה לשעבר בצבא המשטר הקודם, בחשד לאחריות לטבח משפחה בסוף שנת 2013, לצד איתור שרידי הגופות בקבר אחים.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T15:00:59+00:00",
     "last_update_at": "2026-12-06T15:00:59+00:00",
     "what_is_not_verified": "פסיקה שיפוטית סופית בנוגע לחשודים שנמסרו להמשך חקירה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/quneitra-five-arrested-over-family-massacre-mass-grave-found/",
       "published_at": "2026-12-06T15:00:59+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12061859-04",
     "title": "שיחת תיאום בין נשיא סוריה לראש ממשלת עיראק",
     "summary": "נשיא סוריה שוחח טלפונית עם ראש ממשלת עיראק על שיתוף פעולה בילטרלי, קידום הביטחון האזורי, הרגעת מתיחויות, והיבטים כלכליים כגון ייצוא נפט עיראקי דרך צינור בניאס.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T17:22:14+00:00",
     "last_update_at": "2026-12-06T17:22:14+00:00",
     "what_is_not_verified": "לוחות זמנים מעשיים ליישום ההסכמים הכלכליים והנפט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syrias-al-sharaa-discusses-enhancing-cooperation-iraq",
       "published_at": "2026-12-06T17:22:14+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12061859-05",
     "title": "הכחשת צבא לבנון בדבר העברת רשימת מבוקשים לחיזבאללה",
     "summary": "גורמים בצבא לבנון הכחישו טענות על מסירת רשימה של עשרות מבוקשים לידי חיזבאללה, והדגישו כי הצבא מנהל את המעצרים ואת איתור החשודים באופן עצמאי.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T13:34:25+00:00",
     "last_update_at": "2026-12-06T13:34:25+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971367/army-denies-handing-hezbollah-list-of-68-wanted-individuals-lbci-sourc/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971367",
       "published_at": "2026-12-06T13:34:25+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר הנפגעים המדויק בקרב חיילי צבא לבנון ושוטרי כוחות ביטחון הפנים (משתנה בין 46 ל-111 בדיווחים שונים)",
    "הטענה כי צבא לבנון העביר לחיזבאללה רשימה של שישים ושמונה מבוקשים (הוכחשה רשמית על ידי הצבא)",
    "הזהות וההשתייכות הארגונית של ששת המחבלים שחוסלו ברמת הגולן"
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
     "value": 3.2856,
     "unit": "ILS",
     "change_pct": 0.58,
     "source_id": "src_ecb",
     "as_of": "2026-12-04T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך מחאה אזרחית ללא הגבלת זמן נגד החלטות ממשלת לבנון",
      "שמירה על כך שאין עימות ישיר מול אף רכיב פנים-לבנוני"
     ],
     "inferred": [
      "הסטת תשומת הלב מהפגיעה הצבאית הקשה שספג לעבר מאבק פוליטי פנימי",
      "בלימת ניסיונות הממשלה בביירות להגביל את נשקו ותנועותיו ולהגדירו כבלתי חוקי"
     ],
     "forecast": [
      "המשך הפעלת לחץ רחוב נקודתי תוך ניסיון להימנע מגלישה למלחמת אזרחים כוללת"
     ]
    },
    {
     "actor": "ממשלת וצבא לבנון",
     "declared": [
      "הגנה על הזכות להפגנה שקטה לצד איסור מוחלט על התפרעויות ואלימות",
      "אכיפת החלטות הממשלה והחוק באמצעות כוחות הביטחון והרשות השופטת"
     ],
     "inferred": [
      "חיזוק הריבונות הממלכתית וצמצום כוחו הצבאי והפוליטי העצמאי של חיזבאללה",
      "הפגנת עמידה איתנה וסמכות מול לחצים ואיומים מבית"
     ],
     "forecast": [
      "המשך פריסת כוחות צבא ומשטרה במוקדי חיכוך ומעצר מפרי סדר לצד ניסיונות הידברות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [],
     "inferred": [
      "הגנה על מרחב גבול רמת הגולן ומניעת חדירת גורמים חמושים מסוריה",
      "תגובה מבצעית מהירה וחיסול איומים סמוך לגבול באמצעות הפעלת כוחות קרקעיים ומסוקי קרב"
     ],
     "forecast": [
      "שמירה על כוננות מוגברת בגבול הצפוני וסיכול מיידי של כל ניסיון התקרבות חמוש"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/features/2026/12/6/existential-protests-continue-in-beirut-over-hezbollah-explosives-case?traffic_source=rss",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/lebanons-aoun-urges-de-escalation-after-days-protests-hezbollah-supporters",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/lebanon-says-over-111-soldiers-police-officers-injured-in-protests-by-hezbollah-supporters/4149786",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/quneitra-five-arrested-over-family-massacre-mass-grave-found/",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261205-hezbollah-chief-vows-to-protest-lebanese-government-indefinitely-as-violence-flares",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/971367/army-denies-handing-hezbollah-list-of-68-wanted-individuals-lbci-sourc/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971367",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syrias-al-sharaa-discusses-enhancing-cooperation-iraq",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134858",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50221",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25782",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95235",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383964676",
     "accessed_at": "2026-12-06T18:59:05+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-06T00:44:44+00:00",
  "changes": {
   "NORTH-12061859-01": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "ראש ממשלת לבנון נואף סלאם מגנה את האלימות ומסרב לבטל החלטות ממשלתיות",
    "score": 0.817
   },
   "NORTH-12061859-02": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "סיכול חוליית חמושים בדרום סוריה ליד גבול ישראל",
    "score": 1.0
   },
   "NORTH-12061859-03": {
    "kind": "new"
   },
   "NORTH-12061859-04": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "שיחה בין נשיא סוריה לראש ממשלת עיראק על ביטחון האזור",
    "score": 0.65
   },
   "NORTH-12061859-05": {
    "kind": "new"
   }
  }
 }
};

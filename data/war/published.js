/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-08T0040__yemen-202612080040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-08T00:40:37+00:00",
   "window": {
    "from": "2026-12-07T00:40:37+00:00",
    "to": "2026-12-08T00:40:37+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612080040"
   },
   "summary": "הלחימה בזירת תימן והחות'ים מתאפיינת בהסלמה משמעותית, הכוללת שיגור כטב\"מים וטילים מצד החות'ים לעבר מטרות אסטרטגיות וסמליליות בסעודיה (כגון ריאד ואיי פרסאן), לצד תקיפות נגד ותגובות של הקואליציה בראשות סעודיה בתוך תימן. הלחימה פוגעת בתשתיות אזרחיות ובביטחון האזור, תוך מעורבות של גורמים בינלאומיים ואזוריים בנסיונות התמודדות עם האיום.",
   "fronts": [
    {
     "name": "החזית הסעודית-חות'ית (פנים סעודיה)",
     "status": "פעילה עם תקיפות אוויריות ושיגורי טילים וכטב\"מים"
    },
    {
     "name": "זירת פנים תימן",
     "status": "פעילה עם עימותים קרקעיים ותקיפות אוויריות"
    },
    {
     "name": "הזירה הימית (הים האדום ובאב אל-מנדב)",
     "status": "פעילה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12080040-01",
     "title": "תקיפת מגדל אל-פיציליה בריאד ותחנת כוח באיי פרסאן",
     "summary": "החות'ים תקפו את מגדל אל-פיציליה בבירת סעודיה ריאד ואת תחנת הכוח באי פרסאן בים האדום.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T00:36:03+00:00",
     "last_update_at": "2026-12-07T22:06:31+00:00",
     "what_is_not_verified": "היקף הנזק המדויק מעבר לדיווחים רשמיים ושל עדי ראייה",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
       "published_at": "2026-12-07T22:06:31+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-strike-saudi-skyscraper-red-sea-power-plant",
       "published_at": "2026-12-07T00:36:03+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "אי פרסאן, סעודיה",
       "lat": 16.7379,
       "lon": 41.908
      }
     ]
    },
    {
     "id": "YEMEN-12080040-02",
     "title": "יירוט טילים וכטב\"מים של החות'ים על ידי הקואליציה",
     "summary": "הקואליציה בהובלת סעודיה דיווחה על יירוט והשמדת טילים בליסטיים וכטב\"מים שכוון לעבר ריאד והאזור המערבי.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T14:42:33+00:00",
     "last_update_at": "2026-12-07T21:27:30+00:00",
     "what_is_not_verified": "לא מאומת האם היו נפגעים נוספים בשטחי היירוט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_7f01a0c4dc1a6115",
       "url": "https://www.sabanew.net/viewstory/157322",
       "published_at": "2026-12-07T21:27:30+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_7016b66cb9d23b70",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-houthi-missile-targeting-riyadh",
       "published_at": "2026-12-07T21:02:48+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_652548e2fdf9e3cf",
       "url": "https://www.sabanew.net/viewstory/157301",
       "published_at": "2026-12-07T14:42:33+00:00"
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
     "id": "YEMEN-12080040-03",
     "title": "תקיפות אוויריות של סעודיה בתימן והרוגים",
     "summary": "החות'ים דיווחו שתקיפות אוויריות סעודיות הרגו תשעה בני אדם בצנעא, תעז, דאלע ואִיבּ.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T21:30:26+00:00",
     "last_update_at": "2026-12-07T21:30:26+00:00",
     "what_is_not_verified": "טענות החות'ים לגבי נסיבות הנפגעים וההרוגים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-say-saudi-strikes-kill-9-after-riyadh-skyscraper-hit",
       "published_at": "2026-12-07T21:30:26+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      },
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12080040-04",
     "title": "הרוגים בסוריה ובדיקות לגבי מעורבות החות'ים",
     "summary": "בכירים בצבא סוריה נהרגו בסעודיה; משרד ההגנה טען שמדובר בתרגיל משותף, בעוד דיווחים אחרים טענו שמדובר בטיל של החות'ים.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T14:06:14+00:00",
     "last_update_at": "2026-12-07T14:06:14+00:00",
     "what_is_not_verified": "הטענה לפיה קצינים סורים נהרגו מתקיפת טיל חות'ית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/analysis/two-years-after-assad-how-syria-rewriting-its-foreign-policy",
       "published_at": "2026-12-07T14:06:14+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת מקורות חות'ים על פגיעה במטוס תובלה אוקראיני בערב הסעודית",
    "הטענה לפיה ארבעה קצינים סורים נהרגו כתוצאה מפגיעת טיל חות'י ולא מתרגיל משותף",
    "דיווחים חות'ים על יירוט חמישה כטב\"מים סעודיים מעל צנעא ועמראן"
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
     "value": 3.2968,
     "unit": "ILS",
     "change_pct": 0.34,
     "source_id": "src_ecb",
     "as_of": "2026-12-07T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "תגובה על תקיפות סעודיות בתימן",
      "פגיעה ביעדים סמליליים ואסטרטגיים בסעודיה"
     ],
     "inferred": [
      "שחיקת תמונת הביטחון והכלכלה של סעודיה",
      "הפגנת יכולות צבאיות מתקדמות מול הקואליציה"
     ],
     "forecast": [
      "המשך שיגור טילים וכטב\"מים לעבר יעדים בסעודיה",
      "החרפת העימות מול הקואליציה בתימן"
     ]
    },
    {
     "actor": "הקואליציה בראשות סעודיה",
     "declared": [
      "הגנה על שטחי הממלכה ויירוט איומים",
      "סיכול תשתיות צבאיות של החות'ים בתימן"
     ],
     "inferred": [
      "שמירה על רציפות כלכלית ומוניטין ביטחוני למרות התקיפות",
      "בלימת ההתעצמות של החות'ים"
     ],
     "forecast": [
      "המשך תקיפות נגד בתימן",
      "חיזוק מערכות ההגנה האווירית והתיאום הבינלאומי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-say-saudi-strikes-kill-9-after-riyadh-skyscraper-hit",
     "accessed_at": "2026-12-08T00:40:37+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
     "accessed_at": "2026-12-08T00:40:37+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-houthi-missile-targeting-riyadh",
     "accessed_at": "2026-12-08T00:40:37+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/analysis/two-years-after-assad-how-syria-rewriting-its-foreign-policy",
     "accessed_at": "2026-12-08T00:40:37+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157301",
     "accessed_at": "2026-12-08T00:40:37+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-07T12:19:43+00:00",
  "changes": {
   "YEMEN-12080040-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת תחנת כוח באי סעודי בים האדום",
    "score": 1.0
   },
   "YEMEN-12080040-02": {
    "kind": "new"
   },
   "YEMEN-12080040-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "תקיפות אוויריות של הקואליציה בתימן",
    "score": 1.0
   },
   "YEMEN-12080040-04": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-07T2359__iran-202612072359.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-07T23:59:46+00:00",
   "window": {
    "from": "2026-12-06T23:59:46+00:00",
    "to": "2026-12-07T23:59:46+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612072359"
   },
   "summary": "העימות בין איראן לבין ארה\"ב וישראל מתמקד בהסלמה בנתיבי השיט במצר הורמוז, לצד חילופי מהלומות בין שלוחת החות'ים לבין ערב הסעודית. במקביל, הלחץ הכלכלי על טהרן מתהדק באמצעות אכיפת גבולות נגד הברחות בעיראק, בשעה שמתרבים האיומים ההדדיים על רקע פוטנציאל פיתוח הנשק הגרעיני האיראני. ברקע הדברים עולה שאלת המוכנות והתזמון של פעולה צבאית ישראלית-אמריקאית ישירה מול טהרן.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "מתיחות צבאית גבוהה עקב שיגורי טילים, כטב\"מים ופגיעה במכליות"
    },
    {
     "name": "החזית התימנית-סעודית",
     "status": "הסלמה בתקיפות טילים של החות'ים לעבר יעדים אסטרטגיים בסעודיה"
    },
    {
     "name": "ציר עיראק-איראן",
     "status": "חיכוך סביב ניסיונות בלימת הברחות נפט ביוזמת ארה\"ב ובגדאד"
    },
    {
     "name": "חזית הגרעין והעימות הישיר",
     "status": "לוחמה פסיכולוגית והצהרות מאיימות על חידוש לחימה אפשרי והסרת איסורי גרעין"
    }
   ],
   "events": [
    {
     "id": "IRAN-12072359-01",
     "title": "הפלת מטוס קרב אמריקאי מסוג F-16 באש ידידותית במצר הורמוז",
     "summary": "מטוס קרב אמריקאי מדגם F-16 הופל במצר הורמוז עקב זיהוי שגוי ופגיעה מכלי טיס אמריקאי אחר, על רקע איומי כטב\"מים וטילים מצד משמרות המהפכה של איראן לעבר שיט מסחרי וכוחות ארה\"ב. הטייס נפלט בשלום וחולץ על ידי סירת כטב\"ם.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-06T23:12:36+00:00",
     "last_update_at": "2026-12-07T19:46:33+00:00",
     "what_is_not_verified": "פרטי התחקיר המלאים של צבא ארה\"ב טרם הושלמו",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/vance-us-not-major-combat-operations-iran-after-downed-jet-near-hormuz-strait",
       "published_at": "2026-12-07T19:46:33+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cje39dnq1lplo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-07T10:49:32+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/us-news/2026/dec/06/f-16-downing-incorrect-targeting",
       "published_at": "2026-12-06T23:12:36+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12072359-02",
     "title": "פגיעת קליע בלתי מזוהה במכלית גז טבעי נוזלי ליד עומאן",
     "summary": "סוכנות הסחר הימי הבריטית דיווחה כי מכלית גז טבעי נוזלי נפגעה מקליע לא מזוהה ועלתה באש בעת שחלפה במצר הורמוז סמוך לעומאן. לא דווח על נפגעים או נזק סביבתי, אך הבעירה טרם כובתה במלואה.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T20:21:47+00:00",
     "last_update_at": "2026-12-07T20:21:47+00:00",
     "what_is_not_verified": "זהות המשגר ומקור הקליע שפגע במכלית אינם ידועים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_ukmto",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-lng-tanker-hit-unknown-projectile-hormuz",
       "published_at": "2026-12-07T20:21:47+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר הורמוז, עומאן",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12072359-03",
     "title": "הסרת שמונה מכליות נפט הקשורות לאיראן מרשימת הסנקציות האמריקאית",
     "summary": "משרד האוצר האמריקאי גרע שמונה מכליות הקשורות לאיראן או לקבוצות המזוהות עמה מרשימת העיצומים, צעד שנראה כמכשיר את גריטתן לאחר שנתוני ספנות הראו כי אינן פעילות עוד.",
     "axis": "סנקציות וכלכלה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T23:46:30+00:00",
     "last_update_at": "2026-12-07T23:46:30+00:00",
     "what_is_not_verified": "משרד האוצר של ארה\"ב לא מסר תגובה רשמית מיידית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/us-removes-8-iran-linked-tankers-sanctions-list-appearing-clear-way-scrapping",
       "published_at": "2026-12-07T23:46:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12072359-04",
     "title": "אמירות שר החוץ האיראני בנושא הגרעין והאפשרות לעימות",
     "summary": "שר החוץ של איראן, עבאס עראקצ'י, טען כי פגיעה במנהיג העליון ביטלה את פסק ההלכה שאסר על פיתוח נשק גרעיני, תוך שהוא מזהיר כי מלחמה עלולה לפרוץ מחדש אך מביע נכונות להסכם ומדגיש שארצו אינה מעוניינת בעימות.",
     "axis": "הגרעין האיראני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T19:00:17+00:00",
     "last_update_at": "2026-12-07T21:15:20+00:00",
     "what_is_not_verified": "סטטוס פסק ההלכה בפועל באיראן אינו מאומת מעבר לדברי השר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_1087c30655de5a40",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-we-do-not-want-war",
       "published_at": "2026-12-07T21:15:20+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_1087c30655de5a40",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22017419",
       "published_at": "2026-12-07T20:53:32+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_1087c30655de5a40",
       "url": "https://www.iranintl.com/en/202612073387",
       "published_at": "2026-12-07T19:00:17+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12072359-05",
     "title": "התקפות טילים וכטב\"מים של החות'ים על יעדים בסעודיה",
     "summary": "החות'ים בתימן שיגרו טילים לעבר גורד שחקים בריאד ותחנת כוח באי פרסאן בים האדום, וביצעו סדרת מתקפות נוספת. מערכות ההגנה יירטו טיל נוסף מעל ריאד, ונטען כי בתקיפות מנגד נהרגו תשעה בני אדם.",
     "axis": "שלוחות איראן (תימן/המפרץ)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T21:30:26+00:00",
     "last_update_at": "2026-12-07T22:31:26+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק ומידת הפגיעה המלאה בתשתיות אינם מאומתים באופן עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-intercepted-five-saudi-drones-targeting-civilians",
       "published_at": "2026-12-07T22:31:26+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
       "published_at": "2026-12-07T22:06:31+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-say-saudi-strikes-kill-9-after-riyadh-skyscraper-hit",
       "published_at": "2026-12-07T21:30:26+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "איי פרסאן, סעודיה",
       "lat": 16.7379,
       "lon": 41.908
      },
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "IRAN-12072359-06",
     "title": "האשמות פוליטיות בישראל סביב תקיפה אפשרית באיראן",
     "summary": "שר הביטחון ישראל כ\"ץ ושר האוצר בצלאל סמוטריץ' טענו כי גדי איזנקוט מיהר להכריז על הקמת ממשלה כדי לסכל פעולה צבאית משותפת של ישראל וארה\"ב נגד איראן. הנשיא הרצוג וסביבת איזנקוט הכחישו טענות אלו.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T08:36:22+00:00",
     "last_update_at": "2026-12-07T17:59:22+00:00",
     "what_is_not_verified": "האם אכן בוטלה או הוקפאה תוכנית תקיפה קונקרטית, או שמדובר בוויכוח פוליטי פנימי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sk9aupnxql",
       "published_at": "2026-12-07T17:59:22+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95266",
       "published_at": "2026-12-07T11:45:04+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95262",
       "published_at": "2026-12-07T09:07:11+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134892",
       "published_at": "2026-12-07T08:36:22+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12072359-07",
     "title": "אכיפת גבולות בעיראק לסיכול הברחות נפט לאיראן בגיבוי ארה\"ב",
     "summary": "ממשלת עיראק הורתה על סגירת מעברי גבול והידוק הפיקוח כדי לחסום הברחת נפט לאיראן, כחלק מהיוזמה האמריקאית 'כוח משימה שער ברזל' לצמצום הכנסותיה של טהרן.",
     "axis": "סנקציות וכלכלה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-26T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T16:24:46+00:00",
     "last_update_at": "2026-12-07T16:24:46+00:00",
     "what_is_not_verified": "מידת הירידה בפועל בנפח הנפט המוברח טרם הוכחה בנתונים רשמיים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_fdd",
       "url": "https://www.fdd.org/analysis/policy-briefs/consternation-in-iran-over-iraqi-border-control-measures/",
       "published_at": "2026-12-07T16:24:46+00:00"
      }
     ],
     "places": [
      {
       "name": "סולימאניה, עיראק",
       "lat": 35.5571,
       "lon": 45.4426
      }
     ]
    }
   ],
   "not_verified": [
    "טענות שר הביטחון הישראלי לפיהן סוכל מבצע תקיפה צבאי מיידי באיראן עקב התפתחויות פוליטיות",
    "ההכרזה האיראנית על פקיעת פסק ההלכה הדתי האוסר על פיתוח נשק גרעיני",
    "הגורם ששיגר את הקליע שפגע במכלית הגז הטבעי במצר הורמוז",
    "מספר הנפגעים המדויק מתקיפות החות'ים ומתקיפות התגובה בסעודיה ובתימן"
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
     "value": 3.2968,
     "unit": "ILS",
     "change_pct": 0.34,
     "source_id": "src_ecb",
     "as_of": "2026-12-07T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "להביא להסרת הסנקציות הכלכליות ולסיום מצב המלחמה",
      "להגיע להסכם המבטיח שלום אמיתי תוך שמירה על כושר תגובה צבאי"
     ],
     "inferred": [
      "הרתעת ארה\"ב וישראל מתקיפה באמצעות איום מרומז ביכולות גרעיניות ושיבוש תנועת השיט במצר הורמוז",
      "שימור רשת הברחות הנפט בעיראק להפחתת הלחץ הכלכלי"
     ],
     "forecast": [
      "איראן תמשיך להשתמש במיליציות אזוריות ובאיומים ימיים כמנוף לחץ על המערב לקראת חידוש אפשרי של מו\"מ"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "מניעת השגת נשק גרעיני על ידי איראן",
      "צמצום הכנסות הנפט של איראן לאפס"
     ],
     "inferred": [
      "הגבלת החיכוך הישיר לעצימות מבוקרת ללא גלישה למערכה מלחמתית כוללת",
      "חניקת עורקי הסחר וההברחות האיראניים באזור המפרץ ועיראק"
     ],
     "forecast": [
      "ארה\"ב תגביר את ההגנה הימית והסנקציות הכלכליות אך תימנע מהנחתת מכה יזומה נרחבת בטווח המיידי"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת הגעה של איראן ליכולת גרעינית צבאית"
     ],
     "inferred": [
      "חתירה לתקיפה משותפת עם ארה\"ב נגד מתקני הגרעין האיראניים",
      "היערכות לפעולה צבאית מהירה כנגד איראן על רקע שינויי שלטון פנימיים"
     ],
     "forecast": [
      "ישראל תמשיך ללחוץ על הממשל האמריקאי לאשר או להוביל תקיפה צבאית מתואמת מול מתקני הגרעין באיראן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-say-saudi-strikes-kill-9-after-riyadh-skyscraper-hit",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cje39dnq1lplo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/policy-briefs/consternation-in-iran-over-iraqi-border-control-measures/",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612073387",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22017419",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-intercepted-five-saudi-drones-targeting-civilians",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134892",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95262",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/sk9aupnxql",
     "accessed_at": "2026-12-07T23:59:46+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-07T11:40:34+00:00",
  "changes": {
   "IRAN-12072359-01": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "הפלת מטוס F-16 אמריקאי סמוך למצר הורמוז",
    "score": 1.0
   },
   "IRAN-12072359-02": {
    "kind": "new"
   },
   "IRAN-12072359-03": {
    "kind": "new"
   },
   "IRAN-12072359-04": {
    "kind": "new"
   },
   "IRAN-12072359-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת כטב\"ם של החות'ים על מגדל באל-פייסליה בריאד",
    "score": 1.0
   },
   "IRAN-12072359-06": {
    "kind": "new"
   },
   "IRAN-12072359-07": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-08T0002__ukraine-202612080002.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-08T00:02:43+00:00",
   "window": {
    "from": "2026-12-07T00:02:43+00:00",
    "to": "2026-12-08T00:02:43+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612080002"
   },
   "summary": "הלחימה באוקראינה נמשכת בעצימות גבוהה בדונבאס ובגזרות נוספות, לצד תקיפות אוויריות בלתי פוסקות מצד רוסיה והתמודדות עם משברי דלק וכלכלה פנימיים. במקביל, בעלות הברית המערביות ממשיכות לספק חבילות חימוש וסיוע כלכלי, בזמן שמנהיגי ארה\"ב מזהירים מפני עצירת סיוע בשל משבר תקציבי אפשרי.",
   "fronts": [
    {
     "name": "חזית דונבאס (דונצק, פוקרובסק, לימאן)",
     "status": "פעילה ועקובה מדם, קרבות עזים ולחץ רוסי מתמשך"
    },
    {
     "name": "חזית חרקוב וצפון סלובוז'נסק",
     "status": "פעילה, ניסיונות חציית גבול והדיפת כוחות"
    },
    {
     "name": "חזית זפורוז'יה",
     "status": "פעילה עם תקיפות כטב\"מים והיתקלויות מקומיות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12080002-01",
     "title": "ניטרול חיילים רוסים שניסו לחצות את הגבול",
     "summary": "כוחות חטיבת 'גארט' ניטרלו למעלה מ-50 חיילים רוסים שניסו לחצות את הגבול בגזרת סלובוז'נסק הדרומית.",
     "axis": "חזית הקרקע",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T19:58:00+00:00",
     "last_update_at": "2026-12-07T19:58:00+00:00",
     "what_is_not_verified": "היקף הנפגעים המלא אינו מאומת ממקור נייטרלי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_b575ef460d812709",
       "url": "https://www.ukrinform.net/rubric-ato/4192778-more-than-50-russian-troops-attempting-to-cross-border-neutralised-in-kharkiv-region.html",
       "published_at": "2026-12-07T19:58:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז חרקוב, אוקראינה",
       "lat": 50.0323,
       "lon": 36.2188
      }
     ]
    },
    {
     "id": "UKRAINE-12080002-02",
     "title": "הרוגים ופצועים בתקיפת כטב\"ם בזפורוז'יה",
     "summary": "סגן רופא ראשי של בית חולים נהרגה בתקיפת כטב\"ם באוקראינה, ובעלה נפצע.",
     "axis": "התקפות אוויריות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T20:16:01+00:00",
     "last_update_at": "2026-12-07T20:16:01+00:00",
     "what_is_not_verified": "זהות המפעיל המדויקת של הכטב\"ם אינה מפורטת מעבר לדיווח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_tass",
       "url": "https://tass.com/politics/2230951",
       "published_at": "2026-12-07T20:16:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12080002-03",
     "title": "פגיעה במטוס תובלה אוקראיני לפי מקורות חות'ים",
     "summary": "מקורות חות'ים טענו כי פגעו במטוס תובלה אוקראיני שהוביל כטב\"מים בערב הסעודית.",
     "axis": "זירת תמיכה בינלאומית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T20:43:12+00:00",
     "last_update_at": "2026-12-07T20:43:12+00:00",
     "what_is_not_verified": "הטענה לא מאומתת ומבוססת על מקורות חות'ים בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50263",
       "published_at": "2026-12-07T20:43:12+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12080002-04",
     "title": "טקס הדלקת חנוכייה בקייב בהשתתפות שגרירים",
     "summary": "שגרירים ודיפלומטים נמלטו למקלט בעקבות אזעקות נגד מתקפת כטב\"מים רוסית במהלך טקס הדלקת חנוכייה בכיכר מידאן בקייב.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T19:32:58+00:00",
     "last_update_at": "2026-12-07T19:32:58+00:00",
     "what_is_not_verified": "פרטים מדויקים על מספר הכטב\"מים ששיגרה רוסאי באירוע זה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50258",
       "published_at": "2026-12-07T19:32:58+00:00"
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
     "id": "UKRAINE-12080002-05",
     "title": "הקצאת סיוע צבאי מההולנדים לרכישת נשק אמריקאי",
     "summary": "הולנד הקצתה 350 מיליון אירו לרכישת נשק אמריקאי עבור אוקראינה במסגרת תוכנית נאט\"ו.",
     "axis": "סיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T17:06:00+00:00",
     "last_update_at": "2026-12-07T17:06:00+00:00",
     "what_is_not_verified": "מועד אספקת הנשק בפועל לשטח אינו ידוע במדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_6c9f333e17b15e13",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/07/8066534/",
       "published_at": "2026-12-07T17:06:00+00:00"
      }
     ],
     "places": [
      {
       "name": "האג, הולנד",
       "lat": 52.08,
       "lon": 4.3113
      }
     ]
    },
    {
     "id": "UKRAINE-12080002-06",
     "title": "הסכם חתימה על הפקת אורניום באוקראינה עם גרמניה",
     "summary": "חברת האדס הגרמנית חתמה על הסכם להפקת אורניום באוקראינה בהשתתפות משרדי אנרגיה משני הצדדים.",
     "axis": "כלכלה ואנרגיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T18:04:21+00:00",
     "last_update_at": "2026-12-07T18:04:21+00:00",
     "what_is_not_verified": "לוח הזמנים המלא ליישום ההסכם בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_tass",
       "url": "https://tass.com/economy/2230917",
       "published_at": "2026-12-07T18:04:21+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12080002-07",
     "title": "הגבלות על מכירת דלק בתחנות דלק ברוסיה",
     "summary": "חברות דלק ברוסיה, בהן טטנפט וגזפרום נפט, החלו להטיל הגבלות ומכסות על מכירת בנזין ללקוחות עקב מחסור.",
     "axis": "כלכלה וסנקציות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T19:41:23+00:00",
     "last_update_at": "2026-12-07T19:41:23+00:00",
     "what_is_not_verified": "היקף הנזק המלא למשק הרוסי כתוצאה מהמחסור",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_msk1_meduza",
       "url": "https://meduza.io/en/news/2026/12/07/first-gazprom-neft-now-tatneft-another-major-russian-gas-station-chain-starts-rationing-fuel-again",
       "published_at": "2026-12-07T19:41:23+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות חות'ים על פגיעה במטוס תובלה אוקראיני בערב הסעודית",
    "אמיתות ומשמעות תמליל השיחה המזוייף בין מקרון לברנהה שהועלה על ידי שליחי ארה\"ב",
    "מספר אבדות מדויק של צבא רוסיה מעבר להערכות העיתונאיות וההכחשות הרוסיות"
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
     "value": 1.0865,
     "unit": "USD",
     "change_pct": 0.59,
     "source_id": "src_ecb",
     "as_of": "2026-12-07T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "החזרת כל השטחים בשליטה רוסית",
      "השגת ערבויות ביטחוניות לאחר המלחמה והגנה מפני תקיפות"
     ],
     "inferred": [
      "שמירת תמיכה צבאית וכלכלית מצד המערב כדי למנוע קריסה מול הלחץ הרוסי",
      "פגיעה בתשתיות האנרגיה והכלכלה של רוסיה כדי להחליש את יכולת הלחימה שלה"
     ],
     "forecast": [
      "המשך הסתמכות על חימוש מתקדם מבריטניה ומדינות אירופה להגנה אווירית",
      "התמודדות קשה בחודשי החורף מול התגברות התקיפות הרוסיות על תשתיות"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך 'המבצע הצבאי המיוחד' עד להשגת היעדים"
     ],
     "inferred": [
      "הפעלת לחץ מסיבי במספר גזרות כדי לשחוק את הצבא האוקראיני ואת עמידות העורף",
      "שימוש בלוחמה היברידית ותעמולה כדי לנסות לסדוק את האחדות בין אוקראינה למדינות המערב"
     ],
     "forecast": [
      "הגברת התקיפות נגד מתקנים אזרחיים ולוגיסטיים באוקראינה בחודשי החורף",
      "המשך הטלת צעדי חיסוי והסתרת נתונים כלכליים רגישים בתוך רוסיה"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "איום בהפסקת סיוע חוץ והסגת כוחות מאירופה אם ייווצר שיתוק ממשלתי (Shutdown)"
     ],
     "inferred": [
      "ניסיון לדחוף את הצדדים למשא ומתן באמצעות לחץ דיפלומטי משתנה",
      "התלבטות פנימית בנוגע להיקף המעורבות והמימון המושקעים במערכה"
     ],
     "forecast": [
      "תלות המדיניות בהכרעות הקונגרס בנוגע לתקציב והשבתת הממשל הצפויה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/07/first-gazprom-neft-now-tatneft-another-major-russian-gas-station-chain-starts-rationing-fuel-again",
     "accessed_at": "2026-12-08T00:02:43+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/07/8066534/",
     "accessed_at": "2026-12-08T00:02:43+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/economy/2230917",
     "accessed_at": "2026-12-08T00:02:43+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50258",
     "accessed_at": "2026-12-08T00:02:43+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4192778-more-than-50-russian-troops-attempting-to-cross-border-neutralised-in-kharkiv-region.html",
     "accessed_at": "2026-12-08T00:02:43+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-07T09:20:01+00:00",
  "changes": {
   "UKRAINE-12080002-01": {
    "kind": "new"
   },
   "UKRAINE-12080002-02": {
    "kind": "new"
   },
   "UKRAINE-12080002-03": {
    "kind": "new"
   },
   "UKRAINE-12080002-04": {
    "kind": "new"
   },
   "UKRAINE-12080002-05": {
    "kind": "new"
   },
   "UKRAINE-12080002-06": {
    "kind": "new"
   },
   "UKRAINE-12080002-07": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-08T0003__north-202612080003.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-08T00:03:56+00:00",
   "window": {
    "from": "2026-12-07T00:03:56+00:00",
    "to": "2026-12-08T00:03:56+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612080003"
   },
   "summary": "הזזרה הצפונית עומדת בסימן עימות פוליטי ומעשי חריף בלבנון בין הממשלה לבין חיזבאללה סביב דרישות פירוק מנשק וצעדי אכיפה משפטיים, לողות המשך פעילות צבאית של ישראל מול תשתיות הארגון. במקביל, סוריה מציינת שנתיים לנפילת משטר אסד תוך התמודדות עם מתיחויות פנימיות, אתגרים ביטחוניים בגבולות וניסיונות ייצוב שלטוני וכלכלי.",
   "fronts": [
    {
     "name": "החזית הלבנונית",
     "status": "פעיל - עימותים פוליטיים, הפגנות המונים ופעילות צבאית בין ישראל לחיזבאללה"
    },
    {
     "name": "החזית הסורית",
     "status": "פעיל - מתיחות גבול ומאבק ביטחוני פנימי שנתיים לאחר נפילת משטר אסד"
    }
   ],
   "events": [
    {
     "id": "NORTH-12080003-01",
     "title": "הפגנות ועימותים בביירות סביב דרישות לפירוק חיזבאללה",
     "summary": "תומכי חיזבאללה חסמו דרכים, הדליקו צמיגים וזיקוקים ועימתו עם כוחות הביטחון בביירות על רקע צעדי הממשלה נגד הארגון והפניית חשודים למועצת המשפטים.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T11:37:55+00:00",
     "last_update_at": "2026-12-07T22:06:12+00:00",
     "what_is_not_verified": "זהותם המלאה של כל המעורבים והיקף הנזקים המדויק.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_43b3122131c6eab7",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/7/lebanese-army-fires-tear-gas-at-hezbollah-supporters?traffic_source=rss",
       "published_at": "2026-12-07T22:06:12+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_0bdc5112d2d19354",
       "url": "https://www.aljazeera.com/news/2026/12/7/hezbollah-supporters-block-roads-burn-tyres-as-protests-in-lebanon-persist?traffic_source=rss",
       "published_at": "2026-12-07T21:11:38+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_43b3122131c6eab7",
       "url": "https://t.me/abualiexpress/134928",
       "published_at": "2026-12-07T19:31:33+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_43b3122131c6eab7",
       "url": "https://t.me/abualiexpress/134920",
       "published_at": "2026-12-07T17:25:53+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_43b3122131c6eab7",
       "url": "https://t.me/alexmehacarmel/50248",
       "published_at": "2026-12-07T16:19:16+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_34a520442a2b36fd",
       "url": "https://www.france24.com/en/video/20261207-lebanon-hezbollah-supporters-block-beirut-airport-road",
       "published_at": "2026-12-07T11:37:55+00:00"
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
     "id": "NORTH-12080003-02",
     "title": "תקיפות צה\"ל בדרום לבנון",
     "summary": "כוחות צה\"ל ביצעו ירי ארטילרי, פיצוצים מבוקרים ותקיפות רחפנים לעבר מספר מוקדים בדרום לבנון.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T17:46:35+00:00",
     "last_update_at": "2026-12-07T17:46:35+00:00",
     "what_is_not_verified": "היקף הנזק המדויק בכל אתר ואתר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_9d19b289fed10715",
       "url": "https://english.almanar.com.lb/article/160272/",
       "published_at": "2026-12-07T17:46:35+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-קנטרה, לבנון",
       "lat": 33.2589,
       "lon": 35.459
      },
      {
       "name": "מייפאדון, לבנון",
       "lat": 33.3451,
       "lon": 35.4741
      }
     ]
    },
    {
     "id": "NORTH-12080003-03",
     "title": "השמדת מתחם חיזבאללה בהר דב על ידי כוחות צה\"ל",
     "summary": "כוחות צה\"ל השמידו תשתית תת-קרקעית ומתחם של חיזבאללה בהר דב לאחר פעילות מודיעינית.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T15:01:19+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T15:01:19+00:00",
     "last_update_at": "2026-12-07T15:01:19+00:00",
     "what_is_not_verified": "פרטים מלאים על כלל אמצעי הלחימה שהושמדו במנהרות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25791",
       "published_at": "2026-12-07T15:01:19+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12080003-04",
     "title": "סיכול חוליית מחבלים באזור אגן הירמוך",
     "summary": "כוחות צה\"ל סיכלו ניסיון פיגוע וחיסלו שישה מחבלים חמושים בסמוך לגדר הגבול באזור אגן הירמוך.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T12:26:52+00:00",
     "last_update_at": "2026-12-07T18:59:09+00:00",
     "what_is_not_verified": "היעד המדויק שאליו מכוונים החברי חוליה ומי הגורם המדויק ששלח אותם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_ac406ecdbd7682a7",
       "url": "https://t.me/alexmehacarmel/50253",
       "published_at": "2026-12-07T18:59:09+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "fh_ac406ecdbd7682a7",
       "url": "https://israel-alma.org/the-foiling-of-the-terrorist-cell-in-the-yarmouk-basin-isis-an-independent-jihadist-cell-or-a-threat-from-within-the-ranks-of-the-new-syrian-army/",
       "published_at": "2026-12-07T12:26:52+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "זהותו המדויקת של הגורם המכוון מאחורי חוליית המחבלים שחוסלה באגן הירמוך",
    "ההסדרים וההבנות מאחורי שינוי פריסת המחסומים של חיזבאללה בדרכי נמל התעופה בביירות"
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
     "value": 3.2968,
     "unit": "ILS",
     "change_pct": 0.34,
     "source_id": "src_ecb",
     "as_of": "2026-12-07T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "אכיפת ריבונות בכל שטחי לבנון",
      "העמדה לדין של גורמים העוסקים בהברחת אמצעי לחימה"
     ],
     "inferred": [
      "החלשת כוחו העצמאי של חיזבאללה",
      "ניסיון להשתחרר מהשפעה איראנית ישירה על המוסדות"
     ],
     "forecast": [
      "החמרת העימות הפוליטי והציבורי מול חיזבאללה",
      "הישענות על תמיכה דיפלומטית מערבית ובינלאומית"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "התנגדות לצעדי הממשלה נגד הארגון ופעילותו",
      "הגנה על 'כבוד הלוחמים' ופעילות ההתנגדות"
     ],
     "inferred": [
      "שימור הנכסים האסטרטגיים והצבאיים של איראן בלבנון",
      "הפעלת לחץ רחוב כדי לאלץ את הממשלה לבטל החלטות משפטיות נגד פעילי הארגון"
     ],
     "forecast": [
      "המשך השיבושים והמחאות ברחובות ביירות ובצירים מרכזיים",
      "שמירה על יכולת תגובה צבאית מול ישראל בהתאם לצורך"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הגנה על גבול הצפון ויישובי רמת הגולן",
      "סיכול תשתיות טרור והברחות נשק"
     ],
     "inferred": [
      "מניעת התבססות של גורמי ג'יהאד וחיזבאללה סמוך לגבול",
      "ניצול ההזדמנויות האסטרטגיות שנובעות מהחלשת הציר האיראני"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות ופעילות מבצעית בגבול לבנון ובגבול סוריה",
      "שמירה על חופש פעולה צבאי מול איומים מתפתחים"
     ]
    },
    {
     "actor": "ממשלת סוריה החדשה",
     "declared": [
      "ייצוב השלטון המרכזי ושיקום תשתיות המדינה",
      "שיפור היחסים הבינלאומיים והסרת סנקציות"
     ],
     "inferred": [
      "ביסוס שליטה אחידה מול מוקדי כוח מקומיים וקבוצות חמושות",
      "התמודדות עם שרידי ארגונים ג'יהאדיסטיים בשטחה"
     ],
     "forecast": [
      "המשך מאמצי השיקום הכלכלי וקבלת סיוע בינלאומי",
      "התמודדות מתמשכת עם אתגרים ביטחוניים בגבולות ובפנים המדינה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/7/hezbollah-supporters-block-roads-burn-tyres-as-protests-in-lebanon-persist?traffic_source=rss",
     "accessed_at": "2026-12-08T00:03:56+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/the-foiling-of-the-terrorist-cell-in-the-yarmouk-basin-isis-an-independent-jihadist-cell-or-a-threat-from-within-the-ranks-of-the-new-syrian-army/",
     "accessed_at": "2026-12-08T00:03:56+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/160272/",
     "accessed_at": "2026-12-08T00:03:56+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/video/20261207-lebanon-hezbollah-supporters-block-beirut-airport-road",
     "accessed_at": "2026-12-08T00:03:56+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134920",
     "accessed_at": "2026-12-08T00:03:56+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50253",
     "accessed_at": "2026-12-08T00:03:56+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25791",
     "accessed_at": "2026-12-08T00:03:56+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-06T18:59:05+00:00",
  "changes": {
   "NORTH-12080003-01": {
    "kind": "possible",
    "prev": "התנגשויות אלימות בין תומכי חיזבאללה לכוחות הביטחון של לבנון במספר מוקדים",
    "score": 0.633
   },
   "NORTH-12080003-02": {
    "kind": "new"
   },
   "NORTH-12080003-03": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "סיכול חוליה של שישה חמושים בגבול סוריה בידי כוחות צה\"ל",
    "score": 0.65
   },
   "NORTH-12080003-04": {
    "kind": "new"
   }
  }
 }
};

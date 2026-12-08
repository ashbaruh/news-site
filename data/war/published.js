/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-08T1354__yemen-202612081354.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-08T13:54:48+00:00",
   "window": {
    "from": "2026-12-07T13:54:48+00:00",
    "to": "2026-12-08T13:54:48+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612081354"
   },
   "summary": "הזירה בתימן וסביבתהא מתאפיינת בהסלמה צבאית הדדית הכוללת תקיפות טילים וכטב\"מים של החות'ים לעבר יעדים בסעודיה, לצד תגובות אוויריות של הקואליציה בראשות סעודיה בתוך תימן. במקביל, מתקיימים מאמצים דיפלומטיים ואמריקאיים לצמצום מימון וחימוש החות'ים, ונדונים פתרונות הגנה אווירית אפשריים עבור סעודיה.",
   "fronts": [
    {
     "name": "חזית תימן-סעודיה",
     "status": "פעילה עם תקיפות שטח הדדיות"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12081354-01",
     "title": "תקיפת מגדל אל-פיציליה בריאד ותחנת כוח באי פראסאן",
     "summary": "החות'ים תקפו את מגדל אל-פיציליה בריאד ואת תחנת הכוח באי פראסאן בים האדום.",
     "axis": "ציר החות'ים מול סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T13:22:44+00:00",
     "last_update_at": "2026-12-08T02:59:17+00:00",
     "what_is_not_verified": "היקף הנזק המדויק לא מאומת באופן עצמאי.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
       "published_at": "2026-12-08T02:59:17+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134903",
       "published_at": "2026-12-07T13:22:44+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "אי פראסאן, סעודיה",
       "lat": 16.7379,
       "lon": 41.908
      }
     ]
    },
    {
     "id": "YEMEN-12081354-02",
     "title": "ירוט טיל בליסטי לעבר ריאד",
     "summary": "הקואליציה בהובלת סעודיה ירטה והשמידה טיל בליסטי ששיגרו החות'ים לעבר ריאד.",
     "axis": "ציר סעודיה מול החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T21:02:48+00:00",
     "last_update_at": "2026-12-08T07:32:10+00:00",
     "what_is_not_verified": "פרטים נוספים על תוצאות הירוט אינם מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-calls-diplomacy-trump-says-no-deal-needed",
       "published_at": "2026-12-08T07:32:10+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157322",
       "published_at": "2026-12-07T21:27:30+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-houthi-missile-targeting-riyadh",
       "published_at": "2026-12-07T21:02:48+00:00"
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
     "id": "YEMEN-12081354-03",
     "title": "תקיפות אוויריות סעודיות בתימן והרוגים",
     "summary": "תקיפות אוויריות של סעודיה בתימן הרגו תשעה בני אדם, בהם עובדי במסעדה בשוק בצנעא והרוגים במחוזות נוספים.",
     "axis": "ציר סעודיה מול החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T15:31:11+00:00",
     "last_update_at": "2026-12-08T02:59:17+00:00",
     "what_is_not_verified": "זהות הנפגעים המלאה ואחריות מדויקת לכלל התקיפות לא אומתו ממקור ראשון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
       "published_at": "2026-12-08T02:59:17+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-say-saudi-strikes-kill-9-after-riyadh-skyscraper-hit",
       "published_at": "2026-12-07T21:30:26+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/tankers-fire-hormuz-saudi-coalition-strikes-yemen",
       "published_at": "2026-12-07T15:31:11+00:00"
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
     "id": "YEMEN-12081354-04",
     "title": "ירוט רחפנים בצנעא ובמחוזות סמוכים",
     "summary": "החות'ים דיווחו שמערכות ההגנה האווירית שלהם ירטו והשמידו חמישה רחפנים סעודיים שכוונו לעבר אזרחים.",
     "axis": "ציר החות'ים מול סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T22:31:26+00:00",
     "last_update_at": "2026-12-07T22:31:26+00:00",
     "what_is_not_verified": "טענת החות'ים בדבר יירוט הרחפנים אינה מאומתת ממקור עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-intercepted-five-saudi-drones-targeting-civilians",
       "published_at": "2026-12-07T22:31:26+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      },
      {
       "name": "עמראן, תימן",
       "lat": 15.6628,
       "lon": 43.943
      }
     ]
    },
    {
     "id": "YEMEN-12081354-05",
     "title": "נפילת כטב\"מ פרו-סעודי בשוק בצנעא",
     "summary": "כטב\"מ של הכוחות הפרו-סעודיים נפל בשוק בצנעא מבלי להתפוצץ.",
     "axis": "ציר סעודיה מול החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T21:26:47+00:00",
     "last_update_at": "2026-12-07T21:26:47+00:00",
     "what_is_not_verified": "פרטי האירוע המדויקים אינם מאומתים במלואם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50264",
       "published_at": "2026-12-07T21:26:47+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    }
   ],
   "not_verified": [
    "טענות החות'ים על פגיעה במטוס תובלה אוקראיני בערב הסעודית",
    "היקף הנזק המדויק מן הפגיעה במגדל אל-פיציליה בריאד ובתחנת הכוח בפראסאן",
    "טענת החות'ים על יירוט חמישה רחפנים סעודיים"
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
      "פגיעה במטרות אסטרטגיות וסמליות בתוך סעודיה כגון מגדל אל-פיציליה",
      "הגנה על תימן מפני תקיפות הקואליציה"
     ],
     "inferred": [
      "הפעלת לחץ צבאי וכלכלי על סעודיה",
      "הפגנת יכולת התקפית מול תשתיות מרכזיות במפרץ"
     ],
     "forecast": [
      "המשך שיגור טילים וכטב\"מים לעבר יעדים בסעודיה",
      "הגברת העימותים האוויריים מול הקואליציה בראשות סעודיה"
     ]
    },
    {
     "actor": "סעודיה והקואליציה",
     "declared": [
      "יירוט איומים אוויריים וטילים המשוגרים משטחי שליטת החות'ים",
      "תגובה צבאית על מתקפות נגד יעדי הממלכה"
     ],
     "inferred": [
      "בחינת אפשרויות לחיזוק מערך ההגנה האווירית, לרבות שימוש במערכות זרות",
      "בלימת ההשפעה והיכולות הצבאיות של החות'ים"
     ],
     "forecast": [
      "המשך התקיפות האוויריות בתימן בתגובה לפעילות החות'ים",
      "חיפוש מענים הגנתיים נוספים לאיומי כטב\"מים וטילים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-say-saudi-strikes-kill-9-after-riyadh-skyscraper-hit",
     "accessed_at": "2026-12-08T13:54:48+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
     "accessed_at": "2026-12-08T13:54:48+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-intercepted-five-saudi-drones-targeting-civilians",
     "accessed_at": "2026-12-08T13:54:48+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/tankers-fire-hormuz-saudi-coalition-strikes-yemen",
     "accessed_at": "2026-12-08T13:54:48+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157322",
     "accessed_at": "2026-12-08T13:54:48+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134903",
     "accessed_at": "2026-12-08T13:54:48+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50264",
     "accessed_at": "2026-12-08T13:54:48+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-08T00:40:37+00:00",
  "changes": {
   "YEMEN-12081354-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת מגדל אל-פיציליה בריאד ותחנת כוח באיי פרסאן",
    "score": 1.0
   },
   "YEMEN-12081354-02": {
    "kind": "possible",
    "prev": "יירוט טילים וכטב\"מים של החות'ים על ידי הקואליציה",
    "score": 0.4
   },
   "YEMEN-12081354-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "תקיפות אוויריות של סעודיה בתימן והרוגים",
    "score": 1.0
   },
   "YEMEN-12081354-04": {
    "kind": "new"
   },
   "YEMEN-12081354-05": {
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
  "draft": "drafts/ukraine/2026-12-08T1350__ukraine-202612081350.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-08T13:50:40+00:00",
   "window": {
    "from": "2026-12-07T13:50:40+00:00",
    "to": "2026-12-08T13:50:40+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612081350"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת בעצימות גבוהה בעורף ובחזית, כאשר הכוחות האוקראיניים מפעילים מערכות קרקעיות מתאבדות בדרום ומנגד צבא רוסיה מגביר תקיפות אוויריות על מבני מגורים ותשתיות אזרחיות. במקביל למאמצים להרחבת חבילות הסיוע הצבאי מאירופה ויוזמות ליירוט טילים מעל מערב המדינה, גובר המתח מול וושינגטון נוכח איומים בהשבתת הממשל והקפאת הסיוע הביטחוני והמודיעיני לקייב.",
   "fronts": [
    {
     "name": "חזית זפוריז'יה",
     "status": "פעילות התקפית מקומית של יחידות אוקראיניות נגד עמדות רוסיות מבוצרות באמצעות רכבים קרקעיים בלתי מאוישים"
    },
    {
     "name": "עורף אוקראינה",
     "status": "מתקפות מתמשכות של טילים וכטב\"מים רוסיים לעבר מחוז פולטבה, קייב וזפוריז'יה הגורמות לנפגעים ולנזק למבני מגורים"
    },
    {
     "name": "ציר הסיוע הבינלאומי וההגנה האווירית",
     "status": "גיוס חבילות סיוע מפינלנד ובריטניה לצד אי-ודאות גוברת סביב המשך אספקת החימוש ושיתוף המודיעין מארצות הברית"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12081350-01",
     "title": "הפעלת רכבים בלתי מאוישים מתאבדים במחוז זפוריז'יה",
     "summary": "כוחות החטיבה המוצנחת החמישית השמידו עמדת חי\"ר רוסית בתוך מחפורת במחוז זפוריז'יה באמצעות שני רכבים קרקעיים בלתי מאוישים שנשאו חומרי נפץ ופוצצו את עצמם במקום.",
     "axis": "חזית הדרום (זפוריז'יה)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T12:22:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T12:22:00+00:00",
     "last_update_at": "2026-12-08T12:22:00+00:00",
     "what_is_not_verified": "היקף הנפגעים הרוסים המדויק אינו מפורט במספרים מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_0a0cfac879a7a44d",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/08/8066674/",
       "published_at": "2026-12-08T12:22:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז זפוריז'יה, אוקראינה",
       "lat": 46.4609,
       "lon": 34.8643
      }
     ]
    },
    {
     "id": "UKRAINE-12081350-02",
     "title": "התקפות אוויריות רוסיות על מחוז פולטבה וערים נוספות",
     "summary": "תקיפות שביצע צבא רוסיה גרמו להרג של לפחות שבעה בני אדם ולפציעת עשרות ברחבי אוקראינה, כאשר במחוז פולטבה נפגע בניין מגורים וניזוקו מעל מאתיים דירות.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T10:21:30+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T10:21:30+00:00",
     "last_update_at": "2026-12-08T10:21:30+00:00",
     "what_is_not_verified": "זהות אמצעי הלחימה המדויקים שבהם נעשה שימוש בכל זירה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attacks-kill-7-injure-49-across-ukraine-over-past-day-damage-over-200-apartments-in-poltava-oblast/",
       "published_at": "2026-12-08T10:21:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12081350-03",
     "title": "אזעקות ותקיפות כטב\"מים רוסיים על קייב במהלך אירוע ציבורי",
     "summary": "אזעקות בעקבות מתקפת כלי טיס בלתי מאוישים רוסיים אילצו דיפלומטים זרים ונציגים רשמיים בקייב לתפוס מחסה בתחנת רכבת תחתית בעת קיום טקס הדלקת חנוכייה.",
     "axis": "עורף אוקראינה (קייב)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T19:32:58+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T19:32:58+00:00",
     "last_update_at": "2026-12-08T09:00:37+00:00",
     "what_is_not_verified": "מספר הכטב\"מים ששוגרו לעבר הבירה והיקף היירוטים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22018779",
       "published_at": "2026-12-08T09:00:37+00:00"
      },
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
     "id": "UKRAINE-12081350-04",
     "title": "הכרזה על חבילות סיוע צבאי והגנה אזרחית מפינלנד",
     "summary": "ממשלת פינלנד הודיעה על חבילת סיוע צבאי בשווי 340 מיליון אירו הכוללת ציוד הגנה אווירית, לצד התחייבויות בינלאומיות של מעל 100 מיליון אירו לבניית מקלטים עבור אוקראינה.",
     "axis": "סיוע בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T12:04:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T12:04:00+00:00",
     "last_update_at": "2026-12-08T13:22:55+00:00",
     "what_is_not_verified": "הפירוט המדויק של מערכות ההגנה האווירית בחבילה הצבאית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-secures-funding-for-shelters-air-defense-during-zelenskys-visit-to-finland/",
       "published_at": "2026-12-08T13:22:55+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4192996-ukraine-to-receive-over-eur-100m-in-international-aid-for-shelters-orpo.html",
       "published_at": "2026-12-08T13:00:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4192982-finland-to-provide-ukraine-with-new-eur-340m-military-aid-package-orpo.html",
       "published_at": "2026-12-08T12:38:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4192972-shelter-coalition-for-ukraine-to-welcome-nine-new-members-orpo.html",
       "published_at": "2026-12-08T12:04:00+00:00"
      }
     ],
     "places": [
      {
       "name": "הלסינקי, פינלנד",
       "lat": 60.1666,
       "lon": 24.9435
      }
     ]
    },
    {
     "id": "UKRAINE-12081350-05",
     "title": "התחייבות בריטית לאספקת טילי שיוט ארוכי טווח",
     "summary": "במהלך ביקורו של נשיא אוקראינה בבריטניה, פורסם כי לונדון תקצה חבילת סיוע צבאי חדשה שתכלול טילי שיוט מסוג סטורם שאדו כדי לחזק את יכולות ההרתעה של קייב.",
     "axis": "סיוע בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T14:46:39+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T14:46:39+00:00",
     "last_update_at": "2026-12-07T19:16:38+00:00",
     "what_is_not_verified": "כמות הטילים המדויקת ולוח הזמנים להעברתם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/politics/2026/dec/07/wes-streeting-andy-burnham-g20-trump-zelenskyy",
       "published_at": "2026-12-07T19:16:38+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/politics/live/2026/dec/07/ukraine-zelenskyy-burnham-european-partnership-bill-manchester-city-report-latest-news-updates",
       "published_at": "2026-12-07T18:12:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/ckvg201xz731o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-07T14:46:39+00:00"
      }
     ],
     "places": [
      {
       "name": "לונדון, בריטניה",
       "lat": 51.5074,
       "lon": -0.1278
      }
     ]
    },
    {
     "id": "UKRAINE-12081350-06",
     "title": "דיון בנאט\"ו על יירוט טילים רוסיים מעל שטח אוקראינה",
     "summary": "ליטא הביעה תמיכה ביוזמת פולין ליירט טילים וכטב\"מים רוסיים מעל שטח מערב אוקראינה בטרם יחדרו למרחב האווירי של נאט\"ו, אך בברית טרם גובש קונצנזוס בנושא.",
     "axis": "מדיני-ביטחוני בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T10:55:46+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T10:55:46+00:00",
     "last_update_at": "2026-12-08T13:32:00+00:00",
     "what_is_not_verified": "האם מדינות נוספות בנאט\"ו יתמכו בצעד מעשי ליירוט ישיר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4193039-lithuania-backs-proposal-to-shoot-down-russian-missiles-over-ukraine.html",
       "published_at": "2026-12-08T13:32:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/08/8066683/",
       "published_at": "2026-12-08T13:04:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/youre-not-attacking-anyone-zelensky-urges-partners-to-shoot-down-russian-missiles-over-ukraine/",
       "published_at": "2026-12-08T10:55:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12081350-07",
     "title": "איומי הממשל האמריקני בהקפאת סיוע ביטחוני בשל השבתה אפשרית",
     "summary": "הפנטגון ניסח פקודות להקפאת שיתוף המודיעין, המשלוחים הלוגיסטיים ואספקת החימושים לאוקראינה, לצד הסגת כוחות מאירופה, במקרה של אי-השגת הסכם תקציבי בארצות הברית.",
     "axis": "סיוע בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T18:40:12+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-07T18:40:12+00:00",
     "last_update_at": "2026-12-08T12:18:11+00:00",
     "what_is_not_verified": "מספר החיילים האמריקנים המדויק שיוסג מאירופה במקרה של השבתה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cmn503dlkgezo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-08T12:18:11+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/08/8066665/",
       "published_at": "2026-12-08T12:00:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/08/wsj-us-to-halt-intelligence-sharing-with-ukraine-if-government-shuts-down",
       "published_at": "2026-12-08T08:38:10+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134936",
       "published_at": "2026-12-08T06:18:09+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/08/trump-threatens-to-cut-off-aid-to-ukraine-if-the-u-s-government-shuts-down-which-could-start-december-12",
       "published_at": "2026-12-08T00:21:44+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50252",
       "published_at": "2026-12-07T18:40:12+00:00"
      }
     ],
     "places": [
      {
       "name": "וושינגטון, ארצות הברית",
       "lat": 38.8951,
       "lon": -77.0364
      }
     ]
    },
    {
     "id": "UKRAINE-12081350-08",
     "title": "תנאי אמריקני להזמנת אוקראינה לפסגת מנהיגי הכלכלות המובילות",
     "summary": "נשיא ארצות הברית הצהיר כי יזמין את נשיא אוקראינה לפסגת מנהיגי הכלכלות בפלורידה רק אם יסיים את המלחמה, לאחר שמשלחת רוסית קיבלה הזמנה רשמית לאירוע.",
     "axis": "משא ומתן ומגעים דיפלומטיים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T02:22:25+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T02:22:25+00:00",
     "last_update_at": "2026-12-08T08:26:35+00:00",
     "what_is_not_verified": "האם יתקיים מפגש ישיר כלשהו בין נציגי הצדדים בשולי הפסגה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/08/trump-on-inviting-zelensky-to-the-g20-summit-if-he-ends-that-war-he-will-be-the-first-one-that-gets-invited",
       "published_at": "2026-12-08T08:26:35+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50267",
       "published_at": "2026-12-08T02:22:25+00:00"
      }
     ],
     "places": [
      {
       "name": "מיאמי, ארצות הברית",
       "lat": 25.7742,
       "lon": -80.1936
      }
     ]
    },
    {
     "id": "UKRAINE-12081350-09",
     "title": "הודעה על עסקת חילופי שבויים צפויה",
     "summary": "ראש לשכת נשיא אוקראינה מסר כי מתגבשת עסקת חילופי שבויי מלחמה שבמסגרתה צפויים להשתחרר יותר מאלף שבויים משני הצדדים עד סוף השבוע.",
     "axis": "משא ומתן ומגעים דיפלומטיים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T01:02:18+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T01:02:18+00:00",
     "last_update_at": "2026-12-08T01:02:18+00:00",
     "what_is_not_verified": "המועד המדויק ורשימות השבויים שייכללו בחילופים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/08/ukraine-war-briefing-zelenskyy-claims-russia-now-at-its-weakest-on-battlefield-in-years",
       "published_at": "2026-12-08T01:02:18+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12081350-10",
     "title": "גינוי רוסי של שיתוף פעולה מודיעיני מערבי עם אוקראינה",
     "summary": "בקרמלין ובמשרד החוץ הרוסי טענו כי כוונות מערביות לספק מודיעין לתקיפות בעומק שטח רוסיה מהוות פעולה עוינת ומגבירות את הסיכון למעורבות ישירה של ברית נאט\"ו בעימות.",
     "axis": "מדיני-ביטחוני רוסיה-מערב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T12:01:09+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T12:01:09+00:00",
     "last_update_at": "2026-12-08T12:29:56+00:00",
     "what_is_not_verified": "סוג המידע המודיעיני הספציפי שלטענת מוסקבה מועבר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2231277",
       "published_at": "2026-12-08T12:29:56+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2231263",
       "published_at": "2026-12-08T12:01:09+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים הכולל בקרב אזרחים בשטחים הכבושים באוקראינה אינו ידוע בוודאות",
    "היקף הכוחות האמריקניים שיוסגו מאירופה במקרה של השבתת הממשל טרם נקבע רשמית במסמך",
    "עסקת חילופי השבויים בהיקף של יותר מאלף בני אדם טרם יצאה לפועל ונמצאת בשלב תכנון והצהרות",
    "טרם הושג קונצנזוס בנאט\"ו בנוגע לאישור הפלת טילים רוסיים מעל שטח אוקראינה"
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
      "השגת מערכות הגנה אווירית וטילים ליירוט איומים רוסיים",
      "רתימת בעלות הברית להפלת טילים מעל שטח המדינה לפני חדירתם למרחב נאט\"ו",
      "המשך פגיעה בכלי שיט צבאיים של רוסיה בנתיבים בינלאומיים"
     ],
     "inferred": [
      "מניעת קריסת מערך ההגנה האזרחית והאנרגיה במהלך החורף",
      "הפעלת לחץ דיפלומטי על ארצות הברית למניעת ניתוק המודיעין והסיוע הצבאי"
     ],
     "forecast": [
      "המשך הסתמכות גוברת על מדינות אירופה לאספקת חימוש ארוך טווח ומקלטים",
      "הגברת השימוש ברחפנים וברכבים בלתי מאוישים לפיצוי על מחסור בחימושים כבדים"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "הגדרת סיוע מודיעיני מערבי לתקיפות בעומקה כפעולה עוינת המהווה השתתפות ישירה במלחמה",
      "מניעת קידום תשתיות עורפיות של צבא אוקראינה בתוך מדינות נאט\"ו"
     ],
     "inferred": [
      "הפעלת לחץ פיזי ומורלי על האוכלוסייה האוקראינית באמצעות תקיפות בלתי פוסקות בעורף",
      "ניצול חילוקי הדעות הפוליטיים בוושינגטון כדי להחליש את זרם הסיוע ליריבתה"
     ],
     "forecast": [
      "המשך תקיפות מרוכזות על ריכוזי אוכלוסייה ומוקדי תשתית כדי לשבור את כושר העמידה",
      "החרפת האיומים המדיניים כלפי מדינות אירופה שיספקו חימוש מתקדם"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "התניית הזמנת אוקראינה לפסגות בינלאומיות בסיום המלחמה",
      "אזהרה מפני השעיית כלל סיוע החוץ והסגת כוחות צבאיים במקרה של השבתת הממשל"
     ],
     "inferred": [
      "שימוש בסיוע הביטחוני כמנוף לחץ על המערכת הפוליטית הפנימית ועל הנהגת אוקראינה",
      "שאיפה לכפות משא ומתן מהיר לסיום הלחימה תוך צמצום ההתחייבויות בחו\"ל"
     ],
     "forecast": [
      "החרפת חוסר הוודאות לגבי רציפות אספקת הטילים ושיתוף המודיעין בחודשים הקרובים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmn503dlkgezo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/08/ukraine-war-briefing-zelenskyy-claims-russia-now-at-its-weakest-on-battlefield-in-years",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22018779",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/youre-not-attacking-anyone-zelensky-urges-partners-to-shoot-down-russian-missiles-over-ukraine/",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/08/trump-on-inviting-zelensky-to-the-g20-summit-if-he-ends-that-war-he-will-be-the-first-one-that-gets-invited",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/08/8066665/",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2231263",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134936",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50267",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4193039-lithuania-backs-proposal-to-shoot-down-russian-missiles-over-ukraine.html",
     "accessed_at": "2026-12-08T13:50:40+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-08T00:02:43+00:00",
  "changes": {
   "UKRAINE-12081350-01": {
    "kind": "new"
   },
   "UKRAINE-12081350-02": {
    "kind": "new"
   },
   "UKRAINE-12081350-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "טקס הדלקת חנוכייה בקייב בהשתתפות שגרירים",
    "score": 1.0
   },
   "UKRAINE-12081350-04": {
    "kind": "possible",
    "prev": "הקצאת סיוע צבאי מההולנדים לרכישת נשק אמריקאי",
    "score": 0.467
   },
   "UKRAINE-12081350-05": {
    "kind": "new"
   },
   "UKRAINE-12081350-06": {
    "kind": "new"
   },
   "UKRAINE-12081350-07": {
    "kind": "new"
   },
   "UKRAINE-12081350-08": {
    "kind": "new"
   },
   "UKRAINE-12081350-09": {
    "kind": "new"
   },
   "UKRAINE-12081350-10": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-08T1400__north-202612081400.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-08T14:00:42+00:00",
   "window": {
    "from": "2026-12-07T14:00:42+00:00",
    "to": "2026-12-08T14:00:42+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612081400"
   },
   "summary": "בזירה הצפונית מתנהל עימות פוליטי חריף בלבנון בין הממשלה והנשיא לבין חיזבאללה ותומכיו סביב סמכות המדינה ונשק הארגון, לצד מחאות רחוב. בגבול סוריה נרשמת דריכות בעקבות תקריות ביטחוניות ופעילות צבאית, בעוד שבדרום לבנון נמשכות התקפות והשמדות תשתיות.",
   "fronts": [
    {
     "name": "החזית הלבנונית הפנימית",
     "status": "הסלמה פוליטית ומהומות עקב עימות בין הממשלה לחיזבאללה"
    },
    {
     "name": "גבול ישראל-לבנון",
     "status": "פעילות צבאית והשמדת תשתיות לצד דיווחים על תקיפות ארטילריות"
    },
    {
     "name": "גבול ישראל-סוריה (דרום הגולן)",
     "status": "נפיצות גבוהה וסיכול חוליות טרור סמוך לגדר"
    }
   ],
   "events": [
    {
     "id": "NORTH-12081400-01",
     "title": "השמדת מתחם תת-קרקעי של חיזבאללה בהר דב",
     "summary": "כוחות צה\"ל השמידו מתחם תת-קרקעי ואמצעי לחימה של חיזבאללה בהר דב לאחר פעילות מודיעינית ומבצעית.",
     "axis": "ישראל-לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T15:01:19+00:00",
     "last_update_at": "2026-12-07T15:01:19+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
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
     "id": "NORTH-12081400-02",
     "title": "ירי ארטילרי ישראלי באזור חדתא שבסוריה או בלבנון",
     "summary": "דווח על ירי ארטילרי ישראלי לעבר היישוב חדתא בדרום לבנון.",
     "axis": "ישראל-לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T10:44:47+00:00",
     "last_update_at": "2026-12-08T10:44:47+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/160467/",
       "published_at": "2026-12-08T10:44:47+00:00"
      }
     ],
     "places": [
      {
       "name": "חדתא",
       "lat": 33.165,
       "lon": 35.3916
      }
     ]
    },
    {
     "id": "NORTH-12081400-03",
     "title": "חתימה על צו והעברת תיק חומרי הנפץ למועצת השיפוט בלבנון",
     "summary": "נשיא לבנון חתם על צו להעברת פרשת משאית חומרי הנפץ למועצת השיפוט, והבהיר כי לא תהיה נסיגה מההחלטה.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T06:40:35+00:00",
     "last_update_at": "2026-12-08T13:43:47+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_c0e30fd7f9853e8b",
       "url": "https://t.me/alexmehacarmel/50276",
       "published_at": "2026-12-08T13:43:47+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_c0e30fd7f9853e8b",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971621/aoun-no-retreat-from-dahr-al-baidar-explosives-case-referral-state-aut/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971621",
       "published_at": "2026-12-08T10:37:28+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_d1a266f39eea5f3a",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971585/president-aoun-signs-decree-referring-dahr-al-baydar-explosives-case-t/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971585",
       "published_at": "2026-12-08T06:40:35+00:00"
      }
     ],
     "places": [
      {
       "name": "דאהר אל-ביידר",
       "lat": 33.8103,
       "lon": 35.7619
      }
     ]
    },
    {
     "id": "NORTH-12081400-04",
     "title": "מהומות ומחאות של תומכי חיזבאללה נגד השלטון בלבנון",
     "summary": "תומכי חיזבאללה מוחים ומקיימים פעולות מחאה בעקבות החלטת הממשלה והנשיא להעביר את תיק חומרי הנפץ למערכת המשפט.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T11:00:07+00:00",
     "last_update_at": "2026-12-08T13:51:55+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134973",
       "published_at": "2026-12-08T13:51:55+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95271",
       "published_at": "2026-12-08T13:00:24+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/lebanese-president-refers-hezbollah-explosives-case-to-judicial-council/4151740",
       "published_at": "2026-12-08T11:00:07+00:00"
      }
     ],
     "places": [
      {
       "name": "לבנון",
       "lat": 40.3757,
       "lon": -76.4626
      }
     ]
    },
    {
     "id": "NORTH-12081400-05",
     "title": "סיכול חוליית מחבלים בדרום רמת הגולן בגבול סוריה",
     "summary": "כוחות צה\"ל סיכלו חוליית מחבלים שחצתה או הגיעה סמוך לגדר הגבול בדרום רמת הגולן.",
     "axis": "ישראל-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-07T12:26:52+00:00",
     "last_update_at": "2026-12-08T09:20:15+00:00",
     "what_is_not_verified": "זהותם המדויקת ושיוכם הארגוני של חברי החוליה",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383964942",
       "published_at": "2026-12-08T09:20:15+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/the-foiling-of-the-terrorist-cell-in-the-yarmouk-basin-isis-an-independent-jihadist-cell-or-a-threat-from-within-the-ranks-of-the-new-syrian-army/",
       "published_at": "2026-12-07T12:26:52+00:00"
      }
     ],
     "places": [
      {
       "name": "ואדי עבדין",
       "lat": 32.8011,
       "lon": 35.8268
      },
      {
       "name": "דרעא",
       "lat": 32.6228,
       "lon": 36.1068
      }
     ]
    }
   ],
   "not_verified": [
    "הזהות המדויקת והשיוך הארגוני של המחבלים שחוסלו בוואדי עבדין (האם מדובר בדאעש, בשליחות איראנית או בפעילים סורים לשעבר)",
    "ההשפעה המדויקת של מחאות חיזבאללה על עמדת הממשלה הלבנונית"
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
     "actor": "ממשלת לבנון ונשיא לבנון ג'וזף עאון",
     "declared": [
      "להכפיף את כלל הנשק לשליטת המדינה",
      "ליישם את הסכמת מערכת המשפט על פרשת חומרי הנפץ בלי לסגת"
     ],
     "inferred": [
      "לרסן את כוחו העצמאי של חיזבאללה ולחזק את ריבונות המדינה",
      "לשמור על אחדות לאומית סביב צבא לבנון"
     ],
     "forecast": [
      "המשך החיכוך המדיני והציבורי בין תומכי חיזבאללה למוסדות השלטון"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "פעילות מחאה תחת הסיסמה מתוך הגנה על הקיום"
     ],
     "inferred": [
      "לבלום את הצעדים המשפטיים והממשלתיים נגד נשקו ותשתיותיו",
      "להפעיל לחץ ציבורי באמצעות הפגנות"
     ],
     "forecast": [
      "הגברת הלחץ נגד החלטות הממשלה בדרכים פוליטיות וציבוריות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "סיכול איומים ופגיעה בתשתיות טרור בגבול לבנון ובגבול סוריה"
     ],
     "inferred": [
      "מניעת התבססות של תשתיות צבאיות ותת-קרקעיות סמוך לגבול"
     ],
     "forecast": [
      "המשך פעילות מבצעית ממוקדת נגד יעדי טרור בגבולות הצפון"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/the-foiling-of-the-terrorist-cell-in-the-yarmouk-basin-isis-an-independent-jihadist-cell-or-a-threat-from-within-the-ranks-of-the-new-syrian-army/",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/160467/",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/lebanese-president-refers-hezbollah-explosives-case-to-judicial-council/4151740",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/971585/president-aoun-signs-decree-referring-dahr-al-baydar-explosives-case-t/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971585",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134973",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50276",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25791",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95271",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383964942",
     "accessed_at": "2026-12-08T14:00:42+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-08T00:03:56+00:00",
  "changes": {
   "NORTH-12081400-01": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "השמדת מתחם חיזבאללה בהר דב על ידי כוחות צה\"ל",
    "score": 1.0
   },
   "NORTH-12081400-02": {
    "kind": "new"
   },
   "NORTH-12081400-03": {
    "kind": "new"
   },
   "NORTH-12081400-04": {
    "kind": "new"
   },
   "NORTH-12081400-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "סיכול חוליית מחבלים באזור אגן הירמוך",
    "score": 1.0
   }
  }
 }
};

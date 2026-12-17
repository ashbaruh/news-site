/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-17T0047__yemen-202612170047.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-17T00:47:51+00:00",
   "window": {
    "from": "2026-12-16T00:47:51+00:00",
    "to": "2026-12-17T00:47:51+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612170047"
   },
   "summary": "הלחימה בין החות'ים לבין סעודיה וכוחות הממשלה התימנית התעצמה במספר חזיתות, תוך קריסת הפסקת האש משנת 2022. החות'ים משגרים טילים וכלי טיס לעבר מתקני אנרגיה, ערים ומטרות צבאיות בסעודיה, ומקיימים מצור ולחימה עצימה סביב תעז ומאריב. מנגד, כוחות הממשלה והקואליציה בראשות סעודיה מגיבים בתקיפות אוויריות והפגזות בשטח תימן ומיירטים איומים בשמי הממלכה.",
   "fronts": [
    {
     "name": "גבול תימן-סעודיה (חבל ג'אזאן)",
     "status": "פעיל; ירי קליעים ושיגורים לעבר מחנות ותשתיות אנרגיה, ויירוטים סעודיים"
    },
    {
     "name": "עומק סעודיה (ריאד, ג'דה, ג'ובייל)",
     "status": "פעיל; שיגור טילי שיוט וטילים בליסטיים לעבר יעדים אזרחיים, כלכליים וממשלתיים"
    },
    {
     "name": "מחוז תעז",
     "status": "פעיל ועצים; מצור מתמשך של החות'ים, הפגזות הדדיות ותקיפות אוויריות"
    },
    {
     "name": "חוף הים האדום ומצר באב אל-מנדב",
     "status": "מתוח ובהסלמה בעקבות התקדמות חות'ית ותקיפות סביב ערי חוף כמו מוח'א"
    },
    {
     "name": "חזית דרום מאריב",
     "status": "עימותים פעילים; ירי ארטילרי וטילי של כוחות הממשלה נגד לוחמים חות'ים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12170047-01",
     "title": "פגיעת קליע של החות'ים בתחנת כוח בג'אזאן בסעודיה",
     "summary": "החות'ים שיגרו קליע שפגע בתחנת כוח באזור ג'אזאן בדרום סעודיה, וגרם להפסקת חשמל מוגבלת ללא נפגעים. הקואליציה בראשות סעודיה הודיעה כי תגיב על הפגיעה.",
     "axis": "תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T19:38:31+00:00",
     "last_update_at": "2026-12-17T00:00:00+00:00",
     "what_is_not_verified": "אין אימות עצמאי מעבר להודעת דובר הקואליציה הסעודית והרשויות המקומיות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_48e1eeb1d656b5ca",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/17/iran-war-live-houthi-attack-on-saudi-power-plant-causes-limited-outage?traffic_source=rss",
       "published_at": "2026-12-17T00:00:00+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_48e1eeb1d656b5ca",
       "url": "https://www.sabanew.net/viewstory/157868",
       "published_at": "2026-12-16T22:57:09+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_48e1eeb1d656b5ca",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-embassy-riyadh-urges-heightened-vigilance-americans-middle-east",
       "published_at": "2026-12-16T22:48:06+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_48e1eeb1d656b5ca",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-strike-jazan-power-plant-saudi-led-coalition-says",
       "published_at": "2026-12-16T20:03:19+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_48e1eeb1d656b5ca",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-issues-lifts-alert-province-bordering-yemen",
       "published_at": "2026-12-16T19:38:31+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'אזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "YEMEN-12170047-02",
     "title": "יירוט טיל שיוט חות'י לעבר אזור ריאד",
     "summary": "ההגנה האווירית של סעודיה יירטה טיל שיוט ששוגר על ידי החות'ים לעבר אזור הבירה ריאד.",
     "axis": "תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T09:31:48+00:00",
     "last_update_at": "2026-12-16T09:31:48+00:00",
     "what_is_not_verified": "היקף הנזק או המיקום המדויק של הנפילה אינם מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-cruise-missile-launched-houthis",
       "published_at": "2026-12-16T09:31:48+00:00"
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
     "id": "YEMEN-12170047-03",
     "title": "טענת החות'ים לביצוע שש פעולות צבאיות מקיפות בסעודיה",
     "summary": "דובר הזרוע הצבאית של החות'ים הודיע על ביצוע שש תקיפות רחבות היקף בסעודיה, בהן מטרות בריאד, נמל ג'דה, מתקן פטרוכימי בג'ובייל ומחנה צבאי בג'אזאן.",
     "axis": "תימן-סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T23:10:46+00:00",
     "last_update_at": "2026-12-16T00:47:51+00:00",
     "what_is_not_verified": "מידת הפגיעה הממשית במטרות המוצהרות והנפגעים הנטענים במחנה בג'אזאן אינם מאומתים באופן בלתי תלוי.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-launched-six-attacks-saudi-arabia",
       "published_at": "2026-12-15T23:10:46+00:00"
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
      },
      {
       "name": "ג'ובייל, סעודיה",
       "lat": 27.0007,
       "lon": 49.6532
      }
     ]
    },
    {
     "id": "YEMEN-12170047-04",
     "title": "הפגזות ותקיפות במחוז תעז ועימותים בין כוחות הממשלה לחות'ים",
     "summary": "תקיפות ארטילריות ואוויריות התרחשו במחוז תעז; פגזים של החות'ים גרמו לנפגעים בקרב אזרחים בנפת סבר אל-מוואדם, וכוחות הממשלה תקפו עמדות חות'יות מהאוויר ובירי רקטי וארטילרי בתעז ובמאריב.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T07:33:00+00:00",
     "last_update_at": "2026-12-16T23:37:20+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק וזהות האחראים לתקיפת תחנת הדלק במחוז מווזע אינם מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/mawza-district-gas-station-targeted-taiz",
       "published_at": "2026-12-16T23:37:20+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/one-person-killed-houthi-shelling-taiz-80-percent-suffer-food-insecurity",
       "published_at": "2026-12-16T22:11:24+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-saudi-backed-government-forces-strike-taiz",
       "published_at": "2026-12-16T20:56:39+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/tankers-attacked-gulf-israeli-forces-kill-un-staff-syria",
       "published_at": "2026-12-16T07:33:00+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      },
      {
       "name": "מאריב, תימן",
       "lat": 15.4579,
       "lon": 45.323
      },
      {
       "name": "מווזע, תימן",
       "lat": 13.2683,
       "lon": 43.6145
      }
     ]
    },
    {
     "id": "YEMEN-12170047-05",
     "title": "תקיפות אוויריות סעודיות במוח'א ובסעדה",
     "summary": "כלי תקשורת חות'יים דיווחו על הרוגים ופצועים בתקיפות של הקואליציה בראשות סעודיה נגד מרכז רפואי בעיר הנמל מוח'א ונגד תחנת דלק בסעדה.",
     "axis": "פנים-תימן / תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-15T23:10:46+00:00",
     "last_update_at": "2026-12-16T00:47:51+00:00",
     "what_is_not_verified": "מספרי הנפגעים ומהות היעדים שנפגעו נשענים על הודעות גורמי בריאות ותקשורת חות'יים בלבד.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-launched-six-attacks-saudi-arabia",
       "published_at": "2026-12-15T23:10:46+00:00"
      }
     ],
     "places": [
      {
       "name": "מוח'א, תימן",
       "lat": 13.3179,
       "lon": 43.2501
      },
      {
       "name": "סעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    }
   ],
   "not_verified": [
    "טענות החות'ים לגרימת נפגעים רבים במחנה צבאי באזור ג'אזאן.",
    "הדיווחים של כלי התקשורת החות'יים על פגיעה מכוונת במרכז רפואי במוח'א ובנפגעים שם.",
    "מספר ההרוגים והפצועים בתקיפה המדווחת על תחנת הדלק בסעדה.",
    "ההיקף המדויק של 672 פעולות הסיכול ונטרול 254 מפקדים שיוחסו לכוחות המזוינים התימניים."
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
     "value": 3.3787,
     "unit": "ILS",
     "change_pct": 0.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-16T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "ביצוע מבצעים צבאיים נרחבים נגד מטרות, מתקנים ומחנות בסעודיה."
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וצבאי על סעודיה באמצעות פגיעה בתשתיות חשמל ונפט.",
      "חיזוק השליטה הצבאית בתימן והרחבת האחיזה לעבר נתיבי שיט במצר באב אל-מנדב."
     ],
     "forecast": [
      "המשך ירי טילים וכטב\"מים לעבר יעדי תשתית בסעודיה והחרפת המצור על תעז."
     ]
    },
    {
     "actor": "סעודיה והקואליציה",
     "declared": [
      "תגובה נחרצת לתקיפות שיטתיות של החות'ים על אזרחים ומטרות אזרחיות.",
      "הגנה על שטח הממלכה ויירוט האיומים האוויריים."
     ],
     "inferred": [
      "מניעת שיבוש משק האנרגיה והתעופה האזרחית בשטח סעודיה.",
      "בלימת ההתקדמות של החות'ים לעבר מצר באב אל-מנדב וסיוע לכוחות ממשלת תימן."
     ],
     "forecast": [
      "המשך תקיפות אוויריות ממוקדות בתימן לצד תגבור מערכי היירוט וההגנה האזרחית."
     ]
    },
    {
     "actor": "ממשלת תימן",
     "declared": [
      "דרישה לגיבוש אסטרטגיה בינלאומית מקיפה ותיאום מאמצים מול איומי החות'ים."
     ],
     "inferred": [
      "הסרת המצור החות'י מעל תעז ושימור השליטה במוקדים אסטרטגיים במאריב ובחוף."
     ],
     "forecast": [
      "המשך קרבות קרקעיים וירי ארטילרי לאורך קווי העימות בתעז ובמאריב."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/17/iran-war-live-houthi-attack-on-saudi-power-plant-causes-limited-outage?traffic_source=rss",
     "accessed_at": "2026-12-17T00:47:51+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-saudi-backed-government-forces-strike-taiz",
     "accessed_at": "2026-12-17T00:47:51+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/yemens-houthis-say-launched-six-attacks-saudi-arabia",
     "accessed_at": "2026-12-17T00:47:51+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157868",
     "accessed_at": "2026-12-17T00:47:51+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-16T10:26:05+00:00",
  "changes": {
   "YEMEN-12170047-01": {
    "kind": "new"
   },
   "YEMEN-12170047-02": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "יירוט טילים וכטב\"מים בסעודיה",
    "score": 1.0
   },
   "YEMEN-12170047-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "הצהרת החות'ים על תקיפות בסעודיה",
    "score": 1.0
   },
   "YEMEN-12170047-04": {
    "kind": "new"
   },
   "YEMEN-12170047-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "תקיפות סעודיות בתימן",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-17T0040__iran-202612170040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-17T00:40:45+00:00",
   "window": {
    "from": "2026-12-16T00:40:45+00:00",
    "to": "2026-12-17T00:40:45+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612170040"
   },
   "summary": "המערכה בין ארצות הברית ואיראן מתאפיינת בלחץ כלכלי וצבאי גובר, הכולל סגר ימי והפצצות אמריקאיות שהובילו לפגיעה קשה בייצוא הנפט האיראני ולמצוקת אנרגיה חריפה בתוך איראן. במקביל, טהראן ושלוחותיה מגיבות בפגיעה בתשתיות נפט וחשמל במדינות המפרץ, בתקיפות כלי טיס בלתי מאוישים בנתיבי השיט, ובמתקפות סייבר נגד ישראל. בזירה המדינית נמשכת מתיחות סביב שאלת חידוש המשא ומתן, לצד מאמצים של ממשלת עיראק לרסן מיליציות המזוהות עם איראן בשטחה.",
   "fronts": [
    {
     "name": "המפרץ הפרסי ומצר הורמוז",
     "status": "סגר ימי אמריקאי פעיל, תקיפת מכליות נפט בבצרה ובנתיבי שיט, והפסקת ייצוא נפט ימי מאיראן"
    },
    {
     "name": "חצי האי ערב ותימן",
     "status": "שיגורי תקיפה של החות'ים לעבר תשתיות אנרגיה בסעודיה ואיומים מוגברים על נכסים אמריקאיים"
    },
    {
     "name": "הזירה העיראקית",
     "status": "מאמצי שלטון מקומיים לפירוק יחידות המיליציה הפרו-איראנית גדודי חזבאללה לצד חתימת הסכמי אנרגיה עם חברות אמריקאיות"
    },
    {
     "name": "החזית הישראלית-איראנית",
     "status": "לוחמת סייבר ממוקדת בתעשיות ביטחוניות לצד המשך מימון איראני לארגון חמאס"
    }
   ],
   "events": [
    {
     "id": "IRAN-12170040-01",
     "title": "תקיפת החות'ים על תחנת כוח בסעודיה",
     "summary": "החות'ים שיגרו תקיפה נגד תחנת כוח בדרום סעודיה, אשר הובילה להפסקת חשמל מוגבלת ללא נפגעים שדווחו.",
     "axis": "איראן/שלוחות - המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T22:48:06+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T22:48:06+00:00",
     "last_update_at": "2026-12-17T00:00:00+00:00",
     "what_is_not_verified": "אין אימות עצמאי לגבי סוג החימוש שפגע בתחנה והיקף הנזק המדויק.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/17/iran-war-live-houthi-attack-on-saudi-power-plant-causes-limited-outage?traffic_source=rss",
       "published_at": "2026-12-17T00:00:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-embassy-riyadh-urges-heightened-vigilance-americans-middle-east",
       "published_at": "2026-12-16T22:48:06+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'וואן, סעודיה",
       "lat": 26.7105,
       "lon": 49.9629
      }
     ]
    },
    {
     "id": "IRAN-12170040-02",
     "title": "התרעת ביטחון אמריקאית על תקיפות איראן ושלוחותיה במפרץ",
     "summary": "שגרירות ארצות הברית בריאד קראה לאזרחיה להגביר ערנות בעקבות איומים מצד החות'ים ותקיפות איראניות נגד נכסים אמריקאיים בבחריין ובכווית.",
     "axis": "איראן - ארה\"ב/המפרץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T22:48:06+00:00",
     "last_update_at": "2026-12-16T22:48:06+00:00",
     "what_is_not_verified": "פרטי הנכסים שנפגעו בבחריין ובכווית ומועדי הפגיעה לא פורטו מעבר להצהרה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_64c5b01b5dbd07bd",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-embassy-riyadh-urges-heightened-vigilance-americans-middle-east",
       "published_at": "2026-12-16T22:48:06+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12170040-03",
     "title": "שר האוצר של ארצות הברית הכריז על אפס יבוא נפט סיני מאיראן עקב הסגר הימי",
     "summary": "שר האוצר האמריקאי הצהיר כי סין הפסיקה לרכוש נפט מאיראן בעקבות מבצע ההפצצות והסגר הימי של ארצות הברית על נמלי איראן.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T21:33:50+00:00",
     "last_update_at": "2026-12-16T21:33:50+00:00",
     "what_is_not_verified": "היקף הייצוא והנתונים המדויקים של היבוא הסיני לא אומתו באופן בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/china-not-buying-oil-iran-us-treasury-secretary-says",
       "published_at": "2026-12-16T21:33:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12170040-04",
     "title": "איראן האשימה חמש מדינות ערביות בסיוע לתקיפות אמריקאיות נגדה",
     "summary": "דובר משרד החוץ האיראני טען כי מדינות באזור השתתפו בתוקפנות נגדה ואיים כי המעשה לא ייסלח וייגרור אחריות משפטית וכלכלית.",
     "axis": "איראן - המפרץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T20:54:24+00:00",
     "last_update_at": "2026-12-16T20:54:24+00:00",
     "what_is_not_verified": "טענת איראן על הודאות מפורשות של ארצות הברית לגבי השתתפות המדינות הללו אינה מאומתת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-accuses-gulf-countries-aiding-war",
       "published_at": "2026-12-16T20:54:24+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12170040-05",
     "title": "איראן הכריזה על הפסקות חשמל יומיות עקב המלחמה והסגר הימי",
     "summary": "משרד האנרגיה בטהראן הודיע על הפסקות חשמל יזומות של שעתיים ביום לבתים ומעבר ללימודים מקוונים בעקבות משבר אנרגיה שהוחרף בשל המלחמה.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T01:58:37+00:00",
     "last_update_at": "2026-12-16T20:22:20+00:00",
     "what_is_not_verified": "מידת ההשפעה של תקיפות צבאיות מול קשיים פנימיים בתשתיות הגז של איראן אינה חד-משמעית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_df212a175ad98c21",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-announces-winter-power-cuts-address-energy-crisis",
       "published_at": "2026-12-16T20:22:20+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_df212a175ad98c21",
       "url": "https://www.iranintl.com/en/202612158682",
       "published_at": "2026-12-16T01:58:37+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12170040-06",
     "title": "קנדה מקשרת אירועי ירי נגד הקונסוליה האמריקאית לאיראן",
     "summary": "ראש שירות הביטחון הקנדי ציין כי אירועי ירי לעבר מוסדות יהודיים וקונסוליית ארצות הברית בטורונטו נושאים מאפיינים של דפוסי פעולה איראניים.",
     "axis": "איראן - ארה\"ב/מערב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T19:46:36+00:00",
     "last_update_at": "2026-12-16T19:46:36+00:00",
     "what_is_not_verified": "שירות הביטחון הקנדי סירב לספק ראיות או פרטים נוספים אודות הקשר האיראני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/canadas-spy-agency-says-shooting-us-consulate-toronto-bears-hallmarks-iran",
       "published_at": "2026-12-16T19:46:36+00:00"
      }
     ],
     "places": [
      {
       "name": "טורונטו, קנדה",
       "lat": 43.6535,
       "lon": -79.3839
      }
     ]
    },
    {
     "id": "IRAN-12170040-07",
     "title": "בכיר חמאס הצהיר על המשך קבלת מימון מאיראן",
     "summary": "באסם נעים מסר כי ארגון חמאס ממשיך לקבל מימון כספי מטהראן ופועל להידוק הקשרים האסטרטגיים עימה.",
     "axis": "איראן - ישראל/שלוחות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T19:07:03+00:00",
     "last_update_at": "2026-12-16T19:07:03+00:00",
     "what_is_not_verified": "סכומי המימון ודרכי העברת הכספים מאיראן לחמאס לא פורטו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22083189",
       "published_at": "2026-12-16T19:07:03+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12170040-08",
     "title": "פגיעה במכלית נפט וטביעתה באזור מצר הורמוז ומפרץ עדן",
     "summary": "ארגון הסחר הימי הבריטי דיווח על מספר הרוגים לאחר שטיל או קליע לא מזוהה פגע במכלית נפט במרחק של שלושים ושלושה מיל ימי מחופי ג'יבוטי וגרם לטביעתה.",
     "axis": "איראן - המפרץ/נתיבי שיט",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T18:52:25+00:00",
     "last_update_at": "2026-12-16T18:52:25+00:00",
     "what_is_not_verified": "זהות הגורם ששיגר את החימוש והסתירה בדיווח בין אזור ג'יבוטי לבין מצר הורמוז אינן מאומתות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_7f2384ec08befadd",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/multiple-deaths-after-tanker-attacked-djibouti-coast-ukmto",
       "published_at": "2026-12-16T18:52:25+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12170040-09",
     "title": "הוראה לפירוק שלוש חטיבות של גדודי חזבאללה בעיראק",
     "summary": "ראש ממשלת עיראק הורה על פירוק שלוש חטיבות של המיליציה הנתמכת בידי איראן ושילוב פעיליהן בתוך יחידות אחרות של כוחות הגיוס העממי.",
     "axis": "איראן/שלוחות - המפרץ/עיראק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T00:21:46+00:00",
     "last_update_at": "2026-12-16T15:08:38+00:00",
     "what_is_not_verified": "מידת הציות של פעילי המיליציה להנחיית הפירוק ומסירת הציוד טרם התבררה.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.fdd.org/analysis/iraq-moves-to-dissolve-powerful-iran-backed-kataib-hezbollah-militia/",
       "published_at": "2026-12-16T15:08:38+00:00"
      },
      {
       "source_id": "src_lwj",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.longwarjournal.org/archives/2026/12/iraq-moves-to-dissolve-powerful-iran-backed-kataib-hezbollah-militia.php",
       "published_at": "2026-12-16T15:05:53+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612169992",
       "published_at": "2026-12-16T00:21:46+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'ורף א-סח'ר, עיראק",
       "lat": 32.8682,
       "lon": 44.2159
      }
     ]
    },
    {
     "id": "IRAN-12170040-10",
     "title": "מתקפת סייבר איראנית על חברה ביטחונית בישראל",
     "summary": "קבוצת האקרים איראנית תקפה חברה ישראלית המקושרת לתעשייה הביטחונית, מחקה מידע והציגה התרעות כוזבות על גבי המחשבים.",
     "axis": "איראן - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T14:49:36+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T14:49:36+00:00",
     "last_update_at": "2026-12-16T14:49:36+00:00",
     "what_is_not_verified": "שם החברה המותקפת והיקף הנזק הממשי לתשתיותיה אינם מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/local/article/22081001",
       "published_at": "2026-12-16T14:49:36+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12170040-11",
     "title": "תקיפת כטב\"מים על שתי מכליות נפט בנמל בצרה",
     "summary": "כלי תקשורת עיראקיים דיווחו כי שתי מכליות נפט הותקפו באמצעות כלי טיס בלתי מאוישים בנמל בצרה סמוך לגבול עם כווית.",
     "axis": "איראן/שלוחות - נתיבי שיט",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T13:18:17+00:00",
     "last_update_at": "2026-12-16T13:18:17+00:00",
     "what_is_not_verified": "הזהות המדויקת של הגורם ששיגר את הכטב\"מים לא פורסמה רשמית מעבר להערכות ייחוס.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135366",
       "published_at": "2026-12-16T13:18:17+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12170040-12",
     "title": "הצהרת טראמפ בנוגע לאיראן והאיום בסיכול תוכנית הגרעין",
     "summary": "נשיא ארצות הברית טראמפ הצהיר כי לאיראן לעולם לא יהיה נשק גרעיני, תיאר את מצבה הכלכלי כקשה במיוחד ואיים בתקיפה צבאית נגד מתקן גרעיני תת-קרקעי במידת הצורך.",
     "axis": "איראן - ארה\"ב/גרעין",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T06:18:00+00:00",
     "last_update_at": "2026-12-16T06:18:00+00:00",
     "what_is_not_verified": "האפשרות המבצעית לתקוף את האתר המבוצר אינה ניתנת לאימות מתוך הטקסט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_g20",
       "url": "https://t.me/abualiexpress/135338",
       "published_at": "2026-12-16T06:18:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת איראן כי חמש מדינות ערביות הודו 14 פעמים בהשתתפות בתקיפות אמריקאיות נגדה",
    "טענת שר האוצר של ארה\"ב לפיה סין הפחיתה את רכישות הנפט מאיראן לאפס מוחלט",
    "זהות המשגרים והחימוש המדויק שפגע במכלית הנפט שנטרפה לחופי ג'יבוטי",
    "מעורבות ישירה של איראן באירועי ירי לעבר מוסדות יהודיים והקונסוליה האמריקאית בקנדה"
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
     "value": 3.3787,
     "unit": "ILS",
     "change_pct": 0.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-16T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ארצות הברית",
     "declared": [
      "מניעת נשק גרעיני מאיראן לצמיתות",
      "הפעלת סגר ימי והפצצות צבאיות כדי לעצור את ייצוא הנפט של איראן"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי מקסימלי כדי לכפות על ההנהגה האיראנית ויתורים מדיניים",
      "הרחקת מדינות האזור ומיליציות עיראקיות מהשפעת טהראן באמצעות בריתות והסכמי השקעה"
     ],
     "forecast": [
      "המשך פעילות האכיפה הימית והרחבת הסנקציות על סחר הנפט האיראני",
      "החרפת האיומים בפעולה צבאית קינטית מול מוקדי הגרעין אם ייכשלו המגעים הדיפלומטיים"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "העלאת מחיר המלחמה עבור היריבים כדי להרתיע מתקיפות נוספות",
      "ניהול משא ומתן עם ארצות הברית רק מתוך עמדת כבוד ועוצמה ללא כניעה לתכתיבים"
     ],
     "inferred": [
      "יצירת מנופי לחץ דרך שיבוש חופש השיט ואספקת הנפט במפרץ ובמצרי האזור",
      "שימור רשת השלוחות האזוריות והזרמת כספים אליהן למרות המצוקה הכלכלית הפנימית"
     ],
     "forecast": [
      "החרפת הפעולות הא-סימטריות ומתקפות הסייבר נגד יעדים אמריקאיים וישראליים",
      "החרפת העימותים הפנימיים בטהראן בין גורמים מתונים הדורשים פשרה לבין קווי הסלמה צבאיים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/17/iran-war-live-houthi-attack-on-saudi-power-plant-causes-limited-outage?traffic_source=rss",
     "accessed_at": "2026-12-17T00:40:45+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/canadas-spy-agency-says-shooting-us-consulate-toronto-bears-hallmarks-iran",
     "accessed_at": "2026-12-17T00:40:45+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/iraq-moves-to-dissolve-powerful-iran-backed-kataib-hezbollah-militia/",
     "accessed_at": "2026-12-17T00:40:45+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612169992",
     "accessed_at": "2026-12-17T00:40:45+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/local/article/22081001",
     "accessed_at": "2026-12-17T00:40:45+00:00"
    },
    {
     "source_id": "src_lwj",
     "url": "https://www.longwarjournal.org/archives/2026/12/iraq-moves-to-dissolve-powerful-iran-backed-kataib-hezbollah-militia.php",
     "accessed_at": "2026-12-17T00:40:45+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/multiple-deaths-after-tanker-attacked-djibouti-coast-ukmto",
     "accessed_at": "2026-12-17T00:40:45+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135338",
     "accessed_at": "2026-12-17T00:40:45+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-16T10:18:07+00:00",
  "changes": {
   "IRAN-12170040-01": {
    "kind": "new"
   },
   "IRAN-12170040-02": {
    "kind": "new"
   },
   "IRAN-12170040-03": {
    "kind": "new"
   },
   "IRAN-12170040-04": {
    "kind": "new"
   },
   "IRAN-12170040-05": {
    "kind": "new"
   },
   "IRAN-12170040-06": {
    "kind": "new"
   },
   "IRAN-12170040-07": {
    "kind": "new"
   },
   "IRAN-12170040-08": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פגיעת מוקש ימי במכלית נפט במזרח מצר הורמוז",
    "score": 0.65
   },
   "IRAN-12170040-09": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הוראת ממשלת עיראק לפרק שלוש חטיבות של גדודי חיזבאללה",
    "score": 1.0
   },
   "IRAN-12170040-10": {
    "kind": "new"
   },
   "IRAN-12170040-11": {
    "kind": "new"
   },
   "IRAN-12170040-12": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "איומי טראמפ בתקיפת אתר הר המכוש באיראן",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-17T0044__ukraine-202612170044.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-17T00:44:09+00:00",
   "window": {
    "from": "2026-12-16T00:44:09+00:00",
    "to": "2026-12-17T00:44:09+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612170044"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת לאורך חזית דונבאס וכוללת תקיפות אוויריות והפגזות הדדיות בעומק השטח ובאזורי העורף. לצד הקרבות נרשמה עסקת חילופי שבויים רחבת היקף בגבול בלארוס, שהתקיימה במקביל למגעים עם שליחים אמריקאים. במקביל מתנהל עימות דיפלומטי חריף סביב התנאים למשא ומתן להפסקת אש, כאשר אירופה פועלת להמשך הסנקציות והמימון בעוד בוושינגטון מופעל לחץ פוליטי על קייב.",
   "fronts": [
    {
     "name": "חזית דונבאס (דונייצק וסביבתה)",
     "status": "חילופי אש מתמשכים, הפגזות ודיווחים על היערכות לפעולות נגד"
    },
    {
     "name": "העורף וערי העימות (סומי, זפוריז'יה, קרופיבניצקי)",
     "status": "מתקפות כטב\"מים וטילים הגורמות לפגיעות בנפש ובתשתיות אזרחיות"
    },
    {
     "name": "המרחב האווירי של רומניה",
     "status": "יירוט עצמים אוויריים חשודים שחדרו מגבול הלחימה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12170044-01",
     "title": "עסקת חילופי שבויי מלחמה רחבת היקף בין רוסיה לאוקראינה בגבול בלארוס",
     "summary": "התקיימה עסקת חילופי שבויים בה הוחלפו מעל 2,000 שבויים סמוך למעבר הגבול נובה הוטה בבלארוס, בנוכחות שליחים אמריקאים. בין המשוחררים לוחמים ששבו לאוקראינה לאחר תקופות שבי ממושכות.",
     "axis": "דיפלומטיה ושבויים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T12:16:00+00:00",
     "last_update_at": "2026-12-17T00:33:00+00:00",
     "what_is_not_verified": "המספר הכולל המדויק של המשוחררים בכל צד ותנאי ההסכם המלאים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_fd9409337065d05d",
       "url": "https://www.ukrinform.net/rubric-society/4195857-zhytomyr-region-resident-denys-pylypenko-returns-home-after-more-than-four-years-in-captivity.html",
       "published_at": "2026-12-17T00:33:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_fd9409337065d05d",
       "url": "https://www.ukrinform.net/rubric-ato/4195800-soldier-from-chernivtsi-region-reported-missing-in-action-in-2024-returns-home.html",
       "published_at": "2026-12-16T23:27:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_fd9409337065d05d",
       "url": "https://kyivindependent.com/they-treat-us-like-dogs-ukrainian-pows-recount-russian-captivity-after-historic-prisoner-exchange/",
       "published_at": "2026-12-16T22:53:09+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_fd9409337065d05d",
       "url": "https://www.bbc.co.uk/news/articles/cwdr18prkzj2o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-16T14:22:58+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_fd9409337065d05d",
       "url": "https://t.me/alexmehacarmel/50504",
       "published_at": "2026-12-16T12:16:00+00:00"
      }
     ],
     "places": [
      {
       "name": "נובה הוטה, בלארוס",
       "lat": 53.6867,
       "lon": 25.573
      }
     ]
    },
    {
     "id": "UKRAINE-12170044-02",
     "title": "פגיעות ותקיפות כטב\"מים וטילים במחוזות סומי, קירובוהראד וזפוריז'יה",
     "summary": "מתקפות רוסיות הובילו להרוגים ופצועים: משפחה בת שלוש נפשות נהרגה בקרופיבניצקי, נערה מתה מפצעיה בסומי, ופצועים נוספים נלכדו בהריסות בזפוריז'יה. נציג אוקראינה באו\"ם טען כי שברי טיל שנמצאו בסומי הכילו אורניום.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T18:30:00+00:00",
     "last_update_at": "2026-12-16T21:58:00+00:00",
     "what_is_not_verified": "הטענה בדבר הימצאות אורניום בשברי הטיל בסומי לא אומתה באופן בלתי תלוי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4196102-russian-attack-on-two-zaporizhzhia-districts-injures-two-woman-trapped-under-rubble.html",
       "published_at": "2026-12-16T21:58:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8068096/",
       "published_at": "2026-12-16T18:53:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50513",
       "published_at": "2026-12-16T18:42:19+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8068097/",
       "published_at": "2026-12-16T18:30:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קרופיבניצקי, אוקראינה",
       "lat": 48.5106,
       "lon": 32.2656
      },
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12170044-03",
     "title": "דיווח על הרוגים בהפגזות אוקראיניות בדונייצק והיערכות למתקפת נגד",
     "summary": "סוכנות הידיעות הרוסית דיווחה על 16 אירועי הפגזה של כוחות אוקראיניים שגרמו לשישה הרוגים ולשישה פצועים. במקביל נמסר על היערכות אוקראינית לפעולת נגד באזור קונסטנטינובקה.",
     "axis": "חזית דונבאס",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T21:13:23+00:00",
     "last_update_at": "2026-12-16T21:35:44+00:00",
     "what_is_not_verified": "היקף הנפגעים וההכנות האוקראיניות למתקפת נגד מבוססים על דיווחי צד בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2236543",
       "published_at": "2026-12-16T21:35:44+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50515",
       "published_at": "2026-12-16T21:13:23+00:00"
      }
     ],
     "places": [
      {
       "name": "דונייצק, אוקראינה",
       "lat": 48.0159,
       "lon": 37.8013
      },
      {
       "name": "קונסטנטינובקה, אוקראינה",
       "lat": 48.5349,
       "lon": 37.6924
      }
     ]
    },
    {
     "id": "UKRAINE-12170044-04",
     "title": "דחיית סיוע כספי של האיחוד האירופי וקידום חבילת סנקציות חדשה נגד רוסיה",
     "summary": "נשיא המועצה האירופית הצהיר כי אישור תוכנית המימון הנוספת לקייב נדחה לחודש ינואר, בעוד חבילת הסנקציות ה-22 של האיחוד נגד רוסיה צפויה להתקבל עד סוף השנה הנוכחית.",
     "axis": "סנקציות וסיוע בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T18:26:00+00:00",
     "last_update_at": "2026-12-17T00:12:14+00:00",
     "what_is_not_verified": "פרטי חבילת הסנקציות המדויקים ותנאי ההלוואה הסופיים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2236561",
       "published_at": "2026-12-17T00:12:14+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8068091/",
       "published_at": "2026-12-16T18:26:00+00:00"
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
     "id": "UKRAINE-12170044-05",
     "title": "חילוקי דעות דיפלומטיים סביב תנאי המשא ומתן לסיום המלחמה",
     "summary": "נשיא ארצות הברית טראמפ טען כי פוטין מעוניין בהסכם בעוד זלנסקי פחות מוכן לכך, אמירה שגררה גינויים והסתייגויות מצד מנהיגי צרפת, איטליה, לטביה והולנד. זלנסקי הביע נכונות לפגישה בצרפת או בשיחת וידאו, בעוד בקרמלין הציעו מפגש במוסקבה.",
     "axis": "משא ומתן ומגעים דיפלומטיים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T15:43:40+00:00",
     "last_update_at": "2026-12-17T00:22:17+00:00",
     "what_is_not_verified": "האם מתקיימים מגעים ישירים מעבר לחילופי ההצהרות הפומביות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2236563",
       "published_at": "2026-12-17T00:22:17+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2236559",
       "published_at": "2026-12-16T23:51:50+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4196101-zelensky-names-france-as-possible-venue-for-meeting-with-putin.html",
       "published_at": "2026-12-16T21:32:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/16/putin-s-donbas-deadline-slips-to-2027-bloomberg-reports-as-kyiv-warns-that-he-doesn-t-want-peace",
       "published_at": "2026-12-16T20:20:55+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8068101/",
       "published_at": "2026-12-16T19:12:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50511",
       "published_at": "2026-12-16T16:43:50+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/16/france-ukraine-macron-zelenskyy-russia-putin-g20-europe-latest-news",
       "published_at": "2026-12-16T15:43:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12170044-06",
     "title": "אזהרה רוסית לגרמניה מפני אספקת טילי שיוט מסוג טאורוס",
     "summary": "שגריר רוסיה בגרמניה הזהיר כי אספקת טילי טאורוס לאוקראינה תהווה מעורבות ישירה של גרמניה בעימות ותחצה קו אדום מבחינת מוסקבה, שכן שימוש בהם דורש תמיכה של מומחים גרמנים.",
     "axis": "סיוע צבאי וקווים אדומים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T23:30:14+00:00",
     "last_update_at": "2026-12-16T23:30:14+00:00",
     "what_is_not_verified": "האם התקבלה החלטה רשמית בגרמניה להעביר את הטילים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2236557",
       "published_at": "2026-12-16T23:30:14+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12170044-07",
     "title": "יירוט עצם אווירי בלתי מזוהה במרחב האווירי של רומניה",
     "summary": "מטוס קרב רומני הפיל מטרה שחדרה למרחב האווירי של המדינה לאחר שהוזנקו מספר מטוסי קרב. בבדיקה ראשונית העריכו הטייסים כי מדובר בעצמים הדומים לבלוני מזג אוויר.",
     "axis": "זליגת המלחמה למדינות שכנות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T15:43:40+00:00",
     "last_update_at": "2026-12-16T15:43:40+00:00",
     "what_is_not_verified": "זהות המפעיל של העצמים ומטרתם המדויקת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/16/france-ukraine-macron-zelenskyy-russia-putin-g20-europe-latest-news",
       "published_at": "2026-12-16T15:43:40+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "הטענה של נציג אוקראינה באו\"ם בדבר רכיבי אורניום בשברי טיל רוסי בסומי",
    "דיווח על הכנות ממשיות של צבא אוקראינה למתקפת נגד בקונסטנטינובקה",
    "הערכת בלומברג לפיה פוטין דחה את יעד כיבוש כל דונבאס לאמצע שנת 2027",
    "טענות הצבא הרוסי על היקף השטחים שנכבשו מתחילת השנה (מעל 8,100 קמ\"ר)"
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
     "value": 1.0704,
     "unit": "USD",
     "change_pct": -0.27,
     "source_id": "src_ecb",
     "as_of": "2026-12-16T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "הגדרת אספקת טילי טאורוס כקו אדום ומעורבות גרמנית ישירה במלחמה",
      "קריאה להנהגה האוקראינית להגיע לשיחות ישירות במוסקבה"
     ],
     "inferred": [
      "מיצוי המאמץ הצבאי להשלמת ההשתלטות על מחוזות דונבאס לפני פנייה למו\"מ מהותי",
      "ניסיון להעמיק את הקרע בין ארצות הברית לבין אוקראינה ובעלות בריתה באירופה"
     ],
     "forecast": [
      "המשך לחץ התקפי לאורך קווי המגע בדונבאס תוך שמירה על עמימות לגבי תנאי סיום המלחמה"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "מוכנות למפגש פסגה משולש בכל מדינה ניטרלית למעט רוסיה ובלארוס",
      "שחרור כלל שבויי המלחמה והגנה על האוכלוסייה האזרחית מפני תקיפות"
     ],
     "inferred": [
      "בלימת הלחץ האמריקאי לוויתורים טריטוריאליים באמצעות הידוק הקשרים עם בירות אירופה",
      "הבטחת מקורות מימון ואספקת אמל\"ח ארוכת טווח כדי לייצב את הכלכלה וקווי ההגנה"
     ],
     "forecast": [
      "המשך התעקשות על נוכחות אירופית בכל מתווה מדיני והתנגדות להסכמים ללא ערבויות ביטחוניות"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "שאיפה לפתרון שבו שני הצדדים מרוויחים יותר ממה שהם מוותרים",
      "קריאה להאצת צעדים להסכם מדיני ולהפסקת הלחימה"
     ],
     "inferred": [
      "הפעלת מנופי לחץ ישירים על הנהגת אוקראינה להתגמשות טריטוריאלית ופוליטית",
      "צמצום ההתחייבויות הצבאיות והכספיות של וושינגטון תוך גלגול הנטל לאירופה"
     ],
     "forecast": [
      "המשך יוזמות תיווך מהירות לצד חיכוך גובר עם בעלות הברית במערב אירופה סביב תנאי ההסדר"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cwdr18prkzj2o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-17T00:44:09+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/live/2026/dec/16/france-ukraine-macron-zelenskyy-russia-putin-g20-europe-latest-news",
     "accessed_at": "2026-12-17T00:44:09+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/they-treat-us-like-dogs-ukrainian-pows-recount-russian-captivity-after-historic-prisoner-exchange/",
     "accessed_at": "2026-12-17T00:44:09+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/feature/2026/12/16/putin-s-donbas-deadline-slips-to-2027-bloomberg-reports-as-kyiv-warns-that-he-doesn-t-want-peace",
     "accessed_at": "2026-12-17T00:44:09+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/16/8068101/",
     "accessed_at": "2026-12-17T00:44:09+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2236557",
     "accessed_at": "2026-12-17T00:44:09+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50511",
     "accessed_at": "2026-12-17T00:44:09+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4196101-zelensky-names-france-as-possible-venue-for-meeting-with-putin.html",
     "accessed_at": "2026-12-17T00:44:09+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-16T10:24:15+00:00",
  "changes": {
   "UKRAINE-12170044-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "עסקת חילופי שבויים נרחבת בין רוסיה לאוקראינה בבלארוס",
    "score": 1.0
   },
   "UKRAINE-12170044-02": {
    "kind": "possible",
    "prev": "תקיפות טילים רוסיות על חרקוב",
    "score": 0.467
   },
   "UKRAINE-12170044-03": {
    "kind": "new"
   },
   "UKRAINE-12170044-04": {
    "kind": "new"
   },
   "UKRAINE-12170044-05": {
    "kind": "possible",
    "prev": "הצהרת זלנסקי על נכונות לפרישה בתמורה לסיום המלחמה",
    "score": 0.467
   },
   "UKRAINE-12170044-06": {
    "kind": "new"
   },
   "UKRAINE-12170044-07": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-17T0051__north-202612170051.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-17T00:51:39+00:00",
   "window": {
    "from": "2026-12-16T00:51:39+00:00",
    "to": "2026-12-17T00:51:39+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612170051"
   },
   "summary": "בגזרה הצפונית נרשמת מתיחות גבוהה מול סוריה עקב פגיעת פגז תותחנים ישראלי בעמדת משקיפי האו\"ם ברמת הגולן והחרמון, שגרמה להרג חיילים וללחץ דיפלומטי על ישראל. במקביל, בלבנון מתמודד חזבאללה עם יוזמות מדיניות לחירוק אחיזתו ועם לחץ ממשלתי לפירוק נשקו, ומגיב בגיוס תומכים למחאות ובהתנגדות לכל כוח בינלאומי חדש. בדרום לבנון צה\"ל ממשיך להפגין נוכחות באמצעות ירי והפעלת כטב\"מים באזור החיץ.",
   "fronts": [
    {
     "name": "דרום סוריה ורמת הגולן",
     "status": "מתיחות צבאית ומדינית חריפה בעקבות פגיעת צה\"ל בכוח אונדו\"ף"
    },
    {
     "name": "דרום לבנון",
     "status": "המשך ירי ארטילרי, טיסות כטב\"מים וחיכוך סביב אזור החיץ"
    },
    {
     "name": "פנים לבנון (ביירות)",
     "status": "אי-שקט פוליטי ומחאות רחוב על רקע יוזמות לפירוק חזבאללה מנשקו"
    }
   ],
   "events": [
    {
     "id": "NORTH-12170051-01",
     "title": "ירי ארטילרי של צה\"ל פגע בעמדת כוח האו\"ם בדרום סוריה",
     "summary": "פגז ארטילרי שנורה על ידי סוללת מילואים של חטיבה 810 של צה\"ל סטה ממסלולו ופגע בעמדת כוח האו\"ם (אונדו\"ף) באזור החרמון ורמת הגולן בדרום סוריה, וכתוצאה מכך נהרגו חיילים נפאליים ונפצעו נוספים.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T14:42:42+00:00",
     "last_update_at": "2026-12-17T00:24:27+00:00",
     "what_is_not_verified": "המספר המדויק של הנפגעים (חלק מהדיווחים מונים 2 או 3 הרוגים, בעוד אחרים מציינים 4 הרוגים ומספרי פצועים שנעים בין 6 ל-12), וכן האם הכשל היה טכני בלבד או טעות אנוש בזיהוי וטיווח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/17/israeli-attack-on-un-troops-raises-questions-over-syria-mission?traffic_source=rss",
       "published_at": "2026-12-17T00:24:27+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/17/outrage-after-israeli-strike-on-un-facility-in-syria-kills-four?traffic_source=rss",
       "published_at": "2026-12-17T00:21:08+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/r1mz700g11me",
       "published_at": "2026-12-16T22:13:23+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/c6j9mkke711no?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-16T20:46:34+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/16/israel-kills-two-un-peacekeepers-southern-syria",
       "published_at": "2026-12-16T20:19:39+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/four-dead-israeli-strike-un-facility-syria",
       "published_at": "2026-12-16T19:01:25+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israeli-strike-kills-least-four-nepalese-peacekeepers-un-facility-syria",
       "published_at": "2026-12-16T18:46:32+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/us-seeks-revive-syria-israel-talks-after-change-israeli-government",
       "published_at": "2026-12-16T18:46:32+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/22083191",
       "published_at": "2026-12-16T18:12:13+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135385",
       "published_at": "2026-12-16T18:11:20+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25849",
       "published_at": "2026-12-16T18:07:29+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/163902/",
       "published_at": "2026-12-16T18:03:50+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rylwnhebqe",
       "published_at": "2026-12-16T17:21:40+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/163857/",
       "published_at": "2026-12-16T16:31:29+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261216-israeli-says-military-inadvertently-hit-un-post-in-syria-killing-two-peacekeepers",
       "published_at": "2026-12-16T16:24:39+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25847",
       "published_at": "2026-12-16T14:51:34+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966350",
       "published_at": "2026-12-16T14:42:42+00:00"
      }
     ],
     "places": [
      {
       "name": "החרמון, סוריה",
       "lat": 33.4169,
       "lon": 35.8564
      }
     ]
    },
    {
     "id": "NORTH-12170051-02",
     "title": "גינויים בינלאומיים של סוריה, טורקיה ונפאל נגד ישראל",
     "summary": "סוריה, טורקיה ומשרד החוץ של נפאל גינו בחריפות את הפגיעה בעמדת אונדו\"ף ודרשו את נסיגת צה\"ל מהשטח הסורי ושמירה על החוק הבינלאומי.",
     "axis": "ישראל - סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T16:31:29+00:00",
     "last_update_at": "2026-12-16T21:58:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/turkiye/turkiye-condemns-israeli-attack-on-un-observer-force-in-southern-syria/4162046",
       "published_at": "2026-12-16T21:58:00+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.dailysabah.com/politics/diplomacy/turkiye-condemns-israels-unlawful-attack-on-un-post-in-syria",
       "published_at": "2026-12-16T21:29:00+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/world/turkiye-condemns-israeli-attack-on-un-peacekeepers-in-southern-syria/4162014",
       "published_at": "2026-12-16T20:50:38+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/nepals-foreign-minister-speaks-syrian-israeli-officials-after-un-attack",
       "published_at": "2026-12-16T18:18:09+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/163857/",
       "published_at": "2026-12-16T16:31:29+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      },
      {
       "name": "אנקרה, טורקיה",
       "lat": 39.9208,
       "lon": 32.854
      }
     ]
    },
    {
     "id": "NORTH-12170051-03",
     "title": "התנגדות חזבאללה ליוזמת הריבונות בלבנון ומחאות בביירות",
     "summary": "ארגון חזבאללה פרסם הודעה הדוחה יוזמה בינלאומית בהובלה אמריקנית בלבנון וטען כי כוח שייפרס בניגוד להחלטה 1701 ייחשב כוח כיבוש, במקביל למחאות והתנגשויות ברחובות ביירות.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T06:13:18+00:00",
     "last_update_at": "2026-12-16T16:44:17+00:00",
     "what_is_not_verified": "מידת התיאום המבצעי המדויק בין מארגני המחאות להנהגת חזבאללה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/163872/",
       "published_at": "2026-12-16T16:44:17+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/the-protests-in-lebanon-as-a-smokescreen-for-hezbollahs-military-rebuilding-and-force-buildup-efforts/",
       "published_at": "2026-12-16T11:51:12+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/cwkgr51gxm90o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-16T06:13:18+00:00"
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
     "id": "NORTH-12170051-04",
     "title": "פעילות צבאית של צה\"ל בדרום לבנון ופגיעה בחקלאות המקומית",
     "summary": "תושבים בדרום לבנון מדווחים על הפגזות יומיות ופעילות כלי טיס בלתי מאוישים באזור החיץ, הפוגעות ביכולת המסיק ובחיי התושבים בכפרים.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T18:32:34+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T18:32:34+00:00",
     "last_update_at": "2026-12-16T18:32:34+00:00",
     "what_is_not_verified": "היקף ההרס המדויק של מבנים ושטחים בכפרי הדרום הנטענים על ידי גורמים מקומיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_the_new_arab",
       "url": "https://www.newarab.com/features/how-israeli-attacks-are-contaminating-lebanons-farmland",
       "published_at": "2026-12-16T18:32:34+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר ההרוגים והפצועים הסופי בקרב חיילי כוח אונדו\"ף (דיווחים שנעים בין 2 ל-4 הרוגים)",
    "הסיבה המדויקת לסטיית הפגז בצה\"ל: האם מדובר בכשל טכני בהכנת הפגז או בטעות אנוש בכיוון",
    "טענות על שיעור ההרס המדויק בכפרים בדרום לבנון"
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
     "value": 3.3787,
     "unit": "ILS",
     "change_pct": 0.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-16T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "ביצוע פעילות מבצעית שגרתית לשיבוש והפגנת נוכחות בגבול הסורי",
      "תחקור מעמיק של התקרית בסוריה באמצעות ועדת חקירה צבאית"
     ],
     "inferred": [
      "מניעת הגבלת חופש הפעולה הצבאי בגבול סוריה בעקבות לחץ מדיני",
      "שימור אזורי חיץ ביטחוניים מול סוריה ולבנון"
     ],
     "forecast": [
      "ישראל תיאלץ להגביר את הפיקוח על נהלי הירי ולתאם עמדות עם גורמים בינלאומיים למניעת לחץ לנסיגה"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "דחיית כל יוזמה בינלאומית המטילה חסות אמריקנית או חורגת מהחלטה 1701",
      "הגדרת כל כוח צבאי שייפרס מחוץ להסכמים ככוח כיבוש"
     ],
     "inferred": [
      "ניצול המשבר הפוליטי והמחאות הפנימיות לשיקום היכולות הצבאיות ומניעת פירוקו מנשק",
      "שימור השפעתו האזרחית והמוניציפלית בלבנון"
     ],
     "forecast": [
      "המשך הפעלת לחץ אזרחי ופוליטי למניעת יישום החלטות נגדו"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "דרישה לנסיגת כוחות צה\"ל מהשטחים שאליהם נכנסו",
      "חזרה מלאה להסכם הפרדת הכוחות משנת 1974 והגנה על כוחות האו\"ם"
     ],
     "inferred": [
      "רתימת התקרית הבינלאומית להפעלת לחץ דיפלומטי על ישראל באו\"ם ובקרב המעצמות"
     ],
     "forecast": [
      "סוריה תמשיך לפעול בערוצים הדיפלומטיים מול מועצת הביטחון ומדינות האו\"ם"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/17/outrage-after-israeli-strike-on-un-facility-in-syria-kills-four?traffic_source=rss",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/the-protests-in-lebanon-as-a-smokescreen-for-hezbollahs-military-rebuilding-and-force-buildup-efforts/",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/163872/",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/us-seeks-revive-syria-israel-talks-after-change-israeli-government",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/world/turkiye-condemns-israeli-attack-on-un-peacekeepers-in-southern-syria/4162014",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/videos/cwkgr51gxm90o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/diplomacy/turkiye-condemns-israels-unlawful-attack-on-un-post-in-syria",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261216-israeli-says-military-inadvertently-hit-un-post-in-syria-killing-two-peacekeepers",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/16/israel-kills-two-un-peacekeepers-southern-syria",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/defense/article/22083191",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/nepals-foreign-minister-speaks-syrian-israeli-officials-after-un-attack",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/features/how-israeli-attacks-are-contaminating-lebanons-farmland",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135385",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25847",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966350",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rylwnhebqe",
     "accessed_at": "2026-12-17T00:51:39+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-16T10:42:36+00:00",
  "changes": {
   "NORTH-12170051-01": {
    "kind": "new"
   },
   "NORTH-12170051-02": {
    "kind": "possible",
    "prev": "מרוקו חידשה את הייצוג הדיפלומטי בסוריה ברמת שגריר",
    "score": 0.633
   },
   "NORTH-12170051-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנות ועימותים אלימים בביירות על רקע ניסיונות פירוק חזבאללה מנשקו",
    "score": 1.0
   },
   "NORTH-12170051-04": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "פעילות מבצעית וירי כוחות צה\"ל בדרום לבנון",
    "score": 0.65
   }
  }
 }
};

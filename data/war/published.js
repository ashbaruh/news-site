/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-25T1728__yemen-202612251728.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-25T17:28:28+00:00",
   "window": {
    "from": "2026-12-24T17:28:28+00:00",
    "to": "2026-12-25T17:28:28+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612251728"
   },
   "summary": "הזירה התימנית מאופיינת בהסלמה צבאית משמעותית בין החות'ים לבין כוחות ממשלת תימן והקואליציה בהובלת סעודיה. הלחימה מתמקדת בהידוק המצור ובקרבות סביב העיר תעז לצד פגיעה הדדית בתשתיות כלכליות ונמלים, דוגמת ראס עיסא. במקביל, העימות גולש אל מעבר לגבול באמצעות שיגור כטב\"מים חות'יים לעבר יעדים בעומק סעודיה ואיומים על נמליה בים האדום.",
   "fronts": [
    {
     "name": "חזית תעז",
     "status": "קרבות עזים, הידוק המצור החות'י עם כיבוש נקודת גובה ומבצעי תקיפה מסיביים של צבא תימן"
    },
    {
     "name": "חזית חוף הים האדום ונמלי חודידה",
     "status": "פגיעות בכלי שיט, פעילות נגד הברחות דלק ותקיפות קואליציה בנמל ראס עיסא"
    },
    {
     "name": "חזית תימן - עומק סעודיה",
     "status": "שיגורי כטב\"מים חות'יים שיורטו בריאד ואיומי תקיפה נגד נמלי סעודיה בים האדום"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12251728-01",
     "title": "תקיפה אווירית נגד כלי שיט בנמל ראס עיסא",
     "summary": "כלי שיט שניסה לפרוק מטען דלק בנמל ראס עיסא הותקף מהאוויר. גורמי תקשורת המזוהים עם החות'ים טענו כי מדובר בתקיפה סעודית שגרמה לשני הרוגים ועשרה פצועים, בעוד הקואליציה ציינה קודם לכן שפעלה נגד כלי שיט מבריחים.",
     "axis": "הים האדום / חופי תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T14:52:38+00:00",
     "last_update_at": "2026-12-25T14:52:38+00:00",
     "what_is_not_verified": "זהות התוקף המדויקת, היקף הנזק ומספר הנפגעים הסופי אינם מאומתים באופן עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/vessel-struck-yemens-ras-isa-port",
       "published_at": "2026-12-25T14:52:38+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      },
      {
       "name": "חודידה, תימן",
       "lat": 14.7979,
       "lon": 42.9545
      }
     ]
    },
    {
     "id": "YEMEN-12251728-02",
     "title": "יירוט כלי טיס בלתי מאויש ששוגר לעבר ריאד",
     "summary": "כוחות ההגנה האווירית של הקואליציה בהובלת סעודיה יירטו והשמידו כלי טיס בלתי מאויש ששיגרו החות'ים לעבר העיר ריאד.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T09:58:12+00:00",
     "last_update_at": "2026-12-25T12:38:04+00:00",
     "what_is_not_verified": "מיקום השיגור המדויק ואופי הנזק של שברי היירוט לא צוינו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_04b9e1b601f5ef06",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/recap-iran-steps-diplomatic-and-military-messaging-over-hormuz",
       "published_at": "2026-12-25T12:38:04+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_04b9e1b601f5ef06",
       "url": "https://www.sabanew.net/viewstory/158369",
       "published_at": "2026-12-25T11:53:10+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_04b9e1b601f5ef06",
       "url": "https://www.newarab.com/news/jurf-al-sakhr-iraq-denies-reported-strike-kataeb-hezbollah",
       "published_at": "2026-12-25T09:58:12+00:00"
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
     "id": "YEMEN-12251728-03",
     "title": "מבצעים צבאיים נרחבים של כוחות ממשלת תימן נגד החות'ים",
     "summary": "כוחות ממשלת תימן ביצעו מעל אלף תקיפות ארטילריה, גיחות אוויר ושיגורי רקטות, וטענו לנטרול קרוב לאלף לוחמים חות'ים, במיוחד סביב העיר תעז.",
     "axis": "הלחימה בתוך תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T12:37:42+00:00",
     "last_update_at": "2026-12-25T14:44:14+00:00",
     "what_is_not_verified": "מספר הנפגעים החות'ים המדויק ומספר התקיפות לא אומתו באופן בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_b742d76d4a03f3b7",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-forces-say-nearly-1000-houthis-killed-latest-operations",
       "published_at": "2026-12-25T14:44:14+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_b742d76d4a03f3b7",
       "url": "https://www.sabanew.net/viewstory/158370",
       "published_at": "2026-12-25T12:37:42+00:00"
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
     "id": "YEMEN-12251728-04",
     "title": "השתלטות החות'ים על פסגה אסטרטגית המשקיפה על תעז",
     "summary": "החות'ים כבשו פסגה הררית אסטרטגית המשקיפה על העיר הנצורה תעז, מהלך המחזק את אחיזתם במצור על העיר שבה גוברים הקרבות מאז קריסת שביתת הנשק.",
     "axis": "הלחימה בתוך תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T16:30:24+00:00",
     "last_update_at": "2026-12-24T17:28:28+00:00",
     "what_is_not_verified": "שמה המדויק של הפסגה וההשפעה הטקטית המיידית בשטח לא פורטו.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_al_monitor",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-seize-key-peak-overlooking-besieged-city",
       "published_at": "2026-12-24T16:30:24+00:00"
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
     "id": "YEMEN-12251728-05",
     "title": "הפגזה וצליפה חות'ית פצעו שמונה אזרחים בתעז",
     "summary": "שמונה אזרחים, ביניהם נשים וילדים, נפצעו כתוצאה מהפגזות ומירי צלפים שביצעו החות'ים בעיר תעז.",
     "axis": "הלחימה בתוך תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T20:31:44+00:00",
     "last_update_at": "2026-12-24T20:31:44+00:00",
     "what_is_not_verified": "חומרת הפציעות ומיקומי הפגיעה המדויקים בתוך העיר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_366a74baf4864631",
       "url": "https://www.sabanew.net/viewstory/158352",
       "published_at": "2026-12-24T20:31:44+00:00"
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
     "id": "YEMEN-12251728-06",
     "title": "מחאות עממיות ודרישה להסרת המצור על תעז",
     "summary": "הפגנות נערכו בערים עדן וסיאון בדרישה לפעולה בינלאומית דחופה לשבירת המצור שמשליטים החות'ים על העיר תעז, לצד קריאה דומה של שרת החוץ התימנית.",
     "axis": "הלחימה בתוך תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T20:27:49+00:00",
     "last_update_at": "2026-12-25T15:17:42+00:00",
     "what_is_not_verified": "היקף המשתתפים המדויק בהפגנות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_829e6a044b4ccc8f",
       "url": "https://www.sabanew.net/viewstory/158371",
       "published_at": "2026-12-25T15:17:42+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_32625505c8afa08b",
       "url": "https://www.sabanew.net/viewstory/158367",
       "published_at": "2026-12-25T11:45:05+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_e87ed15607157bea",
       "url": "https://www.sabanew.net/viewstory/158351",
       "published_at": "2026-12-24T20:27:49+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      },
      {
       "name": "סיאון, תימן",
       "lat": 15.9441,
       "lon": 48.7926
      },
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    }
   ],
   "not_verified": [
    "טענת צבא תימן על חיסול 987 לוחמים חות'ים במבצעים האחרונים",
    "טענת החות'ים על שני הרוגים ועשרה פצועים בתקיפה הסעודית בנמל ראס עיסא",
    "היקף הנזק המדויק לכלי השיט שהותקף בנמל ראס עיסא"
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
      "להטיל מצור על נמלי סעודיה בים האדום ולדרוש מחברות ספנות לפנות את עובדיהן",
      "להכניע ולהשתלט על העיר תעז"
     ],
     "inferred": [
      "שימור עורקי אספקת דלק דרך נמל ראס עיסא תוך עקיפת מנגנוני הפיקוח",
      "הפעלת לחץ צבאי ישיר על סעודיה באמצעות שיגורים לעבר ריאד כדי להרתיע מתקיפות נמלים"
     ],
     "forecast": [
      "המשך ניסיונות תקיפה אווירית ושיגור כטב\"מים לעבר יעדים אסטרטגיים וכלכליים בסעודיה",
      "החרפת הלחץ הצבאי וההפגזות סביב מובלעת תעז"
     ]
    },
    {
     "actor": "הקואליציה בראשות סעודיה וממשלת תימן",
     "declared": [
      "לסכל הברחות נשק ואספקה לחות'ים העוקפות את מנגנון האו\"ם בים האדום",
      "לשבור את המצור החות'י על העיר תעז ולהגן על אזרחיה",
      "להגן על שטח סעודיה מפני איומי כטב\"מים וטילים"
     ],
     "inferred": [
      "פגיעה ביכולות הכלכליות והמבצעיות של החות'ים בנמלי הים האדום",
      "בלימת ההתקדמות הקרקעית של החות'ים באמצעות ריכוז עוצמת אש אווירית וארטילרית"
     ],
     "forecast": [
      "הגברת הסיכולים הימיים והפגיעה בתשתיות נמל המשמשות את החות'ים",
      "המשך פעולות יירוט מוגברות של איומים אוויריים מעל שטח הממלכה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-seize-key-peak-overlooking-besieged-city",
     "accessed_at": "2026-12-25T17:28:28+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-forces-say-nearly-1000-houthis-killed-latest-operations",
     "accessed_at": "2026-12-25T17:28:28+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/jurf-al-sakhr-iraq-denies-reported-strike-kataeb-hezbollah",
     "accessed_at": "2026-12-25T17:28:28+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158351",
     "accessed_at": "2026-12-25T17:28:28+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-25T00:47:19+00:00",
  "changes": {
   "YEMEN-12251728-01": {
    "kind": "new"
   },
   "YEMEN-12251728-02": {
    "kind": "new"
   },
   "YEMEN-12251728-03": {
    "kind": "possible",
    "prev": "עזיבת יועצים צבאיים סורים מסעודיה עקב חילוקי דעות על ניהול המלחמה בתימן",
    "score": 0.467
   },
   "YEMEN-12251728-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "השתלטות החות'ים על פסגת הר אל-ערוס המשקיפה על תעז",
    "score": 1.0
   },
   "YEMEN-12251728-05": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פגיעה באזרחים בהפגזות ובירי צלפים בתעז",
    "score": 1.0
   },
   "YEMEN-12251728-06": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "הפגנת מחאה המונית בעדן לתמיכה בתושבי תעז",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-25T1722__iran-202612251722.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-25T17:22:07+00:00",
   "window": {
    "from": "2026-12-24T17:22:07+00:00",
    "to": "2026-12-25T17:22:07+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612251722"
   },
   "summary": "העימות בין איראן לקואליציה בהובלת ארצות הברית וישראל מתמקד בשיבוש נתיבי הסחר הימי במצר הורמוז ובמפרץ עומאן, לצד איומים הדדיים בהחרפת הפעולות הצבאיות. טהראן מפעילה לחץ צבאי ולוחמה פסיכולוגית נגד כלי שיט ותשתיות נפט באזור, תוך שימוש ברחפנים ובאיומי טילים כלפי נוכחות ארה\"ב. במקביל נרשמת מתיחות גוברת מול ממשלת עיראק סביב ריסון המיליציות החמושות, וארה\"ב מהדקת את אכיפת הסנקציות הטכנולוגיות והכלכליות.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "הסלמה ימית מתמשכת, פיצוצי מכליות ושיבוש תנועת סחר הנפט העולמי"
    },
    {
     "name": "עיראק",
     "status": "מתיחות פנימית ותקיפות רחפנים על מכליות בנמל בצרה על רקע ניסיונות לרסן מיליציות"
    },
    {
     "name": "הזירה המדינית והטכנולוגית ארה\"ב - איראן",
     "status": "חילופי איומים בהשמדת תשתיות, צעדי חקיקה לאכיפת סנקציות שבבים והגבלות תעופה"
    },
    {
     "name": "ישראל - איראן",
     "status": "מוכנות ביטחונית גבוהה וחקירת ניסיונות השפעה והסתה מבית היוצר של טהראן"
    }
   ],
   "events": [
    {
     "id": "IRAN-12251722-01",
     "title": "פיצוצים ושריפות בשתי מכליות נפט במצר הורמוז",
     "summary": "שתי מכליות נפט עלו באש בעקבות פיצוצים מזרחית למצר הורמוז ומצפון לאי רנאם, על רקע דיווחים מתמשכים על פגיעות בכלי שיט ומוקשים ימיים בנתיב השיט.",
     "axis": "איראן - ארה\"ב והמפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T10:20:53+00:00",
     "last_update_at": "2026-12-25T15:04:04+00:00",
     "what_is_not_verified": "זהות כלי השיט שנפגעו, הגורם המדויק לפיצוץ והיקף הנזקים הפיזיים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_7169c22af3d58ed4",
       "url": "https://en.irna.ir/news/86358665/Two-tankers-catch-fire-in-Strait-of-Hormuz-north-of-Ghanam-Island",
       "published_at": "2026-12-25T10:20:53+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_7169c22af3d58ed4",
       "url": "https://t.me/alexmehacarmel/50721",
       "published_at": "2026-12-25T15:04:04+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_7169c22af3d58ed4",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/recap-iran-steps-diplomatic-and-military-messaging-over-hormuz",
       "published_at": "2026-12-25T12:38:04+00:00"
      }
     ],
     "places": [
      {
       "name": "האי רנאם, עומאן",
       "lat": 26.3537,
       "lon": 56.3513
      }
     ]
    },
    {
     "id": "IRAN-12251722-02",
     "title": "איומי משמרות המהפכה בפגיעה בתשתיות בינה מלאכותית ונכסים אמריקניים",
     "summary": "דובר משמרות המהפכה ובכירים איראנים הזהירו כי חידוש התקיפות האמריקניות יוביל לפגיעה בנושאות מטוסים, בתשתיות טכנולוגיות ובאספקת הנפט והגז מהאזור.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T13:16:22+00:00",
     "last_update_at": "2026-12-25T15:06:59+00:00",
     "what_is_not_verified": "היקף הטילים הבין יבשתיים המוכנים לשיגור וממשות היכולת לפגוע בתשתיות מחשוב",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_ea6376bdc9dc0eb2",
       "url": "https://en.irna.ir/news/86358850/US-s-war-on-Iran-hits-dead-end-IRGC-spokesman",
       "published_at": "2026-12-25T15:06:59+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_ea6376bdc9dc0eb2",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-threatens-turn-us-ai-infrastructure-ashes-if-war-resumes",
       "published_at": "2026-12-25T13:16:22+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_ea6376bdc9dc0eb2",
       "url": "https://t.me/abualiexpress/135881",
       "published_at": "2026-12-25T13:55:26+00:00"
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
     "id": "IRAN-12251722-03",
     "title": "אזהרות נשיא ארה\"ב בדבר שליטה בנפט האיראני ובמצר הורמוז",
     "summary": "נשיא ארצות הברית טען כי כוחותיו שולטים בנפט האיראני ובמצר הורמוז, והזהיר את השלטון בטהראן כי אי ציות יוביל לקריסתו.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T05:14:50+00:00",
     "last_update_at": "2026-12-25T07:46:16+00:00",
     "what_is_not_verified": "מידת השליטה המעשית של כוחות ארה\"ב במתקני הנפט בתוך שטח איראן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135856",
       "published_at": "2026-12-25T07:46:16+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22138745",
       "published_at": "2026-12-25T05:14:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12251722-04",
     "title": "דיווחים סותרים על תקיפה נגד כלי רכב של גדודי חזבאללה בעיראק",
     "summary": "מקורות המזוהים עם מיליציות פרו איראניות דיווחו על תקיפה אווירית אמריקנית נגד כלי רכב במעוז הארגון בג'רף א-צח'ר, בעוד גורם ביטחוני עיראקי טען שמדובר בדליקה בצינור נפט וארה\"ב הכחישה מעורבות.",
     "axis": "ארה\"ב - המיליציות בעיראק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T19:06:01+00:00",
     "last_update_at": "2026-12-24T21:45:59+00:00",
     "what_is_not_verified": "האם התרחשה תקיפה אווירית אמריקנית או שמדובר בשריפה כתוצאה מתאונה מקומית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iraq-security-source-denies-reported-strike-kataeb-hezbollah-groups-stronghold",
       "published_at": "2026-12-24T21:45:59+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135847",
       "published_at": "2026-12-24T19:06:01+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'רף א-צח'ר, עיראק",
       "lat": 32.8733,
       "lon": 44.2191
      }
     ]
    },
    {
     "id": "IRAN-12251722-05",
     "title": "איתור רכיבי טכנולוגיה אמריקניים בכלי טיס בלתי מאוישים איראניים",
     "summary": "רכיבי שבבים מתקדמים מתוצרת חברה אמריקנית אותרו בתוך כטב\"מים איראניים ששימשו לתקיפת כוחות אמריקניים, לאחר שהועברו לרשתות הברחה בניגוד למשטר הסנקציות.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T23:54:07+00:00",
     "last_update_at": "2026-12-25T07:41:51+00:00",
     "what_is_not_verified": "נתיבי ההברחה המדויקים ומידת הידיעה של יצרנית הרכיבים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135855",
       "published_at": "2026-12-25T07:41:51+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22138702",
       "published_at": "2026-12-24T23:54:07+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12251722-06",
     "title": "תקיפות כלי שיט מול נמל בצרה ומתיחות בין טהראן לממשלת עיראק",
     "summary": "תקיפות רחפנים חוזרות נגד מכליות נפט מול חופי בצרה מיוחסות לאיראן או למיליציות מטעמה, כחלק מלחץ על ראש ממשלת עיראק המנסה לפעול לצמצום כוחן של המיליציות החמושות.",
     "axis": "איראן - עיראק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T07:35:17+00:00",
     "last_update_at": "2026-12-25T13:03:36+00:00",
     "what_is_not_verified": "זיהוי ודאי של מבצעי השיגורים מול בצרה ורמת הסיכון הישירה לחיי ראש ממשלת עיראק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612255901",
       "published_at": "2026-12-25T13:03:36+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612249004",
       "published_at": "2026-12-25T12:39:27+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22139768",
       "published_at": "2026-12-25T08:51:13+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612253646",
       "published_at": "2026-12-25T07:35:17+00:00"
      }
     ],
     "places": [
      {
       "name": "בצרה, עיראק",
       "lat": 30.4952,
       "lon": 47.8091
      }
     ]
    },
    {
     "id": "IRAN-12251722-07",
     "title": "חשד למבצע השפעה איראני לעידוד מתיחות פנימית בישראל",
     "summary": "שירות הביטחון הכללי בודק חשד למעורבות גורמי מודיעין איראניים בליבוי מהומות ובקריאה להפגנות בטייבה, באמצעות מסרים מזויפים ושיחות איומים.",
     "axis": "איראן - ישראל",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T19:13:50+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T19:13:50+00:00",
     "last_update_at": "2026-12-25T07:46:43+00:00",
     "what_is_not_verified": "הוכחה ישירה הקושרת את ההודעות והשיחות להוראה רשמית ממנגנוני הביטחון של איראן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hj4000qi11mg",
       "published_at": "2026-12-25T07:46:43+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95463",
       "published_at": "2026-12-24T19:13:50+00:00"
      }
     ],
     "places": [
      {
       "name": "טייבה, ישראל",
       "lat": 31.9531,
       "lon": 35.3012
      }
     ]
    },
    {
     "id": "IRAN-12251722-08",
     "title": "השבתת טיסות חברת תעופה איראנית בתאילנד בעקבות סנקציות",
     "summary": "נוסעים איראנים נותרו ללא מענה בשדה תעופה בתאילנד עקב איסור נחיתה וביטול טיסות של חברת מהאן אייר הנתונה תחת סנקציות של ארצות הברית.",
     "axis": "סנקציות ארה\"ב - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T09:57:33+00:00",
     "last_update_at": "2026-12-25T11:18:57+00:00",
     "what_is_not_verified": "האם ההשעיה נובעת מטעמי בטיחות טיסה מקומיים או ישירות מחשש מעיצומים אמריקניים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/travel/tourism-news/article/22140660",
       "published_at": "2026-12-25T11:18:57+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612253557",
       "published_at": "2026-12-25T09:57:33+00:00"
      }
     ],
     "places": [
      {
       "name": "פוקט, תאילנד",
       "lat": 7.9366,
       "lon": 98.3529
      }
     ]
    },
    {
     "id": "IRAN-12251722-09",
     "title": "עדכון ביטחוני בישראל סביב האיום האיראני",
     "summary": "ראש הממשלה וראש האופוזיציה בישראל קיימו פגישת תדרוך ביטחונית שהתמקדה בסוגיית איראן, בהמשך לשיחות עם גורמי ממשל בארצות הברית.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T10:20:11+00:00",
     "last_update_at": "2026-12-25T14:05:48+00:00",
     "what_is_not_verified": "פרטי המידע המודיעיני והתוכניות המבצעיות שהוצגו בפגישה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/r1kv8x2zxe",
       "published_at": "2026-12-25T14:05:48+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22140341",
       "published_at": "2026-12-25T10:20:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12251722-10",
     "title": "דיווח לא מאומת על שיגור כטב\"מים איראניים לעבר כווית",
     "summary": "ערוץ דיווחים מקומי טען כי התרחשה מתקפת כלי טיס בלתי מאוישים מאיראן לעבר שטחה של כווית, ללא אישור רשמי מגורם ממשלתי או ביטחוני.",
     "axis": "איראן - מדינות המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T17:52:32+00:00",
     "last_update_at": "2026-12-24T17:52:32+00:00",
     "what_is_not_verified": "עצם התרחשות התקיפה, שיגור הכלים, יעדיהם ותוצאותיהם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50704",
       "published_at": "2026-12-24T17:52:32+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת איראן על פגיעה ביותר מתשעים מכליות נפט במצר הורמוז בחודש האחרון",
    "דיווח על מתקפת כטב\"מים איראניים נגד יעדים בשטח כווית",
    "קיומה של תקיפה אווירית אמריקנית נגד גדודי חזבאללה בג'רף א-צח'ר בעיראק",
    "מעורבות ישירה של גורמי שלטון איראניים בהפצת חומרי הסתה בטייבה",
    "טענת נשיא ארה\"ב בדבר שליטה מלאה בנפט ובמצר הורמוז"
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
      "התניית פתיחת מצר הורמוז בהפסקת התוקפנות הצבאית האמריקנית",
      "פגיעה בתשתיות אמריקניות ואספקת האנרגיה במידה ותותקף שוב",
      "קידום סדר אזורי חדש ללא התערבות כוחות ארה\"ב"
     ],
     "inferred": [
      "הפעלת מנוף לחץ כלכלי עולמי באמצעות איום על מכליות נפט",
      "הרתעת ממשלת עיראק מפעולה נגד המיליציות הפרו איראניות",
      "עקיפת משטר הפיקוח הבינלאומי להשגת טכנולוגיה צבאית"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות באמצעות רחפנים ומיקוש נגד תנועת הספנות",
      "הגברת הלוחמה הפסיכולוגית ושימוש במסרי תעמולה כלפי המערב"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הפגנת עליונות צבאית ושליטה בנתיבי הנפט במזרח התיכון",
      "החרפת האכיפה והפיקוח על יצוא רכיבים טכנולוגיים מתקדמים"
     ],
     "inferred": [
      "בלימת התעצמות תעשיית הכטב\"מים של איראן באמצעות הידוק סנקציות",
      "מניעת סגירה הרמטית של מצר הורמוז ללא גלישה לעימות כולל"
     ],
     "forecast": [
      "המשך פעולות אכיפה ימיות וסנקציות משניות על חברות המשתפות פעולה עם טהראן",
      "תגובות נקודתיות כנגד התקפות על יעדים וכוחות אמריקניים"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הצבת האיום האיראני בראש סדר העדיפויות הביטחוני תוך תיאום אסטרטגי"
     ],
     "inferred": [
      "היערכות לתרחישי תקיפה מול מתקני איראן ושלוחותיה",
      "סיכול מאמצי חדירה והשפעה איראניים המיועדים לערעור היציבות הפנימית"
     ],
     "forecast": [
      "הידוק שיתוף הפעולה המודיעיני והמבצעי עם וושינגטון"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612253557",
     "accessed_at": "2026-12-25T17:22:07+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86358850/US-s-war-on-Iran-hits-dead-end-IRGC-spokesman",
     "accessed_at": "2026-12-25T17:22:07+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22140341",
     "accessed_at": "2026-12-25T17:22:07+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iraq-security-source-denies-reported-strike-kataeb-hezbollah-groups-stronghold",
     "accessed_at": "2026-12-25T17:22:07+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135855",
     "accessed_at": "2026-12-25T17:22:07+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50704",
     "accessed_at": "2026-12-25T17:22:07+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95463",
     "accessed_at": "2026-12-25T17:22:07+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/r1kv8x2zxe",
     "accessed_at": "2026-12-25T17:22:07+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-25T00:40:42+00:00",
  "changes": {
   "IRAN-12251722-01": {
    "kind": "possible",
    "prev": "יירוט כטב\"ם אמריקני מעל החלק המערבי של מצר הורמוז",
    "score": 0.467
   },
   "IRAN-12251722-02": {
    "kind": "possible",
    "prev": "הנחתת כטב\"ם אמריקני מסוג MQ-9 במפרץ הפרסי בידי משמרות המהפכה",
    "score": 0.467
   },
   "IRAN-12251722-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיווחים סותרים על פגיעת מכליות נפט במוקשים ימיים במצר הורמוז ומפרץ עומאן",
    "score": 0.65
   },
   "IRAN-12251722-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיווחים סותרים על פיצוץ או תקיפה של כלי רכב של כתאיב חזבאללה בעיראק",
    "score": 1.0
   },
   "IRAN-12251722-05": {
    "kind": "same",
    "from": "initial",
    "to": "assessment",
    "prev": "קידום חקיקה אמריקנית לפיקוח על שבבים בעקבות רכיבים שנמצאו בכטב\"מים איראניים",
    "score": 1.0
   },
   "IRAN-12251722-06": {
    "kind": "new"
   },
   "IRAN-12251722-07": {
    "kind": "possible",
    "prev": "מאמצי סיכול של ריגול והסתה איראנית בתוך ישראל",
    "score": 0.633
   },
   "IRAN-12251722-08": {
    "kind": "new"
   },
   "IRAN-12251722-09": {
    "kind": "new"
   },
   "IRAN-12251722-10": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-25T1726__ukraine-202612251726.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-25T17:26:32+00:00",
   "window": {
    "from": "2026-12-24T17:26:32+00:00",
    "to": "2026-12-25T17:26:32+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612251726"
   },
   "summary": "במוקד הלחימה עומדת הפסקת אש זמנית של חג המולד שנכנסה לתוקפה בתיווך אמריקאי ומחזיקה מעמד באופן חלקי, לצד האשמות הדדיות באלפי הפרות נקודתיות וירי רחפנים וארטילריה בקווי המגע. הזירה מתאפיינת בניסיונות דיפלומטיים להאריך את הפוגת האש ובשיח על עסקאות שבויים, במקביל למתיחות אזורית חריגה בעקבות יירוט טיל שיוט רוסי מעל שטח פינלנד. ארצות הברית ובעלות בריתה ממשיכות לקדם מהלכי סיוע כלכלי ואספקת הגנה אווירית לאוקראינה, בעוד רוסיה ממשיכה לשלול פריצת דרך מהותית במשא ומתן המדיני.",
   "fronts": [
    {
     "name": "חזית חרסון",
     "status": "תקיפות רחפנים הדדיות ופגיעות באוכלוסייה אזרחית חרף הפסקת האש"
    },
    {
     "name": "חזית זפורוז'יה",
     "status": "רגיעה יחסית באש כבדה ורחפנים ארוכי טווח עקב הפוגת החג"
    },
    {
     "name": "חזית דונצק",
     "status": "חילופי אש ארטילרית מקומיים ועימותים סביב עמדות בקו המגע"
    },
    {
     "name": "חזית סומי",
     "status": "שקט מתוח וחשש מפני חידוש תקיפות בתום הפוגת החג"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12251726-01",
     "title": "הפסקת האש הזמנית לחג המולד וטענות להפרות הדדיות בקו המגע",
     "summary": "הפסקת אש בת ארבעים ושמונה שעות נכנסה לתוקפה בתיווך ארצות הברית, כאשר שני הצדדים מדווחים על שקט יחסי ברוב הגזרות אך מאשימים זה את זה בהפרות מקומיות בקווי החזית שכללו תקיפות רחפנים, ירי ארטילרי ונפגעים.",
     "axis": "קו המגע הכללי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T17:14:35+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T17:14:35+00:00",
     "last_update_at": "2026-12-25T17:05:54+00:00",
     "what_is_not_verified": "היקף ההפרות המדויק ומספרי הנפגעים שכל צד מייחס לצד השני אינם ניתנים לאימות עצמאי.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1402430",
       "published_at": "2026-12-25T17:05:54+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/25/the-christmas-ceasefire-enters-its-second-day-russia-and-ukraine-accuse-each-other-of-violations-but-there-have-been-no-large-scale-strikes",
       "published_at": "2026-12-25T13:14:15+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/25/russian-attacks-ukraine-christmas-truce-violations",
       "published_at": "2026-12-25T11:58:39+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/25/ukraine-war-briefing-russia-has-received-no-other-truce-requests-putin-says-as-first-ceasefire-appears-to-hold",
       "published_at": "2026-12-25T01:45:34+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cmvggevxrdzno?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-24T17:14:35+00:00"
      }
     ],
     "places": [
      {
       "name": "זפורוז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      },
      {
       "name": "סומי, אוקראינה",
       "lat": 50.912,
       "lon": 34.8028
      }
     ]
    },
    {
     "id": "UKRAINE-12251726-02",
     "title": "פגיעות רחפנים ונפגעים אזרחיים באזור חרסון",
     "summary": "רחפנים רוסיים פגעו במבנה מגורים ובאזרחים במחוז חרסון במהלך ימי הפסקת האש, והביאו לפציעתם של לפחות שלושה אזרחים ולשריפה במבנה.",
     "axis": "חזית חרסון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T11:15:31+00:00",
     "last_update_at": "2026-12-25T16:06:41+00:00",
     "what_is_not_verified": "זהות הנפגעים המדויקת ומספר הפגיעות המצטבר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-drone-attack-injures-at-least-3-in-kherson-oblast-despite-ceasefire-officials-say/",
       "published_at": "2026-12-25T16:06:41+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198920-russian-forces-target-civilians-despite-ceasefire-injuring-three-in-drone-strikes-in-kherson-region.html",
       "published_at": "2026-12-25T14:35:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/25/the-christmas-ceasefire-enters-its-second-day-russia-and-ukraine-accuse-each-other-of-violations-but-there-have-been-no-large-scale-strikes",
       "published_at": "2026-12-25T13:14:15+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attacks-kill-2-injure-10-across-ukraine-despite-ceasefire-strike-kherson-apartment-building-on-christmas-eve/",
       "published_at": "2026-12-25T11:15:31+00:00"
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
     "id": "UKRAINE-12251726-03",
     "title": "יירוט טיל שיוט רוסי בשמי פינלנד ותגובות בינלאומיות",
     "summary": "מטוסי קרב פיניים יירטו טיל שיוט רוסי מדגם קה-101 שחדר למרחב האווירי של המדינה ונע לכיוון מחסן נשק, אירוע שעורר גינויים חריפים מנאטו ומהאיחוד האירופי והצעת סיוע מצד קייב.",
     "axis": "הזירה הצפונית והגבול עם נאטו",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T12:38:08+00:00",
     "last_update_at": "2026-12-25T16:47:00+00:00",
     "what_is_not_verified": "האם חדירת הטיל הייתה מכוונת כלפי פינלנד או שמדובר בסטייה ממסלול תקיפה באוקראינה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/25/8069452/",
       "published_at": "2026-12-25T16:47:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50722",
       "published_at": "2026-12-25T16:15:40+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4198939-ukraine-offers-finland-help-strengthening-air-defences-after-russian-missile-incident.html",
       "published_at": "2026-12-25T15:37:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/25/8069437/",
       "published_at": "2026-12-25T14:21:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/object-shot-down-in-finnish-airspace-highly-likely-russian-kh-101-cruise-missile-stubb-says/",
       "published_at": "2026-12-25T14:10:37+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/25/finland-says-it-shot-down-a-russian-missile-the-first-time-it-has-fired-on-a-hostile-target-within-its-borders-since-world-war-ii",
       "published_at": "2026-12-25T12:38:08+00:00"
      }
     ],
     "places": [
      {
       "name": "האפאיארבי, פינלנד",
       "lat": 63.7515,
       "lon": 25.3135
      },
      {
       "name": "פיחטיפודס, פינלנד",
       "lat": 63.3706,
       "lon": 25.5755
      }
     ]
    },
    {
     "id": "UKRAINE-12251726-04",
     "title": "קריאה להארכת הפסקת האש לפרק זמן של שבועיים",
     "summary": "נשיא אוקראינה יחד עם מנהיגים אירופיים קראו להאריך את הפסקת האש הזמנית של חג המולד לשבועיים רצופים במקום הפסקות נקודתיות של ארבעים ושמונה שעות.",
     "axis": "ערוצים מדיניים ומשא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T01:45:34+00:00",
     "last_update_at": "2026-12-25T02:59:32+00:00",
     "what_is_not_verified": "האם רוסיה קיבלה פנייה רשמית בנושא או שתסכים להארכה מעבר למתווה הקיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/24/zelenskyy-calls-for-two-week-christmas-ceasfire-between-ukraine-and-russia",
       "published_at": "2026-12-25T02:59:32+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/25/ukraine-war-briefing-russia-has-received-no-other-truce-requests-putin-says-as-first-ceasefire-appears-to-hold",
       "published_at": "2026-12-25T01:45:34+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12251726-05",
     "title": "הצעה אוקראינית לחילופי שבויים במתכונת כולם תמורת כולם כולל שבי אפור",
     "summary": "מטה התיאום האוקראיני הביע נכונות לבצע חילופי שבויים מלאים ולכלול בהם כמעט אלף לוחמים המוחזקים במעמד שאינו מאושר רשמית על ידי מוסקבה.",
     "axis": "משא ומתן וסוגיות הומניטריות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T14:42:00+00:00",
     "last_update_at": "2026-12-25T14:59:00+00:00",
     "what_is_not_verified": "נכונות הצד הרוסי להיענות להצעה ולפרסם רשימות מקבילות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4198921-ukraine-offers-to-exchange-989-servicemen-held-in-grey-captivity-in-allforall-prisoner-swap-with-russia.html",
       "published_at": "2026-12-25T14:59:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/25/8069439/",
       "published_at": "2026-12-25T14:42:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12251726-06",
     "title": "פתיחה וסגירה מהירה של תנועת רכבים על גשר קרים",
     "summary": "הרשויות הרוסיות הודיעו על חידוש תנועת כלי רכב על גשר קרים תחת מתווה זמני, אולם התנועה נסגרה מחדש תוך שעות ספורות בעקבות נזקים מתקיפות קודמות.",
     "axis": "חצי האי קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T13:37:33+00:00",
     "last_update_at": "2026-12-25T15:13:12+00:00",
     "what_is_not_verified": "האופי המדויק של המתווה הזמני וההיקף שבו הגשר כשיר בפועל לתנועה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-reopens-then-closes-crimean-bridge-to-car-traffic-within-hours/",
       "published_at": "2026-12-25T15:13:12+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/25/russia-reopens-crimean-bridge-to-car-traffic-under-unspecified-temporary-scheme-what-that-means-is-unclear-a-span-of-the-bridge-s-road-section-is-completely-destroyed",
       "published_at": "2026-12-25T13:37:33+00:00"
      }
     ],
     "places": [
      {
       "name": "קרץ', קרים",
       "lat": 45.3563,
       "lon": 36.4671
      }
     ]
    },
    {
     "id": "UKRAINE-12251726-07",
     "title": "העברת סיוע כספי של מיליארד וארבע מאות מיליון דולר מהבנק העולמי לאוקראינה",
     "summary": "אוקראינה קיבלה חבילת סיוע כספית בהיקף נרחב בתמיכת יפן למימון תקציב המדינה, מערכת החינוך, הבריאות והתחבורה המסילתית.",
     "axis": "סיוע כלכלי בינלאומי",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T15:27:00+00:00",
     "last_update_at": "2026-12-25T15:27:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/25/8069444/",
       "published_at": "2026-12-25T15:27:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12251726-08",
     "title": "הצהרות נשיא ארצות הברית בנוגע לאספקת מערכות פטריוט לאוקראינה",
     "summary": "נשיא ארצות הברית ציין כי אוקראינה זקוקה באופן דחוף לטילי יירוט ומערכות פטריוט, והודיע כי המערכות יישלחו דרך נאטו שתממן אותן, מבלי לפרט לוחות זמנים.",
     "axis": "סיוע צבאי חיצוני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T00:50:00+00:00",
     "last_update_at": "2026-12-25T12:52:25+00:00",
     "what_is_not_verified": "כמות המערכות שתימסר, מועדי ההגעה ליעדם ואופן המימון הסופי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/trump-says-ukraine-desperately-needs-patriot-missiles-bloomberg-reports-gives-no-details-on-delivery/",
       "published_at": "2026-12-25T12:52:25+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50712",
       "published_at": "2026-12-25T00:50:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12251726-09",
     "title": "עמדת רוסיה לגבי השיחות עם ארצות הברית והסדר עתידי",
     "summary": "שר החוץ הרוסי הצהיר כי אין פריצת דרך בשיחות עם ארצות הברית, אף שציין שיתוף פעולה בעניין שחרור שבויים, והתייחס לאפשרות של חלון הזדמנויות מדיני באביב.",
     "axis": "ערוצים מדיניים ומשא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T15:42:24+00:00",
     "last_update_at": "2026-12-25T15:45:33+00:00",
     "what_is_not_verified": "תוכן המגעים המתקיימים בפועל בין מוסקבה לוושינגטון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2241319",
       "published_at": "2026-12-25T15:45:33+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2241317",
       "published_at": "2026-12-25T15:42:24+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענה להגעת חוליית סיור וחבלה אוקראינית לעיר וולגוגרד ברוסיה",
    "הסיבה המדויקת למסלול הטיל הרוסי שיורט בפינלנד והאם היווה ניסיון תקיפה מכוון",
    "מספר ההפרות המדויק של הפסקת האש שכל צד טוען שביצע יריבו",
    "אופי מתווה התנועה הזמני בגשר קרים ומצב שרידותו ההנדסית",
    "מעורבות רוסית לכאורה בפיצוץ מפעל התחמושת בסרביה"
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
      "הארכת הפסקת האש הזמנית לשבועיים רצופים",
      "הוצאה לפועל של חילופי שבויים מלאים במתכונת כולם תמורת כולם כולל שבי אפור",
      "השגת מערכות הגנה אווירית מדגם פטריוט להגנה מפני טילים ורחפנים"
     ],
     "inferred": [
      "ניצול הפוגת האש לייצוב קווי המגננה והפחתת עומס האבדות",
      "העמקת הקשר הביטחוני עם מדינות אירופה לנוכח תקריות חוצות גבול"
     ],
     "forecast": [
      "המשך לחץ דיפלומטי על המערב לאספקה מואצת של חימוש נגד טילים",
      "חידוש הלחימה בעצימות גבוהה במידה שלא יושג הסכם הארכה לאחר החגים"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "שמירה עקרונית על תנאי הפסקת האש הזמנית תוך מתן מענה צבאי לכל הפרה",
      "המשך שיחות מוגבלות עם ארצות הברית בנושאים הומניטריים כגון שבויים"
     ],
     "inferred": [
      "הפעלת לחץ צבאי ופסיכולוגי מתמשך בקו המגע כדי למנוע התארגנות אוקראינית",
      "איתות והרתעה מול מדינות נאטו בגבולותיהן הצפוניים והמזרחיים"
     ],
     "forecast": [
      "שמירה על קו נוקשה במשא ומתן המדיני ללא ויתורים טריטוריאליים מהותיים",
      "המשך תקיפות ממוקדות על תשתיות אספקה וצירים לוגיסטיים בדרום ובמזרח"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmvggevxrdzno?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/25/ukraine-war-briefing-russia-has-received-no-other-truce-requests-putin-says-as-first-ceasefire-appears-to-hold",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/trump-says-ukraine-desperately-needs-patriot-missiles-bloomberg-reports-gives-no-details-on-delivery/",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1402430",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/25/russia-reopens-crimean-bridge-to-car-traffic-under-unspecified-temporary-scheme-what-that-means-is-unclear-a-span-of-the-bridge-s-road-section-is-completely-destroyed",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/25/8069444/",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2241317",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50712",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-society/4198921-ukraine-offers-to-exchange-989-servicemen-held-in-grey-captivity-in-allforall-prisoner-swap-with-russia.html",
     "accessed_at": "2026-12-25T17:26:32+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-25T00:42:23+00:00",
  "changes": {
   "UKRAINE-12251726-01": {
    "kind": "possible",
    "prev": "דחיית הקרמלין את ההצעה להארכת הפסקת האש לשבועיים",
    "score": 0.467
   },
   "UKRAINE-12251726-02": {
    "kind": "new"
   },
   "UKRAINE-12251726-03": {
    "kind": "new"
   },
   "UKRAINE-12251726-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "כניסת הפסקת אש זמנית לתוקף והאשמות הדדיות על הפרות",
    "score": 1.0
   },
   "UKRAINE-12251726-05": {
    "kind": "new"
   },
   "UKRAINE-12251726-06": {
    "kind": "new"
   },
   "UKRAINE-12251726-07": {
    "kind": "new"
   },
   "UKRAINE-12251726-08": {
    "kind": "possible",
    "prev": "אספקת קטרים משופצים למערך הרכבות באוקראינה",
    "score": 0.467
   },
   "UKRAINE-12251726-09": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-25T1731__north-202612251731.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-25T17:31:40+00:00",
   "window": {
    "from": "2026-12-24T17:31:40+00:00",
    "to": "2026-12-25T17:31:40+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612251731"
   },
   "summary": "בגזרה הצפונית צה\"ל ממשיך לפעול בעומק דרום לבנון לחיסול מנהרות ומצבורי נשק של חזבאללה, במקביל למתיחות של הארגון מול הממשל הלבנוני והאזהרות האמריקניות מפני הסלמה פנימית. בסוריה מתמודד הממשל החדש עם אתגרי ביטחון פנים לצד ניהול משא ומתן מול רוסיה על עתיד בסיסיה, בעוד בגבול הדרומי מדווח על פעילות צבאית ישראלית. בזירה המדינית נרשמים מגעים והצהרות סביב עמדות ישראל ומוכנותה להסדרים ביטחוניים מול השלטון החדש בדמשק.",
   "fronts": [
    {
     "name": "דרום לבנון",
     "status": "פעילות צבאית יזומה של צה\"ל להשמדת תוואי תת-קרקע ואמצעי לחימה של חזבאללה"
    },
    {
     "name": "הזירה הפנים-לבנונית",
     "status": "חיכוך פוליטי ודתי בין חזבאללה לרשויות ולפטריארך, בצד איומים אמריקניים בהתערבות"
    },
    {
     "name": "דרום סוריה / רמת הגולן",
     "status": "חיכוך בגבול עם דיווחים על מעצר חשודים בקוניטרה ובחינת מדיניות ישראל ביחס לחרמון"
    },
    {
     "name": "פנים סוריה (דמשק)",
     "status": "פיגועי מטען ופעילות מעצרים של אנשי המשטר הקודם בידי השלטון החדש"
    },
    {
     "name": "הציר הסורי-רוסי",
     "status": "משא ומתן רשמי להסדרת הבסיסים הצבאיים והשליטה במתקנים אזרחיים"
    },
    {
     "name": "יחסי טורקיה-סוריה",
     "status": "תיאום וזרימות מים מוגברות בנהר הפרת בצד מעורבות בפרויקטי שיקום בדמשק"
    }
   ],
   "events": [
    {
     "id": "NORTH-12251731-01",
     "title": "השמדת מנהרות ותשתיות תת-קרקעיות של חזבאללה בדרום לבנון",
     "summary": "כוחות צה\"ל פוצצו והשמידו חמישה תוואים תת-קרקעיים של חזבאללה, כולל חדרי שהייה, עמדות שמירה ומצבורי נשק, במבצע שנמשך כשבועיים בוואדי זבקין ובמרחב שמצפון לזרעית.",
     "axis": "ישראל - חזבאללה / לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T11:58:31+00:00",
     "last_update_at": "2026-12-25T16:26:37+00:00",
     "what_is_not_verified": "אין אימות עצמאי לטענות חזבאללה בדבר היקף הנזק הסביבתי או הפגיעה בשמורת טבע.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135884",
       "published_at": "2026-12-25T16:26:37+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135868",
       "published_at": "2026-12-25T12:21:20+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25901",
       "published_at": "2026-12-25T12:04:49+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/22140832",
       "published_at": "2026-12-25T11:59:21+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bks67cj117g",
       "published_at": "2026-12-25T11:58:35+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383967770",
       "published_at": "2026-12-25T11:58:31+00:00"
      }
     ],
     "places": [
      {
       "name": "זרעית, ישראל",
       "lat": 33.0996,
       "lon": 35.2886
      }
     ]
    },
    {
     "id": "NORTH-12251731-02",
     "title": "פיצוץ מונית בשכונת אל-מזה בדמשק",
     "summary": "פיצוץ שאירע בתוך מונית באזור מזה בדמשק גרם למותם של שלושה בני אדם ולפציעת שבעה נוספים, וגרר גינויים ממדינות ערביות שונות.",
     "axis": "סוריה - ביטחון פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T17:05:35+00:00",
     "last_update_at": "2026-12-25T16:33:37+00:00",
     "what_is_not_verified": "נסיבות הפיצוץ והגורם האחראי לו טרם אומתו ונמצאים בחקירה; דיווחים ראשוניים תיארו זאת כמכונית תופת סמוך למחסום.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/qatari-emir-condemns-damascus-blast-in-call-with-syrian-president/4171230",
       "published_at": "2026-12-25T16:33:37+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/arab-states-condemn-damascus-mezzeh-blast-back-syrias-stability/",
       "published_at": "2026-12-25T15:30:04+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.dailysabah.com/politics/turkiye-condemns-damascus-bombing-reiterates-support-for-syria/news",
       "published_at": "2026-12-25T12:15:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50700",
       "published_at": "2026-12-24T17:05:35+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-מזה, דמשק, סוריה",
       "lat": 33.4792,
       "lon": 36.2287
      }
     ]
    },
    {
     "id": "NORTH-12251731-03",
     "title": "דיווח על לכידת שלושה אזרחים בדרום סוריה על ידי כוחות ישראליים",
     "summary": "כלי תקשורת ממלכתיים בסוריה דיווחו כי כוחות צה\"ל ביצעו חדירה לכפר במחוז קוניטרה הסמוך לרמת הגולן ועצרו שלושה בני אדם.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T16:15:09+00:00",
     "last_update_at": "2026-12-25T16:15:09+00:00",
     "what_is_not_verified": "הדיווח נסמך על כלי תקשורת ממלכתיים בסוריה בלבד ללא אישור ישראלי רשמי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-abduct-3-people-in-southern-syria-state-media-report/4171218",
       "published_at": "2026-12-25T16:15:09+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12251731-04",
     "title": "שיחות מוסקבה-דמשק על המשך הנוכחות הצבאית הרוסית בסוריה",
     "summary": "שרי החוץ של סוריה ורוסיה נפגשו במוסקבה ודנו בהסדרת שיתוף הפעולה הצבאי ועתיד הבסיסים הרוסיים בחמיימים ובטרטוס.",
     "axis": "סוריה - רוסיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T18:20:48+00:00",
     "last_update_at": "2026-12-25T15:58:56+00:00",
     "what_is_not_verified": "נוסח ההסכם הסופי והאפשרות להמרת בסיסים למרכזי אימון טרם נסגרו או אושרו רשמית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syria-russia-hold-talks-future-moscows-military-presence",
       "published_at": "2026-12-25T15:58:56+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50705",
       "published_at": "2026-12-24T18:20:48+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      },
      {
       "name": "חמיימים, לטקיה, סוריה",
       "lat": 35.412,
       "lon": 35.9545
      },
      {
       "name": "טרטוס, סוריה",
       "lat": 34.8936,
       "lon": 35.8852
      }
     ]
    },
    {
     "id": "NORTH-12251731-05",
     "title": "מעצר קצין לשעבר במשטר אסד ובנו בדמשק",
     "summary": "משרד הפנים הסורי הודיע על מעצרם של הקצין לשעבר טלאל טלאס ובנו, ששירתו שניהם תחת המשטר המודח.",
     "axis": "סוריה - ביטחון פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T15:42:21+00:00",
     "last_update_at": "2026-12-25T15:42:21+00:00",
     "what_is_not_verified": "לא פורטו הסיבות המדויקות או סעיפי האישום בגינם נעצרו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-arrests-former-assad-regime-officer-talal-tlass-his-son/4171191",
       "published_at": "2026-12-25T15:42:21+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12251731-06",
     "title": "אזהרה אמריקנית לחזבאללה מפני ניסיון השתלטות בלבנון",
     "summary": "עיתון לבנוני דיווח כי ארצות הברית העבירה מסר לנשיא לבנון ג'וזף עון לפיו תתערב צבאית ישירות נגד חזבאללה אם הארגון ינסה להשתלט על מוסדות המדינה.",
     "axis": "לבנון - ארצות הברית - חזבאללה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-25T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-25T15:17:35+00:00",
     "last_update_at": "2026-12-25T15:17:35+00:00",
     "what_is_not_verified": "מבוסס על דיווח בעיתון נדאא אל-וטן ללא אישור רשמי של ממשלת ארצות הברית או נשיאות לבנון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135883",
       "published_at": "2026-12-25T15:17:35+00:00"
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
     "id": "NORTH-12251731-07",
     "title": "העברת עשרות אסירים מלבנון לסוריה",
     "summary": "משרד המשפטים בסוריה הודיע על השלמת הליכי העברתם של 64 אסירים מלבנון בתיאום בין הרשויות בשתי המדינות.",
     "axis": "סוריה - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T22:05:39+00:00",
     "last_update_at": "2026-12-24T22:05:39+00:00",
     "what_is_not_verified": "זהות האסירים, השתייכותם ומהות העבירות לא צוינו בפרסום.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-completes-transfer-procedures-for-64-prisoners-from-lebanon/4170502",
       "published_at": "2026-12-24T22:05:39+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12251731-08",
     "title": "העלאת קצב שחרור המים בסכר הפרת עקב זרימות מטורקיה",
     "summary": "הנהלת סכר הפרת בסוריה פתחה פתח גלישה נוסף והעלתה את קצב שחרור המים בעקבות זרימות מוגברות ומשקעים כבדים מטורקיה.",
     "axis": "טורקיה - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-25T14:06:23+00:00",
     "last_update_at": "2026-12-25T14:06:23+00:00",
     "what_is_not_verified": "לא אומת היקף הנזק או ההצפות בפועל לשטחים חקלאיים לאורך גדות הנהר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/increased-water-flows-from-turkey-raise-euphrates-dam-discharge/",
       "published_at": "2026-12-25T14:06:23+00:00"
      }
     ],
     "places": [
      {
       "name": "סכר הפרת, סוריה",
       "lat": 35.8493,
       "lon": 38.5497
      },
      {
       "name": "דיר א-זור, סוריה",
       "lat": 35.3333,
       "lon": 40.15
      }
     ]
    }
   ],
   "not_verified": [
    "נסיבות הפיצוץ במונית בדמשק והגורם העומד מאחוריו",
    "טענות כלי תקשורת ממלכתיים בסוריה על פשיטה וחטיפת 3 אנשים בקוניטרה בידי צה\"ל",
    "דיווח עיתון נדאא אל-וטן בדבר אזהרה אמריקנית רשמית לתקיפה צבאית ישירה נגד חזבאללה",
    "התנאי המדויק שבו ישראל תסכים לשקול נסיגה ממרחב החרמון",
    "פרטי וזהות 64 האסירים שהועברו מלבנון לסוריה",
    "טענות חזבאללה לפגיעה ישראלית בשמורת טבע בדרום לבנון"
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
      "השמדת תשתיות תת-קרקעיות ואמצעי לחימה של חזבאללה לאורך הגבול בלבנון"
     ],
     "inferred": [
      "מניעת התעצמות מחודשת של חזבאללה וצבא סוריה החדש בגבולות הצפון",
      "יצירת מנופי לחץ דיפלומטיים מול וושינגטון והשלטון החדש בסוריה לגבי הסדרי גבול"
     ],
     "forecast": [
      "המשך פעולות ממוקדות לחשיפת והשמדת תשתיות טרור בדרום לבנון",
      "המשך שמירה על נוכחות דרוכה בגולן ובחרמון כל עוד לא גובש הסדר ביטחוני"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "התנגדות ללחצים פוליטיים פנימיים ולתכתיבים זרים בלבנון",
      "המשך המאבק המזוין נגד ישראל ודחיית כל ויתור מדיני"
     ],
     "inferred": [
      "שימור מעמדו הצבאי והפוליטי מול הלחץ של צבא לבנון, הפטריארך וארצות הברית",
      "מזעור פגיעת צה\"ל במערכיו התת-קרקעיים שנותרו בדרום המדינה"
     ],
     "forecast": [
      "המשך התעמתות רטורית עם גורמי הממשל בביירות והימנעות מעימות צבאי רחב מול ארה\"ב"
     ]
    },
    {
     "actor": "הממשל הסורי החדש",
     "declared": [
      "שמירה על ריבונות סוריה, שלמותה הטריטוריאלית וביטחון אזרחיה",
      "ארגון מחדש של הנוכחות הצבאית הרוסית והחזרת מתקנים אזרחיים לניהול סורי"
     ],
     "inferred": [
      "ביסוס משילות פנימית באמצעות מעצר גורמי המשטר הקודם וגיוס השקעות לשיקום",
      "בניית כוח צבאי סדיר והגבלת התלות בבסיסים זרים"
     ],
     "forecast": [
      "המשך דיונים מול מוסקבה וחיזוק קשרים כלכליים ומדיניים עם מדינות האזור וטורקיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/syria-completes-transfer-procedures-for-64-prisoners-from-lebanon/4170502",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/turkiye-condemns-damascus-bombing-reiterates-support-for-syria/news",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/increased-water-flows-from-turkey-raise-euphrates-dam-discharge/",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/defense/article/22140832",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-russia-hold-talks-future-moscows-military-presence",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135883",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50705",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25901",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383967770",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bks67cj117g",
     "accessed_at": "2026-12-25T17:31:40+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-25T00:48:31+00:00",
  "changes": {
   "NORTH-12251731-01": {
    "kind": "possible",
    "prev": "פיצוץ מטען חבלה בפאתי זיבקין בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12251731-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פיצוץ מונית באמצעות מטען חבלה בשכונת מזה בדמשק",
    "score": 1.0
   },
   "NORTH-12251731-03": {
    "kind": "new"
   },
   "NORTH-12251731-04": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "פגישה מדינית בין שרי החוץ של סוריה ורוסיה במוסקבה",
    "score": 1.0
   },
   "NORTH-12251731-05": {
    "kind": "possible",
    "prev": "גזר דין מוות למפקד לשעבר של כלא צידנאיא בסוריה",
    "score": 0.633
   },
   "NORTH-12251731-06": {
    "kind": "possible",
    "prev": "השעיה זמנית של הפגנות חיזבאללה בלבנון לרגל חג המולד",
    "score": 0.633
   },
   "NORTH-12251731-07": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "סיום העברת שישים וארבעה אסירים מלבנון לסוריה",
    "score": 1.0
   },
   "NORTH-12251731-08": {
    "kind": "new"
   }
  }
 }
};

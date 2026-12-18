/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-18T0601__yemen-202612180601.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-18T06:01:01+00:00",
   "window": {
    "from": "2026-12-17T06:01:01+00:00",
    "to": "2026-12-18T06:01:01+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612180601"
   },
   "summary": "הלחימה בזירה התימנית מסלימה במקביל במספר צירים, כאשר כוחות ממשלת תימן והקואליציה מתעמתים מול החות'ים סביב העיר הנצורה תעז ובגבול סעודיה. במרחב הימי של הים האדום ובאב אל-מנדב נמשכים שיגורים ופגיעות בכלי שיט, לצד מגעים בינלאומיים להבטחת שיט חופשי. העימות משלב מצור קרקעי הדוק, ירי כטב\"מים וטילים לעבר יעדים בעומק סעודיה, ופגיעה בנתיבי הסחר הימי.",
   "fronts": [
    {
     "name": "חזית תעז והפנים-תימנית",
     "status": "מצור חות'י מתמשך על תעז מלווה בתקיפות אוויריות של כוחות הממשלה ועימותים קרקעיים קשים."
    },
    {
     "name": "חזית תימן–סעודיה",
     "status": "חילופי מהלומות חוצי-גבול ושיגור כטב\"מים חות'יים לעבר אזור ריאד שיורטו בידי הקואליציה."
    },
    {
     "name": "ציר הים האדום ובאב אל-מנדב",
     "status": "איומים מתמשכים על תנועת השיט, כולל פגיעה וטביעה של מכלית נפט סעודית ודיווחים על הסדרי מעבר עם סין."
    }
   ],
   "events": [
    {
     "id": "YEMEN-12180601-01",
     "title": "תקיפות אוויריות של כוחות ממשלת תימן נגד מטרות חות'יות במערב תעז",
     "summary": "מטוסי קרב של כוחות ממשלת תימן תקפו עמדות של החות'ים באזורים סילת אל-קסארה וסביב גבעת אל-מידאן ממערב לתעז.",
     "axis": "חזית פנים-תימנית / תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T23:19:30+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T23:19:30+00:00",
     "last_update_at": "2026-12-17T23:19:30+00:00",
     "what_is_not_verified": "לא אומתו היקף הנפגעים או הנזק המדויק בתקיפות הללו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-attack-houthis-west-taiz",
       "published_at": "2026-12-17T23:19:30+00:00"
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
     "id": "YEMEN-12180601-02",
     "title": "יירוט שני כלי טיס בלתי מאוישים חות'יים ששוגרו לעבר אזור ריאד",
     "summary": "הקואליציה בהובלת ערב הסעודית הודיעה כי יירטה והשמידה שני כטב\"מים ששיגרו החות'ים מתימן לכיוון אזור ריאד.",
     "axis": "חזית תימן–סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T16:53:14+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T16:53:14+00:00",
     "last_update_at": "2026-12-17T17:10:27+00:00",
     "what_is_not_verified": "אין אימות עצמאי לשיגור או למיקום הפגיעה המדויק מעבר להודעת הקואליציה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-two-houthi-drones-targeting-0",
       "published_at": "2026-12-17T17:10:27+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157920",
       "published_at": "2026-12-17T16:53:14+00:00"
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
     "id": "YEMEN-12180601-03",
     "title": "טביעת מכלית נפט בעלת זיקה סעודית ליד מצר באב אל-מנדב",
     "summary": "המכלית ליילק, הנושאת דגל דומיניקה ומקושרת לסעודיה, טבעה מול חופי ג'יבוטי בסמוך לבאב אל-מנדב לאחר שנפגעה מעצם לא מזוהה, בעוד צוותי חילוץ איתרו 19 ניצולים וחיפשו אחר נעדרים.",
     "axis": "הים האדום ומצר באב אל-מנדב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T07:38:07+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T07:38:07+00:00",
     "last_update_at": "2026-12-17T09:00:21+00:00",
     "what_is_not_verified": "זהות המשגר או סוג החימוש שפגע במכלית, וכן המספר המדויק של הנעדרים שנע בין ארבעה לשבעה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-linked-oil-tanker-sank-near-bab-al-mandeb-7-missing",
       "published_at": "2026-12-17T09:00:21+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/oil-prices-go-attacks-tankers-hormuz-grow",
       "published_at": "2026-12-17T07:38:07+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר באב אל-מנדב, ג'יבוטי",
       "lat": 12.5744,
       "lon": 43.3128
      }
     ]
    },
    {
     "id": "YEMEN-12180601-04",
     "title": "אזהרת האו\"ם מפני אסון הומניטרי בעקבות המצור והקרבות בתעז",
     "summary": "נציב זכויות האדם של האו\"ם התריע מפני קריסה הומניטרית חמורה בעיר תעז הנצורה בידי החות'ים, כאשר כמיליון אזרחים לכודים באזור לחימה תחת מחסור בדלק, מים ואספקה רפואית.",
     "axis": "חזית פנים-תימנית / תעז",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T12:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T12:00:00+00:00",
     "last_update_at": "2026-12-17T18:57:51+00:00",
     "what_is_not_verified": "לא אומתו באופן בלתי תלוי נתוני הנפגעים הכוללים של חודשי ההסלמה המוזכרים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/un-rights-chief-warns-humanitarian-catastrophe-taiz",
       "published_at": "2026-12-17T18:57:51+00:00"
      },
      {
       "source_id": "src_un_news",
       "source_root_id": "or_unknown_origin",
       "url": "https://news.un.org/feed/view/en/story/2026/12/1169020",
       "published_at": "2026-12-17T12:00:00+00:00"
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
     "id": "YEMEN-12180601-05",
     "title": "דיווחים על הסכם מעבר בטוח בים האדום בין סין לחות'ים תמורת רכיבי נשק",
     "summary": "גורמי ביטחון מערביים ודיווחים תקשורתיים מצביעים על כך שסין הבטיחה לאפשר מעבר רכיבים דו-שימושיים וטכנולוגיית טילים לחות'ים בתמורה להבטחת מעבר בטוח למכליות נפט בים האדום.",
     "axis": "הים האדום ומצר באב אל-מנדב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T13:41:15+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T13:41:15+00:00",
     "last_update_at": "2026-12-17T22:38:23+00:00",
     "what_is_not_verified": "הרכיבים הספציפיים שהועברו לכאורה, ואין אישור רשמי מטעם בייג'ינג או החות'ים לקיום הסדר כזה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/china-sought-safe-transit-houthis-red-sea-oil-shipments-report",
       "published_at": "2026-12-17T22:38:23+00:00"
      },
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/china-and-houthis-traded-red-sea-safe-passage-for-arms-parts/",
       "published_at": "2026-12-17T13:41:15+00:00"
      }
     ],
     "places": [
      {
       "name": "הים האדום",
       "lat": 20.2966,
       "lon": 38.5343
      }
     ]
    },
    {
     "id": "YEMEN-12180601-06",
     "title": "חילופי מהלומות חוצי-גבול בין סעודיה לחות'ים במקביל ללחימה בתעז",
     "summary": "דווח על חילופי תקיפות הדדיות לאורך הגבול בין סעודיה לבין החות'ים, לצד ריכוז מאמצי הלחימה הקרקעיים סביב העיר תעז.",
     "axis": "חזית תימן–סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T07:38:07+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T07:38:07+00:00",
     "last_update_at": "2026-12-17T17:52:34+00:00",
     "what_is_not_verified": "פרטי הפגיעות המדויקות ומיקומי התקיפות לאורך הגבול הסעודי לא פורטו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-says-no-negotiations-ongoing-us-attacks-gulf-tankers",
       "published_at": "2026-12-17T17:52:34+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/oil-prices-go-attacks-tankers-hormuz-grow",
       "published_at": "2026-12-17T07:38:07+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    }
   ],
   "not_verified": [
    "זהות הגורם ששיגר את החימוש לעבר מכלית הנפט ליילק ליד באב אל-מנדב",
    "מספר הנעדרים המדויק מטביעת המכלית ליילק (מקורות שונים מדווחים על ארבעה או שבעה נעדרים)",
    "טענות בדבר הסכם רשמי או תשלום סיני לחות'ים ברכיבי טילים תמורת מעבר בטוח",
    "היקף הנפגעים והנזק שנגרמו בתקיפות מטוסי ממשלת תימן ממערב לתעז"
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
     "value": 3.3641,
     "unit": "ILS",
     "change_pct": -0.43,
     "source_id": "src_ecb",
     "as_of": "2026-12-17T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "הטלת מצור על העיר תעז ושיבוש נתיבי אספקה של כוחות הממשלה הנתמכים בידי סעודיה",
      "איום על תנועת השיט המקושרת לסעודיה בים האדום"
     ],
     "inferred": [
      "הפעלת לחץ צבאי ישיר על סעודיה באמצעות ירי כטב\"מים כדי לכפות ויתורים",
      "רכישת רכיבים דו-שימושיים מתקדמים לשיפור יכולות הטילים והכטב\"מים דרך עסקאות עם מדינות זרות"
     ],
     "forecast": [
      "המשך ניסיונות הפגיעה בספינות בבאב אל-מנדב ובמטרות בעומק סעודיה תוך הידוק הלחץ על תעז"
     ]
    },
    {
     "actor": "ממשלת תימן והקואליציה בהובלת סעודיה",
     "declared": [
      "יירוט והשמדת איומים אוויריים וכטב\"מים חות'יים המשוגרים לשטח סעודיה",
      "תקיפת מעוזים ועמדות של החות'ים באזור תעז כדי להקל על הלחץ הצבאי"
     ],
     "inferred": [
      "שבירת המצור על תעז ומניעת הישגים טריטוריאליים של החות'ים בדרום-מערב תימן",
      "חיזוק ההגנה האווירית והתיאום הצבאי עם שותפות בינלאומיות כדי להגן על העורף הסעודי"
     ],
     "forecast": [
      "הגברת התקיפות האוויריות סביב ציר תעז לצד המשך פעילות סיכול ויירוט של איומים בליסטיים וכטב\"מים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/china-and-houthis-traded-red-sea-safe-passage-for-arms-parts/",
     "accessed_at": "2026-12-18T06:01:01+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/china-sought-safe-transit-houthis-red-sea-oil-shipments-report",
     "accessed_at": "2026-12-18T06:01:01+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/oil-prices-go-attacks-tankers-hormuz-grow",
     "accessed_at": "2026-12-18T06:01:01+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157920",
     "accessed_at": "2026-12-18T06:01:01+00:00"
    },
    {
     "source_id": "src_un_news",
     "url": "https://news.un.org/feed/view/en/story/2026/12/1169020",
     "accessed_at": "2026-12-18T06:01:01+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-17T16:59:12+00:00",
  "changes": {
   "YEMEN-12180601-01": {
    "kind": "new"
   },
   "YEMEN-12180601-02": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "יירוט כלי טיס בלתי מאוישים ששוגרו על ידי החות'ים",
    "score": 1.0
   },
   "YEMEN-12180601-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעה והטבעת מכלית נפט בעלת קשר סעודי במפרץ עדן מול ג'יבוטי",
    "score": 1.0
   },
   "YEMEN-12180601-04": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "אזהרת האו\"ם מפני קטסטרופה הומניטרית בעיר תעז",
    "score": 1.0
   },
   "YEMEN-12180601-05": {
    "kind": "same",
    "from": "assessment",
    "to": "assessment",
    "prev": "הסכם למעבר בטוח של ספינות סיניות תמורת רכיבי נשק לחות'ים",
    "score": 1.0
   },
   "YEMEN-12180601-06": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "חילופי מהלומות וקרבות קרקעיים סביב העיר תעז והגבול הסעודי",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-18T0550__iran-202612180550.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-18T05:50:30+00:00",
   "window": {
    "from": "2026-12-17T05:50:30+00:00",
    "to": "2026-12-18T05:50:30+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "iran-202612180550"
   },
   "summary": "העימות הצבאי בין איראן לבין ארצות הברית וישראל מתמקד במערכה ימית נרחבת ובמצור כלכלי וחנק אנרגטי על טהראן. חילופי מהלומות כבדים נרשמים במצר הורמוז עם פגיעה במכליות נפט, הטמנת מוקשים ויירוט כלי טיס, בעוד ישראל וארצות הברית מהדקות את התיאום הביטחוני לקראת השלבים הבאים. במקביל, המאמצים הדיפלומטיים לפתרון הסכסוך תקועים, ואיראן מאיימת להרחיב את טווח פעולות התגמול שלה אל מחוץ לאזור.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "הסלמה חריפה הכוללת פגיעה יומיומית במכליות, מיקוש נתיבי שיט ויירוט כלי טיס"
    },
    {
     "name": "זירת הפנים באיראן",
     "status": "שחיקה כלכלית, נזק כבד למתקני ביטחון ומשבר אנרגיה חריף בעקבות המצור והתקיפות"
    },
    {
     "name": "הציר המדיני ארה\"ב-ישראל",
     "status": "היערכות לפסגה משותפת לתיאום המשך הלחימה והסדרי הרכש מול איראן"
    }
   ],
   "events": [
    {
     "id": "IRAN-12180550-01",
     "title": "פגיעות במכליות נפט במצר הורמוז",
     "summary": "לפחות שמונה מכליות נפט נפגעו בתוך יממה במסגרת תקיפות במהלך העימות הימי, בין היתר מפיצוצים בעת העברת נפט וממוקש ימי ממזרח למצר הורמוז.",
     "axis": "איראן - ארה\"ב וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T10:17:40+00:00",
     "last_update_at": "2026-12-18T00:00:00+00:00",
     "what_is_not_verified": "היקף הפגיעות המדויק ומספר כלי השיט הכולל שנפגעו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/18/iran-war-live-eight-oil-tankers-hit-in-hormuz-in-record-single-day-toll?traffic_source=rss",
       "published_at": "2026-12-18T00:00:00+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-hits-least-eight-oil-tankers-day-sources-say",
       "published_at": "2026-12-17T15:46:30+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86352688/Two-tankers-explode-in-Strait-of-Hormuz-during-ship-to-ship-transfer",
       "published_at": "2026-12-17T13:09:32+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86352563/Tanker-catches-fire-after-hitting-naval-mine-east-of-Strait-of",
       "published_at": "2026-12-17T10:17:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12180550-02",
     "title": "הנחת מוקשים ימיים במצר הורמוז בידי משמרות המהפכה",
     "summary": "משמרות המהפכה ממקמים מוקשים ימיים בנתיבי השיט במצר הורמוז.",
     "axis": "איראן - ארה\"ב וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T21:15:03+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T21:15:03+00:00",
     "last_update_at": "2026-12-17T21:15:03+00:00",
     "what_is_not_verified": "היקף פריסת המוקשים ואימות עצמאי של הפעילות בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50540",
       "published_at": "2026-12-17T21:15:03+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12180550-03",
     "title": "הפלת כלי טיס בלתי מאויש אמריקני מדגם MQM-170",
     "summary": "מערך ההגנה האווירית של צבא איראן הפיל כלי טיס מאויש מרחוק של ארצות הברית דרומית לאי קשם באמצעות לוחמה אלקטרונית.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T13:53:59+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T13:53:59+00:00",
     "last_update_at": "2026-12-17T13:53:59+00:00",
     "what_is_not_verified": "אישור אמריקני רשמי על אובדן כלי הטיס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86352691/Iran-s-Army-shoots-down-enemy-s-MQM-170-drone",
       "published_at": "2026-12-17T13:53:59+00:00"
      }
     ],
     "places": [
      {
       "name": "האי קשם, איראן",
       "lat": 26.7687,
       "lon": 55.8477
      }
     ]
    },
    {
     "id": "IRAN-12180550-04",
     "title": "חשיפת נשק בלתי מאויש ואיומים בהרחבת העימות מצד איראן",
     "summary": "איראן הציגה גרסה בעלת בינה מלאכותית של כלי הטיס התוקף אראש-2 והזהירה כי תגובתה הצבאית עלולה לפעול מעבר לגבולות המזרח התיכון.",
     "axis": "איראן - ארה\"ב וישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T12:26:35+00:00",
     "last_update_at": "2026-12-17T15:42:58+00:00",
     "what_is_not_verified": "רמת הפיתוח המבצעי של מערכת הבינה המלאכותית בכלי הטיס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-retaliation-could-extend-beyond-middle-east-it-unveils-ai",
       "published_at": "2026-12-17T15:42:58+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86352655/Iran-s-Army-increasingly-ready-for-war-beyond-region-Spokesperson",
       "published_at": "2026-12-17T12:26:35+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12180550-05",
     "title": "הצהרת שר החוץ האיראני על היעדר משא ומתן רציני עם ארה\"ב",
     "summary": "שר החוץ של איראן מסר כי הוחלפו מסרים מול וושינגטון אך אין מגעים רציניים, ואיים בהקשחת תנאי טהראן אם יימשך המצור הימי האמריקני.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T20:46:18+00:00",
     "last_update_at": "2026-12-17T20:46:30+00:00",
     "what_is_not_verified": "תוכן המסרים שהוחלפו בין הצדדים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-says-no-serious-negotiation-process-us-underway",
       "published_at": "2026-12-17T20:46:30+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-there-no-serious-negotiation-process-us-underway",
       "published_at": "2026-12-17T20:46:18+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12180550-06",
     "title": "יוזמה דיפלומטית בריטית להרגעת הלחימה הימית במצר הורמוז",
     "summary": "שר החוץ של בריטניה יוצא לשיחות בברלין מול גורמים מאירופה ומהמזרח התיכון במטרה לפעול לסיום העימות ולהשבת חופש השיט במצר הורמוז.",
     "axis": "איראן - מדינות המערב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T00:46:27+00:00",
     "last_update_at": "2026-12-18T00:46:27+00:00",
     "what_is_not_verified": "עמדות הצדדים הנוספים בשיחות וסיכויי הצלחת היוזמה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/britains-miliband-visit-berlin-iran-talks",
       "published_at": "2026-12-18T00:46:27+00:00"
      }
     ],
     "places": [
      {
       "name": "ברלין, גרמניה",
       "lat": 52.5174,
       "lon": 13.3951
      }
     ]
    },
    {
     "id": "IRAN-12180550-07",
     "title": "נזק כבד למתקני ביטחון ושלטון בטהראן בעקבות תקיפות",
     "summary": "ניתוח תצלומי לוויין מצביע על הרס של למעלה מארבעים אחוזים משטחם הבנוי של עשרים וארבעה אתרי ביטחון וצבא בטהראן עקב תקיפות אמריקניות וישראליות.",
     "axis": "איראן - ארה\"ב וישראל",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T19:59:14+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T19:59:14+00:00",
     "last_update_at": "2026-12-17T19:59:14+00:00",
     "what_is_not_verified": "תאריכי התקיפות המדויקים שגרמו לכל פגיעה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_3c3035a1744ef565",
       "url": "https://exclusive.iranintl.com/iran-repression-sites-satellite-images-en",
       "published_at": "2026-12-17T19:59:14+00:00"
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
     "id": "IRAN-12180550-08",
     "title": "היערכות לפגישת ראש ממשלת ישראל עם נשיא ארצות הברית",
     "summary": "ראש ממשלת ישראל גדי איזנקוט צפוי להמריא לוושינגטון לפגישה עם דונלד טראמפ לדיון בסוגיות ביטחוניות, ובמרכזן האיום מצד איראן ותיאום צבאי.",
     "axis": "ישראל - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T20:40:40+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T20:40:40+00:00",
     "last_update_at": "2026-12-18T04:00:00+00:00",
     "what_is_not_verified": "ההחלטות שיתקבלו בפגישה ועתיד עסקאות הרכש הביטחוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966568",
       "published_at": "2026-12-18T04:00:00+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/88n39f01g",
       "published_at": "2026-12-17T22:00:00+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22092157",
       "published_at": "2026-12-17T20:40:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12180550-09",
     "title": "אישור חמאס בדבר המשך קבלת סיוע כספי מאיראן",
     "summary": "בכיר חמאס באסם נעים הצהיר כי הארגון מוסיף לקבל מימון כספי שוטף מאיראן.",
     "axis": "איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T06:29:01+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T06:29:01+00:00",
     "last_update_at": "2026-12-17T06:29:01+00:00",
     "what_is_not_verified": "היקף הכספים המועברים וצירי ההעברה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135401",
       "published_at": "2026-12-17T06:29:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12180550-10",
     "title": "מצוקת אנרגיה והשבתת מוסדות אקדמיים באיראן",
     "summary": "ממשלת איראן הורתה על העברת הלימודים בכלל האוניברסיטאות למתכונת מקוונת עקב מחסור חמור במקורות אנרגיה.",
     "axis": "איראן - ארה\"ב וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T17:21:43+00:00",
     "last_update_at": "2026-12-17T17:21:43+00:00",
     "what_is_not_verified": "משך הזמן שבו תימשך ההשבתה של הפעילות הפיזית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-moves-all-university-classes-online-amid-energy-shortages",
       "published_at": "2026-12-17T17:21:43+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת צבא איראן בנוגע להפלת כלי טיס בלתי מאויש אמריקני מדגם MQM-170",
    "הדיווח הבלתי רשמי על הטמנת מוקשים פעילה במצר הורמוז בידי משמרות המהפכה",
    "היקף הנזק והזהות המדויקת של שמונה מכליות הנפט שנפגעו",
    "פרטי וסכומי הסיוע הכספי השוטף שמעבירה איראן לחמאס"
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
     "value": 3.3641,
     "unit": "ILS",
     "change_pct": -0.43,
     "source_id": "src_ecb",
     "as_of": "2026-12-17T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "הצבת תנאים שבלעדיהם לא ייכון פתרון לסיום המלחמה מול ארצות הברית",
      "תגובה נחרצת והרחבת טווח הפעולה הצבאית אל מעבר לגבולות המזרח התיכון אם יימשכו התקיפות",
      "שימור הזכות המלאה להגן על הריבונות והשלמות הטריטוריאלית"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי עולמי באמצעות שיבוש תנועת הנפט במצר הורמוז כדי לאלץ את ארצות הברית להסיר את המצור הימי",
      "המשך מימון ושימור שלוחות אזוריות כדי להעסיק את ישראל במספר חזיתות במקביל"
     ],
     "forecast": [
      "המשך תקיפת כלי שיט מסחריים והנחת מוקשים ימיים ככל שיגבר הלחץ הכלכלי על המדינה",
      "החרפת האיומים הצבאיים מחוץ לזירה האזורית והאצת השימוש במערכות בלתי מאוישות מתקדמות"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "המשך שותפות ביטחונית הדוקה עם ישראל וקידום אינטרסים משותפים"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי מקסימלי באמצעות מצור ימי וסנקציות כדי לכפות על טהראן הסכם לסיום המלחמה",
      "פגיעה ממוקדת במנגנוני הביטחון והתעשייה הצבאית של המשטר האיראני כדי לפגוע ביכולותיו"
     ],
     "forecast": [
      "המשך אכיפת המצור הימי בנתיבי הנפט תוך תגבור נוכחות כוחות באזור המפרץ",
      "הידוק שיתוף הפעולה הצבאי והמבצעי עם ישראל בפגישות הדרג המדיני הקרובות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "התמקדות באיום המרכזי הנשקף מצד איראן במקביל לזירות האחרות"
     ],
     "inferred": [
      "רתימת הממשל האמריקני להמשך הפעילות ההתקפית מול איראן והסרת איומים בגבולות",
      "קידום עסקאות רכש וסיוע ביטחוני חיוני להמשך ניהול המערכה הצבאית"
     ],
     "forecast": [
      "תיאום מהלכים התקפיים משותפים מול המפקדה המרכזית של צבא ארצות הברית לקראת השלב הבא של המלחמה",
      "המשך פגיעה בצירי האספקה והמימון שמזרימה איראן לארגוני החסות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/18/iran-war-live-eight-oil-tankers-hit-in-hormuz-in-record-single-day-toll?traffic_source=rss",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/britains-miliband-visit-berlin-iran-talks",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://exclusive.iranintl.com/iran-repression-sites-satellite-images-en",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86352655/Iran-s-Army-increasingly-ready-for-war-beyond-region-Spokesperson",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22092157",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-moves-all-university-classes-online-amid-energy-shortages",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135401",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50540",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966568",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/88n39f01g",
     "accessed_at": "2026-12-18T05:50:30+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-17T16:53:51+00:00",
  "changes": {
   "IRAN-12180550-01": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "פיצוץ ועלייה באש של מכליות נפט ממזרח למצר הורמוז",
    "score": 1.0
   },
   "IRAN-12180550-02": {
    "kind": "new"
   },
   "IRAN-12180550-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "הפלת כלי טיס בלתי מאויש אמריקני מדגם אם קיו אם 170",
    "score": 1.0
   },
   "IRAN-12180550-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "חשיפת כטב\"ם תקיפה מבוסס בינה מלאכותית ואיום בתגובה מחוץ לאזור",
    "score": 1.0
   },
   "IRAN-12180550-05": {
    "kind": "new"
   },
   "IRAN-12180550-06": {
    "kind": "new"
   },
   "IRAN-12180550-07": {
    "kind": "new"
   },
   "IRAN-12180550-08": {
    "kind": "possible",
    "prev": "האשמת ארצות הברית בלוחמה פסיכולוגית בערוצי חירום ימיים",
    "score": 0.467
   },
   "IRAN-12180550-09": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "אישור חמאס על המשך קבלת מימון מאיראן",
    "score": 1.0
   },
   "IRAN-12180550-10": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-18T0559__ukraine-202612180559.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-18T05:59:59+00:00",
   "window": {
    "from": "2026-12-17T05:59:59+00:00",
    "to": "2026-12-18T05:59:59+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612180559"
   },
   "summary": "העימות הצבאי בין אוקראינה לרוסיה ממשיך להתרחב באמצעות מהלומות עומק הדדיות, הכוללות תקיפות אוקראיניות נרחבות נגד תשתיות קריטיות ומפעלי חימוש בקרים ובעומק רוסיה לצד מתקפות כטב\"מים רוסיות בערים אוקראיניות. בחזית היבשתית נמשכים מאמצי בלימה וטיהור במחוז דונצק, במקביל למאמצים דיפלומטיים נקודתיים כדוגמת עסקת חילופי שבויים רחבת היקף. במקביל, הזירה הבינלאומית מלווה בהחרפת הסנקציות האירופיות ובחשיפת פעולות חבלה ומודיעין רוסיות ברחבי מדינות היבשת.",
   "fronts": [
    {
     "name": "חזית חצי האי קרים ומצר קרץ'",
     "status": "מתקפות אוקראיניות משולבות באמצעות טילים וכטב\"מים לעבר גשר קרים ושיבוש תנועת הרכבות"
    },
    {
     "name": "חזית מחוז דונצק (ציר דוברופיליה)",
     "status": "פעולות טיהור של הצבא האוקראיני נגד כוחות רוסיים שהסתננו לעיר, לצד לחץ רוסי מדרום"
    },
    {
     "name": "חזית העורף האוקראיני (דניפרו וזפוריז'יה)",
     "status": "תקיפות כטב\"מים רוסיים ופגיעות באזרחים, אנשי חילוץ ומבנים אזרחיים"
    },
    {
     "name": "עורף התעשייה הצבאית ברוסיה",
     "status": "פגיעות אוקראיניות באמצעות טילי שיוט במפעלים אסטרטגיים לייצור דלק רקטי ותשתיות נפט"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12180559-01",
     "title": "מתקפת כטב\"מים וטילים לעבר גשר קרים וחצי האי קרים",
     "summary": "כטב\"מים וטילים תקפו בחצי האי קרים ובאזור מצר קרץ', כאשר היעד המדווח היה גשר קרים. דווח על פגיעות בקשת גשר הרכבת ללא קריסתו, ותנועת הרכבות בין קרץ' לטמאן הושעתה זמנית.",
     "axis": "חצי האי קרים / גשר קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T02:01:12+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T02:01:12+00:00",
     "last_update_at": "2026-12-18T05:39:00+00:00",
     "what_is_not_verified": "היקף הפגיעות המדויק בגשר קרים, סוגי הטילים ששוגרו בפועל, ואין אישור רשמי כולל לאירוע.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4196547-explosions-reported-in-crimea-as-missiles-and-drones-again-target-kerch-bridge.html",
       "published_at": "2026-12-18T05:39:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/18/8068297/",
       "published_at": "2026-12-18T05:32:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/18/8068294/",
       "published_at": "2026-12-18T03:41:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50546",
       "published_at": "2026-12-18T02:25:58+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/explosions-heard-near-crimean-bridge-as-ukraine-reportedly-targets-key-crossing-again/",
       "published_at": "2026-12-18T02:01:12+00:00"
      }
     ],
     "places": [
      {
       "name": "קרץ', קרים",
       "lat": 45.3563,
       "lon": 36.4671
      },
      {
       "name": "טמאן, רוסיה",
       "lat": 45.2159,
       "lon": 36.7191
      }
     ]
    },
    {
     "id": "UKRAINE-12180559-02",
     "title": "עסקת חילופי שבויים בהיקף של כ-3,400 בני אדם בגבול בלארוס-אוקראינה",
     "summary": "השליחים סטיב ויטקוף וג'ארד קושנר פיקחו על חילופי שבויים בתיווך אמריקאי של כ-3,400 שבויים אוקראינים ורוסים בגבול בלארוס-אוקראינה.",
     "axis": "דיפלומטיה / שבויים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T05:00:03+00:00",
     "last_update_at": "2026-12-18T05:00:03+00:00",
     "what_is_not_verified": "פירוט מדויק של יחסי הכוחות או השיוך של כל אחד מהשבויים המוחלפים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/us-news/2026/dec/18/kushner-and-witkoff-russia-ukraine",
       "published_at": "2026-12-18T05:00:03+00:00"
      }
     ],
     "places": [
      {
       "name": "גבול בלארוס-אוקראינה",
       "lat": 51.5082,
       "lon": 23.6178
      }
     ]
    },
    {
     "id": "UKRAINE-12180559-03",
     "title": "חשיפת איש צבא החשוד בריגול לטובת רוסיה במחוז חרקוב",
     "summary": "שירות הביטחון של אוקראינה חשף חייל במחוז חרקוב החשוד בהעברת מידע על יחידות צבאיות לידי שירותי המודיעין הרוסיים והכוונת אש לעבר כוחותיו.",
     "axis": "מחוז חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T02:25:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T02:25:00+00:00",
     "last_update_at": "2026-12-18T02:25:00+00:00",
     "what_is_not_verified": "זהות החשוד וההיקף המלא של הנזק שנגרם מפעולותיו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_sbu",
       "url": "https://www.ukrinform.net/rubric-ato/4196341-serviceman-detained-in-kharkiv-region-on-suspicion-of-directing-fire-at-his-units-positions.html",
       "published_at": "2026-12-18T02:25:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-12180559-04",
     "title": "תקיפה אוקראינית בליפצק שברוסיה",
     "summary": "דווח על מתקפה אוקראינית שכוונה לעבר העיר ליפצק בשטח הפדרציה הרוסית.",
     "axis": "עורף רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T20:40:43+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T20:40:43+00:00",
     "last_update_at": "2026-12-17T20:40:43+00:00",
     "what_is_not_verified": "אמצעי הלחימה ששימשו לתקיפה, המטרות המדויקות בליפצק ונזקים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50537",
       "published_at": "2026-12-17T20:40:43+00:00"
      }
     ],
     "places": [
      {
       "name": "ליפצק, רוסיה",
       "lat": 52.6051,
       "lon": 39.5964
      }
     ]
    },
    {
     "id": "UKRAINE-12180559-05",
     "title": "טיהור כוחות רוסיים שהסתננו לעיר דוברופיליה",
     "summary": "מפקד רגימנט התקיפה 425 האוקראיני דיווח כי כוחותיו טיהרו כ-50 עד 70 חיילים רוסים שהסתננו בקבוצות קטנות לעיר דוברופיליה במחוז דונצק במשך למעלה מחודשיים.",
     "axis": "חזית דונצק / דוברופיליה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T20:32:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T20:32:00+00:00",
     "last_update_at": "2026-12-17T20:32:00+00:00",
     "what_is_not_verified": "המספר המדויק של החיילים הרוסים שנכנסו לעיר ומספר האבדות בלחימה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_179f7de74a934248",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068284/",
       "published_at": "2026-12-17T20:32:00+00:00"
      }
     ],
     "places": [
      {
       "name": "דוברופיליה, מחוז דונצק, אוקראינה",
       "lat": 48.4683,
       "lon": 37.0903
      }
     ]
    },
    {
     "id": "UKRAINE-12180559-06",
     "title": "פגיעת כטב\"מים רוסיים בעיר דניפרו ופציעת אזרחים",
     "summary": "מתקפת כטב\"מים רוסית בדניפרו הביאה לפציעת לפחות שלושה בני אדם, גרימת שריפה בחניון כלי רכב ופגיעה במבנה כנסייה ובמבני משרדים.",
     "axis": "עורף אוקראינה / מחוז דניפרופטרובסק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T20:16:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T20:16:00+00:00",
     "last_update_at": "2026-12-17T20:16:00+00:00",
     "what_is_not_verified": "מצב הפצועים המלא וסוגי החימוש המדויקים ששימשו לתקיפה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068280/",
       "published_at": "2026-12-17T20:16:00+00:00"
      }
     ],
     "places": [
      {
       "name": "דניפרו, אוקראינה",
       "lat": 51.5567,
       "lon": 30.6122
      }
     ]
    },
    {
     "id": "UKRAINE-12180559-07",
     "title": "תקיפה אוקראינית ארוכת-טווח במפעל אבק שריפה בפרם",
     "summary": "שבעה טילי שיוט מדגם פלמינגו שוגרו על ידי אוקראינה למרחק של 2,185 ק\"מ ופגעו במפעל אבק שריפה בפרם המייצר דלק רקטי מוצק, אדם אחד נהרג ושבעה נפצעו.",
     "axis": "עורף רוסיה / הרי אוראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T19:26:34+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T19:26:34+00:00",
     "last_update_at": "2026-12-17T19:26:34+00:00",
     "what_is_not_verified": "אישור בלתי תלוי של מרחק הטיסה שנטען על ידי היצרנית והיקף הנזק התעשייתי המלא.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135442",
       "published_at": "2026-12-17T19:26:34+00:00"
      }
     ],
     "places": [
      {
       "name": "פרם, רוסיה",
       "lat": 58.0109,
       "lon": 56.2319
      }
     ]
    },
    {
     "id": "UKRAINE-12180559-08",
     "title": "אישור חבילת הסנקציות ה-22 של האיחוד האירופי נגד רוסיה",
     "summary": "האיחוד האירופי אישר את חבילת הסנקציות ה-22, הכוללת שלילת אשרות תייר ממשתתפי הפלישה, סנקציות על בנקים נוספים, צעדים נגד צי הצללים והגבלות על ספורטאים.",
     "axis": "סנקציות בינלאומיות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T14:54:44+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T14:54:44+00:00",
     "last_update_at": "2026-12-17T19:06:38+00:00",
     "what_is_not_verified": "מועד כניסתן המלא לתוקף של כלל ההגבלות על המוסדות הפיננסיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/17/russians-who-took-part-in-the-invasion-of-ukraine-can-no-longer-get-eu-tourist-visas-under-the-bloc-s-new-sanctions-package",
       "published_at": "2026-12-17T19:06:38+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/17/ukraine-zelenskyy-brussels-europe-russia-eu-serbia-latest-news-updates",
       "published_at": "2026-12-17T14:54:44+00:00"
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
     "id": "UKRAINE-12180559-09",
     "title": "שיחה ראשונה בין נשיא אוקראינה לראש ממשלת ישראל",
     "summary": "נשיא אוקראינה ולודימיר זלנסקי קיים שיחה ראשונה עם ראש ממשלת ישראל גדי איזנקוט, דן עמו בשיתוף פעולה ביטחוני והזמין אותו לביקור רשמי באוקראינה.",
     "axis": "דיפלומטיה בינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T18:33:22+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T18:33:22+00:00",
     "last_update_at": "2026-12-17T19:24:00+00:00",
     "what_is_not_verified": "מועד הביקור המתוכנן ותוכן ההסכמות הביטחוניות הספציפיות אם סוכמו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22091802",
       "published_at": "2026-12-17T19:24:00+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135441",
       "published_at": "2026-12-17T19:10:18+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50533",
       "published_at": "2026-12-17T18:33:22+00:00"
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
     "id": "UKRAINE-12180559-10",
     "title": "חשיפת ניסיונות ריגול וחבלה רוסיים ברומניה",
     "summary": "משרד ההגנה של רומניה דיווח על חשיפת ניסיונות חבלה ואיסוף מידע מונחים מרוסיה נגד בסיס חיל האוויר מיכאיל קוגלניצ'אנו ומתקני אנרגיה ותעשייה ביטחונית.",
     "axis": "חבלה וריגול באירופה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T19:27:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T19:27:00+00:00",
     "last_update_at": "2026-12-17T19:27:00+00:00",
     "what_is_not_verified": "זהות המפעילים הישירים ברוסיה ומספר המעורבים שנעצרו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068276/",
       "published_at": "2026-12-17T19:27:00+00:00"
      }
     ],
     "places": [
      {
       "name": "בוקרשט, רומניה",
       "lat": 44.4361,
       "lon": 26.1027
      }
     ]
    }
   ],
   "not_verified": [
    "טענת יצרנית הטילים האוקראינית על טווח שיא של 2,185 ק\"מ של טילי פלמינגו",
    "מידת הנזק הממשית שנגרמה לקשת גשר קרים בתקיפה הלילית",
    "מספר האבדות והנפגעים המלא בהסתננות הרוסית לעיר דוברופיליה",
    "הטענה לפיה הפיצוץ במפעל בסרביה קשור למשלוח חומרי נפץ המיועדים לאוקראינה"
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
     "value": 1.0711,
     "unit": "USD",
     "change_pct": 0.07,
     "source_id": "src_ecb",
     "as_of": "2026-12-17T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "שלילת דחיית המשא ומתן המדיני לאביב ודרישה לדה-הסלמה אמיתית מצד רוסיה",
      "הרחבת שיתוף הפעולה הביטחוני עם מדינות שונות ופיתוח מערכי ההגנה העצמאיים"
     ],
     "inferred": [
      "פגיעה שיטתית בקווי האספקה הלוגיסטיים של הצבא הרוסי בקרים ושיבוש גשר קרים",
      "פגיעה ביכולת ייצור החימוש הרוסית בעומק המדינה באמצעות נשק ארוך-טווח"
     ],
     "forecast": [
      "המשך מיקוד התקיפות בגשר קרים עד להשבתתו המוחלטת",
      "הגברת הלחץ הבינלאומי להעמקת הסנקציות והרחבת הסיוע הצבאי האירופי"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך הלחימה והכחשת הגדרת הפעולות כפלישה בשיח מול מנהיגים בינלאומיים",
      "הצגת הממשל באוקראינה כקיצוני והפצת חומרים בנושא לציבור הבינלאומי"
     ],
     "inferred": [
      "התשה מתמשכת של העורף האוקראיני ותשתיותיו באמצעות מתקפות כטב\"מים",
      "הפעלת רשתות חבלה ואיסוף מידע במדינות אירופה לשיבוש שרשראות אספקה ביטחוניות"
     ],
     "forecast": [
      "המשך הגדלת תקציבי הביטחון ורכש הצבא חרף שחיקה כלכלית פנימית",
      "החרפת פעולות הריגול והשיבוש במדינות הגובלות באזור העימות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/live/2026/dec/17/ukraine-zelenskyy-brussels-europe-russia-eu-serbia-latest-news-updates",
     "accessed_at": "2026-12-18T05:59:59+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22091802",
     "accessed_at": "2026-12-18T05:59:59+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/explosions-heard-near-crimean-bridge-as-ukraine-reportedly-targets-key-crossing-again/",
     "accessed_at": "2026-12-18T05:59:59+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/17/russians-who-took-part-in-the-invasion-of-ukraine-can-no-longer-get-eu-tourist-visas-under-the-bloc-s-new-sanctions-package",
     "accessed_at": "2026-12-18T05:59:59+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068276/",
     "accessed_at": "2026-12-18T05:59:59+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135441",
     "accessed_at": "2026-12-18T05:59:59+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50533",
     "accessed_at": "2026-12-18T05:59:59+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4196341-serviceman-detained-in-kharkiv-region-on-suspicion-of-directing-fire-at-his-units-positions.html",
     "accessed_at": "2026-12-18T05:59:59+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-17T16:56:11+00:00",
  "changes": {
   "UKRAINE-12180559-01": {
    "kind": "new"
   },
   "UKRAINE-12180559-02": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "עסקת חילופי שבויים גדולה בגבול בלארוס בנוכחות שליחים אמריקאים",
    "score": 0.65
   },
   "UKRAINE-12180559-03": {
    "kind": "possible",
    "prev": "השעיית פעילות במתקן הפקת גז במחוז חרקוב בעקבות תקיפה רוסית",
    "score": 0.467
   },
   "UKRAINE-12180559-04": {
    "kind": "possible",
    "prev": "התקפה אוקראינית בעיר ריאזאן ברוסיה",
    "score": 0.467
   },
   "UKRAINE-12180559-05": {
    "kind": "new"
   },
   "UKRAINE-12180559-06": {
    "kind": "new"
   },
   "UKRAINE-12180559-07": {
    "kind": "possible",
    "prev": "השבתת מפעל מורוזוב ברוסיה בעקבות פגיעה אוקראינית",
    "score": 0.467
   },
   "UKRAINE-12180559-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "העברת סיוע כספי ואישור חבילת סנקציות חדשה מצד האיחוד האירופי",
    "score": 1.0
   },
   "UKRAINE-12180559-09": {
    "kind": "new"
   },
   "UKRAINE-12180559-10": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-18T0602__north-202612180602.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-18T06:02:09+00:00",
   "window": {
    "from": "2026-12-17T06:02:09+00:00",
    "to": "2026-12-18T06:02:09+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612180602"
   },
   "summary": "הגזרה הצפונית מתאפיינת במתיחות סביב תקרית ירי בשוגג של צה\"ל בדרום שבה נפגעו אנשי או\"ם נפאלים, שהובילה להשעיית הירי הארטילרי הישראלי ולגינויים בינלאומיים. במקביל, לבנון חווה לחץ פנימי ומשבר מתמשך סביב פעילות חזבאללה, חסימת אתרי אשפה, והתמודדות המדינה עם נוכחות הארגון מול דרישות בינלאומיות וממשלתיות.",
   "fronts": [
    {
     "name": "החזית הסורית",
     "status": "פעיל במתח בעקבות פגיעה בכוח האו\"ם והשעיית הירי של צה\"ל"
    },
    {
     "name": "החזית הלבנונית",
     "status": "מתיחות פוליטית וציבורית, הפגנות חזבאללה ומשבר פסולת בביירות"
    }
   ],
   "events": [
    {
     "id": "NORTH-12180602-01",
     "title": "פגיעה קטלנית בכוח האו\"ם בסוריה",
     "summary": "פגז ארטילריה ששוגר על ידי כוח צה\"ל בדרום סוריה סטה ממסלולו ופגע במוצב של כוח האו\"ם, מה שהביא למותם של ארבעה חיילים נפאלים ולפציעתם של אחרים.",
     "axis": "הגזרה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T04:43:02+00:00",
     "last_update_at": "2026-12-17T19:49:17+00:00",
     "what_is_not_verified": "האם טעות האנוש נבעה אך ורק מכמות חומר נפץ הודף שאינה תואמת",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_226ce6519b0b7e70",
       "url": "https://www.ynet.co.il/news/article/s10u721111qe",
       "published_at": "2026-12-17T19:49:17+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_226ce6519b0b7e70",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/un-chief-strongly-condemns-killing-peacekeepers-syria",
       "published_at": "2026-12-17T19:31:17+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "fh_226ce6519b0b7e70",
       "url": "https://www.walla.co.il/news/military/383966569",
       "published_at": "2026-12-17T17:17:11+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_226ce6519b0b7e70",
       "url": "https://www.newarab.com/news/syria-says-israel-threatens-regional-stability-after-un-attacks",
       "published_at": "2026-12-17T16:35:17+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_226ce6519b0b7e70",
       "url": "https://www.al-monitor.com/originals/2026/12/un-chief-strongly-condemns-killing-peacekeepers-syria",
       "published_at": "2026-12-17T16:30:23+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "fh_2436b6124ec87b7f",
       "url": "https://www.walla.co.il/news/military/383966434",
       "published_at": "2026-12-17T07:00:57+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_226ce6519b0b7e70",
       "url": "https://www.bbc.co.uk/news/articles/c6j9mkke711no?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-17T04:43:02+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום סוריה",
       "lat": 35.9664,
       "lon": 40.8012
      }
     ]
    },
    {
     "id": "NORTH-12180602-02",
     "title": "השעיית ירי ארטילרי ומרגמות בפיקוד הצפון",
     "summary": "מפקד פיקוד הצפון הורה לעצור את כל ירי הפגזים והמרגמות עד להשלמת תחקיר האירוע שבו נהרגו אנשי האו\"ם.",
     "axis": "הגזרה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T07:00:57+00:00",
     "last_update_at": "2026-12-17T07:00:57+00:00",
     "what_is_not_verified": "מתי יחודש הירי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "fh_2436b6124ec87b7f",
       "url": "https://www.walla.co.il/news/military/383966434",
       "published_at": "2026-12-17T07:00:57+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12180602-03",
     "title": "ניסוי מערכת הנעה רקטית בישראל",
     "summary": "בוצע ניסוי שיגור של מערכת הנעה רקטית מבסיס במרכז הארץ, אשר יצר שובל נראה בשמי ישראל, לבנון וקפריסין.",
     "axis": "הגזרה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T04:43:34+00:00",
     "last_update_at": "2026-12-18T04:43:34+00:00",
     "what_is_not_verified": "הפרטים המלאים על יכולות המערכת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_4ccb5cd1259416f9",
       "url": "https://www.ynet.co.il/news/article/ryr500nfwql",
       "published_at": "2026-12-18T04:43:34+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12180602-04",
     "title": "הנחת אבן פינה לבא\"ח 7 ברמת הגולן",
     "summary": "הונחה אבן הפינה להקמת בסיס אימונים חטיבתי חדש של חיל השריון במחנה קצביה שברמת הגולן.",
     "axis": "הגזרה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T04:05:26+00:00",
     "last_update_at": "2026-12-17T06:02:09+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "fh_939e7ffafe6fe5ee",
       "url": "https://www.walla.co.il/news/military/383966387",
       "published_at": "2026-12-17T04:05:26+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12180602-05",
     "title": "מחאות חזבאללה ומשבר אשפה בביירות",
     "summary": "פעילי חזבאללה חסמו את אתר השלכת הפסולת של ביירות, מה שהוביל להיערמות אשפה ברחובות העיר לצד פעילות מחאה פוליטית של הארגון נגד החלטות הממשלה.",
     "axis": "הגזרה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T08:08:54+00:00",
     "last_update_at": "2026-12-17T18:42:10+00:00",
     "what_is_not_verified": "האם תתקיים פעולה צבאית נרחבת יותר מטעם חזבאללה בימים הקרובים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/164212/",
       "published_at": "2026-12-17T18:42:10+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135411",
       "published_at": "2026-12-17T08:15:01+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/between-political-pressure-and-armed-confrontation-hezbollahs-strategy-in-lebanons-internal-crisis-and-the-potential-escalation-ladder/",
       "published_at": "2026-12-17T08:08:54+00:00"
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
     "id": "NORTH-12180602-06",
     "title": "הריסת בית ספר ציבורי בדרום לבנון",
     "summary": "דווח על ידי שר החינוך הלבנוני כי ישראל הרסה בית ספר ציבורי בדרום לבנון.",
     "axis": "הגזרה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T17:07:24+00:00",
     "last_update_at": "2026-12-17T17:07:24+00:00",
     "what_is_not_verified": "הנסיבות המדויקות של ההריסה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/-israel-demolishes-public-school-in-southern-lebanon/4163070",
       "published_at": "2026-12-17T17:07:24+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    }
   ],
   "not_verified": [
    "ההערכות המודיעיניות על הכנת חזבאללה לפעולה גדולה בימים הקרובים",
    "היקף הנזק המדויק מפיצוץ הפגז במוצב האו\"ם בסוריה"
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
     "value": 3.3641,
     "unit": "ILS",
     "change_pct": -0.43,
     "source_id": "src_ecb",
     "as_of": "2026-12-17T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "תחקור אירוע פגיעת הפגז באנשי האו\"ם בסוריה",
      "עצירת ירי ארטילרי ומרגמות עד לסיום התחקיר"
     ],
     "inferred": [
      "שמירת יכולת ההרתעה בגבול הצפון",
      "מניעת הסלמה רחבה בעקבות תקריות מבצעיות בשוגג"
     ],
     "forecast": [
      "הפקת לקחים מבצעיים בעקבות תחקיר פגיעת האו\"ם",
      "המשך היערכות הגנתית והתקפית בגולן ובגבול לבנון"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "התנגדות להחלטות הממשלה נגד ההתנגדות והמאבק בפירוק נשק",
      "קיום עצרת מרכזית בביירות נגד מה שמוגדר כחסות זרה"
     ],
     "inferred": [
      "הפעלת לחץ פוליטי ואזרחי למניעת צעדים ריכוזיים של ממשלת לבנון",
      "שימור תשתיות הארגון והשפעותיו הפוליטיות והצבאיות במדינה"
     ],
     "forecast": [
      "המשך הפגנות ומחאות רחוב בביירות ודרום לבנון",
      "החרפת העימות הפוליטי מול המוסדות הממשלתיים בלבנון"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/between-political-pressure-and-armed-confrontation-hezbollahs-strategy-in-lebanons-internal-crisis-and-the-potential-escalation-ladder/",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/164212/",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/un-chief-strongly-condemns-killing-peacekeepers-syria",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/-israel-demolishes-public-school-in-southern-lebanon/4163070",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/c6j9mkke711no?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/un-chief-strongly-condemns-killing-peacekeepers-syria",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-says-israel-threatens-regional-stability-after-un-attacks",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135411",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966387",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/ryr500nfwql",
     "accessed_at": "2026-12-18T06:02:09+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-17T17:01:08+00:00",
  "changes": {
   "NORTH-12180602-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "הארכת מנדט כוח האו\"ם אונדו\"ף בגולן בשישה חודשים",
    "score": 1.0
   },
   "NORTH-12180602-02": {
    "kind": "possible",
    "prev": "פגיעת פגז ארטילריה של צה\"ל במוצב או\"ם בדרום סוריה ומותם של ארבעה פקחים",
    "score": 0.4
   },
   "NORTH-12180602-03": {
    "kind": "new"
   },
   "NORTH-12180602-04": {
    "kind": "new"
   },
   "NORTH-12180602-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הסלמת מחאות חזבאללה וקריאה לעצרת המונים בביירות",
    "score": 1.0
   },
   "NORTH-12180602-06": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "תרגיל אוגדתי של צה\"ל בתוך שטח דרום לבנון",
    "score": 0.817
   }
  }
 }
};

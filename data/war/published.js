/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-17T1659__yemen-202612171659.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-17T16:59:12+00:00",
   "window": {
    "from": "2026-12-16T16:59:12+00:00",
    "to": "2026-12-17T16:59:12+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612171659"
   },
   "summary": "העימות בתימן ובנתיבי השיט הסמוכים מסלים עם חזרת הפגיעות בכלי שיט במפרץ עדן ובקרבת מצר באב אל-מנדב, לצד הטבעת מכלית בעלת זיקה סעודית. במקביל, נמשכים חילופי מהלומות בין סעודיה וכוחות הקואליציה לבין החות'ים, ומתהדק המצור סביב העיר תעז שיוצר משבר הומניטרי חמור. בזירה המדינית-ביטחונית מדווח על מגעים עקיפים וניסיונות של שחקנים זרים להבטיח שיט חופשי דרך העברת אספקה צבאית.",
   "fronts": [
    {
     "name": "נתיבי השיט בים האדום ובמפרץ עדן",
     "status": "הסלמה בעקבות פגיעה והטבעת מכלית נפט וחשד לחידוש מתקפות ימיות"
    },
    {
     "name": "גבול תימן-סעודיה",
     "status": "חילופי אש ושיגורי כטב\"מים שיורטו על ידי הקואליציה"
    },
    {
     "name": "מרחב העיר תעז",
     "status": "קרבות פעילים ומצור מתמשך המאיים באסון הומניטרי"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12171659-01",
     "title": "פגיעה והטבעת מכלית נפט בעלת קשר סעודי במפרץ עדן מול ג'יבוטי",
     "summary": "מכלית הנפט לילאק, המקושרת לסעודיה ונושאת דגל דומיניקה, נפגעה מקליע בלתי מזוהה וטבעה במימי מפרץ עדן בסמוך למצר באב אל-מנדב. תשעה-עשר אנשי צוות חולצו ובין ארבעה לשבעה מוגדרים כנעדרים.",
     "axis": "הים האדום ומצר באב אל-מנדב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T07:38:07+00:00",
     "last_update_at": "2026-12-17T16:26:54+00:00",
     "what_is_not_verified": "זהות הגורם שירה את הקליע טרם אומתה רשמית; קיימת אי-התאמה במספר הנעדרים המדויק (בין ארבעה לשבעה).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/ryu9puzwml",
       "published_at": "2026-12-17T16:26:54+00:00"
      },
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
     "places": []
    },
    {
     "id": "YEMEN-12171659-02",
     "title": "חילופי מהלומות וקרבות קרקעיים סביב העיר תעז והגבול הסעודי",
     "summary": "נרשמו חילופי מהלומות חוצי גבול בין סעודיה לחות'ים, לצד מיקוד הלחימה והחרפת המצור סביב העיר תעז בדרום תימן.",
     "axis": "הלחימה בתימן ותקיפות מול סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T07:38:07+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T07:38:07+00:00",
     "last_update_at": "2026-12-17T07:38:07+00:00",
     "what_is_not_verified": "היקף הנפגעים והשליטה המדויקת בשטח בעימותים סביב תעז.",
     "is_new_in_window": true,
     "reports": [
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
    },
    {
     "id": "YEMEN-12171659-03",
     "title": "אזהרת האו\"ם מפני קטסטרופה הומניטרית בעיר תעז",
     "summary": "נציב זכויות האדם של האו\"ם התריע כי מיליון אזרחים לכודים באזור קרב תחת מצור בעיר תעז, והזהיר מפני קריסה הומניטרית מתקרבת.",
     "axis": "הלחימה בתימן ותקיפות מול סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T12:00:00+00:00",
     "last_update_at": "2026-12-17T12:00:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_un_news",
       "source_root_id": "fh_7da1fe5bf35ae565",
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
     "id": "YEMEN-12171659-04",
     "title": "הסכם למעבר בטוח של ספינות סיניות תמורת רכיבי נשק לחות'ים",
     "summary": "על פי גורמי ביטחון מערביים, סין הסכימה לאפשר זרימת רכיבי אמל\"ח לחות'ים בתמורה להבטחת מעבר בטוח של מכליות נפט בים האדום.",
     "axis": "הים האדום ומצר באב אל-מנדב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T13:41:15+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T13:41:15+00:00",
     "last_update_at": "2026-12-17T13:41:15+00:00",
     "what_is_not_verified": "ההסכם הנטען לא אושרר על ידי גורמים רשמיים בסין או אצל החות'ים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/china-and-houthis-traded-red-sea-safe-passage-for-arms-parts/",
       "published_at": "2026-12-17T13:41:15+00:00"
      }
     ],
     "places": [
      {
       "name": "הים האדום, תימן",
       "lat": 12.783,
       "lon": 45.0315
      }
     ]
    },
    {
     "id": "YEMEN-12171659-05",
     "title": "מבצע שחר תימן נגד יעדים חות'יים",
     "summary": "הצבא דיווח על ביצוע מאות פעולות תקיפה ופגיעה במאות פעילים ומפקדים של החות'ים במסגרת מבצע צבאי.",
     "axis": "הלחימה בתימן ותקיפות מול סעודיה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T15:40:13+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T15:40:13+00:00",
     "last_update_at": "2026-12-17T15:40:13+00:00",
     "what_is_not_verified": "נתוני הפגיעות וההרוגים שפורסמו לא אומתו באופן בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_6142e7c8597da7ea",
       "url": "https://www.sabanew.net/viewstory/157914",
       "published_at": "2026-12-17T15:40:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12171659-06",
     "title": "יירוט כלי טיס בלתי מאוישים ששוגרו על ידי החות'ים",
     "summary": "כוחות הקואליציה יירטו והשמידו שני כלי טיס בלתי מאוישים ששיגרו החות'ים.",
     "axis": "הלחימה בתימן ותקיפות מול סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T16:53:14+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T16:53:14+00:00",
     "last_update_at": "2026-12-17T16:53:14+00:00",
     "what_is_not_verified": "מיקום היירוט ויעד התקיפה המקורי אינם מפורטים בטקסט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_2192af22129b3f8a",
       "url": "https://www.sabanew.net/viewstory/157920",
       "published_at": "2026-12-17T16:53:14+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "אחריות ישירה וחד-משמעית של החות'ים לירי שגרם לטביעת המכלית לילאק",
    "מספר הנעדרים המדויק מטביעת המכלית (דיווחים שנעים בין 4 ל-7)",
    "אמיתות קיומו של הסכם עסקת נשק בין סין לחות'ים תמורת מעבר בטוח",
    "היקף האבדות המדויק של החות'ים במבצע שחר תימן"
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
     "actor": "התנועה החות'ית",
     "declared": [
      "הפעלת איומים צבאיים נגד ספנות המקושרת לסעודיה במרחב הים האדום"
     ],
     "inferred": [
      "שיבוש נתיבי השיט כדי לאותת על יכולת היזק אזורית וחיזוק הלחץ על יריביהם",
      "רכישת אמצעי לחימה וחלקי נשק מתקדמים ממקורות זרים",
      "הידוק השליטה והמצור על מרכזים אסטרטגיים דוגמת העיר תעז"
     ],
     "forecast": [
      "המשך ניסיונות לפגוע בכלי שיט המזוהים עם סעודיה או בעלות בריתה באזור מצר באב אל-מנדב",
      "החרפת העימותים הקרקעיים במחוזות הפנימיים בתימן"
     ]
    },
    {
     "actor": "הקואליציה והממשלה בתימן",
     "declared": [
      "הגנה מפני כטב\"מים ופגיעה ביכולות החות'ים במסגרת מבצע שחר תימן"
     ],
     "inferred": [
      "בלימת התפשטות ההשפעה החות'ית באזורי מפתח ושבירת המצור על תעז",
      "הגנה על מרחב הגבול הסעודי ועל נתיבי האנרגיה הימיים"
     ],
     "forecast": [
      "המשך פעולות סיכול אוויריות ויירוט כלי טיס משטחי תימן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/china-and-houthis-traded-red-sea-safe-passage-for-arms-parts/",
     "accessed_at": "2026-12-17T16:59:12+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/oil-prices-go-attacks-tankers-hormuz-grow",
     "accessed_at": "2026-12-17T16:59:12+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157920",
     "accessed_at": "2026-12-17T16:59:12+00:00"
    },
    {
     "source_id": "src_un_news",
     "url": "https://news.un.org/feed/view/en/story/2026/12/1169020",
     "accessed_at": "2026-12-17T16:59:12+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/ryu9puzwml",
     "accessed_at": "2026-12-17T16:59:12+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-17T00:47:51+00:00",
  "changes": {
   "YEMEN-12171659-01": {
    "kind": "new"
   },
   "YEMEN-12171659-02": {
    "kind": "new"
   },
   "YEMEN-12171659-03": {
    "kind": "possible",
    "prev": "הפגזות ותקיפות במחוז תעז ועימותים בין כוחות הממשלה לחות'ים",
    "score": 0.633
   },
   "YEMEN-12171659-04": {
    "kind": "new"
   },
   "YEMEN-12171659-05": {
    "kind": "new"
   },
   "YEMEN-12171659-06": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-17T1653__iran-202612171653.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-17T16:53:51+00:00",
   "window": {
    "from": "2026-12-16T16:53:51+00:00",
    "to": "2026-12-17T16:53:51+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612171653"
   },
   "summary": "העימות הצבאי בין איראן לבין ארצות הברית וישראל מסלים בזירה הימית, וכולל תקיפה נרחבת של מכליות נפט במפרץ ובמצרי הורמוז לצד פגיעה בכטב\"ם ביון אמריקני. במקביל, ארצות הברית מקיימת מצור ומגבירה את הלחץ הכלכלי על טהראן, בעוד איראן מאיימת להרחיב את תגובותיה הצבאיות אל מעבר לגבולות האזור. במקביל, ממשלת עיראק פועלת לפרק יחידות חמושות של המיליציה הפרו-איראנית גדודי חזבאללה כדי להגביל את השפעתן.",
   "fronts": [
    {
     "name": "המפרץ הפרסי ומצר הורמוז",
     "status": "הסלמה חריפה הכוללת פגיעה בספינות מסחר, פיצוצי מוקשים והפלת כטב\"ם ביון"
    },
    {
     "name": "מפרץ עדן",
     "status": "חידוש פעילות תקיפה ימית נגד ספינות המיוחסת לחות'ים"
    },
    {
     "name": "עיראק",
     "status": "פעילות כטב\"מים איראניים בדרום המדינה לצד ניסיונות ממשלתיים לפרק את מיליציית גדודי חזבאללה"
    },
    {
     "name": "הזירה הכלכלית-אנרגטית",
     "status": "מצור אמריקני על יצוא נפט, משבר אנרגיה ואינפלציה חריגה באיראן, לצד עקיפת סנקציות באמצעות זהב"
    }
   ],
   "events": [
    {
     "id": "IRAN-12171653-01",
     "title": "פגיעה בשמונה מכליות נפט במזרח התיכון",
     "summary": "איראן תקפה לפחות שמונה מכליות נפט במהלך יממה אחת במפרץ ומחוצה לו, במסגרת שיא תקיפות יומי מאז תחילת הלחימה מול ארצות הברית וישראל.",
     "axis": "איראן - ארצות הברית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T04:15:06+00:00",
     "last_update_at": "2026-12-17T16:26:54+00:00",
     "what_is_not_verified": "זהות כלל כלי השיט שנפגעו והיקף הנזקים המדויק בכל מכלית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/ryu9puzwml",
       "published_at": "2026-12-17T16:26:54+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-hits-least-eight-oil-tankers-day-sources-say",
       "published_at": "2026-12-17T15:46:30+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612174575",
       "published_at": "2026-12-17T04:15:06+00:00"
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
     "id": "IRAN-12171653-02",
     "title": "פיצוץ ועלייה באש של מכליות נפט ממזרח למצר הורמוז",
     "summary": "שתי מכליות נפט עלו באש ונפגעו ממוקשים ימיים ממזרח למצר הורמוז בעת שביצעו העברת נפט בין ספינות בנתיב לא מורשה.",
     "axis": "איראן - ארצות הברית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T10:17:40+00:00",
     "last_update_at": "2026-12-17T13:09:32+00:00",
     "what_is_not_verified": "האם המכליות הותקפו במוקשים או התפוצצו עצמאית, ומידת המעורבות של מטוסי קרב אמריקניים שלטענת איראן סיפקו חיפוי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_645385c81472156a",
       "url": "https://en.irna.ir/news/86352688/Two-tankers-explode-in-Strait-of-Hormuz-during-ship-to-ship-transfer",
       "published_at": "2026-12-17T13:09:32+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_645385c81472156a",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-oil-tankers-hit-mines-near-strait-hormuz-iran-says",
       "published_at": "2026-12-17T10:47:38+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_3baf13bbcb8d1cda",
       "url": "https://en.irna.ir/news/86352563/Tanker-catches-fire-after-hitting-naval-mine-east-of-Strait-of",
       "published_at": "2026-12-17T10:17:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12171653-03",
     "title": "הפלת כלי טיס בלתי מאויש אמריקני מדגם אם קיו אם 170",
     "summary": "מערכות לוחמה אלקטרונית של מערך ההגנה האווירית של צבא איראן יירטו והפילו כטב\"ם סיור אמריקני מדגם אם קיו אם 170 מעל מימי המפרץ.",
     "axis": "איראן - ארצות הברית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T12:02:00+00:00",
     "last_update_at": "2026-12-17T13:53:59+00:00",
     "what_is_not_verified": "אישור אמריקני להפלת כלי הטיס וגורל שברי הכטב\"ם במים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_18bf779a751ba536",
       "url": "https://en.irna.ir/news/86352691/Iran-s-Army-shoots-down-enemy-s-MQM-170-drone",
       "published_at": "2026-12-17T13:53:59+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_18bf779a751ba536",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-it-downed-us-spy-drone-strait-hormuz",
       "published_at": "2026-12-17T12:02:00+00:00"
      }
     ],
     "places": [
      {
       "name": "האי קชม, איראן",
       "lat": 26.7687,
       "lon": 55.8477
      }
     ]
    },
    {
     "id": "IRAN-12171653-04",
     "title": "חשיפת כטב\"ם תקיפה מבוסס בינה מלאכותית ואיום בתגובה מחוץ לאזור",
     "summary": "איראן הציגה גרסה של כטב\"ם התקיפה אראש 2 המצוידת בבינה מלאכותית, ודובר הצבא איים בתגובה מכרעת מעבר לגבולות המזרח התיכון אם תותקף שוב.",
     "axis": "איראן - ארצות הברית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T12:26:35+00:00",
     "last_update_at": "2026-12-17T15:42:58+00:00",
     "what_is_not_verified": "היכולת המבצעית הממשית של מערכת הבינה המלאכותית בכטב\"ם החדש",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_e78fac98d9363b89",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-retaliation-could-extend-beyond-middle-east-it-unveils-ai",
       "published_at": "2026-12-17T15:42:58+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_e78fac98d9363b89",
       "url": "https://en.irna.ir/news/86352655/Iran-s-Army-increasingly-ready-for-war-beyond-region-Spokesperson",
       "published_at": "2026-12-17T12:26:35+00:00"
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
     "id": "IRAN-12171653-05",
     "title": "הטבעת מכלית במפרץ עדן וחשד לפעילות חות'ית",
     "summary": "מכלית נפט טובעה במפרץ עדן מול חופי ג'יבוטי ושבעה בני אדם הוגדרו נעדרים, בחשד לחידוש מתקפות ימיות של החות'ים.",
     "axis": "שלוחות איראן - ארצות הברית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T16:26:54+00:00",
     "last_update_at": "2026-12-17T16:26:54+00:00",
     "what_is_not_verified": "אחריות רשמית של החות'ים לשיגור וגורל שבעת הנעדרים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/ryu9puzwml",
       "published_at": "2026-12-17T16:26:54+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12171653-06",
     "title": "הוראה על פירוק שלוש חטיבות של גדודי חזבאללה בעיראק",
     "summary": "ראש ממשלת עיראק הורה לפרק שלוש חטיבות של המיליציה הפרו-איראנית גדודי חזבאללה ולשלב את אנשיהן ביחידות אחרות תחת פיקוח המדינה.",
     "axis": "שלוחות איראן - עיראק",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-16T15:05:53+00:00",
     "last_update_at": "2026-12-16T16:53:51+00:00",
     "what_is_not_verified": "מידת ההיענות בפועל של לוחמי המיליציה למסירת הנשק והמפקדות",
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
      }
     ],
     "places": [
      {
       "name": "ג'ורף א-סח'ר, עיראק",
       "lat": 32.8682,
       "lon": 44.2159
      },
      {
       "name": "בגדאד, עיראק",
       "lat": 33.3062,
       "lon": 44.3872
      }
     ]
    },
    {
     "id": "IRAN-12171653-07",
     "title": "ייבוא עשרות טונות זהב לאיראן לעקיפת הסנקציות",
     "summary": "איראן ייבאה כ-65 טונות זהב בשווי של מעל 5.8 מיליארד דולר בניסיון להתמודד עם הסנקציות הכלכליות שהטילה עליה ארצות הברית.",
     "axis": "איראן - ארצות הברית",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T11:15:45+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T11:15:45+00:00",
     "last_update_at": "2026-12-17T11:15:45+00:00",
     "what_is_not_verified": "מדינות המקור המדויקות שמהן הועבר הזהב לאיראן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612170713",
       "published_at": "2026-12-17T11:15:45+00:00"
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
     "id": "IRAN-12171653-08",
     "title": "האשמת ארצות הברית בלוחמה פסיכולוגית בערוצי חירום ימיים",
     "summary": "איראן גינתה את כוחות צבא ארצות הברית על שימוש לרעה בערוץ הקשר הימי למצבי חירום לצורך הפעלת לחץ פסיכולוגי על צוותי ספינות איראניות.",
     "axis": "איראן - ארצות הברית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T14:23:34+00:00",
     "last_update_at": "2026-12-17T14:23:34+00:00",
     "what_is_not_verified": "תגובת צבא ארצות הברית וארגון הימאות הבינלאומי להאשמה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_28add33c86def419",
       "url": "https://en.irna.ir/news/86352743/Iran-slams-US-abuse-of-maritime-emergency-channel-IMO-s-silence",
       "published_at": "2026-12-17T14:23:34+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12171653-09",
     "title": "אישור חמאס על המשך קבלת מימון מאיראן",
     "summary": "בכיר חמאס באסם נעים אישר בריאיון כי הארגון ממשיך לקבל תמיכה כספית ישירה מאיראן.",
     "axis": "שלוחות איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T06:29:01+00:00",
     "last_update_at": "2026-12-17T06:29:01+00:00",
     "what_is_not_verified": "היקף הסכומים המועברים וצירי העברת הכספים בפועל",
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
    }
   ],
   "not_verified": [
    "טענת איראן בדבר מעורבות מטוסי קרב אמריקניים באבטחת המכליות שהתפוצצו במצר הורמוז",
    "שיוך הטבעת המכלית במפרץ עדן לתנועה החות'ית באופן ודאי",
    "הערכות ארצות הברית בנוגע לקריסה כלכלית מוחלטת באיראן ושיעור אינפלציה מדויק של מאה אחוז",
    "טענות על הצלחת מערכות לוחמה אלקטרונית איראניות ביירוט מלא של כטב\"ם הביון האמריקני"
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
      "להגיב באופן תקיף וחסר פשרות על כל פגיעה בריבונותה ובשלמותה הטריטוריאלית",
      "להרחיב את טווח הפעולה הצבאית אל מעבר לגבולות המזרח התיכון אם יותקפו שוב",
      "לסכל את המצור הימי והכלכלי האמריקני על ידי פעולות מנע ופגיעה בסחר הנפט"
     ],
     "inferred": [
      "לשבש את תנועת הנפט העולמית כדי לייצר מנוף לחץ בינלאומי ואינפלציוני על מדינות המערב",
      "להבטיח צירי מימון והישרדות כלכלית חלופיים באמצעות רכש זהב והעברות נפט לא מתועדות"
     ],
     "forecast": [
      "המשך פגיעה ממוקדת במכליות נפט במפרץ להעלאת מחירי האנרגיה העולמיים",
      "שימוש מוגבר בכטב\"מים בעלי טווח ארוך בניסיון להרתיע את כוחות ארצות הברית וישראל"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הטלת מצור נפט הדוק על איראן לצורך הפעלת לחץ כלכלי מרבי להשגת הסכם לסיום העימות",
      "שימור שיתוף הפעולה הביטחוני והאינטרסים המשותפים עם ישראל"
     ],
     "inferred": [
      "הבאת המשטר בטהראן לסף שבירה כלכלית שתאלץ אותו לקבל את תנאי המשא ומתן",
      "בלימת הברחות הנפט האיראניות וסגירת נתיבי עקיפת הסנקציות הבינלאומיות"
     ],
     "forecast": [
      "הידוק פעילות הסיור והאכיפה הימית של הצי האמריקני במפרץ ובמצרי הורמוז",
      "החרפת הלחץ הדיפלומטי לקידום הסכמי נורמליזציה במזרח התיכון כמענה לציר האיראני"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "תיאום מדיני וביטחוני רצוף עם הממשל האמריקני בסוגיית העימות עם איראן",
      "שיקום מוכנות הצבא והיערכות להתלקחות מחודשת בעימות הישיר מול טהראן"
     ],
     "inferred": [
      "שימור הלחץ הצבאי האמריקני על טהראן כדי למנוע את שיקום מערכיה הצבאיים",
      "פגיעה בציר התמיכה הכספית והחימוש שמעבירה איראן לשלוחותיה באזור"
     ],
     "forecast": [
      "המשך שילוב פעולות מנע ומודיעין מול התבססות שלוחות איראן באזור",
      "העמקת התיאום האסטרטגי במפגשי הנהגה לקראת אפשרות של התרחבות העימות הכולל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iran-hits-least-eight-oil-tankers-day-sources-say",
     "accessed_at": "2026-12-17T16:53:51+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/iraq-moves-to-dissolve-powerful-iran-backed-kataib-hezbollah-militia/",
     "accessed_at": "2026-12-17T16:53:51+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612170713",
     "accessed_at": "2026-12-17T16:53:51+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86352743/Iran-slams-US-abuse-of-maritime-emergency-channel-IMO-s-silence",
     "accessed_at": "2026-12-17T16:53:51+00:00"
    },
    {
     "source_id": "src_lwj",
     "url": "https://www.longwarjournal.org/archives/2026/12/iraq-moves-to-dissolve-powerful-iran-backed-kataib-hezbollah-militia.php",
     "accessed_at": "2026-12-17T16:53:51+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-retaliation-could-extend-beyond-middle-east-it-unveils-ai",
     "accessed_at": "2026-12-17T16:53:51+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135401",
     "accessed_at": "2026-12-17T16:53:51+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/ryu9puzwml",
     "accessed_at": "2026-12-17T16:53:51+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-17T00:40:45+00:00",
  "changes": {
   "IRAN-12171653-01": {
    "kind": "possible",
    "prev": "תקיפת כטב\"מים על שתי מכליות נפט בנמל בצרה",
    "score": 0.467
   },
   "IRAN-12171653-02": {
    "kind": "up",
    "from": "initial",
    "to": "verified",
    "prev": "פגיעה במכלית נפט וטביעתה באזור מצר הורמוז ומפרץ עדן",
    "score": 0.65
   },
   "IRAN-12171653-03": {
    "kind": "new"
   },
   "IRAN-12171653-04": {
    "kind": "new"
   },
   "IRAN-12171653-05": {
    "kind": "new"
   },
   "IRAN-12171653-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הוראה לפירוק שלוש חטיבות של גדודי חזבאללה בעיראק",
    "score": 1.0
   },
   "IRAN-12171653-07": {
    "kind": "new"
   },
   "IRAN-12171653-08": {
    "kind": "possible",
    "prev": "שר האוצר של ארצות הברית הכריז על אפס יבוא נפט סיני מאיראן עקב הסגר הימי",
    "score": 0.467
   },
   "IRAN-12171653-09": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "בכיר חמאס הצהיר על המשך קבלת מימון מאיראן",
    "score": 0.65
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-17T1656__ukraine-202612171656.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-17T16:56:11+00:00",
   "window": {
    "from": "2026-12-16T16:56:11+00:00",
    "to": "2026-12-17T16:56:11+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612171656"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת במקביל לחילופי מהלומות בעורף, כאשר כוחות אוקראינה תוקפים מטרות תעשייתיות בעומק רוסיה ורוסיה פוגעת במתקני אנרגיה ואתרים אזרחיים. במקביל למאמצים טקטיים בחזיתות השונות והכחשות של הישגים קרקעיים, התבצעה עסקת חילופי שבויים רחבת היקף בתיווך אמריקאי בגבול בלארוס. במקביל, המערב והאיחוד האירופי מגבירים את הסיוע הכלכלי והסנקציות הדיפלומטיות, בעוד במוסקבה בוחנים את תגובת דעת הקהל להחרפת הרטוריקה הצבאית.",
   "fronts": [
    {
     "name": "חזית הוליאיפולה",
     "status": "חילוקי גרסאות לגבי שליטה בשטח; אוקראינה הציגה נוכחות בטרסיאנקה והזמה טענות רוסיות לכיבוש הכפר."
    },
    {
     "name": "חזית חרקוב",
     "status": "רוסיה מדווחת על הדיפת מתקפות נגד ופגיעה ביחידות אוקראיניות, לצד תקיפת מתקני הפקת גז באזור."
    },
    {
     "name": "גזרת הגבול במחוז סומי",
     "status": "פעילות ביטחונית של כוחות רוסיים להרחבת אזור החיץ לצד דיווחים אוקראיניים על פגיעת טילים."
    },
    {
     "name": "העורף והתשתיות הרוסיות",
     "status": "תקיפות כטב\"מים וטילים אוקראיניות נגד מתקני ייצור צבאיים ומטרות עירוניות בריאזאן ובמחוז לנינגרד."
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12171656-01",
     "title": "עסקת חילופי שבויים גדולה בגבול בלארוס בנוכחות שליחים אמריקאים",
     "summary": "רוסיה ואוקראינה ביצעו חילופי שבויים שבהם שוחררו 502 שבויים מכל צד בעיירה נובאיה גוטה, כחלק מעסקה תלת-שלבית רחבה יותר, בנוכחות השליחים האמריקאים ויטקוף וקושנר.",
     "axis": "משא ומתן ושבויים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T00:33:57+00:00",
     "last_update_at": "2026-12-17T00:33:57+00:00",
     "what_is_not_verified": "לא מאומת האם כל 3,400 השבויים המתוכננים אכן ישוחררו עד סוף החודש.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/17/ukraine-war-briefing-us-envoys-witkoff-and-kushner-travel-to-belarus-to-witness-prisoner-exchange",
       "published_at": "2026-12-17T00:33:57+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12171656-02",
     "title": "פגיעה רוסית במוזיאון ימי בזפוריז'יה והשמדת ספינות מלחמה עתיקות",
     "summary": "מתקפת כטב\"מים רוסית פגעה במוזיאון הימי צ'איקה באי חורטיצה והובילה להשמדת שלוש ספינות מלחמה ייחודיות מן המאה ה-18 שנמשו בעבר מנהר הדנייפרו.",
     "axis": "תקיפות בעורף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T07:00:07+00:00",
     "last_update_at": "2026-12-17T16:37:18+00:00",
     "what_is_not_verified": "לא מאומת היקף הנזק המדויק ליתר המוצגים במוזיאון מעבר לשלוש הספינות שנשרפו לחלוטין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/17/a-russian-strike-on-a-museum-in-ukraine-destroyed-three-unique-18th-century-warships-among-the-country-s-most-valuable-historical-artifacts",
       "published_at": "2026-12-17T16:37:18+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/17/russian-attack-on-ukrainian-museum-destroys-three-priceless-18th-century-warships",
       "published_at": "2026-12-17T07:00:07+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      },
      {
       "name": "חורטיצה, אוקראינה",
       "lat": 47.8442,
       "lon": 35.0148
      }
     ]
    },
    {
     "id": "UKRAINE-12171656-03",
     "title": "השבתת מפעל מורוזוב ברוסיה בעקבות פגיעה אוקראינית",
     "summary": "לפי המטה הכללי של צבא אוקראינה, מפעל מורוזוב במחוז לנינגרד ברוסיה השבית לחלוטין את פעילותו לארבעה חודשים עקב תקיפה אוקראינית, מה שפוגע בייצור טילי איסקנדר ויארס.",
     "axis": "תקיפות בעומק רוסיה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T15:41:00+00:00",
     "last_update_at": "2026-12-17T15:59:00+00:00",
     "what_is_not_verified": "מידת הנזק הממשית והיקף הפגיעה בייצור הטילים נסמכים על טענת הצבא האוקראיני בלבד ללא אישור רוסי רשמי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4196419-russian-plant-producing-warheads-for-iskander-missiles-completely-halts-operations-general-staff.html",
       "published_at": "2026-12-17T15:59:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068235/",
       "published_at": "2026-12-17T15:41:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12171656-04",
     "title": "השעיית פעילות במתקן הפקת גז במחוז חרקוב בעקבות תקיפה רוסית",
     "summary": "חברת נפטוגז הודיעה על השעיית הפעילות במתקן להפקת גז במחוז חרקוב לאחר תקיפה רוסית שגרמה לשרפה שכוחות החירום פעלו לכבותה.",
     "axis": "פגיעה בתשתיות אנרגיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T14:54:56+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T14:54:56+00:00",
     "last_update_at": "2026-12-17T14:54:56+00:00",
     "what_is_not_verified": "לא פורסם המיקום המדויק של המתקן במחוז חרקוב ומהו היקף הנזק הכלכלי לתפוקה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-strike-forces-naftogaz-to-suspend-operations-at-gas-production-facility-in-kharkiv-oblast/",
       "published_at": "2026-12-17T14:54:56+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12171656-05",
     "title": "הפרכת טענת כיבוש הכפר טרסיאנקה בחזית הוליאיפולה",
     "summary": "מפקדי כוחות מוטסים אוקראינים ביקרו בכפר טרסיאנקה והציגו בו דגל אוקראינה, במטרה להזים את טענת ראש המטה הכללי הרוסי כי המקום נכבש בידי כוחותיו.",
     "axis": "חזית הוליאיפולה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T14:07:00+00:00",
     "last_update_at": "2026-12-17T14:07:00+00:00",
     "what_is_not_verified": "לא נמסר תיארוך מדויק של מועד הטענה הרוסית המקורית על הכיבוש.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068215/",
       "published_at": "2026-12-17T14:07:00+00:00"
      }
     ],
     "places": [
      {
       "name": "טרסיאנקה, אוקראינה",
       "lat": 48.085,
       "lon": 35.5891
      }
     ]
    },
    {
     "id": "UKRAINE-12171656-06",
     "title": "סקר בקרב אזרחי רוסיה בנוגע לשימוש בנשק גרעיני",
     "summary": "סוכנות הסקרים הממלכתית ברוסיה החלה לכלול שאלות על לגיטימיות השימוש בנשק גרעיני באוקראינה, במטרה לסייע לקרמלין לעצב את מסריו לציבור.",
     "axis": "מדיניות וגרעין",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T15:35:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T15:35:00+00:00",
     "last_update_at": "2026-12-17T15:57:00+00:00",
     "what_is_not_verified": "תוצאות הסקר לא פורסמו באופן רשמי, ודובר הקרמלין הכחיש ידיעה על הנושא.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068228/",
       "published_at": "2026-12-17T15:57:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4196414-kremlin-orders-poll-on-russians-attitudes-toward-use-of-nuclear-weapons-in-ukraine-bloomberg.html",
       "published_at": "2026-12-17T15:35:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12171656-07",
     "title": "העברת סיוע כספי ואישור חבילת סנקציות חדשה מצד האיחוד האירופי",
     "summary": "האיחוד האירופי העביר לאוקראינה 3 מיליארד אירו לרכש אמצעי לחימה, ואישר רשמית את חבילת הסנקציות ה-22 נגד רוסיה הכוללת מגבלות על 115 גופים ואישים ואיסור השתתפות ספורטאים.",
     "axis": "סיוע בינלאומי וסנקציות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T14:54:44+00:00",
     "last_update_at": "2026-12-17T16:32:28+00:00",
     "what_is_not_verified": "רשימת כל 115 הישויות והאישים שנוספו לסנקציות לא פורטה במלואה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2237311",
       "published_at": "2026-12-17T16:32:28+00:00"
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
     "id": "UKRAINE-12171656-08",
     "title": "הארכת הסכם תובלת המשאות היבשתית בין אוקראינה לאיחוד האירופי",
     "summary": "אוקראינה והאיחוד האירופי חתמו בבריסל על הארכת הסכם תובלת המשאות בכבישים בשנתיים נוספות, עד מרץ 2029, על רקע השיבושים והחסימות בים השחור.",
     "axis": "כלכלה ותחבורה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T15:01:00+00:00",
     "last_update_at": "2026-12-17T16:02:16+00:00",
     "what_is_not_verified": "היקף ההשפעה המדויק על עמידת הכלכלה האוקראינית לאורך זמן אינו מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-eu-trucking-agreement-renewed-for-two-years-as-black-sea-remains-blocked/",
       "published_at": "2026-12-17T16:02:16+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-economy/4196391-ukraine-eu-extend-road-transport-agreement-until-march-2029.html",
       "published_at": "2026-12-17T15:01:00+00:00"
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
     "id": "UKRAINE-12171656-09",
     "title": "אסטוניה אסרה על אזרחי רוסיה ובלארוס לרכוש נדל\"ן",
     "summary": "ממשלת אסטוניה אישרה צווים האוסרים על אזרחי רוסיה ובלארוס ללא מעמד תושבות קבע לרכוש מקרקעין במדינה, במטרה לסכל פעולות ריגול וחבלה.",
     "axis": "סנקציות וביטחון אזורי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T15:22:00+00:00",
     "last_update_at": "2026-12-17T16:43:42+00:00",
     "what_is_not_verified": "אין אימות לגבי מספר העסקאות שסוכלו בפועל בעקבות המהלך.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/estonia-restricts-property-purchases-by-russians-belarusians-to-counter-hybrid-operations/",
       "published_at": "2026-12-17T16:43:42+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068229/",
       "published_at": "2026-12-17T15:22:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12171656-10",
     "title": "התקפה אוקראינית בעיר ריאזאן ברוסיה",
     "summary": "דווח על מתקפה אוקראינית שבוצעה נגד מטרות בעיר ריאזאן שבשטח רוסיה.",
     "axis": "תקיפות בעומק רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T04:01:49+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T04:01:49+00:00",
     "last_update_at": "2026-12-17T04:01:49+00:00",
     "what_is_not_verified": "מהות היעדים שהותקפו, סוג אמצעי הלחימה והיקף הנזק או הנפגעים אינם מפורטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50519",
       "published_at": "2026-12-17T04:01:49+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאזאן, רוסיה",
       "lat": 54.6296,
       "lon": 39.7425
      }
     ]
    },
    {
     "id": "UKRAINE-12171656-11",
     "title": "דיווח אוקראיני על שרידי טיל שהכילו חומרים גרעיניים במחוז סומי",
     "summary": "נציג אוקראינה באו\"ם מסר כי בשברי טיל רוסי שנמצאו במחוז סומי זוהו שרידים של אורניום-238 ואורניום-235.",
     "axis": "תקיפות בעורף",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T18:42:19+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T18:42:19+00:00",
     "last_update_at": "2026-12-16T18:42:19+00:00",
     "what_is_not_verified": "אין אימות עצמאי או בדיקה בינלאומית המאשרת נוכחות חומרים גרעיניים בנפל הטיל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50513",
       "published_at": "2026-12-16T18:42:19+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת רוסיה על כיבוש הכפר טרסיאנקה בחזית הוליאיפולה.",
    "הטענה האוקראינית כי השבתת מפעל מורוזוב תמנע ייצור של 250 טילי איסקנדר וכלל טילי יארס.",
    "דיווח נציג אוקראינה באו\"ם על הימצאות אורניום בנפל הטיל במחוז סומי.",
    "טענת משרד ההגנה הרוסי בדבר השמדת יחידת שקוואל האוקראינית באזור חרקוב.",
    "הטענה הרוסית על 31 תקיפות אוקראיניות סביב תחנת הכוח הגרעינית בזפוריז'יה ואנרגודר בחודש החולף.",
    "הדיווחים על הכנות אוקראיניות למתקפת נגד בקונסטנטינובקה.",
    "החששות האירופיים בדבר כוונה רוסית לתקוף מדינת נאט\"ו בתוך שבועות ספורים."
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
      "שחרור כל השבויים המוחזקים בידי רוסיה.",
      "חיזוק ההגנה האווירית והרחבת התרומות לתוכנית החימוש PURL.",
      "המשך פתיחת פרקי המשא ומתן להצטרפות לאיחוד האירופי."
     ],
     "inferred": [
      "פגיעה בשרשרת הייצור של הטילים הבליסטיים ברוסיה כדי לצמצם תקיפות עתידיות על ערים.",
      "הבטחת נתיבי מסחר יבשתיים אל מול המצור והמגבלות על נמלי הים השחור."
     ],
     "forecast": [
      "אוקראינה תמשיך להסתמך על תובלה יבשתית לאירופה ולהעמיק את תקיפות העומק נגד תעשיית הביטחון הרוסית."
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "הפסקת אש בחגי השנה החדשה בים השחור רק בתנאי שאוקראינה תימנע לחלוטין מתקיפות.",
      "הרחבת אזור הביטחון לאורך הגבול במחוזות חרקוב וסומי."
     ],
     "inferred": [
      "הרתעת מדינות המערב מהרחבת הסיוע הצבאי באמצעות איומים גרעיניים ורטוריקה תקיפה.",
      "הסבת תשתיות ושיקום קווי ייצור צבאיים שהושבתו כתוצאה מתקיפות אוקראיניות."
     ],
     "forecast": [
      "רוסיה תמשיך לתקוף תשתיות אנרגיה אוקראיניות כדי להפעיל לחץ כלכלי ואזרחי לקראת עונת החורף."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/live/2026/dec/17/ukraine-zelenskyy-brussels-europe-russia-eu-serbia-latest-news-updates",
     "accessed_at": "2026-12-17T16:56:11+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/estonia-restricts-property-purchases-by-russians-belarusians-to-counter-hybrid-operations/",
     "accessed_at": "2026-12-17T16:56:11+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/feature/2026/12/17/a-russian-strike-on-a-museum-in-ukraine-destroyed-three-unique-18th-century-warships-among-the-country-s-most-valuable-historical-artifacts",
     "accessed_at": "2026-12-17T16:56:11+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/17/8068229/",
     "accessed_at": "2026-12-17T16:56:11+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2237311",
     "accessed_at": "2026-12-17T16:56:11+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50513",
     "accessed_at": "2026-12-17T16:56:11+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-economy/4196391-ukraine-eu-extend-road-transport-agreement-until-march-2029.html",
     "accessed_at": "2026-12-17T16:56:11+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-17T00:44:09+00:00",
  "changes": {
   "UKRAINE-12171656-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "עסקת חילופי שבויי מלחמה רחבת היקף בין רוסיה לאוקראינה בגבול בלארוס",
    "score": 0.65
   },
   "UKRAINE-12171656-02": {
    "kind": "new"
   },
   "UKRAINE-12171656-03": {
    "kind": "new"
   },
   "UKRAINE-12171656-04": {
    "kind": "new"
   },
   "UKRAINE-12171656-05": {
    "kind": "new"
   },
   "UKRAINE-12171656-06": {
    "kind": "new"
   },
   "UKRAINE-12171656-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דחיית סיוע כספי של האיחוד האירופי וקידום חבילת סנקציות חדשה נגד רוסיה",
    "score": 1.0
   },
   "UKRAINE-12171656-08": {
    "kind": "new"
   },
   "UKRAINE-12171656-09": {
    "kind": "new"
   },
   "UKRAINE-12171656-10": {
    "kind": "new"
   },
   "UKRAINE-12171656-11": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "פגיעות ותקיפות כטב\"מים וטילים במחוזות סומי, קירובוהראד וזפוריז'יה",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-17T1701__north-202612171701.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-17T17:01:08+00:00",
   "window": {
    "from": "2026-12-16T17:01:08+00:00",
    "to": "2026-12-17T17:01:08+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612171701"
   },
   "summary": "הגזרה הצפונית מתאפיינת במתיחות צבאית ופוליטית חריפה מול סוריה ולבנון. בגבול סוריה נרשמה תקרית חמורה של פגיעת פגז צה\"ל במוצב אונדו\"ף שגרמה למותם של ארבעה פקחים נפאלים, גררה גינויים בינלאומיים והובילה לעצירת ירי ארטילרי בפיקוד הצפון. בתוך לבנון מחריף העימות הפנימי בין ממשלת לבנון לחזבאללה סביב החזקת הנשק ומעצר פעילים, במקביל לפעילות צבאית והנדסית של צה\"ל לאורך הגבול ובתוך שטח דרום לבנון.",
   "fronts": [
    {
     "name": "דרום סוריה ורמת הגולן",
     "status": "מתיחות גבוהה בעקבות הרג פקחי או\"ם מירי שגוי של צה\"ל ועצירת הארטילריה בגזרה"
    },
    {
     "name": "דרום לבנון וגבול ישראל-לבנון",
     "status": "פעילות צבאית והנדסית ישראלית מתמשכת, כולל תרגילים בשטח לבנון והטיית מקורות מים"
    },
    {
     "name": "פנים לבנון (ביירות והבקאע)",
     "status": "הסלמת מחאות ולחץ פוליטי של חזבאללה נגד הממשלה והצבא המקומי"
    },
    {
     "name": "הזירה הפוליטית בדמשק",
     "status": "התייצבות שלטונית תחת אחמד א-שראע לצד מאמצי לגיטימציה דיפלומטית מול אירופה"
    }
   ],
   "events": [
    {
     "id": "NORTH-12171701-01",
     "title": "פגיעת פגז ארטילריה של צה\"ל במוצב או\"ם בדרום סוריה ומותם של ארבעה פקחים",
     "summary": "סוללת תותחנים במילואים מחטיבה שמונה מאות ועשר ירתה פגז שסטה ממטרתו ופגע במתקן כוח האו\"ם במרחב החיץ בדרום סוריה, וכתוצאה מכך נהרגו ארבעה חיילים נפאלים ונפצעו נוספים. בעקבות האירוע הרמטכ\"ל מינה ועדת חקירה ומפקד פיקוד הצפון הורה על עצירת ירי תותחים ומרגמות בגזרה.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-16T18:07:29+00:00",
     "last_update_at": "2026-12-17T16:35:17+00:00",
     "what_is_not_verified": "נסיבות הסטייה המדויקות של הפגז נתונות בחקירה וטרם פורסמו במלואן, וכן טענת שר החוץ הסורי כי ישראל מנעה הגשת טיפול לפצועים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.newarab.com/news/syria-says-israel-threatens-regional-stability-after-un-attacks",
       "published_at": "2026-12-17T16:35:17+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.al-monitor.com/originals/2026/12/un-chief-strongly-condemns-killing-peacekeepers-syria",
       "published_at": "2026-12-17T16:30:23+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.aa.com.tr/en/world/un-security-council-extends-undof-mandate-for-6-months-after-peacekeepers-killed-in-golan/4162981",
       "published_at": "2026-12-17T15:42:35+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.aa.com.tr/en/middle-east/syria-alongside-75-countries-extends-condolences-over-killing-of-un-peacekeepers-by-israeli-fire/4162948",
       "published_at": "2026-12-17T15:07:42+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://english.almanar.com.lb/article/164117/",
       "published_at": "2026-12-17T14:04:52+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.ynet.co.il/news/article/rjxxtewz7x",
       "published_at": "2026-12-17T10:54:59+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.walla.co.il/news/military/383966434",
       "published_at": "2026-12-17T07:00:57+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.bbc.co.uk/news/articles/c6j9mkke711no?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-17T04:43:02+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.dailysabah.com/politics/diplomacy/turkiye-condemns-israels-unlawful-attack-on-un-post-in-syria",
       "published_at": "2026-12-16T21:29:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://www.theguardian.com/world/2026/dec/16/israel-kills-two-un-peacekeepers-southern-syria",
       "published_at": "2026-12-16T20:19:39+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://t.me/abualiexpress/135385",
       "published_at": "2026-12-16T18:11:20+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "fh_b3f82d9acdbe70e3",
       "url": "https://t.me/idf_telegram/25849",
       "published_at": "2026-12-16T18:07:29+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12171701-02",
     "title": "הארכת מנדט כוח האו\"ם אונדו\"ף בגולן בשישה חודשים",
     "summary": "מועצת הביטחון של האו\"ם הצביעה בעד הארכת מנדט כוח אלמראקבים הפועל באזור החיץ בין ישראל לסוריה בשישה חודשים נוספים.",
     "axis": "ישראל - סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T15:42:35+00:00",
     "last_update_at": "2026-12-17T16:30:23+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/un-chief-strongly-condemns-killing-peacekeepers-syria",
       "published_at": "2026-12-17T16:30:23+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/world/un-security-council-extends-undof-mandate-for-6-months-after-peacekeepers-killed-in-golan/4162981",
       "published_at": "2026-12-17T15:42:35+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12171701-03",
     "title": "הטיית מי נחל עיון מדרום לבנון לשטח ישראל",
     "summary": "צה\"ל ביצע עבודות הנדסיות ופתח תעלת מים בסמוך למטולה שהובילה כמויות מים מדרום לבנון לתוך שמורת נחל עיון בישראל, לאחר שסוללת עפר שהוקמה בקיץ חסמה את הזרימה הטבעית.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T16:12:23+00:00",
     "last_update_at": "2026-12-17T16:12:23+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-army-diverts-water-southern-lebanon-israel",
       "published_at": "2026-12-17T16:12:23+00:00"
      }
     ],
     "places": [
      {
       "name": "מטולה, ישראל",
       "lat": 33.28,
       "lon": 35.5779
      },
      {
       "name": "מרג' עיון, לבנון",
       "lat": 33.3593,
       "lon": 35.5902
      }
     ]
    },
    {
     "id": "NORTH-12171701-04",
     "title": "תרגיל אוגדתי של צה\"ל בתוך שטח דרום לבנון",
     "summary": "צה\"ל קיים תרגיל אוגדתי ראשון מסוגו בתוך שטח לבנון שכלל הפעלה של מערכת תל חי ושימוש ברחפנים מדמים.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T12:29:37+00:00",
     "last_update_at": "2026-12-17T12:29:37+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25853",
       "published_at": "2026-12-17T12:29:37+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון, לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-12171701-05",
     "title": "הגשת כתבי אישום בישראל על רשת הברחת אמצעי לחימה וסמים מסוריה",
     "summary": "הוגשו ארבעה כתבי אישום נגד שמונה תושבים מצפון ישראל בגין רכישה והברחה של אמצעי לחימה, תחמושת וסמים משטח סוריה תמורת מאות אלפי שקלים.",
     "axis": "ישראל - סוריה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T12:24:06+00:00",
     "last_update_at": "2026-12-17T12:24:06+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/crime/article/22087856",
       "published_at": "2026-12-17T12:24:06+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12171701-06",
     "title": "הסלמת מחאות חזבאללה וקריאה לעצרת המונים בביירות",
     "summary": "סיעת הנאמנות להתנגדות וחזבאללה קראו להשתתפות רחבה בהפגנה מרכזית בכיכר ריאד א-סולח בביירות ביום ראשון שבה צפוי לנאום נעים קאסם, על רקע מעצר פעילי הארגון עקב פרשת משאית חומרי הנפץ בדהר אל-בידר וחסימת אתר הפסולת של הבירה בידי אנשי הארגון.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-17T08:08:54+00:00",
     "last_update_at": "2026-12-17T16:57:05+00:00",
     "what_is_not_verified": "דיווחים אמריקאיים המצוטטים במחקר על כוונה לפעולה גדולה או איומים על אנשי צבא",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_8f233a5d3e4e551f",
       "url": "https://english.almanar.com.lb/article/164137/",
       "published_at": "2026-12-17T16:57:05+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "fh_8f233a5d3e4e551f",
       "url": "https://israel-alma.org/iraq-and-lebanon-confront-the-militias-and-hezbollah-genuine-disarmament-or-merely-crisis-management/",
       "published_at": "2026-12-17T11:56:04+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_8f233a5d3e4e551f",
       "url": "https://english.almanar.com.lb/article/164062/",
       "published_at": "2026-12-17T11:10:18+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_8f233a5d3e4e551f",
       "url": "https://t.me/abualiexpress/135411",
       "published_at": "2026-12-17T08:15:01+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "fh_8f233a5d3e4e551f",
       "url": "https://israel-alma.org/between-political-pressure-and-armed-confrontation-hezbollahs-strategy-in-lebanons-internal-crisis-and-the-potential-escalation-ladder/",
       "published_at": "2026-12-17T08:08:54+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "דהר אל-בידר, לבנון",
       "lat": 33.8103,
       "lon": 35.7619
      }
     ]
    },
    {
     "id": "NORTH-12171701-07",
     "title": "ביקור שרי החוץ והפנים של אוסטריה בדמשק וחתימת הסכם תעופה",
     "summary": "נשיא סוריה אחמד א-שראע קיים פגישה בדמשק עם שרי החוץ והפנים של אוסטריה, ונחתם הסכם תעופה בין המדינות לחידוש טיסות ישירות בין דמשק לווינה.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-17T15:55:07+00:00",
     "last_update_at": "2026-12-17T16:35:17+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syrian-president-receives-austrian-foreign-interior-ministers-in-damascus/4162995",
       "published_at": "2026-12-17T15:55:07+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syria-says-israel-threatens-regional-stability-after-un-attacks",
       "published_at": "2026-12-17T16:35:17+00:00"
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
    "טענת שר החוץ הסורי כי ישראל מנעה הגשת טיפול רפואי לפצועי כוח האו\"ם",
    "דיווחים על התרעות מודיעיניות אמריקאיות לפיהן חזבאללה מתכנן מבצע גדול בימים הקרובים",
    "טענות על איומים ישירים מצד חזבאללה על אנשי צבא לבנון ובני משפחותיהם"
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
      "תחקור מעמיק של התקרית שבה נהרגו פקחי האו\"ם והפקת לקחים מבצעיים",
      "שיקום מעמדה הבינלאומי של ישראל תחת ראש הממשלה גדי איזנקוט"
     ],
     "inferred": [
      "שימור חופש הפעולה הצבאי והשליטה ההנדסית בקו המגע בגבול לבנון וסוריה",
      "מניעת התבססות איומים וסיכול הברחות אמצעי לחימה דרך הגבול הסורי"
     ],
     "forecast": [
      "המשך הגבלות זמניות על ירי ארטילרי באזור החיץ בסוריה עד לסיום ועדת החקירה",
      "שימור נוכחות צבאית ופעילות אימונים בשטח דרום לבנון"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "המשך דבקות באופציית ההתנגדות ודחיית כל כוח זר מחוץ להחלטה 1701",
      "הפלת החלטת הממשלה הלבנונית ממרץ 2026 המפלילה את פעילות ההתנגדות ושחרור העצורים"
     ],
     "inferred": [
      "הפעלת לחץ אזרחי ורחוב בביירות ללא גלישה למלחמת אזרחים כוללת מול צבא לבנון",
      "מניעת פירוק התשתיות הצבאיות והנשק שברשות הארגון"
     ],
     "forecast": [
      "המשך הפגנות המונים וחסימות צירים בלבנון תוך הימנעות מעימות יזום רחב היקף עם צה\"ל"
     ]
    },
    {
     "actor": "הממשל הסורי (משטר אחמד א-שראע)",
     "declared": [
      "גינוי התקיפות הישראליות בדרום המדינה כפגיעה בריבונות וביציבות האזורית",
      "תמיכה מלאה בכוח אונדו\"ף ויישום הסכם הפרדת הכוחות משנת 1974"
     ],
     "inferred": [
      "חיזוק המשילות המרכזית ואינטגרציה של כוחות מורדים לשעבר תחת השלטון בדמשק",
      "שבירת הבידוד המדיני וגיוס תמיכה והסכמים ממדינות אירופיות"
     ],
     "forecast": [
      "המשך מינוף תקרית האו\"ם בזירה הדיפלומטית נגד נוכחות ישראל בדרום סוריה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/between-political-pressure-and-armed-confrontation-hezbollahs-strategy-in-lebanons-internal-crisis-and-the-potential-escalation-ladder/",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/164062/",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/un-chief-strongly-condemns-killing-peacekeepers-syria",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/syrian-president-receives-austrian-foreign-interior-ministers-in-damascus/4162995",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/c6j9mkke711no?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/diplomacy/turkiye-condemns-israels-unlawful-attack-on-un-post-in-syria",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/16/israel-kills-two-un-peacekeepers-southern-syria",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/crime/article/22087856",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-says-israel-threatens-regional-stability-after-un-attacks",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135411",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25853",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966434",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rjxxtewz7x",
     "accessed_at": "2026-12-17T17:01:08+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-17T00:51:39+00:00",
  "changes": {
   "NORTH-12171701-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "גינויים בינלאומיים של סוריה, טורקיה ונפאל נגד ישראל",
    "score": 1.0
   },
   "NORTH-12171701-02": {
    "kind": "possible",
    "prev": "ירי ארטילרי של צה\"ל פגע בעמדת כוח האו\"ם בדרום סוריה",
    "score": 0.467
   },
   "NORTH-12171701-03": {
    "kind": "new"
   },
   "NORTH-12171701-04": {
    "kind": "up",
    "from": "initial",
    "to": "verified",
    "prev": "פעילות צבאית של צה\"ל בדרום לבנון ופגיעה בחקלאות המקומית",
    "score": 0.65
   },
   "NORTH-12171701-05": {
    "kind": "new"
   },
   "NORTH-12171701-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "התנגדות חזבאללה ליוזמת הריבונות בלבנון ומחאות בביירות",
    "score": 1.0
   },
   "NORTH-12171701-07": {
    "kind": "new"
   }
  }
 }
};

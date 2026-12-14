/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-14T1102__yemen-202612141102.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-14T11:02:15+00:00",
   "window": {
    "from": "2026-12-13T11:02:15+00:00",
    "to": "2026-12-14T11:02:15+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612141102"
   },
   "summary": "הלחימה בתימן ובחזית מול סעודיה חוותה הסלמה חריפה הכוללת פגיעות ישירות של טילים חות'יים בסמלי שלטון ומסחר בריאד ותקיפות אוויריות נרחבות של הקואליציה הסעודית בצנעא, בצעדה ובתעז. בתוך שטח תימן מתנהלים קרבות עזים במוקדי חיכוך עיקריים, במיוחד סביב המצור וההפגזות בעיר תעז ושיגור טילים לעבר מארב. במקביל למערכה הצבאית הקרקעית והאווירית, האיום המתמשך של החות'ים משבש את חיי השגרה והאירועים הבינלאומיים של ההנהגה הסעודית.",
   "fronts": [
    {
     "name": "חזית סעודיה - תימן",
     "status": "הסלמה חריפה הכוללת פגיעות טילים בריאד ותקיפות אוויריות של הקואליציה בעומק תימן"
    },
    {
     "name": "חזית תעז",
     "status": "קרבות עזים, הפגזות הדדיות, פגיעה במתקנים אזרחיים ומבצע צבאי יזום של כוחות הממשלה"
    },
    {
     "name": "חזית מארב",
     "status": "ירי טילים בליסטיים של החות'ים ופעילות סיכול של כוחות הממשלה"
    },
    {
     "name": "חזית צעדה וצנעא",
     "status": "תקיפות אוויריות כבדות של מטוסי הקואליציה נגד מטרות חות'יות ומתקני כליאה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12141102-01",
     "title": "פגיעות טילים של החות'ים בגורדי שחקים ואיומי טילים בריאד",
     "summary": "החות'ים פגעו במגדל הממלכה בריאד וגרמו לפציעת 13 בני אדם, לאחר פגיעה מוקדמת יותר במגדל אל-פייסליה, לצד הפעלת אזעקות טילים בעיר במהלך אירועי תרבות.",
     "axis": "סעודיה - תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T15:47:18+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T15:47:18+00:00",
     "last_update_at": "2026-12-13T15:47:18+00:00",
     "what_is_not_verified": "סוג הטילים המדויק ומלוא היקף הנזק במבנים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/commentisfree/2026/dec/13/houthi-strikes-saudi-arabia-grand-plans-future-jeopardy",
       "published_at": "2026-12-13T15:47:18+00:00"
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
     "id": "YEMEN-12141102-02",
     "title": "תקיפה אווירית סעודית על מתקן מעצר במחוז צעדה",
     "summary": "התקפה אווירית של הקואליציה בהובלת סעודיה פגעה במתקן כליאה המנוהל בידי החות'ים במחוז צעדה, גרמה למותם של לפחות 57 בני אדם, תוך שימוש לכאורה בחימוש מונחה מתוצרת בריטית.",
     "axis": "צפון תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T05:00:25+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T05:00:25+00:00",
     "last_update_at": "2026-12-14T05:00:25+00:00",
     "what_is_not_verified": "האימות המוחלט לגבי מקור החימוש הספציפי והרכב ההרוגים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/14/uk-made-munition-apparently-used-in-deadly-saudi-airstrike-on-yemen",
       "published_at": "2026-12-14T05:00:25+00:00"
      }
     ],
     "places": [
      {
       "name": "צעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    },
    {
     "id": "YEMEN-12141102-03",
     "title": "שיגור טילים בליסטיים לעבר העיר מארב",
     "summary": "כוחות החות'ים שיגרו טילים בליסטיים שפגעו בעיר מארב, במקביל לפעילות צבאית נרחבת באזור.",
     "axis": "מארב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T23:53:11+00:00",
     "last_update_at": "2026-12-14T03:08:53+00:00",
     "what_is_not_verified": "המספר המדויק של הטילים (ארבעה או שישה לפי דיווחים שונים) ומידת הפגיעה בנפש",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157694",
       "published_at": "2026-12-14T03:08:53+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/four-houthi-ballistic-missiles-target-yemens-marib-city",
       "published_at": "2026-12-13T23:53:11+00:00"
      }
     ],
     "places": [
      {
       "name": "מארב, תימן",
       "lat": 15.4579,
       "lon": 45.323
      }
     ]
    },
    {
     "id": "YEMEN-12141102-04",
     "title": "הסלמת הלחימה והפגזות בעיר תעז",
     "summary": "הפגזות וירי צלפים מצד החות'ים פגעו בשכונות מגורים ובבית החולים אל-ת'וורה בעיר תעז, גרמו למות שני ילדים ולפציעת אזרחים נוספים, לצד החמרת המצור על העיר.",
     "axis": "תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T17:30:13+00:00",
     "last_update_at": "2026-12-13T23:09:52+00:00",
     "what_is_not_verified": "היקף הנזק המדויק לבית החולים וטענות בדבר שימוש צבאי בבתי ספר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-forces-say-houthis-attacked-taiz-hospital",
       "published_at": "2026-12-13T23:09:52+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157692",
       "published_at": "2026-12-13T21:59:22+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-children-killed-17-civilians-injured-houthi-attacks-taiz-says-yemen",
       "published_at": "2026-12-13T18:27:36+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-yemeni-government-blame-each-other-taiz-seige",
       "published_at": "2026-12-13T18:17:44+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157679",
       "published_at": "2026-12-13T17:30:13+00:00"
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
     "id": "YEMEN-12141102-05",
     "title": "מבצע צבאי נרחב ותקיפות אוויריות נגד עמדות החות'ים",
     "summary": "כוחות ממשלת תימן והקואליציה בהובלת סעודיה פתחו במבצע צבאי מרוכז שכלל עשרות תקיפות אוויריות, שיגורי כטב\"מים וירי ארטילרי, וטענו לפגיעה במאות פעילי חות'י והשמדת עמדות וכלי רכב.",
     "axis": "תעז וצנעא",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T18:11:26+00:00",
     "last_update_at": "2026-12-13T20:57:25+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק בקרב החות'ים וכמות התקיפות בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-saudi-led-coalition-carried-out-133-air-attacks-yemen",
       "published_at": "2026-12-13T20:57:25+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-government-forces-say-over-270-houthis-neutralised-major",
       "published_at": "2026-12-13T20:17:18+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157685",
       "published_at": "2026-12-13T18:31:30+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-air-strikes-target-yemens-houthis-taiz",
       "published_at": "2026-12-13T18:11:26+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      },
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12141102-06",
     "title": "ביטול נסיעת יורש העצר הסעודי בשל איום מתקפות החות'ים",
     "summary": "יורש העצר הסעודי ביטל את הגעתו למפגש מנהיגי המדינות בארצות הברית על רקע מתקפות תכופות של תנועת החות'ים נגד יעדים בסעודיה.",
     "axis": "סעודיה - תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T22:13:21+00:00",
     "last_update_at": "2026-12-13T22:13:21+00:00",
     "what_is_not_verified": "האם היו שיקולים מדיניים נוספים לביטול הנסיעה מעבר לאיום הביטחוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/world-leaders-arrive-trump-hosted-g20",
       "published_at": "2026-12-13T22:13:21+00:00"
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
    "מספר הטילים המדויק שפגע בעיר מארב (ארבעה לפי מקור אחד, שישה לפי מקור אחר)",
    "מספר הנפגעים והאבדות המדויק בקרב פעילי החות'ים במבצע פג'ר אל-ימן",
    "הטענה לשימוש בחימוש בריטי ספציפי בתקיפה על מרכז המעצר בצעדה",
    "טענות הדדיות לגבי האחריות לחסימת סיוע הומניטרי ופגיעה באזרחים בעיר תעז"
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
     "actor": "תנועת החות'ים",
     "declared": [
      "הפעלת לחץ צבאי על סעודיה והכנעת כוחות הממשלה בערים המרכזיות כגון תעז ומארב",
      "תגובה על תקיפות הקואליציה האוויריות בצנעא ובמחוזות השונים"
     ],
     "inferred": [
      "ערעור הביטחון הפנימי והתוכניות הכלכליות-תרבותיות של סעודיה",
      "הרחבת השליטה הטריטוריאלית והגברת כושר המיקוח האזורי"
     ],
     "forecast": [
      "המשך שיגור טילים וכטב\"מים לעבר יעדים אסטרטגיים בעומק סעודיה",
      "החרפת הלחץ הצבאי והמצור על מוקדי שליטה של הממשלה בתימן"
     ]
    },
    {
     "actor": "סעודיה והקואליציה",
     "declared": [
      "פגיעה ביכולות הצבאיות של החות'ים והגנה על מרכזי האוכלוסייה בסעודיה",
      "תמיכה בכוחות הממשלה המוכרת בתימן להשבת השליטה"
     ],
     "inferred": [
      "הרתעת החות'ים מהמשך הפגזת ערי סעודיה ופגיעה בפרויקטים לאומיים",
      "הצרת צעדיה של איראן וגרורותיה בחצי האי ערב"
     ],
     "forecast": [
      "המשך מבצעים אוויריים אינטנסיביים ופגיעה במפקדות ומאגרי נשק חות'יים",
      "הידוק שיתוף הפעולה המודיעיני וההגנתי עם בעלות ברית אזוריות ובינלאומיות"
     ]
    },
    {
     "actor": "ממשלת תימן וכוחותיה",
     "declared": [
      "שבירת המצור על תעז והגנה על התושבים מפני ירי ארטילרי וצלפים",
      "השמדת יכולות הלחימה של החות'ים באמצעות מבצע פג'ר אל-ימן"
     ],
     "inferred": [
      "בלימת התקדמות החות'ים לעבר מוקדי נפט ומרכזים עירוניים חיוניים",
      "גיוס תמיכה בינלאומית באמצעות חשיפת פגיעות במתקנים רפואיים"
     ],
     "forecast": [
      "המשך קרבות קרקעיים ממושכים בצירי תעז ומארב ללא הכרעה מהירה",
      "הישענות גוברת על חיפוי אווירי וסיוע סעודי בלחימה השוטפת"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/14/uk-made-munition-apparently-used-in-deadly-saudi-airstrike-on-yemen",
     "accessed_at": "2026-12-14T11:02:15+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-air-strikes-target-yemens-houthis-taiz",
     "accessed_at": "2026-12-14T11:02:15+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/world-leaders-arrive-trump-hosted-g20",
     "accessed_at": "2026-12-14T11:02:15+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157685",
     "accessed_at": "2026-12-14T11:02:15+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-13T16:39:45+00:00",
  "changes": {
   "YEMEN-12141102-01": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פגיעות במגדלים בריאד והתרעות טילים באירועי תרבות",
    "score": 1.0
   },
   "YEMEN-12141102-02": {
    "kind": "new"
   },
   "YEMEN-12141102-03": {
    "kind": "new"
   },
   "YEMEN-12141102-04": {
    "kind": "new"
   },
   "YEMEN-12141102-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הסלמת הלחימה ותקיפות ממשלתיות על עמדות החות'ים בתעז",
    "score": 1.0
   },
   "YEMEN-12141102-06": {
    "kind": "possible",
    "prev": "הצהרת החות'ים על תקיפות מרובות בעומק סעודיה",
    "score": 0.633
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-14T0040__iran-202612140040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-14T00:40:24+00:00",
   "window": {
    "from": "2026-12-13T00:40:24+00:00",
    "to": "2026-12-14T00:40:24+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612140040"
   },
   "summary": "העימות הצבאי והכלכלי בין איראן לבין ארצות הברית וישראל מחריף במרחב הימי והאווירי במפרץ. טהראן מדווחת על יירוט כטב\"מים אמריקאיים ותקריות מוקשים במצר הורמוז תחת מצור ימי וסנקציות, בעוד ארה\"ב מכחישה את הטענות על פגיעה בספנות. במקביל, הנהגת ישראל החדשה נערכת לאפשרות של מתקפה מול איראן ומתאמת עמדות עם הממשל האמריקאי.",
   "fronts": [
    {
     "name": "המפרץ הפרסי ומצר הורמוז",
     "status": "מתיחות ימית ואווירית סביב נתיבי השיט, טענות לפגיעה במכליות ויירוט כטב\"מים אמריקאיים"
    },
    {
     "name": "החזית המדינית-ביטחונית ישראל-ארה\"ב מול איראן",
     "status": "תיאום צבאי ומדיני לקראת פגישת טראמפ ואיזנקוט, והיערכות בישראל לתקיפה אפשרית"
    },
    {
     "name": "החזית הכלכלית והמצור הימי",
     "status": "לחץ סנקציות ומצור ימי אמריקאי על יצוא נפט איראני, ומאמצי טהראן לעקוף את המצור בשווקים חדשים"
    }
   ],
   "events": [
    {
     "id": "IRAN-12140040-01",
     "title": "טענות סותרות על פגיעת מוקשים ימיים במכליות נפט במצר הורמוז",
     "summary": "משמרות המהפכה טענו כי חמש מכליות נפט נפגעו ממוקשים ימיים ועלו באש במצר הורמוז. פיקוד המרכז של צבא ארצות הברית הכחיש את הטענות באופן גורף והצהיר כי הנתיבים הבינלאומיים פונו ממוקשים ונותרו פנויים.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T17:37:45+00:00",
     "last_update_at": "2026-12-13T22:44:42+00:00",
     "what_is_not_verified": "האם מכליות נפט אכן נפגעו ממוקשים ימיים במצר הורמוז, לאור ההכחשה האמריקאית המוחלטת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_3d7fac6ebab0b600",
       "url": "https://www.iranintl.com/en/202612135631",
       "published_at": "2026-12-13T22:44:42+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_3d7fac6ebab0b600",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-centcom-refutes-irgc-claims-five-tankers-hit-naval-mines-hormuz-today",
       "published_at": "2026-12-13T20:25:35+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_ad52234d05a2fa62",
       "url": "https://en.irna.ir/news/86348938/Two-more-oil-tankers-on-fire-after-striking-mines-in-Strait-of",
       "published_at": "2026-12-13T17:37:45+00:00"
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
     "id": "IRAN-12140040-02",
     "title": "טענת איראן להפלת וללכידת כלי טיס בלתי מאוישים של ארה\"ב מדרום לאי קשם",
     "summary": "חיל האוויר והחלל של משמרות המהפכה טען כי יירט כטב\"ם אמריקאי מדגם MQ-1 ER וכן השתלט באמצעות לוחמה אלקטרונית על כטב\"ם אמריקאי מדגם MQM-170 והנחית אותו שלם.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T17:54:05+00:00",
     "last_update_at": "2026-12-13T19:17:14+00:00",
     "what_is_not_verified": "אין אישור ממקורות אמריקאיים או בלתי תלויים על אובדן, הפלה או לכידה של כלי טיס אלה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_f786368825b60b10",
       "url": "https://en.irna.ir/news/86348989/IRGC-says-it-shoots-down-21st-US-MQ-1-drone-south-of-Qeshm-Island",
       "published_at": "2026-12-13T19:17:14+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_82562607400aed60",
       "url": "https://en.irna.ir/news/86348972/IRGC-says-it-captures-another-US-MQM-170-drone-intact",
       "published_at": "2026-12-13T18:36:52+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_f786368825b60b10",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irgc-says-it-captured-intact-us-drone-south-qeshm-island",
       "published_at": "2026-12-13T17:54:05+00:00"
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
     "id": "IRAN-12140040-03",
     "title": "איום איראני בתגובה על טיסות כטב\"מים אמריקאיים מבסיס בירדן",
     "summary": "סוכנות הידיעות תסנים פרסמה הודעה המאיימת בתגובה על הפרת המרחב האווירי בידי כטב\"ם אמריקאי שלטענתה המריא מבסיס מואפק א-סלטי בירדן והושמד מדרום לבושהר.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T15:49:14+00:00",
     "last_update_at": "2026-12-13T15:49:14+00:00",
     "what_is_not_verified": "נתיב הטיסה המדויק של הכטב\"ם והשמדתו מדרום לבושהר לא אומתו באופן בלתי תלוי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135219",
       "published_at": "2026-12-13T15:49:14+00:00"
      }
     ],
     "places": [
      {
       "name": "בסיס חיל האוויר מוופק א-סלטי, ירדן",
       "lat": 31.8205,
       "lon": 36.7794
      },
      {
       "name": "בושהר, איראן",
       "lat": 28.9311,
       "lon": 50.8458
      }
     ]
    },
    {
     "id": "IRAN-12140040-04",
     "title": "יירוט מטרה אווירית חשודה בדרום סוריה שמיוחסת לשיגור מאיראן",
     "summary": "בישראל העריכו כי כלי טיס בלתי מאויש שיורט בדרום סוריה שוגר משטח איראן לעבר מטרות ישראליות, בעוד סוכנות ידיעות איראנית הכחישה את השיגור.",
     "axis": "איראן - ישראל",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T19:20:31+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T19:20:31+00:00",
     "last_update_at": "2026-12-13T19:20:31+00:00",
     "what_is_not_verified": "מקור השיגור של הכטב\"ם שיורט בדרום סוריה ויעדו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1j8rv2lqx",
       "published_at": "2026-12-13T19:20:31+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12140040-05",
     "title": "הארכת מצב מיוחד בעורף בישראל עקב מתיחות מול איראן ולבנון",
     "summary": "ממשלת ישראל התבקשה להאריך את המצב המיוחד בעורף על רקע הערכה לקיומה של סבירות גבוהה להתקפה בשל אי-הוודאות הביטחונית מול איראן ולבנון.",
     "axis": "איראן - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T19:43:13+00:00",
     "last_update_at": "2026-12-13T19:43:13+00:00",
     "what_is_not_verified": "עיתוי והיקף המתקפה הצפויה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hyzm4002eme",
       "published_at": "2026-12-13T19:43:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12140040-06",
     "title": "פגישה מתוכננת בין נשיא ארה\"ב טראמפ לראש ממשלת ישראל איזנקוט",
     "summary": "נשיא ארצות הברית דונלד טראמפ וראש ממשלת ישראל החדש גדי איזנקוט צפויים להיפגש במאר-א-לאגו בפלורידה כדי לדון בין היתר במלחמה באיראן.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T21:07:59+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T21:07:59+00:00",
     "last_update_at": "2026-12-14T00:05:57+00:00",
     "what_is_not_verified": "המועד המדויק והתוצאות של הפגישה המתוכננת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/14/trump-to-host-israeli-prime-minister-gadi-eisenkot-at-mar-a-lago-next-week?traffic_source=rss",
       "published_at": "2026-12-14T00:05:57+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-eisenkot-meet-us-next-week",
       "published_at": "2026-12-13T22:00:22+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261213-israel-s-eisenkot-expected-to-meet-trump-in-florida-later-this-month",
       "published_at": "2026-12-13T21:07:59+00:00"
      }
     ],
     "places": [
      {
       "name": "מאר-א-לאגו, פלורידה, ארצות הברית",
       "lat": 26.677,
       "lon": -80.0379
      }
     ]
    },
    {
     "id": "IRAN-12140040-07",
     "title": "סנקציות איראניות על אזרחי אזרבייג'ן עקב טענות לשיתוף פעולה עם ישראל",
     "summary": "איראן הטילה איסור כניסה על מספר אזרחים מאזרבייג'ן, בטענה למעורבות בהסתה, הפצת מידע כוזב ופעילויות עוינות כולל שיתוף פעולה עם ישראל.",
     "axis": "איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T19:33:54+00:00",
     "last_update_at": "2026-12-13T19:33:54+00:00",
     "what_is_not_verified": "זהות האזרחים האזרים והראיות לשיתוף פעולה עם ישראל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_fb3aebef4d0283eb",
       "url": "https://en.irna.ir/news/86348995/Iran-bans-entry-of-Azerbaijani-nationals-linked-to-anti-Iran",
       "published_at": "2026-12-13T19:33:54+00:00"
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
     "id": "IRAN-12140040-08",
     "title": "מינוי ניצן אלון לראש המועצה לביטחון לאומי בישראל",
     "summary": "ראש ממשלת ישראל גדי איזנקוט מינה את האלוף במילואים ניצן אלון, שהוביל בעבר את פרויקט המאבק באיום האיראני, לראש המל\"ל הבא.",
     "axis": "איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T16:55:56+00:00",
     "last_update_at": "2026-12-13T19:01:29+00:00",
     "what_is_not_verified": "מועד כניסתו הרשמי לתפקיד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/politics/article/22057626",
       "published_at": "2026-12-13T19:01:29+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/byaear3lmx",
       "published_at": "2026-12-13T16:55:56+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12140040-09",
     "title": "התבטאויות שר החוץ האיראני נגד כניעה לסנקציות ולמצור האמריקאי",
     "summary": "שר החוץ האיראני עבאס עראקצ'י הצהיר במהלך ביקורו בלוב כי ארצו לא תיכנע לעולם ללחץ כלכלי, סנקציות או מצור ימי מצד ארצות הברית, וטען שאין פתרון צבאי לסכסוך.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T15:03:31+00:00",
     "last_update_at": "2026-12-14T00:00:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_2d6583040d92f16f",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/14/iran-war-live-araghchi-urges-talks-houthis-fire-four-missiles-at-marib?traffic_source=rss",
       "published_at": "2026-12-14T00:00:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_2d6583040d92f16f",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/araghchi-says-iran-wants-expand-relations-libya",
       "published_at": "2026-12-13T19:19:08+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_2d6583040d92f16f",
       "url": "https://en.irna.ir/news/86348812/FM-Araghchi-Iran-will-never-yield-to-US-economic-pressure",
       "published_at": "2026-12-13T15:03:31+00:00"
      }
     ],
     "places": [
      {
       "name": "טריפולי, לוב",
       "lat": 32.8967,
       "lon": 13.1778
      }
     ]
    }
   ],
   "not_verified": [
    "טענת משמרות המהפכה כי חמש מכליות נפט נפגעו ממוקשים ימיים במצר הורמוז (הוכחשה לחלוטין על ידי פיקוד המרכז האמריקאי)",
    "טענת איראן בדבר הפלת כטב\"ם אמריקאי MQ-1 ER ולכידת MQM-170 מדרום לאי קשם",
    "טענת איראן בדבר השמדת כטב\"ם אמריקאי מדגם MQ-9 שהמריא מירדן מדרום לבושהר",
    "הערכת גורמי הביטחון בישראל כי כלי הטיס הבלתי מאויש שיורט בדרום סוריה שוגר מאיראן"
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
      "אי-כניעה ללחץ כלכלי, למצור ימי או לסנקציות של ארצות הברית",
      "הפעלת זכות להגנה עצמית ותגובה מידתית נגד פעולות של צבא ארצות הברית",
      "קביעה כי אין פתרון צבאי למחלוקות"
     ],
     "inferred": [
      "שיבוש חופש השיט הבינלאומי במצר הורמוז כדי לייקר את מחירי האנרגיה ולהפעיל לחץ על המערב",
      "פיתוח קשרים דיפלומטיים ומסחריים חלופיים באפריקה להקלת השפעת המצור"
     ],
     "forecast": [
      "המשך שימוש בלוחמה אלקטרונית ויירוט כלי טיס בלתי מאוישים באזור המפרץ במקביל להכחשת פגיעות יזומות"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "שמירה על נתיבי שיט בינלאומיים פתוחים ובטוחים ממוקשים במצר הורמוז"
     ],
     "inferred": [
      "הידוק המצור הימי והלחץ הכלכלי כדי לצמצם את הכנסות הנפט של איראן מבלי להיגרר לעימות צבאי כולל",
      "המשך פעילות איסוף מודיעין אווירי סביב המרחב האיראני"
     ],
     "forecast": [
      "המשך אכיפת המצור הימי ותקיפות מוגבלות תוך ניסיון למנוע הידרדרות למלחמה אזורית כוללת"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "התנגדות להקמת מדינה פלסטינית בעת הנוכחית ומאבק בחמאס, חזבאללה ואיראן"
     ],
     "inferred": [
      "שמירה על מוכנות גבוהה בעורף מפני תגובה צבאית איראנית ישירה או עקיפה",
      "תיאום הדוק עם ממשל ארה\"ב להגברת הלחץ או לפעולה נגד המשטר בטהראן"
     ],
     "forecast": [
      "חיזוק שיתוף הפעולה האסטרטגי עם הממשל בוושינגטון סביב המערכה נגד איראן לאחר חילופי השלטון בישראל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/14/iran-war-live-araghchi-urges-talks-houthis-fire-four-missiles-at-marib?traffic_source=rss",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261213-israel-s-eisenkot-expected-to-meet-trump-in-florida-later-this-month",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612135631",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86348812/FM-Araghchi-Iran-will-never-yield-to-US-economic-pressure",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/politics/article/22057626",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/araghchi-says-iran-wants-expand-relations-libya",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135219",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/byaear3lmx",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-13T10:17:22+00:00",
  "changes": {
   "IRAN-12140040-01": {
    "kind": "new"
   },
   "IRAN-12140040-02": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "הפלת כלי טיס בלתי מאויש אמריקני בידי משמרות המהפכה",
    "score": 0.65
   },
   "IRAN-12140040-03": {
    "kind": "new"
   },
   "IRAN-12140040-04": {
    "kind": "new"
   },
   "IRAN-12140040-05": {
    "kind": "new"
   },
   "IRAN-12140040-06": {
    "kind": "possible",
    "prev": "הצבת הפלת המשטר באיראן כיעד מרכזי של ממשלת ישראל",
    "score": 0.467
   },
   "IRAN-12140040-07": {
    "kind": "new"
   },
   "IRAN-12140040-08": {
    "kind": "new"
   },
   "IRAN-12140040-09": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-14T1059__ukraine-202612141059.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-14T10:59:24+00:00",
   "window": {
    "from": "2026-12-13T10:59:24+00:00",
    "to": "2026-12-14T10:59:24+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612141059"
   },
   "summary": "העימות בין צבאות רוסיה ואוקראינה מאופיין בהמשך לחימה אינטנסיבית במספר גזרות ובשימוש נרחב בכלי טיס בלתי מאוישים לשני הצדדים. הכוחות הרוסיים מבצעים תקיפות על יעדי תשתית ותחבורה באזורי העורף האוקראיני ומנסים ללחוץ לעבר זפוריז'יה, בעוד הצבא האוקראיני תוקף מתקני תעשייה ולוגיסטיקה בעומק שטח רוסיה. במקביל נמשך הלחץ המדיני לקראת כינוס ה-G20 על רקע סנקציות חדשות מצד מדינות המערב.",
   "fronts": [
    {
     "name": "חזית זפוריז'יה (גזרת הוליאיפולה)",
     "status": "ניסיונות התקדמות רוסיים לעבר יישובים סמוכים"
    },
    {
     "name": "חזית חרקוב",
     "status": "תקיפות והפעלת כטב\"מים נגד יעדים עירוניים"
    },
    {
     "name": "חזית חרסון (נהר הדנייפר)",
     "status": "פעילות מבצעית מבוססת רחפנים ופעולות חילוץ מעבר לנהר"
    },
    {
     "name": "חזית דונבאס (אזור דוברופוליה)",
     "status": "קרבות מקומיים וחילופי שליטה ביישובים ובמכרות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12141059-01",
     "title": "תקיפת רכבת פרוורית ועסק במחוז דניפרופטרובסק",
     "summary": "התקפה רוסית פגעה ברכבת נוסעים פרוורית ובעסק באזור דניפרו, וכתוצאה מכך נהרגו שלושה בני אדם ושבעה נפצעו.",
     "axis": "חזית המרכז והעורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T09:01:00+00:00",
     "last_update_at": "2026-12-14T09:01:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067627/",
       "published_at": "2026-12-14T09:01:00+00:00"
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
     "id": "UKRAINE-12141059-02",
     "title": "מתקפת כטב\"מים אוקראינית על טגנרוג ו-וורונז'",
     "summary": "כלי טיס בלתי מאוישים פגעו במחסנים ובמפעל בטגנרוג שברוסיה וגרמו לשריפות, לצד פגיעה במפעל תעשייתי בוורונז'. נמסר על שלושה פצועים בטגנרוג.",
     "axis": "העורף הרוסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T05:16:22+00:00",
     "last_update_at": "2026-12-14T08:42:31+00:00",
     "what_is_not_verified": "קיימת סתירה בדיווחים האם היו נפגעים בטגנרוג, כאשר מושל המחוז טען שאין נפגעים ואילו מקור רוסי אחר דיווח על שלושה פצועים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2234459",
       "published_at": "2026-12-14T08:42:31+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/14/ukrainian-drones-strike-russia-s-taganrog-again-sparking-warehouse-and-factory-fires-industrial-plant-catches-fire-in-voronezh",
       "published_at": "2026-12-14T08:15:46+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/large-fire-reported-in-russias-taganrog-amid-ukrainian-drone-attack/",
       "published_at": "2026-12-14T05:16:22+00:00"
      }
     ],
     "places": [
      {
       "name": "טגנרוג, רוסיה",
       "lat": 47.2155,
       "lon": 38.9284
      },
      {
       "name": "וורונז', רוסיה",
       "lat": 51.68,
       "lon": 39.1837
      }
     ]
    },
    {
     "id": "UKRAINE-12141059-03",
     "title": "חילוץ צנחן אוקראיני מהשטח הכבוש באמצעות רחפן",
     "summary": "כוחות חיל הנחתים של אוקראינה חילצו לוחם ותיק שהסתתר באולשקי הכבושה מעבר לנהר הדנייפר אל העיר חרסון באמצעות רחפן ייעודי.",
     "axis": "חזית חרסון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T08:17:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T08:17:00+00:00",
     "last_update_at": "2026-12-14T10:25:43+00:00",
     "what_is_not_verified": "במקור אחד נטען שהסתתר 5 שנים ובאחר 4 שנים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_a9fd3f0c756d2472",
       "url": "https://www.ynet.co.il/news/article/sjuacxplqg",
       "published_at": "2026-12-14T10:25:43+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_a9fd3f0c756d2472",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067641/",
       "published_at": "2026-12-14T08:17:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אולשקי, אוקראינה",
       "lat": 46.6261,
       "lon": 32.722
      },
      {
       "name": "חרסון, אוקראינה",
       "lat": 46.6401,
       "lon": 32.6144
      }
     ]
    },
    {
     "id": "UKRAINE-12141059-04",
     "title": "ניסיונות התקדמות רוסיים לעבר זפוריז'יה",
     "summary": "כוחות הצבא הרוסי מנסים להתקדם לעבר העיר זפוריז'יה דרך היישובים ורחניה טרסה, הירקה ווזדוויז'יבקה בגזרת הוליאיפולה.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T10:41:00+00:00",
     "last_update_at": "2026-12-14T10:41:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4195004-russian-forces-keep-trying-to-advance-toward-zaporizhzhia-via-three-settlements-military.html",
       "published_at": "2026-12-14T10:41:00+00:00"
      }
     ],
     "places": [
      {
       "name": "הוליאיפולה, אוקראינה",
       "lat": 47.6655,
       "lon": 36.2657
      },
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12141059-05",
     "title": "חילופי שטחים וקרבות באזור דוברופוליה ומירנה",
     "summary": "כוחות אוקראינה השתלטו מחדש על דוברופוליה ונכנסו למכרה סמוך תחת מתקפות רחפנים רוסיים, בעוד כוחות רוסיים כבשו את הכפר מירנה והתקדמו לעבר חוליבה.",
     "axis": "חזית דונבאס",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T02:20:49+00:00",
     "last_update_at": "2026-12-14T02:20:49+00:00",
     "what_is_not_verified": "דיווח מערוץ טלגרם ללא אימות מגורם רשמי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50459",
       "published_at": "2026-12-14T02:20:49+00:00"
      }
     ],
     "places": [
      {
       "name": "מירנה, אוקראינה",
       "lat": 47.4242,
       "lon": 37.7344
      }
     ]
    },
    {
     "id": "UKRAINE-12141059-06",
     "title": "תקיפות והפעלת כטב\"מים אופטיים בחרקוב",
     "summary": "כוחות רוסיים תקפו את חרקוב ויישובים סמוכים ופצעו שני בני אדם, לצד שימוש בכטב\"מים המונחים באמצעות סיב אופטי ברחובות העיר.",
     "axis": "חזית חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T07:00:28+00:00",
     "last_update_at": "2026-12-14T09:26:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4194932-russian-strikes-injure-two-people-in-kharkiv-region-over-24-hours.html",
       "published_at": "2026-12-14T09:26:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-killer-drones-now-haunt-the-streets-of-ukraines-second-largest-city/",
       "published_at": "2026-12-14T07:00:28+00:00"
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
     "id": "UKRAINE-12141059-07",
     "title": "פגיעה במשאית לוגיסטיקה רוסית באמצעות רחפן בטווח ממושך",
     "summary": "רחפן אוקראיני פגע במשאית אספקה של הצבא הרוסי בכביש המוביל לחצי האי קרים באזור מריופול, במרחק של כ-130 ק\"מ מהחזית תוך שימוש בבלון ממסר.",
     "axis": "העורף הלוגיסטי הרוסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T14:45:20+00:00",
     "last_update_at": "2026-12-13T15:48:21+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50441",
       "published_at": "2026-12-13T15:48:21+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135218",
       "published_at": "2026-12-13T14:45:20+00:00"
      }
     ],
     "places": [
      {
       "name": "מריופול, אוקראינה",
       "lat": 47.0958,
       "lon": 37.55
      }
     ]
    },
    {
     "id": "UKRAINE-12141059-08",
     "title": "הכנת חבילת סנקציות של האיחוד האירופי נגד לוחמים רוסים",
     "summary": "האיחוד האירופי מקדם את חבילת הסנקציות ה-22 שתכלול איסור הנפקת אשרות כניסה לכ-650 אלף לוחמים רוסים שהשתתפו בלחימה באוקראינה.",
     "axis": "זירה דיפלומטית וסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T09:22:00+00:00",
     "last_update_at": "2026-12-14T09:22:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_e9b4d03b5b81e91c",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067653/",
       "published_at": "2026-12-14T09:22:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12141059-09",
     "title": "האשמות בריטניה כלפי ה-FSB בסייבר והטלת סנקציות",
     "summary": "ראש ממשלת בריטניה האשים יחידה בשירות הביטחון הרוסי במתקפת סייבר נגד מגזר האנרגיה הבריטי בקיץ והודיע על הטלת סנקציות.",
     "axis": "סייבר ועימות בין-לאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T08:42:55+00:00",
     "last_update_at": "2026-12-14T10:04:21+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_471eb9bac1b465ce",
       "url": "https://kyivindependent.com/uk-sanctions-russian-fsb-linked-cyber-unit-over-attacks-on-its-energy-sector/",
       "published_at": "2026-12-14T10:04:21+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_471eb9bac1b465ce",
       "url": "https://meduza.io/en/news/2026/12/14/british-prime-minister-andy-burnham-accuses-russia-s-fsb-of-launching-first-ever-state-sponsored-cyberattack-on-u-k-energy-infrastructure",
       "published_at": "2026-12-14T08:42:55+00:00"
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
     "id": "UKRAINE-12141059-10",
     "title": "פניית נפגעות אלימות מינית מאוקראינה לוועדת האו\"ם",
     "summary": "שתים-עשרה נשים ונערות אוקראיניות שנפגעו מאלימות מינית מצד חיילים רוסים הגישו פנייה לוועדת האו\"ם לביעור אפליה נגד נשים בדרישה להכרה באחריות המדינה הרוסית ובפיצויים.",
     "axis": "זירה משפטית בין-לאומית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T09:45:00+00:00",
     "last_update_at": "2026-12-14T09:45:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_law",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067655/",
       "published_at": "2026-12-14T09:45:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12141059-11",
     "title": "פרסום רשימת מוסדות פיננסיים רוסיים התומכים במלחמה",
     "summary": "המודיעין הצבאי והבנק המרכזי של אוקראינה חשפו מידע על 11 בנקים רוסיים המסייעים לעקיפת סנקציות ולמימון התעשייה הצבאית של מוסקבה.",
     "axis": "כלכלה וסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T08:15:00+00:00",
     "last_update_at": "2026-12-14T08:15:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_8746e09c6f7bfcdb",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067642/",
       "published_at": "2026-12-14T08:15:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12141059-12",
     "title": "מחלוקת סביב השתתפות רוסיה בוועידת ה-G20 במיאמי",
     "summary": "הנשיא פוטין צפוי לנאום בווידאו בנושאים כלכליים מבלי לעסוק בלחימה, בעוד מנהיגי בריטניה והאיחוד האירופי מתכוונים לדרוש הפסקת אש ולגנות את הפלישה; זלנסקי לא הוזמן לפסגה.",
     "axis": "זירה מדינית בין-לאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T00:38:30+00:00",
     "last_update_at": "2026-12-14T10:54:49+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/14/eu-russia-sanctions-ukraine-g20-spain-sanchez-belgium-serbia-explosion-latest-news-updates",
       "published_at": "2026-12-14T10:54:49+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/14/g20-donald-trump-putin-zelenskyy-ukraine-burnham-economy-ai-latest-news-updates",
       "published_at": "2026-12-14T10:51:41+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/trump-expects-respectful-treatment-of-putin-during-g20-call-in/",
       "published_at": "2026-12-14T09:42:06+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/14/british-pm-burnham-says-he-won-t-leave-the-room-during-putin-s-g20-address-vows-to-call-for-ceasefire-trump-says-he-expects-respectful-treatment-of-the-russian-president",
       "published_at": "2026-12-14T08:26:19+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/14/ukraine-war-briefing-zelenskyy-warns-g20-leaders-against-welcoming-putin-back-into-the-fold",
       "published_at": "2026-12-14T00:38:30+00:00"
      }
     ],
     "places": [
      {
       "name": "מיאמי, ארצות הברית",
       "lat": 25.7742,
       "lon": -80.1936
      }
     ]
    }
   ],
   "not_verified": [
    "{'claim': 'משך שהותו של הלוחם האוקראיני באולשקי: האם 4 שנים או 5 שנים'}",
    "{'claim': 'הימצאות נפגעים בתקיפת הכטב\"מים בטגנרוג, לאור סתירה בין מושל המחוז לגורמים אחרים'}",
    "{'claim': 'היקף ההתקדמות וכיבוש הכפרים באזור מירנה ודוברופוליה המבוסס על ערוץ טלגרם בודד'}",
    "{'claim': 'טענות בדבר כוונת סוכן ביון לבצע חיסול בסנקט פטרבורג באמצעות רחפן'}"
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
      "הגנה על הריבונות והבאת חיילים רוסים לדין בין-לאומי בגין פשעי מלחמה",
      "הרחבת כושר הייצור העצמי של מערכות בלתי מאוישות ללמעלה מ-10 מיליון יחידות בשנה",
      "מניעת שילוב מחודש של רוסיה בפורומים בין-לאומיים ללא הפסקת הלחימה"
     ],
     "inferred": [
      "פגיעה ברציפות הלוגיסטית הרוסית בעורף כדי לשבש את קווי האספקה לחזית",
      "שימור זרימת התמיכה הכספית והמדינית מאירופה"
     ],
     "forecast": [
      "המשך הגברת מתקפות עומק אסימטריות באמצעות כטב\"מים על יעדי אנרגיה ותעשייה ברוסיה"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "התמקדות בנושאים כלכליים במסגרת ועידות בין-לאומיות תוך עקיפת הדיון בלחימה באוקראינה"
     ],
     "inferred": [
      "הפעלת לחץ מתמשך על תשתית התחבורה והאנרגיה האוקראינית לקראת החורף",
      "התקדמות איטית לכיבוש שטחים נוספים במחוזות זפוריז'יה ודונצק",
      "שימוש בלוחמת סייבר כדי להרתיע בעלות ברית של אוקראינה"
     ],
     "forecast": [
      "המשך ניסיונות הפריצה בגזרת זפוריז'יה לצד תקיפות רציפות נגד תשתיות אוקראיניות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/14/ukraine-war-briefing-zelenskyy-warns-g20-leaders-against-welcoming-putin-back-into-the-fold",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/trump-expects-respectful-treatment-of-putin-during-g20-call-in/",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/14/british-pm-burnham-says-he-won-t-leave-the-room-during-putin-s-g20-address-vows-to-call-for-ceasefire-trump-says-he-expects-respectful-treatment-of-the-russian-president",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/14/8067642/",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2234459",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135218",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50441",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4194932-russian-strikes-injure-two-people-in-kharkiv-region-over-24-hours.html",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/sjuacxplqg",
     "accessed_at": "2026-12-14T10:59:24+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-13T16:37:27+00:00",
  "changes": {
   "UKRAINE-12141059-01": {
    "kind": "new"
   },
   "UKRAINE-12141059-02": {
    "kind": "new"
   },
   "UKRAINE-12141059-03": {
    "kind": "new"
   },
   "UKRAINE-12141059-04": {
    "kind": "possible",
    "prev": "תקיפה רוסית נרחבת על מוסד רפואי בעיר זפוריז'יה",
    "score": 0.633
   },
   "UKRAINE-12141059-05": {
    "kind": "new"
   },
   "UKRAINE-12141059-06": {
    "kind": "new"
   },
   "UKRAINE-12141059-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעה אוקראינית ברכב אספקה רוסי במריופול בעומק העורף",
    "score": 1.0
   },
   "UKRAINE-12141059-08": {
    "kind": "new"
   },
   "UKRAINE-12141059-09": {
    "kind": "new"
   },
   "UKRAINE-12141059-10": {
    "kind": "new"
   },
   "UKRAINE-12141059-11": {
    "kind": "new"
   },
   "UKRAINE-12141059-12": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-14T1110__north-202612141110.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-14T11:10:16+00:00",
   "window": {
    "from": "2026-12-13T11:10:16+00:00",
    "to": "2026-12-14T11:10:16+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612141110"
   },
   "summary": "בגזרה הלבנונית נרשמת פעילות אש ישראלית בדרום המדינה לצד מתיחות פוליטית ופנימית עזה בביירות הכוללת חסימות כבישים ומחאות של תומכי חזבאללה נגד צעדי הממשלה. בגזרה הסורית מתקיימות פשיטות ומעצרים של כוחות הביטחון הישראליים למניעת הברחות אמל\"ח ולסיכול איומים, לצד פעילות ביטחונית מקומית נגד תאי דאעש. במקביל ניכרת דינמיקה בינלאומית סביב סיום מנדט יוניפי\"ל ושיחות על אפיקי נורמליזציה עתידיים.",
   "fronts": [
    {
     "name": "דרום לבנון",
     "status": "חילופי אש ותקיפות ארטילריות ורחפנים ישראליים סמוך לקו הגבול"
    },
    {
     "name": "ביירות והזירה הפנים-לבנונית",
     "status": "משבר פוליטי, מחאות רחוב וחסימות צירים מצד חזבאללה נגד מוסדות השלטון והבנק המרכזי"
    },
    {
     "name": "דרום סוריה וקו החיץ",
     "status": "פשיטות ישראליות חוצות-גבול למעצר חשודים בטרור והברחות נשק"
    },
    {
     "name": "צפון סוריה (חלב)",
     "status": "עימותים וסיכולים של כוחות הביטחון המקומיים מול חוליות דאעש"
    }
   ],
   "events": [
    {
     "id": "NORTH-12141110-01",
     "title": "ירי ארטילרי ואש מקלעים ישראלית בדרום לבנון ותנועת כלי רכב",
     "summary": "הפגזות ארטילריות ואש מקלעים פגעו בפאתי מיפדון, ואדי אל-חוג'יר, ואדי זבקין, פאתי ברעשית והעיירה אל-חיאם. בנוסף דווח על תנועת כלי רכב לפנות בוקר ליד ברעשית.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T10:58:54+00:00",
     "last_update_at": "2026-12-14T10:58:54+00:00",
     "what_is_not_verified": "היקף הנפגעים או הנזקים אינו מפורט בדיווח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/162682/",
       "published_at": "2026-12-14T10:58:54+00:00"
      }
     ],
     "places": [
      {
       "name": "מיפדון, לבנון",
       "lat": 33.3451,
       "lon": 35.4741
      },
      {
       "name": "ברעשית, לבנון",
       "lat": 33.1785,
       "lon": 35.4372
      },
      {
       "name": "אל-חיאם, לבנון",
       "lat": 33.3272,
       "lon": 35.609
      }
     ]
    },
    {
     "id": "NORTH-12141110-02",
     "title": "חסימות כבישים ומחאות תומכי חזבאללה בביירות על רקע פרשת נשק",
     "summary": "מפגינים תומכי חזבאללה חסמו צירים מרכזיים ליד הבנק המרכזי ומשרד הפנים בביירות, ושיבשו את הכניסה לאתר הפסולת המרכזי, במחאה על העברת תיק הברחות וחומרי נפץ למועצה המשפטית.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T03:10:00+00:00",
     "last_update_at": "2026-12-14T10:07:14+00:00",
     "what_is_not_verified": "לא אומת היקף השיבושים המדויק בכלל רחבי העיר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-block-beirut-roads-as-protests-on-arms-case-enter-14th-day/4158166",
       "published_at": "2026-12-14T10:07:14+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/162627/",
       "published_at": "2026-12-14T09:28:30+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135243",
       "published_at": "2026-12-14T09:02:20+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/pro-hezbollah-protesters-block-roads-near-lebanons-central-bank-rallies-expand",
       "published_at": "2026-12-14T07:46:28+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972429/hezbollah-supporters-block-roads-in-beirut-over-referral-of-dahr-al-ba/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972429",
       "published_at": "2026-12-14T03:10:00+00:00"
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
     "id": "NORTH-12141110-03",
     "title": "הנחיית ראש ממשלת לבנון לכוחות הביטחון לפתוח צירים חסומים",
     "summary": "ראש הממשלה נואף סלאם הורה לזרועות הביטחון לפעול לפתיחת כבישים חסומים, בפרט הדרכים המובילות לנמל התעופה הבינלאומי, תוך שמירה על הסדר הציבורי ומניעת חסימות נוספות.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T08:03:33+00:00",
     "last_update_at": "2026-12-14T08:03:33+00:00",
     "what_is_not_verified": "מידת יישום ההנחיות בפועל בשטח לא אומתה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972464/lebanons-pm-orders-security-forces-to-reopen-roads-prevent-further-blo/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972464",
       "published_at": "2026-12-14T08:03:33+00:00"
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
     "id": "NORTH-12141110-04",
     "title": "זימון עשרות בכירים לחקירה בפרשת הפיצוץ בנמל ביירות",
     "summary": "השופט טארק ביטאר הוציא צווי זימון ל-30 אישים, בהם ראש הממשלה לשעבר חסן דיאב ושרים לשעבר, כדי להודיעם על הצעדים המשפטיים נגדם לקראת הגשת כתב אישום.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-14T06:52:35+00:00",
     "last_update_at": "2026-12-14T10:16:19+00:00",
     "what_is_not_verified": "במקור אחד נכתב 30 מוזמנים ובמקור אחר 27 מוזמנים; הפער לא יושב.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_afp",
       "url": "https://www.newarab.com/news/lebanon-judge-summons-30-over-beirut-port-blast-including-ex-pm",
       "published_at": "2026-12-14T10:16:19+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_afp",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972452/judge-tarek-bitar-schedules-hearings-for-27-individuals-in-beirut-port/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972452",
       "published_at": "2026-12-14T06:52:35+00:00"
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
     "id": "NORTH-12141110-05",
     "title": "הצעת החלטה באו\"ם לסיום משימת יוניפי\"ל בדרום לבנון",
     "summary": "טיוטת החלטה של מועצת הביטחון קובעת כי כוח יוניפי\"ל יסיים את משימתו בסוף דצמבר ויתחיל בהליך פירוק, תוך היתר זמני להמשך מעקב אחר הפרות הפסקת אש וסיוע הנדסי.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T09:18:41+00:00",
     "last_update_at": "2026-12-14T09:18:41+00:00",
     "what_is_not_verified": "נוסח ההחלטה הסופי טרם אושר רשמית בהצבעה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/un-proposal-confirms-exit-lebanon-peacekeepers",
       "published_at": "2026-12-14T09:18:41+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12141110-06",
     "title": "פשיטה של כוחות ימ\"ם ושב\"כ בסוריה ומעצר חשודים בהברחת אמל\"ח",
     "summary": "לוחמי ימ\"ם ושירות הביטחון הכללי פשטו על שני יעדים בסוריה ועצרו שני חשודים בהברחת אמצעי לחימה לישראל, במסגרת חקירה משותפת עם משטרת ישראל.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T09:35:17+00:00",
     "last_update_at": "2026-12-13T19:38:01+00:00",
     "what_is_not_verified": "המיקומים המדויקים של הפשיטה בסוריה לא פורטו מעבר להגדרה כללית.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135230",
       "published_at": "2026-12-13T19:38:01+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383965819",
       "published_at": "2026-12-13T18:04:16+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95339",
       "published_at": "2026-12-13T09:35:17+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12141110-07",
     "title": "חשיפת פרשת הברחת אמל\"ח מסוריה על ידי חיילי צה\"ל",
     "summary": "נחשפה פרשה שבה חיילים בשירות קבע ומילואים חשודים שניצלו פעילות מבצעית בשטח סוריה לרכישת אמצעי לחימה והברחתם לגורמים פליליים בישראל.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T09:27:43+00:00",
     "last_update_at": "2026-12-13T11:10:16+00:00",
     "what_is_not_verified": "זהות החשודים ומספרם המדויק אינם מפורטים במלואם.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383965723",
       "published_at": "2026-12-13T09:27:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12141110-08",
     "title": "פיגוע התאבדות של דאעש בעת פשיטה ביטחונית בחלב",
     "summary": "איש כוחות הביטחון הסוריים נהרג ואחר נפצע כאשר מחבל של דאעש פוצץ את עצמו במהלך פשיטה על מקום מסתור בשכונת אל-מיסר בחלב. פשיטה נוספת התרחשה בעראדה.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T20:14:33+00:00",
     "last_update_at": "2026-12-13T20:14:33+00:00",
     "what_is_not_verified": "לא אומת האם נלכדו חשודים נוספים בפשיטות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/suicide-bomber-kills-security-officer-during-raid-in-aleppo/",
       "published_at": "2026-12-13T20:14:33+00:00"
      }
     ],
     "places": [
      {
       "name": "חלב, סוריה",
       "lat": 36.1992,
       "lon": 37.1637
      }
     ]
    },
    {
     "id": "NORTH-12141110-09",
     "title": "הטלת אמצעי חבלה מרחפן ישראלי בוואדי זבקין",
     "summary": "רחפן ישראלי הטיל מטעני חבלה באזור ואדי זבקין בנפת צור בדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T19:05:28+00:00",
     "last_update_at": "2026-12-13T19:05:28+00:00",
     "what_is_not_verified": "לא צוין האם נגרמו נפגעים או נזק מוחשי מההטלה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_nna",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-drone-drops-explosive-devices-over-lebanons-tyre-district",
       "published_at": "2026-12-13T19:05:28+00:00"
      }
     ],
     "places": [
      {
       "name": "צור, לבנון",
       "lat": 33.2721,
       "lon": 35.1964
      }
     ]
    },
    {
     "id": "NORTH-12141110-10",
     "title": "ביקור משלחת אישים מהפזורה הלבנונית בישראל",
     "summary": "חברי משלחת נציגי פזורה לבנונית סיירו בירושלים ונפגשו עם שגריר ארצות הברית בישראל לדיון על אפשרויות נורמליזציה בין המדינות.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T18:09:41+00:00",
     "last_update_at": "2026-12-13T20:31:14+00:00",
     "what_is_not_verified": "למשלחת אין מעמד רשמי מטעם ממשלת לבנון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135232",
       "published_at": "2026-12-13T20:31:14+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanese-diaspora-figures-visit-israel-normalisation-push",
       "published_at": "2026-12-13T18:09:41+00:00"
      }
     ],
     "places": [
      {
       "name": "ירושלים, ישראל",
       "lat": 31.7788,
       "lon": 35.2258
      }
     ]
    },
    {
     "id": "NORTH-12141110-11",
     "title": "מעצר אזרח סורי בפשיטה ישראלית בדרום דרעא",
     "summary": "כוחות ישראליים עצרו גבר סורי במהלך חדירה קרקעית לדרום מחוז דרעא.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-14T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-14T09:02:27+00:00",
     "last_update_at": "2026-12-14T09:02:27+00:00",
     "what_is_not_verified": "שם הכפר וזהות העצור אינם מפורטים במבזק.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-detain-syrian-man-during-incursion-into-southern-daraa/4158040",
       "published_at": "2026-12-14T09:02:27+00:00"
      }
     ],
     "places": [
      {
       "name": "דרעא, סוריה",
       "lat": 32.6228,
       "lon": 36.1068
      }
     ]
    }
   ],
   "not_verified": [
    "סתירה במספר הבכירים שזומנו בפרשת נמל ביירות (27 לעומת 30)",
    "זהות ששת החמושים שנהרגו באזור ואדי א-רוקאד",
    "היקף הנזק והנפגעים בתקיפות הארטילריות בדרום לבנון"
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
      "מניעת הברחות אמצעי לחימה משטח סוריה והגנה על גבולות המדינה",
      "הגעה ליציבות ביטחונית וחיים בשלום עם המדינות השכנות תוך מאבק בחזבאללה ובאיראן"
     ],
     "inferred": [
      "שימור חופש פעולה קרקעי ואווירי בסוריה ובלבנון לסיכול התעצמות אויב",
      "ניצול מנופי לחץ דיפלומטיים מול ממשלת לבנון לצמצום כוחו של חזבאללה"
     ],
     "forecast": [
      "המשך פשיטות ממוקדות מעבר לגבול סוריה לסיכול הברחות",
      "שמירה על רמת כוננות ואש מוגבלת בדרום לבנון כדי למנוע התבססות מחודשת"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "התנגדות לניסיונות הממשלה לפגוע במערך הנשק ובקיומה של התנועה",
      "מניעת כניעה להנחיות ולחסות אמריקאית-ישראלית בלבנון"
     ],
     "inferred": [
      "הפעלת לחץ אזרחי ושיבוש חיי היומיום בביירות לביטול הליכים משפטיים נגד נשקו",
      "שימור הנרטיב כגורם מגן מפני תקיפות צה\"ל בדרום המדינה"
     ],
     "forecast": [
      "המשך חסימות צירים והפגנות עד למציאת פשרה שלטונית בתיק ההברחות",
      "הימנעות מעימות צבאי כולל בזמן שהלחץ הפנימי בשיאו"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "שמירה על הסדר הציבורי, פתיחת צירים והגנה על חופש התנועה",
      "הארכת הסיוע הבינלאומי של יוניפי\"ל בדרום המדינה"
     ],
     "inferred": [
      "ניסיון לחזק את סמכות המדינה ולבלום את עצמאות חזבאללה בנשק",
      "התמודדות עם קריסה כלכלית תוך הימנעות מהסלמה עדתית אלימה"
     ],
     "forecast": [
      "הפעלת כוחות ביטחון באופן מבוקר למניעת התלקחות רחבה עם מפגיני חזבאללה",
      "המשך פניות דיפלומטיות להבטחת נוכחות בינלאומית בדרום לבנון"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/162627/",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/pro-hezbollah-protesters-block-roads-near-lebanons-central-bank-rallies-expand",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-detain-syrian-man-during-incursion-into-southern-daraa/4158040",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/suicide-bomber-kills-security-officer-during-raid-in-aleppo/",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/972452/judge-tarek-bitar-schedules-hearings-for-27-individuals-in-beirut-port/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972452",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-drone-drops-explosive-devices-over-lebanons-tyre-district",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/lebanese-diaspora-figures-visit-israel-normalisation-push",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135232",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95339",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383965723",
     "accessed_at": "2026-12-14T11:10:16+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-13T16:42:36+00:00",
  "changes": {
   "NORTH-12141110-01": {
    "kind": "possible",
    "prev": "תקיפות והפגזות צה\"ל בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12141110-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנות פעילי ותומכי חיזבאללה בלבנון נגד החלטות הממשלה לפירוק הנשק",
    "score": 0.817
   },
   "NORTH-12141110-03": {
    "kind": "new"
   },
   "NORTH-12141110-04": {
    "kind": "new"
   },
   "NORTH-12141110-05": {
    "kind": "possible",
    "prev": "איתור והשמדת תוואי מנהרה בואדי סלוקי בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12141110-06": {
    "kind": "new"
   },
   "NORTH-12141110-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "חשיפת רשת להברחת אמצעי לחימה מסוריה לישראל בה מעורבים חיילים",
    "score": 1.0
   },
   "NORTH-12141110-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "היתקלות כוחות ביטחון סוריים עם חוליית דאעש בחלב",
    "score": 0.817
   },
   "NORTH-12141110-09": {
    "kind": "new"
   },
   "NORTH-12141110-10": {
    "kind": "new"
   },
   "NORTH-12141110-11": {
    "kind": "new"
   }
  }
 }
};
